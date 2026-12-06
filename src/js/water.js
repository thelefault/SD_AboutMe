import { waterVertex, waterFragment } from './shaders.js';

// Standalone enhancement: the portfolio remains usable if this module fails.
function initWater() {
    const atmosphere = document.querySelector('.atmosphere');
    if (!atmosphere || atmosphere.querySelector('.water-caustics')) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const canvas = document.createElement('canvas');
    canvas.className = 'water-caustics';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.hidden = true;
    const grain = atmosphere.querySelector('.grain');
    atmosphere.insertBefore(canvas, grain && grain.parentNode === atmosphere ? grain : null);

    let gl = null, program = null, buffer = null, resolution = null, time = null;
    let frame = 0, previous = null, lastDraw = -Infinity, elapsed = 0;
    let failed = false, lost = false, dirty = true;
    const interval = 1000 / 30;

    function compile(type, source) {
        const shader = gl.createShader(type);
        if (!shader) throw new Error('Shader allocation failed');
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const message = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(message || 'Shader compilation failed');
        }
        return shader;
    }

    function setup() {
        let vertex, fragment;
        try {
            gl = canvas.getContext('webgl', {
                alpha: true, premultipliedAlpha: false, antialias: false,
                depth: false, stencil: false, preserveDrawingBuffer: false,
                powerPreference: 'low-power', failIfMajorPerformanceCaveat: true
            });
            if (!gl || gl.isContextLost()) throw new Error('WebGL unavailable');
            vertex = compile(gl.VERTEX_SHADER, waterVertex);
            fragment = compile(gl.FRAGMENT_SHADER, waterFragment);
            program = gl.createProgram();
            if (!program) throw new Error('Program allocation failed');
            gl.attachShader(program, vertex);
            gl.attachShader(program, fragment);
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                throw new Error(gl.getProgramInfoLog(program) || 'Program linking failed');
            }
            gl.useProgram(program);
            buffer = gl.createBuffer();
            if (!buffer) throw new Error('Buffer allocation failed');
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
            const position = gl.getAttribLocation(program, 'a_position');
            if (position < 0) throw new Error('Position attribute unavailable');
            gl.enableVertexAttribArray(position);
            gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
            resolution = gl.getUniformLocation(program, 'u_resolution');
            time = gl.getUniformLocation(program, 'u_time');
            if (resolution === null || time === null) throw new Error('Uniform unavailable');
            dirty = true;
            return true;
        } catch (error) {
            failed = true;
            if (gl && !gl.isContextLost()) {
                if (program) gl.deleteProgram(program);
                if (buffer) gl.deleteBuffer(buffer);
            }
            program = buffer = null;
            console.info('Water effect unavailable; using existing static background.', error.message);
            return false;
        } finally {
            if (gl && !gl.isContextLost()) {
                if (vertex) gl.deleteShader(vertex);
                if (fragment) gl.deleteShader(fragment);
            }
        }
    }

    function resize() {
        const w = Math.max(1, atmosphere.clientWidth);
        const h = Math.max(1, atmosphere.clientHeight);
        // Deliberately render below device resolution. Never exceed 800x480.
        const scale = Math.min(0.70, 800 / w, 480 / h);
        canvas.width = Math.max(1, Math.round(w * scale));
        canvas.height = Math.max(1, Math.round(h * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(resolution, canvas.width, canvas.height);
        dirty = false;
    }

    function stop() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        previous = null;
        lastDraw = -Infinity;
    }

    function draw(now) {
        frame = 0;
        if (motion.matches || document.hidden || failed || lost) return;
        if (previous !== null) elapsed += Math.min((now - previous) / 1000, 0.1);
        previous = now;
        if (dirty || now - lastDraw >= interval - 0.5) {
            if (dirty) resize();
            gl.uniform1f(time, elapsed);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            canvas.hidden = false;
            lastDraw = now;
        }
        frame = requestAnimationFrame(draw);
    }

    function sync() {
        stop();
        if (motion.matches || document.hidden || failed || lost) {
            canvas.hidden = true;
            return;
        }
        if (!program && !setup()) return;
        frame = requestAnimationFrame(draw);
    }

    canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        lost = true;
        stop();
        canvas.hidden = true;
        program = buffer = null;
    });
    canvas.addEventListener('webglcontextrestored', () => {
        lost = false;
        failed = false;
        program = buffer = null;
        sync();
    });
    window.addEventListener('resize', () => { dirty = true; }, { passive: true });
    document.addEventListener('visibilitychange', sync);
    if (motion.addEventListener) motion.addEventListener('change', sync);
    else motion.addListener(sync);
    sync();
}

initWater();
