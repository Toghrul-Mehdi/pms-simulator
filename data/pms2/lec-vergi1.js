// PMS-2 mühazirələri: Vergi Məcəlləsi, I–VII fəsillər (proqramın 1–7-ci bəndləri).
// "m." — Vergi Məcəlləsinin maddə nömrəsi. Əsas mətn: e-qanun.az; 2024–2026 dəyişiklikləri DVX kitabçalarından.
(function () {
  PMS.use('pms2');
  const { P, U, E, J, TB, W, add } = PMS.lec;
  const T = { VG: 'Vergi — ümumi müddəalar və vergi orqanları', VN: 'Vergi — nəzarət, məsuliyyət, şikayət', VO: 'Vergi — ödəmə qaydaları və vergi öhdəliyi' };
  Object.assign(PMS.T, T);
  const G = 'Vergi Məcəlləsi';

  add(1, 'v-umumi', G, 'I fəsil — Ümumi müddəalar', T.VG, ['VM', 'PROQ2'],
    'Vergi Məcəlləsinin nəyi tənzimlədiyi, vergi sistemi, vergi anlayışı və vergitutma elementləri. Bu fəsildən tez-tez "hansı vergi hansı qrupa aiddir" və "vergi hansı elementlər müəyyən edildikdə müəyyən edilmiş sayılır" tipli suallar düşür.',
    [
      P('Məcəllənin tənzimlədiyi münasibətlər',
        'Vergi Məcəlləsi Azərbaycan Respublikasında vergi sistemini, vergitutmanın ümumi əsaslarını, vergilərin müəyyən edilməsi, ödənilməsi və yığılması qaydalarını, vergi ödəyicilərinin və vergi orqanlarının hüquq və vəzifələrini, vergi nəzarətinin forma və metodlarını, vergi qanunvericiliyinin pozulmasına görə məsuliyyəti və şikayət qaydalarını müəyyən edir (m. 1.1). Məcəllə ilə Naxçıvan Muxtar Respublikasında və bələdiyyələrdə vergitutmanın ümumi əsasları da müəyyən edilir (m. 1.2).',
        'Vergi qanunvericiliyi Konstitusiyadan, Vergi Məcəlləsindən və onlara uyğun qəbul edilmiş qanunvericilik aktlarından ibarətdir (m. 2.1). Məcəllənin əsasında qəbul edilmiş normativ aktlar ona zidd olmamalıdır (m. 2.2).'),
      P('Vergitutmanın prinsipləri',
        'Vergi qanunvericiliyi vergitutmanın ümumi, bərabər və ədalətli olmasına əsaslanır (m. 3.1); vergilər iqtisadi cəhətdən əsaslandırılmalıdır (m. 3.2). Konstitusiya hüquqlarının həyata keçirilməsinə maneçilik törədən və vahid iqtisadi məkanı pozan vergilər müəyyən edilə bilməz (m. 3.3–3.4).'),
      TB('Vergi sistemi (m. 4–8)',
        ['Qrup', 'Vergilər'],
        ['Dövlət vergiləri (m. 6.1)', 'fiziki şəxslərin gəlir vergisi; hüquqi şəxslərin mənfəət vergisi (bələdiyyə mülkiyyətindəki müəssisələr istisna); ƏDV; aksizlər; hüquqi şəxslərin əmlak vergisi; hüquqi şəxslərin torpaq vergisi; yol vergisi; mədən vergisi; sadələşdirilmiş vergi'],
        ['Muxtar respublika vergiləri (m. 7)', 'Naxçıvan MR-də tutulan dövlət vergiləri (yol vergisi istisna olmaqla)'],
        ['Yerli (bələdiyyə) vergiləri (m. 8.1)', 'fiziki şəxslərin torpaq və əmlak vergiləri; yerli əhəmiyyətli tikinti materialları üzrə mədən vergisi; bələdiyyə mülkiyyətindəki müəssisələrin mənfəət vergisi']),
      P('Vergitutmanın formaları və pul vahidi',
        'Vergilər üç formada tutulur (m. 5.0): bilavasitə mənbədən — gəlir əldə edilənədək; bəyannamə üzrə — gəlir əldə edildikdən sonra; bildiriş üzrə — vergi orqanının və ya bələdiyyənin təqdim etdiyi tədiyə bildirişi əsasında. Vergilər manatla hesablanır və ödənilir (m. 9).'),
      P('Vergi anlayışı və vergitutma elementləri',
        'Vergi — dövlətin və bələdiyyələrin fəaliyyətinin maliyyə təminatı məqsədilə vergi ödəyicilərinin mülkiyyətində olan pul vəsaitlərinin özgəninkiləşdirilməsi şəklində dövlət və yerli büdcələrə, habelə məqsədli dövlət fondlarına köçürülən məcburi, fərdi, əvəzsiz ödənişdir (m. 11).',
        'Vergi yalnız vergi ödəyicisi və aşağıdakı elementlər müəyyən edildikdə müəyyən edilmiş sayılır (m. 12.1): vergitutma obyekti; vergitutma bazası; vergi dövrü; vergi dərəcəsi; verginin hesablanması qaydası; verginin ödənilməsi qaydası və müddəti. Vergi güzəştləri isə Məcəllə ilə nəzərdə tutulan əsaslarla müəyyən edilə bilər (m. 12.2).'),
      P('Əsas anlayışlar və bazar qiyməti',
        'Məcəllənin 13-cü maddəsi bütün sonrakı fəsillərdə işlənən anlayışları verir. Məsələn, şəxs — istənilən fiziki və ya hüquqi şəxs, qeyri-rezidentin daimi nümayəndəliyi, filialı və digər bölməsidir (m. 13.2.1); vergi ödəyicisi — vergitutma obyektlərindən vergini ödəməli olan istənilən şəxsdir (m. 13.2.4). ƏDV-nin məqsədləri üçün qeyri-maddi aktivlər, pul vəsaiti və torpaq mal sayılmır (m. 13.2.8).',
        'Bazar qiyməti — malın (işin, xidmətin) tələblə təklifin qarşılıqlı təsiri nəticəsində formalaşan qiymətidir (m. 14.1). Başqa hal nəzərdə tutulmayıbsa, vergitutma məqsədləri üçün tərəflərin əməliyyatda təsbit etdiyi qiymət qəbul edilir və əksi sübut edilməyənədək bazar qiyməti sayılır (m. 14.2). Qarşılıqlı asılı şəxslər arasında və müqayisə edilə bilən məlumat olmadıqda transfer qiyməti xüsusi üsullarla müəyyən edilir (m. 14-1).'),
      W('Yol vergisi muxtar respublika vergilərinə aid deyil.', 'Fiziki şəxslərin torpaq və əmlak vergisi bələdiyyə vergiləridir, hüquqi şəxslərinki isə dövlət vergiləridir.'),
    ]);

  add(2, 'v-odeyici', G, 'II fəsil — Vergi ödəyicisi, vergi agenti, daimi nümayəndəlik', T.VG, ['VM'],
    'Vergi ödəyicisinin hüquq və vəzifələri, vergi agenti, qarşılıqlı asılı şəxslər və daimi nümayəndəlik anlayışları.',
    [
      P('Vergi ödəyicisinin hüquq və vəzifələri',
        'Vergi ödəyicisinin hüquqlarına (m. 15.1) qüvvədə olan vergilər barədə məlumat almaq, vergi güzəştlərindən istifadə etmək, artıq ödənilmiş vergilərin qaytarılmasını və ya əvəzləşdirilməsini tələb etmək, vergi yoxlamalarının nəticələri ilə tanış olmaq, vergi orqanlarının qərarlarından şikayət vermək, kommersiya və vergi sirrinin qorunmasını tələb etmək daxildir.',
        'Vergi ödəyicisinin əsas vəzifələri (m. 16.1): qanunla müəyyən edilmiş vergiləri ödəmək; vergi orqanında uçota alınmaq; gəlirlərin, xərclərin və vergitutma obyektlərinin uçotunu aparmaq; bəyannamələri vaxtında təqdim etmək; vergi orqanının qanuni tələblərini yerinə yetirmək; uçot sənədlərini müəyyən olunmuş müddətdə saxlamaq və s.'),
      P('Vergi agenti',
        'Vergi agenti — Məcəlləyə uyğun olaraq vergini hesablamağa, onu vergi ödəyicisindən tutmağa və təyinatı üzrə köçürməyə borclu olan şəxsdir (m. 17.1). Vergi agentinin vəzifələri vergi ödəyicisinin vəzifələrinə bərabərdir; ödəmə mənbəyində tutulmalı olan vergini tutmadıqda və ya büdcəyə köçürmədikdə vergi agenti həmin vergi məbləğinə görə məsuliyyət daşıyır (m. 92).'),
      P('Qarşılıqlı asılı şəxslər',
        'Qarşılıqlı asılı şəxslər — aralarındakı münasibətlər fəaliyyətlərinin iqtisadi nəticələrinə bilavasitə təsir göstərə bilən fiziki və (və ya) hüquqi şəxslərdir (m. 18.1). Bunlara aiddir (m. 18.2): bir şəxs digərinin nizamnamə kapitalında birbaşa və ya dolayısı ilə azı 20 faiz iştirak payına (səs hüququna) malik olduqda; bir şəxs digərinə xidməti vəziyyətinə görə tabe olduqda və ya onun nəzarətində olduqda; şəxslər üçüncü şəxsin nəzarətində olduqda; ailə üzvləri. Asılı şəxslər arasında əməliyyatlarda qiymət bazar qiymətinə uyğunluğu baxımından yoxlana bilər (m. 14).'),
      P('Daimi nümayəndəlik',
        'Qeyri-rezidentin daimi nümayəndəliyi — onun istənilən 12 ay ərzində Azərbaycan Respublikasında üst-üstə 90 gündən az olmayaraq bilavasitə və ya müvəkkil şəxs vasitəsilə tam və ya qismən sahibkarlıq fəaliyyətini həyata keçirdiyi yerdir (m. 19.1). Daimi nümayəndəlik vasitəsilə fəaliyyət göstərən qeyri-rezident həmin nümayəndəliyə aid mənfəətə görə vergi ödəyir; nümayəndəliyə aid olmayan Azərbaycan mənbəyindən gəlirlərdən isə vergi ödəmə mənbəyində tutulur (m. 125).'),
      W('Daimi nümayəndəlik üçün meyar 12 ay ərzində ən azı 90 gündür.'),
    ]);

  add(3, 'v-orqan', G, 'III fəsil — Dövlət vergi orqanları', T.VG, ['VM'],
    'Vergi orqanlarının sistemi, hüquq və vəzifələri, vergi sirri.',
    [
      P('Vergi orqanları',
        'Dövlət vergi orqanlarını müvafiq icra hakimiyyəti orqanı (Dövlət Vergi Xidməti) və ona bilavasitə tabe olan ərazi vergi orqanları təşkil edir; vergi orqanları öz səlahiyyətləri çərçivəsində hüquq mühafizə orqanlarının səlahiyyətlərini də həyata keçirirlər (m. 20.1). Vergi orqanları vergilərin vaxtında və tam ödənilməsinə nəzarət edir, vergi ödəyicilərinin uçotunu aparır və vergi qanunvericiliyinin tətbiqini izah edir.'),
      P('Hüquq və vəzifələr',
        'Vergi orqanlarının hüquqlarına (m. 23) vergi yoxlamaları keçirmək, sənədləri tələb etmək və götürmək, vergi ödəyicisinin ərazisinə daxil olmaq, inventarizasiya aparmaq, vergiləri, faizləri və maliyyə sanksiyalarını hesablamaq və məcburi qaydada almaq daxildir.',
        'Vəzifələrinə (m. 24) vergi qanunvericiliyinə əməl etmək və onun icrasına nəzarət etmək, vergi ödəyicilərinin hüquqlarını və qanuni mənafelərini qorumaq, onları qüvvədə olan vergilər barədə pulsuz məlumatlandırmaq, artıq ödənilmiş vergiləri qaytarmaq və vergi sirrini qorumaq aiddir.'),
      P('Kommersiya və vergi sirri',
        'Vergi orqanları və onların vəzifəli şəxsləri vergi ödəyiciləri haqqında əldə etdikləri məlumatın məxfiliyini qorumağa borcludur — həm işlədikləri dövrdə, həm də işdən çıxdıqdan sonra qanunla müəyyən edilmiş müddətdə (m. 30.1). Vergi sirri yalnız Məcəllədə sadalanan hallarda (məsələn, məhkəməyə, qanunla müəyyən edilmiş orqanlara) açıqlana bilər.'),
    ]);

  add(4, 'v-nezaret', G, 'IV fəsil — Vergi nəzarəti', T.VN, ['VM', 'FAQ24', 'FAQ25'],
    'Vergi ödəyicilərinin uçotu, kameral və səyyar vergi yoxlamaları, operativ vergi nəzarəti. İmtahanda müddətlər (uçot, yoxlama, bildiriş) tez-tez soruşulur.',
    [
      P('Vergi nəzarəti və onun formaları',
        'Vergi nəzarəti — vergi ödəyicilərinin və vergitutma obyektlərinin uçotuna, habelə vergi qanunvericiliyinə riayət olunmasına vahid nəzarət sistemidir; vergi orqanları onu vergilərin tam və vaxtında yığılmasını təmin etmək üçün həyata keçirir (m. 32.1).'),
      P('Vergi ödəyicilərinin uçotu',
        'Hüquqi şəxslər, filial və nümayəndəliklər olduğu yer üzrə, fiziki şəxslər yaşadığı yer üzrə vergi uçotuna alınır (m. 33.1). Kommersiya hüquqi şəxsləri dövlət qeydiyyatı ilə eyni zamanda avtomatik uçota alınır. Qeyri-kommersiya hüquqi şəxsləri isə dövlət qeydiyyatına alındığı gündən, filial və nümayəndəlik vasitəsilə sahibkarlıq həyata keçirildikdə filialın yaradılmasından sonra 30 gün müddətində ərizə verməlidir (m. 33.4).',
        'Vergi ödəyicisinin olduğu yer və ya yaşadığı yer dəyişdikdə, dəyişiklik baş verdiyi gündən 40 gün müddətində vergi orqanına ərizə verilməlidir; uçot ərizəsindəki digər məlumatlar dəyişdikdə də 40 gün ərzində məlumat verilir (m. 34.3). Vergi ödəyicisinə VÖEN (vergi ödəyicisinin eyniləşdirmə nömrəsi) verilir.'),
      P('Kameral vergi yoxlaması',
        'Vergi yoxlamaları kameral və ya səyyar ola bilər (m. 36.1). Kameral yoxlama vergi orqanının yerləşdiyi yerdə bəyannamələr və digər sənədlər əsasında aparılır. O, mənfəət və gəlir vergisi bəyannaməsinə münasibətdə bəyannamə təqdim edildiyi tarixdən 60 iş günü müddətində keçirilir (m. 37.2). Yoxlama zamanı vergilərin düzgün hesablanmaması aşkar edildikdə vergi ödəyicisinə 5 iş günü müddətində vergilərin hesablanmasına dair qərar göndərilir (m. 37.4).'),
      P('Səyyar vergi yoxlaması',
        'Səyyar vergi yoxlaması, o cümlədən elektron audit, vergi orqanının qərarına əsasən həyata keçirilir; növbəti və növbədənkənar ola bilər. Növbəti yoxlama barədə vergi ödəyicisinə yoxlamanın başlanmasından ən azı 15 gün əvvəl yazılı bildiriş göndərilir (m. 38.1).',
        'Növbəti səyyar yoxlama təqvim ili ərzində bir dəfədən çox keçirilmir və 30 iş günündən artıq davam edə bilməz; müstəsna hallarda yuxarı vergi orqanının qərarı ilə uzadıla bilər (m. 38.2). Yoxlama iş günü və vergi ödəyicisinin iş vaxtı ərzində keçirilir (m. 38.4). Yoxlama müəyyən hallarda, lakin ümumilikdə 9 aydan çox olmamaqla dayandırıla bilər (m. 38.7).',
        'Yoxlamanın nəticələri üzrə vergi yoxlaması aktı tərtib edilir və vergi ödəyicisinin rəhbəri tərəfindən imzalanır; vergi ödəyicisi aktda qeydlər edə və ya onu imzalamaqdan imtina edə bilər (m. 39.1). Yoxlama materiallarına baxıldıqdan sonra vergi orqanının rəhbəri 10 gün müddətində qərar çıxarır (m. 49.1).'),
      P('Digər nəzarət tədbirləri',
        'Yoxlama zamanı baxış keçirilə, sənədlər tələb edilə və götürülə, ekspertiza təyin edilə, mütəxəssis, tərcüməçi və müşahidəçi cəlb edilə bilər (m. 41–47). Operativ vergi nəzarəti sahibkarlıq məqsədilə istifadə olunan anbar, ticarət və digər binalarda (yaşayış sahələri istisna olmaqla) nəzarət-kassa aparatlarının tətbiqi, lisenziyaların, malların uçotu və s. üzərində aparılır (m. 50.1). Xronometraj metodu ilə müşahidə və məcburi nişanlanmalı mallar üzərində nəzarət də operativ nəzarətin formalarıdır (m. 50-1, 50-2).'),
      W('Növbəti səyyar yoxlama: bildiriş — 15 gün əvvəl; müddət — 30 iş günü; ildə bir dəfə.', 'Kameral yoxlama (mənfəət/gəlir vergisi bəyannaməsi üzrə) — 60 iş günü.'),
    ]);

  add(5, 'v-mesuliyyet', G, 'V–VI fəsillər — Məsuliyyət və şikayət', T.VN, ['VM', 'FAQ24'],
    'Maliyyə sanksiyaları, faizlər, məsuliyyətə cəlb etmə müddəti və vergi orqanlarının qərarlarından şikayət qaydası. Bu fəsildən həm qapalı, həm də hesablama (açıq) sualları gəlir.',
    [
      P('Məsuliyyətin ümumi əsasları',
        'Vergi ödəyiciləri, vergi agentləri, onların nümayəndələri və vergi orqanlarının vəzifəli şəxsləri vergi qanunvericiliyinin pozulmasına görə Vergi Məcəlləsi, İnzibati Xətalar Məcəlləsi və Cinayət Məcəlləsi ilə məsuliyyət daşıyır (m. 53.1). Məcəllə məsuliyyəti istisna edən halları (m. 54) və şəxsin təqsirini istisna edən halları (m. 55) — məsələn, təbii fəlakət və ya digər fövqəladə hadisə nəticəsində pozuntu, vergi orqanının yazılı izahına əsasən hərəkət etmə — müəyyən edir.'),
      P('Məsuliyyətə cəlb etmənin müddəti',
        'Vergi qanunvericiliyinin pozulmasına görə məsuliyyətə cəlb etmə və maliyyə sanksiyalarının alınması pozuntu anından 3 il keçdikdən sonra mümkün deyil (xaricdən daxil olan məlumatlar üzrə — 5 il) (m. 56.1). Eyni 3 illik müddət vergilərin hesablanması (m. 85.4) və vergi ödəyicisinin artıq ödənilmiş vergilərin qaytarılmasını tələb etməsi (m. 85.5) üçün də tətbiq olunur.'),
      TB('Əsas maliyyə sanksiyaları',
        ['Pozuntu', 'Sanksiya'],
        ['Vergi hesabatının (bəyannamənin) vaxtında təqdim edilməməsi', '40 manat (m. 57.1)'],
        ['Verginin azaldılması və ya bəyannamə təqdim etməməklə yayındırılması', 'azaldılmış (yayındırılmış) vergi məbləğinin 50 faizi (m. 58.1)'],
        ['Məcburi ƏDV qeydiyyatı olmadan fəaliyyət', 'qeydiyyatsız dövrdə ödənilməli olan ƏDV-nin 50 faizi (m. 58.4)'],
        ['Qeydiyyatsız və ya qeydiyyat ləğv edildikdən sonra elektron vergi hesab-fakturası təqdim etmək', 'hesab-fakturadakı ƏDV-nin 100 faizi (m. 58.5)'],
        ['Kameral yoxlama nəticəsində hesablanmış əlavə vergi', 'maliyyə sanksiyası tətbiq edilmir (m. 58.1)']),
      P('Faizlər',
        'Vergi və ya cari vergi ödəməsi müəyyən edilmiş müddətdə ödənilmədikdə, ödəmə müddətindən sonrakı hər ötmüş gün üçün ödənilməmiş məbləğin 0,1 faizi miqdarında faiz tutulur (m. 59.1). Yoxlama nəticəsində aşkar edilmiş vaxtında ödənilməmiş vergilərə faiz bütün ötmüş müddətə, ancaq bir ildən çox olmamaq şərti ilə tətbiq edilir (m. 59.2). Faiz sanksiya deyil — pulun gecikməsinə görə kompensasiyadır.'),
      E('Mənfəət vergisi 31 mart əvəzinə 20 may tarixində ödənilib, məbləğ 10 000 AZN.',
        'Gecikmə: 1 apreldən 20 mayadək — 50 gün.',
        'Faiz: 10 000 × 0,1% × 50 = <b>500 AZN</b> (m. 59.1).'),
      P('Şikayət verilməsi (VI fəsil)',
        'Hər bir vergi ödəyicisinin vergi orqanlarının qərarlarından və vəzifəli şəxslərinin hərəkətlərindən (hərəkətsizliyindən) şikayət etmək hüququ var (m. 62.1). Şikayət yuxarı vergi orqanına və ya məhkəməyə verilə bilər. Yuxarı vergi orqanına şikayət şəxs hüquqlarının pozulduğunu bildiyi və ya bilməli olduğu gündən 3 ay müddətində verilir; üzrlü səbəbdən buraxılmış müddət bərpa edilə bilər (m. 62.3).',
        'Yuxarı vergi orqanı şikayətə onun alındığı gündən 30 iş günü müddətində baxır və yazılı cavab verir (m. 63.1). Şikayətin verilməsi, bir qayda olaraq, şikayət edilən qərarın icrasını dayandırmır.'),
      W('Bəyannamənin gecikdirilməsinə görə sanksiya sabit məbləğdir (40 manat), verginin azaldılmasına görə isə faizlə (50%).', 'Gecikmə faizi gündəlik 0,1%-dir.'),
    ]);

  add(6, 'v-odeme', G, 'VII fəsil — Vergilərin ödənilməsi üzrə ümumi qaydalar', T.VO, ['VM', 'FAQ24'],
    'Borcların alınması, müddətlərin hesablanması, uçot sənədləri və bəyannamələr, vergi öhdəliyi, artıq ödənilmiş vergilərin qaytarılması və borcların ödənilmə sırası.',
    [
      P('Vergi borclarının alınması',
        'Vergi ödəyicisi öhdəliyi vaxtında yerinə yetirmədikdə vergi orqanı hesablanmış vergilərin, faizlərin və maliyyə sanksiyalarının 5 gün müddətində ödənilməsinə dair bildiriş göndərir (m. 65.1). Ödənilmədikdə borc vergi ödəyicisinin bank hesablarından vergi orqanının sərəncamı ilə, sonra isə əmlakı hesabına alınır (m. 65, 89–90).'),
      P('Müddətlər, uçot sənədləri, bəyannamələr',
        'Məcəllədə müəyyən edilən istənilən müddətin axımı hüquqi hərəkətin və ya hadisənin baş verdiyi sonrakı gündən başlanır (m. 68.1). Müddət qeyri-iş gününə təsadüf edərsə, ən yaxın növbəti iş gününə keçir (m. 68.2).',
        'Vergi ödəyicisi vergi öhdəliyi yarada bilən bütün əməliyyatları sənədləşdirməyə borcludur (m. 71.1); mühasibat uçotu sənədləri, o cümlədən elektron və kağız formatda məlumatlar 5 ildən az olmamaqla saxlanmalıdır (m. 71.4). Malların təqdimatı elektron qaimə-faktura ilə, vergi orqanında uçotda olmayan şəxslərdən alış isə malların alış aktı ilə rəsmiləşdirilir (m. 71-1, 71-2). Vergi hesabatı vergi bəyannaməsindən ibarətdir (m. 72.1) və elektron formada təqdim edilir.'),
      P('Vergi öhdəliyi və onun yerinə yetirilməsi',
        'Vergi öhdəliyi vergi ödəyicisinin Məcəllə ilə müəyyən edilmiş vergiləri ödəmək vəzifəsidir (m. 77). Vergi ödəyicisi ödəniləcək verginin məbləğini vergi bazası, dərəcə və güzəştlər əsasında sərbəst hesablayır (m. 82.1). Fiziki şəxslərin əmlak və torpaq vergisi kimi bəzi vergiləri isə vergi orqanı (bələdiyyə) hesablayır və bildiriş göndərir (m. 83–84).',
        'Vergi orqanları hesabat dövrü qurtardıqdan sonra 3 il ərzində vergini, faizləri və sanksiyaları hesablaya və yenidən hesablaya bilər (m. 85.4); vergi ödəyicisi də 3 il ərzində artıq ödənilmiş məbləğlərin qaytarılmasını və ya əvəzləşdirilməsini tələb edə bilər (m. 85.5). 2024-cü ildən bu müddət məhdudiyyətləri sosial, işsizlik və tibbi sığorta haqlarına şamil edilmir (m. 85.5-1).',
        'Müəssisə ləğv edildikdə və ya yenidən təşkil edildikdə vergi öhdəlikləri ləğvetmə komissiyası tərəfindən və ya hüquq varisləri tərəfindən yerinə yetirilir (m. 79–80).'),
      P('Artıq ödənilmiş vergilər və borcların ödənilmə sırası',
        'Artıq ödənilmiş vergilər, faizlər və sanksiyalar vergi ödəyicisinin digər vergi borclarına əvəzləşdirilir və ya onun ərizəsi əsasında qaytarılır (m. 87.1). Vergi borcu bu sıra ilə ödənilir (m. 88.1): yaranma tarixi ardıcıllığı ilə hesablanmış vergi; hesablanmış faizlər; tətbiq edilmiş maliyyə sanksiyaları. Sosial sığorta borcu isə əvvəlcə cari rüb üzrə, sonra geriyə doğru əvvəlki rüblər üzrə ödənilir (m. 88.2).',
        'Ümidsiz borclar (məsələn, ləğv edilmiş müəssisənin borcları, ölmüş şəxsin borcları, iddia müddəti keçmiş borclar) Məcəllədə göstərilən hallarda silinir (m. 93.1).'),
      W('Uçot sənədlərinin saxlanma müddəti — 5 ildən az olmamaqla (m. 71.4); vergi hesablanması və qaytarılması üçün müddət — 3 il.'),
    ]);
})();
PMS.use('pms1');
