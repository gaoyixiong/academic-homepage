(() => {
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const applyTheme = ({ matches }) => {
    if (matches) window.hbb.setDarkTheme();
    else window.hbb.setLightTheme();
  };

  applyTheme(preference);
  preference.addEventListener('change', applyTheme);
})();
