FM_PATHWAY('tripto', {
  title: 'Triptofan: serotonin, melatonin ve kinürenin', sub: '8 basamak · iki rakip yol', scale: 0.3,
  lessons: { 'm04-l6': 3, 'm09-l5': 9 },
  intro: 'Besinle gelen triptofanın büyük bölümü (yaklaşık %90’dan fazlası) **kinürenin** yoluna, küçük bir bölümü **serotonin ve melatonine** gider. İnflamasyon alttaki yolu hızlandırır. Bu, stres, bağışıklık ve duygudurum arasındaki kimyasal köprülerden biridir.',
  nodes: {
    trp: ['trp', 'Triptofan', -7.4, 0], htp: ['htp', '5-HTP', -3, 3.4], ser: ['serotonin', 'Serotonin', 1.4, 3.4], nas: ['nas', 'N-asetilserotonin', 5.9, 3.4], mel: ['melatonin', 'Melatonin', 10.4, 3.4],
    kyn: ['kyn', 'Kinürenin', -3, -3.2], kya: ['kyna', 'Kinürenik asit', 1.8, -0.9], hk: ['hk3', '3-OH-kinürenin', 1.8, -4.8], qui: ['quin', 'Kinolinik asit', 6.6, -4.8]
  },
  steps: [
    { f: 'trp', t: 'htp', n: 'Serotonin yolunun vanası', e: 'Triptofan hidroksilaz (TPH1 bağırsak, TPH2 beyin)', lim: 1, co: ['Demir', 'BH4'], inn: ['O₂'], x: 'Halkaya bir OH eklenir. Beyinde enzim normalde doymamıştır; hız, beyne geçen triptofan miktarına bağlıdır.', k: 'Triptofan beyne diğer büyük amino asitlerle yarışarak girer. Karbonhidratlı öğün yarışı hafifçe triptofan lehine çevirir; “hindi uyku yapar” inancı ise protein yarışı artırdığı için zayıftır.' },
    { f: 'htp', t: 'ser', n: 'Serotonin oluşur', e: 'Aromatik L-amino asit dekarboksilaz (AADC)', co: ['B6 (PLP)'], out: ['CO₂'], inh: ['Karbidopa'], x: 'Karboksil grubu kopar. Vücuttaki serotoninin yaklaşık %90’ı bağırsakta yapılır ve **kan-beyin bariyerini geçmez**.', k: 'Bu yüzden bağırsak serotonini doğrudan depresyonu açıklamaz. 5-HTP takviyesi vanayı atlar: SSRI, SNRI, MAOİ, tramadol veya triptanla birlikte **serotonin sendromu** riski taşır.' },
    { f: 'ser', t: 'nas', n: 'Gecenin anahtarı', e: 'Arilalkilamin N-asetiltransferaz (AANAT)', lim: 1, co: ['B5 (asetil-KoA)'], inh: ['Gece ışığı', 'Beta bloker'], x: 'Epifizde yalnızca karanlıkta çalışır; ışık enzimi dakikalar içinde yıkıma götürür.', k: 'Epifizi noradrenalin beta-1 reseptöründen uyarır; metoprolol ve atenolol gibi beta blokerler melatonini azaltıp uykuyu bozabilir.' },
    { f: 'nas', t: 'mel', n: 'Melatonin tamamlanır', e: 'Asetilserotonin O-metiltransferaz (ASMT)', co: ['SAMe'], x: 'OH grubuna bir metil eklenir; metilasyon döngüsü burada devrededir.', k: 'Melatonin karaciğerde **CYP1A2** ile yıkılır: fluvoksamin düzeyini çok yükseltir, sigara düşürür. Etki için dozdan çok saat önemlidir.' },
    { f: 'trp', t: 'kyn', n: 'İnflamasyonun yönlendirmesi', e: 'IDO (bağışıklık hücreleri) ve TDO (karaciğer)', lim: 1, co: ['Hem demiri'], inn: ['O₂', 'IFN-γ uyarır'], x: 'Halka açılır ve kinürenin oluşur. IDO’yu interferon-gama ve TNF-α, TDO’yu kortizol artırır.', k: 'İnterferon tedavisi alan hastalarda gelişen depresyon bu yolla ilişkilidir. Kan veya idrar kinürenin panelleri ise bugün için araştırma aracıdır, tedavi seçtirmez.' },
    { f: 'kyn', t: 'kya', n: 'Koruyucu kol', e: 'Kinürenin aminotransferaz (KAT)', co: ['B6 (PLP)'], x: 'Kinürenik asit, glutamatın NMDA reseptörünü **frenler**.', k: 'Egzersiz yapan kasta KAT artar ve kinürenini beyne giremeyen bu biçime çevirir; egzersizin duygudurum etkisine önerilen mekanizmalardan biridir (kanıtın çoğu hayvan verisi).' },
    { f: 'kyn', t: 'hk', n: 'Uyarıcı kola geçiş', e: 'Kinürenin 3-monooksijenaz (KMO)', co: ['B2 (FAD)'], inn: ['NADPH', 'O₂'], x: 'İkinci bir OH eklenir. Mikroglia bu kolu baskın kullanır.' },
    { f: 'hk', t: 'qui', n: 'Kinolinik asitten NAD⁺’ye', e: 'Kinüreninaz ve 3-HAO', co: ['B6 (PLP)', 'Demir'], out: ['NAD⁺ (B3)'], x: 'Kinolinik asit NMDA reseptörünü **uyarır**; ardından NAD⁺’ye dönüşür. Yaklaşık 60 mg triptofan 1 mg niasin eder.', k: 'Triptofanın bu yoldan çekilmesi pellagra yapabilir: **karsinoid sendromda** triptofan serotonine harcanır, izoniyazid ise B6’yı düşürür. İkisinde de dermatit, ishal, demans akla gelmelidir.' }
  ]
});
FM_PATHWAY('katekol', {
  title: 'Tirozin: dopamin, noradrenalin ve adrenalin', sub: '6 basamak · sinir ucu ve böbreküstü bezi', scale: 0.32,
  lessons: { 'm09-l1': 99 },
  intro: 'Stres yanıtının hızlı kolu tek bir amino asitten yapılır. Her basamakta küçük bir grup eklenir veya çıkar; demir, B6, bakır ve C vitamini sırayla görev alır.',
  nodes: {
    phe: ['phe', 'Fenilalanin', -6.6, 2.6], tyr: ['tyr', 'Tirozin', -2.2, 2.6], dop: ['dopa', 'L-DOPA', 2.2, 2.6], da: ['dopamine', 'Dopamin', 6.6, 2.6],
    ne: ['ne', 'Noradrenalin', 6.6, -2.6], epi: ['epi', 'Adrenalin', 2.2, -2.6], mn: ['metan', 'Metanefrin', -2.2, -2.6]
  },
  steps: [
    { f: 'phe', t: 'tyr', n: 'Fenilalaninden tirozin', e: 'Fenilalanin hidroksilaz (PAH)', lim: 1, co: ['Demir', 'BH4'], inn: ['O₂'], x: 'Halkaya bir OH eklenir.', k: 'Kalıtsal eksikliği **fenilketonüridir**; Türkiye, akraba evliliği nedeniyle dünyada en sık görülen ülkelerdendir ve topuk kanıyla taranır.' },
    { f: 'tyr', t: 'dop', n: 'Katekolamin vanası', e: 'Tirozin hidroksilaz', lim: 1, co: ['Demir', 'BH4'], inn: ['O₂'], inh: ['Metirozin'], x: 'İkinci OH eklenir ve “katekol” halkası oluşur. Ürünler çoğalınca enzim frenlenir.', k: 'Enzim genellikle tirozine doymuştur; bu nedenle tirozin takviyesi dinlenirken katekolamini artırmaz. Küçük çalışmalarda yalnızca ağır akut streste (soğuk, uykusuzluk) bilişsel fayda bildirilmiştir.' },
    { f: 'dop', t: 'da', n: 'Dopamin', e: 'AADC (DOPA dekarboksilaz)', co: ['B6 (PLP)'], out: ['CO₂'], inh: ['Karbidopa', 'Benserazid'], x: 'CO₂ çıkar, dopamin oluşur. Serotonini yapan enzimin aynısıdır.', k: 'Tek başına levodopada yüksek doz B6 ilacı çevrede yıktırır; karbidopalı bileşimlerde bu sorun azalır. Uzun süreli levodopa/karbidopa ise **B6 ve B12 düşüklüğü** yapabilir. Demir, levodopayı bağlar: arayı açın.' },
    { f: 'da', t: 'ne', n: 'Noradrenalin', e: 'Dopamin β-hidroksilaz', co: ['Bakır', 'C vitamini'], inn: ['O₂'], x: 'Yan zincire OH eklenir. C vitamini enzimdeki bakırı yeniden etkin hâle getirir.', k: 'Yüksek doz çinko bakırı düşürür; bakır eksikliği B12 eksikliğine benzeyen miyelopati ve sitopeni yapar.' },
    { f: 'ne', t: 'epi', n: 'Adrenalin', e: 'Feniletanolamin N-metiltransferaz (PNMT)', co: ['SAMe'], x: 'Azota bir metil eklenir. Neredeyse yalnızca böbreküstü bezi medullasında gerçekleşir.', k: 'PNMT’yi korteksten süzülen **kortizol** uyarır: yavaş ve hızlı stres kolları bezin içinde bu noktada buluşur.' },
    { f: 'epi', t: 'mn', n: 'Sinyalin kapatılması', e: 'Katekol-O-metiltransferaz (COMT)', co: ['Magnezyum', 'SAMe'], inh: ['Entakapon'], x: 'Halkadaki OH metillenir; hormon etkisini yitirir. MAO ile birlikte son ürün vanilmandelik asittir.', k: 'Feokromositomada ilk test **plazma serbest metanefrindir**, çünkü tümör bunu sürekli üretir. Trisiklikler, SNRI ve dekonjestanlar yalancı yükseklik yapar. “COMT genine göre takviye” seçmek için ise yeterli kanıt yoktur.' }
  ]
});
