window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m13",
  no: 13,
  title: "Vakaları Bütünleştirme ve Uygulamaya Geçiş",
  subtitle: "Üç bütünleşik vaka, eleştirel okuma, etik, kariyer yolları ve 90 günlük planınız",
  scene: "matrix",
  objectives: [
    "ATM, yaşam çizgisi, Matris, öncelik sıralaması ve izlemi tek bir vakada baştan sona uygulayabileceksiniz.",
    "Perimenopoz, prediyabet ve otoimmün tiroid tablolarında kılavuz tedavisini ve yaşam tarzı müdahalesini doğru sırayla birleştirebileceksiniz.",
    "Fonksiyonel yaklaşımın yanlış olduğu, ivedi yönlendirmenin doğru olduğu tabloları tanıyabileceksiniz.",
    "Bir çalışmayı mutlak risk, NNT, ara sonuç ve yanlılık açısından hızla değerlendirebileceksiniz.",
    "Sağlık pazarlamasındaki uyarı işaretlerini fark edip hastaya dengeli açıklama yapabileceksiniz.",
    "Kendi kliniğinize uyarlanmış, ölçülebilir bir 90 günlük uygulama planı kurabileceksiniz."
  ],
  lessons: [
    {
      id: "m13-l1",
      title: "Bütünleşik Vaka 1: Perimenopozda Yorgunluk ve Şişkinlik",
      minutes: 25,
      scene: "matrix", sceneState: "overview",
      sceneCaption: "Ne görüyorsunuz: Matris'in tamamı. Bu vakada belirtiler sindirim, enerji ve iletişim düğümlerinde kümeleniyor; her adımda modele geri dönün.",
      blocks: [
        { type: "case", title: "Sevgi Hanım, 47 yaşında, muhasebe müdürü (kurgusal vaka)", text: "Bir buçuk yıldır artan yorgunluk, öğleden sonra “çöküş”, gün içinde artan şişkinlik, aralıklı kabızlık, gece 3–4'te uyanma, sinirlilik ve unutkanlık. Adetler son bir yılda düzensiz; bazı aylar çok bol ve uzun. Gece terlemeleri var. Günde 4–5 kahve, masa başında hızlı öğle yemeği, akşam tatlı isteği. Annesi geçen yıl kalça kırığı geçirmiş. Hareketsiz; eskiden pilates yaparmış. Hedefi: “Akşamları çocuklarıma ayıracak enerjim olsun.”" },
        { type: "h", text: "ATM ve Matris" },
        { type: "table", head: ["", "Bu vakada"], rows: [
          ["Öncüller", "Annede osteoporotik kalça kırığı, kadın cinsiyet, yaş"],
          ["Tetikleyici", "Perimenopoz geçişi (son 1–1,5 yıl)"],
          ["Sürdürücüler", "Menoraji → olası demir eksikliği; vazomotor uyanmalar; kafein; hareketsizlik; düzensiz öğün"],
          ["Matris düğümleri", "İletişim (östrojen dalgalanması, uyku), Enerji (anemi?), Sindirim (şişkinlik, kabızlık), Yapısal (kemik riski)"]
        ] },
        { type: "h", text: "Güvenlik ve tıbbi değerlendirme" },
        { type: "list", items: [
          "**Menoraji:** Hemogram ve ferritin; perimenopozda yapısal neden (myom, polip) ve endometrial patoloji için 45 yaş üstünde ara kanama veya kalıcı düzensizlikte jinekolojik değerlendirme.",
          "**Kalıcı şişkinlik:** Over kanseri belirtileri sinsi olabilir; ayda 12 günden fazla süren şişkinlik, erken doyma, pelvik ağrı varsa CA-125 ve pelvik ultrason düşünülür (NICE; özellikle ≥50 yaş).",
          "**Tanı:** 45 yaş üstünde perimenopoz klinik tanıdır; FSH dalgalandığı için tek ölçüm güvenilmez.",
          "**Diğer:** TSH, HbA1c; kemik için FRAX ve risk varsa DEXA."
        ] },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: Vazomotor belirtilerin tedavisi", text: "Menopozal hormon tedavisi sıcak basması ve gece terlemesinde en etkili tedavidir ve kemik kaybını önler. 60 yaş altında veya menopozun ilk 10 yılında başlanan tedavide fayda-risk dengesi çoğu kadında olumludur; transdermal östrojen oral forma göre daha düşük VTE riski taşır. Rahmi olan kadına progestojen eklenir. Hormonsuz seçenekler: SSRI/SNRI, gabapentin, fezolinetant, BDT." },
        { type: "priority", title: "Sevgi Hanım için plan sırası", items: [
          { title: "Menoraji ve anemiyi değerlendir, gerekirse demir", why: "Yorgunluğun en hızlı düzelebilecek nedeni; kanama kaynağı jinekolojiyle değerlendirilir." },
          { title: "Kalıcı şişkinlikte alarm bulgularını sorgula", why: "Over kanseri atlanmamalı; alarm yoksa sindirim planı güvenle başlar." },
          { title: "Vazomotor belirtiler ve uyku için hekimle MHT veya alternatifler", why: "Gece uyanmalarının sürdürücüsü çözülmeden uyku hijyeni yetmez." },
          { title: "Kafeini 14:00'te kes, öğle öğününü masadan kaldır", why: "Uyku ve öğleden sonra çöküşü için en ucuz kaldıraç." },
          { title: "Haftada 2 gün kuvvet (pilatese dönüş) ve DEXA planı", why: "Aile öyküsü ve perimenopozda hızlanan kemik kaybı." }
        ] },
        { type: "h", text: "İzlem" },
        { type: "table", head: ["Gösterge", "Başlangıç", "Ne zaman"], rows: [
          ["Enerji puanı (0–10), ISI", "Kayıt", "4 hafta"],
          ["Hb, ferritin", "Lab", "6–8 hafta"],
          ["Gece uyanma sayısı, sıcak basma sıklığı", "Günlük", "2 hafta"],
          ["Kuvvet günleri / hafta", "0", "Her vizit"]
        ] }
      ],
      pearls: [
        "Perimenopozda FSH'ye güvenmeyin: 45 yaş üstünde tanı kliniktir.",
        "Gece 3'te uyanan perimenopozal kadında önce vazomotor uyanmayı sorun; uyku hijyeni sıcak basmayı çözmez.",
        "Kalıcı yeni şişkinlik + erken doyma, özellikle 50 yaş civarında: over kanseri için CA-125 ve ultrason düşünün.",
        "Transdermal östrojen oral forma göre daha düşük VTE riski taşır.",
        "Perimenopozal menoraji yorgunluğun gizli nedenidir: ferritini ölçmeden “hormonal yorgunluk” demeyin."
      ],
      quiz: [
        { q: "Sevgi Hanım'da Hb 10,8 g/dL, ferritin 9 ng/mL. Plan sırasında bu bulgunun yeri neresidir?", options: ["Sona bırakılır", "En başa gelir: demir replasmanı ve kanama kaynağının jinekolojik değerlendirmesi", "Sadece diyetle düzeltilir", "Önemsizdir"], answer: 1, explain: "Demir eksikliği anemisi yorgunluğun en hızlı tedavi edilebilir nedenidir; menorajinin nedeni ayrıca değerlendirilmelidir." },
        { type: "order", q: "Sevgi Hanım için müdahale sırasını kurun.", items: ["Menoraji ve demir eksikliğini değerlendir", "Şişkinlikte alarm bulgularını sorgula", "Vazomotor belirtiler için tedavi seçeneklerini konuş", "Kafein ve öğün düzenini değiştir", "Kuvvet egzersizi ve kemik değerlendirmesi"], explain: "Tedavi edilebilir organik neden ve alarm bulguları önce; ardından uykunun sürdürücüsü, sonra davranış ve uzun vadeli risk." },
        { q: "48 yaşında, 14 aydır düzensiz adet ve sıcak basması olan kadında perimenopoz tanısı için en doğru ifade?", options: ["Tek FSH ölçümü şarttır", "Tanı klinik olarak konur; FSH dalgalandığı için tek ölçüm yanıltıcıdır", "AMH ile kesin tanı konur", "Tükürük hormon testi gerekir"], answer: 1, explain: "45 yaş üstünde tipik belirtilerle tanı kliniktir; daha genç kadında veya atipik tabloda testler yol gösterebilir." },
        { q: "MHT başlanacak bir hastada VTE riskini azaltmak için hangi seçenek tercih edilir?", options: ["Oral yüksek doz östrojen", "Transdermal östrojen (rahmi varsa progestojenle)", "Fitoöstrojen kapsülü", "Biyoidentik krem karışımları"], answer: 1, explain: "Transdermal yol karaciğer ilk geçişini atlar ve VTE riskini artırmadığı gösterilmiştir. Standardize olmayan bileşik “biyoidentik” karışımlar önerilmez." }
      ]
    },
    {
      id: "m13-l2",
      title: "Bütünleşik Vaka 2: Yüksek Stres Altında Prediyabet",
      minutes: 25,
      scene: "glucose", sceneState: "resistant",
      sceneCaption: "Ne görüyorsunuz: İnsülin direnci olan hücre. İnsülin bağlansa da glukoz girişi zorlaşıyor; stres, uyku ve hareketin bu tabloyu nasıl değiştirdiğini düşünün.",
      blocks: [
        { type: "case", title: "Kerem Bey, 44 yaşında, kendi işini yöneten esnaf (kurgusal vaka)", text: "HbA1c %6,1, açlık glukoz 112 mg/dL; KB 138/88, bel 106 cm. Pandemide işleri bozulmuş, borçları artmış, “sürekli diken üstünde”. 6 saatten az uyku, kahvaltı yok, büyük öğle ve akşam porsiyonları, akşam stresle atıştırma. Babası T2DM nedeniyle diyalizde. 5 yıl önce sigarayı bırakmış. Hedefi: “Babamın yaşadıklarını yaşamamak.”" },
        { type: "table", head: ["Ölçüt", "Prediyabet (ADA)", "Diyabet"], rows: [
          ["HbA1c", "%5,7–6,4", "≥%6,5"],
          ["Açlık glukoz", "100–125 mg/dL", "≥126 mg/dL"],
          ["OGTT 2. saat", "140–199 mg/dL", "≥200 mg/dL"]
        ] },
        { type: "callout", tone: "info", title: "Kaynak notu", text: "DSÖ ve bazı kılavuzlar bozulmuş açlık glukozu için 110–125 mg/dL eşiğini kullanır. HbA1c anemi, hemoglobinopati, KBH ve gebelikte yanıltıcı olabilir." },
        { type: "h", text: "Bu vakada atlanmaması gerekenler" },
        { type: "list", items: [
          "**Böbrek:** Babada diyabetik nefropati; idrar albümin/kreatinin oranı ve eGFR şimdi bakılır.",
          "**OSA:** Bel 106 cm, kısa ve bölünmüş uyku, KB yüksek: STOP-BANG.",
          "**Lipit ve KB:** Kardiyovasküler risk prediyabet döneminde de artmıştır; SCORE2 hesaplanır.",
          "**Ruh sağlığı:** Borç ve kronik kaygı; GAD-7, PHQ-9, alkol sorgusu."
        ] },
        { type: "scene", scene: "hpa", state: "chronic", caption: "Kronik stres: Kortizol ve katekolaminler hepatik glukoz üretimini artırır, insülin duyarlılığını azaltır; kısa uyku aynı etkiyi büyütür." },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: Prediyabette yaşam tarzı", text: "DPP: yaklaşık %7 kilo kaybı ve haftada 150 dk hareket diyabete ilerlemeyi %58 azalttı. Metformin özellikle BKİ ≥35, 60 yaş altı ve gestasyonel diyabet öyküsü olanlarda düşünülür. Zayıf kanıt: krom, tarçın ve çoğu “kan şekeri takviyesi” tutarsız; berberinin küçük glisemik etkisi var ama CYP etkileşimleri ve kalite sorunları nedeniyle rutin önerilmez." },
        { type: "priority", title: "Kerem Bey için plan sırası", items: [
          { title: "Böbrek, OSA ve KV risk taraması", why: "Babadaki diyaliz öyküsü ve bulgular göz önünde: tedavi edilebilir ve ciddi riskler önce." },
          { title: "Uyku süresini 7 saate çıkarma (OSA varsa tedavi)", why: "Kısa uyku insülin duyarlılığını birkaç gecede azaltır; stres döngüsünün kaldıracı." },
          { title: "Akşam atıştırmasını ve porsiyonları hedefle", why: "Glisemik yükün en büyük kısmı burada; protein içeren kahvaltı akşam açlığını azaltır." },
          { title: "Yemek sonrası 10–15 dk yürüyüş + haftada 2 gün kuvvet", why: "Postprandiyal glukozu düşürür, kas glukoz alımını artırır." },
          { title: "Borç ve stres için somut destek", why: "Finansal danışmanlık ve stres becerileri; stresör değişmeden davranış sürdürülemez." }
        ] }
      ],
      pearls: [
        "Prediyabetli hastanın babası diyalizdeyse ilk istek idrar albümin/kreatinin oranıdır.",
        "Yemek sonrası 10–15 dakika yürüyüş, postprandiyal glukozu ilaçsız düşüren en kolay reçetedir.",
        "HbA1c demir eksikliğinde yalancı yüksek, hemolizde ve KBH'de yalancı düşük olabilir.",
        "Metformin prediyabette en çok BKİ ≥35, <60 yaş ve gestasyonel diyabet öyküsünde fayda sağlar.",
        "Berberin metformin değildir: etkisi küçük, etkileşimi çok, ürün kalitesi değişkendir."
      ],
      quiz: [
        { q: "Kerem Bey'de HbA1c %6,1, ferritin 8 ng/mL ve Hb 11,9 g/dL çıkarsa HbA1c nasıl yorumlanır?", options: ["Kesin prediyabet", "Demir eksikliği HbA1c'yi yalancı yükseltebilir; açlık glukozu veya OGTT ile doğrulanmalı ve demir eksikliğinin nedeni araştırılmalı", "Diyabet", "Normal"], answer: 1, explain: "Demir eksikliği eritrosit ömrünü uzatarak HbA1c'yi yükseltebilir. Erkekte demir eksikliği ayrıca GİS değerlendirmesi gerektirir." },
        { type: "order", q: "Kerem Bey için öncelikleri sıralayın.", items: ["Böbrek, OSA ve kardiyovasküler risk taraması", "Uyku süresini artırma", "Akşam atıştırması ve porsiyon kontrolü", "Yemek sonrası yürüyüş ve kuvvet egzersizi", "Borç ve stres için somut destek"], explain: "Güvenlik ve gizli komplikasyonlar önce; uyku kaldıraç; beslenme ve hareket; yapısal stresör sürdürülebilirlik için." },
        { q: "Prediyabette hangi müdahalenin kanıtı en güçlüdür?", options: ["Krom pikolinat", "Yaklaşık %7 kilo kaybı + haftada 150 dk hareket", "Tarçın kapsülü", "Alkali su"], answer: 1, explain: "DPP ve Finlandiya çalışması bu yaklaşımın etkisini RKÇ ile göstermiştir." },
        { q: "Kronik stresin glisemiyi bozma mekanizması hangisidir?", options: ["İnsülin salgısını kalıcı artırması", "Kortizol ve katekolaminlerle hepatik glukoz üretiminin artması ve insülin duyarlılığının azalması", "Glukozun idrarla atılması", "Bağırsakta glukoz emiliminin durması"], answer: 1, explain: "Kortizol glukoneogenezi uyarır; kısa uyku ve akşam yeme davranışı bu etkiyi büyütür." }
      ]
    },
    {
      id: "m13-l3",
      title: "Bütünleşik Vaka 3: Otoimmün Tiroit ve Sindirim Sorunları",
      minutes: 25,
      scene: "thyroid", sceneState: "low",
      sceneCaption: "Ne görüyorsunuz: Az çalışan tiroid ve T4'ün T3'e dönüşümü. Hashimoto'da hormon üretimi zamanla azalır; replasman eksik olanı yerine koyar.",
      blocks: [
        { type: "case", title: "Deniz Hanım, 34 yaşında, grafik tasarımcı (kurgusal vaka)", text: "İki yıldır Hashimoto, levotiroksin 75 µg; TSH 2,4 mIU/L. Yorgunluk, ishal-kabızlık, şişkinlik, eklem ağrısı ve “beyin sisi” sürüyor. Ergenlikte uzun süre akne antibiyotiği, 28 yaşında ağır gastroenterit; sindirim yakınmaları o zamandan beri. Teyzesinde çölyak. Vejetaryen. Levotiroksini sabah kahveyle alıyor; reflü için 1 yıldır PPI kullanıyor. Glütensiz, sütsüz, tahılsız, baklagilsiz bir diyete geçmeyi ve ilacını bırakıp “doğal tiroit” denemeyi düşünüyor." },
        { type: "callout", tone: "warn", title: "İlk ve en önemli güvenlik noktası", text: "Levotiroksin replasman tedavisidir; bırakılırsa hipotiroidi yeniden gelişir. Kurutulmuş hayvan tiroidi (“doğal tiroit”) standart tedavi olarak önerilmez: T3 içeriği değişken ve fizyolojik olmayan T3 zirveleri oluşturur. Gebelik planı varsa doz yönetimi daha da kritiktir." },
        { type: "table", head: ["Soru", "Bu vakada"], rows: [
          ["Çölyak?", "Teyze öyküsü + Hashimoto + sindirim yakınması: glüten tüketirken tTG-IgA + total IgA. Glütensiz diyete geçmeden önce."],
          ["Levotiroksin emilimi?", "Kahve, PPI, kalsiyum/demir emilimi azaltır; aç karnına su ile, kahvaltıdan 30–60 dk önce veya yatarken."],
          ["Eksiklikler?", "Vejetaryen + PPI: B12, ferritin, D vitamini."],
          ["Sindirim?", "Enfeksiyon sonrası IBS olasılığı; kalprotektin ile İBH dışlama."],
          ["Kısıtlayıcı diyet?", "Vejetaryende baklagil ve tahılı da kesmek protein, lif ve mikrobesin yetersizliği riski; yeme bozukluğu riski."]
        ] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyleri bu vakada", text: "Güçlü: Levotiroksin replasmanı; çölyakta glütensiz diyet. Orta: Selenyumun anti-TPO'yu düşürmesi (klinik sonuçlara etkisi gösterilmemiş; yüksek dozda toksisite). Zayıf: Çölyak olmayan Hashimoto hastasında glütensiz diyetin hastalık seyrini değiştirmesi; “otoimmün protokol” diyetlerinin uzun vadeli sonuçları." },
        { type: "priority", title: "Deniz Hanım için plan sırası", items: [
          { title: "İlacın bırakılmamasını ve emilim hatalarını düzelt", why: "Kahve ve PPI ile birlikte alım TSH'yi dalgalandırır; düzeltildikten 6 hafta sonra TSH." },
          { title: "Glüten tüketirken çölyak serolojisi", why: "Diyete geçerse test yanlış negatif olur; tanı ömür boyu diyet kararını belirler." },
          { title: "B12, ferritin, D vitamini, kalprotektin", why: "Yorgunluk ve beyin sisinin tedavi edilebilir nedenleri; İBH dışlama." },
          { title: "PPI endikasyonunu gözden geçir", why: "Hem levotiroksin hem B12/demir emilimini etkiler." },
          { title: "Kısıtlayıcı diyet yerine hedefli plan (gerekirse kısa düşük FODMAP)", why: "Diyetisyen eşliğinde, yeniden yükleme fazıyla; beslenme yetersizliğinden kaçınılır." }
        ] },
        { type: "callout", tone: "info", title: "Beklenti yönetimi", text: "Hashimoto “tersine çevrilmez”; hedef ötiroidi, semptom kontrolü ve eşlik eden durumların (çölyak, demir/B12 eksikliği, IBS, depresyon) tedavisidir. TSH hedef aralıktayken süren yorgunluk çoğu zaman tiroid dışı bir nedene işaret eder." },
        { type: "reflect", text: "Deniz Hanım ilacını bırakmak istediğini söylediğinde ilk iki cümleniz ne olurdu? Hem özerkliğine saygı gösteren hem güvenliği koruyan bir yanıt yazın." }
      ],
      pearls: [
        "TSH hedefteyken süren yorgunlukta dozu artırmadan önce tiroid dışı nedenleri (demir, B12, çölyak, uyku, depresyon) arayın.",
        "Levotiroksin + kahve: emilim yaklaşık üçte bir azalabilir; su ile, aç karnına, kahveden 30–60 dk önce.",
        "Glütensiz diyete geçmeden önce çölyak serolojisi; sonradan test için glüten yeniden yüklemesi gerekir.",
        "Selenyum anti-TPO'yu düşürebilir ama klinik sonucu değiştirdiği gösterilmedi; 400 µg/gün üstü toksiktir.",
        "“Doğal tiroit” standart değildir: T3 zirveleri çarpıntı ve AF riski taşır."
      ],
      quiz: [
        { q: "Deniz Hanım 3 aydır glütensiz besleniyor; tTG-IgA negatif çıktı. Doğru yorum?", options: ["Çölyak kesin dışlandı", "Glütensiz diyette seroloji yanlış negatif olabilir; gerekirse glüten yüklemesi sonrası test veya HLA-DQ2/DQ8 ile dışlama", "Glüten intoleransı kesin", "IgG testi yapılmalı"], answer: 1, explain: "Seroloji glüten maruziyeti gerektirir. HLA-DQ2/DQ8 negatifliği çölyakı büyük ölçüde dışlar; pozitifliği tanı koydurmaz." },
        { type: "order", q: "Deniz Hanım için adımları sıralayın.", items: ["Levotiroksinin bırakılmaması ve doğru alımı", "Glüten tüketirken çölyak serolojisi", "B12, ferritin, D vitamini ve kalprotektin", "PPI endikasyonunun gözden geçirilmesi", "Diyetisyen eşliğinde hedefli beslenme planı"], explain: "Güvenlik ve zaman duyarlı test (diyetten önce seroloji) önce gelir; ardından tedavi edilebilir eksiklikler ve iyatrojenik etken, en son diyet." },
        { q: "TSH 2,4 mIU/L iken süren yorgunluk için en uygun yaklaşım?", options: ["Levotiroksin dozunu artırmak", "T3 eklemek", "Tiroid dışı nedenleri değerlendirmek", "Tiroidektomi"], answer: 2, explain: "Hedef aralıkta TSH ile dozu artırmak iyatrojenik hipertiroidi, AF ve kemik kaybı riski taşır; semptomlar çoğu zaman başka nedenlidir." },
        { q: "Çölyak olmayan Hashimoto hastasında glütensiz diyetin kanıt düzeyi nedir?", options: ["Güçlü", "Zayıf; küçük çalışmalar, tutarsız sonuçlar", "Kesin zararlı", "Kılavuzlarda zorunlu"], answer: 1, explain: "Bazı küçük çalışmalarda antikor düşüşü bildirilmiştir; klinik sonuç ve uzun vadeli fayda kanıtlanmamıştır." }
      ]
    },
    {
      id: "m13-l4",
      title: "Araştırmayı Eleştirel Okumak ve Sağlık Pazarlamasındaki Uyarı İşaretleri",
      minutes: 25,
      scene: "tree", sceneState: "leaves",
      sceneCaption: "Ne görüyorsunuz: Ağacın yaprakları. Sağlık haberleri de yapraklar gibi çok sayıda ve göz alıcıdır; hangisinin güçlü köke, yani sağlam araştırmaya dayandığını ayırt edeceğiz.",
      blocks: [
        { type: "table", head: ["Düzey", "Tasarım", "Ne söyleyebilir?"], rows: [
          ["Yüksek", "RKÇ'lerin sistematik derlemesi / meta-analizi", "Tutarlı etki; heterojenlik ve yayın yanlılığı kontrol edilmeli"],
          ["Yüksek", "Büyük, iyi tasarlanmış RKÇ", "Nedensellik"],
          ["Orta", "Prospektif kohort", "İlişki, doz-yanıt; karıştırıcı riski"],
          ["Düşük", "Vaka-kontrol, kesitsel", "Hipotez"],
          ["Çok düşük", "Vaka serisi, hayvan, hücre, uzman görüşü, [[testimonial]]", "Mekanizma fikri; klinik karar için yetersiz"]
        ] },
        { type: "h", text: "Sayıları okumak" },
        { type: "p", text: "“Risk %50 azaldı” ifadesi göreli risktir. Olay %2'den %1'e düştüyse **mutlak risk azalması %1**, **NNT (tedavi edilmesi gereken sayı) = 1 / 0,01 = 100**'dür: Bir olayı önlemek için 100 kişi tedavi edilmelidir. Hastaya her zaman mutlak sayıyı da söyleyin." },
        { type: "list", items: [
          "**Karıştırıcı etken:** Takviye kullananlar daha varlıklı, daha hareketli ve daha az sigara içer; gözlemsel fayda bundan kaynaklanabilir.",
          "**Ortalamaya dönüş:** Semptomun en kötü olduğu anda başlanan her müdahale işe yarıyor görünür.",
          "**Ara sonuç:** Antikor, CRP veya “mikrobiyom çeşitliliği” düzelmesi klinik sonuç değildir ([[Look AHEAD]] dersi, Modül 1).",
          "**Yayın yanlılığı:** Olumsuz çalışmalar daha az yayımlanır; küçük çalışmalarda büyük etki şüphe uyandırmalıdır.",
          "**Finansman ve çıkar:** Ürünü satan firmanın tek çalışması, bağımsız tekrar olmadan kanıt değildir."
        ] },
        { type: "priority", title: "Bir çalışmayı 5 dakikada değerlendirme sırası", items: [
          { title: "Popülasyon hastama benziyor mu?", why: "Genç sağlıklı gönüllülerde çalışılan bulgu 80 yaşında polifarmasi hastasına aktarılamaz." },
          { title: "Tasarım ve kontrol grubu ne?", why: "Plasebo kontrollü, kör RKÇ mi, kontrolsüz önce-sonra mı?" },
          { title: "Sonuç ölçütü klinik mi, ara sonuç mu?", why: "Ölüm, olay, işlev mi; yoksa laboratuvar değeri mi?" },
          { title: "Etki büyüklüğü: mutlak risk ve NNT", why: "İstatistiksel anlamlılık klinik anlamlılık değildir." },
          { title: "Yanlılık ve finansman", why: "Takipten çıkma, erken durdurma, üretici finansmanı." }
        ] },
        { type: "h", text: "Sağlık pazarlamasında uyarı işaretleri" },
        { type: "table", head: ["İşaret", "Örnek"], rows: [
          ["Tek ürünle çok hastalık", "“Tiroidi, bağırsağı, kiloyu ve kaygıyı düzeltir.”"],
          ["Gizli bilgi anlatısı", "“Doktorların size söylemediği…”"],
          ["[[Testimonial]] ve önce-sonra", "Kanıt yerine kişisel hikâye"],
          ["Test + ürün paketi", "Testi yapan, sonucu yorumlayan ve ürünü satan aynı kişi"],
          ["Doğrulanmamış testler", "IgG gıda paneli, saç analizi, “canlı kan analizi”"],
          ["Aciliyet ve kıtlık", "“Son 24 saat, stoklar sınırlı”"]
        ] }
      ],
      pearls: [
        "Göreli risk korkutur, mutlak risk bilgilendirir: hastaya ikisini birlikte söyleyin.",
        "NNT = 1 / mutlak risk azalması; olay %2'den %1'e düştüyse NNT 100.",
        "Semptomun zirvesinde başlanan her tedavi işe yarar görünür: ortalamaya dönüş.",
        "Takviye kullananlar zaten daha sağlıklıdır; gözlemsel takviye faydası çoğu zaman RKÇ'de kaybolur.",
        "Testi, yorumu ve ürünü aynı kişi satıyorsa, kanıta değil iş modeline bakıyorsunuz."
      ],
      quiz: [
        { q: "Bir takviye reklamı “kalp krizi riskini %40 azaltır” diyor; çalışmada olay plasebo grubunda %0,5, takviye grubunda %0,3. NNT kaçtır?", options: ["40", "500", "2,5", "1.000"], answer: 1, explain: "Mutlak risk azalması %0,5 − %0,3 = %0,2 = 0,002; NNT = 1/0,002 = 500. Bir kalp krizini önlemek için 500 kişinin takviye kullanması gerekir; “%40” göreli risktir ve tek başına yanıltıcıdır." },
        { type: "order", q: "Bir hastanın getirdiği çalışmayı değerlendirme sırasını kurun.", items: ["Popülasyon hastama benziyor mu?", "Tasarım ve kontrol grubu nedir?", "Sonuç ölçütü klinik mi, ara sonuç mu?", "Etki büyüklüğü: mutlak risk ve NNT", "Yanlılık ve finansman"], explain: "Uygulanabilirlik ve tasarım önce gelir; uygunsuz popülasyon veya kontrolsüz tasarımda etki büyüklüğünü hesaplamaya gerek kalmaz." },
        { q: "“Bağırsak protokolümüzden sonra hastalarımızın %80'i iyileşti” iddiasının en büyük zayıflığı nedir?", options: ["Yüzde yüksek", "Kontrol grubu yok: ortalamaya dönüş, plasebo ve doğal seyir ayrılamaz", "Bağırsak önemsiz", "Örneklem fazla"], answer: 1, explain: "Kontrolsüz önce-sonra verisi fonksiyonel bozukluklarda özellikle yanıltıcıdır; IBS'de plasebo yanıtı yüksektir." },
        { q: "Hangisi ara sonuçtur?", options: ["Kalça kırığı", "Ölüm", "Anti-TPO düzeyi", "İnme"], answer: 2, explain: "Antikor düzeyi bir laboratuvar göstergesidir; klinik sonucu değiştirdiği ayrıca gösterilmelidir." }
      ]
    },
    {
      id: "m13-l5",
      title: "Etik, Yetki Sınırları, Yönlendirme ve Kariyer Yolları",
      minutes: 20,
      scene: "matrix", sceneState: "defense",
      sceneCaption: "Ne görüyorsunuz: Savunma ve onarım düğümü. Burada “savunma”yı hastayı ve kendinizi koruyan sınırlar ve yönlendirme ağı olarak düşünün.",
      blocks: [
        { type: "p", text: "Yasal çerçeve Modül 1, Ders 6'da. Bu ders, klinik pratiğin en zor anına odaklanır: **Fonksiyonel bakışın yanlış araç olduğunu fark etmek.** Profil vakalarında görüldüğü gibi, tanı gecikmesi çoğu zaman bilgisizlikten değil, çerçeveye fazla bağlılıktan doğar." },
        { type: "priority", title: "Fonksiyonel planı durdurup yönlendirme gerektiren durumlar", items: [
          { title: "Yeni alarm bulgusu", why: "Kilo kaybı, kanama, yeni nörolojik bulgu, hiperkalsemi, açıklanamayan anemi: plan değil tanı." },
          { title: "Beklenen yanıtın gelmemesi", why: "4–8 haftada uygulanan plana rağmen kötüleşme, hipotezin yanlış olduğunu düşündürür." },
          { title: "Yeni başlayan diyabet >50 yaş veya kilo kaybıyla", why: "Pankreas hastalığı dışlanmalı." },
          { title: "Ruhsal kriz", why: "İntihar düşüncesi, psikoz, ağır yeme bozukluğu: aynı gün uzman." },
          { title: "Yetkinlik sınırının aşılması", why: "Bilmediğiniz ilaç etkileşimi, karmaşık onkoloji veya pediatri: konsültasyon." }
        ] },
        { type: "h", text: "Yetki sınırları: Somut durumlar" },
        { type: "table", head: ["Durum", "Uygun", "Uygun değil"], rows: [
          ["Hasta başka hekimin istediği tahlili yorumlatmak istiyor", "Hekimseniz bağlamı alıp yorumlamak ve istemi yapan hekimle iletişim; hekim değilseniz sorularını hazırlamasına yardım", "Bağlamsız yorumla tedavi değiştirmek"],
          ["“Hangi takviyeyi alayım?”", "Endikasyon, etkileşim ve doz kanıtıyla; marka bağımsız", "Paket ürün satmak"],
          ["Hasta ilacını bırakmak istiyor", "Nedeni anlamak, riskleri anlatmak, tedavi eden hekimle planlı karar", "Bırakmasını desteklemek"],
          ["“Artık yaşamak istemiyorum”", "Ciddiye almak, yalnız bırakmamak, aynı gün ruh sağlığı/112", "Geçiştirmek"],
          ["Hasta başarı hikâyesini paylaşmak istiyor", "Gizlilik ve reklam mevzuatına göre reddetmek", "“İyileştirdik” iddiasıyla tanıtım"]
        ] },
        { type: "h", text: "Yönlendirme ağı" },
        { type: "steps", items: [
          { title: "Ağ haritası", text: "Aile hekimi, iç hastalıkları, endokrin, gastroenteroloji, kadın doğum, psikiyatri, diyetisyen, fizyoterapist, psikolog, sosyal hizmet." },
          { title: "İletişim kanalı", text: "İvedi durumlar için telefon; rutin için yazılı özet ve net soru." },
          { title: "Geri bildirim", text: "Sonuç ve öneriler hasta dosyasına; kapanış takibi." }
        ] },
        { type: "h", text: "Kariyer ve ileri eğitim yolları" },
        { type: "table", head: ["Yol", "Kimler için", "Not"], rows: [
          ["Tıp ve uzmanlık", "Tanı ve tedavi", "Tanı, test ve reçete yetkisinin tek yasal yolu"],
          ["Beslenme ve Diyetetik", "Tıbbi beslenme tedavisi", "4 yıllık lisans"],
          ["IFM (AFMCP, IFMCP)", "Lisanslı sağlık profesyonelleri", "Pahalı; kabul koşullarını resmî siteden doğrulayın"],
          ["Yaşam tarzı tıbbı (ACLM, IBLM)", "Hekimler ve sağlık profesyonelleri", "Kanıt tabanı daha geniş, maliyeti görece düşük"],
          ["Sağlık koçluğu (NBHWC onaylı)", "Davranış değişikliği desteği", "Türkiye'de ayrı yasal meslek değil"]
        ] },
        { type: "callout", tone: "tip", title: "Pahalı bir program seçmeden önce", text: "Müfredatın kanıt düzeyini açıkça ayırıyor mu? Eğitmenler ürün veya test satıyor mu? Mezunların yasal yetkisi ne olacak? Aynı içeriğin ücretsiz veya düşük maliyetli kanıta dayalı karşılığı var mı?" }
      ],
      pearls: [
        "Plan 4–8 haftada işe yaramıyorsa dozu artırmayın, hipotezi ve tanıyı sorgulayın.",
        ">50 yaşta kilo kaybıyla yeni diyabet + sırt veya karın ağrısı: SIBO değil, pankreas görüntülemesi.",
        "Çerçeveye bağlılık tanı gecikmesinin en sık nedenidir; “bu tablo fonksiyonel mi?” sorusunu her vizitte sorun.",
        "Başarı hikâyesi paylaşmak gizlilik ve reklam mevzuatını aynı anda ihlal edebilir.",
        "Pahalı sertifika yerine önce kanıt düzeyini açıkça ayıran ve ürün satmayan programı seçin."
      ],
      quiz: [
        { q: "4 aydır “bağırsak onarım protokolü” uygulanan 61 yaşında hastada şişkinlik sürüyor, 8 kg kilo kaybı ve yeni HbA1c %7,9 var. En doğru adım?", options: ["Protokole antimikrobiyal bitki eklemek", "Protokolü durdurup pankreas ve GİS malignitesi açısından ivedi görüntüleme ve uzman değerlendirmesi", "Dışkı testi tekrarı", "Probiyotik değiştirmek"], answer: 1, explain: "İleri yaş, kilo kaybı ve yeni başlayan diyabet pankreas kanseri için kırmızı bayraktır; yanıtsız plan hipotezin yanlış olduğunu gösterir." },
        { type: "order", q: "Fonksiyonel planı sürdürürken her vizitte sorulacak güvenlik sorularını öncelik sırasına koyun.", items: ["Yeni alarm bulgusu var mı?", "Ruhsal kriz veya güvenlik riski var mı?", "Beklenen yanıt geldi mi?", "Yetkinlik sınırımı aşıyor muyum?"], explain: "Alarm ve kriz aynı gün eylem gerektirir; yanıtsızlık hipotezi değiştirir; yetkinlik sınırı konsültasyonu tetikler." },
        { q: "Hasta “beni iyileştirdiniz, sosyal medyada adınızla paylaşayım” diyor. Uygun yanıt?", options: ["Teşekkür edip izin vermek", "Gizlilik ve sağlık reklam mevzuatı nedeniyle tedaviye dair iddialı paylaşımın uygun olmadığını açıklamak", "Ücret karşılığı izin vermek", "Sadece fotoğraf paylaşmasına izin vermek"], answer: 1, explain: "Hasta deneyimleriyle tanıtım hem yanıltıcı reklam hem de etik açıdan sorunludur." },
        { q: "Bir eğitim programını değerlendirirken en kritik uyarı işareti hangisidir?", options: ["Online olması", "Eğitmenlerin müfredatta önerilen test ve ürünleri satması", "Vaka sunumu içermesi", "Sınav yapması"], answer: 1, explain: "Çıkar çatışması müfredatın kanıt dengesini bozar." }
      ]
    },
    {
      id: "m13-l6",
      title: "Kişisel 90 Günlük Çalışma ve Uygulama Planınız",
      minutes: 20,
      scene: "tree", sceneState: "whole",
      sceneCaption: "Ne görüyorsunuz: Bütün sağlık ağacı. Kursa bu ağaçla başladık; şimdi bilgiyi kliniğinize taşıyacak 90 günlük bir plan kuruyoruz.",
      blocks: [
        { type: "h", text: "Öğrenmeyi kalıcı kılan yöntemler" },
        { type: "list", items: [
          "**Geri çağırma pratiği:** Notu okumak yerine kapatıp hatırlamak; uzun süreli akılda tutmada yeniden okumadan belirgin üstün (güçlü kanıt).",
          "**Aralıklı tekrar:** 1 gün, 3 gün, 1 hafta, 1 ay aralıklarla; bu kurstaki inciler ([[pearls]]) bunun için yazıldı.",
          "**Vaka temelli öğrenme:** Her hafta bir gerçek (anonim) hastayı ATM-Matris-öncelik sırasıyla yazmak.",
          "**Karıştırma ([[interleaving]]):** Farklı modüllerin konularını aynı oturumda çalışmak ayırt etmeyi güçlendirir."
        ] },
        { type: "h", text: "90 gün: Üç evre" },
        { type: "steps", items: [
          { title: "Gün 1–30: Güvenlik ve iyatrojenik katman", text: "Her kronik hastada alarm bulgusu sorgusu, kahverengi poşet ilaç incelemesi ve ilk basamak test paketini standart hale getirin. Hedef: haftada en az 3 ilaç uzlaştırması." },
          { title: "Gün 31–60: Yaşam tarzı reçetesi", text: "BDT-U ilkeleri, FITT egzersiz reçetesi ve SMART hedefleri şablonlaştırın. Hedef: her uygun hastaya en az bir yazılı davranış reçetesi." },
          { title: "Gün 61–90: Bütünleştirme ve ölçüm", text: "Doğrulanmış ölçeklerle (ISI, PHQ-9, GAD-7) izlem; 10 vakalık kişisel vaka kaydı; işe yaramayanı bırakma." }
        ] },
        { type: "table", head: ["Hafta", "Çalışma", "Klinik uygulama"], rows: [
          ["1–4", "Modül 1–2 incileri, aralıklı tekrar", "Alarm sorgusu + ilaç uzlaştırması"],
          ["5–8", "Modül 3, 8, 9, 12", "Uyku ve egzersiz reçetesi"],
          ["9–12", "Modül 4–7, 10–11, 13 vakaları", "Ölçekli izlem ve vaka kaydı"]
        ] },
        { type: "priority", title: "Kliniğe uygulama sırası", items: [
          { title: "Güvenlik standardı", why: "Her yeni uygulamadan önce alarm bulgusu ve yönlendirme yolu net olmalı." },
          { title: "İlaç uzlaştırması", why: "En hızlı ve en ucuz klinik kazanç." },
          { title: "Kanıtı güçlü yaşam tarzı reçeteleri", why: "Uyku, hareket, beslenme düzeni, sigara, alkol." },
          { title: "Ölçüm ve geri bildirim", why: "Ne işe yarıyor, ne yaramıyor: kendi pratik verinizi üretin." },
          { title: "Seçici ileri değerlendirme", why: "Ancak kararı değiştirecekse ve doğrulanmışsa." }
        ] },
        { type: "callout", tone: "tip", title: "Haftalık 15 dakikalık gözden geçirme", text: "Bu hafta hangi hastada bir sürdürücüyü atladım? Hangi plan çöktü ve neden? Hangi inciyi gerçek bir hastada kullandım? Gelecek haftanın tek hedefi ne?" },
        { type: "h", text: "Kursun özeti: On temel ilke" },
        { type: "list", items: [
          "Önce güvenlik: alarm bulgusu fonksiyonel yorumdan önce gelir.",
          "İlaç listesi en verimli tanı aracıdır.",
          "Tanınmış hastalıkları dışlamadan işlevsel etiket yok.",
          "Plan sürdürücüler üzerine kurulur.",
          "Kaldıraçlar: uyku, hareket, alkol, öğün düzeni.",
          "Test, ancak kararı değiştirecekse.",
          "Takviye, ancak kanıtlı endikasyon ve etkileşim kontrolüyle.",
          "Aynı anda az değişken, ölçülebilir hedef.",
          "Yanıt yoksa hipotezi değiştir.",
          "Kanıt düzeyini hastayla dürüstçe paylaş."
        ] },
        { type: "reflect", text: "Kliniğinizde 90 gün sonra ölçebileceğiniz tek bir göstergeyi yazın (örneğin “kronik yorgunluk başvurularının %80'inde ilaç uzlaştırması yapıldı”). Bunu nasıl kaydedeceksiniz?" }
      ],
      pearls: [
        "Geri çağırma pratiği yeniden okumaktan üstündür: inci listesini kapatıp hatırlamaya çalışın.",
        "İlk 30 gün tek standart: her kronik hastada alarm sorgusu + ilaç uzlaştırması.",
        "Kendi vaka kaydınız, okuduğunuz her makaleden daha çok şey öğretir; 10 vakayla başlayın.",
        "Çöken planlar en değerli veridir: nedenini yazın, bir sonraki planı ona göre kurun.",
        "Ölçmediğiniz pratiği geliştiremezsiniz: tek bir gösterge seçin ve 90 gün izleyin."
      ],
      quiz: [
        { q: "Kalıcı öğrenme için kanıtı en güçlü yöntem hangisidir?", options: ["Notları tekrar tekrar okumak", "Geri çağırma pratiği ve aralıklı tekrar", "Altını çizmek", "Tek oturumda uzun çalışma"], answer: 1, explain: "Hatırlamaya çalışmak bellek izini güçlendirir; aralıklarla tekrarlamak unutmayı yavaşlatır." },
        { type: "order", q: "Fonksiyonel yaklaşımı kliniğe taşırken uygulama sırasını kurun.", items: ["Güvenlik standardı ve yönlendirme yolu", "İlaç uzlaştırması", "Kanıtı güçlü yaşam tarzı reçeteleri", "Ölçüm ve geri bildirim", "Seçici ileri değerlendirme"], explain: "Güvenlik ve iyatrojenik katman en hızlı ve en güvenli kazançtır; ileri testler en sonda ve seçicidir." },
        { q: "90 günlük planın ilk evresinde hangi hedef en uygundur?", options: ["Her hastaya kapsamlı panel", "Her kronik hastada alarm bulgusu sorgusu ve ilaç uzlaştırması", "Yeni takviye protokolleri", "Sertifika programına kayıt"], answer: 1, explain: "Güvenlik ve iyatrojenik katman düşük maliyetli, yüksek getirili ve hemen uygulanabilir." },
        { q: "Bir plan çöktüğünde en verimli yaklaşım hangisidir?", options: ["Hastayı uyumsuz olarak kaydetmek", "Nedenini analiz edip planı yeniden tasarlamak", "Aynı planı tekrarlamak", "Daha fazla takviye eklemek"], answer: 1, explain: "Başarısızlık nedenleri (hedef büyüklüğü, çapa, ortam, motivasyon) bir sonraki planın tasarımını belirler." }
      ]
    }
  ],
  profiles: [
    {
      id: "m13-p1",
      title: "PKOS, isotretinoin ve tıkınırcasına yeme: dört hekim, tek genç kadın",
      who: "22 yaşında kadın, kafede barista, ailesinden ayrı başka şehirde yaşıyor",
      tags: ["kadın", "20'ler", "PKOS", "isotretinoin", "yeme bozukluğu"],
      system: "İletişim",
      level: 3,
      complaint: "Akne, düzensiz adet, kilo artışı ve “kendimi berbat hissediyorum”.",
      history: "Dermatolog 3 aydır isotretinoin veriyor; jinekolog PKOS için kombine OKS başlamış ama hasta “kilo yapar” diye düzensiz alıyor. Haftada 2–3 gece kontrol kaybıyla tıkınırcasına yeme ve ardından suçluluk; gündüz öğün atlıyor. Vardiyası gece 23'te bitiyor. Son ayda ağlama nöbetleri ve uyku bozukluğu artmış. Bir influencer'ın önerisiyle “hormon dengeleyici” bitkisel çay ve inositol kullanıyor. Cinsel olarak aktif.",
      findings: ["BKİ 29, akantozis, hirsutizm (mFG 12)", "Lab: total testosteron 68 ng/dL, HbA1c %5,6, TG 210 mg/dL (isotretinoin ile artış), ALT 38 U/L", "PHQ-9: 17 (9. madde 1), BES (tıkınırcasına yeme ölçeği): 29", "Gebelik testi: negatif (son test 5 hafta önce)"],
      redFlags: ["Önce dışla: intihar riski (isotretinoin + depresif belirtiler); isotretinoin kullanırken gebelik (ağır teratojen) — düzensiz OKS ile risk yüksek"],
      atm: { a: ["PKOS ve insülin direnci", "Annede T2DM"], t: ["Taşınma ve gece vardiyalı iş"], m: ["Tıkınırcasına yeme ve öğün atlama döngüsü", "Depresyon", "Düzensiz kontrasepsiyon", "Koordinasyonsuz tedaviler ve takviyeler"] },
      priorities: [
        { title: "İntihar riskini değerlendir ve dermatoloğa bildir", why: "Isotretinoinle depresyon ilişkisi tartışmalı ama ciddi bildirimler var; PHQ-9 17 ve 9. madde pozitif: aynı gün değerlendirme." },
        { title: "Gebelik testi ve güvenilir kontrasepsiyon", why: "İsotretinoin döneminde gebelik ağır doğumsal anomali riski taşır; düzensiz OKS yetersizdir, uzun etkili yöntem tartışılır." },
        { title: "Tıkınırcasına yeme bozukluğunu tanı olarak ele al", why: "Kilo odaklı diyet önerisi bozukluğu kötüleştirir; BDT temelli tedavi ve düzenli öğün yapısı önce gelir." },
        { title: "Tek koordinatör hekimle tedavileri uzlaştır", why: "Dermatoloji, jinekoloji ve psikiyatri arasında bilgi akışı; bitkisel çay içeriği kontrol edilir." },
        { title: "PKOS'ta metabolik plan: düzenli öğün, kuvvet egzersizi, uyku", why: "Kilo hedefi değil, davranış hedefi; insülin direnci ve ruh hali birlikte iyileşir." }
      ],
      pearl: "PKOS'lu genç kadında kilo vermeyi önermeden önce tıkınırcasına yeme bozukluğunu tarayın; diyet tetikleyici olabilir.",
      pitfall: "Her uzmanın kendi tablosuna odaklanması; isotretinoin-gebelik ve isotretinoin-depresyon güvenliğini kimsenin üstlenmemesi."
    },
    {
      id: "m13-p2",
      title: "Vegan erkekte nöropati ve depresyon: “B12'm normal”",
      who: "31 yaşında erkek, 6 yıldır vegan, müzisyen",
      tags: ["erkek", "30'lar", "vegan", "B12", "yanıltıcı test"],
      system: "Enerji",
      level: 3,
      complaint: "Ellerde ve ayaklarda iğnelenme, unutkanlık, çökkünlük ve gitar çalarken parmaklarda beceriksizlik.",
      history: "Takviye olarak düzensiz biçimde “bitkisel B12” (spirulina ve yosun tabletleri) kullanıyor; bunların aktif B12 kaynağı olmadığını bilmiyor. Folat zengin beslenme, ayrıca yüksek doz folik asit içeren bir multivitamin. Aile hekiminde B12 286 pg/mL “normal” ve hemogram normal bulunmuş; depresyon için SSRI önerilmiş. Son 2 ayda yürürken karanlıkta dengesizlik.",
      findings: ["Muayene: ayaklarda vibrasyon ve pozisyon duyusu kaybı, Romberg pozitif", "Lab: B12 286 pg/mL (analizde yosundaki inaktif analoglar ölçümü yükseltebilir), MMA ve homosistein (38 µmol/L) belirgin yüksek", "Hb 13,8 g/dL, MCV 94 fL (yüksek folat anemi ve makrositozu maskeliyor)", "Folat >20 ng/mL, ferritin 24 ng/mL"],
      redFlags: ["Önce dışla: subakut kombine dejenerasyon — ilerleyici propriyoseptif kayıp ivedi parenteral B12 gerektirir; folat tek başına verilmeye devam edilmez"],
      atm: { a: ["Vegan beslenme"], t: ["Etkin B12 kaynağı olmadan geçen yıllar"], m: ["İnaktif B12 analoglarına güvenilmesi", "Yüksek folatın hematolojik bulguları maskelemesi", "Depresyonun ayrı bir hastalık sanılması"] },
      priorities: [
        { title: "Nörolojik bulgular nedeniyle ivedi parenteral B12", why: "Miyelopati geri dönüşsüzleşebilir; normal hemogram tanıyı dışlamaz." },
        { title: "Yüksek doz folik asidi azalt", why: "B12 eksikliğinde yüksek folat anemiyi maskeler ve nörolojik hasarı derinleştirebilir." },
        { title: "Depresyonu B12 tedavisiyle birlikte yeniden değerlendir", why: "Hiperhomosisteinemi ve B12 eksikliği depresif belirtilere katkı yapar; psikiyatrik izlem sürer." },
        { title: "Vegan beslenmeye uygun kalıcı B12 planı", why: "Siyanokobalamin takviyesi veya zenginleştirilmiş gıda; yosun ve spirulina güvenilir kaynak değildir." },
        { title: "Demir, iyot, omega-3 ve D vitamini durumunu gözden geçir", why: "Vegan beslenmenin diğer kritik besinleri; ferritin sınırda." }
      ],
      pearl: "Normal hemogram B12 eksikliğini dışlamaz; yüksek folat makrositozu gizler. Nörolojik bulguda MMA'ya bakın.",
      pitfall: "Spirulina ve yosunu B12 kaynağı saymak; bunlar ölçümü yükseltebilen inaktif analoglar içerir."
    },
    {
      id: "m13-p3",
      title: "Menopozda kilo, yağlı karaciğer, horlama ve paroksetin",
      who: "50 yaşında kadın, lise müdürü, menopozun 2. yılı; paroksetin ve rosuvastatin kullanıyor",
      tags: ["kadın", "50'ler", "menopoz", "MASLD", "SSRI"],
      system: "Biyotransformasyon ve atılım",
      level: 3,
      complaint: "Menopozdan sonra 12 kg artış, gündüz uykululuk, sıcak basmaları ve “karnım büyüdü”.",
      history: "3 yıl önce depresyon için başlanan paroksetin 30 mg'ı “iyi geliyor” diye sürdürüyor; kilo artışı bu dönemde hızlanmış. Sıcak basmaları gece 5–6 kez uyandırıyor. Eşi yeni başlayan horlama ve tanıklı apneden söz ediyor. MHT'den “kanser yapar” diye korkuyor. Hafta sonu 3–4 kadeh şarap. Ultrasonda karaciğer yağlanması saptanmış ve bir merkez “karaciğer detoks kürü” önermiş.",
      findings: ["BKİ 33, bel 104 cm, KB 142/90 mmHg", "Lab: ALT 64 U/L, AST 41 U/L, TG 280 mg/dL, HbA1c %6,2, trombosit 230.000/µL", "FIB-4: 1,4 (orta-düşük); elastografi önerilir", "STOP-BANG 5, Epworth 13"],
      redFlags: ["Önce dışla: ileri fibroz (FIB-4 >1,3 olduğundan elastografi); ağır OSA ve uykulu araç kullanma"],
      atm: { a: ["Menopoz", "Annede T2DM"], t: ["Menopoz geçişi ve paroksetin başlanması"], m: ["Paroksetinin kilo etkisi", "Vazomotor uyanmalar ve OSA", "Alkol", "Visseral yağlanma ve insülin direnci"] },
      priorities: [
        { title: "Fibroz evrelemesi (elastografi) ve OSA için uyku çalışması", why: "MASLD'de prognozu fibroz belirler; OSA hem karaciğer hem KB hem uykululuğun sürdürücüsü." },
        { title: "Detoks kürü yerine %7–10 kilo kaybı ve alkol azaltımı", why: "Histolojik iyileşmesi gösterilen tek yaşam tarzı müdahalesi; MASLD'de alkolün güvenli eşiği belirsizdir." },
        { title: "Psikiyatriyle antidepresan seçimini gözden geçir", why: "Paroksetin kilo artışı riski yüksek SSRI'lardandır; kesilme sendromu nedeniyle değişim planlı yapılır." },
        { title: "MHT'yi kişisel risk profiliyle konuş", why: "60 yaş altı ve menopozun ilk 10 yılında fayda-risk çoğu kadında olumlu; transdermal tercih edilebilir, KB ve karaciğer durumu dikkate alınır." },
        { title: "Kuvvet egzersizi ve Akdeniz tipi beslenme", why: "Karaciğer yağını kilo kaybından bağımsız da azaltır; kas kütlesini korur." }
      ],
      pearl: "MASLD'de ALT değil fibroz önemlidir: FIB-4 >1,3 ise elastografi; ALT normal olsa da ileri fibroz olabilir.",
      pitfall: "Menopoz sonrası kilo artışını yalnızca hormona bağlayıp ilaç (paroksetin), OSA ve alkol sürdürücülerini atlamak."
    },
    {
      id: "m13-p4",
      title: "Dört ay “SIBO ve sızdıran bağırsak” tedavisi: asıl tanı pankreastı",
      who: "63 yaşında erkek, Karadeniz'de fındık üreticisi, uzun yıllar pestisit uygulamış",
      tags: ["erkek", "60'lar", "kırsal çiftçi", "kırmızı bayrak", "yanlış çerçeve"],
      system: "Sindirim ve emilim",
      level: 3,
      complaint: "Şişkinlik, yağlı ve kötü kokulu dışkı, iştahsızlık ve sırta vuran karın ağrısı.",
      history: "Bir “fonksiyonel bağırsak merkezinde” nefes testine göre SIBO ve “sızdıran bağırsak” denmiş; 4 ay boyunca antimikrobiyal bitkiler, glutamin, kolajen ve eliminasyon diyeti uygulanmış. Bu sürede 11 kg vermiş; kilo kaybı “diyetin etkisi” olarak yorumlanmış. Son ayda kaşıntı ve koyu idrar başlamış. Aile hekiminde yeni saptanan diyabet için metformin başlanmış. Sigara 35 paket-yıl.",
      findings: ["Muayene: skleralarda hafif sarılık, epigastrik hassasiyet", "Lab: HbA1c %8,2 (1 yıl önce %5,6), total bilirubin 3,4 mg/dL, ALP 410 U/L, GGT 520 U/L", "Fekal elastaz düşük", "Laktuloz nefes testi pozitif (önceki merkez)"],
      redFlags: ["Önce dışla: pankreas başı kanseri — >50 yaşta kilo kaybıyla yeni diyabet, steatore, sırta vuran ağrı ve obstrüktif sarılık; ivedi kontrastlı BT ve gastroenteroloji/onkoloji"],
      atm: { a: ["Yaş, erkek cinsiyet, sigara", "Kronik pestisit maruziyeti (olası katkı)"], t: ["Bilinmiyor"], m: ["Yanlış çerçeveye bağlılık ve tanı gecikmesi", "Kilo kaybının diyet etkisi sanılması"] },
      priorities: [
        { title: "Tüm protokolü durdur ve aynı gün ivedi görüntüleme ve uzman yönlendirmesi", why: "Obstrüktif sarılık ve kırmızı bayraklar kümesi; her hafta gecikme rezektabiliteyi azaltabilir." },
        { title: "Hastaya ve aileye net, korkutmayan ama ertelemeyen açıklama", why: "Önceki merkeze güven nedeniyle hasta yönlendirmeyi ertelemeye eğilimli olabilir." },
        { title: "Pankreas ekzokrin yetmezliği ve diyabet için destekleyici tedavi", why: "Enzim replasmanı ve glisemi yönetimi tanı süreciyle paralel yürür." },
        { title: "Nefes testinin bu tabloda yanıltıcı olduğunu kayda geçir", why: "Steatore ve hızlanmış geçiş SIBO testini pozitifleştirebilir; test kırmızı bayrağı açıklamaz." },
        { title: "Olay analizi: hangi bulgular erken alarm vermişti?", why: "Kilo kaybı ve yeni diyabet 3. ayda fark edilebilirdi; sistem dersi." }
      ],
      pearl: "50 yaş üstünde kilo kaybıyla yeni başlayan diyabet: pankreas kanseri için düşük eşikle görüntüleme yapın.",
      pitfall: "Kilo kaybını “diyet etkisi”, pozitif nefes testini “kök neden” sayıp alarm bulgularını aylarca yorumlamak."
    },
    {
      id: "m13-p5",
      title: "Kahvehanedeki dul: KOAH, kalp yetmezliği ve “az sodyumlu tuz”",
      who: "71 yaşında erkek, dul, günlerini kahvehanede geçiriyor; 9 ilaç",
      tags: ["erkek", "70'ler", "polifarmasi", "hiperkalemi", "kalp yetmezliği"],
      system: "Taşıma",
      level: 3,
      complaint: "Halsizlik, kas güçsüzlüğü, çarpıntı ve nefes darlığında artış.",
      history: "KOAH (inhaler steroid + LABA/LAMA), kalp yetmezliği (ramipril, spironolakton, furosemid, bisoprolol), PPI ve depresyon için sertralin kullanıyor. Kardiyoloğu tuzu azaltmasını söyleyince marketten “az sodyumlu tuz” almış (potasyum klorür içeriyor) ve bolca kullanıyor. Ayrıca kahvehanede günde 15–20 sigara, yalnız yaşıyor, yemekleri çoğunlukla hazır çorba ve ekmek. Kas kütlesi belirgin azalmış.",
      findings: ["EKG: sivri T dalgaları", "Lab: K 6,4 mmol/L, Na 129 mmol/L, kreatinin 1,6 mg/dL (önceki 1,2)", "SpO2 %91, ayak bileklerinde ödem", "Kavrama gücü 22 kg, yürüme hızı 0,7 m/sn (sarkopeni)"],
      redFlags: ["Önce dışla: hiperkalemi K 6,4 + EKG değişikliği — acil servis; hiponatremi (sertralin + diüretik)"],
      atm: { a: ["Uzun süreli sigara", "İskemik kalp hastalığı"], t: ["Eşinin ölümü ve yalnız yaşamaya geçiş"], m: ["Potasyum klorürlü tuz + ACE-i + spironolakton", "Sigara", "Depresyon ve yalnızlık", "Yetersiz protein ve sarkopeni"] },
      priorities: [
        { title: "Acil hiperkalemi tedavisi", why: "EKG değişikliği olan K 6,4 ölümcül aritmi riskidir." },
        { title: "Potasyum klorürlü tuzu kes ve ilaç uzlaştırması", why: "“Az sodyumlu tuz” ACE-i ve spironolaktonla birlikte gizli potasyum yüküdür; hiponatremi için sertralin ve diüretik dozu gözden geçirilir." },
        { title: "Sigara bırakma desteği", why: "KOAH ve kalp yetmezliğinde en büyük değiştirilebilir etken." },
        { title: "Pulmoner/kardiyak rehabilitasyon ve protein hedefi", why: "Sarkopeni, nefes darlığı ve düşme riski için kanıtlı; yaşlıda protein 1,0–1,2 g/kg/gün." },
        { title: "Yalnızlık ve depresyon için sosyal reçete", why: "Kahvehane sosyal bağdır; bunu sigarasız bir yaşlı merkezi veya yürüyüş grubuyla genişletmek." }
      ],
      pearl: "ACE-i/ARB veya spironolakton kullanan hastaya “az sodyumlu tuz” sorulmadan tuz kısıtlaması önerilmez: içeriği potasyum klorürdür.",
      pitfall: "Halsizliği yaşa, depresyona veya KOAH'a bağlayıp potasyum ve EKG'ye bakmamak."
    },
    {
      id: "m13-p6",
      title: "86 yaşında Parkinson: protein tozu levodopayı yarıştırıyor",
      who: "86 yaşında erkek, köyden İzmir'deki kızının yanına taşınmış; levodopa/karbidopa kullanıyor",
      tags: ["erkek", "80'ler", "Parkinson", "ilaç-besin etkileşimi", "ortostaz"],
      system: "İletişim",
      level: 3,
      complaint: "İlaçlar “eskisi gibi etki etmiyor”, gün içinde donmalar, kabızlık, ayağa kalkınca baş dönmesi.",
      history: "Kızı kas kaybı için internetten aldığı yüksek proteinli tozu her öğünde ve levodopa ile birlikte veriyor. Ayrıca “beyin detoksu” için bitkisel karışım ve kabızlık için her gün sinameki çayı. Uyku için difenhidramin içeren reçetesiz ilaç. Taşınmadan sonra dışarı hiç çıkmıyor, köydeki bahçesini özlüyor. Gece rüyalarında kol-bacak savuruyor.",
      findings: ["Ortostatik KB: yatarken 146/80, ayakta 104/62 mmHg", "Levodopa dozları ile protein öğünleri çakışıyor (ilaç günlüğü)", "MoCA 22/30, GDS-15: 8 (depresif belirtiler)", "Na 134 mmol/L, B12 normal, TSH normal"],
      redFlags: ["Önce dışla: düşme ve kafa travması; deliryum (antikolinerjik difenhidramin); yutma güçlüğü ve aspirasyon"],
      atm: { a: ["Parkinson hastalığı", "İleri yaş"], t: ["Taşınma ve kaybedilen bahçe/rutin"], m: ["Proteinin levodopa emilimiyle yarışması", "Antikolinerjik ilaç", "Ortostatik hipotansiyon", "Hareketsizlik ve depresyon"] },
      priorities: [
        { title: "Düşme ve deliryum güvenliği: difenhidramini kes", why: "Antikolinerjik yük Parkinson'da konfüzyon, kabızlık ve düşmeyi artırır." },
        { title: "Levodopayı yemekten 30–60 dakika önce al, proteini gün içine dağıt", why: "Büyük nötral amino asitler bağırsak ve kan-beyin bariyerinde levodopa ile yarışır." },
        { title: "Ortostaz yönetimi", why: "Sıvı, yavaş kalkma, yatak başı yükseltme; antihipertansif varsa gözden geçirme ve nöroloji ile ilaç değerlendirmesi." },
        { title: "Bitkisel karışımı ve günlük sinamekiyi durdur, kabızlık için lif-sıvı-ozmotik laksatif", why: "İçeriği bilinmeyen ürün etkileşim riski taşır; uyarıcı laksatifin sürekli kullanımı önerilmez." },
        { title: "Balkon bahçesi, fizyoterapi ve depresyon değerlendirmesi", why: "Anlamlı etkinlik ve egzersiz Parkinson'da mobiliteyi ve ruh halini iyileştirir; REM uyku davranışı için yatak güvenliği." }
      ],
      pearl: "Levodopa “etki etmiyorsa” ilacı artırmadan önce protein zamanlamasını sorun: yüksek proteinli öğün emilimi azaltır.",
      pitfall: "Kas kaybı için iyi niyetle verilen protein tozunu ilaç saatiyle çakıştırmak ve “hastalık ilerledi” deyip doz artırmak."
    },
    {
      id: "m13-p7",
      title: "COVID sonrası ebe: kademeli egzersiz planı neden kötüleştirdi?",
      who: "38 yaşında kadın, ebe, COVID-19 sonrası 14. ay",
      tags: ["kadın", "30'lar", "sağlık çalışanı", "post-COVID", "plan değişikliği"],
      system: "Enerji",
      level: 3,
      complaint: "Eforla gelen ve 1–3 gün süren çöküşler, ayakta çarpıntı, beyin sisi ve işe dönememe.",
      history: "COVID-19'dan önce aktif ve sağlıklıymış. İlk değerlendirmede “dekondisyon” denmiş ve her hafta süresi artan kademeli egzersiz programı verilmiş; 3. haftada 2 gün yataktan kalkamayacak kadar kötüleşmiş, plan bırakılmış (plan çöktü). Kendini suçluyor; “tembellik” suçlamasından korkuyor. Ayakta durunca nabzı 40/dk artıyor. Gece vardiyalarına dönemiyor; maaş kesintisi korkusu var.",
      findings: ["Aktif ayakta durma testi: nabız artışı 42/dk, hipotansiyon yok", "Efor sonrası kötüleşme (PEM): DePaul anketiyle pozitif", "Hemogram, ferritin 48 ng/mL, TSH, CRP, troponin, EKG ve ekokardiyografi normal", "PHQ-9: 11"],
      redFlags: ["Önce dışla: miyokardit, pulmoner emboli (efor dispnesi, desatürasyon), tiroid ve adrenal yetmezlik; ağır depresyon ve intihar riski"],
      atm: { a: ["Kadın cinsiyet"], t: ["COVID-19 enfeksiyonu"], m: ["Efor sonrası kötüleşme döngüsü", "Ortostatik taşikardi", "Uygunsuz kademeli egzersiz", "İş ve gelir kaygısı"] },
      priorities: [
        { title: "Kardiyopulmoner nedenlerin dışlandığını teyit et", why: "Miyokardit ve PE ciddi ve tedavi edilebilir; dışlanmadan aktivite planı yapılmaz." },
        { title: "Kademeli egzersizi durdur, enerji yönetimi (pacing) başlat", why: "PEM varlığında sabit artışlı egzersiz programı kötüleştirebilir (NICE 2021); aktivite semptom eşiğinin altında tutulur." },
        { title: "Ortostatik taşikardi için sıvı, tuz, kompresyon", why: "İlaçsız ilk basamak; yatay egzersizle başlanır." },
        { title: "İşyeri uyarlaması ve raporlama", why: "Gece vardiyasından muafiyet ve kısmi dönüş planı; gelir kaygısı semptomları sürdürür." },
        { title: "Suçluluk ve ruh hali için destek", why: "Gerçek ve fizyolojik bir tablo olduğunu onaylamak; depresyon ayrıca tedavi edilir." }
      ],
      pearl: "Efor sonrası 24–72 saat süren çöküş varsa “daha çok egzersiz” değil, enerji yönetimi; önce PEM'i sorun.",
      pitfall: "Her post-viral yorgunluğu dekondisyon sayıp PEM'i sormadan kademeli egzersiz reçete etmek."
    },
    {
      id: "m13-p8",
      title: "Metotreksat, alkol ve “karaciğer detoksu”: ALT neden 210?",
      who: "48 yaşında erkek, inşaat malzemesi satış temsilcisi; psoriatik artrit için metotreksat kullanıyor",
      tags: ["erkek", "40'lar", "metotreksat", "hepatotoksisite", "MASLD"],
      system: "Biyotransformasyon ve atılım",
      level: 3,
      complaint: "Yorgunluk, sağ üst karında dolgunluk ve iştahsızlık.",
      history: "2 yıldır haftada 15 mg metotreksat; folik asidi düzensiz alıyor. İş yemeklerinde haftada 4–5 akşam alkol (rakı/bira). Metabolik sendrom ve karaciğer yağlanması biliniyor. Karaciğerini korumak için 6 haftadır yeşil çay ekstresi kapsülü, yüksek doz kurkumin ve bir “karaciğer detoks” karışımı alıyor. Romatolog kontrolüne 5 aydır gitmemiş (planlı tahlil izlemi aksamış).",
      findings: ["Lab: ALT 210 U/L, AST 168 U/L, GGT 240 U/L, bilirubin normal", "Hb 12,9 g/dL, MCV 104 fL, trombosit 140.000/µL", "TG 320 mg/dL, HbA1c %6,3, bel 112 cm", "Hepatit B ve C serolojisi negatif"],
      redFlags: ["Önce dışla: ilaç/takviye kaynaklı akut karaciğer hasarı (yeşil çay ekstresi, kurkumin, metotreksat + alkol); sarılık, INR artışı veya ensefalopati gelişirse acil; metotreksat kemik iliği toksisitesi (sitopeni)"],
      atm: { a: ["Psoriazis ve metabolik sendrom"], t: ["Takviye karışımının başlanması"], m: ["Alkol + metotreksat", "MASLD", "Folik asit uyumsuzluğu", "İzlemin aksaması"] },
      priorities: [
        { title: "Tüm takviyeleri hemen kes ve romatolojiye aynı hafta bildir", why: "Yeşil çay ekstresi ve kurkumin hepatotoksisite bildirimleriyle ilişkili; metotreksat dozu ve devamı romatolog kararıdır." },
        { title: "Karaciğer hasarının şiddetini ve sentez işlevini değerlendir", why: "INR, bilirubin, albümin; RUCAM ile ilaç ilişkisi; sitopeni için hemogram izlemi." },
        { title: "Alkolü bırakma veya en aza indirme", why: "Metotreksat ile alkol hepatik fibroz riskini katlar; MASLD de eklenmiş risktir." },
        { title: "Folik asit uyumunu sağla ve izlem takvimini yeniden kur", why: "Folik asit metotreksat toksisitesini azaltır; düzenli kan izlemi güvenlik ağıdır." },
        { title: "MASLD için kilo ve metabolik plan", why: "Karaciğer yağını azaltmak uzun vadede hem MASLD hem ilaç toleransı için gereklidir." }
      ],
      pearl: "“Karaciğeri koruyan” takviyeler en sık bildirilen takviye kaynaklı karaciğer hasarı nedenleri arasındadır: yeşil çay ekstresi ve yüksek doz kurkumin.",
      pitfall: "Transaminaz yüksekliğini yalnızca metotreksata bağlayıp takviye ve alkol öyküsünü almamak."
    }
  ],
  caseStudy: {
    title: "Nermin Hanım: Baştan Sona Bir Değerlendirme",
    patient: "61 yaşında kadın, emekli bankacı, iki torun sahibi (kurgusal vaka)",
    story: "Nermin Hanım son iki yıldır eklem ağrıları, yorgun uyanma, aralıklı reflü ve kabızlık, yaklaşık 7 kg kilo artışı ve “eskisi gibi neşeli olamamak” yakınmalarıyla geliyor. Hipertansiyon için amlodipin ve hidroklorotiyazid kullanıyor; KB kontrolde. HbA1c %6,0, 25(OH)D 14 ng/mL. Menopoza 51 yaşında girmiş, hiç DEXA yaptırmamış.\n\n55 yaşında emekli olmuş, 58 yaşında eşini kaybetmiş. O günden beri evden az çıkıyor, öğünleri düzensiz, akşamları televizyon karşısında atıştırıyor. Kızı başka şehirde; torunlarını ayda bir görüyor. Gençliğinde halk danslarıyla ilgileniyormuş.\n\nSosyal medyada gördüğü bir “eklem ve metabolizma detoks paketi”ne ve kapsamlı bir test paketine çok para ödemeyi düşünüyor. Hedefi: “Torunlarım geldiğinde onlarla yere oturup oyun oynayabilmek ve yeniden hayattan keyif almak.”",
    questions: [
      { q: "ATM ve yaşam çizgisiyle düzenleyin.", answer: "Öncüller: 61 yaş, menopoz sonrası dönem, hipertansiyon. Tetikleyiciler: emeklilik ve özellikle eşin kaybı; yakınmalar bu dönemi izliyor. Sürdürücüler: yas ve olası depresyon, sosyal izolasyon, hareketsizlik, düzensiz öğün ve akşam atıştırması, kilo artışı, D vitamini eksikliği, olası kötü uyku. Zamansal çakışma bir hipotezdir ve tıbbi değerlendirmeyle birlikte ele alınır." },
      { q: "Öncelik sıranız nedir?", answer: "Güvenlik: depresyon taraması (PHQ-9, ölüm düşüncesi sorusu); reflüde alarm bulguları (disfaji, kilo kaybı, anemi, kusma); yeni kabızlık veya kanamada kolon değerlendirmesi; yaşa uygun kanser taramaları. İlaç: hidroklorotiyazidin Na ve ürik asit etkisi, eklem ağrısında gut olasılığı. Tanınmış hastalık: eklem ağrısında osteoartrit mi inflamatuvar mı; DEXA. Sonra kaldıraçlar: hareket ve kuvvet, sosyal bağ, öğün düzeni, uyku. Ardından D vitamini replasmanı ve prediyabet planı." },
      { q: "Detoks ve test paketi hakkında ne söylersiniz?", answer: "Ticari detoks paketlerinin toksin attığına dair kanıt yoktur; bazı bitkisel içerikler antihipertansiflerle etkileşebilir ve meyan kökü gibi bileşenler KB'yi yükseltebilir. Test paketinde IgG gıda testi ve saç analizi gibi doğrulanmamış testler yanıltır. Gerekli testler (DEXA, lipitler, HbA1c izlemi, TSH, gerekirse eklem değerlendirmesi) hekimce ve çok daha düşük maliyetle planlanabilir. Bunu yargılamadan, iyileşme isteğini takdir ederek söylemek gerekir." },
      { q: "12 haftalık plan önerin.", answer: "Hafta 1–4: sabit kalkış saati ve sabah 15 dk dışarıda yürüyüş; öğün saatlerini sabitlemek ve akşam yemeğini yatmadan 3 saat önce bitirmek (reflü için de); haftada bir arkadaş buluşması; yas için psikolojik destek görüşmesi. Hafta 5–8: fizyoterapist veya eğitmen eşliğinde haftada 2 gün kuvvet ve denge (sandalyeden kalkma, duvar şınavı, yere oturup kalkma pratiği); lif ve sıvıyı kademeli artırmak. Hafta 9–12: belediyenin halk dansı veya yürüyüş grubuna katılım (hareket + sosyal bağ + anlam). İzlem: yere oturup kalkabilme (işlevsel hedef), 5 kez sandalyeden kalkma süresi, adım ortalaması, PHQ-9, MSQ trendi; 3. ayda HbA1c, D vitamini ve KB." }
    ]
  },
  glossary: [
    { term: "Bütünleşik vaka analizi", def: "ATM, yaşam çizgisi, Matris, öncelik sıralaması ve izlemin tek vakada birlikte uygulanması." },
    { term: "Perimenopoz", def: "Menopoz öncesi, adet düzensizliği ve vazomotor belirtilerle seyreden hormonal geçiş dönemi; 45 yaş üstünde tanı kliniktir." },
    { term: "Menopozal hormon tedavisi (MHT)", def: "Vazomotor belirtiler ve kemik kaybı için östrojen (rahmi olanlarda progestojenle) tedavisi; başlama yaşı ve yol fayda-riski belirler." },
    { term: "Prediyabet", def: "HbA1c %5,7–6,4, açlık glukozu 100–125 mg/dL veya OGTT 2. saat 140–199 mg/dL (ADA)." },
    { term: "Hashimoto tiroiditi", def: "Tiroid dokusuna yönelik otoimmün iltihap; zamanla hipotiroidiye yol açar, tedavisi levotiroksin replasmanıdır." },
    { term: "MASLD", def: "Metabolik disfonksiyonla ilişkili steatotik karaciğer hastalığı; prognozu fibroz evresi belirler." },
    { term: "FIB-4", def: "Yaş, AST, ALT ve trombositten hesaplanan karaciğer fibrozu risk skoru; >1,3 ise ileri değerlendirme önerilir." },
    { term: "PEM (efor sonrası kötüleşme)", def: "Fiziksel veya zihinsel eforun ardından 12–72 saat içinde başlayan, günlerce sürebilen belirti alevlenmesi; ME/KYS ve post-COVID tablolarında görülür." },
    { term: "Mutlak risk azalması", def: "Kontrol ve tedavi gruplarındaki olay oranlarının farkı; NNT'nin hesaplanmasında kullanılır." },
    { term: "NNT", def: "Bir olumsuz olayı önlemek için tedavi edilmesi gereken kişi sayısı; 1 / mutlak risk azalması." },
    { term: "Karıştırıcı etken (confounder)", def: "Hem maruziyet hem sonuçla ilişkili olup aralarında sahte bir ilişki yaratabilen üçüncü değişken." },
    { term: "Ortalamaya dönüş", def: "Uç değerlerde ölçülen bir değişkenin sonraki ölçümde kendiliğinden ortalamaya yaklaşması." },
    { term: "Yayın yanlılığı", def: "Olumlu sonuçlu çalışmaların olumsuzlara göre daha sık yayımlanması." },
    { term: "Geri çağırma pratiği", def: "Bilgiyi yeniden okumak yerine bellekten çağırarak çalışma; kalıcı öğrenmede kanıtı güçlü yöntem." }
  ]
});
