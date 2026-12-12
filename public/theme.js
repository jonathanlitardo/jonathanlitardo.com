// Sets the theme before first paint. See docs/DESIGN-SPEC.md.
{
  const root = document.documentElement;
  const os = matchMedia('(prefers-color-scheme: dark)');
  let saved;

  const apply = () => {
    const dark = saved === 'dark' || (saved !== 'light' && os.matches);
    root.style.colorScheme = root.dataset.theme = dark ? 'dark' : 'light';
    const b = document.querySelector('[data-theme-toggle]');
    b?.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    return b;
  };

  const load = () => {
    try {
      saved = localStorage.getItem('theme');
    } catch {}
    apply();
  };

  const toggle = () => {
    saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', saved);
    } catch {}
    apply();
  };

  load();
  os.onchange = apply;
  onpageshow = load; // Back/forward cache
  addEventListener('DOMContentLoaded', () => apply()?.addEventListener('click', toggle));
}
