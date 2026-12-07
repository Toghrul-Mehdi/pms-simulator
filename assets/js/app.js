// Hash əsaslı marşrutlaşdırıcı (GitHub Pages-də əlavə konfiqurasiya tələb etmir).
// İlk girişdə istifadəçi hansı imtahana hazırlaşdığını seçir (PMS-1 və ya PMS-2); seçim yadda saxlanılır.
(function () {
  const app = document.getElementById('app');
  let cleanup = null;
  PMS.setTrack = id => {
    PMS.use(id); PMS.store.set('track', id);
    const t = PMS.tracks[id];
    document.querySelector('.logo').textContent = id === 'pms1' ? 'P1' : 'P2';
    document.querySelector('.brand-name').innerHTML = `${t.short} <small>${t.name}</small>`;
    document.title = `${t.short} Simulyator`;
    document.body.dataset.track = id;
  };
  function route() {
    const [name, arg] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
    if (name === 'pms1' || name === 'pms2') { PMS.setTrack(name); location.hash = '#/' + (arg || 'home'); return; }
    const chosen = PMS.store.get('track', null);
    const view = name === 'start' || !chosen ? PMS.views.start : (PMS.views[name] || PMS.views.home);
    if (cleanup) { cleanup(); cleanup = null; }
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === (view === PMS.views.start ? 'start' : PMS.views[name] ? name : 'home')));
    cleanup = view(app, arg ? decodeURIComponent(arg) : undefined) || null;
    window.scrollTo(0, 0);
  }
  const saved = PMS.store.get('track', null);
  if (saved && PMS.tracks[saved]) PMS.setTrack(saved);
  window.addEventListener('hashchange', route);
  route();
})();
