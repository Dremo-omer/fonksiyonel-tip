window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m02",
  no: 2,
  title: "Fonksiyonel Tıp Matrisi ve Hasta Değerlendirmesi",
  subtitle: "ATM modeli, yaşam çizgisi, Matris'in yedi düğümü ve GOTOIT",
  scene: "matrix",
  objectives: [
    "ATM modeliyle öncül, tetikleyici ve sürdürücüleri ayırıp müdahale önceliğini sürdürücülere göre belirleyebileceksiniz.",
    "İlaç başlangıç tarihleri ve yaşam olaylarını içeren, semptom başlangıcıyla hizalanmış bir yaşam çizgisi kurabileceksiniz.",
    "Matris'in yedi düğümünü, her düğümde atlanmaması gereken tanınmış hastalık ve ilaç etkileriyle birlikte kullanabileceksiniz.",
    "Polifarmaside ilaç uzlaştırması, etkileşim taraması ve deprescribing önceliklendirmesi yapabileceksiniz.",
    "GOTOIT sürecini ve doğrulanmış ölçekleri (PHQ-9, GAD-7, ISI, Epworth, STOP-BANG) izlem için seçebileceksiniz.",
    "Kırmızı bayrakları aciliyet düzeyine göre sınıflayıp doğru kanala ve doğru hızda yönlendirebileceksiniz."
  ],
  lessons: [
    {
      id: "m02-l1",
      title: "ATM Modeli: Öncüller, Tetikleyiciler ve Sürdürücüler",
      minutes: 20,
      scene: "matrix", sceneState: "overview",
      sceneCaption: "Ne görüyorsunuz: Merkezde kişi, çevresinde yedi düğüm. Sol tarafta öykünün öncül, tetikleyici ve sürdürücüleri yer alır; bu derste o sol tarafa odaklanıyoruz.",
      blocks: [
        { type: "table", head: ["Bileşen", "Tanım", "Klinik örnek", "Değiştirilebilir mi?"], rows: [
          ["Öncül ([[antecedent]])", "Yatkınlık yaratan geçmiş/doğuştan etken", "HLA-DQ2, ailede erken KAH, ACE öyküsü, prematürite", "Çoğunlukla hayır; risk bilgisidir"],
          ["Tetikleyici ([[trigger]])", "Tabloyu başlatan olay", "Gastroenterit, doğum, yas, travma, yeni ilaç, COVID-19", "Geçmişte kalmıştır"],
          ["Sürdürücü ([[mediator]])", "Tabloyu bugün devam ettiren etken", "OSA, alkol, uykusuzluk, sitokinler, korku-kaçınma, PPI", "Evet: müdahalenin asıl hedefi"]
        ] },
        { type: "p", text: "Pratik sonuç: **Plan, sürdürücüler üzerine kurulur.** Öncüller risk sınıflaması ve tarama sıklığını, tetikleyiciler tanısal ipucunu verir; ama bugün değiştirebileceğiniz tek şey sürdürücülerdir." },
        { type: "h", text: "Sürdürücü türleri" },
        { type: "table", head: ["Tür", "Örnekler"], rows: [
          ["Biyokimyasal", "Hiperinsülinemi, sitokinler, kortizol ritim bozukluğu, demir/B12 eksikliği"],
          ["Davranışsal", "Alkol, sigara, hareketsizlik, geç ve düzensiz öğün, ekran-gece ışığı"],
          ["Psikososyal", "Yalnızlık, bakım yükü, iş güvencesizliği, travma sonrası aşırı uyarılmışlık, korku-kaçınma"],
          ["İyatrojenik", "PPI, antikolinerjik, benzodiazepin, opioid, kortikosteroid, aşırı test ve etiketleme"],
          ["Yapısal/çevresel", "Kalabalık ve gürültülü konut, gece vardiyası, gıda erişimi, küf"]
        ] },
        { type: "priority", title: "Birden çok sürdürücü varsa hangisi önce?", items: [
          { title: "Güvenliği tehdit eden", why: "Ağır OSA, aktif madde kullanımı, intihar düşüncesi, ağır anemi: diğer her şeyden önce." },
          { title: "İyatrojenik olan", why: "Kesmek veya azaltmak çoğu zaman en hızlı kazançtır ve hastadan davranış değişikliği istemez." },
          { title: "Birden çok düğümü besleyen", why: "Alkol uyku, reflü, glisemi, ruh hali ve karaciğeri birlikte etkiler." },
          { title: "Hastanın en hazır olduğu", why: "Başarılı ilk adım öz-yeterliği artırır ve sonraki adımları kolaylaştırır (Modül 12)." }
        ] },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt (gözlemsel): Çocukluk çağı olumsuz yaşantıları", text: "ACE çalışmasında (Felitti, 1998) dört veya daha fazla olumsuz yaşantı bildirenlerde, hiç bildirmeyenlere göre depresyon yaklaşık 4,6 kat, intihar girişimi yaklaşık 12 kat, KOAH yaklaşık 4 kat, alkol bağımlılığı yaklaşık 7 kat daha sıktı. Doz-yanıt ilişkisi tutarlıdır; ancak ACE skoru bireysel tanı aracı değil, öncül tarama aracıdır." },
        { type: "reflect", text: "Kronik yakınmalı son hastanızı düşünün. Planınızdaki müdahalelerin kaçı öncüle, kaçı sürdürücüye yönelikti? Bir sürdürücüyü, özellikle iyatrojenik olanı atlamış olabilir misiniz?" }
      ],
      pearls: [
        "Öncül riski, tetikleyici tanıyı, sürdürücü planı belirler.",
        "İlk sorulacak sürdürücü iyatrojeniktir: hastadan hiçbir davranış değişikliği istemeden kazanç sağlar.",
        "Gastroenterit sonrası IBS: tetikleyici geçmişte, sürdürücü bugün (viseral hipersensitivite, kaygı, kısıtlayıcı diyet).",
        "ACE ≥4: intihar girişimi yaklaşık 12 kat; travma öyküsü olan hastada bunu sormadan plan kurulmaz.",
        "Korku-kaçınma bir sürdürücüdür: “ağrırsa hareket etme” tavsiyesi kronik ağrıyı besler."
      ],
      quiz: [
        { q: "34 yaşında kadın; 2 yıl önce Salmonella gastroenteriti sonrası başlayan şişkinlik ve ishal, bugün kolonoskopi ve çölyak serolojisi normal. 11 gıdayı kesmiş, işe gitmekten korkuyor. Planın ana hedefi hangisi olmalı?", options: ["Geçirilmiş enfeksiyonun tekrar taranması", "Sürdürücüler: viseral hipersensitivite, kaygı ve kısıtlayıcı diyet", "Genetik test", "Uzun süreli antibiyotik"], answer: 1, explain: "Enfeksiyon sonrası IBS'de tetikleyici geçmiştedir. Bugünkü yükü sürdürücüler belirler; bağırsak-beyin odaklı terapi, diyetin yeniden genişletilmesi ve semptom yönetimi hedeflenir." },
        { type: "order", q: "Alkol (günde 3–4 kadeh), OSA şüphesi, düzensiz öğün ve iş stresi olan, reflü için 2 yıldır PPI kullanan hastada sürdürücülere müdahale sırasını kurun.", items: ["OSA'yı değerlendir (güvenlik)", "PPI endikasyonunu gözden geçir (iyatrojenik)", "Alkolü azalt (birden çok düğümü besliyor)", "Öğün düzeni ve stres becerileri (hastanın hazır olduğuna göre)"], explain: "Güvenlik, iyatrojenik, çok düğümlü, hazır olunan: bu sıra hem riski hem verimi optimize eder." },
        { q: "Hangisi sürdürücü değil, öncüldür?", options: ["Akşam alkolü", "Kronik uykusuzluk", "Annede Hashimoto", "Ağrıdan kaçınma davranışı"], answer: 2, explain: "Aile öyküsü değiştirilemeyen yatkınlıktır; tarama ve risk değerlendirmesini yönlendirir." },
        { q: "ACE skoru yüksek bir hastada en uygun yaklaşım hangisidir?", options: ["Travma ayrıntılarını ilk görüşmede eksiksiz almak", "Travma bilgili yaklaşım: güvenlik, seçim ve kontrol hissi; ayrıntı yerine etkiyi sormak; uygun psikoterapiye yönlendirmek", "Skoru yok saymak", "Kortizol ölçmek"], answer: 1, explain: "Ayrıntılı anlatım yeniden travmatize edebilir. Etkisini sormak (“bugün sizi nasıl etkiliyor?”) ve kanıtlı tedavilere (travma odaklı BDT, EMDR) yönlendirmek esastır." }
      ]
    },
    {
      id: "m02-l2",
      title: "Yaşam Çizgisi (Timeline): Hikâyeyi Zamana Yaymak",
      minutes: 20,
      scene: "tree", sceneState: "roots",
      sceneCaption: "Ne görüyorsunuz: Ağacın kökleri. Yaşam çizgisi, bu köklerin yıllar içinde nasıl şekillendiğini zaman sırasıyla gösterir.",
      blocks: [
        { type: "p", text: "Yaşam çizgisinin klinik gücü tek bir soruda yatar: **“Yakınma başlamadan önceki 6–12 ayda ne oldu?”** Hikâyeyi düz bir anlatıdan tarihli olaylara dönüştürmek, iyatrojenik nedenleri ve tetikleyicileri görünür kılar." },
        { type: "h", text: "Çizgiye mutlaka konacaklar" },
        { type: "table", head: ["Kategori", "Neden önemli"], rows: [
          ["İlaç başlama/değişim tarihleri", "Semptomla zamansal çakışma iyatrojenik nedeni en hızlı ortaya çıkarır (statin-miyalji, beta bloker-yorgunluk, isotretinoin-ruh hali, OKS-baş ağrısı)."],
          ["Antibiyotik kürleri ve enfeksiyonlar", "Enfeksiyon sonrası IBS, reaktif artrit, post-viral yorgunluk."],
          ["Gebelik, doğum, emzirme, menopoz", "Postpartum tiroidit, demir kaybı, otoimmün alevlenme, vazomotor dönem."],
          ["Ameliyatlar ve travmalar", "Bariatrik cerrahi sonrası eksiklikler, kafa travması sonrası hipopituitarizm."],
          ["Psikososyal olaylar", "Yas, göç, afet, boşanma, iş kaybı: tetikleyici ve sürdürücü."],
          ["Maruziyetler", "Meslek (pestisit, solvent, toz), konut (küf), afet sonrası barınma."]
        ] },
        { type: "steps", items: [
          { title: "Bugünü sabitle", text: "Ana yakınmaların başlangıç tarihini (ay/yıl) netleştir." },
          { title: "Geriye doğru tara", text: "Başlangıçtan önceki 12 ay: ilaç, enfeksiyon, yaşam olayı, kilo, uyku değişimi." },
          { title: "Erken yaşamı ekle", text: "Doğum şekli, emzirme, çocukluk hastalıkları, ACE (travma bilgili, ayrıntıya girmeden)." },
          { title: "Kümeleri işaretle", text: "Birden fazla yakınmanın aynı döneme denk geldiği noktalar." },
          { title: "Hipotez yaz", text: "“X olayı Y sürdürücüsünü başlatmış olabilir” biçiminde, test edilebilir ifade." }
        ] },
        { type: "callout", tone: "warn", title: "Çizgi hipotez kaynağıdır, kanıt değildir", text: "Zamansal çakışma nedenselliği kanıtlamaz; hatırlama yanlılığı (hastalık sonrası olayları anlamlandırma eğilimi) güçlüdür. İlaç kayıtları, e-Nabız geçmişi ve eski tahliller anlatıyı doğrulamak için kullanılmalıdır." },
        { type: "priority", title: "Zamanı kısıtlı görüşmede çizgi sırası", items: [
          { title: "İlaç ve takviye başlangıç tarihleri", why: "En yüksek tanısal getiri, en düşük zaman maliyeti." },
          { title: "Semptom başlangıcından önceki 12 ay", why: "Tetikleyicilerin büyük kısmı bu pencerededir." },
          { title: "Üreme ve cerrahi olaylar", why: "Postpartum, menopoz ve bariatrik dönemler özgül eksiklik ve endokrin tablolar doğurur." },
          { title: "Erken yaşam ve ACE", why: "Önemli ama genellikle ikinci görüşmede, güven kurulduktan sonra daha doğru alınır." }
        ] },
        { type: "case", title: "Kısa örnek: Zeynep Hanım (kurgusal)", text: "39 yaşında; 2021'de doğum, 2022'de saç dökülmesi ve çarpıntı, aynı yıl “anksiyete” tanısıyla SSRI; 2023'te kilo alımı ve yorgunluk. Çizgi, postpartum tiroiditin hipertiroid fazının anksiyete sanıldığını ve hipotiroid fazın sonradan geldiğini düşündürür: TSH ve anti-TPO." }
      ],
      pearls: [
        "Tek altın soru: “Başlamadan önceki 12 ayda ne değişti?” Cevabın yarısı ilaç listesidir.",
        "Doğumdan sonraki ilk yılda çarpıntı ve kaygı: anksiyete tanısından önce TSH; postpartum tiroidit yaklaşık %5 sıklıktadır.",
        "Bariatrik cerrahi tarihi çizgide yoksa B12, demir, bakır, D vitamini eksiklikleri atlanır.",
        "Kafa travması sonrası açıklanamayan yorgunluk ve libido kaybı: hipopituitarizmi düşünün.",
        "e-Nabız ilaç geçmişi, hastanın hatırladığı tarihlerden daha güvenilirdir."
      ],
      quiz: [
        { q: "45 yaşında erkek, 8 aydır yorgunluk, kas ağrısı ve uykusuzluk. Çizgide yakınmalardan 3 hafta önce başka bir hekimin başladığı bir ilaç var. En olası açıklayıcı ilaç hangisidir?", options: ["Atorvastatin + propranolol", "Parasetamol", "Topikal steroid", "Göz damlası suni gözyaşı"], answer: 0, explain: "Statin miyalji, lipofilik beta bloker yorgunluk ve uyku bozukluğu (kâbus) yapabilir. Zamansal çakışma, iyatrojenik nedeni sorgulamanın en güçlü ipucudur." },
        { type: "order", q: "Zamanı 20 dakika olan ilk görüşmede yaşam çizgisini hangi sırayla alırsınız?", items: ["İlaç ve takviye başlangıç tarihleri", "Semptom başlangıcından önceki 12 ayın olayları", "Gebelik, menopoz ve cerrahi olaylar", "Erken yaşam ve çocukluk olumsuz yaşantıları"], explain: "Tanısal getirisi en yüksek ve en hızlı alınan bilgiler önce gelir; hassas konular güven kurulduktan sonra daha doğru alınır." },
        { q: "Yaşam çizgisindeki zamansal çakışmanın en önemli sınırlılığı hangisidir?", options: ["Çok uzun sürmesi", "Hatırlama yanlılığı ve nedenselliği kanıtlamaması", "Laboratuvar gerektirmesi", "Hastaların hoşlanmaması"], answer: 1, explain: "Çakışma bir hipotezdir; kayıtlarla doğrulanmalı ve müdahale ile test edilmelidir." },
        { q: "Doğumdan 4 ay sonra çarpıntı, kilo kaybı ve uykusuzlukla gelen emziren kadında ilk test hangisi?", options: ["Tükürük kortizolü", "TSH, sT4 ve gerekirse anti-TPO", "IgG gıda paneli", "Dışkı mikrobiyom analizi"], answer: 1, explain: "Postpartum tiroiditin tirotoksik fazı tipik olarak doğumdan 1–4 ay sonra görülür; hipotiroid faz 4–8. aylarda gelebilir." }
      ]
    },
    {
      id: "m02-l3",
      title: "Fonksiyonel Tıp Matrisi I: Yapı, Kişi Merkezi ve İlk Üç Düğüm",
      minutes: 20,
      scene: "matrix", sceneState: "assimilation",
      sceneCaption: "Ne görüyorsunuz: “Sindirim ve emilim” düğümü vurgulanmış. Diğer düğümlerin ona nasıl bağlandığına dikkat edin; Matris'te hiçbir düğüm yalnız değildir.",
      blocks: [
        { type: "p", text: "Matris; merkezde zihin-ruh-anlam, çevresinde yedi fizyolojik düğüm ve tabanda değiştirilebilir yaşam tarzı etkenlerinden oluşur. **Tanı aracı değil, düzenleme aracıdır:** Bulguları yerleştirir, kümeleri görünür kılar, atlanan alanları gösterir. Her düğüm için iki soru sorun: Hangi işlevsel bozulma var? Hangi **tanınmış hastalık** veya **ilaç etkisi** bu düğümde atlanmamalı?" },
        { type: "h", text: "Düğüm 1: Sindirim, emilim, mikrobiyom" },
        { type: "table", head: ["Atlanmaması gereken", "İpucu", "İlk test"], rows: [
          ["Çölyak", "Demir eksikliği, osteopeni, ALT yüksekliği, otoimmün tiroid", "tTG-IgA + total IgA (glüten tüketirken)"],
          ["İBH", "Gece ishali, kanama, kilo kaybı, ekstraintestinal bulgu", "Fekal kalprotektin, CRP"],
          ["İlaç kaynaklı malabsorpsiyon", "PPI, metformin, orlistat, kolestiramin", "B12 (± MMA), Mg, demir, yağda eriyen vitaminler"],
          ["Pankreas ekzokrin yetmezliği", "Yağlı dışkı, diyabet, alkol, cerrahi sonrası", "Fekal elastaz"]
        ] },
        { type: "h", text: "Düğüm 2: Savunma ve onarım" },
        { type: "p", text: "Kronik düşük dereceli inflamasyon (hs-CRP 3–10 mg/L), tekrarlayan enfeksiyonlar, otoimmünite ve atopi. Atlanmaması gerekenler: hs-CRP >10 mg/L'de gizli enfeksiyon, otoimmün hastalık veya malignite; tekrarlayan enfeksiyonda diyabet, HIV ve immün yetmezlik; kortikosteroid veya biyolojik ajan kullanımında latent TB ve aşı durumu. Ayrıntılar Modül 6'da." },
        { type: "h", text: "Düğüm 3: Enerji" },
        { type: "callout", tone: "warn", title: "Yorgunluk her zaman “mitokondri” değildir", text: "Mitokondriyal işlev bozukluğu kavramı (Modül 5) değerlidir, ama yorgunlukta önce şunlar dışlanır: anemi ve demir eksikliği (ferritin <30), hipotiroidi, diyabet, OSA, depresyon, KBH, karaciğer hastalığı, hiperkalsemi, adrenal yetmezlik, malignite ve ilaçlar (beta bloker, antihistaminik, benzodiazepin, opioid, statin)." },
        { type: "scene", scene: "mito", state: "stressed", caption: "Stres altındaki mitokondri: ATP üretimi azalır, reaktif oksijen türleri artar. Ancak klinikte mitokondriyal işlevin doğrulanmış rutin bir ölçümü yoktur; tanı dışlamayla ilerler." },
        { type: "priority", title: "Yorgunlukta ilk basamak test paketi (gerekçeli)", items: [
          { title: "Hemogram ve ferritin (+ CRP)", why: "Anemi ve demir eksikliği en sık, en kolay tedavi edilen neden; CRP ferritini yorumlamak için gerekli." },
          { title: "TSH", why: "Hipotiroidi yaygın ve tek testle taranır." },
          { title: "Glukoz/HbA1c, kreatinin-eGFR, ALT, kalsiyum", why: "Metabolik, böbrek ve karaciğer nedenleri ve hiperkalsemi." },
          { title: "Gerekirse B12, 25(OH)D, çölyak serolojisi", why: "Risk faktörü varsa (PPI, metformin, vegan, otoimmünite, osteopeni)." }
        ] },
        { type: "reflect", text: "Yorgunluk yakınmasıyla gelen son üç hastanızın tetkiklerini düşünün. Yukarıdaki ilk basamak listesinden atlanan bir test oldu mu, ya da listede olmayan, kararı değiştirmeyen bir test istendi mi?" }
      ],
      pearls: [
        "Çölyak serolojisi glüten tüketirken bakılır; total IgA'yı istemezseniz IgA eksikliğinde yanlış negatif alırsınız.",
        "Ferritin <30 ng/mL demir eksikliğidir; CRP yüksekse ferritin 100'e kadar eksikliği gizleyebilir.",
        "Fekal kalprotektin <50 µg/g: İBH olasılığı düşük; IBS tanısını güvenle koymaya yardım eder.",
        "hs-CRP >10 mg/L “düşük dereceli inflamasyon” değildir: enfeksiyon, otoimmünite veya malignite arayın.",
        "Yorgunlukta kalsiyumu unutmayın: hiperkalsemi (primer hiperparatiroidi, malignite) sinsi yorgunluk yapar."
      ],
      quiz: [
        { q: "32 yaşında kadın; Hashimoto, ferritin 9 ng/mL, oral demire yanıtsız, ALT 52 U/L. Glütensiz beslenmiyor. En uygun sonraki adım hangisi?", options: ["Demir dozunu ikiye katlamak", "tTG-IgA ve total IgA ile çölyak serolojisi", "Glütensiz diyete geçip sonra test etmek", "IgG gıda paneli"], answer: 1, explain: "Otoimmün tiroid, dirençli demir eksikliği ve açıklanamayan transaminaz yüksekliği çölyak için klasik ipuçlarıdır. Test glüten tüketirken yapılmalıdır; önce diyete geçmek yanlış negatif verir." },
        { q: "Yorgunluk yakınmasında Hb 13,2 g/dL, ferritin 45 ng/mL, CRP 28 mg/L. Doğru yorum hangisi?", options: ["Demir depoları yeterli", "Ferritin akut faz reaktanı olduğundan demir eksikliği dışlanamaz; CRP yüksekliğinin nedeni de araştırılmalı", "Ferritin yüksek, demir yükü var", "Test gereksiz"], answer: 1, explain: "İnflamasyonda ferritin yükselir. Transferrin satürasyonu (<%20) eksikliği destekler; CRP'nin 28 olması ayrıca açıklanmalıdır." },
        { type: "order", q: "Yorgunluk için başvuran, ek risk faktörü olmayan 40 yaşındaki hastada tetkikleri öncelik sırasına koyun.", items: ["Hemogram, ferritin ve CRP", "TSH", "HbA1c, eGFR, ALT, kalsiyum", "Risk varsa B12, D vitamini, çölyak serolojisi"], explain: "En sık ve en kolay tedavi edilen nedenden başlanır; özgül testler risk faktörüne göre eklenir." },
        { q: "Kronik ishal ve yağlı dışkısı olan, yıllardır alkol kullanan 58 yaşında erkekte hangi test en yüksek getirilidir?", options: ["Fekal elastaz", "IgG gıda paneli", "Organik asit idrar testi", "Tükürük kortizolü"], answer: 0, explain: "Steatore + alkol öyküsü pankreas ekzokrin yetmezliğini düşündürür; fekal elastaz doğrulanmış ve ucuz bir tarama testidir." }
      ]
    },
    {
      id: "m02-l4",
      title: "Fonksiyonel Tıp Matrisi II: Dört Düğüm ve Yaşam Tarzı Temeli",
      minutes: 20,
      scene: "matrix", sceneState: "biotransformation",
      sceneCaption: "Ne görüyorsunuz: “Biyotransformasyon ve atılım” düğümü vurgulanmış. Bu derste kalan dört düğüm ve Matris'in tabanındaki yaşam tarzı etkenleri ele alınıyor.",
      blocks: [
        { type: "table", head: ["Düğüm", "Klinik odak", "Atlanmaması gereken"], rows: [
          ["Biyotransformasyon ve atılım", "Alkol, ilaç metabolizması, CYP etkileşimleri, maruziyet, safra ve böbrek atılımı", "MASLD/alkolik karaciğer hastalığı, hemokromatoz, ilaç hepatotoksisitesi, KBH'de ilaç birikimi"],
          ["Taşıma", "Kardiyovasküler ve lenfatik sistem, endotel", "HT, dislipidemi, Lp(a), AF, kalp yetmezliği, periferik arter hastalığı"],
          ["İletişim", "Hormonlar, nörotransmitterler, sitokinler", "Tiroid, diyabet, hipogonadizm, PKOS, depresyon, adrenal yetmezlik, [[Cushing]]"],
          ["Yapısal bütünlük", "Kas-iskelet, membranlar, bariyerler", "Osteoporoz, sarkopeni, inflamatuvar artrit, hipermobilite"]
        ] },
        { type: "h", text: "Biyotransformasyon: Klinikte en sık etkileşimler" },
        { type: "table", head: ["Etken", "Mekanizma", "Sonuç"], rows: [
          ["Sarı kantaron", "CYP3A4/P-gp indüksiyonu", "OKS, varfarin, takrolimus, apiksaban düzeyi düşer"],
          ["Greyfurt", "Bağırsak CYP3A4 inhibisyonu", "Simvastatin, amlodipin düzeyi artar"],
          ["Klaritromisin", "Güçlü CYP3A4 inhibisyonu", "Statin miyopatisi, kolşisin toksisitesi"],
          ["Ginkgo, yüksek doz omega-3, NSAİİ, SSRI", "Trombosit işlevi", "Antikoagülanla kanama riski toplanır"],
          ["Biotin (≥5 mg/gün)", "Streptavidin-biotin immünoassay girişimi", "Sahte düşük TSH ve troponin, sahte yüksek sT4"]
        ] },
        { type: "callout", tone: "evidence", title: "Zayıf veya tartışmalı kanıt: Ticari detoks kürleri", text: "Belirli bir “toksin”i ölçülebilir biçimde azalttığını gösteren kontrollü insan çalışması yoktur. Karaciğer için kanıtlı olanlar: alkolün azaltılması, kilo kaybı (MASLD'de %7–10 kayıp histolojik iyileşme), kahve tüketimi (gözlemsel) ve maruziyetin kaynağında azaltılması (Modül 7)." },
        { type: "scene", scene: "body", state: "heart", caption: "Taşıma düğümü: Endotel, kan basıncı ve lipoproteinler. Lp(a) yaşamda bir kez ölçülmesi önerilen, genetik belirlenen bir risk göstergesidir." },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: Kuvvet egzersizi", text: "Haftada 2 gün kuvvet egzersizi kas kütlesini, kemik mineral yoğunluğunu, insülin duyarlılığını ve düşme riskini iyileştirir; yaşlıda sarkopeniye karşı en etkili müdahaledir." },
        { type: "h", text: "Matris'in tabanı: Değiştirilebilir yaşam tarzı etkenleri" },
        { type: "p", text: "Uyku ve dinlenme, hareket, beslenme ve hidrasyon, stres ve dayanıklılık, ilişkiler ve ağlar. Bunların davranış değişikliği teknikleri Modül 12'de; burada değerlendirme sırasında her biri için **tek sayısal gösterge** kaydedin: uyku süresi ve ISI, haftalık dakika hareket, günlük sebze-meyve porsiyonu, PSS-10, yakın ilişki sayısı." },
        { type: "priority", title: "Polifarmaside etkileşim taraması sırası", items: [
          { title: "Dar terapötik indeksli ilaçları belirle", why: "Varfarin, digoksin, lityum, antiepileptikler, takrolimus, levotiroksin: küçük düzey değişimi büyük sonuç." },
          { title: "Kanama riskini toplayan kombinasyonlar", why: "Antikoagülan + NSAİİ + SSRI + ginkgo/omega-3: yaşlıda GİS kanama." },
          { title: "Böbrek fonksiyonuna göre doz", why: "Metformin, DOAK'lar, gabapentin, NSAİİ: eGFR düştükçe birikim." },
          { title: "Antikolinerjik ve sedatif yük", why: "Düşme, deliryum ve bilişsel gerilemenin geri döndürülebilir nedeni." },
          { title: "Takviye-ilaç etkileşimleri", why: "Hastalar takviyeyi ilaç saymaz; ayrıca ve açıkça sorulmalı." }
        ] }
      ],
      pearls: [
        "Biotin alan hastada TSH düşük, sT4 yüksek çıktıysa önce biotini 2–3 gün kesip testi tekrarlayın.",
        "Antikoagülan + SSRI + NSAİİ: üçlü kombinasyon GİS kanama riskini katlar; en kolay çıkarılacak olan NSAİİ'dir.",
        "Klaritromisin + simvastatin veya kolşisin: kas ve kolşisin toksisitesi için klasik tuzak.",
        "MASLD'de %7–10 kilo kaybı, hiçbir “karaciğer detoksu”nun göstermediği histolojik iyileşmeyi gösterir.",
        "Yaşamda bir kez Lp(a): erken aile öyküsü olan hastada risk tahminini değiştirir."
      ],
      quiz: [
        { q: "Saç ve tırnak için günde 10 mg biotin alan 38 yaşında kadında TSH 0,02 mIU/L, sT4 yüksek; klinik olarak ötiroid. En uygun adım hangisi?", options: ["Antitiroid ilaç başlamak", "Biotini 48–72 saat kesip testleri tekrarlamak", "Tiroid sintigrafisi", "Levotiroksin dozunu azaltmak"], answer: 1, explain: "Yüksek doz biotin streptavidin-biotin temelli immünoassaylerde girişim yaparak hipertiroidiyi taklit eden sonuçlar verir. Troponinde ise sahte düşük sonuç tehlikelidir." },
        { type: "order", q: "Apiksaban, sertralin, ibuprofen, ginkgo, metformin ve oksibutinin kullanan, eGFR 38 olan 79 yaşındaki hastada etkileşim taramasını sıralayın.", items: ["Dar terapötik indeksli ve yüksek riskli ilaçları belirle (apiksaban)", "Kanama riskini toplayan kombinasyonları ayıkla (ibuprofen, ginkgo, sertralin)", "eGFR'ye göre doz ayarı (metformin, apiksaban)", "Antikolinerjik yükü azalt (oksibutinin)", "Diğer takviye-ilaç etkileşimlerini sorgula"], explain: "En ciddi zarar potansiyeli olan etkileşimden başlanır; böbrek dozu ve antikolinerjik yük düşme ve birikimi önler." },
        { q: "Simvastatin kullanan hastaya sinüzit için klaritromisin verildi; 5. gün yaygın kas ağrısı ve koyu idrar. En olası mekanizma?", options: ["Viral miyozit", "CYP3A4 inhibisyonuyla statin düzeyinin artması ve rabdomiyoliz riski", "Hipokalemi", "D vitamini eksikliği"], answer: 1, explain: "Simvastatin ve lovastatin CYP3A4 ile metabolize edilir; güçlü inhibitörlerle birlikte kullanım kontrendikedir. CK ve böbrek fonksiyonu acil bakılır." },
        { q: "Hangi biyotransformasyon müdahalesi en güçlü kanıta sahiptir?", options: ["21 günlük meyve suyu kürü", "MASLD'de %7–10 kilo kaybı", "Kolon hidroterapisi", "Ayak banyosu ile detoks"], answer: 1, explain: "Kilo kaybının MASLD'de steatoz, inflamasyon ve fibrozu iyileştirdiği histolojik çalışmalarla gösterilmiştir." }
      ]
    },
    {
      id: "m02-l5",
      title: "GOTOIT, Kabul Formları ve Tıbbi Belirti Anketi (MSQ)",
      minutes: 20,
      scene: "matrix", sceneState: "communication",
      sceneCaption: "Ne görüyorsunuz: “İletişim” düğümü. GOTOIT sürecinde hastayla kurulan iletişim de, vücudun iç iletişimi kadar belirleyicidir.",
      blocks: [
        { type: "steps", items: [
          { title: "[[Gather]] (Topla)", text: "Kabul formu, öykü, yaşam çizgisi, ilaç uzlaştırması, eski tetkikler, muayene." },
          { title: "[[Organize]] (Düzenle)", text: "ATM, Matris ve yaşam tarzı tabanına yerleştir." },
          { title: "[[Tell]] (Anlat)", text: "Hastaya hikâyesini geri anlat; düzeltmesine izin ver. Hasta kendini doğru anlaşılmış hissetmeden plan tutmaz." },
          { title: "[[Order]] (Sırala)", text: "Güvenlik → iyatrojenik → kaldıraç → hastanın hazır olduğu; en fazla 2–3 başlangıç hedefi." },
          { title: "[[Initiate]] (Başlat)", text: "Ortak karar ve yazılı plan; kim, ne, ne zaman." },
          { title: "[[Track]] (İzle)", text: "Önceden seçilmiş ölçeklerle 4–8 haftada bir; işe yaramayanı bırak." }
        ] },
        { type: "h", text: "İlaç uzlaştırması ([[medication reconciliation]])" },
        { type: "p", text: "Hastadan tüm kutuları, takviyeleri, bitkisel ürünleri, damla ve spreyleri getirmesini isteyin (kahverengi poşet yöntemi). e-Nabız reçete geçmişiyle karşılaştırın. Her ilaç için dört soru: **Endikasyon hâlâ var mı? Doz böbrek/karaciğer/yaşa uygun mu? Hasta gerçekte nasıl kullanıyor? Etkileşim var mı?** Yaşlıda STOPP/START ve [[Beers]] kriterleri kullanılır." },
        { type: "h", text: "Ölçek seçimi: MSQ ve doğrulanmış alternatifler" },
        { type: "table", head: ["Araç", "Ne ölçer", "Geçerlilik", "Eşik"], rows: [
          ["MSQ ([[Medical Symptoms Questionnaire]])", "Sistemlere göre genel semptom yükü", "Psikometrik geçerliliği sınırlı; eşikler uzlaşı değil", "Kişinin kendi trendi"],
          ["PHQ-9 / GAD-7", "Depresyon / anksiyete", "Doğrulanmış, Türkçe geçerli", "≥10 orta; PHQ-9 9. madde her zaman sorgulanır"],
          ["ISI (Uykusuzluk Şiddet İndeksi)", "Uykusuzluk", "Doğrulanmış", "≥15 klinik uykusuzluk"],
          ["[[Epworth]] / STOP-BANG", "Gündüz uykululuğu / OSA riski", "Doğrulanmış", "[[Epworth]] >10; STOP-BANG ≥3"],
          ["PROMIS-29", "Fiziksel, ruhsal, sosyal işlev", "Doğrulanmış", "Trend"]
        ] },
        { type: "callout", tone: "evidence", title: "Zayıf veya tartışmalı kanıt: MSQ", text: "MSQ yaygın kullanılır ama geçerlilik ve güvenilirlik çalışmaları sınırlıdır; toplam puan için önerilen eşikler (örn. 50, 100) uzlaşıya dayanmaz. Kişinin kendi değişimini izlemek için kullanılabilir; ana sonuç ölçütünü yakınmaya özgü doğrulanmış bir ölçekten seçin." },
        { type: "priority", title: "İzlem göstergesi seçerken sıra", items: [
          { title: "Hastanın kendi işlevsel hedefi", why: "“Merdiveni durmadan çıkmak” gibi; motivasyonu ve anlamı taşır." },
          { title: "Yakınmaya özgü doğrulanmış ölçek", why: "ISI, PHQ-9, IBS-SSS: değişimi güvenilir ölçer." },
          { title: "Nesnel klinik ölçüm", why: "Kilo, bel, KB, adım sayısı, kavrama gücü." },
          { title: "Laboratuvar", why: "Yalnızca beklenen değişim süresi dolduğunda (HbA1c 3 ay, ferritin 6–8 hafta)." }
        ] },
        { type: "case", title: "MSQ ile izleme örneği (kurgusal)", text: "MSQ 86 → 8. haftada 41. Ama ISI 21'den 19'a düşmüş. Sindirim ve eklem puanları düzelmiş, uyku düzelmemiş: Genel puan iyileşme gösterse de uyku için ayrı bir plan (BDT-U, OSA taraması) gerekir. Toplam puan alt alanlardaki direnci gizleyebilir." }
      ],
      pearls: [
        "PHQ-9'un 9. maddesi (ölüm/kendine zarar düşüncesi) toplam puan ne olursa olsun ayrıca sorulur ve kaydedilir.",
        "MSQ toplam puanı düşerken bir alt alan değişmiyorsa, orası ayrı bir tanı ister.",
        "Laboratuvarı biyolojik yarı ömründen önce tekrarlamayın: HbA1c 3 ay, ferritin 6–8 hafta, TSH 6 hafta.",
        "Kahverengi poşet: hastanın gerçekte aldığı ile reçetede yazan arasındaki fark çoğu zaman tanıdır.",
        "Plan 2–3 hedefle sınırlı kalmalı; 10 maddelik plan genellikle hiçbir maddesiyle uygulanmaz."
      ],
      quiz: [
        { q: "8 haftalık planın sonunda MSQ 92'den 48'e düştü, ancak PHQ-9 14'ten 13'e değişti ve 9. madde 1 puan. En doğru sonraki adım hangisi?", options: ["Planı aynen sürdürmek", "İntihar riskini doğrudan değerlendirmek ve depresyon için kanıtlı tedavi/yönlendirme planlamak", "MSQ'yu yeniden yapmak", "Yeni takviye eklemek"], answer: 1, explain: "Genel semptom yükündeki iyileşme depresyondaki direnci gizleyebilir. 9. madde pozitifse güvenlik değerlendirmesi önceliklidir." },
        { type: "order", q: "GOTOIT adımlarını doğru sıraya koyun.", items: ["Topla: öykü, form, ilaç uzlaştırması", "Düzenle: ATM ve Matris", "Anlat: hikâyeyi hastaya geri yansıt", "Sırala: öncelikleri belirle", "Başlat: ortak karar ve yazılı plan", "İzle: ölçeklerle değerlendir ve ayarla"], explain: "Anlatma adımı sıklıkla atlanır, oysa hastanın anlaşılmış hissetmesi uyumun ön koşuludur." },
        { q: "Hangi izlem göstergesi uykusuzluk için en uygundur?", options: ["MSQ toplam puanı", "Uykusuzluk Şiddet İndeksi (ISI)", "Tükürük melatonini", "Organik asit testi"], answer: 1, explain: "ISI doğrulanmış ve değişime duyarlıdır; ≥15 klinik uykusuzluğu, 7 puan ve üzeri düşüş anlamlı iyileşmeyi gösterir." },
        { q: "İlaç uzlaştırmasında her ilaç için sorulan dört sorudan biri DEĞİLDİR?", options: ["Endikasyon hâlâ var mı?", "Doz böbrek fonksiyonuna uygun mu?", "İlacın markası pahalı mı?", "Hasta gerçekte nasıl kullanıyor?"], answer: 2, explain: "Endikasyon, doz uygunluğu, gerçek kullanım ve etkileşim temel sorulardır; maliyet önemli olabilir ama güvenlik sorgusunun parçası değildir." }
      ]
    },
    {
      id: "m02-l6",
      title: "Kırmızı Bayraklar ve Yönlendirme: Güvenlik Her Şeyden Önce",
      minutes: 20,
      scene: "body", sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Bütün beden. Bu derste her sistem için acil veya ivedi değerlendirme gerektiren uyarı bulgularını aciliyet düzeyine göre sınıflıyoruz.",
      blocks: [
        { type: "priority", title: "[[Triage]]: Aciliyete göre üç kanal", items: [
          { title: "Hemen (112 / acil servis)", why: "Göğüs ağrısı + terleme/nefes darlığı, FAST bulguları, ani en şiddetli baş ağrısı, senkop + çarpıntı, aktif intihar planı, anafilaksi, melena/hematemez, cauda equina bulguları." },
          { title: "İvedi (günler içinde, en geç 2 hafta)", why: "Açıklanamayan kilo kaybı >%5/6–12 ay, erkekte veya menopoz sonrası demir eksikliği anemisi, 50 yaş üstü yeni baş ağrısı + çene klodikasyonu, hiperkalsemi, yeni başlayan disfaji." },
          { title: "Planlı (haftalar içinde)", why: "Yüksek uykululukla OSA şüphesi, tarama eksiklikleri, kontrolsüz kronik hastalık." }
        ] },
        { type: "h", text: "Sistemlere göre ivedi kırmızı bayraklar" },
        { type: "table", head: ["Sistem", "Bayrak", "Düşünülecek"], rows: [
          ["Genel", "Kilo kaybı >%5, gece terlemesi, ateş", "Malignite, TB, lenfoma, HIV"],
          ["Sindirim", "Disfaji, kanama, demir eksikliği anemisi, >50 yaş yeni bağırsak alışkanlığı değişikliği", "GİS malignite"],
          ["Metabolik", ">50 yaşta kilo kaybıyla yeni diyabet", "Pankreas kanseri"],
          ["Kas-iskelet", "Gece ağrısı, >50 yaş yeni sırt ağrısı, kanser öyküsü, anemi + hiperkalsemi", "Metastaz, multipl miyelom"],
          ["Nöroloji", ">50 yaş yeni baş ağrısı + ESR yüksekliği, ilerleyici güçsüzlük", "Dev hücreli arterit (görme kaybı riski), kitle"],
          ["Psikiyatri", "Ölüm düşüncesi, psikotik belirti, postpartum ağır tablo", "İvedi psikiyatri"],
          ["Endokrin", "Hiponatremi + hiperkalemi + hiperpigmentasyon", "Primer adrenal yetmezlik"]
        ] },
        { type: "h", text: "Özel gruplar ve ilaçlar" },
        { type: "list", items: [
          "**Gebelik:** KB ≥140/90 + baş ağrısı/görme bozukluğu → preeklampsi; birçok bitkisel ürünün güvenlik verisi yok.",
          "**Antikoagülan kullanan:** Yeni baş ağrısı veya düşme sonrası konfüzyon → intrakraniyal kanama dışlanır.",
          "**Kortikosteroid kullanan:** Kusma, hipotansiyon, konfüzyon → adrenal kriz; “doğal” geçiş amacıyla kesilmez.",
          "**İmmünsüprese hasta:** Ateş = acil.",
          "**Yaşlı:** Atipik sunum; enfeksiyon veya MI deliryum ve düşme ile gelebilir."
        ] },
        { type: "h", text: "İyi bir yönlendirme nasıl yapılır?" },
        { type: "steps", items: [
          { title: "Aciliyeti belirle", text: "Hemen, ivedi, planlı." },
          { title: "Doğru kanala gönder", text: "Acil servis, ilgili branş, aile hekimi; ivedi durumlarda telefonla iletişim." },
          { title: "Yazılı özet ver", text: "Yakınma, süre, bulgu, tetkik, ilaç listesi, net soru: “Multipl miyelom açısından değerlendirme rica ederim.”" },
          { title: "Hastaya nedenini açıkça söyle", text: "Gereksiz korku yaratmadan ama ertelemeyi önleyecek netlikte." },
          { title: "Kapanışı takip et", text: "Randevu alındı mı, sonuç ne? Yönlendirmeler en çok takipsizlik nedeniyle kaybolur." }
        ] },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: Erken tanı", text: "Kolorektal, meme ve serviks kanserlerinde erken evrede tanı sağkalımı belirgin artırır; dev hücreli arteritte steroidin gecikmesi kalıcı görme kaybına yol açabilir. Fonksiyonel bir plan, ivedi değerlendirmeyi hiçbir zaman beklemeye almaz." },
        { type: "reflect", text: "Kliniğinizde ivedi yönlendirdiğiniz son hastanın sonucunu öğrendiniz mi? Yönlendirmelerinizin kapanışını izleyen bir sisteminiz var mı; yoksa en basit hali ne olabilir?" }
      ],
      pearls: [
        ">50 yaşta yeni baş ağrısı + çene klodikasyonu: aynı gün ESR/CRP; DHA'da görme kaybı saatler-günler içinde kalıcılaşabilir.",
        ">50 yaşta kilo kaybıyla yeni başlayan diyabet: pankreas kanserini düşünün.",
        "Anemi + hiperkalsemi + böbrek fonksiyon bozukluğu + sırt ağrısı (CRAB): multipl miyelom.",
        "Yönlendirme mektubunda net soru yazın; “değerlendirilmesi” yazan mektup belirsiz cevap alır.",
        "Yönlendirmeyi kaybettiren en sık neden takipsizliktir: kapanışı siz sorgulayın."
      ],
      quiz: [
        { q: "68 yaşında kadın; 3 haftadır şakak ağrısı, çiğnerken çene ağrısı, saçlı deride hassasiyet; dün bir gözde geçici bulanıklık. En doğru yaklaşım?", options: ["Migren tedavisi ve 1 ay izlem", "Aynı gün ESR/CRP ve acil değerlendirme; DHA şüphesinde steroid geciktirilmez", "Magnezyum ve B2", "Göz damlası"], answer: 1, explain: "Geçici görme bozukluğu, kalıcı görme kaybının habercisi olabilir. Tanısal biyopsi steroid başlanmasını geciktirmemelidir." },
        { type: "order", q: "Aşağıdaki bulguları aciliyete göre en acilden en az acile sıralayın.", items: ["Göğüs ağrısı, terleme ve nefes darlığı", "Erkekte demir eksikliği anemisi ve 4 kg kilo kaybı", "STOP-BANG 5, Epworth 12, araç kullanmıyor", "50 yaş kolonoskopi taramasının yapılmamış olması"], explain: "Akut koroner sendrom hemen; olası GİS malignitesi ivedi; OSA planlı ama yakın; tarama eksikliği planlı." },
        { q: "Yönlendirme sürecinde en sık atlanan adım hangisidir?", options: ["Aciliyeti belirlemek", "Yönlendirmenin kapanışını takip etmek", "Hastaya söylemek", "İlaç listesini yazmak"], answer: 1, explain: "Hastaların önemli bir kısmı yönlendirildiği randevuya hiç ulaşmaz; sistematik takip bu kaybı azaltır." },
        { q: "Prednizolon 10 mg'ı 1 yıldır kullanan hasta, “doğal destekle” geçmek için 3 gün önce kesmiş; bulantı, kusma ve baş dönmesi var. Doğru yaklaşım?", options: ["Adaptojen başlamak", "Adrenal kriz riski nedeniyle acil değerlendirme", "Bol su içmek", "İki hafta beklemek"], answer: 1, explain: "Uzun süreli steroid HPA eksenini baskılar; ani kesilme adrenal krize yol açabilir. Azaltma haftalar-aylar içinde ve hekim planıyla yapılır." }
      ]
    }
  ],
  profiles: [
    {
      id: "m02-p1",
      title: "Yurttan çıkan gencin ağrıları: travma bilgili öykü",
      who: "19 yaşında kadın, yetiştirme yurdundan yeni çıkmış, markette kasiyer",
      tags: ["kadın", "10'lar", "ACE yüksek", "IBS", "yaygın ağrı"],
      system: "İletişim",
      level: 2,
      complaint: "Yaygın kas ağrısı, karın ağrısı-ishal atakları ve “hep tetikte” olma hissi.",
      history: "8 yaşında aile içi şiddet nedeniyle koruma altına alınmış; 18 yaşında yurttan ayrılıp bir arkadaşıyla ev tutmuş. Ayakta 9 saat çalışıyor, gece 2'ye kadar telefonda. Acil servise son bir yılda 5 kez karın ağrısıyla gitmiş; her seferinde “bir şey yok” denmiş. Ara sıra ağrı için arkadaşının tramadolünü kullandığını söylüyor. Doğrudan soruda kendine zarar verme öyküsü var, son 6 ayda yok.",
      findings: ["Muayene: yaygın hassasiyet, eklem şişliği yok", "PHQ-9: 13 (9. madde 0), GAD-7: 15, ISI: 18", "Hemogram, CRP, TSH, tTG-IgA normal; fekal kalprotektin 30 µg/g", "ACE skoru: 6"],
      redFlags: ["Önce dışla: güncel intihar düşüncesi ve kendine zarar; reçetesiz opioid kullanımı ve bağımlılık riski; güvenli olmayan yaşam ortamı"],
      atm: { a: ["Çocukluk çağı travması (ACE 6)", "Güvenli bağlanma eksikliği"], t: ["Yurttan ayrılma ve destek ağının kaybı"], m: ["Aşırı uyarılmışlık ve uykusuzluk", "Santral duyarlılaşma", "Reçetesiz opioid", "Yalnızlık ve ekonomik güvencesizlik"] },
      priorities: [
        { title: "Güvenlik: intihar riski, opioid kullanımı, yaşam ortamı", why: "Travma öyküsü olan gençte bu üçü atlanırsa diğer plan anlamsızdır." },
        { title: "Güven ilişkisi ve travma bilgili iletişim", why: "Ayrıntı istemeden etkisini sormak; seçim ve kontrolü hastaya bırakmak uyumu belirler." },
        { title: "Travma odaklı psikoterapi ve sosyal hizmet bağlantısı", why: "Travma odaklı BDT veya EMDR'nin kanıtı güçlü; yurttan çıkan gençlere yönelik destek programları vardır." },
        { title: "Uyku ve ekran düzeni", why: "ISI 18; uyku düzelmeden ağrı eşiği ve kaygı düzelmez." },
        { title: "Ağrı ve IBS için ortak açıklama ve kademeli hareket", why: "Santral duyarlılaşmayı anlatmak tekrarlayan acil başvurularını azaltır." }
      ],
      pearl: "Tekrarlayan “bir şey bulunamadı” acil başvurusu olan gençte ACE'yi ve güvenliği sorun; test zinciri değil ilişki tedavi eder.",
      pitfall: "Her atakta yeni görüntüleme istemek; ilişkiyi ve güvenliği atlayıp tetkik kovalamak."
    },
    {
      id: "m02-p2",
      title: "Üç uzman, üç tanı: kardiyolog, nörolog ve gastroenterolog",
      who: "41 yaşında kadın, çağrı merkezi çalışanı",
      tags: ["kadın", "40'lar", "çelişen görüşler", "hipermobilite", "POTS"],
      system: "Taşıma",
      level: 3,
      complaint: "Ayakta dururken çarpıntı ve baş dönmesi, baş ağrıları, şişkinlik ve eklem ağrıları.",
      history: "Kardiyolog yapısal kalp hastalığı bulmamış ve “anksiyete” demiş; nörolog “migren”, gastroenterolog “IBS” tanısı koymuş. Hasta üç farklı ilaç önerisini (propranolol, amitriptilin, antispazmodik) birbirinden habersiz almış; amitriptilin sonrası çarpıntı artmış. Çocukluğundan beri “esnek” olduğunu, sık burkulma ve omuz çıkığı yaşadığını söylüyor. Yakınmalar 3 yıl önce geçirdiği bir viral enfeksiyondan sonra belirginleşmiş. Sıcak havada ve adet döneminde kötüleşiyor.",
      findings: ["Beighton skoru 6/9", "Aktif ayakta durma testi: 10. dakikada nabız artışı 38/dk, KB düşüşü yok", "EKG ve ekokardiyografi normal (kardiyoloji)", "Hemogram, ferritin 18 ng/mL, TSH normal"],
      redFlags: ["Önce dışla: eforla senkop veya ailede ani ölüm öyküsü (aritmojenik ve yapısal kalp hastalığı); vasküler tip Ehlers-Danlos bulguları (ince saydam cilt, arter/organ rüptürü öyküsü)"],
      atm: { a: ["Eklem hipermobilitesi (olası hEDS)"], t: ["Viral enfeksiyon"], m: ["Dekondisyon", "Demir eksikliği", "Amitriptilinin taşikardiyi artırması", "Uzun süre ayakta/oturarak çalışma ve düşük sıvı-tuz alımı"] },
      priorities: [
        { title: "Kalbe ait tehlikeli nedenlerin dışlandığını teyit et", why: "Eforla senkop ve aile öyküsü yoksa ve EKG-EKO normalse POTS yönetimine güvenle geçilir." },
        { title: "Tüm uzmanların ilaçlarını tek listede uzlaştır", why: "Amitriptilin antikolinerjik etkisiyle taşikardiyi artırabilir; tek koordinatör hekim gerekir." },
        { title: "Birleştirici hipotezi hasta ve hekimlerle paylaş", why: "Hipermobilite + POTS + IBS + migren kümesi tanınmış bir birlikteliktir; üç ayrı etiket yerine ortak plan." },
        { title: "Sıvı (2–3 L), tuz, kompresyon ve yatay başlayan kademeli egzersiz", why: "POTS'ta ilk basamak ilaçsız yönetimdir; rekombent bisiklet veya kürekle başlanır." },
        { title: "Demir replasmanı", why: "Ferritin <30 ortostatik intoleransı kötüleştirebilir." }
      ],
      pearl: "Ayakta 10 dakikada nabız artışı ≥30/dk ve hipotansiyon yok: POTS; hipermobilite sorgusunu ekleyin.",
      pitfall: "Her uzmanın kendi tanısını ayrı ilaçla tedavi etmesi; ilaçların birbirinin yan etkisini büyütmesi."
    },
    {
      id: "m02-p3",
      title: "“B12'm normal” ama ayakları uyuşuyor",
      who: "47 yaşında erkek, lokanta aşçısı, 6 yıldır PPI ve 4 yıldır metformin kullanıyor",
      tags: ["erkek", "40'lar", "PPI", "metformin", "yanıltıcı test"],
      system: "Sindirim ve emilim",
      level: 2,
      complaint: "Ayaklarda karıncalanma, unutkanlık ve yorgunluk.",
      history: "Reflü için 6 yıldır günde 40 mg pantoprazol (endoskopi yapılmamış, doz hiç azaltılmamış). T2DM için 4 yıldır metformin 2×1000 mg; HbA1c %6,8. Aile hekimi B12'yi “normal” bulmuş ve diyabetik nöropati demiş. Mutfakta 12 saat ayakta, gece yemekten sonra hemen yatıyor. Alkol haftada 2–3 bira.",
      findings: ["Muayene: ayaklarda vibrasyon duyusu azalmış, Romberg hafif pozitif", "Lab: B12 238 pg/mL (laboratuvar referansı >197), metilmalonik asit yüksek, homosistein 22 µmol/L", "Hb 13,1 g/dL, MCV 99 fL", "Mg 1,6 mg/dL"],
      redFlags: ["Önce dışla: subakut kombine dejenerasyon (ilerleyici yürüme bozukluğu, propriyoseptif kayıp) ivedi tedavi ister; folat tek başına verilmez"],
      atm: { a: ["T2DM"], t: ["PPI ve metformin başlanması"], m: ["İki ilacın birlikte B12 emilimini azaltması", "Hipomagnezemi", "Geç akşam yemeği ve reflü döngüsü"] },
      priorities: [
        { title: "Fonksiyonel B12 eksikliğini tanı olarak kabul et ve replase et", why: "Sınırda B12 + yüksek MMA/homosistein + nörolojik bulgu = tedavi gerektiren eksiklik." },
        { title: "PPI endikasyonunu gözden geçir ve kademeli azaltmayı planla", why: "6 yıl tam doz PPI; B12 ve magnezyum eksikliğinin sürdürücüsü." },
        { title: "Metformine devam ederken yıllık B12 izlemi", why: "Metformin bırakılmaz; B12 izlemi kılavuz önerisidir." },
        { title: "Reflü için yatmadan 3 saat önce yemeği bitirme ve yatak başı yükseltme", why: "PPI azaltımını mümkün kılan ilaçsız önlemler." },
        { title: "Nöropatiyi 3 ay sonra yeniden değerlendir", why: "Diyabetik nöropatiyle ayırıcı tanı ancak yanıtla netleşir." }
      ],
      pearl: "B12 200–300 pg/mL gri bölgedir; MMA ve homosistein yüksekse eksiklik vardır, referans aralığına bakmayın.",
      pitfall: "Metformin kullanan diyabetlide nöropatiyi otomatik olarak diyabete bağlamak."
    },
    {
      id: "m02-p4",
      title: "Depremden sonra başlayan beş yakınma: yaşam çizgisinin gücü",
      who: "33 yaşında erkek, öğretmen, 2023 depreminden sonra bir yıl konteyner kentte kalmış",
      tags: ["erkek", "30'lar", "afetzede", "travma sonrası", "alkol"],
      system: "İletişim",
      level: 2,
      complaint: "Uykusuzluk, kabus, ishal atakları, baş ağrısı ve yeni saptanan yüksek tansiyon.",
      history: "Depremde enkaz altında 9 saat kalmış, bir yakınını kaybetmiş. Bir yıl konteynerde kalmış, şimdi başka bir ilde görevli. Deprem öncesi sağlıklı ve düzenli koşuyormuş. Çizgide şunlar sıralanıyor: deprem → 2. ayda uykusuzluk ve kabus → 4. ayda ishal atakları → 6. ayda akşam 3–4 bira ile “uyumaya çalışma” → 12. ayda 11 kg artış ve KB 150/95. Bir hekim “IBS”, diğeri “hipertansiyon” tanısıyla ilaç başlamış; travma hiç sorulmamış.",
      findings: ["KB 148/94 mmHg, nabız 92/dk", "PCL-5 (TSSB tarama): 48 (yüksek)", "ISI 20, AUDIT-C 7", "GGT 88 U/L, TG 210 mg/dL, hemogram ve TSH normal"],
      redFlags: ["Önce dışla: intihar düşüncesi, alkol bağımlılığı ve yoksunluk riski"],
      atm: { a: ["Deprem öncesi iyi fiziksel kapasite (koruyucu)"], t: ["Deprem, enkaz altında kalma, yas"], m: ["Tedavi edilmemiş TSSB", "Alkolle kendi kendini tedavi", "Kabus ve uykusuzluk", "Hareketin bırakılması"] },
      priorities: [
        { title: "Güvenlik ve TSSB tanısı için psikiyatri/psikoterapi yönlendirmesi", why: "Travma odaklı psikoterapi TSSB'nin birinci basamak tedavisidir; diğer yakınmaların ortak sürdürücüsü." },
        { title: "Alkolü azaltma planı", why: "Uyku mimarisini bozar, KB'yi ve GGT'yi yükseltir; TSSB'de kendi kendine tedavi döngüsüdür." },
        { title: "Uykusuzluk ve kabus için hedefli tedavi", why: "BDT-U; kabus için imgelem prova terapisi." },
        { title: "Koşuya kademeli dönüş", why: "Eski güçlü yanını kullanmak; egzersiz TSSB ve KB'de yardımcıdır." },
        { title: "Antihipertansif ve IBS tedavisini 3 ay sonra yeniden değerlendir", why: "Alkol, uyku ve stres düzeldikçe ilaç ihtiyacı değişebilir." }
      ],
      pearl: "Bir afet sonrası 12 ay içinde sırayla gelen uyku, sindirim, alkol ve KB yakınmaları: önce TSSB'yi tarayın (PCL-5).",
      pitfall: "Çizgi çizmeden her yakınmaya ayrı tanı ve ilaç vermek; ortak tetikleyiciyi hiç sormamak."
    },
    {
      id: "m02-p5",
      title: "KBH'li hastanın takviye sepeti: hangisi tehlikeli?",
      who: "62 yaşında erkek, KBH evre 3b, tip 2 diyabet ve gut; ramipril, empagliflozin, allopurinol kullanıyor",
      tags: ["erkek", "60'lar", "KBH", "takviye güvenliği", "hiperkalemi"],
      system: "Biyotransformasyon ve atılım",
      level: 3,
      complaint: "Yorgunluk ve kas krampları; “böbreğimi korumak için” aldığı takviyeleri sormak istiyor.",
      history: "eGFR 38. Bir mağazadan “böbrek destek paketi” almış: potasyum sitrat içeren “alkali su” tozu, günde 2 g C vitamini, zerdeçal kapsülü, magnezyum oksit ve bitkisel bir “böbrek çayı” (içeriğinde meyan kökü). Ayrıca dizi için reçetesiz naproksen kullanıyor. Diyetisyenle hiç görüşmemiş.",
      findings: ["KB 158/92 mmHg", "Lab: K 5,9 mmol/L, kreatinin 1,9 mg/dL (önceki 1,6), Mg 2,7 mg/dL, ürik asit 7,8 mg/dL", "İdrar albümin/kreatinin 420 mg/g", "HbA1c %7,1"],
      redFlags: ["Önce dışla: K 5,9 mmol/L — EKG ve aynı gün tıbbi değerlendirme; ≥6,5 veya EKG değişikliği acildir; kreatinindeki akut artışın nedeni (NSAİİ)"],
      atm: { a: ["T2DM ve HT ile KBH"], t: ["Takviye paketi ve NSAİİ başlanması"], m: ["Potasyum yükü + ACE inhibitörü", "NSAİİ nefrotoksisitesi", "Yüksek doz C vitamini (oksalat)", "Meyan kökü ile KB artışı"] },
      priorities: [
        { title: "Hiperkalemiyi aynı gün değerlendir", why: "ACE inhibitörü + KBH + potasyum takviyesi ölümcül aritmiye yol açabilir." },
        { title: "Tüm takviyeleri ve naprokseni durdur", why: "Potasyum sitrat, magnezyum, yüksek doz C vitamini ve NSAİİ KBH'de doğrudan zararlı olabilir; meyan kökü KB'yi yükseltir." },
        { title: "Nefroloji ile kanıtlı böbrek koruma planını teyit et", why: "ACE-i/ARB, SGLT2 inhibitörü ve KB hedefi kanıtlı korumadır; finerenon gibi seçenekler uzmanca değerlendirilir." },
        { title: "Diyetisyen ile KBH'ye özgü beslenme planı", why: "Potasyum, fosfor ve protein hedefleri evreye ve laboratuvara göre bireyselleşir." },
        { title: "Diz ağrısı için böbrek dostu analjezi", why: "Parasetamol, topikal NSAİİ, egzersiz ve kilo kaybı." }
      ],
      pearl: "KBH + ACE-i/ARB hastasına “alkali” veya “mineral” ürün verilmeden önce potasyuma bakılır.",
      pitfall: "“Böbreği koruyan doğal ürün” sorusunu genel bir onayla geçmek; KBH'de birçok takviye birikir."
    },
    {
      id: "m02-p6",
      title: "81 yaşında düşme ve kanama riski: kardiyolog “devam”, ortopedist “kes” diyor",
      who: "81 yaşında kadın, dul, kızıyla yaşıyor; 11 ilaç",
      tags: ["kadın", "80'ler", "polifarmasi", "antikoagülan", "çelişen görüşler"],
      system: "Taşıma",
      level: 3,
      complaint: "Son 3 ayda iki düşme, siyah dışkı şüphesi ve halsizlik; aile hangi hekimi dinleyeceğini bilmiyor.",
      history: "AF için apiksaban 5 mg 2×1, depresyon için sertralin, diz osteoartriti için ortopedistin verdiği diklofenak, uyku için alprazolam, hipertansiyon için 3 ilaç, PPI, D vitamini; kızı “hafıza için” ginkgo ve yüksek doz omega-3 eklemiş. Ortopedist düşme nedeniyle antikoagülanın kesilmesini önermiş; kardiyolog CHA2DS2-VASc 5 olduğu için devam istemiş. Kilo 54 kg, kreatinin yükselmiş.",
      findings: ["Ortostatik KB düşüşü 24/10 mmHg", "Lab: Hb 9,8 g/dL (6 ay önce 12,4), ferritin 14 ng/mL, kreatinin 1,5 mg/dL, eGFR 33", "Na 131 mmol/L (SSRI ile uyumlu olabilir)", "Gaitada gizli kan pozitif"],
      redFlags: ["Önce dışla: aktif GİS kanama — melena, Hb düşüşü; ivedi gastroenteroloji; hemodinamik bozulmada acil"],
      atm: { a: ["İleri yaş, AF, düşük kilo"], t: ["Diklofenak ve takviyelerin eklenmesi"], m: ["Kanama riskini toplayan kombinasyon", "Benzodiazepin ve ortostaz", "Hiponatremi", "Koordinasyonsuz çoklu hekim"] },
      priorities: [
        { title: "GİS kanamayı ivedi değerlendir", why: "Hb'de 2,6 g/dL düşüş ve gizli kan pozitifliği; endoskopi gerekir." },
        { title: "Kanama riskini artıran ilaçları kes: diklofenak, ginkgo, yüksek doz omega-3", why: "Antikoagülanı kesmekten önce eklenmiş risk etkenleri ortadan kaldırılır." },
        { title: "Apiksaban doz kriterlerini kontrol et ve kardiyoloji ile tek karar", why: "Yaş ≥80, kilo ≤60 kg ve kreatinin ≥1,5 mg/dL'den ikisi varsa doz 2×2,5 mg; düşme riski tek başına antikoagülanı kesme nedeni değildir." },
        { title: "Düşme nedenlerini azalt: alprazolam azaltımı, ortostaz, hiponatremi", why: "Düşmeyi azaltmak, kanamanın ölümcül sonuçlarını azaltmanın en iyi yoludur." },
        { title: "Tek koordinatör hekim ve yazılı güncel ilaç listesi", why: "Çelişen görüşler ortak bir fayda-zarar tartışmasıyla çözülür." }
      ],
      pearl: "Düşme riski tek başına antikoagülanı kesme nedeni değildir; önce NSAİİ, ginkgo ve benzodiazepini kesin, DOAK dozunu kontrol edin.",
      pitfall: "Çelişen uzman görüşleri karşısında birini seçmek; oysa çözüm eklenmiş risk etkenlerini kaldırıp ortak karardadır."
    },
    {
      id: "m02-p7",
      title: "“Stres kaynaklı” sırt ağrısı: CRAB'ı görmek",
      who: "57 yaşında erkek, şantiye mühendisi",
      tags: ["erkek", "50'ler", "kırmızı bayrak", "hiperkalsemi", "yönlendirme"],
      system: "Yapısal bütünlük",
      level: 2,
      complaint: "Dört aydır sırt ağrısı ve yorgunluk; bir arkadaşının önerisiyle “inflamasyon diyeti ve stres yönetimi” için başvuruyor.",
      history: "Ağrı gece de sürüyor ve yatarken azalmıyor. Son 2 ayda iki kez zatürre geçirmiş. İştahı azalmış, sürekli susuyor ve sık idrara çıkıyor. Bir fizik tedavi merkezinde “iş stresi ve duruş bozukluğu” denmiş ve masaj önerilmiş. Ağrı kesici olarak düzenli ibuprofen alıyor.",
      findings: ["Muayene: torakal vertebralara perküsyonla hassasiyet", "Lab: Hb 10,1 g/dL, Ca 11,6 mg/dL, kreatinin 1,7 mg/dL", "Total protein 9,4 g/dL, albümin 3,3 g/dL (globulin açığı yüksek)", "ESR 92 mm/sa"],
      redFlags: ["Önce dışla: multipl miyelom — hiperkalsemi, böbrek yetmezliği, anemi, kemik lezyonu (CRAB) + tekrarlayan enfeksiyon; ivedi hematoloji"],
      atm: { a: ["Yaş"], t: ["Bilinmiyor"], m: ["NSAİİ ile böbrek hasarının hızlanması", "Dehidratasyon ve hiperkalsemi döngüsü"] },
      priorities: [
        { title: "Diyet önerisini değil, ivedi hematoloji yönlendirmesini yap", why: "CRAB bulguları ve globulin açığı multipl miyelomu düşündürür; işlevsel yorum tanıyı geciktirir." },
        { title: "Hiperkalsemi ve böbrek için aynı gün değerlendirme", why: "Ca 11,6 + kreatinin yüksekliği hidrasyon ve tedavi gerektirir; NSAİİ kesilir." },
        { title: "Serum protein elektroforezi, serbest hafif zincir, görüntüleme", why: "Tanısal süreci hızlandırır; mektupta açık soru olarak yazılır." },
        { title: "Yönlendirmenin kapanışını takip et", why: "Hasta işlevsel yaklaşım beklentisiyle geldiği için yönlendirmeyi ertelemeye eğilimli olabilir." }
      ],
      pearl: "50 yaş üstü gece sırt ağrısı + anemi + yüksek kalsiyum + total protein-albümin farkı >4 g/dL: miyelomu düşünün.",
      pitfall: "Kırmızı bayraklı sırt ağrısını “duruş ve stres” diye yorumlamak ve NSAİİ ile böbreği daha da bozmak."
    },
    {
      id: "m02-p8",
      title: "Bariatrik cerrahiden 5 yıl sonra: işe yaramayan multivitamin planı",
      who: "36 yaşında kadın, Roux-en-Y gastrik bypass sonrası 5. yıl, iki çocuk annesi",
      tags: ["kadın", "30'lar", "bariatrik cerrahi", "uyum sorunu", "plan değişikliği"],
      system: "Sindirim ve emilim",
      level: 3,
      complaint: "Saç dökülmesi, ellerde-ayaklarda uyuşma, yürürken dengesizlik ve çökkünlük.",
      history: "Ameliyat sonrası 48 kg vermiş. İlk yıldan sonra kontrollere gitmemiş. Bir yıl önce saç dökülmesi için başka bir hekim multivitamin ve oral B12 önermiş; tabletleri yutmakta zorlandığı ve bulantı yaptığı için çoğunu almamış (ilk plan çöktü). Günde 40 g altında protein alıyor. Sertralin kullanıyor; depresif belirtiler artmış. Kontrasepsiyon için oral kontraseptif alıyor.",
      findings: ["Muayene: alt ekstremitede propriyosepsiyon kaybı, spastik yürüme başlangıcı", "Lab: Hb 10,4 g/dL, MCV 102 fL, ferritin 6 ng/mL, B12 160 pg/mL", "Bakır 42 µg/dL (düşük), çinko yüksek normal", "Albümin 3,2 g/dL, 25(OH)D 11 ng/mL"],
      redFlags: ["Önce dışla: miyelopati (B12 ve bakır eksikliği) — ilerleyici nörolojik bulgu ivedi değerlendirme ister; ağır depresyonda intihar riski"],
      atm: { a: ["Obezite öyküsü"], t: ["RYGB ile emilim yüzeyinin ve mide asidinin azalması"], m: ["Takviye uyumsuzluğu", "Yetersiz protein", "Kontrol takibinin bırakılması", "Oral ilaç emiliminin değişmesi"] },
      priorities: [
        { title: "Nörolojik bulgular için ivedi değerlendirme ve parenteral B12", why: "Oral B12 bu hastada başarısız oldu; miyelopati geri dönüşsüzleşebilir." },
        { title: "Bakır eksikliğini ayrıca replase et", why: "Bakır eksikliği B12 eksikliğine çok benzeyen miyelopati yapar; yalnız B12 vermek tabloyu düzeltmez." },
        { title: "Uyumu artıracak yeni plan: çiğnenebilir/sıvı bariatrik multivitamin, IV demir", why: "İlk plan form ve tolerans nedeniyle çöktü; plan hastaya uyarlanmadan uyum gelmez." },
        { title: "Protein hedefi (günde en az 60 g) ve diyetisyen", why: "Hipoalbüminemi saç dökülmesi ve kas kaybının sürdürücüsü." },
        { title: "Depresyon ve kontrasepsiyonun yeniden değerlendirilmesi", why: "RYGB sonrası oral ilaç emilimi değişebilir; kontraseptif etkinlik için oral olmayan yöntemler tartışılır." }
      ],
      pearl: "Bariatrik sonrası B12 eksikliğine benzeyen miyelopatide bakırı ölçün; yüksek doz çinko bakır eksikliğini derinleştirir.",
      pitfall: "Başarısız olan tablet planını hastayı “uyumsuz” diye etiketleyip aynen tekrarlamak."
    }
  ],
  caseStudy: {
    title: "Murat Bey'in Matrisi",
    patient: "47 yaşında erkek, muhasebeci (kurgusal vaka)",
    story: "Murat Bey yoğun dönemlerde günde 12 saat çalışan bir muhasebeci. Son iki yıldır öğleden sonra belirgin yorgunluk, yemek sonrası şişkinlik ve reflü, gece sık uyanma, sırt ve boyun ağrıları ve sinirlilik yaşıyor. Eşi yüksek sesle horladığını ve zaman zaman nefesinin durduğunu söylüyor. İki yılda yaklaşık 9 kg almış. Reflü için bir yıldır PPI kullanıyor.\n\nBabasında 55 yaşında MI ve T2DM var. Çocukluğu ekonomik zorluklar içinde geçmiş. Üniversitede futbol oynuyormuş. İki yıl önce şirketi küçülmüş, iş yükü artmış ve aynı dönemde bir araba kazası geçirmiş; boyun ağrıları o zaman başlamış. O dönemden beri akşamları iki-üç kadeh alkolle “rahatlıyor”.\n\nSabah sadece kahve, öğlen hızlı yemek, akşam geç ve büyük öğün, televizyon karşısında atıştırma. Günde ortalama 3.000 adım. Hedefi: “Kızımın düğününde enerjik olmak.” Değişime hazır oluşu 7/10.",
    questions: [
      { q: "Öyküyü ATM modeline göre düzenleyin.", answer: "Öncüller: babada erken MI ve T2DM, erkek cinsiyet, çocuklukta ekonomik stres. Tetikleyiciler: iş yükünün artması ve araba kazası (iki yıl önce). Sürdürücüler: kronik iş stresi, akşam alkolü, düzensiz ve geç öğünler, hareketsizlik, olası OSA ve bölünmüş uyku, kilo artışı, boyun ağrısıyla hareketten kaçınma, endoskopisiz ve endikasyonu gözden geçirilmemiş PPI." },
      { q: "Matris düğümlerine yerleştirin.", answer: "Sindirim: şişkinlik, reflü, PPI (B12 ve Mg). Enerji: öğleden sonra yorgunluk. İletişim: stres, sinirlilik, bozuk uyku, olası glisemi dalgalanmaları. Taşıma: erken KAH aile öyküsü, kilo, OSA'nın KB ve ritim etkileri. Yapısal: kaza sonrası boyun ve sırt ağrısı. Biyotransformasyon: düzenli alkol. Savunma-onarım: visseral yağlanmaya bağlı düşük dereceli inflamasyon. Merkez: kızının düğünü güçlü motivasyon." },
      { q: "Güvenlik açısından ne değerlendirilmeli?", answer: "Tanıklı apneler ve horlama OSA'yı düşündürür; STOP-BANG ve uyku çalışması. Erken aile öyküsü nedeniyle KB, lipit profili, Lp(a) (bir kez), HbA1c. Bir yılı aşan reflüde PPI endikasyonu; disfaji, kilo kaybı, anemi veya kusma gibi alarm bulguları varsa endoskopi. Göğüs ağrısı olursa acil başvuru. Alkol AUDIT-C ile ölçülür." },
      { q: "Sırala ve Başlat adımlarında ne yaparsınız?", answer: "Sıralama: önce OSA ve kardiyometabolik değerlendirme (güvenlik), sonra PPI endikasyonu (iyatrojenik), sonra alkol (uyku, reflü, kilo ve stresi birlikte besleyen kaldıraç), ardından öğün düzeni ve hareket. Hazır oluşu 7/10 olduğu için 2–3 net adım: protein içeren kahvaltı, akşam yemeğini yatmadan 3 saat önce bitirmek, hafta içi alkolsüz günler, öğle arasında 15 dakika yürüyüş." },
      { q: "İzleme için hangi göstergeleri seçersiniz?", answer: "İşlevsel hedef: düğüne kadar enerji puanı. Doğrulanmış ölçekler: ISI, Epworth, GAD-7/PHQ-9; reflü sıklığı. Davranış: adım sayısı, alkolsüz gün sayısı, akşam yemeği saati. Nesnel: bel çevresi, kilo, ev KB ölçümleri. Laboratuvar: HbA1c ve lipitler 3 ayda. 4 haftalık aralıklarla gözden geçirme." }
    ]
  },
  glossary: [
    { term: "ATM modeli", def: "Öncüller (antecedents), tetikleyiciler (triggers) ve sürdürücüler (mediators) ile öyküyü düzenleme çerçevesi." },
    { term: "Sürdürücü (mediator)", def: "Tabloyu bugün devam ettiren, müdahalenin asıl hedefi olan biyokimyasal, davranışsal, psikososyal veya iyatrojenik etken." },
    { term: "Yaşam çizgisi (timeline)", def: "Yaşam olayları, ilaçlar, enfeksiyonlar ve semptom başlangıçlarının tarih sırasıyla hizalandığı değerlendirme aracı." },
    { term: "Fonksiyonel Tıp Matrisi", def: "Kişiyi merkeze alan, yedi fizyolojik düğüm ve yaşam tarzı tabanından oluşan düzenleme aracı; tanı aracı değildir." },
    { term: "GOTOIT", def: "Topla, Düzenle, Anlat, Sırala, Başlat, İzle adımlarından oluşan klinik süreç." },
    { term: "İlaç uzlaştırması", def: "Hastanın gerçekte kullandığı tüm ilaç ve takviyelerin kayıtlarla karşılaştırılıp endikasyon, doz ve etkileşim açısından gözden geçirilmesi." },
    { term: "STOPP/START ve Beers kriterleri", def: "Yaşlılarda uygunsuz ilaç kullanımını ve eksik tedaviyi saptamaya yönelik kanıta dayalı listeler." },
    { term: "Antikolinerjik yük", def: "Birden çok ilacın antikolinerjik etkilerinin toplamı; düşme, deliryum, kabızlık ve bilişsel gerilemeyle ilişkili." },
    { term: "MSQ", def: "Medical Symptoms Questionnaire; genel semptom yükünü izlemek için kullanılan, psikometrik geçerliliği sınırlı anket." },
    { term: "PHQ-9 / GAD-7 / ISI", def: "Depresyon, anksiyete ve uykusuzluk için doğrulanmış kısa ölçekler." },
    { term: "Kırmızı bayrak", def: "Ciddi bir hastalığa işaret edebilen ve aciliyet düzeyine göre yönlendirme gerektiren bulgu." },
    { term: "Travma bilgili yaklaşım", def: "Güvenlik, seçim, kontrol ve güveni önceleyen; yeniden travmatizasyondan kaçınan klinik iletişim biçimi." },
    { term: "CRAB", def: "Multipl miyelomda hiperkalsemi, böbrek yetmezliği, anemi ve kemik lezyonlarının kısaltması." },
    { term: "Postpartum tiroidit", def: "Doğumdan sonraki ilk yılda görülen, önce tirotoksik sonra hipotiroid fazla seyredebilen otoimmün tiroid iltihabı." }
  ]
});
