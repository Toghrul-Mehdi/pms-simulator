// Nüvə: qlobal ad fəzası, konfiqurasiya, köməkçi funksiyalar, localStorage.
// İki imtahan "trek"i var: pms1 (mühasibat uçotu) və pms2 (qanunvericilik).
// PMS.config, PMS.T, PMS.questions, PMS.generators, PMS.materials cari trekin obyektlərinə yönəlir.
window.PMS = { views: {}, sources: {} };
PMS.tracks = {
  pms1: {
    id: 'pms1', short: 'PMS-1', name: 'I mərhələ — Mühasibat uçotu',
    config: {
      certificate: 'Maliyyə hesabatları (MHBS)',
      full: { closed: 30, open: 10, minutes: 180 },
      mini: { closed: 10, open: 3, minutes: 30 },
      // Rəsmi bal bölgüsü (NK-nın 22.05.2019 tarixli 237 nömrəli qərarı, b. 2.19):
      // qapalı: 20 × 1 bal + 10 × 2 bal; açıq: 8 × 5 bal + 2 × 10 bal = 100.
      points: { closed: [[20, 1], [10, 2]], open: [[8, 5], [2, 10]] },
      passPercent: 50,
      generatedShare: 0.4, // açıq tapşırıqların hansı hissəsi generatordan gəlir
    },
    T: {
      F: 'Konseptual əsaslar / IAS 1', E: 'IAS 8 / IAS 10', I2: 'IAS 2 Ehtiyatlar', I16: 'IAS 16 Əsas vəsaitlər',
      I36: 'IAS 36 Dəyərsizləşmə', I38: 'IAS 38 / 40 / 23 / 20', L: 'IFRS 16 İcarə', R: 'IFRS 15 Gəlir',
      P: 'IAS 37 Ehtiyatlar', X: 'IAS 12 Mənfəət vergisi', FI: 'IFRS 9 / IAS 32', G: 'IFRS 10 / 3 / IAS 28',
      OT: 'IAS 7 / 21 / 33 / 19 / 13 / 5 / 24', N: 'Digər standartlar (IFRS 1, 2, 8, 11, IAS 34, 41)',
    },
    questions: [], generators: [], materials: null,
  },
  pms2: {
    id: 'pms2', short: 'PMS-2', name: 'II mərhələ — Qanunvericilik',
    config: {
      certificate: 'KOS üçün MHBS və MHBS üzrə PMS',
      full: { closed: 35, open: 5, minutes: 180 },
      mini: { closed: 12, open: 2, minutes: 30 },
      // Rəsmi bal bölgüsü (b. 2.19): qapalı 20 × 1 bal + 15 × 2 bal; açıq 5 × 10 bal = 100.
      points: { closed: [[20, 1], [15, 2]], open: [[5, 10]] },
      passPercent: 50,
      generatedShare: 0.6,
      // b. 2.18.1: vergi — 15 qapalı + 5 açıq, mülki — 15 qapalı, əmək — 5 qapalı.
      blueprint: { closed: { VERGI: 15, MULKI: 15, EMEK: 5 }, open: { VERGI: 5 } },
    },
    T: {},
    questions: [], generators: [], materials: null,
  },
};
PMS.current = 'pms1';
PMS.use = id => { PMS.current = id; };
['config', 'T', 'questions', 'generators', 'materials'].forEach(k => Object.defineProperty(PMS, k, {
  get: () => PMS.tracks[PMS.current][k],
  set: v => { PMS.tracks[PMS.current][k] = v; },
}));

PMS.util = {
  esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  time(s) { s = Math.max(0, s); const p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; },
  parse: v => Number(String(v).replace(/\s/g, '').replace(',', '.')),
  money: n => Number(n).toLocaleString('ru-RU', { maximumFractionDigits: 2 }).replace(/ /g, ' '),
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  ri: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: a => a[Math.floor(Math.random() * a.length)],
  round: (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d,
};

// localStorage: PMS-1 üçün köhnə açarlar saxlanılır, PMS-2 üçün "pms2_" prefiksi əlavə olunur.
const key = k => 'pms_' + (k === 'track' || PMS.current === 'pms1' ? '' : PMS.current + '_') + k;
PMS.store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(key(k))); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(key(k), JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(key(k)); } catch {} },
};
