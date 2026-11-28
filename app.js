(() => {
  const root = document.querySelector("#project-groups");
  const groups = window.PORTFOLIO?.groups || [];
  root.innerHTML = groups.map(group => `
    <section class="project-group" id="${group.id}">
      <div class="group-head"><span class="group-number">${group.number}</span><div><h3>${group.title}</h3><p>${group.description}</p></div><span class="group-arrow">↘</span></div>
      <div class="project-grid">${group.projects.map(project => `
        <article class="project-card ${project.featured ? "featured" : ""}">
          <div class="card-visual visual-${project.kind}" ${project.cover ? `style="--cover-image:url('${project.cover}')"` : ""}>${project.cover ? "" : `<span class="visual-glyph">${project.kind === "ai" ? "✳" : project.kind === "software" ? "⌘" : "✦"}</span>`}<span class="visual-label">${project.kind === "game" ? "INTERACTIVE" : project.kind.toUpperCase()}</span><span class="visual-index">${group.number} / 0${group.projects.indexOf(project)+1}</span></div>
          <div class="card-body"><div class="card-meta"><span>${project.status}</span><span class="status-dot"></span></div><h4>${project.title}</h4><p>${project.description}</p><a href="${project.href}">${project.linkLabel} <span>↗</span></a></div>
        </article>`).join("")}</div>
    </section>`).join("");
  document.querySelector("#year").textContent = new Date().getFullYear();
})();
