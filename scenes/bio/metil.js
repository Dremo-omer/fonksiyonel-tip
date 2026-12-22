FM_PATHWAY('metil', {
  title: 'Metilasyon, folat ve glutatyon yolu', sub: '10 basamak · homosistein kavşağı', scale: 0.23,
  lessons: { 'm07-l2': 4, 'm11-l4': 8 },
  intro: 'Üç yol **homosisteinde** buluşur: folat döngüsü (solda) metil taşır, metiyonin döngüsü (ortada) onu DNA’ya, nörotransmitterlere ve kreatine dağıtır, transsülfürasyon (altta) fazla homosisteini **glutatyona** çevirir. B2, B6, B12 ve folatın her birinin yeri ayrıdır.',
  nodes: {
    m5: ['mthf5', '5-metil-THF', -7.4, 5.4], thf: ['thf', 'THF', -7.4, -0.4], m510: ['mthf510', '5,10-metilen-THF', -13, 2.5],
    met: ['methionine', 'Metiyonin', 4, 7.4], same: ['same', 'SAMe', 10, 2.5], sah: ['sah', 'SAH', 4, -1.9], hcy: ['hcy', 'Homosistein', -2, 2.5],
    cth: ['cystathionine', 'Sistatyonin', -2.6, -5.6], cys: ['cysteine', 'Sistein', 3, -5.6], gsh: ['gsh', 'Glutatyon', 9.4, -5.6]
  },
  steps: [
    { f: 'met', t: 'same', n: 'Metil vericisi hazırlanır', e: 'Metiyonin adenoziltransferaz (MAT)', co: ['Magnezyum', 'Potasyum'], inn: ['ATP'], side: 1, x: 'Metiyonine ATP’den adenozin eklenir; **SAMe** vücudun başlıca metil vericisidir.', k: 'Sirozda karaciğer MAT etkinliği azalır, metiyonin birikir.' },
    { f: 'same', t: 'sah', n: 'Metil grubu bağışlanır', e: 'Metiltransferazlar (COMT, PEMT, GAMT, DNMT…)', out: ['Metil (CH₃)'], x: 'SAMe metil grubunu verir. Alıcılar: DNA, adrenalin, östrojen metabolitleri, fosfatidilkolin ve en büyük pay olarak kreatin.', k: 'Metilin büyük bölümü kreatin ve fosfatidilkolin yapımına gider; besinle kreatin ve kolin almak bu yükü azaltır.' },
    { f: 'sah', t: 'hcy', n: 'Homosistein ortaya çıkar', e: 'SAH hidrolaz', out: ['Adenozin'], x: 'Kalan molekül homosisteine ve adenozine ayrılır. Tepkime iki yönlüdür.', k: 'Homosistein birikirse tepkime geri döner; SAH artar ve metiltransferazları frenler.' },
    { f: 'hcy', t: 'met', also: [['m5', 'thf']], n: 'Yeniden metilleme: B12 ve folat', e: 'Metiyonin sentaz', lim: 1, co: ['B12 (metilkobalamin)', 'Folat (5-MTHF)'], inh: ['Azot protoksit (N₂O)'], x: '5-metil-THF metil grubunu B12 aracılığıyla homosisteine aktarır; metiyonin yenilenir, THF serbest kalır.', k: '**Folat tuzağı:** B12 yoksa folat 5-metil-THF biçiminde sıkışır ve DNA yapımı durur (megaloblastik anemi). Yüksek folik asit anemiyi düzeltip nöropatiyi ilerletebilir. N₂O, B12’yi geri dönüşsüz oksitler; sınırda depoda miyelopati yapar.' },
    { f: 'hcy', t: 'met', n: 'Yedek yol: betain', e: 'Betain-homosistein metiltransferaz (BHMT)', co: ['Betain (kolinden)', 'Çinko'], x: 'Yalnızca karaciğer ve böbrekte bulunur; metili folat yerine betain verir.', k: 'Yumurta (kolin), pancar ve ıspanak (betain) bu yolu besler. Betain, klasik homosistinüride ilaç olarak kullanılır.' },
    { f: 'thf', t: 'm510', n: 'Folat tek karbon yüklenir', e: 'Serin hidroksimetiltransferaz', co: ['B6 (PLP)', 'Serin'], out: ['Glisin'], x: 'THF, serinden bir karbon alır. Oluşan 5,10-metilen-THF iki işe yarar: DNA’nın timini veya metilasyon.', k: '5-florourasil ve metotreksat bu kavşağın çevresindeki enzimleri hedef alır; metotreksatla verilen folik asit bu yüzden yan etkiyi azaltır.' },
    { f: 'm510', t: 'm5', n: 'MTHFR basamağı', e: 'Metilentetrahidrofolat redüktaz (MTHFR)', lim: 1, co: ['B2 (FAD)'], inn: ['NADPH'], x: 'Tek yönlü basamaktır; folatı metil taşıyan biçimine geçirir.', k: '677TT’de enzim ısıya duyarlıdır ve FAD’ı kolay bırakır; belirgin homosistein artışı çoğunlukla folat **veya B2** düşükken görülür. Kılavuzlar rutin MTHFR testi önermez; gebelikte nöral tüp defektini önlediği gösterilen biçim **folik asittir**.' },
    { f: 'hcy', t: 'cth', n: 'Transsülfürasyona sapma', e: 'Sistatyonin β-sentaz (CBS)', lim: 1, co: ['B6 (PLP)', 'Hem', 'Serin'], x: 'Homosistein serinle birleşir ve metiyonin döngüsünden geri dönüşsüz çıkar. SAMe yüksekse bu yol hızlanır.', k: 'CBS eksikliği klasik homosistinüridir: lens çıkığı, Marfan benzeri görünüm, genç yaşta tromboz. Hastaların yaklaşık yarısı yüksek doz B6’ya yanıt verir.' },
    { f: 'cth', t: 'cys', n: 'Sistein serbest kalır', e: 'Sistatyonin γ-liyaz', co: ['B6 (PLP)'], x: 'Kükürtlü amino asit sistein oluşur; glutatyon, taurin ve sülfat için kaynaktır.' },
    { f: 'cys', t: 'gsh', n: 'Glutatyon yapımı', e: 'Glutamat-sistein ligaz ve glutatyon sentetaz', lim: 1, co: ['Magnezyum'], inn: ['Glutamat', 'Glisin', 'ATP'], x: 'Sisteine glutamat ve glisin bağlanır. Uçtaki **kükürt (sarı)** molekülün asıl iş yapan yeridir. Üretimi en çok sistein miktarı sınırlar.', k: 'NAC, sistein sağlayarak bu basamağı besler; parasetamol zehirlenmesindeki etkisi buradan gelir. Glutatyonu kullanan peroksidazlar **selenyum**, yenileyen redüktaz **B2** ister.' }
  ]
});
FM_PATHWAY('apap', {
  title: 'Faz I ve Faz II: parasetamolün yolculuğu', sub: '5 basamak · karaciğer', scale: 0.25,
  lessons: { 'm07-l1': 10 },
  intro: 'Tek bir ilaçta bütün biyotransformasyonu görün: büyük bölüm doğrudan Faz II ile zararsızlaştırılır, küçük bölüm Faz I’de **toksik ara ürüne (NAPQI)** döner ve glutatyon onu yakalar. Glutatyon bitince karaciğer hasarı başlar.',
  nodes: {
    glc: ['apapg', 'Glukuronid', -8.6, 3.4], apap: ['apap', 'Parasetamol', -2.4, 0], sul: ['apaps', 'Sülfat', -8.6, -3.4],
    nap: ['napqi', 'NAPQI (toksik)', 3.2, 0], con: ['apapgsh', 'Zararsız konjugat', 10.4, 0], gsh: ['gsh', 'Glutatyon', 6.4, 5.2], nac: ['nac', 'N-asetilsistein', 0.2, 5.2]
  },
  steps: [
    { f: 'apap', t: 'glc', n: 'Ana çıkış: glukuronidasyon', e: 'UGT enzimleri (UGT1A1, 1A6, 1A9)', co: ['Magnezyum'], inn: ['UDP-glukuronik asit'], x: 'Erişkinde tedavi dozunun yaklaşık %50–60’ı şeker türevi takılarak suda çözünür hâle gelir ve idrarla atılır.', k: 'Kapasitesi yüksektir. Gilbert sendromunda UGT1A1 düşüktür ama tedavi dozunda parasetamol genellikle güvenlidir.' },
    { f: 'apap', t: 'sul', n: 'İkinci çıkış: sülfatlama', e: 'Sülfotransferazlar (SULT1A1)', inn: ['PAPS (aktif sülfat)'], x: 'Yaklaşık %30’u sülfat alır. Bu yol hızlıdır ama çabuk **doyar**; doz arttıkça ilaç Faz I’e kayar.', k: 'Sülfat, kükürtlü amino asitlerden gelir. Küçük çocukta sülfatlama baskındır.' },
    { f: 'apap', t: 'nap', n: 'Faz I: toksik ara ürün', e: 'CYP2E1 (ve CYP3A4, CYP1A2)', co: ['Hem demiri', 'B3 (NADPH)'], inh: ['Fomepizol'], x: 'Tedavi dozunda yalnızca %5–10’u bu yola girer. İki hidrojen kopar; proteinlere yapışan **NAPQI** oluşur.', k: 'Kronik alkol ve izoniyazid CYP2E1’i artırır. Aynı kişide açlık glutatyonu da azaltırsa zarar eşiği düşer: malnütre veya düzenli alkol alan hastada günlük üst doz çoğunlukla 2 g’a çekilir.' },
    { f: 'nap', t: 'con', also: [['gsh', 'con']], n: 'Faz II: glutatyon yakalar', e: 'Glutatyon S-transferaz (GST)', inn: [], x: 'Glutatyonun kükürdü (sarı atom) NAPQI’ye bağlanır; ürün merkaptürik asit olarak idrarla atılır.', k: 'Karaciğer glutatyonu normalin yaklaşık %30’unun altına inince NAPQI hücre proteinlerine bağlanır ve sentrilobüler nekroz başlar. ALT yükselmesi 24–36 saati bulabilir; ilk gün iyi görünmek güven vermez.' },
    { f: 'nac', t: 'gsh', n: 'Panzehir: NAC', e: 'Sistein üzerinden glutatyon sentezi', x: 'NAC hücreye sistein verir ve glutatyonu yeniler.', k: 'Aşırı dozda **ilk 8 saatte** verildiğinde ağır karaciğer hasarını neredeyse tümüyle önler; geç kalınsa da başlanır. Bu, bir takviye molekülünün en güçlü kanıtlı kullanımıdır ama hastane tedavisidir, evde NAC ile telafi edilmez.' }
  ]
});
