// Set data-theme to "light", "dark" or remove it for system mode.
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
function syncBrandAssets() {
  const mode = document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && systemTheme.matches) ? 'dark' : 'light';
  document.querySelectorAll('[data-dh-logo]').forEach(el => { const url=el.dataset[mode]; if(url) el.src=url; });
  document.querySelectorAll('[data-dh-favicon]').forEach(el => { const url=el.dataset[mode]; if(url) el.href=url; });
  document.querySelectorAll('meta[data-dh-theme-color]').forEach(el => { el.content=mode==='dark'?'#111D1A':'#FAF9F4'; });
}
systemTheme.addEventListener('change', syncBrandAssets);
new MutationObserver(syncBrandAssets).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
syncBrandAssets();
