// PMS-2 hesablama generatorları: hər çağırışda yeni rəqəmlərlə vergi, əmək və sosial sığorta tapşırığı.
// Qaydalar mühazirələrdəki maddələrə əsaslanır (2026-cı il dərəcələri).
(function () {
  PMS.use('pms2');
  const { ri, pick, round, money: f } = PMS.util;
  const T = PMS.T, G = PMS.bank.gen;
  const r2 = x => round(x, 2);

  // Özəl qeyri-neft sektoru: muzdlu işdən aylıq gəlir vergisi (m. 101.1-1, 102.1.6)
  const pitPrivate = w => w <= 2500 ? Math.max(0, w - 200) * 0.03 : w <= 8000 ? 75 + (w - 2500) * 0.1 : 625 + (w - 8000) * 0.14;
  const pitPrivateTxt = w => w <= 2500 ? `(${f(w)} − 200) × 3% = ${f(r2(pitPrivate(w)))}` : w <= 8000 ? `75 + (${f(w)} − 2 500) × 10% = ${f(r2(pitPrivate(w)))}` : `625 + (${f(w)} − 8 000) × 14% = ${f(r2(pitPrivate(w)))}`;
  // Sosial sığorta (SSQ m. 14.4; 2026 bukleti)
  const ssEmp = w => w <= 200 ? w * 0.03 : w <= 8000 ? 6 + (w - 200) * 0.1 : 786 + (w - 8000) * 0.1;
  const ssEr = w => w <= 200 ? w * 0.22 : w <= 8000 ? 44 + (w - 200) * 0.15 : 1214 + (w - 8000) * 0.11;
  const its = w => w <= 2500 ? w * 0.02 : 50 + (w - 2500) * 0.005;

  G(T.GV, () => {
    const w = pick([ri(5, 24) * 100, ri(26, 79) * 100, ri(81, 150) * 100]);
    return { text: `2026-cı il. Neft-qaz sahəsində fəaliyyəti olmayan özəl şirkətdə işçinin əsas iş yerində aylıq əmək haqqı ${f(w)} AZN. Aylıq gəlir vergisi (AZN)?`, answer: r2(pitPrivate(w)), explanation: pitPrivateTxt(w) + (w <= 2500 ? ' (200 manat azadolma — m. 102.1.6).' : ' (2 500-dən çox — azadolma yoxdur).') };
  });
  G(T.GV, () => {
    const w = pick([ri(5, 24) * 100, ri(26, 80) * 100]);
    const tax = w <= 2500 ? (w - 200) * 0.14 : 350 + (w - 2500) * 0.25;
    return { text: `Dövlət müəssisəsində (əsas iş yeri) aylıq əmək haqqı ${f(w)} AZN. Gəlir vergisi (AZN)?`, answer: r2(tax), explanation: w <= 2500 ? `(${f(w)} − 200) × 14% = ${f(r2(tax))} (m. 101.1, 102.1.6).` : `350 + (${f(w)} − 2 500) × 25% = ${f(r2(tax))} (m. 101.1).` };
  });
  G(T.GV, () => {
    const inc = ri(40, 200) * 1000, exp = round(inc * pick([0.4, 0.5, 0.6, 0.7]));
    return { text: `Fərdi sahibkarın (ƏDV ödəyicisi, ümumi rejim) illik gəliri ${f(inc)} AZN, gəlirdən çıxılan xərcləri ${f(exp)} AZN. Gəlir vergisi (AZN)?`, answer: (inc - exp) * 0.2, explanation: `(${f(inc)} − ${f(exp)}) × 20% = ${f((inc - exp) * 0.2)} (m. 101.3).` };
  });
  G(T.GV, () => {
    const g = ri(26, 90) * 100;
    return { text: `Fiziki şəxs il ərzində ailə üzvü olmayan şəxsdən ${f(g)} AZN dəyərində hədiyyə alıb. Gəlir vergisinə cəlb olunan məbləğ (AZN)?`, answer: g - 2500, explanation: `${f(g)} − 2 500 = ${f(g - 2500)} (m. 102.1.3).` };
  });
  G(T.MV, () => {
    const inc = ri(50, 300) * 10000, exp = round(inc * pick([0.6, 0.7, 0.75, 0.8])), loss = pick([0, ri(1, 5) * 10000]);
    const base = Math.max(0, inc - exp - loss);
    return { text: `Müəssisənin illik gəliri ${f(inc)} AZN, gəlirdən çıxılan xərcləri ${f(exp)} AZN${loss ? `, əvvəlki illərdən keçirilən zərər ${f(loss)} AZN` : ''}. Mənfəət vergisi (AZN)?`, answer: base * 0.2, explanation: `(${f(inc)} − ${f(exp)}${loss ? ` − ${f(loss)}` : ''}) × 20% = ${f(base * 0.2)} (m. 105.1${loss ? ', 121.1' : ''}).` };
  });
  G(T.MV, () => {
    const prev = ri(10, 90) * 4000;
    return { text: `Müəssisənin keçən il üzrə mənfəət vergisi ${f(prev)} AZN-dir. Cari ilin hər rübü üçün cari vergi ödəməsi (AZN)?`, answer: prev / 4, explanation: `${f(prev)} / 4 = ${f(prev / 4)}; rüb bitdikdən sonra 15 gündən gec olmayaraq (m. 151.1).` };
  });
  G(T.MV, () => {
    const kind = pick([['dividend', 5, 'm. 122.1'], ['faiz', 10, 'm. 123'], ['icarə haqqı (qeyri-yaşayış sahəsi)', 14, 'm. 124.1'], ['royalti', 14, 'm. 124.1']]);
    const amt = ri(10, 200) * 100;
    return { text: `Rezident müəssisə ${kind[0]} kimi ${f(amt)} AZN hesablayıb. Ödəmə mənbəyində tutulmalı vergi (AZN)?`, answer: r2(amt * kind[1] / 100), explanation: `${f(amt)} × ${kind[1]}% = ${f(r2(amt * kind[1] / 100))} (${kind[2]}).` };
  });
  G(T.MV, () => {
    const a = pick([['bina', 7], ['maşın və avadanlıq', 20], ['hesablama texnikası', 25], ['nəqliyyat vasitəsi', 25]]);
    const cost = ri(4, 80) * 1000;
    return { text: `Müəssisə ${f(cost)} AZN dəyərində ${a[0]} alıb. Vergi məqsədləri üçün maksimum illik amortizasiya (ilk il, AZN)?`, answer: r2(cost * a[1] / 100), explanation: `${f(cost)} × ${a[1]}% = ${f(r2(cost * a[1] / 100))} (m. 114.3).` };
  });
  G(T.MV, () => {
    const a = pick([['bina', 2], ['maşın və avadanlıq', 5], ['digər əsas vəsait', 3]]);
    const nbv = ri(10, 100) * 10000, rep = round(nbv * a[1] / 100 * pick([1.4, 1.6, 2, 2.5]));
    const lim = nbv * a[1] / 100;
    return { text: `${a[0][0].toUpperCase() + a[0].slice(1)} qrupunun ilin əvvəlinə qalıq dəyəri ${f(nbv)} AZN, il ərzində təmir xərci ${f(rep)} AZN. Gəlirdən birbaşa çıxılan təmir xərci (AZN)?`, answer: lim, explanation: `Hədd ${a[1]}%: ${f(nbv)} × ${a[1]}% = ${f(lim)}; artıq ${f(rep - lim)} qalıq dəyərinə əlavə edilir (m. 115).` };
  });
  G(T.ED, () => {
    const sale = ri(50, 500) * 1000, inp = round(sale * 0.18 * pick([0.3, 0.5, 0.6, 0.8]));
    return { text: `Ay ərzində ƏDV-yə cəlb olunan satış (ƏDV-siz) ${f(sale)} AZN, qaydasına uyğun əvəzləşdirilən alış ƏDV-si ${f(inp)} AZN. Büdcəyə ödəniləcək ƏDV (AZN)?`, answer: r2(sale * 0.18 - inp), explanation: `${f(sale)} × 18% − ${f(inp)} = ${f(r2(sale * 0.18))} − ${f(inp)} = ${f(r2(sale * 0.18 - inp))} (m. 173.1, 174.1).` };
  });
  G(T.ED, () => {
    const net = ri(5, 300) * 1000, gross = net * 1.18;
    return { text: `ƏDV daxil olmaqla satış məbləği ${f(gross)} AZN. Hesablanmış ƏDV (AZN)?`, answer: r2(gross * 18 / 118), explanation: `${f(gross)} × 18/118 = ${f(r2(gross * 18 / 118))}.` };
  });
  G(T.ED, () => {
    const tot = ri(20, 80) * 10000, share = pick([0.6, 0.7, 0.75, 0.8, 0.9]), taxable = round(tot * share), inp = ri(10, 60) * 1000;
    return { text: `Ümumi dövriyyə ${f(tot)} AZN, onlardan ƏDV-yə cəlb olunan ${f(taxable)} AZN, qalanı azaddır. Alış üzrə ödənilmiş ƏDV ${f(inp)} AZN. Əvəzləşdirilən ƏDV (AZN)?`, answer: r2(inp * share), explanation: `Xüsusi çəki ${f(taxable)}/${f(tot)} = ${share * 100}%; ${f(inp)} × ${share * 100}% = ${f(r2(inp * share))} (m. 175.4).` };
  });
  G(T.VN, () => {
    const amt = ri(5, 100) * 1000, d = ri(10, 120);
    return { text: `${f(amt)} AZN vergi ödəmə müddətindən ${d} gün gec ödənilib. Hesablanan faiz (AZN)?`, answer: r2(amt * 0.001 * d), explanation: `${f(amt)} × 0,1% × ${d} = ${f(r2(amt * 0.001 * d))} (m. 59.1).` };
  });
  G(T.VN, () => {
    const amt = ri(4, 200) * 500;
    return { text: `Səyyar vergi yoxlaması zamanı ${f(amt)} AZN vergi azaldılması aşkar edilib. Maliyyə sanksiyası (AZN)?`, answer: amt * 0.5, explanation: `${f(amt)} × 50% = ${f(amt * 0.5)} (m. 58.1).` };
  });
  G(T.EV, () => {
    const b = ri(20, 200) * 10000, e = ri(20, 200) * 10000;
    return { text: `Müəssisənin əsas vəsaitlərinin qalıq dəyəri ilin əvvəlinə ${f(b)} AZN, ilin sonuna ${f(e)} AZN. Əmlak vergisi (AZN)?`, answer: r2((b + e) / 2 * 0.01), explanation: `(${f(b)} + ${f(e)}) / 2 = ${f((b + e) / 2)}; × 1% = ${f(r2((b + e) / 2 * 0.01))} (m. 198.2, 202.1.1).` };
  });
  G(T.EV, () => {
    const prev = ri(5, 100) * 500;
    return { text: `Müəssisənin keçən ilin əmlak vergisi ${f(prev)} AZN-dir. Cari ilin hər rübü üzrə cari ödəmə (AZN)?`, answer: r2(prev * 0.2), explanation: `${f(prev)} × 20% = ${f(r2(prev * 0.2))}; hər rübün ikinci ayının 15-dək (m. 201.3).` };
  });
  G(T.EV, () => {
    const ha = ri(2, 40), sq = ha * 10000;
    return { text: `Müəssisənin ${ha} hektar (${f(sq)} kv.m) kənd təsərrüfatı torpağı var (şərti bal tətbiq edilmir). İllik torpaq vergisi (AZN)?`, answer: sq / 100 * 2, explanation: `${f(sq)} / 100 × 2 = ${f(sq / 100 * 2)} (m. 206.1).` };
  });
  G(T.SV, () => {
    const rev = ri(10, 48) * 1000, other = pick([0, ri(1, 5) * 500]);
    return { text: `ƏDV ödəyicisi olmayan fərdi sahibkarın (12 aylıq dövriyyəsi 200 000 manatdan az) rüblük hasilatı ${f(rev)} AZN${other ? `, satışdankənar gəliri ${f(other)} AZN` : ''}. Sadələşdirilmiş vergi (AZN)?`, answer: r2((rev + other) * 0.02), explanation: `${f(rev + other)} × 2% = ${f(r2((rev + other) * 0.02))} (m. 219.1, 220.1).` };
  });
  G(T.SV, () => {
    const tot = ri(210, 320) * 1000, pos = ri(40, 180) * 1000;
    const counted = tot - pos * 0.5;
    return { text: `Pərakəndə ticarət subyektinin ardıcıl 12 aylıq dövriyyəsi ${f(tot)} AZN, onlardan POS-terminal ilə nağdsız ${f(pos)} AZN. Sadələşdirilmiş vergi həddinin hesablanmasında nəzərə alınan dövriyyə (AZN)?`, answer: counted, explanation: `${f(tot)} − ${f(pos)} × 0,5 = ${f(counted)} (m. 218.1-1); ${counted <= 200000 ? '200 000-dən çox deyil — 2% hüququ saxlanılır.' : '200 000-dən çoxdur.'}` };
  });

  // ---- Əmək və sosial sığorta (məşq üçün; sınaqda açıq tapşırıqlar yalnız vergi üzrədir)
  G(T.SS, () => {
    const w = pick([ri(3, 24) * 100, ri(26, 79) * 100]);
    return { text: `2026, özəl qeyri-neft sektoru. Aylıq əmək haqqı ${f(w)} AZN. İşəgötürənin ödədiyi məcburi dövlət sosial sığorta haqqı (AZN)?`, answer: r2(ssEr(w)), explanation: `44 + (${f(w)} − 200) × 15% = ${f(r2(ssEr(w)))} (SSQ m. 14.4).` };
  });
  G(T.SS, () => {
    const w = pick([ri(3, 24) * 100, ri(26, 79) * 100]);
    const pit = pitPrivate(w), ss = ssEmp(w), it = its(w), un = w * 0.005, net = w - pit - ss - it - un;
    return { text: `2026, özəl qeyri-neft sektoru, əsas iş yeri. Aylıq hesablanmış əmək haqqı ${f(w)} AZN. Gəlir vergisi, sosial sığorta, icbari tibbi sığorta və işsizlikdən sığorta tutulduqdan sonra işçiyə ödənilən məbləğ (AZN)?`, answer: r2(net), tolerance: 1, explanation: `Gəlir vergisi ${f(r2(pit))}; DSMF ${f(r2(ss))} (6 + 10%); İTS ${f(r2(it))}; işsizlik ${f(r2(un))} (0,5%). Xalis = ${f(r2(net))}.` };
  });
  G(T.EZ, () => {
    const avg = ri(40, 120) * 30.4 / 2, days = pick([21, 24, 28, 30]);
    const total = round(avg * 12), day = total / 12 / 30.4;
    return { text: `İşçinin məzuniyyətdən əvvəlki 12 təqvim ayında hesablanmış əmək haqqı ${f(total)} AZN-dir. ${days} təqvim günü məzuniyyət haqqı (AZN)?`, answer: r2(day * days), tolerance: 1, explanation: `${f(total)} / 12 / 30,4 = ${f(r2(day))} AZN/gün; × ${days} = ${f(r2(day * days))} (m. 140.3).` };
  });
  G(T.EW, () => {
    const y = ri(0, 15) + pick([0.5, 0]), w = ri(8, 40) * 100;
    const k = y < 1 ? 1 : y < 5 ? 1.4 : y < 10 ? 1.7 : 2;
    return { text: `Ştat ixtisarı ilə işdən çıxarılan işçinin həmin işəgötürəndə stajı ${String(y).replace('.', ',')} il, orta aylıq əmək haqqı ${f(w)} AZN. Minimum işdənçıxarma müavinəti (AZN)?`, answer: r2(w * k), explanation: `Staj pilləsi üzrə əmsal ${String(k).replace('.', ',')} (m. 77.3): ${f(w)} × ${String(k).replace('.', ',')} = ${f(r2(w * k))}.` };
  });
  G(T.EO, () => {
    const h = ri(6, 20), n = ri(2, 12);
    return { text: `Vaxtamuzd işçinin saatlıq tarif maaşı ${h} AZN. İşçi ay ərzində ${n} saat iş vaxtından artıq işləyib. Artıq işə görə minimum ödəniş (AZN)?`, answer: h * 2 * n, explanation: `${h} × 2 × ${n} = ${h * 2 * n} (m. 165.1).` };
  });
  G(T.EO, () => {
    const a = ri(10, 30) * 100, b = ri(10, 30) * 100, d1 = ri(19, 22), d2 = ri(19, 22), k = ri(2, 5);
    const day = (a + b) / (d1 + d2);
    return { text: `İşçinin son iki ayda əmək haqqı ${f(a)} və ${f(b)} AZN, həmin aylarda ${d1} və ${d2} iş günü olub. İşçi ${k} iş günü şahid kimi məhkəməyə çağırılıb. Saxlanılan orta əmək haqqı (AZN)?`, answer: r2(day * k), tolerance: 1, explanation: `(${f(a)} + ${f(b)}) / ${d1 + d2} = ${f(r2(day))} AZN/gün; × ${k} = ${f(r2(day * k))} (m. 177.2, 179).` };
  });
})();
PMS.use('pms1');
