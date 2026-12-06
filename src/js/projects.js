export function initProjects(){
 const buttons=[...document.querySelectorAll('[data-project]')], details=[...document.querySelectorAll('[data-project-detail]')];
 function choose(project){for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.project===project));for(const detail of details)detail.hidden=detail.dataset.projectDetail!==project;}
 for(const button of buttons)button.addEventListener('click',()=>choose(button.dataset.project));choose(buttons[0]?.dataset.project);
}
