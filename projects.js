const projectFilters = document.querySelector('.project-filters');
const projectList = document.querySelector('#project-list');
const projectCount = document.querySelector('.project-count');
const projectResults = document.querySelector('.project-results');

if (projectFilters && projectList && projectCount && projectResults) {
  const projects = [...projectList.children];
  const applyFilter = (status) => {
    let visibleCount = 0;
    for (const project of projects) {
      project.hidden = status !== 'all' && project.dataset.status !== status;
      if (!project.hidden) visibleCount += 1;
    }
    projectCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}`;
    projectResults.scrollTop = 0;
  };

  projectFilters.querySelector('input[value="all"]').checked = true;
  applyFilter('all');
  projectFilters.hidden = false;
  projectFilters.addEventListener('change', (event) => {
    if (event.target.matches('input[name="project-filter"]')) {
      applyFilter(event.target.value);
    }
  });
}
