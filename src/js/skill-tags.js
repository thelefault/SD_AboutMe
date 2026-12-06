// Enhance existing static technology lists without changing localization.
for (const paragraph of document.querySelectorAll('.expanded-skills p.tech-values')) {
    const technologies = paragraph.textContent.split('·').map(value => value.trim()).filter(Boolean);
    if (technologies.length < 2) continue;
    const list = document.createElement('div');
    list.className = 'tech-tags';
    list.setAttribute('role', 'list');
    for (const technology of technologies) {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.setAttribute('role', 'listitem');
        tag.textContent = technology;
        list.append(tag);
    }
    paragraph.replaceWith(list);
}
