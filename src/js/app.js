import { initNavigation } from './navigation.js';
import { initLocalization } from './i18n.js';

// Modules execute after parsing. Isolate optional enhancements so the static page stays useful.
try { initNavigation(); } catch (error) { console.warn('Navigation enhancement unavailable.', error); }
try { initLocalization(); } catch (error) { console.warn('Localization enhancement unavailable.', error); }
