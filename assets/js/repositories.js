(() => {
  const list = document.querySelector('#repo-list');
  const status = document.querySelector('#repo-status');
  const filter = document.querySelector('#repo-filter');
  let repos = [];
  function render() {
    const visible = repos.filter(r => filter.value === 'all' || (filter.value === 'archived' ? r.archived : !r.archived));
    list.replaceChildren();
    for (const r of visible) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = 'https://github.com/frankwang98/' + encodeURIComponent(r.name);
      a.textContent = r.name;
      li.append(a);
      if (r.description) { const p = document.createElement('p'); p.textContent = r.description; li.append(p); }
      const meta = document.createElement('div'); meta.className = 'repo-meta';
      for (const label of [r.archived ? 'Archived' : 'Not archived', r.fork ? 'Fork' : '', r.language, ...(r.topics || [])].filter(Boolean)) {
        const tag = document.createElement('span'); tag.className = 'repo-tag'; tag.textContent = label; meta.append(tag);
      }
      const date = document.createElement('span'); date.textContent = r.pushed_at ? 'Last push: ' + r.pushed_at.slice(0,10) : 'Last push: —'; meta.append(date); li.append(meta); list.append(li);
    }
    status.textContent = repos.length + ' public repositories · ' + repos.filter(r => r.archived).length + ' archived · ' + visible.length + ' shown';
  }
  filter.addEventListener('change', render);
  async function load() {
    const all = [];
    for (let page = 1; ; page++) {
      const response = await fetch('https://api.github.com/users/frankwang98/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=' + page);
      if (!response.ok) throw new Error('GitHub API unavailable');
      const batch = await response.json();
      if (!Array.isArray(batch)) throw new Error('Unexpected response');
      all.push(...batch.filter(r => r.private === false));
      if (batch.length < 100) break;
    }
    repos = all.sort((a,b) => (b.pushed_at || '').localeCompare(a.pushed_at || '') || a.name.localeCompare(b.name));
    render();
  }
  load().catch(() => { status.textContent = 'Unable to load repositories. Please try again later or view them directly on GitHub.'; });
})();
