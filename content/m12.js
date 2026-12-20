window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m12",
  no: 12,
  title: "Yaşam Tarzı Tıbbı ve Davranış Değişikliği",
  subtitle: "Uyku, hareket, stres, ilişkiler, çevre ve kalıcı değişimin bilimi",
  scene: "circadian",
  objectives: [
    "Kronik uykusuzlukta BDT-U bileşenlerini (uyku kısıtlama, uyaran kontrolü, sabit kalkış) sayısal kurallarıyla uygulayabileceksiniz.",
    "Hastaya özgü FITT egzersiz reçetesi yazabilecek, egzersiz öncesi tarama ve ilaç-egzersiz etkileşimlerini yönetebileceksiniz.",
    "Stres yönetimi tekniklerini kanıt düzeyine göre seçebilecek ve psikiyatrik yönlendirme eşiklerini uygulayabileceksiniz.",
    "Yalnızlık, gıda güvencesizliği ve ev ortamı maruziyetlerini taranabilir risk faktörleri olarak ele alabileceksiniz.",
    "Motivasyonel görüşmenin OARS becerilerini ve sigara bırakmada kanıtlı farmakoterapi-danışmanlık kombinasyonunu kullanabileceksiniz.",
    "Uygulama niyetleri, alışkanlık istifleme ve nüks planıyla davranış planı kurup başarısız planı yeniden tasarlayabileceksiniz."
  ],
  lessons: [
    {
      id: "m12-l1",
      title: "Uyku ve Sirkadiyen Ritim: Sağlığın Gece Vardiyası",
      minutes: 25,
      scene: "circadian", sceneState: "night",
      sceneCaption: "Ne görüyorsunuz: 24 saatlik saatte gece yükselen melatonin ve sabah zirve yapan kortizol. Işık, öğün ve hareket zamanlamasının bu eğrileri nasıl kaydırdığını düşünün.",
      blocks: [
        { type: "p", text: "Uykunun ve HPA ekseninin fizyolojisi Modül 9'da işlendi. Bu ders davranışa odaklanır: Kronik uykusuzluğu (haftada ≥3 gece, ≥3 ay, gündüz işlev bozukluğu) **ilaçsız olarak nasıl tedavi ederiz?** AASM ve Avrupa Uyku Araştırmaları Derneği kılavuzlarında birinci basamak tedavi BDT-U'dur (bilişsel davranışçı uykusuzluk terapisi); hipnotikler kısa süreli yardımcıdır." },
        { type: "h", text: "BDT-U'nun etkin bileşenleri" },
        { type: "table", head: ["Bileşen", "Kural", "Mekanizma"], rows: [
          ["Uyku kısıtlama", "Yatakta kalma süresi = son 2 haftanın ortalama uyku süresi (en az 5–5,5 saat). Uyku verimliliği ≥%85–90 olunca haftada 15–30 dk uzat.", "Uyku basıncını artırır, uykuyu pekiştirir"],
          ["Uyaran kontrolü", "Yatak yalnızca uyku ve cinsellik için; 20 dakikada uyunamazsa kalk, loş ışıkta sakin etkinlik, uykulu olunca dön.", "Yatak-uyanıklık koşullanmasını söndürür"],
          ["Sabit kalkış saati", "Hafta sonu dahil ±30 dakika.", "Sirkadiyen çapa"],
          ["Bilişsel yeniden yapılandırma", "“8 saat uyumazsam yarın mahvolurum” felaketleştirmesini sınamak.", "Uyarılmışlığı azaltır"],
          ["Uyku hijyeni", "Tek başına etkisi küçüktür; diğer bileşenlere eklenir.", "Destekleyici"]
        ] },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: BDT-U", text: "RKÇ ve meta-analizlerde BDT-U uykuya dalma süresini ve gece uyanıklığını anlamlı azaltır; etkisi tedavi sonrası aylarca sürer, hipnotiklerin etkisi ise kesilince kaybolur. Dijital ve grup formatları da etkilidir. Uyku kısıtlama bipolar bozukluk, epilepsi ve tedavi edilmemiş OSA'da dikkatle veya hiç uygulanmaz; gündüz uykululuğu artırdığından araç kullananlar uyarılır." },
        { type: "h", text: "Işık, kafein, alkol ve melatonin" },
        { type: "list", items: [
          "**Sabah ışığı:** Kalkıştan sonraki ilk saatte 20–30 dk dış mekân ışığı (bulutlu günde bile iç mekândan kat kat parlak) fazı öne çeker.",
          "**Kafein:** Yarı ömrü yaklaşık 5 saat (OKS ve gebelikte uzar); öğleden sonra 14:00 sonrası kesilmesi uygulanabilir kuraldır.",
          "**Alkol:** Uykuya dalmayı hızlandırır, gecenin ikinci yarısında REM ve uyku sürekliliğini bozar; uykusuzluk ve OSA'yı kötüleştirir.",
          "**Melatonin:** Faz kaydırmak için düşük doz (0,5–1 mg) hedeflenen uyku saatinden 3–5 saat önce; yatarken yüksek doz faz kaydırmaz. Yaşlıda uzatılmış salımlı formun kısa süreli kanıtı vardır."
        ] },
        { type: "priority", title: "Kronik uykusuzlukta sıra", items: [
          { title: "Altta yatan uyku bozukluklarını tara", why: "OSA (STOP-BANG), huzursuz bacak (ferritin <75 ng/mL'de demir), sirkadiyen faz bozukluğu: BDT-U'dan önce veya birlikte tedavi edilir." },
          { title: "Uykuyu bozan ilaç ve maddeleri ayıkla", why: "Kafein, alkol, nikotin, beta bloker, kortikosteroid, SSRI, dekonjestan, akşam diüretiği." },
          { title: "Psikiyatrik eş tanıyı değerlendir", why: "Depresyon ve anksiyete uykusuzlukla iki yönlüdür; PHQ-9 ve GAD-7." },
          { title: "BDT-U başlat", why: "Birinci basamak; 4–8 seans veya dijital program." },
          { title: "Gerekirse kısa süreli farmakoterapi", why: "Benzodiazepin ve Z-ilaçları yaşlıda düşme ve bilişsel risk taşır; mümkünse 2–4 haftayı geçmez." }
        ] }
      ],
      pearls: [
        "Uyku kısıtlamada yatakta kalma süresi ortalama uyku süresine eşitlenir ama 5 saatin altına inilmez.",
        "20 dakika kuralı: uyunamıyorsanız yatağı terk edin; yatakta saat izlemek uykusuzluğu öğretir.",
        "Melatonin bir uyku hapı değil, saat ayarıdır: düşük doz, hedef uyku saatinden 3–5 saat önce.",
        "Huzursuz bacakta ferritin <75 ng/mL ise demir; antihistaminik ve SSRI tabloyu kötüleştirir.",
        "Uykusuzluk tedavisi depresyon nüksünü azaltır; ikisini ayrı tedavi etmeyin, birlikte planlayın."
      ],
      quiz: [
        { q: "48 yaşında kadın; 2 yıldır uykusuzluk, yatakta 9 saat kalıyor, ortalama 5,5 saat uyuyor (verimlilik %61). OSA bulgusu yok, PHQ-9 6. Hangi müdahale en etkili olur?", options: ["Yatakta daha uzun kalmak", "Yatakta kalma süresini yaklaşık 5,5–6 saate indiren uyku kısıtlama + uyaran kontrolü", "Yatarken 10 mg melatonin", "Sadece uyku hijyeni broşürü"], answer: 1, explain: "Düşük uyku verimliliği BDT-U'nun hedefidir. Uyku kısıtlama uyku basıncını artırır; verimlilik %85–90'a ulaştıkça süre kademeli uzatılır." },
        { type: "order", q: "Kronik uykusuzlukla gelen, horlaması ve akşam alkolü olan 55 yaşında erkekte yaklaşım sırasını kurun.", items: ["OSA ve diğer uyku bozukluklarını tara", "Alkol, kafein ve ilaçları gözden geçir", "Depresyon ve anksiyeteyi değerlendir", "BDT-U başlat", "Gerekirse kısa süreli farmakoterapi"], explain: "Tedavi edilmemiş OSA'da uyku kısıtlama uykululuğu artırabilir; bu nedenle önce tarama gelir. Farmakoterapi en sondadır." },
        { q: "Gecikmiş uyku fazı olan (03:00'te uykuya dalan) 20 yaşındaki öğrenci için melatonin kullanımının doğru biçimi hangisi?", options: ["Yatarken 10 mg", "İstenen uyku saatinden 3–5 saat önce 0,5–1 mg ve sabah ışığı", "Sabah uyanınca 3 mg", "Sadece hafta sonu"], answer: 1, explain: "Faz kaydırma için zamanlama dozdan önemlidir; akşam erken düşük doz melatonin ve sabah parlak ışık fazı öne çeker." },
        { q: "Hangi hastada uyku kısıtlama dikkatle veya hiç uygulanmamalıdır?", options: ["Kronik uykusuzluğu olan sağlıklı ofis çalışanı", "Bipolar bozukluk tanılı hasta", "Perimenopozal uykusuzluk", "Emekli öğretmen"], answer: 1, explain: "Uyku yoksunluğu bipolar bozuklukta mani tetikleyebilir; epilepsi ve tedavisiz OSA da göreli kontrendikasyonlardır." }
      ]
    },
    {
      id: "m12-l2",
      title: "Hareket ve Egzersiz: En Güçlü “İlaç”",
      minutes: 25,
      scene: "body", sceneState: "heart",
      sceneCaption: "Ne görüyorsunuz: Kalp vurgulanmış. Kardiyorespiratuvar kapasite, tüm nedenlere bağlı ölümün en güçlü öngördürücülerinden biridir.",
      blocks: [
        { type: "table", head: ["DSÖ 2020 (yetişkin)", "Hedef"], rows: [
          ["Aerobik", "Haftada 150–300 dk orta veya 75–150 dk yüksek şiddet"],
          ["Kuvvet", "Haftada ≥2 gün, büyük kas grupları"],
          ["65 yaş üstü", "Ek olarak haftada ≥3 gün denge ve çok bileşenli egzersiz"],
          ["Oturma", "Uzun oturmayı bölmek; her hareket sıfırdan iyidir"]
        ] },
        { type: "bars", title: "DSÖ önerilerinde haftalık aerobik hedef aralığı (dakika, orta şiddet)", items: [
          { label: "Alt sınır", value: 50, note: "150 dk" },
          { label: "Üst sınır", value: 100, note: "300 dk; ek faydalar sürer" }
        ] },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: Doz-yanıt", text: "Büyük kohortların meta-analizinde günlük adım arttıkça ölüm riski azalır ve plato 60 yaş üstünde yaklaşık 6.000–8.000, altında 8.000–10.000 adımdadır. En büyük kazanç hiç hareket etmeyenden biraz hareket edene geçişte görülür. Kardiyorespiratuvar kapasitedeki 1 MET artış, ölüm riskinde yaklaşık %10–15 azalma ile ilişkilidir." },
        { type: "h", text: "FITT reçetesi ve şiddet" },
        { type: "p", text: "Reçete [[**F**requency]] (sıklık), [[**I**ntensity]] (şiddet), [[**T**ime]] (süre), [[**T**ype]] (tür) ile yazılır. Şiddet için konuşma testi (orta: konuşabilir ama şarkı söyleyemez) veya Borg algılanan zorluk 0–10 ölçeğinde 5–6 kullanılır. Beta bloker kullananlarda nabız hedefi güvenilmez; Borg tercih edilir." },
        { type: "table", head: ["Durum", "Dikkat"], rows: [
          ["İnsülin / sülfonilüre", "Egzersiz öncesi glukoz <100 mg/dL ise karbonhidrat; geç hipoglisemi (gece) riski"],
          ["Proliferatif retinopati", "Yüksek şiddet ve Valsalva gerektiren ağır kaldırmadan kaçın"],
          ["Osteoporoz", "Yüklü spinal fleksiyon ve burulmadan kaçın; kuvvet ve denge çalışması önerilir"],
          ["Kalp yetmezliği, yeni göğüs ağrısı", "Kardiyoloji değerlendirmesi; kardiyak rehabilitasyon"],
          ["Diz osteoartriti", "Egzersiz birinci basamak tedavidir; ağrının 24 saatte bazale dönmesi kuralı"]
        ] },
        { type: "priority", title: "Hareketsiz hastaya reçete sırası", items: [
          { title: "Tarama", why: "Bilinen KV/metabolik/böbrek hastalığı veya semptom varsa önce tıbbi değerlendirme; asemptomatik sağlıklı kişide hafif-orta şiddetle başlamak için test gerekmez (ACSM)." },
          { title: "Oturmayı bölme ve günlük adımı +1.000–2.000", why: "En düşük engelli, en hızlı başlanan adım." },
          { title: "Haftada 2 gün kuvvet", why: "Sarkopeni, insülin duyarlılığı ve düşme riski; yaşlıda aerobikten önce bile gelebilir." },
          { title: "Aerobik süreyi kademeli 150 dk'ya çıkar", why: "Haftalık artış yaklaşık %10; sakatlık ve bırakma riskini azaltır." },
          { title: "Şiddeti artır veya aralıklı yüksek şiddet ekle", why: "Kapasite arttıkça; zaman kısıtlı hastada verimli." }
        ] },
        { type: "reflect", text: "Diz ağrısı, tip 2 diyabet (gliklazid) ve beta bloker kullanan 66 yaşında bir hasta için bir FITT reçetesi yazın. Hipoglisemi ve şiddet izlemi için hangi iki kuralı ekliyorsunuz?" }
      ],
      pearls: [
        "Beta bloker kullanan hastada nabız hedefi değil, Borg 5–6 veya konuşma testi kullanın.",
        "Sülfonilüre veya insülin kullanan hastada egzersiz günü gece hipoglisemisini sorun.",
        "En büyük mortalite kazancı sıfırdan biraz harekete geçiştir; mükemmel plan yerine başlanabilen plan.",
        "Diz osteoartritinde egzersiz ilaçtır: ağrı 24 saatte bazale dönüyorsa yük uygundur.",
        "Yaşlıda kuvvet ve denge çalışması, aerobik kadar, düşme için daha da önceliklidir."
      ],
      quiz: [
        { q: "64 yaşında erkek; T2DM, gliklazid ve metformin, bisoprolol; yürüyüşe başlamak istiyor, semptomu yok. En uygun öneri hangisi?", options: ["Nabız 140'a çıkana kadar yürü", "Borg 5–6 şiddetinde yürüyüş, öncesinde glukoz kontrolü ve gece hipoglisemi belirtilerine dikkat", "Önce efor testi olmadan hiç başlama", "Sadece hafta sonu uzun yürüyüş"], answer: 1, explain: "Beta bloker nabız yanıtını küntleştirir; sülfonilüre egzersizle hipoglisemi riski taşır. Bilinen diyabeti olan ama semptomsuz hastada hafif-orta şiddette başlamak genellikle güvenlidir; hekim değerlendirmesi uygundur." },
        { type: "order", q: "Hiç egzersiz yapmayan, prediyabetli 52 yaşında ofis çalışanı için reçete basamaklarını sıralayın.", items: ["Semptom ve hastalık taraması", "Oturmayı bölme ve günlük adımı artırma", "Haftada 2 gün kuvvet egzersizi", "Aerobik süreyi kademeli olarak 150 dakikaya çıkarma", "Şiddeti artırma veya aralıklı yüksek şiddet ekleme"], explain: "Güvenlik, düşük engelli başlangıç, kuvvet, hacim ve en son şiddet: sakatlık ve bırakma riskini en aza indirir." },
        { q: "Hangi hastada yüksek şiddetli ağır kaldırma özellikle kaçınılmalıdır?", options: ["Prediyabet", "Proliferatif diyabetik retinopati", "Hafif hipertansiyon", "Depresyon"], answer: 1, explain: "Valsalva ve ani KB artışı vitreus kanaması riskini artırabilir." },
        { q: "Günlük adım sayısı ile mortalite ilişkisi için en doğru ifade hangisi?", options: ["10.000 adımın altında fayda yok", "Fayda erken başlar; 60 yaş üstünde yaklaşık 6.000–8.000 adımda platoya ulaşır", "Adım sayısı mortaliteyle ilişkisiz", "Sadece koşu faydalıdır"], answer: 1, explain: "10.000 adım bir pazarlama sloganından doğmuştur; fayda çok daha düşük adımlarda başlar." }
      ]
    },
    {
      id: "m12-l3",
      title: "Stres ve Dayanıklılık: Nefes, Farkındalık ve Sinir Sistemi",
      minutes: 20,
      scene: "neuron", sceneState: "stressed",
      sceneCaption: "Ne görüyorsunuz: Stres altındaki bağırsak-beyin ekseni ve vagus siniri. Sempatik baskınlıkta sinyal akışının nasıl değiştiğine bakın.",
      blocks: [
        { type: "p", text: "Stres fizyolojisi, allostatik yük ve HPA ekseni Modül 9'da. Burada soru şudur: **Hangi teknik, hangi hastada, ne kadar işe yarar ve ne zaman yetmez?**" },
        { type: "table", head: ["Teknik", "Kanıt", "En uygun hasta"], rows: [
          ["Düzenli aerobik egzersiz", "Güçlü: anksiyete ve depresyonda orta etki", "Hemen herkes"],
          ["Farkındalık temelli programlar (MBSR, MBCT)", "Orta: anksiyete, stres ve depresyon nüksünde (MBCT) etkili; aktif kontrollere üstünlüğü sınırlı", "Ruminasyon, tekrarlayan depresyon"],
          ["Yavaş nefes (yaklaşık 6 soluk/dk), HRV [[biofeedback]]", "Orta: akut uyarılmışlık ve KB'de küçük etki", "Panik eğilimi, performans kaygısı"],
          ["BDT", "Güçlü: anksiyete bozuklukları ve depresyon", "Klinik düzeyde tablo"],
          ["Sosyal destek ve anlamlı etkinlik", "Orta-güçlü (gözlemsel)", "Yalnız, bakım veren, emekli"],
          ["Adaptojenler (ashwagandha vb.)", "Zayıf: küçük kısa süreli çalışmalar; hepatotoksisite ve tiroid etkisi bildirimleri", "Rutin önerilmez"]
        ] },
        { type: "steps", items: [
          { title: "Fizyolojik iç çekiş veya yavaş nefes", text: "Burundan iki kısa nefes, ağızdan uzun veriş; ya da 4–6 sn nefes alma, 6 sn verme, 5 dakika." },
          { title: "Günlük 10 dakika", text: "Sabit bir zamana bağlayın (sabah kahvesinden önce)." },
          { title: "Tetikleyici anlarda", text: "Toplantı, trafik, bakım krizinden önce 1 dakika." },
          { title: "İzlem", text: "Algılanan Stres Ölçeği (PSS-10), uyku, KB." }
        ] },
        { type: "callout", tone: "info", title: "Terim düzeltmesi", text: "“Adrenal yorgunluk” değil, HPA ekseni düzensizliği. Tükürük kortizol profilleri yorgunluğun tedavisini yönlendirmek için doğrulanmamıştır (Modül 1, Modül 9)." },
        { type: "priority", title: "Stres yakınmasında sıra", items: [
          { title: "Güvenlik ve klinik tanı", why: "İntihar düşüncesi, PHQ-9 ≥10, GAD-7 ≥10, TSSB bulguları, madde kullanımı: teknik değil tedavi ve yönlendirme gerekir." },
          { title: "Değiştirilebilir stresörü ayır", why: "Bakım yükü, iş düzeni, borç: sosyal hizmet, izin, kurumsal destek; nefes egzersizi yapısal sorunu çözmez." },
          { title: "Uyku ve hareket", why: "Stres toleransının fizyolojik zemini; en güçlü kanıtlı katman." },
          { title: "Beceri temelli teknik", why: "Nefes, farkındalık veya BDT becerileri; hastanın tercihine göre." },
          { title: "Sosyal bağ ve anlam", why: "Uzun vadeli dayanıklılığı belirler (Ders 4)." }
        ] }
      ],
      pearls: [
        "Bakım veren hastada stres yönetimi önce yük yönetimidir: nefes egzersizi gündüz bakımevinin yerini tutmaz.",
        "Ashwagandha: hepatotoksisite ve tiroid hormonu artışı bildirildi; levotiroksin kullanan veya karaciğer hastasında önermeyin.",
        "Sertralin kullanan hasta sarı kantaron başlarsa serotonin sendromu riski: ajitasyon, terleme, klonus.",
        "MBCT, üç veya daha fazla depresyon atağı geçirmişlerde nüksü azaltır; birinci atak için değil.",
        "GAD-7 ≥10 ise “stres” değil olası anksiyete bozukluğudur: BDT veya farmakoterapi konuşulur."
      ],
      quiz: [
        { q: "Demanslı annesine 3 yıldır bakan 54 yaşında kadın; GAD-7 13, ISI 19, uykusu bölünüyor, “nefes egzersizi işe yaramıyor” diyor. En yüksek getirili adım hangisi?", options: ["Daha uzun nefes egzersizi", "Bakım yükünü azaltacak sosyal kaynaklar (evde bakım desteği, gündüz bakım, aile planı) ve anksiyete için kanıtlı tedavi", "Ashwagandha", "Tükürük kortizol testi"], answer: 1, explain: "Yapısal stresör değişmeden teknikler sınırlı fayda sağlar. GAD-7 13 klinik düzeyde anksiyeteye işaret eder; BDT veya farmakoterapi değerlendirilir." },
        { type: "order", q: "“Çok stresliyim” diyen, PHQ-9 16 (9. madde 1), iş yükü ağır, uykusu kötü hastada yaklaşım sırasını kurun.", items: ["İntihar riskini ve klinik depresyonu değerlendir", "Değiştirilebilir stresörleri belirle (iş yükü, destek)", "Uyku ve hareket planı", "Nefes ve farkındalık becerileri", "Sosyal bağ ve anlamlı etkinlikler"], explain: "Güvenlik ve tanı önce gelir; ardından yapısal stresör, fizyolojik zemin, beceri ve uzun vadeli dayanıklılık." },
        { q: "Hangi stres yönetimi aracının kanıtı en zayıftır?", options: ["Aerobik egzersiz", "Anksiyete bozukluğunda BDT", "Adaptojen takviyeleri", "Tekrarlayan depresyonda MBCT"], answer: 2, explain: "Adaptojen çalışmaları küçük ve kısa sürelidir; güvenlik bildirimleri de vardır." },
        { q: "Levotiroksin kullanan hasta stres için ashwagandha başlamış; TSH baskılanmış. Olası açıklama?", options: ["Laboratuvar hatası", "Ashwagandha tiroid hormon düzeylerini artırabilir", "Stres TSH'yi her zaman baskılar", "Levotiroksin dozu az"], answer: 1, explain: "Ashwagandha ile T4 artışı ve tirotoksikoz vaka bildirimleri vardır; takviye sorgulanmadan doz değiştirilmez." }
      ]
    },
    {
      id: "m12-l4",
      title: "İlişkiler, Doğa ve Ev Ortamı",
      minutes: 20,
      scene: "tree", sceneState: "roots",
      sceneCaption: "Ne görüyorsunuz: Ağacın kökleri ve toprağı. Sosyal bağlar, doğa ve yaşanan ortam görünmez ama her şeyi besleyen topraktır.",
      blocks: [
        { type: "h", text: "Sosyal bağlantı: Taranması gereken risk faktörü" },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt (gözlemsel)", text: "148 çalışmalık meta-analizde ([[Holt-Lunstad]], 2010) güçlü sosyal ilişkileri olanlarda sağkalım olasılığı yaklaşık %50 daha yüksekti; etki büyüklüğü sigara ve obezite gibi bilinen risk faktörleriyle karşılaştırılabilir düzeydeydi. Nedensellik kesin değildir ama doz-yanıt ve tutarlılık güçlüdür." },
        { type: "list", items: [
          "**Tarama:** UCLA 3 soruluk yalnızlık ölçeği (eşlik eksikliği, dışlanmışlık, yalıtılmışlık); 6 ve üzeri puan yalnızlığı düşündürür.",
          "**Sosyal reçete ([[social prescribing]]):** Belediye yaşlı merkezleri, Halk Eğitim kursları, yürüyüş grupları, gönüllülük, cami/cemevi ve mahalle toplulukları.",
          "**Bakım verenler:** Zarit Bakım Yükü ölçeği; yük yüksekse sosyal hizmet, evde bakım desteği ve dönüşümlü bakım planı."
        ] },
        { type: "h", text: "Gıda güvencesizliği ve sosyoekonomik koşullar" },
        { type: "p", text: "Düşük gelir, kronik hastalığın güçlü bir öngördürücüsüdür ve yaşam tarzı önerilerinin uygulanabilirliğini belirler. Tek soruluk tarama: “Son 12 ayda paranız yetmediği için yiyeceklerinizin biteceğinden endişe ettiniz mi?” Pozitifse öneriler bütçeye göre yeniden yazılır: kuru baklagil, bulgur, yumurta, mevsim sebzesi, dondurulmuş sebze, yoğurt; pahalı “süper gıda” ve takviye önerilmez." },
        { type: "h", text: "Doğa ile temas" },
        { type: "callout", tone: "evidence", title: "Orta düzey kanıt", text: "İngiltere'de yaklaşık 20.000 kişilik bir çalışmada haftada en az 120 dakika doğada geçirenlerde iyi sağlık ve iyilik hali bildirimi daha sıktı (gözlemsel). Yeşil alan erişimi düşük gelirli gruplarda sağlık eşitsizliğini kısmen azaltabilir." },
        { type: "h", text: "Ev ortamı: Kanıta göre öncelik" },
        { type: "table", head: ["Maruziyet", "Kanıt", "Önlem"], rows: [
          ["Karbonmonoksit (soba, şofben, mangal)", "Güçlü; kışın ölümcül", "Detektör, baca bakımı; evde birden fazla kişide baş ağrısı = CO şüphesi"],
          ["Evde tütün dumanı", "Güçlü", "Evin tamamen dumansız olması"],
          ["Nem ve küf", "Orta-güçlü (astım, solunum)", "Havalandırma, nem kaynağının giderilmesi"],
          ["Katı yakıtla iç ortam kirliliği", "Güçlü", "Temiz ısınma, havalandırma"],
          ["Plastik ve endokrin bozucular", "Orta-zayıf (insan sonuçları sınırlı)", "Plastiği ısıtmamak; korku pazarlamasından kaçınmak"]
        ] },
        { type: "priority", title: "Ev ve sosyal çevre değerlendirmesinde sıra", items: [
          { title: "Akut tehlike: CO, şiddet, güvensiz barınma", why: "Hayatı tehdit eder; diğer önerilerin önündedir." },
          { title: "Temel ihtiyaçlar: gıda, ısınma, ilaca erişim", why: "Karşılanmadan yaşam tarzı planı tutmaz." },
          { title: "Yalnızlık ve sosyal izolasyon", why: "Sigara düzeyinde risk; sosyal reçete ile değiştirilebilir." },
          { title: "Kronik maruziyetler (duman, küf, iç ortam havası)", why: "Kanıtı güçlü olanlar önce; spekülatif olanlar en son." }
        ] }
      ],
      pearls: [
        "Kışın aynı evde birden fazla kişide baş ağrısı ve bulantı: “grip” değil, karbonmonoksit olabilir.",
        "Tek soruluk gıda güvencesizliği taraması pozitifse beslenme önerisini bütçeye göre yeniden yazın.",
        "Yalnızlık sigara düzeyinde bir mortalite risk faktörüdür; tarayın ve sosyal reçete yazın.",
        "Ev ortamı önerilerinde sıra: CO ve duman önce, plastik en son.",
        "Haftada 120 dakika doğa: ücretsiz, düşük riskli ve hastanın takvimine yazılabilir bir reçete."
      ],
      quiz: [
        { q: "Ocak ayında 70 yaşında kadın ve aynı evde yaşayan kızı sabahları baş ağrısı, bulantı ve baş dönmesi tarif ediyor; evde kömür sobası var. İlk yaklaşım?", options: ["Migren tedavisi", "Karbonmonoksit zehirlenmesi şüphesiyle acil değerlendirme (COHb) ve sobanın kullanılmaması", "Magnezyum takviyesi", "Uyku hijyeni"], answer: 1, explain: "Aynı ortamdaki birden fazla kişide benzer, sabah kötüleşen yakınmalar CO zehirlenmesini düşündürür; pulse oksimetre CO'yu ayırt edemez." },
        { type: "order", q: "Kronik hastalığı olan, tek başına yaşayan, ısınma güçlüğü çeken 77 yaşındaki hastada sosyal ve çevresel değerlendirme sırasını kurun.", items: ["Akut tehlike: CO, düşme, güvensiz barınma", "Temel ihtiyaçlar: gıda, ısınma, ilaca erişim", "Yalnızlık taraması ve sosyal reçete", "Kronik maruziyetler: nem, küf, duman"], explain: "Hayati tehlike ve temel ihtiyaçlar karşılanmadan diğer öneriler uygulanmaz." },
        { q: "Gıda güvencesizliği olan bir ailede en uygun beslenme önerisi hangisidir?", options: ["Kinoa ve chia tohumu", "Kuru baklagil, bulgur, yumurta, mevsim sebzesi, yoğurt", "Organik ürün paketi", "Protein tozu"], answer: 1, explain: "Ucuz, besin yoğunluğu yüksek ve kültürel olarak tanıdık gıdalar uyumu artırır." },
        { q: "Sosyal ilişkiler ve mortalite ilişkisini en iyi tanımlayan ifade?", options: ["İlişki yok", "Etkisi sigara ve obezite ile karşılaştırılabilir; gözlemsel ama tutarlı kanıt", "Sadece yaşlılarda geçerli", "RKÇ ile kanıtlanmış nedensellik"], answer: 1, explain: "Meta-analiz verisi gözlemseldir; nedensellik kesin değildir ama tutarlılık ve doz-yanıt güçlüdür." }
      ]
    },
    {
      id: "m12-l5",
      title: "Değişimin Bilimi I: Değişim Aşamaları ve Motivasyonel Görüşme",
      minutes: 25,
      scene: "neuron", sceneState: "normal",
      sceneCaption: "Ne görüyorsunuz: Sakin durumdaki sinir ağı. Davranış değişikliği yeni bağlantıların tekrarla güçlenmesidir; zaman ve güvenli bir ilişki ister.",
      blocks: [
        { type: "table", head: ["Aşama", "Hasta ne der?", "Klinisyen ne yapar?"], rows: [
          ["Düşünmeme", "“Sigara bana dokunmaz.”", "İzin isteyerek bilgi; ilişkiyi koru"],
          ["Düşünme", "“Bırakmalıyım ama…”", "Kararsızlığı keşfet; artı-eksi"],
          ["Hazırlık", "“Gelecek ay bırakacağım.”", "Tarih, plan, farmakoterapi"],
          ["Eylem", "“İki haftadır içmiyorum.”", "Engelleri çöz, ödüllendir"],
          ["Sürdürme", "“Altı aydır içmiyorum.”", "Nüks planı, kimlik değişimi"]
        ] },
        { type: "callout", tone: "evidence", title: "Orta düzey kanıt: Aşama modeli", text: "Aşama modeli görüşmeyi yapılandırmak için yararlıdır, ancak aşamaya göre uyarlanmış müdahalelerin standart müdahalelerden üstün olduğu tutarlı gösterilmemiştir. Aşamalar kesin sınırlı değildir; hasta gün içinde bile aşama değiştirebilir." },
        { type: "h", text: "Motivasyonel görüşme: OARS" },
        { type: "steps", items: [
          { title: "Açık uçlu soru ([[Open]])", text: "“Sigarayla ilgili sizi en çok ne düşündürüyor?”" },
          { title: "Olumlama ([[Affirm]])", text: "“Bu kadar yoğun işin içinde bunu düşünmeniz önemli.”" },
          { title: "Yansıtma ([[Reflect]])", text: "Karmaşık yansıtma: “Bırakmak istiyorsunuz ama sigara sizin için tek mola gibi.”" },
          { title: "Özetleme ([[Summarize]])", text: "Değişim konuşmasını toplayıp geri vermek; “Buradan sonrası için ne düşünüyorsunuz?”" }
        ] },
        { type: "p", text: "**Değişim konuşması** (DARN-CAT: istek, yetenek, neden, ihtiyaç → kararlılık, harekete geçme, adım atma) artırılır; **sürdürme konuşmasıyla** tartışılmaz. **Düzeltme refleksi** (“Bırakmalısınız, yoksa…”) direnç üretir. Hazır oluş cetveli: “0–10 arası ne kadar önemli? Neden 3 değil de 6?” Hasta kendi nedenlerini söyler." },
        { type: "callout", tone: "evidence", title: "Orta-güçlü kanıt: MG", text: "Meta-analizlerde MG; alkol, sigara ve fiziksel aktivitede küçük-orta, anlamlı etki gösterir. Kısa (5–15 dk) görüşmeler de etkilidir; etki uygulayıcının beceri düzeyine bağlıdır." },
        { type: "h", text: "Sigara bırakma: Davranış + farmakoterapi" },
        { type: "list", items: [
          "**Kısa müdahale (5A):** Sor, Öner, Değerlendir, Yardım et, İzle; her vizitte.",
          "**Farmakoterapi:** Kombine nikotin replasmanı (bant + sakız/pastil), bupropion; vareniklin ve sitizin bulunabilirliğe göre. Danışmanlıkla birleşince bırakma oranı tek başına irade ile denemeye göre yaklaşık 2–3 kat artar.",
          "**Kaynak:** ALO 171 Sigara Bırakma Danışma Hattı ve sigara bırakma poliklinikleri.",
          "**Not:** Sigarayı bırakınca CYP1A2 indüksiyonu kalkar; klozapin, olanzapin ve teofilin düzeyleri yükselebilir — doz izlemi gerekir."
        ] },
        { type: "priority", title: "Sigara içen hastada vizit sırası", items: [
          { title: "Alarm bulgularını sor", why: "Hemoptizi, kilo kaybı, ses kısıklığı, yeni öksürük: bırakma görüşmesinden önce ivedi değerlendirme (profil vakasına bakın)." },
          { title: "Kullanımı ve bağımlılığı ölç", why: "Paket-yıl, uyanınca ilk sigaraya süre (<30 dk yüksek bağımlılık)." },
          { title: "Hazır oluşu MG ile keşfet", why: "Hazır değilse ilişkiyi koru, kapıyı açık bırak." },
          { title: "Hazırsa tarih + farmakoterapi + izlem", why: "Kombinasyon bırakma başarısını katlar." },
          { title: "Tarama ve ilaç etkileşimi", why: "Uygunsa düşük doz BT ile akciğer kanseri taraması; bırakınca CYP1A2 substratlarının düzeyi." }
        ] }
      ],
      pearls: [
        "Uyanınca ilk 30 dakikada sigara: yüksek bağımlılık; tek başına irade yerine kombine NRT planlayın.",
        "Sigarayı bırakan klozapin hastasında düzey yükselir: bırakma tarihini psikiyatristine bildirin.",
        "“Neden 3 değil de 6?” sorusu hastaya kendi motivasyonunu söyletir; siz söylemeyin.",
        "Düzeltme refleksi direnç üretir; tartışma kazanılır, hasta kaybedilir.",
        "Nüks başarısızlık değil veridir: hangi tetikleyici, hangi saat, kimle? Sonraki plan buna göre yazılır."
      ],
      quiz: [
        { q: "Klozapin kullanan şizofreni hastası 2 haftadır sigarayı bırakmış; sedasyon ve hipersalivasyon artmış. Olası açıklama?", options: ["Nikotin yoksunluğu", "Sigara kaynaklı CYP1A2 indüksiyonunun kalkmasıyla klozapin düzeyinin yükselmesi", "Hastalık alevlenmesi", "Kafein eksikliği"], answer: 1, explain: "Sigara dumanındaki polisiklik hidrokarbonlar CYP1A2'yi indükler; bırakınca klozapin düzeyi belirgin yükselebilir. Psikiyatrist doz izlemi yapmalıdır." },
        { type: "order", q: "Motivasyonel görüşmede kısa bir döngüyü doğru sıraya koyun.", items: ["Açık uçlu soruyla kararsızlığı açmak", "Hastanın çabasını olumlamak", "Değişim konuşmasını yansıtmak", "Özetleyip bir sonraki adımı hastaya sormak"], explain: "OARS döngüsü hastanın kendi nedenlerini duymasını ve kararı kendisinin vermesini sağlar." },
        { q: "“Bırakmam gerektiğini biliyorum ama sigara benim tek molam” diyen hastaya en iyi MG yanıtı?", options: ["“Bırakmazsanız kanser olacaksınız.”", "“Bir yanınız bırakmak istiyor, diğer yanınız tek molanızı kaybetmekten korkuyor.”", "“Herkes bırakabiliyor.”", "“Bir dahaki sefere konuşuruz.”"], answer: 1, explain: "İki yönlü karmaşık yansıtma kararsızlığı yargılamadan görünür kılar ve değişim konuşmasını davet eder." },
        { q: "Sigara bırakmada en etkili yaklaşım hangisidir?", options: ["Yalnızca irade", "Danışmanlık + kombine NRT veya diğer farmakoterapi", "Elektronik sigaraya geçmek ve izlememek", "Yalnızca broşür"], answer: 1, explain: "Davranışsal destek ve farmakoterapinin birlikte kullanımı en yüksek bırakma oranını sağlar." }
      ]
    },
    {
      id: "m12-l6",
      title: "Değişimin Bilimi II: SMART Hedefler, Alışkanlıklar ve Sağlık Koçluğu Seansı",
      minutes: 25,
      scene: "circadian", sceneState: "day",
      sceneCaption: "Ne görüyorsunuz: Gündüz ritmi. Yeni alışkanlıklar günün sabit anlarına (kalkış, öğünler, akşam) bağlandığında en kolay yerleşir.",
      blocks: [
        { type: "table", head: ["SMART", "Zayıf hedef", "Güçlü hedef"], rows: [
          ["[[Specific]] (özgül)", "Daha çok yürüyeceğim.", "Öğle arasında iş yerinin etrafında yürüyeceğim."],
          ["[[Measurable]] (ölçülebilir)", "Biraz.", "15 dakika, telefonla kayıt."],
          ["[[Achievable]] (ulaşılabilir)", "Her gün 1 saat.", "Hafta içi 4 gün."],
          ["[[Relevant]] (ilgili)", "Doktor istedi.", "Torunumla parka gidebilmek için."],
          ["[[Time-bound]] (zamanlı)", "Bir ara.", "Önümüzdeki 2 hafta, sonra gözden geçirme."]
        ] },
        { type: "callout", tone: "tip", title: "Güven ölçeği", text: "“Bu hedefi gerçekleştireceğinize 0–10 ne kadar güveniyorsunuz?” 7'nin altındaysa hedef küçültülür. Başarılı küçük hedef, başarısız büyük hedeften daha değerlidir." },
        { type: "h", text: "Alışkanlık bilimi" },
        { type: "p", text: "Alışkanlık, bağlam ipucu ile davranışın tekrarlanarak otomatikleşmesidir. Bir çalışmada ([[Lally]], 2010) yeni bir davranışın otomatikleşmesi medyan yaklaşık 66 gün sürdü, aralık 18–254 gün; tek bir günü kaçırmak süreci bozmadı. **Uygulama niyeti** (“Eğer X olursa, Y yapacağım”) hedef gerçekleştirmede orta düzey etki gösterir." },
        { type: "steps", items: [
          { title: "Çapa seç", text: "Zaten her gün olan bir an: sabah çayı, öğle namazı, işten eve giriş." },
          { title: "Küçült", text: "İlk hafta 2 dakikalık versiyon: “Çayımı demlerken 10 [[squat]].”" },
          { title: "Ortamı tasarla", text: "Yürüyüş ayakkabısı kapının önünde; meyve tezgâhta; sigara/atıştırmalık görünmez." },
          { title: "Kaydet", text: "Takvime işaret; zincir görünür olsun." },
          { title: "Eğer-o zaman planı", text: "“Yağmur yağarsa merdivenleri 5 kez çıkacağım.”" }
        ] },
        { type: "h", text: "Plan başarısız olduğunda" },
        { type: "p", text: "Başarısız plan hastanın değil, planın sorunudur. Dört soru sorun: **Hedef fazla mı büyüktü? Çapa yanlış mıydı? Ortam engel miydi? Asıl motivasyon kimindi?** Örneğin vardiyalı çalışan için “her gün 22:00'de yat” planı vardiya düzeniyle çakışır; plan vardiya tipine göre yeniden yazılır." },
        { type: "priority", title: "Bir koçluk/izlem seansının yapısı", items: [
          { title: "Bağlan ve gündemi birlikte belirle", why: "Hastanın gündemi önce; uyum ve güven artar." },
          { title: "Önceki hedefi gözden geçir", why: "Yargısız; başarıları ve engelleri veri olarak topla." },
          { title: "Engeli çöz veya hedefi yeniden tasarla", why: "Başarısız plan küçültülür, çapası değiştirilir." },
          { title: "Yeni SMART hedef ve güven puanı", why: "Güven <7 ise küçült." },
          { title: "Eğer-o zaman planı ve izlem tarihi", why: "Engel öngörüsü ve hesap verebilirlik." }
        ] },
        { type: "callout", tone: "evidence", title: "Orta düzey kanıt: Sağlık koçluğu", text: "Sağlık koçluğu programları HbA1c, KB, kilo ve fiziksel aktivitede küçük-orta düzeyde iyileşmelerle ilişkilendirilmiştir; çalışmalar heterojendir ve etki süreklilik için izlem gerektirir. Koçun sınırları Modül 1'de." }
      ],
      pearls: [
        "Güven puanı 7'nin altındaysa hedefi küçültün; başarılı küçük hedef, başarısız büyük hedefi yener.",
        "Alışkanlık medyan 66 günde otomatikleşir ve bir gün kaçırmak süreci bozmaz; hastaya bunu söyleyin.",
        "Başarısız planda dört soru: hedef büyük mü, çapa yanlış mı, ortam engel mi, motivasyon kimin?",
        "Eğer-o zaman planı, engel çıkmadan önce yazılır; engel anında karar verilmez.",
        "Çapa olarak ibadet saatleri, çay ve öğünler Türkiye'de güçlü ve sabit ipuçlarıdır."
      ],
      quiz: [
        { q: "Hasta 4 haftadır “her gün 45 dk yürüyüş” hedefini 3 kez yapabilmiş ve kendini başarısız hissediyor. En iyi sonraki adım?", options: ["Hedefi aynen tekrar etmek", "Engelleri birlikte incelemek ve hedefi güven puanı ≥7 olacak şekilde küçültüp sabit bir çapaya bağlamak", "Daha sert uyarmak", "Yürüyüşü bırakmak"], answer: 1, explain: "Başarısız plan yeniden tasarlanır: küçültme, çapa ve ortam tasarımı öz-yeterliği yeniden inşa eder." },
        { type: "order", q: "Bir izlem seansının adımlarını sıraya koyun.", items: ["Bağlan ve gündemi birlikte belirle", "Önceki hedefi yargısız gözden geçir", "Engeli çöz veya hedefi yeniden tasarla", "Yeni SMART hedef ve güven puanı", "Eğer-o zaman planı ve izlem tarihi"], explain: "Gözden geçirme ve engel çözümü olmadan yeni hedef koymak aynı başarısızlığı tekrarlar." },
        { q: "Hangisi uygulama niyetine örnektir?", options: ["“Daha sağlıklı olacağım.”", "“Akşam yemeğinden kalkınca bulaşıktan önce 10 dakika yürüyeceğim.”", "“Kilo vermek istiyorum.”", "“Şeker yemeyeceğim.”"], answer: 1, explain: "Belirli bir ipucuna bağlı, somut bir davranış tanımlar." },
        { q: "Lally ve arkadaşlarının alışkanlık çalışmasından çıkan klinik mesaj nedir?", options: ["Alışkanlık 21 günde oluşur", "Süre kişiden kişiye çok değişir (medyan yaklaşık 66 gün) ve tek gün kaçırmak süreci bozmaz", "Alışkanlık hiç oluşmaz", "Sadece sabah alışkanlıkları kalıcıdır"], answer: 1, explain: "“21 gün” efsanesi beklentiyi bozar; gerçekçi süre bilgisi erken bırakmayı önler." }
      ]
    }
  ],
  profiles: [
    {
      id: "m12-p1",
      title: "Üçlü vardiya ve melatonin: ilk plan neden çöktü?",
      who: "41 yaşında erkek, otomotiv fabrikasında haftalık dönen üçlü vardiya işçisi",
      tags: ["erkek", "40'lar", "vardiyalı çalışan", "uykusuzluk", "plan değişikliği"],
      system: "İletişim",
      level: 2,
      complaint: "Gece vardiyası haftalarında uyuyamama, reflü ve 2 yılda 10 kg artış.",
      history: "Vardiya her hafta dönüyor (08–16, 16–24, 24–08). İlk görüşmede “her gece 23:00'te yat, yatarken 5 mg melatonin al” önerilmiş; gece vardiyası haftalarında uygulanamamış, melatonini gündüz yatarken almış ve vardiyada uyuklamış (plan çöktü). Gece vardiyasında makineden atıştırma ve enerji içeceği, eve dönerken güneş ışığı. Fabrikaya kendi aracıyla gidiyor.",
      findings: ["BKİ 31, bel 104 cm, KB 136/86 mmHg", "ISI 18, Epworth 9, STOP-BANG 2", "Lab: HbA1c %5,8, TG 198 mg/dL, ALT 46 U/L", "Uyku günlüğü: gece haftasında toplam uyku 4,5–5 saat"],
      redFlags: ["Önce dışla: gece vardiyası sonrası uykulu araç kullanma (kaza riski)"],
      atm: { a: ["Babada T2DM"], t: ["Haftalık dönen vardiyaya geçiş"], m: ["Sirkadiyen uyumsuzluk", "Gece atıştırma ve enerji içeceği", "Eve dönüşte sabah ışığı", "Vardiyaya uymayan genel öneri"] },
      priorities: [
        { title: "Sürüş güvenliği", why: "Gece vardiyası çıkışında uyuklama varsa kısa şekerleme veya servis kullanımı; kaza en büyük akut risktir." },
        { title: "Planı vardiya tipine göre yeniden yaz: çapa uyku", why: "Tüm vardiyalarda ortak 4 saatlik “çapa uyku” penceresi sirkadiyen dağınıklığı azaltır." },
        { title: "Işık yönetimi", why: "Gece vardiyasının ilk yarısında parlak ışık, eve dönüşte güneş gözlüğü, karartılmış yatak odası." },
        { title: "Gece öğün kuralı", why: "Vardiyanın ilk yarısında ana öğün, 02:00–06:00 arası büyük yemekten kaçınma; enerji içeceği yerine su ve protein." },
        { title: "Melatonin yalnızca gündüz uykusundan önce düşük doz ve hekim kararıyla", why: "Yanlış zamanlama uyanıklık döneminde uykululuk yapar; doz değil zaman önemlidir." }
      ],
      pearl: "Vardiyalı çalışana gündüzcü uyku kuralı vermeyin: çapa uyku, ışık ve öğün zamanlaması vardiyaya göre yazılır.",
      pitfall: "Plan uygulanamayınca hastayı uyumsuz saymak; plan hastanın çalışma düzenine hiç uymuyordu."
    },
    {
      id: "m12-p2",
      title: "Annesine bakan kadın: sertralin, sarı kantaron ve tükenmişlik",
      who: "52 yaşında kadın, Alzheimer hastası annesine evde bakıyor; sertralin ve amlodipin kullanıyor",
      tags: ["kadın", "50'ler", "bakım veren", "SSRI", "etkileşim"],
      system: "İletişim",
      level: 2,
      complaint: "Tükenmişlik, uykusuzluk, çarpıntı ve son günlerde terleme ve titreme.",
      history: "4 yıldır annesine tek başına bakıyor; kardeşleri başka şehirde. Annesi gece 3–4 kez kalkıyor. 2 yıldır sertralin 100 mg kullanıyor. Bir komşusunun önerisiyle 10 gün önce sarı kantaron kapsülü başlamış. Kendi kontrollerine gidemiyor; KB ölçümleri yüksek seyrediyor. Dışarı çıkma sıklığı haftada bir.",
      findings: ["KB 158/96 mmHg, nabız 108/dk, terleme, el titremesi, alt ekstremitede hafif klonus", "Zarit Bakım Yükü: 52 (ağır)", "PHQ-9: 15 (9. madde 0), ISI: 21", "Ateş 37,6 °C"],
      redFlags: ["Önce dışla: serotonin sendromu (SSRI + sarı kantaron) — klonus, ateş, taşikardi; ağırlaşırsa acil"],
      atm: { a: ["Önceki depresyon atağı"], t: ["Annenin hastalığının ilerlemesi"], m: ["Bölünmüş uyku", "Sosyal izolasyon", "Destek eksikliği", "Koordinasyonsuz takviye kullanımı"] },
      priorities: [
        { title: "Sarı kantaronu hemen kes ve serotonin toksisitesini değerlendir", why: "Klonus + ateş + taşikardi; tedavi edilmezse ilerleyebilir." },
        { title: "Bakım yükünü azaltacak somut destek", why: "Evde bakım hizmeti, gündüz bakım merkezi, kardeşlerle dönüşümlü plan; stresörün kendisi değişmeden teknikler yetmez." },
        { title: "Depresyon tedavisini psikiyatriyle gözden geçir", why: "PHQ-9 15; mevcut tedavi yetersiz, eklemeyi hekim yapmalı." },
        { title: "Uyku: annenin gece uyanmaları için plan", why: "Bakım verenin uykusu korunmadan ISI düzelmez; annenin uyku düzeni de ele alınır." },
        { title: "KB izlemi ve kendi sağlık randevuları", why: "Bakım verenler kendi kronik hastalıklarını erteler." }
      ],
      pearl: "SSRI kullanan hastada yeni titreme, terleme ve klonus: önce “yeni ne başladınız?” — sarı kantaron, tramadol, triptan.",
      pitfall: "Bakım verene yalnızca nefes ve farkındalık önermek; yükü değiştirecek sosyal kaynakları planlamamak."
    },
    {
      id: "m12-p3",
      title: "Bırakma motivasyonu için geldi, hemoptizisi var",
      who: "58 yaşında erkek, 40 paket-yıl sigara içicisi, nalbur",
      tags: ["erkek", "50'ler", "sigara", "kırmızı bayrak", "yönlendirme"],
      system: "Savunma ve onarım",
      level: 2,
      complaint: "“Kızım ısrar ediyor, sigarayı bırakmak için motivasyon istiyorum.”",
      history: "Günde 1,5 paket, uyanınca 5 dakika içinde ilk sigara. Daha önce 3 kez bırakmayı denemiş, en uzun 2 hafta. Görüşmenin ortasında, sorulduğunda, son 1 ayda iki kez balgamında kan gördüğünü, sesinin 6 haftadır kısık olduğunu ve pantolonlarının bollaştığını söylüyor. “Sigaradandır” diye önemsememiş. Hiç akciğer taraması yapılmamış.",
      findings: ["Muayene: sağ supraklaviküler bölgede 1,5 cm sert lenf nodu", "Son 3 ayda 6 kg kilo kaybı", "SpO2 %95", "Fagerström: 8 (yüksek bağımlılık)"],
      redFlags: ["Önce dışla: akciğer kanseri — hemoptizi, 3 haftadan uzun ses kısıklığı, kilo kaybı ve supraklaviküler lenf nodu; ivedi göğüs hastalıkları ve BT"],
      atm: { a: ["Uzun süreli sigara"], t: ["Bilinmiyor"], m: ["Semptomları sigaraya bağlayıp başvurmama"] },
      priorities: [
        { title: "Motivasyon görüşmesini değil ivedi yönlendirmeyi önceliklendir", why: "Alarm bulguları akciğer kanseri olasılığını yüksek kılar; tanı gecikmesi evreyi değiştirir." },
        { title: "Akciğer grafisi/BT ve göğüs hastalıkları randevusunu aynı gün planla", why: "Hızlı yol kullanılır; yönlendirmenin kapanışı takip edilir." },
        { title: "Sigara bırakmayı tanı sürecine paralel destekle", why: "Kanser tanısı konsa bile bırakmak tedavi yanıtını ve sağkalımı iyileştirir; kombine NRT başlanabilir." },
        { title: "Kızıyla birlikte bilgilendirme", why: "Sosyal destek hem tanı sürecine uyumu hem bırakmayı artırır." }
      ],
      pearl: "Sigara içen hastada “sigaradandır” denen her yeni semptom kırmızı bayrak olabilir: hemoptizi ve >3 hafta ses kısıklığı ivedidir.",
      pitfall: "Hastanın getirdiği gündeme (motivasyon) takılıp alarm bulgularını sormamak."
    },
    {
      id: "m12-p4",
      title: "Uzaktan çalışan ürün yöneticisi: 11 saat oturma ve auralı migren",
      who: "35 yaşında kadın, evden çalışan yazılım ürün yöneticisi, kombine oral kontraseptif kullanıyor",
      tags: ["kadın", "30'lar", "masa başı", "OKS", "prediyabet"],
      system: "Taşıma",
      level: 1,
      complaint: "Bel ağrısı, öğleden sonra enerji düşüşü ve yılda 4 kg kilo artışı.",
      history: "Pandemiden beri evden çalışıyor; günde yaklaşık 11 saat oturuyor, günlük adım ortalaması 2.300. Akşamları dizi ve atıştırma. 6 yıldır kombine OKS kullanıyor. Ayda 2–3 kez baş ağrısı öncesinde 20 dakika süren zigzag görme bozukluğu tarif ediyor; bunu hiçbir hekime söylememiş. Sigara içmiyor. Spor salonu üyeliği var ama hiç gitmemiş.",
      findings: ["BKİ 28,5, bel 88 cm, KB 128/82 mmHg", "Lab: HbA1c %5,8, açlık glukoz 104 mg/dL, TG 160 mg/dL", "Nörolojik muayene normal", "Günlük oturma süresi (akıllı saat): 10,8 saat"],
      redFlags: ["Önce dışla: auralı migrende kombine östrojenli kontraseptif iskemik inme riskini artırır; kontrasepsiyon yöntemi ivedi gözden geçirilir"],
      atm: { a: ["Annede T2DM"], t: ["Evden çalışmaya geçiş"], m: ["Uzun kesintisiz oturma", "Akşam atıştırma", "Planlanmış ama uygulanmayan egzersiz"] },
      priorities: [
        { title: "Auralı migren ve kombine OKS konusunu kadın doğum/nöroloji ile ivedi konuş", why: "Kombine hormonal kontrasepsiyon auralı migrende kontrendikedir; progestin-tek veya hormonsuz yöntemler alternatiftir." },
        { title: "Oturmayı bölme: her 30–45 dakikada 2–3 dakika hareket", why: "Oturmayı bölmek postprandiyal glukozu düşürür; en düşük engelli adım." },
        { title: "Toplantıları ayakta veya yürüyerek yapma ve günlük adımı +2.000", why: "Mevcut iş akışına çapalanır; salon üyeliğinden daha uygulanabilir." },
        { title: "Evde haftada 2 gün 20 dakika kuvvet", why: "Bel ağrısı ve insülin duyarlılığı için; spor salonuna gitme engelini ortadan kaldırır." },
        { title: "Akşam ekran-atıştırma bağlantısını ortam tasarımıyla kır", why: "Atıştırmalığı görünmez kılmak iradeden daha etkilidir." }
      ],
      pearl: "OKS kullanan kadına migreni sorarken auralı olup olmadığını mutlaka sorun; aura varsa kombine östrojen yok.",
      pitfall: "Masa başı çalışana spor salonu önermek; asıl kaldıraç gün içinde oturmayı bölmektir."
    },
    {
      id: "m12-p5",
      title: "Triatletin “karaciğer enzimleri”: hepatit değil, aşırı antrenman",
      who: "24 yaşında erkek, amatör triatlet, tıp fakültesi öğrencisi",
      tags: ["erkek", "20'ler", "sporcu", "yanıltıcı test", "RED-S"],
      system: "Enerji",
      level: 2,
      complaint: "Performans düşüşü, sürekli yorgunluk, istirahat nabzında artış ve libido kaybı.",
      history: "Yarış sezonu öncesi haftalık antrenman süresini 10 saatten 18 saate çıkarmış; aynı dönemde “definasyon” için kalori kısıtlamış. Uykusu bölünüyor. Bir kontrolde AST ve ALT yüksek bulunup “karaciğer hastalığı” şüphesiyle hepatit serolojisi ve ultrason planlanmış; kan alımından bir gün önce 3 saatlik tempolu bisiklet ve kuvvet antrenmanı yapmış. Son 2 ayda 2 soğuk algınlığı.",
      findings: ["İstirahat nabzı 64/dk (önceden 48)", "Lab: AST 96 U/L, ALT 58 U/L, CK 2.450 U/L, GGT normal", "Ferritin 22 ng/mL, total testosteron 290 ng/dL (sabah)", "Enerji alımı yaklaşık 2.100 kcal/gün, tahmini harcama yaklaşık 3.600 kcal/gün"],
      redFlags: ["Önce dışla: rabdomiyoliz (koyu idrar, kreatinin artışı), efor sırasında göğüs ağrısı veya senkop (yapısal kalp hastalığı)"],
      atm: { a: ["Mükemmeliyetçi kişilik"], t: ["Ani antrenman artışı ve kalori kısıtlaması"], m: ["Düşük enerji erişilebilirliği", "Yetersiz toparlanma ve uyku", "Demir eksikliği"] },
      priorities: [
        { title: "Laboratuvarı doğru yorumla: CK ile birlikte AST/ALT yüksekliği kas kaynaklı olabilir", why: "Egzersiz sonrası kas enzimleri ve AST belirgin, ALT daha az yükselir; GGT normal." },
        { title: "Antrenman yükünü 2–4 hafta belirgin azalt ve 48–72 saat dinlenme sonrası testleri tekrarla", why: "Gereksiz hepatit ve görüntüleme kaskadını önler; aşırı antrenman tanısı dışlamayla konur." },
        { title: "Enerji erişilebilirliğini düzelt (spor diyetisyeni)", why: "Erkeklerde de RED-S düşük testosteron, sık enfeksiyon ve performans kaybı yapar." },
        { title: "Demir eksikliğini replase et", why: "Ferritin <30 dayanıklılık sporcusunda performansı ve yorgunluğu doğrudan etkiler." },
        { title: "Uyku ve toparlanma planı", why: "Toparlanma antrenmanın parçasıdır; istirahat nabzı ve HRV ile izlenir." }
      ],
      pearl: "Ağır egzersizden sonraki gün AST/ALT yüksekse önce CK'ya bakın; karaciğer değil kas olabilir.",
      pitfall: "Egzersiz öyküsü almadan transaminaz yüksekliği için hepatit-biyopsi kaskadına girmek."
    },
    {
      id: "m12-p6",
      title: "Asgari ücretle beş kişilik aile: bütçeye göre yazılan plan",
      who: "39 yaşında kadın, ev hanımı, 3 çocuk annesi; PKOS için metformin kullanıyor",
      tags: ["kadın", "30'lar", "düşük gelir", "metformin", "aile"],
      system: "İletişim",
      level: 2,
      complaint: "Kilo artışı, yorgunluk; 9 yaşındaki oğlunun da kilolu olmasından endişeli.",
      history: "Eşi asgari ücretle çalışıyor; kira gelirin yarısını alıyor. Beslenme ekmek, makarna, patates ve şekerli çay ağırlıklı; et ayda bir-iki kez. Çocuklar okul kantininden paketli ürün alıyor. Önceki bir diyet listesinde somon, avokado, kinoa ve yulaf sütü yazılıymış; “bunları alamam” diyerek bırakmış. Metformini mide yan etkisi nedeniyle düzensiz alıyor. Mahallede park var ama güvenli bulmuyor.",
      findings: ["BKİ 34, bel 102 cm, akantozis nigrikans", "Lab: HbA1c %6,0, TG 240 mg/dL, HDL 38 mg/dL, B12 245 pg/mL", "Gıda güvencesizliği tarama sorusu: pozitif", "Oğlu: BKİ yaşa göre 95. persentil üzerinde"],
      redFlags: [],
      atm: { a: ["PKOS", "Annede T2DM"], t: ["Üç gebelik ve doğum sonrası kilo birikimi"], m: ["Gıda güvencesizliği ve ucuz rafine karbonhidrat", "Şekerli çay", "Güvensiz çevre ve hareketsizlik", "Metformin yan etkisi ve düzensiz kullanım"] },
      priorities: [
        { title: "Sosyal destekleri araştır", why: "Belediye ve SYDV yardımları, okul sütü/yemek programları; temel ihtiyaç karşılanmadan plan tutmaz." },
        { title: "Bütçeye uygun, ailece uygulanan beslenme değişikliği", why: "Kuru baklagil, bulgur, yumurta, mevsim sebzesi, yoğurt; şekerli çayı kademeli azaltmak en ucuz ve en büyük kazanç." },
        { title: "Metformin toleransını düzelt", why: "Yemekle alma, kademeli titrasyon, gerekirse uzatılmış salımlı form; uzun süreli kullanımda B12 izlemi." },
        { title: "Aile temelli hareket", why: "Okul sonrası çocuklarla birlikte yürüyüş veya evde dans; çocuk obezitesinde aile temelli müdahale en etkilisidir." },
        { title: "Oğlu için ayrı pediatrik değerlendirme", why: "Akantozis, KB ve lipitler açısından; çocuğu suçlamadan aileyi hedefleyen dil." }
      ],
      pearl: "Gıda güvencesizliği olan hastaya pahalı gıda listesi vermek, uyumsuzluğu sizin yazdığınız anlamına gelir.",
      pitfall: "Bırakılan diyeti “motivasyon eksikliği” sanmak; asıl engel bütçe ve erişimdi."
    },
    {
      id: "m12-p7",
      title: "Yeni emekli, yalnız ve statini kendi bırakmış",
      who: "72 yaşında erkek, 6 ay önce emekli olmuş eski memur; metformin, atorvastatin, ramipril, aspirin ve tamsulosin",
      tags: ["erkek", "70'ler", "emekli", "polifarmasi", "uyum sorunu"],
      system: "Yapısal bütünlük",
      level: 3,
      complaint: "İsteksizlik, enerji kaybı ve “bacaklarım güçsüzleşti”; statini “kaslarımı eritiyor” diye 3 ay önce kesmiş.",
      history: "Emeklilikten sonra gün boyu evde, televizyon karşısında. Eşi 2 yıl önce vefat etmiş. Akşamları 2–3 kadeh rakı içmeye başlamış. Bir sosyal medya videosu sonrası atorvastatini bırakmış; hekimine söylememiş. 5 yıl önce MI geçirmiş ve stent takılmış. Kahvaltı atlıyor, protein alımı düşük. Tamsulosin sonrası ayağa kalkınca baş dönmesi tarif ediyor.",
      findings: ["Sandalyeden 5 kez kalkma: 17 saniye (yavaş), kavrama gücü 24 kg (düşük)", "Lab: LDL 148 mg/dL (statinle 62'ydi), HbA1c %7,4, CK normal, B12 220 pg/mL, 25(OH)D 12 ng/mL", "PHQ-9: 14, AUDIT-C: 6, UCLA yalnızlık: 8", "Ortostatik KB düşüşü 22/8 mmHg"],
      redFlags: ["Önce dışla: intihar riski (yaşlı, yalnız, dul erkek, alkol: yüksek risk grubu); sekonder korunmada statin kesilmesiyle artan KV olay riski"],
      atm: { a: ["Koroner arter hastalığı", "T2DM"], t: ["Eşin kaybı ve emeklilik"], m: ["Depresyon ve yalnızlık", "Alkol", "Hareketsizlik ve düşük protein (sarkopeni)", "Statinin kesilmesi", "Ortostaz"] },
      priorities: [
        { title: "İntihar riskini doğrudan değerlendir", why: "Yaşlı, dul, yalnız ve alkol kullanan erkek en yüksek risk gruplarındandır." },
        { title: "Statin kararını yargısız konuş ve hekimiyle yeniden planla", why: "Sekonder korunmada fayda büyük; CK normal; alternatif statin, düşük doz veya ezetimib seçenekleri var." },
        { title: "Depresyon ve alkol için tedavi planı", why: "PHQ-9 14 ve alkol birbirini besler; ikisi birlikte ele alınır." },
        { title: "Sosyal reçete + kuvvet egzersizi birleşimi", why: "Belediye spor merkezi veya emekliler derneği: yalnızlık ve sarkopeniyi aynı anda hedefler." },
        { title: "Protein, D vitamini, B12 ve ortostaz yönetimi", why: "Kas kütlesi ve düşme riski için; tamsulosin zamanlaması ve yavaş kalkma." }
      ],
      pearl: "Statin “kas ağrısı” yapanların çoğunda kör çalışmalarda plaseboyla aynı semptom görülür (nosebo); yargısız konuşun, alternatif sunun.",
      pitfall: "Kendi başına bırakılan ilacı azarlayarak sormak; hasta bir sonraki bırakışı da gizler."
    },
    {
      id: "m12-p8",
      title: "Ramazan'da oruç tutmak isteyen, sülfonilüre kullanan diyabetli",
      who: "46 yaşında kadın, terzi atölyesinde çalışıyor; T2DM, gliklazid ve metformin kullanıyor",
      tags: ["kadın", "40'lar", "Ramazan orucu", "sülfonilüre", "hipoglisemi"],
      system: "İletişim",
      level: 2,
      complaint: "Bu Ramazan'da tüm günleri oruç tutmak istiyor; geçen yıl iki kez iftardan önce bayılacak gibi olmuş.",
      history: "8 yıldır T2DM; gliklazid 120 mg sabah ve metformin 2×1000 mg. Geçen Ramazan ilaçlarını değiştirmeden sabah dozunu sahura almış; ikindi saatlerinde iki kez titreme, terleme ve bulanık görme yaşamış, orucu bozmamak için şeker almamış. İftarda büyük ve tatlı ağırlıklı öğün, sahuru bazen atlıyor. Ramazan yaz aylarına denk geliyor, oruç süresi yaklaşık 16 saat.",
      findings: ["Lab: HbA1c %7,6, eGFR 82", "Önceki Ramazan'da semptomatik hipoglisemi öyküsü", "KB 132/84 mmHg, BKİ 30", "IDF-DAR risk skoru: orta-yüksek"],
      redFlags: ["Önce dışla: glukoz <70 mg/dL veya hipoglisemi belirtisinde oruç bozulmalıdır; >300 mg/dL veya akut hastalıkta da"],
      atm: { a: ["T2DM"], t: ["Uzun süreli oruç"], m: ["Uzun etkili sülfonilürenin oruçta hipoglisemi riski", "Sahurun atlanması", "İftarda yüksek glisemik yük", "Orucu bozmama kaygısıyla hipoglisemiyi tedavi etmeme"] },
      priorities: [
        { title: "Ramazan öncesi 6–8 hafta içinde risk değerlendirmesi ve ortak karar", why: "IDF-DAR rehberi risk sınıfına göre oruç güvenliğini ve ilaç planını belirler; hastanın dini değeri saygıyla merkeze alınır." },
        { title: "Gliklazid dozu ve zamanlamasını hekimle yeniden planla", why: "Sülfonilüre dozu genellikle azaltılıp iftara alınır veya daha düşük hipoglisemi riskli ajan tartışılır; metformin dozları iftar-sahura bölünür." },
        { title: "Glukoz ölçüm planı ve oruç bozma kuralları", why: "Parmak ucu ölçümü orucu bozmaz (Diyanet görüşü ve uluslararası rehberler); <70 mg/dL'de oruç bozulur." },
        { title: "Sahuru geç saatte, iftarı dengeli yapma", why: "Sahurda protein ve lifli karbonhidrat, iftarda önce su ve hurma sonra dengeli tabak; tatlıyı sınırlamak." },
        { title: "Ramazan sonrası değerlendirme", why: "HbA1c ve hipoglisemi kayıtları; Ramazan alışkanlık değişikliği için güçlü bir pencere olabilir." }
      ],
      pearl: "Parmak ucu glukoz ölçümü orucu bozmaz; hasta bunu bilmezse hipoglisemiyi ölçmeden ve tedavi etmeden bekler.",
      pitfall: "Oruç tutma isteğini tek cümleyle yasaklamak veya ilaç planını değiştirmeden onaylamak; ikisi de hastayı yalnız bırakır."
    }
  ],
  caseStudy: {
    title: "Hülya Hanım'ın 12 Haftası",
    patient: "58 yaşında kadın, yakın zamanda emekli olmuş hemşire (kurgusal vaka)",
    story: "Hülya Hanım otuz yıl vardiyalı çalıştıktan sonra bir yıl önce emekli olmuş bir hemşire. Hekimi hafif hipertansiyon (ev ortalaması 138/88) ve prediyabet (HbA1c %6,1) için ilaç başlamadan 3 ay yaşam tarzı değişikliği planlamış ve sağlık koçuna yönlendirmiş.\n\nGece 1-2'de yatıp sabah 9-10'da kalkıyor, öğleden sonra çok kahve içiyor. Emeklilikle arkadaşlarıyla görüşmesi azalmış, eşi çalışıyor, çocukları başka şehirde. Günlük ortalama 2.500 adım. “Ben bunları zaten biliyorum, hemşireyim; ama yapamıyorum” diyor.\n\nHedefi: “Kızım bu yıl anne olacak. Torunumu kucağıma alıp onunla yürüyebilecek kadar sağlıklı olmak istiyorum.” Hazır oluşu 6/10. Yürüyüş için “dizlerim biraz ağrıyor” endişesi var.",
    questions: [
      { q: "Hangi değişim aşamasında ve yaklaşım ne olmalı?", answer: "Düşünme ile hazırlık arasında: güçlü kişisel neden (torun), 6/10 hazır oluş, düşük öz-yeterlik (“yapamıyorum”). Bilgi yüklemek yerine kararsızlık keşfedilir, değişim konuşması güçlendirilir ve çok küçük, kesin başarılabilir ilk adımlarla öz-yeterlik inşa edilir. “Neden 6, neden 3 değil?” sorusu kendi motivasyonunu söyletir." },
      { q: "“Biliyorum ama yapamıyorum” cümlesine OARS ile yanıt verin.", answer: "Olumlama: “Otuz yıl başkalarının sağlığına emek verdiniz.” Karmaşık yansıtma: “Ne yapılacağını çok iyi biliyorsunuz, ama yıllarca vardiya ve başkalarının ihtiyaçları öncelikli olunca kendinize sıra gelmemiş.” Açık soru: “Geçmişte zor bir şeyi başardığınızda size ne yardımcı olmuştu?” Özet: torun hedefi, bilgisi ve geçmiş başarıları birleştirilip “Nereden başlamak size mantıklı geliyor?”" },
      { q: "Uyku için hangi SMART hedefler önerilir?", answer: "Önce sirkadiyen çapa: “İki hafta boyunca hafta sonu dahil 8:30'da kalkacağım ve ilk saat içinde 15 dakika dışarıda gün ışığı alacağım.” Sonra kafein: “14:00'ten sonra kahve yerine bitki çayı.” Kalkış saati haftada 30 dakika öne çekilir. Güven <7 ise hedef küçültülür. Horlama veya nefes durması varsa uyku değerlendirmesi." },
      { q: "Hareket, sosyal bağ ve diz ağrısını nasıl birleştirirsiniz?", answer: "“Salı ve perşembe sabahı eski bir meslektaşımla 20 dakika yürüyeceğim” gibi hedefler hareketi ve sosyal bağı birleştirir; belediye yürüyüş veya su jimnastiği grubu da seçenektir. Başlangıç 2.500 adım olduğundan ilk hedef +1.000 adım. Diz ağrısı için koç tanı koymaz; hekim veya fizyoterapist değerlendirmesi sonrası eklem dostu yürüyüş, bisiklet veya suda egzersiz; diz osteoartritinde egzersiz zaten birinci basamak tedavidir." },
      { q: "12 hafta nasıl izlenir?", answer: "Davranış: haftalık adım ortalaması, kalkış saatine uyulan gün, kafein saati, sosyal etkinlik sayısı. Öznel: sabah dinçlik ve ruh hali puanı. Nesnel: ev KB kayıtları, bel çevresi. İki haftada bir gözden geçirme; nüks veri olarak ele alınır. Üçüncü ay sonunda KB kayıtları ve davranış özetiyle hekim kontrolü; ilaç kararı hekimdedir." }
    ]
  },
  glossary: [
    { term: "BDT-U (CBT-I)", def: "Uyku kısıtlama, uyaran kontrolü, bilişsel yeniden yapılandırma ve uyku eğitimini içeren, kronik uykusuzluğun birinci basamak tedavisi." },
    { term: "Uyku verimliliği", def: "Toplam uyku süresinin yatakta geçirilen süreye oranı; BDT-U'da %85–90 hedeflenir." },
    { term: "Çapa uyku (anchor sleep)", def: "Vardiyalı çalışanlarda tüm vardiya düzenlerinde ortak tutulan, sirkadiyen dağınıklığı azaltan uyku penceresi." },
    { term: "FITT", def: "Egzersiz reçetesinin sıklık, şiddet, süre ve tür bileşenleri." },
    { term: "Borg algılanan zorluk ölçeği", def: "Egzersiz şiddetini öznel olarak derecelendiren ölçek; beta bloker kullananlarda nabız yerine tercih edilir." },
    { term: "RED-S", def: "Sporda göreli enerji yetersizliği; düşük enerji erişilebilirliğinin hormonal, kemik, bağışıklık ve performans sonuçları, iki cinsiyette de görülür." },
    { term: "Allostatik yük", def: "Kronik stres yanıtlarının birikmesiyle oluşan fizyolojik aşınma (Modül 9)." },
    { term: "Sosyal reçete (social prescribing)", def: "Hastanın toplum temelli etkinlik ve kaynaklara klinik olarak yönlendirilmesi." },
    { term: "Değişim aşamaları modeli", def: "Düşünmeme, düşünme, hazırlık, eylem ve sürdürme aşamalarıyla davranış değişikliğini tanımlayan model." },
    { term: "Motivasyonel görüşme", def: "Kararsızlığı keşfederek kişinin kendi değişim nedenlerini güçlendiren iş birliğine dayalı görüşme yöntemi." },
    { term: "OARS", def: "Açık uçlu soru, olumlama, yansıtma ve özetleme: motivasyonel görüşmenin temel becerileri." },
    { term: "Değişim konuşması (DARN-CAT)", def: "İstek, yetenek, neden, ihtiyaç, kararlılık, harekete geçme ve adım atma ifadeleri." },
    { term: "Uygulama niyeti", def: "“Eğer X olursa Y yapacağım” biçiminde, davranışı belirli bir ipucuna bağlayan plan." },
    { term: "IDF-DAR", def: "Uluslararası Diyabet Federasyonu ve Diyabet ve Ramazan İttifakı'nın oruç riski sınıflaması ve yönetim rehberi." }
  ]
});
