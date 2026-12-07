// PMS-2 (II mərhələ — qanunvericilik): imtahan qaydaları və hazırlıq planı.
// Mənbə: NK-nın 22.05.2019 tarixli 237 nömrəli qərarı ilə təsdiq edilmiş Qaydalar və rəsmi imtahan proqramı.
PMS.use('pms2');
PMS.materials = {
  research: {
    title: 'II mərhələ nəyi əhatə edir?',
    points: [
      'İmtahanın ikinci mərhələsi büdcə, vergi, mülki və əmək qanunvericiliyi üzrə sualları əhatə edir (Qaydalar, b. 2.6).',
      'Seçdiyiniz növ — "Kiçik və Orta Sahibkarlıq Subyektləri üçün MHBS və MHBS üzrə PMS" — üçün büdcə qanunvericiliyi sualları verilmir. Bölgü belədir: bütün 5 açıq tapşırıq və 15 qapalı tapşırıq vergi qanunvericiliyi, 15 qapalı tapşırıq mülki qanunvericilik, 5 qapalı tapşırıq əmək qanunvericiliyi üzrə (b. 2.18, 2.18.1).',
      'Rəsmi proqrama görə vergi hissəsi Vergi Məcəlləsinin I–XVII fəsillərini (ümumi müddəalar, vergi nəzarəti, məsuliyyət, gəlir və mənfəət vergiləri, ƏDV, aksizlər, əmlak, torpaq, yol, mədən və sadələşdirilmiş vergilər) əhatə edir.',
      'Əmək hissəsi Əmək Məcəlləsinin iş vaxtı, məzuniyyət, əməyin ödənilməsi və maddi məsuliyyət fəsillərini, habelə sosial sığorta, tibbi sığorta, işsizlikdən sığorta qanunlarını və Nazirlər Kabinetinin müvafiq qərarlarını əhatə edir.',
      'Mülki hissə Mülki Məcəllənin şəxslər, əşya hüququ, əqdlər, iddia müddəti, öhdəliklər və müqavilələr (alğı-satqı, icarə, lizinq, podrat, komissiya, bank hesabı və s.), qiymətli kağızlar bölmələrini və «Sahibkarlıq fəaliyyəti haqqında» Qanunu əhatə edir.',
    ],
    format: [
      'İmtahan 3 saatdır və 40 test tapşırığından ibarətdir: 35 qapalı və 5 açıq tipli tapşırıq (Qaydalar, b. 2.15, 2.17).',
      'Bal bölgüsü: qapalı tapşırıqlardan 20-si 1 bal, 15-i 2 bal; açıq tapşırıqların hər biri 10 bal — cəmi 100 bal (b. 2.19). Açıq tapşırıqlar (hamısı vergi üzrə) balın yarısını verir.',
      'Sertifikat almaq üçün hər mərhələdən ayrılıqda 50 və daha çox bal toplamaq lazımdır (b. 2.20). Birinci mərhələnin nəticəsi ikinci mərhələdən keçənədək qüvvədə qalır.',
      'Hər mərhələ üçün ödəniş 50 manatdır (b. 2.25).',
    ],
    sources: ['https://www.maliyye.gov.az/uploads/static-pages/files/5cf4f248cb8ae.pdf', 'https://www.muhasib.az/Muhasibat/teshkili/senedler/PMS_proqram.pdf', 'https://e-qanun.az/framework/46948', 'https://e-qanun.az/framework/46943', 'https://e-qanun.az/framework/46944'],
  },
  plan: [
    { day: '1 (7 dek)', task: 'Mühazirə 1–3: Vergi Məcəlləsinin ümumi müddəaları, vergi ödəyicisi və vergi orqanları. "Vergi — ümumi" mövzusu üzrə məşq.' },
    { day: '2 (8 dek)', task: 'Mühazirə 4–6: vergi nəzarəti, məsuliyyət, şikayət, ödəmə qaydaları. Müddətləri (15 gün, 30 iş günü, 60 iş günü, 3 ay, 3 il, 5 il) cədvəl kimi yazın. Faiz və sanksiya hesablamaları.' },
    { day: '3 (9 dek)', task: 'Mühazirə 7: gəlir vergisi — 2026 dərəcələri və azadolmalar. "Yeni rəqəmlərlə hesablama" rejimində 15 tapşırıq.' },
    { day: '4 (10 dek)', task: 'Mühazirə 8: mənfəət vergisi, amortizasiya və təmir normaları, ödəmə mənbəyində vergi. Mini sınaq.' },
    { day: '5 (11 dek)', task: 'Mühazirə 9–11: ƏDV, aksiz, əmlak, torpaq, yol, mədən və sadələşdirilmiş vergi. Bütün vergi açıq tapşırıqlarını işləyin.' },
    { day: '6 (12 dek)', task: 'Tam sınaq #1. Səhvlərin vergi hissəsini mühazirələrin "Diqqət" bloklarına görə təkrarlayın.' },
    { day: '7 (13 dek)', task: 'Mühazirə 12–16: Əmək Məcəlləsi — tətbiq dairəsi, ixtisar təminatları, iş vaxtı, istirahət, məzuniyyətlər. Məzuniyyət haqqı hesablaması.' },
    { day: '8 (14 dek)', task: 'Mühazirə 17–20: əməyin ödənilməsi, tutulmalar, orta əmək haqqı, maddi məsuliyyət, sosial/tibbi/işsizlik sığortası (2026). Əmək mövzuları üzrə məşq.' },
    { day: '9 (15 dek)', task: 'Mühazirə 21–23: Mülki Məcəllə — şəxslər, MMC və SC, əşya hüququ və girov.' },
    { day: '10 (16 dek)', task: 'Mühazirə 24–26: əqdlər, iddia müddəti, müqavilə, öhdəliklərin təmin edilməsi və xitamı. Tam sınaq #2.' },
    { day: '11 (17 dek)', task: 'Mühazirə 27–29: müqavilə növləri, bank, hesablaşmalar, qiymətli kağızlar, deliktlər. Mülki mövzular üzrə məşq.' },
    { day: '12 (18 dek)', task: 'Tam sınaq #3 + "Səhvlərim" bölməsinin tam təkrarı.' },
    { day: '13 (19 dek)', task: 'Yüngül təkrar: vergi dərəcələri, müddətlər və 2026 dəyişiklikləri cədvəlləri. Dincəlmək. İmtahan — 20 dekabr 2026.' },
  ],
  sections: [],
  konspekt: [],
};
PMS.use('pms1');
