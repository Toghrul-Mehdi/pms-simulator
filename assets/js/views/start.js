// Başlanğıc ekranı: hansı mərhələyə hazırlaşmaq istədiyini seçmək.
PMS.views.start = function (app) {
  const { esc } = PMS.util, cur = PMS.store.get('track', null);
  const card = t => {
    const save = PMS.current; PMS.use(t.id);
    const c = PMS.config, q = PMS.questions, secs = (PMS.materials && PMS.materials.sections || []).length;
    const stats = { closed: q.filter(x => x.type === 'closed').length, open: q.filter(x => x.type === 'open').length, gen: PMS.generators.length };
    PMS.use(save);
    return `<a class="track card ${cur === t.id ? 'cur' : ''}" href="#/${t.id}/home">
      <span class="track-logo">${t.id === 'pms1' ? 'P1' : 'P2'}</span>
      <h2>${esc(t.short)} — ${esc(t.name.split('—')[1].trim())}</h2>
      <p class="mut">${t.id === 'pms1' ? 'Maliyyə Hesabatlarının Beynəlxalq Standartları: Konseptual Əsaslar, MUBS, MHBS, şərhlər, «Mühasibat uçotu haqqında» Qanun və uçot qaydaları.' : 'Vergi Məcəlləsi, Mülki Məcəllə, Əmək Məcəlləsi, sosial sığorta qanunvericiliyi və «Sahibkarlıq fəaliyyəti haqqında» Qanun.'}</p>
      <ul class="facts-list"><li><b>${c.full.closed}</b> qapalı + <b>${c.full.open}</b> açıq tapşırıq, ${c.full.minutes} dəqiqə</li>
      <li><b>${secs}</b> mühazirə · <b>${stats.closed + stats.open}</b> sual${stats.gen ? ` · <b>${stats.gen}</b> növ hesablama generatoru` : ''}</li>
      <li class="mut small">Sertifikat növü: ${esc(c.certificate)}</li></ul>
      <span class="btn">${cur === t.id ? 'Davam et' : 'Bu mərhələyə hazırlaş'} →</span></a>`;
  };
  app.innerHTML = `<section class="hero start"><p class="eyebrow">Peşəkar mühasib sertifikatı</p><h1>Hansı mərhələyə hazırlaşırsınız?</h1>
    <p class="lead">Seçiminiz yadda saxlanılır. İstənilən vaxt yuxarıdakı loqoya və ya "Mərhələni dəyiş" düyməsinə klikləyərək digər mərhələyə keçə bilərsiniz. Hər mərhələnin irəliləyişi ayrıca saxlanılır.</p></section>
    <div class="tracks">${Object.values(PMS.tracks).map(card).join('')}</div>`;
};
