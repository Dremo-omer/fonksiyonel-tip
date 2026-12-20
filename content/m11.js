window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m11",
  no: 11,
  title: "Laboratuvar Testlerini Anlamak",
  subtitle: "Referans aralıkları, temel paneller, özel testler ve bir sonuç raporunu adım adım okumak",
  scene: "body",
  objectives: [
    "Referans aralığı, karar sınırı, duyarlılık-özgüllük, ön test olasılığı ve referans değişim değerini (RCV) klinik kararda kullanabilmek",
    "“Fonksiyonel/optimal aralıklar”ın kanıt düzeyini ve aşırı tedavi riskini değerlendirebilmek",
    "Hemogram, demir, B12/folat, D vitamini, lipidler (ApoB, Lp(a)), glisemi, karaciğer, böbrek, tiroid, hs-CRP ve homosisteini tuzaklarıyla yorumlayabilmek",
    "Preanalitik hataları ve analitik interferansları (biotin, makro-enzimler, heterofil antikorlar) tanıyabilmek",
    "Fonksiyonel ve tüketiciye doğrudan testlerin analitik ve klinik geçerliliğini derecelendirebilmek",
    "Bir raporu örüntü, eğilim ve öncelik sırasıyla okuyup eyleme dönüştürebilmek"
  ],
  lessons: [
    {
      id: "m11-l1",
      title: "Bir Test Sonucu Gerçekte Ne Söyler? Referans Aralıkları, Duyarlılık ve Özgüllük",
      minutes: 25,
      scene: "body",
      sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Bütün bir insan bedeni. Bir kan testi bu bütünün yalnızca tek bir anına ve tek bir damla kanına bakar. Sonuçları her zaman kişinin tamamıyla birlikte düşünmeyi unutmayın.",
      blocks: [
        { type: "h", text: "Referans aralığı nasıl oluşturulur?" },
        { type: "steps", items: [{ title: "1. Sağlıklı bir referans grubu seçilir", text: "Laboratuvar veya üretici, bilinen bir hastalığı olmayan, belirli yaş ve cinsiyet özelliklerine sahip gönüllülerden (uluslararası öneriye göre genellikle en az yaklaşık 120 kişi) kan örneği alır." }, { title: "2. Sonuçlar sıralanır", text: "Tüm değerler küçükten büyüğe dizilir." }, { title: "3. Ortadaki %95 alınır", text: "En düşük %2,5 ve en yüksek %2,5 dışarıda bırakılır. Kalan ortadaki %95'lik dilim “referans aralığı” olarak tanımlanır." }, { title: "4. Sonuç", text: "Bu tanım gereği, **tamamen sağlıklı kişilerin yaklaşık 20'de biri** herhangi bir testte aralığın dışında çıkar. Yirmi farklı test istendiğinde, sağlıklı birinin en az bir sonucunun “yıldızlı” gelmesi oldukça olasıdır." }] },
        { type: "callout", tone: "info", title: "Referans aralığı ile karar sınırı aynı şey değildir", text: "Bazı testlerde sınırlar sağlıklı kişilerin dağılımına göre değil, büyük çalışmalarda **hastalık riskine göre** belirlenir. Bunlara **karar sınırı** denir. Örnekler: HbA1c'de %6,5 ve üzeri diyabet tanı ölçütüdür; LDL kolesterol hedefleri kişinin kalp-damar riskine göre değişir; D vitamini için eşikler uzman kuruluşlar arasında tartışmalıdır. Yani raporda yazan aralık her zaman “sağlıklı olmak için hedef” anlamına gelmez." },
        { type: "h", text: "Aralıklar neden laboratuvardan laboratuvara değişir?" },
        { type: "list", items: ["**Farklı cihazlar ve yöntemler:** Aynı kan örneği iki farklı cihazda biraz farklı sonuç verebilir. Bu yüzden takip testlerini mümkünse aynı laboratuvarda yaptırmak karşılaştırmayı kolaylaştırır.", "**Farklı birimler:** Glukoz mg/dL veya mmol/L, D vitamini ng/mL veya nmol/L olarak yazılabilir. Raporun birimine mutlaka bakın.", "**Yaş, cinsiyet, gebelik:** Hemoglobin, ferritin, kreatinin, TSH ve alkalen fosfataz gibi birçok testte aralıklar bu özelliklere göre farklıdır.", "**Biyolojik değişkenlik:** Bir kişinin kendi değerleri de günden güne değişir. Örneğin trigliserid bir önceki akşamki yemekten, CK ağır egzersizden, kreatinin bol et yemekten etkilenebilir."] },
        { type: "h", text: "Duyarlılık ve özgüllük: Testlerin iki karakteri" },
        { type: "table", head: ["Kavram", "Soru", "Günlük dildeki anlamı"], rows: [["Duyarlılık (sensitivite)", "Hastalığı olanların yüzde kaçında test pozitif?", "Hastalığı kaçırmama yeteneği. Yüksekse negatif sonuç hastalığı dışlamada güçlüdür"], ["Özgüllük (spesifite)", "Hastalığı olmayanların yüzde kaçında test negatif?", "Yanlış alarm vermeme yeteneği. Yüksekse pozitif sonuç tanıyı doğrulamada güçlüdür"], ["Yanlış pozitif", "Hasta olmadığı halde test pozitif", "Gereksiz kaygı, ek test, bazen gereksiz tedavi"], ["Yanlış negatif", "Hasta olduğu halde test negatif", "Yanlış güven, gecikmiş tanı"]] },
        { type: "p", text: "Bir sonucun anlamı **ön test olasılığına** bağlıdır. Olabilirlik oranı (LR) bu dönüşümü sayısallaştırır: LR+ = duyarlılık/(1−özgüllük). LR+ >10 veya LR− <0,1 olasılığı belirgin değiştirir; 1–2 arası LR'ler pratikte az şey söyler. Örnek: Prevalansı 1/1000 olan bir hastalıkta %99 duyarlı, %95 özgül test 1000 kişiye uygulanırsa yaklaşık 51 pozitifin yalnızca 1'i gerçek hastadır. Belirtisiz kişide geniş panel, yanlış pozitifler üzerinden **inceleme kaskadı** (ek test, görüntüleme, insidentaloma, kaygı) üretir." },
        { type: "h", text: "İki ölçüm arasındaki fark gerçek mi? Referans değişim değeri" },
        { type: "p", text: "Aynı kişide ardışık sonuçlar analitik ve **biyolojik (kişi içi) değişkenlik** nedeniyle oynar. İki sonuç arasındaki farkın anlamlı olması için **referans değişim değerini (RCV)** aşması gerekir; yaklaşık olarak RCV ≈ 2,77 × √(CVa² + CVi²). Kişi içi değişkenliği yüksek testlerde (TSH, trigliserid, CK, demir, CRP) büyük görünen değişimler gürültü olabilir; düşük olanlarda (HbA1c, kreatinin) küçük değişimler bile anlamlıdır. Ayrıca bazı testlerde kişinin kendi aralığı nüfus aralığından çok dardır (düşük “bireysellik indeksi”): nüfus aralığı içinde kalan ama kişinin bazalinden belirgin sapan kreatinin bu nedenle anlamlı olabilir." },
        { type: "h", text: "“Fonksiyonel” veya “optimal” aralıklar" },
        { type: "p", text: "Fonksiyonel tıp eğitimlerinde sıklıkla laboratuvar referans aralıklarından daha dar “optimal” aralıklar öğretilir: örneğin ferritin için daha yüksek alt sınırlar, TSH için 2,5 üst sınırı, açlık şekeri için daha düşük üst sınırlar. Bu yaklaşımın haklı bir tarafı vardır: Referans aralığı “ortalama nüfusu” yansıtır ve ortalama nüfus her zaman sağlıklı değildir; bazı değerlerde (örneğin açlık şekeri, tansiyon, LDL) riskin referans aralığının içinde bile kademeli arttığı bilinmektedir. Ancak tablonun diğer yüzü de önemlidir." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – Fonksiyonel/optimal aralıklar", text: "“Optimal aralık” tabloları kaynaktan kaynağa farklıdır ve çoğu, büyük sonuç çalışmalarına değil, uzman görüşüne veya klinik deneyime dayanır. Bu aralıklara göre tedavi etmenin (örneğin normal TSH'de tiroid hormonu vermek) belirtileri veya sağlık sonuçlarını iyileştirdiği çoğu durumda gösterilmemiştir; bazen zarar riski taşır. Bu yüzden optimal aralıklar **uluslararası bir uzlaşı değildir**. Makul kullanım: Sınırda bir değeri “dikkat, eğilimi takip et ve yaşam tarzını gözden geçir” işareti olarak görmek; tek başına tanı veya ilaç gerekçesi yapmamak." },
        { type: "callout", tone: "warn", title: "Preanalitik hatalar: sonucun %60–70'i laboratuvar dışında bozulur", text: "Hemoliz (yalancı K, LDH, AST yüksekliği), geç santrifüj (glukozun saatte ~%5–7 düşmesi, K'nın yükselmesi), yumruk sıkma ve turnike süresi (K yüksekliği), EDTA kontaminasyonu (yalancı hiperkalemi + hipokalsemi), yanlış tüp sırası, lipemi ve ikterik örnek. Laboratuvar hatalarının çoğu analiz öncesi aşamadadır. Klinikle uyumsuz tek sonuç, tedaviden önce tekrar ister." },
        { type: "priority", title: "Klinikle uyumsuz bir sonuçta sıralama", items: [{ title: "Hasta güvenliğini tehdit eden kritik değer mi?", why: "Örneğin K >6,5 mmol/L veya Na <120: tekrarla birlikte eşzamanlı klinik değerlendirme (EKG) yapılır, beklenmez." }, { title: "Preanalitik sorunları sorgula", why: "Hemoliz, bekleme, tüp tipi, açlık, saat, egzersiz, akut hastalık." }, { title: "İlaç, takviye ve analitik interferans", why: "Biotin, heterofil antikorlar, makro-prolaktin/makro-CK, paraproteinler; laboratuvarla iletişim." }, { title: "Aynı laboratuvarda ve gerekirse farklı yöntemle tekrar", why: "Gerçek değişim RCV'yi aşmalıdır." }, { title: "Doğrulanırsa hedefli ileri inceleme", why: "Tek bir sapma değil, doğrulanmış ve klinikle uyumlu bulgu üzerine karar verilir." }] }
      ],
      pearls: [
        "Referans aralığı sağlıklıların %95'idir: 20 testlik panelde sağlıklı kişinin en az bir “yıldızı” olma olasılığı yaklaşık %64'tür.",
        "LR+ >10 tanıyı koydurur, LR− <0,1 dışlar; 1–2 arası LR'ler kararı neredeyse değiştirmez.",
        "Ardışık sonuç farkı RCV'yi aşmıyorsa değişim değil gürültüdür; TSH ve trigliseridde %40–50'lik oynama olağandır.",
        "Hemolizli örnekte yüksek K, AST ve LDH'ye güvenme; tedaviden önce tekrar al.",
        "Santrifüj edilmeden bekleyen örnekte glukoz saatte ~%5–7 düşer: “hipoglisemi” laboratuvar artefaktı olabilir.",
        "Belirtisiz kişide geniş panel = insidentaloma kaskadı; her test bir klinik soruya cevap vermeli."
      ],
      quiz: [
        { q: "Belirtisiz 40 yaşında kişiye 20 farklı test içeren “check-up” paneli yapılıyor; tüm testler bağımsız ve sağlıklı kişi. En az bir sonucun aralık dışında çıkma olasılığı yaklaşık nedir?", options: ["%5", "%20", "%64", "%100"], answer: 2, explain: "1 − 0,95²⁰ ≈ 0,64. Bu, “yıldızlı” bir sonucun tek başına hastalık anlamına gelmediğinin matematiksel gerekçesidir." },
        { q: "Ayaktan hastada K 6,4 mmol/L; EKG normal, böbrek işlevi normal, ilaç yok. Örnek kliniğe 4 saat sonra ulaşmış ve hafif hemolizli. En doğru adım?", options: ["Acil hiperkalemi tedavisi", "Uygun teknikle (turnikesiz/yumruk sıkmadan, hemen santrifüj) tekrar ölçüm", "Potasyum kısıtlı diyet", "Diüretik başlamak"], answer: 1, explain: "Hemoliz, geç santrifüj ve yumruk sıkma yalancı hiperkalemi yapar. EKG değişikliği veya risk varsa tekrarla eşzamanlı izlem yapılır." },
        { q: "TSH 3 ay arayla 2,1'den 3,0 mIU/L'ye çıkmış; hasta “tiroidim kötüleşiyor” diyor. En doğru yorum?", options: ["Belirgin kötüleşme; tedavi gerekir", "Fark TSH'nin kişi içi değişkenliği ve RCV sınırları içinde; anlamlı değişim değildir", "Laboratuvar hatası kesin", "rT3 ölçülmeli"], answer: 1, explain: "TSH'nin kişi içi değişkenliği yüksektir; yaklaşık %40–50'nin altındaki değişimler genellikle gerçek değişim sayılmaz." },
        { q: "Duyarlılığı %98 olan bir testin negatif sonucu, ön test olasılığı düşük bir hastada ne sağlar?", options: ["Hastalığı doğrular", "Hastalığı güçlü biçimde dışlar", "Hiçbir bilgi vermez", "Yanlış pozitif olduğunu gösterir"], answer: 1, explain: "Yüksek duyarlılık düşük LR− demektir; düşük ön test olasılığıyla birleşince negatif sonuç hastalığı pratikte dışlar." },
        { type: "order", q: "Klinikle uyumsuz bir laboratuvar sonucunda yaklaşım sırasını kurun.", items: ["Kritik değer mi, hasta güvenliği tehdit altında mı?", "Preanalitik sorunları sorgula", "İlaç, takviye ve analitik interferansı değerlendir", "Aynı laboratuvarda veya farklı yöntemle tekrar et", "Doğrulanırsa hedefli ileri inceleme"], explain: "Güvenlik önce; sonra en sık hata kaynağı olan preanalitik aşama, ardından interferans ve doğrulama." }
      ]
    },
    {
      id: "m11-l2",
      title: "Kan Sayımı, Demir, B12, Folat ve D Vitamini",
      minutes: 30,
      scene: "cell",
      sceneState: "overview",
      sceneCaption: "Ne görüyorsunuz: Bir insan hücresi. Kan sayımı kandaki hücrelerin sayısını ve boyutunu ölçer; demir, B12 ve folat ise bu hücrelerin yapımı için gereken hammaddelerdir.",
      blocks: [
        { type: "h", text: "Tam kan sayımı (hemogram)" },
        { type: "table", head: ["Parametre", "Ne anlatır?", "Tipik yetişkin aralığı (yaklaşık)"], rows: [["Hemoglobin (HGB)", "Oksijen taşıyan protein; anemi tanısının temeli", "Kadın yaklaşık 12–16 g/dL; erkek yaklaşık 13,5–17,5 g/dL"], ["MCV", "Kırmızı kan hücresinin ortalama boyutu", "Yaklaşık 80–100 fL. Düşükse demir eksikliği veya talasemi taşıyıcılığı; yüksekse B12/folat eksikliği, alkol, tiroid, karaciğer düşünülür"], ["RDW", "Kırmızı hücrelerin boyut çeşitliliği", "Yaklaşık %11,5–14,5. Erken demir eksikliğinde yükselebilir"], ["Lökosit (WBC)", "Beyaz kan hücreleri; enfeksiyon, iltihap, kan hastalıkları", "Yaklaşık 4.000–10.000 /µL"], ["Trombosit (PLT)", "Pıhtılaşma hücreleri", "Yaklaşık 150.000–400.000 /µL"]] },
        { type: "callout", tone: "info", title: "Talasemi taşıyıcılığı ve demir eksikliği ayrımı", text: "Türkiye'de beta talasemi taşıyıcılığı bölgeye göre yaklaşık %2–10 arasındadır. Taşıyıcıda MCV ve MCH belirgin düşük, eritrosit sayısı normal veya yüksek, RDW genellikle normal, ferritin normaldir. **Mentzer indeksi** (MCV/RBC [milyon/µL]) <13 taşıyıcılığı, >13 demir eksikliğini destekler (kesin değildir). Tanı hemoglobin analizi (HPLC/elektroforez) ile konur: **HbA2 >%3,5**. Tuzak: Eşlik eden demir eksikliği HbA2'yi düşürerek taşıyıcılığı maskeleyebilir; ikisi birlikteyse önce demir yerine konur, sonra HbA2 tekrarlanır. Alfa talasemi taşıyıcılığında HbA2 normaldir. Gebelikte taşıyıcılık saptanınca eş taraması yapılır." },
        { type: "h", text: "Demir paneli ve ferritin" },
        { type: "steps", items: [{ title: "Ferritin", text: "Depo demirin en iyi göstergesidir. Ferritin **<30 ng/mL** demir eksikliğini güçlü destekler (<15 neredeyse kesin). **Akut faz reaktanıdır**: CRP yüksek, kronik böbrek hastalığı, MASLD veya alkolde ferritin <100 ng/mL ve TSAT <%20 birlikte demir eksikliğini düşündürür." }, { title: "Transferrin satürasyonu (TSAT)", text: "Serum demiri / TDBK. <%20 demir kısıtlı eritropoez; tekrarlayan açlık ölçümünde >%45 hemokromatoz açısından HFE genotipi gerektirir. Serum demiri tek başına yorumlanmaz (gün içi ve yemekle değişir)." }, { title: "Oral demir dozlama", text: "Tek doz demir hepsidini ~24 saat yükseltir; **gün aşırı tek doz** (ör. 60–120 mg elementer demir) emilimi artırır ve gastrointestinal yan etkiyi azaltır. Çay, kahve, kalsiyum ve PPI emilimi azaltır; C vitamini artırır. Yanıt: 2–4 haftada Hb'de ~1 g/dL artış." }, { title: "IV demir endikasyonları", text: "Oral intolerans/yanıtsızlık, malabsorpsiyon (çölyak, bariatrik cerrahi, atrofik gastrit), süren kayıp, gebeliğin ikinci-üçüncü trimesteri, KBH ve kalp yetmezliği." }, { title: "Nedeni araştır", text: "Demir eksikliği bulgudur, tanı değil. Erkekte ve postmenopozal kadında gastrointestinal inceleme (endoskopi/kolonoskopi) ve çölyak serolojisi; premenopozal kadında menstrüel kayıp sorgusu, gerekirse yine GİS incelemesi." }] },
        { type: "h", text: "B12 vitamini ve folat" },
        { type: "list", items: ["**B12 aralığı:** ~200–900 pg/mL. **Gri bölge** (~200–350 pg/mL) ve klinik şüphede fonksiyonel belirteçler: **MMA** (B12'ye özgü) ve homosistein (folat, B6, böbrek ve hipotiroidide de yükselir). Holotranskobalamin (aktif B12) erken eksikliği gösterebilir.", "**MMA tuzağı:** Böbrek yetmezliğinde, yaşlılarda ve bazı bağırsak bakteri aşırı çoğalmalarında MMA B12'den bağımsız yükselir; eGFR düşükken yüksek MMA tek başına eksiklik kanıtı değildir.", "**Yalancı normal B12:** Pernisiyöz anemide intrinsik faktör antikorları bazı [[immunoassay]]'lerde B12'yi yanlış normal/yüksek gösterebilir. Klinik şüphe güçlüyse (nöropati, makrositoz, otoimmünite) normal B12 tanıyı dışlamaz: intrinsik faktör antikoru, MMA, gastrin.", "**Yüksek B12:** Takviye dışında karaciğer hastalığı, miyeloproliferatif hastalıklar ve bazı kanserlerle ilişkilidir; açıklanamayan belirgin yükseklik araştırılır.", "**Risk grupları:** Metformin (yıllık ölçüm önerilir), uzun süreli PPI/H2 bloker, vegan beslenme, >65 yaş, atrofik gastrit, bariatrik cerrahi, çölyak, nitröz oksit kullanımı.", "**Folat tuzağı:** B12 eksikliğinde yüksek doz folik asit hematolojik tabloyu düzeltip nörolojik hasarı ilerletebilir; tedavi öncesi ikisi birlikte değerlendirilir."] },
        { type: "h", text: "D vitamini (25-hidroksi D vitamini)" },
        { type: "p", text: "Ölçülen form **25(OH)D**'dir; 1,25(OH)₂D yalnızca hiperkalsemi, granülomatöz hastalık ve böbrek-paratiroid sorunlarında anlamlıdır. Eşikler tartışmalıdır: Kemik sağlığı için 20 ng/mL (50 nmol/L) çoğu kişi için yeterli kabul edilir; bazı kuruluşlar risk gruplarında 30 ng/mL önerir. 2024 [[Endocrine Society]] kılavuzu, 75 yaş altındaki sağlıklı erişkinlerde rutin 25(OH)D taramasını önermez. <12 ng/mL belirgin eksikliktir; ALP ve PTH yüksekse osteomalazi düşünülür. >100–150 ng/mL hiperkalsemi ve böbrek hasarı riski taşır; zehirlenme neredeyse her zaman yüksek doz takviyeyle olur." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Orta düzey kanıt – D vitamini takviyesi", text: "Eksiklikte düzeltme kemik için gereklidir. Ancak düzeyi yeterli kişilerde büyük RKÇ'ler (ör. VITAL) rutin takviyenin kanser, kardiyovasküler olay veya kırığı azaltmadığını göstermiştir. Yıllık tek mega doz (ör. 500.000 IU) yaşlılarda düşme ve kırığı artırmıştır; günlük veya haftalık dozlama tercih edilir." },
        { type: "priority", title: "Mikrositer anemide sıralama", items: [{ title: "Ferritin ve CRP (gerekirse TSAT)", why: "Demir eksikliği en sık nedendir; inflamasyonda ferritin eşiği yükselir." }, { title: "Ferritin düşükse nedeni bul", why: "Menstrüel kayıp, GİS kanaması, çölyak, beslenme; erkek ve postmenopozal kadında endoskopik inceleme." }, { title: "Ferritin normalse Mentzer ve hemoglobin analizi", why: "Talasemi taşıyıcılığı demirle tedavi edilmez; gebelikte eş taraması gerekir." }, { title: "Her ikisi birlikteyse önce demir, sonra HbA2 tekrarı", why: "Demir eksikliği HbA2'yi düşürüp beta taşıyıcılığı maskeleyebilir." }, { title: "Kronik inflamasyon anemisi ve nadir nedenler", why: "Kronik hastalık, sideroblastik anemi, kurşun maruziyeti." }] }
      ],
      pearls: [
        "Ferritin <30 ng/mL demir eksikliği; CRP yüksekse ferritin <100 + TSAT <%20 de eksikliktir.",
        "MCV/RBC <13 ve ferritin normal: demir değil hemoglobin analizi; HbA2 >%3,5 beta talasemi taşıyıcılığı.",
        "Demir eksikliği HbA2'yi düşürür: önce demiri tamamla, sonra taşıyıcılığı yeniden değerlendir.",
        "Gün aşırı tek doz oral demir, günlük bölünmüş dozdan daha iyi emilir ve tolere edilir.",
        "eGFR düşükken yüksek MMA B12 eksikliğini kanıtlamaz; böbrek yetmezliği MMA'yı tek başına yükseltir.",
        "Nöropati + makrositoz + otoimmünite varken “normal” B12 pernisiyöz anemiyi dışlamaz."
      ],
      quiz: [
        { q: "19 yaşında, 10 haftalık gebe; 6 aydır demir kullanıyor ama Hb 10,6 g/dL, MCV 63 fL, RBC 5,6 milyon/µL, ferritin 85 ng/mL. En doğru adım?", options: ["Demir dozunu artırmak", "IV demir", "Demiri kesip hemoglobin analizi (HbA2) ve eşin taşıyıcılık taraması", "B12 başlamak"], answer: 2, explain: "Mentzer 11 ve normal ferritin talasemi taşıyıcılığını düşündürür. Gereksiz demir yük oluşturur; eş de taşıyıcıysa prenatal tanı danışmanlığı gerekir." },
        { q: "Romatoid artritli 50 yaşında kadın: Hb 10,2 g/dL, CRP 28 mg/L, ferritin 70 ng/mL, TSAT %11. Yorum?", options: ["Demir eksikliği dışlanır", "İnflamasyon varlığında ferritin <100 ve TSAT <%20 eşlik eden demir eksikliğini düşündürür", "Hemokromatoz", "Talasemi"], answer: 1, explain: "Ferritin akut faz reaktanıdır; inflamasyonda eşik 100 ng/mL'ye kadar çıkar. Neden (NSAİİ'ye bağlı GİS kaybı dahil) araştırılır." },
        { q: "Tip 2 diyabetli, eGFR 32 olan 80 yaşında kadında B12 340 pg/mL, MMA hafif yüksek, nöropati var. En doğru yorum?", options: ["Kesin B12 eksikliği", "MMA böbrek yetmezliğinde de yükselir; holotranskobalamin ve klinik bağlamla birlikte yorumlanır, düşük riskli B12 denemesi tartışılabilir", "B12 yüksek, nöropati diyabetiktir, başka bir şey gerekmez", "Folik asit başlamak"], answer: 1, explain: "MMA'nın özgüllüğü böbrek yetmezliğinde azalır. Metformin kullanımı varsa risk artar; B12 replasmanı güvenlidir ama tanı belirsizliği kayda geçirilir." },
        { q: "Yaşlı hastaya yılda bir kez 500.000 IU D vitamini önerilmiş. Kanıt ne gösteriyor?", options: ["Kırıkları en etkili önleyen yöntemdir", "Yıllık mega doz yaşlılarda düşme ve kırık artışıyla ilişkilendirilmiştir; günlük/haftalık dozlama tercih edilir", "Etkisi yoktur ama zararsızdır", "Kanseri önler"], answer: 1, explain: "Aralıklı çok yüksek dozlarda düşme ve kırık artışı gösterilmiştir; fizyolojik günlük doz daha güvenlidir." },
        { type: "order", q: "Mikrositer anemide değerlendirme sırasını kurun.", items: ["Ferritin ve CRP", "Ferritin düşükse kaybın nedenini bul", "Ferritin normalse Mentzer ve hemoglobin analizi", "İkisi birlikteyse demirden sonra HbA2 tekrarı", "İnflamasyon anemisi ve nadir nedenler"], explain: "En sık ve en kolay tanınan nedenden başlanır; talasemi taşıyıcılığı demir eksikliğiyle maskelenebileceği için sıra önemlidir." }
      ]
    },
    {
      id: "m11-l3",
      title: "Metabolik ve Kalp-Damar Testleri: Lipid Paneli, ApoB, Lp(a), HbA1c ve İnsülin",
      minutes: 30,
      scene: "body",
      sceneState: "heart",
      sceneCaption: "Ne görüyorsunuz: Kalp ve damarlar vurgulanmış. Kandaki yağ taşıyan parçacıklar damar duvarına girip birikerek plak oluşturabilir. Bu dersteki testler bu riski ölçmeye çalışır.",
      blocks: [
        { type: "h", text: "Standart lipid paneli" },
        { type: "table", head: ["Test", "Ne anlatır?", "Genel yetişkin değerlendirmesi (yaklaşık)"], rows: [["Total kolesterol", "Tüm lipoproteinlerdeki kolesterolün toplamı", "200 mg/dL altı istenen düzey olarak kabul edilir; tek başına az bilgi verir"], ["LDL kolesterol", "Damar duvarına kolesterol taşıyan ana parçacıkların kolesterol yükü", "Hedef kişinin riskine göre değişir: düşük riskte genellikle 116 altı, yüksek riskte 70 veya 55 mg/dL altı hedeflenebilir"], ["HDL kolesterol", "Kolesterolün geri taşınmasına katılan parçacıklar", "Kadınlarda yaklaşık 50, erkeklerde 40 mg/dL altı düşük kabul edilir; çok yüksek HDL her zaman koruyucu değildir"], ["Trigliserid", "Kandaki yağ; şeker ve alkol alımı, insülin direnciyle yükselir", "Açlıkta 150 mg/dL altı istenen düzey; çok yüksek değerler (örneğin 500 üzeri) pankreatit riski taşır"]] },
        { type: "p", text: "**Non-HDL kolesterol** (total − HDL) tüm aterojenik parçacıkların kolesterolüdür ve açlık gerektirmez; trigliserid yüksekken LDL'den iyi risk göstergesidir. Hesaplanan LDL (Friedewald) trigliserid >400 mg/dL'de ve çok düşük LDL'de güvenilmez: Martin/[[Hopkins]] veya doğrudan LDL kullanılır. LDL ≥190 mg/dL'de **ailesel hiperkolesterolemi** (DLCN skoru, aile taraması) düşünülür. İkincil nedenler tedaviden önce dışlanır: hipotiroidi, nefrotik sendrom, kolestaz, ilaçlar (glukokortikoid, retinoid, siklosporin, bazı antipsikotikler), anabolik steroidler (HDL'yi belirgin düşürür)." },
        { type: "h", text: "ApoB: Parçacık sayısını saymak" },
        { type: "p", text: "Plak oluşumunda asıl önemli olan, damar duvarına giren **parçacıkların sayısıdır**. Her LDL, VLDL ve Lp(a) parçacığının yüzeyinde **tam bir tane apolipoprotein B (ApoB)** bulunur. Bu yüzden ApoB ölçmek, plak yapabilen parçacıkları tek tek saymak gibidir. Benzetme: LDL kolesterol, kamyonlardaki toplam yükü; ApoB ise yoldaki kamyon sayısını ölçer. Trafik kazası riskini kamyon sayısı belirler. İnsülin direnci, tip 2 diyabet ve yüksek trigliseridde LDL kolesterol normal görünürken parçacık sayısı yüksek olabilir; bu uyumsuzluğu ApoB yakalar." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Güçlü kanıt – ApoB", text: "Avrupa Kardiyoloji Derneği kılavuzları ApoB'yi özellikle yüksek trigliserid, diyabet, obezite veya çok düşük LDL değerleri olan kişilerde risk değerlendirmesi için önerir ve LDL kolesterolden daha doğru bir risk göstergesi olarak kabul eder. ApoB ölçümü Türkiye'de birçok laboratuvarda yapılabilmektedir." },
        { type: "h", text: "Lp(a): Genetik kalp riski" },
        { type: "list", items: ["**Biyoloji:** Lp(a) = apo(a) bağlı LDL benzeri parçacık; düzeyi yaklaşık %80–90 genetik ve yaşam boyu sabittir. Aterotromboz ve aort kapak darlığı için bağımsız risk etkenidir.", "**Kimde, ne zaman:** Avrupa kılavuzları her erişkinde yaşamda en az bir kez ölçümü önerir; özellikle erken KVH öyküsü, ailesel hiperkolesterolemi, tekrarlayan olay ve statine rağmen ilerleyen hastalıkta.", "**Birimler:** mg/dL (kütle) ve nmol/L (parçacık) arasında sabit dönüşüm katsayısı yoktur. Kabaca ≥50 mg/dL veya ≥105–125 nmol/L risk artışı; >180 mg/dL (~>430 nmol/L) ailesel hiperkolesterolemi düzeyinde risk.", "**LDL “normal” olabilir:** Standart LDL ölçümü Lp(a) kolesterolünü de içerir; normal LDL yüksek Lp(a)'yı dışlamaz.", "**Yönetim:** Diyet ve egzersiz Lp(a)'yı belirgin değiştirmez; statinler hafif yükseltebilir. Yüksek Lp(a) toplam riski yükseltir: LDL/ApoB hedefleri sıkılaştırılır, TA, sigara, glukoz sıkı kontrol edilir; ara riskte koroner kalsiyum skoru karar verdirebilir. Lp(a)'yı spesifik düşüren ilaçlar faz 3 çalışmalardadır. Birinci derece akrabalar taranır."] },
        { type: "h", text: "Kan şekeri ve insülin" },
        { type: "table", head: ["Test", "Normal", "Prediyabet", "Diyabet"], rows: [["Açlık plazma glukozu", "100 mg/dL altı", "100–125 mg/dL", "126 mg/dL ve üzeri (tekrarlanarak)"], ["HbA1c", "%5,7 altı", "%5,7–6,4", "%6,5 ve üzeri"], ["75 g OGTT 2. saat", "140 mg/dL altı", "140–199 mg/dL", "200 mg/dL ve üzeri"]] },
        { type: "p", text: "**HbA1c** son 2–3 ayın ortalamasıdır ve eritrosit ömrüne bağlıdır. **Yanlış yüksek:** demir eksikliği, B12/folat eksikliği, splenektomi. **Yanlış düşük:** hemoliz, yakın kan kaybı/transfüzyon, demir veya EPO tedavisi başlangıcı, gebelik, ileri KBH, bazı hemoglobin varyantları (yönteme bağlı). Bu durumlarda glukoz ölçümleri, fruktozamin veya sürekli glukoz izlemi kullanılır. **Açlık insülini ve HOMA-IR** erken insülin direncinin ipucudur ama insülin ölçümü standart değildir ve evrensel eşik yoktur; pratik göstergeler: bel çevresi, TG/HDL oranı (mg/dL'de yaklaşık >3), MASLD, TA." },
        { type: "priority", title: "Ailede erken KVH olan hastada lipid değerlendirme sırası", items: [{ title: "İkincil nedenleri dışla", why: "TSH, glukoz, böbrek (proteinüri), karaciğer, ilaç ve anabolik steroid sorgusu." }, { title: "Non-HDL ve ApoB ile aterojenik yükü ölç", why: "Özellikle TG yüksek, diyabet veya obezitede LDL kolesterol parçacık sayısını küçümser." }, { title: "Lp(a)'yı bir kez ölç", why: "Normal LDL'li erken KVH ailelerinde en sık gözden kaçan risk." }, { title: "Toplam riski hesapla; ara riskte koroner kalsiyum skoru", why: "Tedavi yoğunluğunu tek bir değer değil, toplam risk belirler." }, { title: "Yaşam tarzı + gerekiyorsa lipid düşürücü tedavi; aile taraması", why: "LDL ≥190 veya yüksek Lp(a)'da birinci derece akrabalar test edilir." }] }
      ],
      pearls: [
        "Normal LDL yüksek Lp(a)'yı dışlamaz; erken KVH öyküsünde Lp(a) yaşamda bir kez ölçülür.",
        "Lp(a) mg/dL ile nmol/L arasında sabit dönüşüm yoktur; raporun birimine bak.",
        "TG >400 mg/dL'de Friedewald LDL geçersiz; non-HDL veya ApoB kullan.",
        "Demir eksikliği HbA1c'yi yanlış yükseltir; hemoliz, transfüzyon ve gebelik yanlış düşürür.",
        "LDL ≥190 mg/dL: önce ikincil nedenler, sonra ailesel hiperkolesterolemi ve aile taraması.",
        "Vücut geliştiricide HDL 20'ler: anabolik steroid kullanımını sor."
      ],
      quiz: [
        { q: "41 yaşında erkek; babası 49 yaşında MI geçirmiş. LDL 112 mg/dL, HDL 48, TG 110; Lp(a) 210 nmol/L. En doğru yorum?", options: ["LDL normal, risk düşük", "Yüksek Lp(a) bağımsız genetik risk; toplam riske göre LDL/ApoB hedefleri sıkılaştırılır ve aile taranır", "Diyetle Lp(a) düşürülür", "Lp(a) yıllık izlenmeli"], answer: 1, explain: "Lp(a) yaşam boyu sabittir ve yaşam tarzıyla belirgin değişmez; değiştirilebilir riskler daha sıkı yönetilir." },
        { q: "TG 520 mg/dL olan hastanın raporunda Friedewald formülüyle hesaplanmış LDL 78 mg/dL yazıyor. Doğru yaklaşım?", options: ["LDL hedefte, tedavi gerekmez", "Hesaplama bu TG'de geçersizdir; non-HDL/ApoB veya doğrudan LDL kullanılır, TG nedenleri araştırılır", "Açlık gerekmez, sonuç kesindir", "Yalnızca HDL'ye bakılır"], answer: 1, explain: "Friedewald TG >400 mg/dL'de geçersizdir. Ayrıca TG >500–880 mg/dL pankreatit riski taşır." },
        { q: "Ağır demir eksikliği anemisi olan, diyabeti olmayan hastada HbA1c %6,6 çıkıyor; açlık glukozu 92 mg/dL. Yorum?", options: ["Diyabet tanısı", "Demir eksikliği HbA1c'yi yanlış yükseltebilir; demir tedavisi sonrası veya glukoz temelli testlerle yeniden değerlendirme", "Prediyabet", "Hemoliz"], answer: 1, explain: "Demir eksikliğinde eritrositler daha yaşlıdır; glikasyon artar. Tanı tek bir uyumsuz HbA1c ile konmaz." },
        { q: "Tip 2 diyabetli, LDL 96 mg/dL, TG 280, HDL 34 olan hastada hangi test risk açısından en çok ek bilgi sağlar?", options: ["Total kolesterol", "ApoB veya non-HDL kolesterol", "HDL alt fraksiyonları", "Homosistein"], answer: 1, explain: "İnsülin dirençli dislipidemide küçük-yoğun LDL parçacıkları çoğalır; ApoB parçacık sayısını yakalar." },
        { type: "order", q: "Ailede erken KVH olan hastada lipid değerlendirme sırasını kurun.", items: ["İkincil nedenleri dışla", "Non-HDL ve ApoB ile aterojenik yükü ölç", "Lp(a)'yı bir kez ölç", "Toplam riski hesapla, gerekirse koroner kalsiyum skoru", "Tedavi ve aile taraması"], explain: "Önce düzeltilebilir ikincil nedenler, sonra parçacık yükü ve genetik risk, en son tedavi yoğunluğu kararı." }
      ]
    },
    {
      id: "m11-l4",
      title: "Karaciğer, Böbrek, Tiroid, hs-CRP, Homosistein ve Teste Doğru Hazırlanmak",
      minutes: 35,
      scene: "body",
      sceneState: "liver",
      sceneCaption: "Ne görüyorsunuz: Karaciğer vurgulanmış. Karaciğer testleri bu organdaki hücre hasarını, safra akışını ve yapım kapasitesini ayrı ayrı gösterir.",
      blocks: [
        { type: "h", text: "Karaciğer testleri" },
        { type: "table", head: ["Test", "Ne gösterir?", "Tipik aralık ve notlar (yaklaşık)"], rows: [["ALT", "Karaciğer hücresi hasarı; en karaciğere özgü enzim", "Üst sınır laboratuvara göre yaklaşık 33–55 U/L. Karaciğer yağlanmasında sık hafif yükselir"], ["AST", "Karaciğer, kas ve kalpte bulunur", "Ağır egzersiz sonrası kas kaynaklı yükselebilir; AST'nin ALT'den belirgin yüksek olması alkol açısından düşündürücü olabilir"], ["GGT", "Safra yolları; alkol ve bazı ilaçlarla yükselir", "Kadınlarda üst sınır yaklaşık 40 U/L civarı"], ["ALP", "Safra yolları ve kemik", "Kemik büyümesi, kemik hastalıkları ve gebelikte de yükselir"], ["Bilirubin, albümin, INR", "Safra boşaltımı ve karaciğerin yapım kapasitesi", "Gilbert sendromunda indirekt bilirubin açlık ve stresle hafif yükselir; zararsızdır"]] },
        { type: "p", text: "Hafif ALT yüksekliğinin en sık nedeni **MASLD**'dir (metabolik işlev bozukluğuyla ilişkili steatotik karaciğer hastalığı); ancak MASLD'de enzimler normal de olabilir. Fibrozis riski **FIB-4** ile sınıflandırılır: <1,3 düşük risk, >2,67 yüksek risk (65 yaş üstünde alt eşik 2,0); ara değerde elastografi. **Kas kaynağı:** ALT ve özellikle AST iskelet kasında da bulunur; ağır egzersiz, rabdomiyoliz ve miyopatide yükselir. AST > ALT + normal GGT + yüksek CK kas kaynağını düşündürür. Bitkisel ürünler (ashwagandha, yeşil çay özütü, karayılan otu), anabolik steroidler, yüksek doz parasetamol, statinler ve izoniazid ilaçla ilişkili karaciğer hasarının sık nedenleridir." },
        { type: "h", text: "Böbrek testleri" },
        { type: "list", items: ["**Kreatinin** kas kütlesi, et tüketimi ve kreatin takviyesinden etkilenir; kaslı kişide eGFR yanıltıcı düşük, sarkopenik yaşlıda yanıltıcı yüksek olabilir.", "**eGFR** <60 mL/dk/1,73 m² ve/veya albüminüri >3 ay: KBH. Akut değişimde (kreatinin hızla yükselirken) eGFR formülleri geçersizdir.", "**Sistatin C:** kas kütlesinden bağımsızdır; kreatinin-sistatin C birleşik eGFR en doğru tahmindir. Glukokortikoid ve tiroid hastalığı sistatin C'yi etkiler.", "**İdrar albümin/kreatinin oranı (UACR):** ≥30 mg/g anlamlı albüminüri; diyabet ve hipertansiyonda yıllık. Yoğun egzersiz, ateş ve idrar yolu enfeksiyonu yalancı yükseklik yapar.", "**İlaç ve takviye güvenliği:** Magnezyum, potasyum, metformin (eGFR <30'da kontrendike), bifosfonat ve NSAİİ dozları böbrek işlevine göre ayarlanır."] },
        { type: "h", text: "Tiroid paneli: Kısa hatırlatma" },
        { type: "p", text: "Modül 10'daki ayrıntılara ek olarak laboratuvar açısından: TSH tek başına tarama ve izlem testidir; santral hipotiroidi, levotiroksin dozunun yeni değiştiği dönem ve ağır hastalıkta sT4 gerekir. Rutin rT3 önerilmez. Klinikle uyumsuz tiroid sonucunda biotin, heterofil antikorlar ve makro-TSH düşünülür." },
        { type: "h", text: "hs-CRP ve homosistein" },
        { type: "table", head: ["Belirteç / tuzak", "Ne anlatır?", "Yorum ve sınırlılıklar"], rows: [["hs-CRP", "Düşük dereceli sistemik inflamasyon", "<1 mg/L düşük, 1–3 orta, >3 yüksek kardiyovasküler risk; >10 mg/L akut olay, 2–3 hafta sonra tekrarla. İki ölçümün ortalaması daha güvenilirdir"], ["Homosistein", "Metil döngüsü ara ürünü; B12, folat, B6, böbrek ve tiroid durumu", "Üst sınır ~15 µmol/L. Eksiklik ipucu olarak değerli; B vitaminiyle düşürmek MI'yi önlememiştir"], ["Makroprolaktin", "Prolaktinin IgG'ye bağlı, biyolojik olarak inaktif büyük formu", "Belirtisiz hafif prolaktin yüksekliğinde PEG çöktürmesi ile aranır; gereksiz MR ve kabergolini önler"], ["Makro-CK", "CK'nın immünoglobulinle kompleks oluşturması", "Belirtisiz, kalıcı ve stabil CK yüksekliği; CK-MB oranı yanıltıcı yüksek çıkabilir. Elektroforezle doğrulanır"], ["Makro-AST", "AST-immünoglobulin kompleksi", "Diğer karaciğer testleri normal, izole kalıcı AST yüksekliği"]] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Orta düzey kanıt (risk göstergesi) / Zayıf kanıt (hedef olarak düşürmek)", text: "Yüksek homosistein, gözlemsel çalışmalarda kalp-damar hastalığı ve demansla ilişkilidir ve B12 veya folat eksikliğini ortaya çıkarmada yararlıdır. Ancak B vitamini takviyesiyle homosisteini düşüren büyük randomize çalışmalar, kalp krizini önlemede genel olarak fayda göstermemiştir (inme açısından bazı çalışmalarda küçük olası fayda tartışılmaktadır). Yani homosistein bir **ipucudur**; düşürmek tek başına kalp hastalığını önleme garantisi değildir. hs-CRP de benzer şekilde riski sınıflandırmaya yardımcı olur, ancak tek başına tedavi hedefi değildir." },
        { type: "h", text: "Teste hazırlık: Sonucu bozan küçük ayrıntılar" },
        { type: "steps", items: [{ title: "Açlık", text: "Glukoz, insülin ve HOMA-IR için 8–12 saat açlık. Lipidlerde açlık genellikle gerekmez; TG >400 mg/dL ise açlık tekrarı. Uzun açlık (ör. Ramazan) bilirubini (Gilbert), ketonları ve ürik asidi yükseltir." }, { title: "Saat", text: "Kortizol, testosteron ve demir sabah alınır; takipler aynı saatte yapılır." }, { title: "Biotin", text: "≥5 mg/gün biotin streptavidin-biotin [[immunoassay]]'lerini bozar (TSH, sT4, troponin, PTH, hCG, bazı hormonlar). Genellikle en az 2–3 gün, yüksek dozda 1 hafta ara; laboratuvara bildirilir." }, { title: "Egzersiz, alkol, kreatin", text: "48–72 saat içindeki ağır egzersiz CK, AST, ALT ve kreatinini; alkol TG ve GGT'yi; kreatin takviyesi kreatinini yükseltir." }, { title: "İlaçlar", text: "Levotiroksin test sabahı alınırsa sT4 geçici yükselir. Demir takviyesi serum demirini, OKS kortizol ve SHBG'yi, PPI kromogranin A ve gastrini yükseltir." }, { title: "Akut hastalık", text: "Enfeksiyonda CRP, ferritin, lökosit, trombosit ve tiroid testleri geçici değişir; rutin testler iyileşmeden 2–4 hafta sonra." }] },
        { type: "priority", title: "Hafif ALT yüksekliğinde sıralama", items: [{ title: "Alkol, ilaç, takviye ve anabolik steroid sorgusu", why: "En sık, en hızlı düzeltilebilen nedenler." }, { title: "Tekrar ölçüm ve CK", why: "Son 72 saatte ağır egzersiz veya yüksek CK kas kaynağını gösterir; AST/ALT oranı ve GGT yardımcıdır." }, { title: "Viral hepatit serolojisi ve demir paneli", why: "HBsAg, anti-HCV; ferritin + TSAT ile hemokromatoz." }, { title: "Ultrason ve FIB-4", why: "MASLD tanısı ve fibrozis riski; ara değerde elastografi." }, { title: "Nadir nedenler", why: "Otoimmün hepatit, çölyak, [[Wilson]] (40 yaş altı), alfa-1 antitripsin, tiroid ve adrenal hastalık." }] }
      ],
      pearls: [
        "AST > ALT + normal GGT + yüksek CK = karaciğer değil kas; ağır egzersizden 72 saat sonra tekrarla.",
        "FIB-4 <1,3 düşük, >2,67 yüksek fibrozis riski; 65 yaş üstünde alt eşik 2,0.",
        "Kaslı ve kreatin kullanan kişide düşük eGFR'yi sistatin C ile doğrula.",
        "Belirtisiz hafif prolaktin yüksekliğinde MR'den önce makroprolaktin (PEG çöktürmesi).",
        "Belirtisiz, kalıcı ve stabil CK yüksekliği: makro-CK veya ırk/kas kütlesine bağlı yüksek bazal olabilir.",
        "Uzun açlık (Ramazan dahil) indirekt bilirubini yükseltir: Gilbert'i hastalık sanma."
      ],
      quiz: [
        { q: "27 yaşında vücut geliştirici: ALT 88, AST 140 U/L, GGT 18 U/L, CK 9800 U/L; kreatinin 1,4 mg/dL, kreatin kullanıyor; dün bacak antrenmanı yapmış. En olası açıklama ve adım?", options: ["Akut hepatit; biyopsi", "Egzersize bağlı kas hasarı; 7 gün dinlenme sonrası CK, transaminaz ve kreatinin (gerekirse sistatin C) tekrarı, hidrasyon", "Kronik böbrek hastalığı", "Siroz"], answer: 1, explain: "Kas kaynaklı AST/ALT ve CK yüksekliği, normal GGT ve kreatin etkisi tipiktir. Koyu idrar, belirgin ağrı veya CK >5 kat ile birlikte böbrek işlev bozukluğu varsa rabdomiyoliz açısından acil değerlendirme gerekir." },
        { q: "34 yaşında kadın: düzenli adet, galaktore yok; rutin panelde prolaktin 68 ng/mL, hipofiz MR planlanmış. MR öncesi en uygun test?", options: ["Tekrar prolaktin ve makroprolaktin için PEG çöktürmesi", "Kabergolin başlamak", "Tiroid hormonu", "Tükürük prolaktini"], answer: 0, explain: "Belirtisiz hafif hiperprolaktinemide makroprolaktin sıktır; biyolojik olarak inaktiftir ve gereksiz görüntüleme ve tedaviyi önler. Gebelik, ilaçlar (antipsikotik, metoklopramid) ve hipotiroidi de dışlanır." },
        { q: "Hafif ALT yüksekliği (ALT 52) olan, VKİ 31, 55 yaşında, trombositi 160.000 olan hastada FIB-4 3,1 hesaplanıyor. Sonraki adım?", options: ["Yalnızca yaşam tarzı, 1 yıl sonra kontrol", "Yüksek fibrozis riski: elastografi ve hepatoloji yönlendirmesi", "Hiçbir şey; ALT hafif", "Karaciğer detoks takviyesi"], answer: 1, explain: "FIB-4 >2,67 ileri fibrozis olasılığını yükseltir; yaşam tarzı tedavisinin yanında fibrozis değerlendirmesi gerekir." },
        { q: "3 gün önce boğaz enfeksiyonu geçiren hastada hs-CRP 12 mg/L. Kardiyovasküler risk yorumu için doğru yaklaşım?", options: ["Yüksek risk kabul etmek", "2–3 hafta sonra, akut hastalık yokken tekrarlamak", "Antibiyotik başlamak", "Testi önemsememek ve hiç tekrarlamamak"], answer: 1, explain: ">10 mg/L genellikle akut inflamasyondur; risk sınıflaması iyileşme sonrası, mümkünse iki ölçümün ortalamasıyla yapılır." },
        { type: "order", q: "Hafif ALT yüksekliğinde değerlendirme sırasını kurun.", items: ["Alkol, ilaç, takviye ve anabolik steroid sorgusu", "Tekrar ölçüm ve CK", "Viral hepatit serolojisi ve demir paneli", "Ultrason ve FIB-4", "Nadir nedenlerin araştırılması"], explain: "Sık ve kolay düzeltilebilen nedenler önce; kas kaynağı erken ayrılırsa gereksiz karaciğer incelemesi önlenir." }
      ]
    },
    {
      id: "m11-l5",
      title: "Özel “Fonksiyonel” Testler: Hangisi Ne Kadar Güvenilir?",
      minutes: 30,
      scene: "dna",
      sceneState: "default",
      sceneCaption: "Ne görüyorsunuz: DNA sarmalı. Genetik testler bu sarmaldaki küçük farklılıklara (SNP) bakar. Bir gen varyantı bir olasılıktır, kader değil; ve çoğu varyantın etkisi çok küçüktür.",
      blocks: [
        { type: "p", text: "Fonksiyonel tıp pratiğinde özel laboratuvar testleri ve tüketiciye doğrudan (DTC) paneller sık önerilir. Her test üç soruyla tartılır: **analitik geçerlilik** (doğru ve tekrarlanabilir ölçüyor mu?), **klinik geçerlilik** (ölçtüğü şey bir durumla gerçekten ilişkili mi?) ve **klinik yarar** (sonuç sağlık çıktısını iyileştiren bir kararı değiştiriyor mu?)." },
        { type: "h", text: "Bir testi değerlendirmek için beş soru" },
        { type: "steps", items: [{ title: "1. Ne ölçüyor ve doğru ölçüyor mu?", text: "Aynı örnek iki kez gönderildiğinde benzer sonuç çıkıyor mu? Bağımsız çalışmalarda bu doğrulanmış mı?" }, { title: "2. Sonuç neyi gösteriyor?", text: "Ölçülen değer gerçekten bir hastalık veya işlev bozukluğuyla ilişkili mi, yoksa ilişki sadece varsayım mı?" }, { title: "3. Normal aralık nasıl belirlenmiş?", text: "Yeterli sayıda sağlıklı kişiyle mi, yoksa şirketin kendi belirlediği bir aralıkla mı?" }, { title: "4. Sonuç neyi değiştirecek?", text: "Test sonucu ne olursa olsun öneri aynı kalacaksa (örneğin her durumda “sebze, lif, uyku, hareket”), test parası gereksizdir." }, { title: "5. Kim satıyor?", text: "Testi yapan şirket aynı zamanda sonuca göre takviye de satıyorsa çıkar çatışması vardır." }] },
        { type: "h", text: "Testlerin dürüst değerlendirmesi" },
        { type: "table", head: ["Test", "Ne iddia eder?", "Bilimsel durum", "Genel değerlendirme"], rows: [["Kapsamlı dışkı analizi (mikrobiyom dahil)", "Sindirim, iltihap, patojenler ve mikrobiyom dengesini gösterir", "Kalprotektin (bağırsak iltihabı), elastaz (pankreas işlevi), gizli kan ve belirli patojen testleri geçerlidir ve hastanelerde de yapılır. Mikrobiyom “denge” skorları ve bakteri oranlarının tedaviyi yönlendirmesi doğrulanmamıştır; aynı örnek farklı firmalarda farklı sonuç verebilir", "Kısmen geçerli: Belirli tıbbi belirteçler yararlı; mikrobiyom yorumları araştırma düzeyinde"], ["Organik asit testi (idrar)", "Mitokondri, B vitaminleri, detoks yolları ve bağırsak mantarlarını gösterir", "Doğuştan metabolik hastalıkların tanısında hastanelerde kullanılan geçerli bir yöntemdir. Genel popülasyonda “besin eksikliği” ve “mantar aşırı çoğalması” yorumları doğrulanmamıştır; diyetten çok etkilenir", "Zayıf (fonksiyonel kullanımda)"], ["IgG gıda hassasiyet paneli", "Yüzlerce besine karşı “gizli hassasiyet” saptar", "IgG yanıtı çoğunlukla besinle karşılaşmanın ve hatta toleransın göstergesidir. Avrupa ve Amerikan alerji kuruluşları bu testlerin gıda intoleransı tanısında kullanılmamasını önerir. Gereksiz besin kısıtlamasına ve beslenme yetersizliğine yol açabilir", "Geçersiz – önerilmez"], ["Saç mineral analizi", "Mineral dengesi ve ağır metal yükünü gösterir", "Saç yıkama, şampuan, boya ve çevresel kirlilikten çok etkilenir. Aynı saç örneği farklı laboratuvarlara gönderildiğinde çok farklı sonuçlar alındığı çalışmalarla gösterilmiştir. Tek kullanımı bazı adli ve çevresel araştırmalardır", "Güvenilir değil"], ["DUTCH (kurutulmuş idrar hormon testi)", "Cinsiyet hormonları, metabolitleri ve kortizol ritmini bir arada gösterir", "Hormon metabolitlerini ölçmek teknik olarak mümkündür; ancak sonuçların kan testlerine göre üstünlüğü ve tedaviyi yönlendirmedeki yararı bağımsız çalışmalarla gösterilmemiştir. Menopozda tanı ve hormon tedavisi takibi kılavuzlarda belirtilere dayanır", "Zayıf – rutin kullanım için önerilmez"], ["Genetik SNP panelleri (MTHFR dahil)", "Detoks, metilasyon, beslenme ve hastalık riskini genlere göre kişiselleştirir", "Ayrıntısı aşağıda", "Çoğu sağlıklı kişide klinik yarar sınırlı"]] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – IgG gıda testleri", text: "IgG testleri en çok satılan fonksiyonel testlerden biridir. Ancak yüksek IgG, kişinin o besini sık yediğini gösterir; sık yenen besinlerde (süt, yumurta, buğday) yüksek çıkması beklenir. Bu sonuçlara göre çok sayıda besini dışlamak, özellikle yaşlı kişilerde ve yeme bozukluğu eğilimi olanlarda beslenme yetersizliğine yol açabilir. Gerçek gıda alerjisi (IgE aracılı) ve çölyak hastalığı ise standart, geçerli testlerle uzman hekim tarafından araştırılır. Gıda intoleransının en güvenilir yöntemi, diyetisyen eşliğinde yapılan yapılandırılmış eliminasyon ve tekrar deneme sürecidir." },
        { type: "h", text: "Genetik testler ve MTHFR abartısı" },
        { type: "p", text: "**SNP** (tek nükleotid polimorfizmi), DNA dizisinde tek bir harfin kişiden kişiye farklı olmasıdır. İnsanlarda milyonlarca SNP vardır ve bunların büyük çoğunluğunun sağlık üzerindeki etkisi ya yoktur ya da çok küçüktür. **MTHFR** geni, folatın aktif formunu (metilfolat) üreten enzimi kodlar. Bu gendeki yaygın varyantlar (C677T ve A1298C) toplumda çok yaygındır: Birçok toplumda insanların önemli bir kısmı en az bir kopya taşır ve yaklaşık %10'u C677T için iki kopya (homozigot) taşır. Homozigotlarda enzim etkinliği azalır ve özellikle folat alımı düşükse homosistein hafif yükselebilir." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – MTHFR testi", text: "Amerikan Tıbbi Genetik ve Genomik Koleji (ACMG) ve Amerikan Kadın Doğum Uzmanları Derneği, MTHFR varyant testinin pıhtılaşma eğilimi, tekrarlayan gebelik kaybı veya genel sağlık değerlendirmesi için rutin olarak yapılmamasını önerir; çünkü sonuç tedaviyi değiştirmez. Homosistein merak ediliyorsa doğrudan homosistein ölçülebilir. İnternette MTHFR'ye bağlanan anksiyete, otizm, kronik yorgunluk ve “detoks yapamama” iddiaları kanıta dayanmaz. Gebelik planlayan tüm kadınlar için, MTHFR durumundan bağımsız olarak, standart folik asit önerisi geçerlidir." },
        { type: "list", items: ["**Klinik değeri olan genetik testler:** Aile öyküsüne dayalı tanısal testler (BRCA1/2, [[Lynch]], ailesel hiperkolesterolemi, HFE hemokromatoz) ve farmakogenetik (ör. klopidogrel için CYP2C19, tiopürinler için TPMT/NUDT15, karbamazepin için HLA-B*15:02). Genetik danışmanlıkla yapılır.", "**DTC genetik raporlar:** Ham verinin üçüncü taraf sitelerde yorumlanmasında yanlış pozitif varyant çağrıları sıktır; klinik karar öncesi akredite laboratuvarda doğrulama gerekir. Negatif DTC BRCA sonucu (çoğu yalnızca birkaç varyantı test eder) kalıtsal riski dışlamaz.", "**Gizlilik:** Genetik veri akrabaları da ilgilendirir; saklama ve paylaşım koşulları okunmalıdır.", "**Poligenik skorlar:** Bireysel karar için çoğu durumda klasik risk etkenlerine anlamlı katkı sağlamaz."] },
        { type: "scene", scene: "dna", state: "methylation", caption: "DNA üzerindeki metil gruplarına bakın: Bunlar genleri açıp kapatan işaretlerdir. Yaşam tarzı bu işaretleri etkiler; tek bir SNP'nin varlığı ise genellikle sonucu tek başına belirlemez." },
        { type: "priority", title: "Hasta DTC panel veya özel laboratuvar sonucuyla geldiğinde sıralama", items: [{ title: "Klinik soruyu tanımla", why: "Hastanın gerçek yakınması nedir? Test bir soruya cevap vermiyorsa yorumu da kararı da yönlendirmemelidir." }, { title: "Gerçek kırmızı bayrakları ayıkla", why: "Gürültünün içinde anlamlı bulgu olabilir: sitopeni, hiperkalsemi, belirgin transaminaz veya kreatinin yüksekliği." }, { title: "Analitik ve klinik geçerliliği sınıflandır", why: "IgG, saç mineral, “disbiyoz skoru” gibi geçersiz sonuçlar açıkça ayrılır." }, { title: "Kararı değiştirecek bulguları standart laboratuvarda doğrula", why: "Tedavi kararı doğrulanmamış bir sonuca dayanmaz." }, { title: "Hastaya açıklama ve kısıtlayıcı uygulamaları geri alma", why: "Gereksiz eliminasyon diyetleri ve takviyeler zarar üretir." }] }
      ],
      pearls: [
        "Yüksek IgG o besinin sık yendiğini gösterir; IgG paneline göre eliminasyon yetersiz beslenme üretir.",
        "Kalprotektin, elastaz ve patojen PCR geçerlidir; “disbiyoz skoru” ve kişiye özel probiyotik önerisi değildir.",
        "MTHFR heterozigotluğu nüfusun yaklaşık yarısında vardır; test yerine gerekirse homosistein ölç.",
        "Negatif DTC BRCA sonucu ailesel riski dışlamaz; aile öyküsü varsa klinik genetik test.",
        "Testi satan aynı zamanda takviyeyi satıyorsa çıkar çatışması vardır.",
        "Sonuç ne çıkarsa çıksın öneri aynı kalacaksa test gereksizdir."
      ],
      quiz: [
        { q: "62 yaşında kadın IgG panelinde 28 besine “hassasiyet” çıkınca hepsini kesmiş; 2 ayda 5 kg kaybetmiş. En doğru yaklaşım?", options: ["Paneli 6 ay sonra tekrarlamak", "IgG'nin maruziyet göstergesi olduğunu açıklayıp besinleri diyetisyenle kademeli geri eklemek ve kilo kaybının nedenini ayrıca değerlendirmek", "Listeye yeni besinler eklemek", "Probiyotik başlamak"], answer: 1, explain: "Alerji kuruluşları IgG testlerini önermez; yaşlıda istemsiz kilo kaybı başlı başına araştırma gerektirir." },
        { q: "Kronik ishali olan 34 yaşında hastada hangi dışkı testi İBH ile İBS ayrımında geçerlidir?", options: ["Mikrobiyom çeşitlilik skoru", "Fekal kalprotektin", "Kişiye özel probiyotik raporu", "Mantar kolonizasyon indeksi"], answer: 1, explain: "Kalprotektin bağırsak inflamasyonunu gösterir; düşük değer İBH olasılığını belirgin azaltır." },
        { q: "DTC genetik raporunda “BRCA negatif” yazan, annesi 42 ve teyzesi 48 yaşında meme kanseri geçirmiş kadın. Yorum?", options: ["Risk dışlanmıştır", "DTC testi sınırlı varyant inceler; aile öyküsü nedeniyle genetik danışmanlık ve kapsamlı klinik test gerekir", "Yalnızca mamografi yeterli", "MTHFR testi yapılmalı"], answer: 1, explain: "DTC paneller çoğunlukla birkaç kurucu varyantı test eder; negatif sonuç yanlış güven verir." },
        { q: "Gebelik planlayan kadında MTHFR C677T homozigot bulunmuş; “metilfolat şart” denmiş. Doğru bilgi?", options: ["Folik asit kontrendikedir", "Standart folik asit önerisi geçerlidir; MTHFR testi rutin önerilmez", "Yüksek doz metilfolat zorunludur", "Gebelik ertelenmelidir"], answer: 1, explain: "ACMG ve ACOG MTHFR genotiplemesini önermez; homozigotlarda da folik asit kan folatını yeterince yükseltir." },
        { type: "order", q: "DTC panel sonucuyla gelen hastada yaklaşım sırasını kurun.", items: ["Klinik soruyu tanımla", "Gerçek kırmızı bayrakları ayıkla", "Analitik ve klinik geçerliliği sınıflandır", "Kararı değiştirecek bulguları standart laboratuvarda doğrula", "Açıkla ve gereksiz kısıtlamaları geri al"], explain: "Gürültünün içinden gerçek sinyal bulunur, sonra geri kalan bilgi hastayla birlikte yeniden çerçevelenir." }
      ]
    },
    {
      id: "m11-l6",
      title: "Bir Laboratuvar Raporunu Adım Adım Okumak: Kurgusal Örnek",
      minutes: 30,
      scene: "body",
      sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Bütün beden. Bir rapordaki her sayı bir organa veya sisteme aittir; ama asıl anlam, sayıların birbiriyle ve kişinin hikâyesiyle birlikte okunmasından çıkar.",
      blocks: [
        { type: "p", text: "Bu derste modülün tüm araçlarını kurgusal bir raporda birleştiriyoruz: koşulların kontrolü, örüntü, eğilim ve öncelik sırası." },
        { type: "h", text: "Sistemli okuma yöntemi: 7 adım" },
        { type: "steps", items: [{ title: "Kimlik ve koşullar", text: "Tarih, saat, açlık, akut hastalık, ağır egzersiz, biotin ve diğer takviyeler, ilaç saati." }, { title: "Birim ve aralık", text: "Her satırda laboratuvarın kendi aralığı ve birimi; farklı laboratuvarların değerleri doğrudan karşılaştırılmaz." }, { title: "Sapmaların büyüklüğü", text: "Sınırda mı belirgin mi; kritik değer var mı?" }, { title: "Örüntü", text: "Birbirini destekleyen bulgular: düşük ferritin + düşük MCV + yüksek RDW; yüksek TG + düşük HDL + prediyabet + hafif ALT." }, { title: "Eğilim", text: "Önceki sonuçlarla karşılaştırma; RCV'yi aşan değişim mi?" }, { title: "Hikâye ile birleştirme", text: "Belirtiler, yaş, menopoz, ilaçlar, beslenme, aile öyküsü." }, { title: "Önceliklendirme ve plan", text: "Zaman duyarlı (geri dönüşsüz) bulgular önce; sonra risk azaltıcı müdahaleler; en son izlem gerektirenler." }] },
        { type: "h", text: "Kurgusal rapor: Leyla Hanım, 53 yaşında" },
        { type: "case", title: "Hikâye (kurgusal vaka)", text: "Leyla Hanım 53 yaşında, 2 yıl önce menopoza girmiş. Yakınmaları: yorgunluk, öğleden sonra uyku hali, son 3 yılda bel çevresinde artış, ara sıra ayaklarda karıncalanma. 6 yıldır mide koruyucu (PPI) kullanıyor. Babası 58 yaşında kalp krizi geçirmiş. Kan, 10 saat açlık sonrası sabah 08:30'da alınmış; testten önce saç için biotin kullanmadığını belirtiyor. Bir hafta önce hafif soğuk algınlığı geçirmiş." },
        { type: "table", head: ["Test", "Sonuç", "Laboratuvar aralığı", "İlk izlenim"], rows: [["Hemoglobin", "12,4 g/dL", "12–16", "Normal, alt sınıra yakın"], ["MCV", "99 fL", "80–100", "Normal, üst sınıra yakın"], ["B12", "215 pg/mL", "200–900", "Normal ama gri bölgede"], ["Folat", "9 ng/mL", "Laboratuvara göre yaklaşık 4 üzeri", "Normal"], ["Ferritin", "48 ng/mL", "13–150", "Normal"], ["25(OH) D vitamini", "17 ng/mL", "Yetersizlik eşiği 20", "Düşük"], ["Açlık glukozu", "104 mg/dL", "70–99", "Hafif yüksek"], ["HbA1c", "%5,9", "%5,7 altı normal", "Prediyabet aralığı"], ["Trigliserid", "190 mg/dL", "150 altı", "Yüksek"], ["HDL", "44 mg/dL", "Kadında 50 üzeri istenir", "Düşük"], ["LDL", "138 mg/dL", "Risk durumuna göre", "Değerlendirilmeli"], ["ApoB", "118 mg/dL", "Riske göre; çoğu kılavuzda 100 civarı veya altı hedeflenir", "Yüksek"], ["ALT", "41 U/L", "Üst sınır 33", "Hafif yüksek"], ["TSH", "2,9 mIU/L", "0,4–4,0", "Normal"], ["hs-CRP", "4,1 mg/L", "Kalp riski için 3 üzeri yüksek", "Yüksek, ama yakın zamanda enfeksiyon var"], ["Homosistein", "14,5 µmol/L", "Üst sınır yaklaşık 15", "Normal, üst sınıra yakın"]] },
        { type: "h", text: "Örüntüleri birlikte okuyalım" },
        { type: "list", items: ["**Örüntü 1 – İnsülin direnci ve olası MASLD:** Açlık glukozu 104, HbA1c %5,9, TG 190, HDL 44, ALT 41, artan bel çevresi. Tek tek hafif, birlikte tutarlı. Ultrason ve FIB-4 hesaplanır.", "**Örüntü 2 – Kardiyovasküler risk:** LDL 138 “orta” görünür; ApoB 118 parçacık yükünün yüksek olduğunu gösterir; babadaki 58 yaşında MI, klasik “erken KVH” tanımının (erkek birinci derece akrabada <55 yaş) hemen üstünde olsa da aile öyküsü olarak önemlidir. Lp(a) bir kez ölçülür; toplam risk hesaplanır.", "**Örüntü 3 – Olası B12 yetersizliği:** Gri bölge B12, üst sınırda MCV, sınırda homosistein, ayaklarda karıncalanma ve 6 yıllık PPI. MMA (eGFR normal olduğu için yorumlanabilir) ve holotranskobalamin; PPI endikasyonu gözden geçirilir. Nörolojik hasar zaman duyarlıdır.", "**Örüntü 4 – D vitamini:** 17 ng/mL; postmenopozal kemik sağlığı ve DEXA zamanlaması ile birlikte ele alınır.", "**hs-CRP 4,1:** Bir hafta önceki enfeksiyon nedeniyle 2–3 hafta sonra tekrar; kalıcıysa metabolik inflamasyonla uyumlu.", "**TSH 2,9:** Normal; “optimal aralık” gerekçesiyle tedavi edilmez. Yorgunluğun daha iyi açıklamaları zaten var."] },
        { type: "priority", title: "Leyla Hanım için öncelik sırası", items: [{ title: "Olası B12 eksikliğini doğrula ve tedavi et", why: "Nöropati geri dönüşsüzleşebilir; ucuz, hızlı ve zaman duyarlı." }, { title: "Kardiyovasküler riski bütünleşik değerlendir (ApoB, Lp(a), aile öyküsü, TA)", why: "En büyük uzun vadeli risk; tedavi yoğunluğunu belirler." }, { title: "İnsülin direnci ve MASLD için yapılandırılmış yaşam tarzı programı, ultrason ve FIB-4", why: "Aynı müdahale TG, HDL, HbA1c, ALT ve ApoB'yi birlikte iyileştirir." }, { title: "D vitamini replasmanı ve kemik değerlendirmesi", why: "Postmenopozal dönemde kırık riskinin parçası." }, { title: "hs-CRP tekrarı ve 3 ay sonra hedefli kontrol paneli", why: "Yalnızca kararı değiştirecek testler tekrarlanır." }] },
        { type: "h", text: "Kanıtlı yaşam tarzı çerçevesi" },
        { type: "p", text: "Bu tablo fonksiyonel yaklaşımın en güçlü olduğu alanı gösterir: yerleşik hastalık öncesi, birbiriyle bağlantılı erken işaretlerde **kök nedene** yönelik müdahale. Kanıtı güçlü adımlar: Akdeniz tipi, lifli ve işlenmiş karbonhidrattan fakir beslenme; haftada ≥150 dk orta yoğunlukta aktivite ve ≥2 gün direnç egzersizi; %5–10 kilo/bel çevresi azalması (MASLD'de karaciğer yağında anlamlı düzelme sağlar); uyku; alkolün azaltılması. 3 ay sonra ApoB, TG, HbA1c, ALT ile somut yanıt ölçülür. Toplam risk yüksekse lipid düşürücü tedavi yaşam tarzının rakibi değil tamamlayıcısıdır." },
        { type: "callout", tone: "warn", title: "Kırmızı bayraklar laboratuvarı beklemez", text: "Göğüs ağrısı, ani nörolojik defisit, aktif kanama, bilinç değişikliği veya hemodinamik bozulmada laboratuvar sonucu beklenmez. Ayrıca kritik değerler (ör. K >6,5, Na <120, Ca >14 mg/dL, glukoz <54 mg/dL, trombosit <20.000) aynı gün klinik değerlendirme gerektirir." },
        { type: "reflect", text: "Kendi kliniğinizden, sınırda değerlerden oluşan bir rapor seçin. Yedi adımı uygulayın ve yalnızca kararı değiştirecek en fazla üç ek test belirleyin. Hangi test isteğinizden vazgeçtiniz ve neden?" }
      ],
      pearls: [
        "Rapor okurken önce geri dönüşsüz zarar riski taşıyan bulgu: B12 nöropatisi, kritik elektrolit, sitopeni.",
        "Tek tek “hafif” TG, HDL, HbA1c ve ALT sapmaları birlikte insülin direnci hikâyesi anlatır.",
        "LDL orta ama ApoB yüksek: parçacık yükü fazla; karar ApoB ve toplam riske göre.",
        "Uzun PPI + gri bölge B12 + parestezi: MMA bak, PPI endikasyonunu sorgula.",
        "Kontrol panelinde yalnızca kararı değiştirecek testleri tekrarla; “her şeyi yeniden bakalım” kaskad üretir."
      ],
      quiz: [
        { q: "Bir raporu okurken ilk adım hangisi olmalıdır?", options: ["Yıldızlı değerleri tek tek araştırmak", "Kan alma koşullarını (saat, açlık, akut hastalık, egzersiz, biotin, ilaç saati) kontrol etmek", "Hemen takviye planlamak", "En kırmızı değere odaklanmak"], answer: 1, explain: "Koşullar bilinmeden yorum yanıltıcıdır: hs-CRP'nin enfeksiyon sonrası, kreatininin kreatin sonrası, TSH'nin biotin sonrası değeri farklı anlam taşır." },
        { q: "Leyla Hanım'ın bulgularında insülin direnci örüntüsünü hangi kombinasyon destekler?", options: ["Normal TSH ve ferritin", "Hafif yüksek açlık glukozu, prediyabet HbA1c, yüksek TG, düşük HDL ve hafif yüksek ALT", "Düşük D vitamini tek başına", "Normal hemoglobin"], answer: 1, explain: "Örüntü okumak tek tek sayılardan daha fazla bilgi verir; bel çevresi ve MASLD bulgusuyla birlikte tutarlıdır." },
        { q: "B12 215 pg/mL, MCV 99 fL, parestezi ve 6 yıllık PPI kullanımı. En makul adım?", options: ["B12 normal, konu kapanır", "MMA/holotranskobalamin ile doğrulama ve PPI endikasyonunun gözden geçirilmesi; klinik şüphe güçlüyse B12 replasmanı", "PPI'ı aniden kesmek", "Yalnızca yüksek doz folik asit"], answer: 1, explain: "Gri bölge B12 bağlamla anlam kazanır; folik asit tek başına nörolojik hasarı maskeleyebilir. PPI'ın aniden kesilmesi rebound asit hipersekresyonu yapar." },
        { q: "Leyla Hanım için 3 ay sonraki kontrol panelinde hangisi en mantıklı seçimdir?", options: ["İlk paneldeki tüm testlerin tekrarı", "ApoB/lipidler, HbA1c, ALT, B12 tedavi yanıtı ve hs-CRP gibi kararı etkileyen testler", "IgG gıda paneli", "Saç mineral analizi"], answer: 1, explain: "Kontrol testleri müdahalenin hedeflediği parametrelerle sınırlı tutulur; gereksiz tekrarlar yeni yanlış pozitifler üretir." },
        { type: "order", q: "Leyla Hanım'ın bulgularını öncelik sırasına koyun.", items: ["Olası B12 eksikliğinin doğrulanması ve tedavisi", "Bütünleşik kardiyovasküler risk değerlendirmesi", "İnsülin direnci ve MASLD için yaşam tarzı programı, ultrason ve FIB-4", "D vitamini replasmanı ve kemik değerlendirmesi", "hs-CRP tekrarı ve hedefli kontrol paneli"], explain: "Zaman duyarlı ve geri dönüşsüz zarar riski önce; sonra en büyük uzun vadeli risk; en son izlem gerektiren bulgular." }
      ]
    }
  ],
  caseStudy: {
    title: "Bir torba test sonucu ve çok fazla kaygı",
    patient: "56 yaşında kadın, emekli bankacı (kurgusal vaka)",
    story: "Sevgi Hanım 56 yaşında, emekli bir bankacı. Kendini genel olarak iyi hissediyor, ama son zamanlarda hafif yorgunluk ve şişkinlik yaşıyor. Sosyal medyada gördüğü bir “bütünsel sağlık merkezi”nde, belirtileri sorulmadan kendisine büyük bir paket test önerilmiş: 200 besinlik IgG gıda paneli, saç mineral analizi, organik asit testi, DUTCH hormon testi, MTHFR dahil bir genetik panel ve kapsamlı bir dışkı analizi. Paket için ödediği tutar oldukça yüksek.\n\nSonuçlar geldiğinde Sevgi Hanım çok kaygılanmış: IgG paneli süt, yumurta, buğday, mercimek ve domates dahil 28 besine “hassasiyet” göstermiş. Saç analizinde “yüksek alüminyum ve cıva” ile “düşük magnezyum” yazıyor. Genetik panelde MTHFR C677T için heterozigot olduğu belirtilmiş ve “metilasyon sorunu, detoks yapamıyor” yorumu eklenmiş. Dışkı testinde “disbiyoz skoru yüksek” yazıyor. Merkez, sonuçlara göre aylık bir takviye paketi (metilfolat, magnezyum, ağır metal şelatörü, sindirim enzimleri, probiyotik, adrenal karışım) önermiş.\n\nSevgi Hanım 28 besini diyetinden çıkarmış, iki haftadır çok az şey yiyebildiğini ve kilo kaybettiğini söylüyor. Son bir yıldır aile hekiminde standart kan testleri yaptırmamış. Ailesinde bağırsak kanseri öyküsü var (ağabeyi 60 yaşında tanı almış) ve hiç kolonoskopi yaptırmamış.",
    questions: [
      { q: "Yapılan testleri bu modülde öğrendiklerinize göre nasıl değerlendirirsiniz?", answer: "IgG gıda paneli gıda intoleransı tanısında geçersizdir; yüksek IgG sık tüketilen besinlere maruziyeti gösterir. Saç mineral analizi dış kontaminasyondan çok etkilenir ve laboratuvarlar arasında tutarsızdır; ağır metal zehirlenmesi tanısı koydurmaz. Organik asit ve DUTCH testlerinin fonksiyonel yorumları doğrulanmamıştır. MTHFR C677T heterozigotluğu çok yaygındır, enzim etkinliğini anlamlı azaltmaz ve “detoks yapamama” iddiası kanıtsızdır. “Disbiyoz skoru” araştırma düzeyindedir. Belirtilere göre seçilmemiş geniş paket yanlış alarm olasılığını artırmış ve asıl gerekli değerlendirmeyi geciktirmiştir." },
      { q: "Şu anki en önemli güvenlik sorunları nelerdir?", answer: "En önemlisi: 56 yaşında, yeni başlayan şişkinlik ve yorgunluğu olan, birinci derece akrabasında kolorektal kanser bulunan ve hiç kolonoskopi yaptırmamış kadında kolorektal kanser değerlendirmesinin gecikmesi. Ayrıca 28 besinin dışlanmasıyla yetersiz beslenme ve kilo kaybı (protein, kalsiyum, lif; postmenopozal kemik ve kas için risk); doğrulanmış zehirlenme olmadan ağır metal şelatörü kullanımı (elektrolit ve böbrek yan etkileri); çok sayıda takviyenin etkileşim ve karaciğer riski." },
      { q: "Hangi sırayla ne yaparsınız?", answer: "Önce kırmızı bayrak: aile öyküsü ve yeni belirtiler nedeniyle kolonoskopi için gastroenteroloji yönlendirmesi; hemogram, ferritin, CRP, çölyak serolojisi (gluten tüketirken), TSH, temel biyokimya. Aynı anda şelatör ve içeriği belirsiz karışımların bırakılması. Ardından diyetisyenle dışlanan besinlerin kademeli geri eklenmesi; gerçek intolerans şüphesinde yapılandırılmış eliminasyon ve yeniden deneme. Son olarak hastaya testlerin geçerliliğini sakin bir dille anlatmak ve gelecekte bir test önerildiğinde soracağı beş soruyu vermek." },
      { q: "Bu vakadan fonksiyonel tıp pratiği için hangi genel dersler çıkar?", answer: "Testler belirti, öykü ve ön test olasılığına göre seçilir; “her şeye bakalım” yaklaşımı yanlış alarm, kaygı ve maliyet üretir. Test ve takviyenin aynı kaynaktan satılması çıkar çatışmasıdır. Fonksiyonel yaklaşımın gücü sistemler arası bağlantıları ve yaşam tarzını görmektir; doğrulanmamış testlerle tanı koymak bu gücü zayıflatır. Standart taramalar (kolonoskopi, mamografi, kemik yoğunluğu, lipid ve glukoz) ihmal edilmez." }
    ]
  },
  glossary: [
    { term: "Referans aralığı", def: "Sağlıklı bir referans grubunun değerlerinin ortadaki %95'lik dilimi; laboratuvara, yönteme, yaşa ve cinsiyete göre değişir." },
    { term: "Karar sınırı", def: "Hastalık riskine ve sonuç çalışmalarına göre belirlenen eşik (örneğin HbA1c %6,5 diyabet tanı sınırı)." },
    { term: "Duyarlılık (sensitivite)", def: "Testin hastalığı olanları doğru biçimde pozitif bulma oranı; hastalığı kaçırmama yeteneği." },
    { term: "Özgüllük (spesifite)", def: "Testin hastalığı olmayanları doğru biçimde negatif bulma oranı; yanlış alarm vermeme yeteneği." },
    { term: "Ön test olasılığı", def: "Test yapılmadan önce kişide hastalığın bulunma olasılığı; test sonucunun anlamını büyük ölçüde belirler." },
    { term: "Ferritin", def: "Vücudun demir deposunu yansıtan protein; iltihap ve enfeksiyonda da yükselir (akut faz reaktanı)." },
    { term: "MCV", def: "Kırmızı kan hücrelerinin ortalama hacmi; anemi türünü ayırt etmeye yardımcı olur." },
    { term: "Metilmalonik asit (MMA)", def: "B12 eksikliğinde yükselen ve sınırdaki B12 değerlerinde gerçek eksikliği göstermeye yardımcı olan belirteç." },
    { term: "ApoB", def: "Her aterojenik lipoprotein parçacığında bir tane bulunan protein; plak yapabilen parçacık sayısını yansıtır." },
    { term: "Lp(a)", def: "Lipoprotein(a); büyük ölçüde genetik olarak belirlenen, bağımsız bir kalp-damar risk etkeni." },
    { term: "HbA1c", def: "Kırmızı kan hücrelerine bağlanmış şeker oranı; son 2–3 ayın ortalama kan şekerini yansıtır." },
    { term: "HOMA-IR", def: "Açlık şekeri ve insülinden hesaplanan insülin direnci tahmini; standart bir eşiği yoktur." },
    { term: "hs-CRP", def: "Yüksek duyarlı C-reaktif protein; düşük dereceli iltihabı ve kalp-damar riskini değerlendirmede kullanılır." },
    { term: "Homosistein", def: "Metilasyon döngüsünde bir ara ürün; B12, folat ve B6 eksikliğinde ve böbrek bozukluğunda yükselir." },
    { term: "SNP", def: "Tek nükleotid polimorfizmi; DNA'da kişiden kişiye değişen tek harflik fark. Çoğunun sağlık etkisi çok küçüktür." }
  ],
  profiles: [
    {
      id: "m11-p1",
      title: "Altı aydır demir alan gebe: anemi neden düzelmiyor?",
      who: "19 yaşında kadın, 10 haftalık gebe, ilk gebelik",
      tags: ["kadın", "10'lar", "gebe", "demir", "başarısız plan"],
      system: "Taşıma (kan) / Asimilasyon",
      level: 2,
      complaint: "“Demir ilacı midemi bozuyor, altı aydır içiyorum ama kansızlığım geçmiyor.”",
      history: "Gebelikten önce “kansızlık” denilerek oral demir başlanmış; bulantı ve kabızlık nedeniyle uyumu düşük, ancak son 3 ayda düzenli içmiş. Hb hiç değişmemiş; doz iki katına çıkarılmış. Adetleri normal miktardaymış, et tüketimi yeterli. Eşiyle akraba evliliği; kayınbiraderinde “Akdeniz anemisi” var. Gebelik bulantısı nedeniyle demiri artık tolere edemiyor.",
      findings: [
        "Hb 10,6 g/dL, MCV 63 fL, MCH 20 pg, RBC 5,6 milyon/µL, RDW %13,8",
        "Mentzer indeksi ≈ 11",
        "Ferritin 85 ng/mL (demir tedavisi altında), CRP normal",
        "Önceki (tedavi öncesi) ferritin: 38 ng/mL",
        "Periferik yaymada hedef hücreler"
      ],
      redFlags: [
        "Önce dışla: eşlerin ikisinin de taşıyıcı olması (fetüste beta talasemi major riski; zaman duyarlı prenatal tanı penceresi)",
        "Gereksiz demir yükü"
      ],
      atm: {
        a: ["Olası beta talasemi taşıyıcılığı, akraba evliliği"],
        t: ["Gebelik"],
        m: ["Yanlış tanıyla sürdürülen demir tedavisi", "Tedavi yanıtsızlığının sorgulanmaması"]
      },
      priorities: [
        { title: "Demiri kes, hemoglobin analizi (HbA2, HbF) iste", why: "Normal ferritin + Mentzer <13 + hedef hücreler: taşıyıcılık olasılığı yüksek." },
        { title: "Eşin taşıyıcılık taramasını hemen yap", why: "İkisi de taşıyıcıysa prenatal tanı (koryon villus örneklemesi) için süre sınırlıdır." },
        { title: "Genetik danışmanlık", why: "Akraba evliliği ve aile öyküsü; sonraki gebelikler için de bilgi." },
        { title: "Folik asit ve gebelik takibi; gerçek demir eksikliği gelişirse yeniden değerlendirme", why: "Taşıyıcıda folat ihtiyacı artabilir; gebelikte demir eksikliği yine de eklenebilir." },
        { title: "Yanıtsızlık kuralını kayda geçir", why: "4 haftada Hb yanıtı yoksa tanı yeniden sorgulanır." }
      ],
      pearl: "Demire yanıt vermeyen mikrositoz + normal ferritin: talasemi taşıyıcılığı; gebelikte eşi de tara.",
      pitfall: "Yanıtsızlığı uyumsuzluğa bağlayıp demir dozunu artırmak."
    },
    {
      id: "m11-p2",
      title: "Saç dökülmesi için biotin, laboratuvarda “Graves”",
      who: "35 yaşında kadın, kuaför salonu işletiyor",
      tags: ["kadın", "30'lar", "biotin", "analitik interferans", "yanıltıcı test"],
      system: "İletişim (tiroid) / laboratuvar",
      level: 1,
      complaint: "“Saç dökülmem için tahlil yaptırdım; tiroidim çok çalışıyormuş, ilaç başlanacak, korkuyorum.”",
      history: "4 aydır saç-tırnak için günde 10 mg biotin içeren takviye kullanıyor. Çarpıntı, kilo kaybı, sıcak intoleransı veya göz bulgusu yok. Doğumdan 14 ay sonra saç dökülmesi başlamış; diyetle 6 kg vermiş. Bir merkezde metimazol reçetesi yazılmış, henüz başlamamış.",
      findings: [
        "TSH 0,04 mIU/L, sT4 2,6 ng/dL, sT3 yüksek; TRAb “pozitif” (aynı platform)",
        "Nabız 72/dk, tremor yok, guatr yok, oftalmopati yok",
        "Hb 11,8 g/dL, ferritin 11 ng/mL",
        "Biotin 72 saat kesildikten sonra tekrar: TSH 1,8, sT4 1,2, TRAb negatif"
      ],
      redFlags: [
        "Gerçek tirotoksikoz bulgusu yok; ancak gereksiz antitiroid ilacın agranülositoz ve hepatotoksisite riski var"
      ],
      atm: {
        a: ["Doğum sonrası telogen effluvium zemini"],
        t: ["Kalori kısıtlaması ve demir eksikliği"],
        m: ["Yüksek doz biotin ve yanlış laboratuvar yorumu"]
      },
      priorities: [
        { title: "Klinik–laboratuvar uyumsuzluğunu fark et", why: "Biyokimyasal ağır hipertiroidi + tamamen normal klinik = interferans şüphesi." },
        { title: "Biotini kes, 2–3 gün (yüksek dozda 1 hafta) sonra tekrar ölç; laboratuvara bildir", why: "Biotin TSH'yi düşük, sT4 ve TRAb'ı yüksek gösterebilir." },
        { title: "Metimazol başlanmasını durdur", why: "Gereksiz ilaç ciddi yan etki taşır." },
        { title: "Saç dökülmesinin gerçek nedenlerini ele al: ferritin, kalori/protein yetersizliği, telogen effluvium", why: "Ferritin 11 ve hızlı kilo kaybı daha olası açıklamalardır." }
      ],
      pearl: "Biotin + TSH düşük + sT4 yüksek + TRAb pozitif ama klinik sessiz: Graves değil, interferans.",
      pitfall: "Laboratuvar sonucunu klinikle karşılaştırmadan antitiroid ilaç başlamak."
    },
    {
      id: "m11-p3",
      title: "LDL'si “normal” öğretmen ve babasının 49 yaşındaki infarktüsü",
      who: "41 yaşında erkek, lise öğretmeni, sigara içmiyor",
      tags: ["erkek", "40'lar", "aile öyküsü", "Lp(a)", "yanlış güven"],
      system: "Taşıma (kardiyovasküler)",
      level: 2,
      complaint: "“Babam 49 yaşında kalp krizi geçirdi, amcam da stent taktırdı; benim kolesterolüm normalmiş, içim rahat olsun mu?”",
      history: "Düzenli koşuyor, VKİ 24, Akdeniz tipi besleniyor. Son lipid panelinde LDL 112 mg/dL bulunmuş ve “gayet iyi” denmiş. TA ev ölçümlerinde 132/84 civarı. Annesinde aort kapak darlığı nedeniyle kapak replasmanı öyküsü var. Daha önce hiç Lp(a) veya ApoB ölçülmemiş.",
      findings: [
        "LDL 112 mg/dL, HDL 52 mg/dL, TG 95 mg/dL, non-HDL 128 mg/dL",
        "ApoB 102 mg/dL",
        "Lp(a) 210 nmol/L (yaklaşık >90 mg/dL)",
        "HbA1c %5,4, TSH normal, hs-CRP 0,8 mg/L",
        "Koroner kalsiyum skoru: 38 (yaşına göre >75. persentil)"
      ],
      redFlags: ["Efor göğüs ağrısı veya nefes darlığı varsa önce kardiyoloji değerlendirmesi (yok)"],
      atm: {
        a: ["Genetik olarak yüksek Lp(a), güçlü aile öyküsü"],
        t: ["Yaşla ilerleyen ateroskleroz; henüz klinik olay yok"],
        m: ["Yanlış güven veren standart lipid paneli", "Sınırda yüksek TA"]
      },
      priorities: [
        { title: "Lp(a) bulgusunu toplam risk içinde değerlendir", why: "Lp(a) bağımsız risk etkenidir; normal LDL bunu dışlamaz." },
        { title: "Subklinik aterosklerozu belgele (koroner kalsiyum)", why: "Pozitif skor genç yaşta tedavi kararını değiştirir." },
        { title: "LDL/ApoB'yi daha düşük hedefe indir (yaşam tarzı + statin tartışması)", why: "Lp(a) düşürülemediği için kontrol edilebilir aterojenik yük daha sıkı yönetilir." },
        { title: "TA'yı hedefe getir", why: "Ev ölçümleri 130/80 üzerinde; yüksek Lp(a)'da her risk etkeni daha önemlidir." },
        { title: "Birinci derece akrabaları Lp(a) için tara", why: "Kalıtım otozomal eş baskındır; kardeş ve çocuklar etkilenebilir." }
      ],
      pearl: "Erken KVH ailesinde LDL normal olabilir; Lp(a) bir kez ölçülmeden risk tamamlanmaz.",
      pitfall: "“LDL normal” diyerek hastayı rahatlatmak ve aileyi taramamak."
    },
    {
      id: "m11-p4",
      title: "Belirtisiz prolaktin yüksekliği ve planlanmış hipofiz MR'ı",
      who: "34 yaşında kadın, tüp bebek tedavisi öncesi değerlendirmede",
      tags: ["kadın", "30'lar", "infertilite", "makroprolaktin", "gereksiz inceleme"],
      system: "İletişim (endokrin) / laboratuvar",
      level: 1,
      complaint: "“Prolaktinim yüksek çıktı, beyin tümörü olabilir dendi; tüp bebek tedavim ertelendi.”",
      history: "Adetleri 28 günde bir düzenli, galaktore yok, baş ağrısı veya görme sorunu yok. 2 yıllık infertilite; eşinin semen analizi bozuk. Antipsikotik, metoklopramid veya opioid kullanımı yok. Kan, sabah 10:00'da, aç olmadan alınmış; prolaktin iki kez 64 ve 68 ng/mL ölçülmüş. Hipofiz MR'ı ve kabergolin planlanmış.",
      findings: [
        "Prolaktin 68 ng/mL (üst sınır ~25)",
        "PEG çöktürmesi sonrası monomerik prolaktin 14 ng/mL: makroprolaktinemi",
        "TSH 1,6 mIU/L, gebelik testi negatif, böbrek işlevi normal",
        "Overyan rezerv (AMH) yaşına uygun"
      ],
      redFlags: [
        "Baş ağrısı, görme alanı defekti veya galaktore olsaydı gerçek prolaktinoma/kitle değerlendirmesi öncelikli olurdu (yok)"
      ],
      atm: {
        a: ["Dolaşımda prolaktin–IgG kompleksi oluşumu (makroprolaktin)"],
        t: ["Rutin panelde istenen prolaktin"],
        m: ["Laboratuvarın makroprolaktin taraması yapmaması", "Erkek faktörün infertilitede gözden kaçması"]
      },
      priorities: [
        { title: "Klinik bağlamı değerlendir: belirti, ilaç, gebelik, böbrek, tiroid", why: "Hafif yükseklikte en sık nedenler ilaç, stres, hipotiroidi ve makroprolaktindir." },
        { title: "Makroprolaktin (PEG çöktürmesi)", why: "Belirtisiz ve düzenli adet gören kadında sık; biyolojik olarak inaktiftir." },
        { title: "Makroprolaktinemi doğrulanınca MR ve kabergolini iptal et", why: "Gereksiz görüntüleme insidentalomaya, ilaç yan etkiye yol açar." },
        { title: "İnfertilitenin asıl nedenine odaklan", why: "Erkek faktör belgelenmiş; tedavi gecikmemeli." }
      ],
      pearl: "Belirtisiz, düzenli adet gören kadında hafif prolaktin yüksekliği: MR'den önce makroprolaktin.",
      pitfall: "Her prolaktin yüksekliğini prolaktinoma sayıp MR ve kabergolin istemek."
    },
    {
      id: "m11-p5",
      title: "“Optimal aralık” peşinde: TSH 0,02, kalsiyum 12,6",
      who: "58 yaşında kadın, bir wellness kliniğinin düzenli müşterisi",
      tags: ["kadın", "50'ler", "aşırı tedavi", "levotiroksin", "acil yönlendirme"],
      system: "İletişim (tiroid) / Yapısal (kemik, böbrek)",
      level: 3,
      complaint: "“Son haftalarda çok susuyorum, kalbim çarpıyor, kabızım ve kafam karışık; tahlillerim ‘optimal’ olmalıydı.”",
      history: "TSH 3,1 iken “fonksiyonel hipotiroidi” denilerek levotiroksin 100 µg ve liyotironin 10 µg başlanmış. Ferritin 45 “optimal 70+” denilerek günlük demir; 25(OH)D 34 “optimal 80+” denilerek haftada 3 kez 50.000 IU D vitamini + K2 + kalsiyum. 8 aydır bu rejimde. Osteopeni (T -1,8) var. Hipertansiyon için hidroklorotiyazid kullanıyor.",
      findings: [
        "TSH 0,02 mIU/L, sT4 üst sınırda, sT3 yüksek; EKG'de paroksismal AF",
        "Ca 12,6 mg/dL, PTH baskılı, 25(OH)D 168 ng/mL",
        "Kreatinin 1,6 mg/dL (bazal 0,8), idrar Ca yüksek",
        "Ferritin 310 ng/mL, TSAT %52"
      ],
      redFlags: [
        "Önce: semptomatik hiperkalsemi ve akut böbrek hasarı (aynı gün acil değerlendirme)",
        "Yeni AF (iyatrojenik tirotoksikoz) ve inme riski",
        "Tiyazid hiperkalsemiyi ağırlaştırır"
      ],
      atm: {
        a: ["Osteopeni, “daha fazlası daha iyi” inancı"],
        t: ["Doğrulanmamış “optimal aralık”lara göre tedavi"],
        m: [
          "Çoklu takviye ve hormon kullanımı",
          "Tiyazidle kalsiyum atılımının azalması",
          "Laboratuvarı izleyen ama klinik sonucu izlemeyen takip"
        ]
      },
      priorities: [
        { title: "Acil: hiperkalsemi ve böbrek hasarı tedavisi (D, kalsiyum ve tiyazidi kes, hidrasyon)", why: "Ca >12 + AKİ + bilinç değişikliği acil durumdur; D vitamini haftalar boyunca salınmaya devam eder." },
        { title: "AF değerlendirmesi ve antikoagülasyon kararı", why: "Tirotoksikoz kaynaklı AF'de inme riski hesaplanır, hız kontrolü sağlanır." },
        { title: "Liyotironini kes, levotiroksini kes veya belirgin azalt; 6–8 haftada TSH", why: "Başlangıç TSH'si normaldi; tedavi endikasyonu yoktu." },
        { title: "Demiri kes; TSAT yüksekliğini tekrarla", why: "Demir eksikliği yoktu; aşırı yükleme ve HFE durumu değerlendirilir." },
        { title: "Kemik planını kanıta dayalı yeniden kur", why: "İyatrojenik tirotoksikoz kemik kaybını hızlandırır; FRAX, protein, egzersiz, uygun D (20–30 ng/mL) ve gerekirse antirezorptif." }
      ],
      pearl: "Normal aralıktaki sonucu “optimal”e çekmek tedavi değil iyatrojenik hastalıktır: TSH 3,1'den AF'ye.",
      pitfall: "Haftalık mega doz D vitamini + kalsiyum + tiyazid kombinasyonunu ve tiroid hormonunu izlemsiz sürdürmek."
    },
    {
      id: "m11-p6",
      title: "İnternetten 84 testlik panel: on iki “yıldız” ve bir gerçek bulgu",
      who: "29 yaşında erkek, uzaktan çalışan yazılım geliştirici",
      tags: ["erkek", "20'ler", "tüketiciye doğrudan test", "sağlık kaygısı", "insidentaloma"],
      system: "Laboratuvar / İletişim",
      level: 2,
      complaint: "“Kendimi iyi hissediyorum ama 84 testlik panelimde 12 değer kırmızı; hangisi tehlikeli?”",
      history: "Giyilebilir cihaz verilerini takip ediyor; uyku ve kalp hızı değişkenliği “optimal” değil diye kaygılı. Uygulama üzerinden 84 testlik panel satın almış; kan, 18 saatlik aralıklı oruç sonrası ve ağır bacak antrenmanının ertesi günü, öğleden sonra alınmış. Takviyeleri: kreatin, yüksek doz biotin içeren multivitamin, çinko. Uygulama sonuçlara göre 6 yeni takviye önermiş.",
      findings: [
        "İndirekt bilirubin 2,1 mg/dL (açlıkla artan, hemoliz yok): Gilbert ile uyumlu",
        "CK 2.400 U/L, AST 68 U/L, kreatinin 1,35 mg/dL (eGFR “düşük”): egzersiz + kreatin",
        "Total testosteron 380 ng/dL (öğleden sonra), TSH 0,6 (biotin?), homosistein 13 µmol/L",
        "Lökosit 3.800/µL, nötrofil 1.700/µL",
        "Trombosit 92.000/µL (önceki yıl 210.000), dalak muayenede ele geliyor"
      ],
      redFlags: [
        "Önce dışla: yeni trombositopeni + splenomegali (kronik karaciğer hastalığı, hematolojik hastalık, EBV/viral enfeksiyon); hematoloji değerlendirmesi ve periferik yayma"
      ],
      atm: {
        a: ["Sağlık kaygısı eğilimi"],
        t: ["Optimizasyon kültürü ve DTC test erişimi"],
        m: ["Uygun olmayan koşullarda alınan örnekler", "Takviye önerisi satan test platformu"]
      },
      priorities: [
        { title: "Gerçek kırmızı bayrağı ayıkla: trombositopeni ve splenomegali", why: "84 sonucun içindeki tek anlamlı sinyal budur; periferik yayma, karaciğer değerlendirmesi, viral seroloji, hematoloji." },
        { title: "Koşul kaynaklı sapmaları açıkla", why: "Gilbert (açlık), CK/AST/kreatinin (egzersiz, kreatin), testosteron (öğleden sonra), TSH (biotin)." },
        { title: "Kararı etkileyenleri uygun koşulda standart laboratuvarda tekrarla", why: "Sabah, egzersizsiz 72 saat, biotinsiz; kreatinin için sistatin C." },
        { title: "Uygulamanın önerdiği takviyeleri başlatma", why: "Doğrulanmamış sonuca dayalı takviye yeni sorunlar ve test interferansları üretir." },
        { title: "Sağlık kaygısını konuş, ölçüm sıklığını sınırla", why: "Gereksiz testler kaygıyı ve inceleme kaskadını besler." }
      ],
      pearl: "Geniş DTC panelinde iş, “yıldızları” saymak değil, içindeki tek gerçek sinyali bulmaktır.",
      pitfall: "Gürültü niteliğindeki 11 sonucu tek tek tedavi etmeye çalışırken trombositopeniyi gözden kaçırmak."
    },
    {
      id: "m11-p7",
      title: "Vücut geliştiricide ALT 88: karaciğer mi, kas mı, steroid mi?",
      who: "27 yaşında erkek, amatör vücut geliştirme sporcusu",
      tags: ["erkek", "20'ler", "sporcu", "kreatin", "anabolik steroid"],
      system: "Biyotransformasyon / Yapısal",
      level: 2,
      complaint: "“Sigorta muayenesinde karaciğer enzimlerim yüksek çıktı, böbreklerim de bozukmuş; spor yapmayı bırakmam mı gerekiyor?”",
      history: "Haftada 6 gün ağırlık antrenmanı; tahlilden bir gün önce yoğun bacak günü. Günde 5 g kreatin, 2–3 ölçek protein tozu. Önce inkâr ettiği, sonra sorulunca kabul ettiği 10 haftalık oral anabolik steroid (oksandrolon) kürü 6 hafta önce bitmiş. Koyu renkli idrar yok. Alkol nadir.",
      findings: [
        "ALT 88 U/L, AST 140 U/L, GGT 18 U/L, bilirubin normal",
        "CK 9.800 U/L",
        "Kreatinin 1,4 mg/dL; sistatin C ile eGFR 104 mL/dk/1,73 m²",
        "HDL 22 mg/dL, LDL 168 mg/dL, Hct %53",
        "7 gün dinlenme sonrası: CK 420, AST 38, ALT 46 U/L"
      ],
      redFlags: [
        "Önce dışla: rabdomiyoliz (koyu idrar, belirgin kas ağrısı, CK çok yüksek + böbrek işlev bozukluğu)",
        "Oral anabolik steroide bağlı kolestatik hepatit, polisitemi ve dislipidemi"
      ],
      atm: {
        a: ["Yüksek kas kütlesi"],
        t: ["Ağır antrenmanın ertesi günü alınan kan"],
        m: [
          "Kreatin ve protein tozu",
          "Anabolik steroid kullanımı",
          "Laboratuvar yorumunun bağlamdan kopuk yapılması"
        ]
      },
      priorities: [
        { title: "Rabdomiyoliz belirtilerini sorgula; hidrasyon", why: "Klinik rabdomiyoliz acil durumdur; burada belirti yok." },
        { title: "7 gün antrenmansız dönemden sonra CK ve transaminazları tekrarla", why: "Kas kaynaklı yükseklik hızla düşer; karaciğer kaynaklı genellikle düşmez." },
        { title: "Böbrek işlevini sistatin C ile doğrula", why: "Kas kütlesi ve kreatin kreatinini yükseltir." },
        { title: "Anabolik steroidin etkilerini değerlendir: hematokrit, lipidler, karaciğer, LH/FSH ve testosteron", why: "Asıl uzun vadeli risk buradadır; HPG ekseni baskılanması ve infertilite riski konuşulur." },
        { title: "Yargısız danışmanlık ve kullanım bırakma planı", why: "Gizleme eğilimi yüksektir; güven ilişkisi doğru öyküyü sağlar." }
      ],
      pearl: "AST > ALT, normal GGT ve çok yüksek CK: karaciğer değil kas; sporcuda tahlilden önce 72 saat ağır egzersiz yok.",
      pitfall: "Kas kaynaklı enzim yüksekliğini karaciğer hastalığı sayıp, asıl riski taşıyan anabolik steroid kullanımını sormamak."
    },
    {
      id: "m11-p8",
      title: "Metformin ve PPI alan 82 yaşında kadın: B12 normal, MMA yüksek",
      who: "82 yaşında kadın, evre 3b kronik böbrek hastası, kızıyla yaşıyor",
      tags: ["kadın", "80'ler", "kronik böbrek hastalığı", "metformin", "polifarmasi"],
      system: "Asimilasyon / İletişim (nörolojik)",
      level: 3,
      complaint: "“Ayaklarım uyuşuyor, yürürken dengem bozuluyor; iki kez düştüm.”",
      history: "12 yıldır tip 2 diyabet: metformin 2 × 1000 mg (eGFR düştüğü halde doz azaltılmamış), 8 yıldır pantoprazol 40 mg, amlodipin, atorvastatin, gabapentin (ağrılı nöropati tanısıyla, böbrek dozuna göre ayarlanmamış). Uyuşma son 6 ayda hızla artmış; unutkanlık ve iştahsızlık eşlik ediyor. Nöropati “diyabete bağlı” kabul edilmiş. HbA1c iyi kontrollü.",
      findings: [
        "B12 330 pg/mL (“normal”), folat normal",
        "MMA 0,62 µmol/L (yüksek), homosistein 21 µmol/L",
        "eGFR 38 mL/dk/1,73 m²; HbA1c %6,4",
        "Hb 10,9 g/dL, MCV 101 fL",
        "Romberg pozitif, vibrasyon duyusu bilekte kayıp; MMSE 24/30"
      ],
      redFlags: [
        "Önce dışla: B12 eksikliğine bağlı subakut kombine dejenerasyon (hızlı ilerleyen propriyoseptif kayıp; geri dönüşsüzleşebilir)",
        "Gabapentin birikimi (KBH'de doz ayarı yok): sersemlik, düşme",
        "Düşmeye bağlı yaralanma"
      ],
      atm: {
        a: ["İleri yaş, atrofik gastrit olasılığı"],
        t: ["Metformin ve PPI ile uzun süreli B12 emilim bozukluğu"],
        m: [
          "Böbrek işlevine göre ayarlanmamış ilaç dozları",
          "Nöropatinin otomatik olarak diyabete bağlanması"
        ]
      },
      priorities: [
        { title: "B12 replasmanına hemen başla (parenteral veya yüksek doz oral), nörolojik izlem", why: "Yüksek MMA böbrek yetmezliğinde kısmen yanıltıcı olsa da yüksek homosistein, makrositoz ve klinik tablo eksikliği destekler; tedavi güvenli, gecikme geri dönüşsüz hasar yapar." },
        { title: "Gabapentin ve metformin dozunu eGFR'ye göre ayarla", why: "eGFR 30–45'te metformin dozu azaltılır; gabapentin birikimi düşmeye katkı yapar." },
        { title: "PPI endikasyonunu gözden geçir, azaltma planı", why: "Uzun PPI B12 ve magnezyum eksikliği, kırık ve enfeksiyon riskiyle ilişkilidir." },
        { title: "Pernisiyöz anemi açısından intrinsik faktör antikoru", why: "Ömür boyu parenteral tedavi gerekip gerekmediğini belirler." },
        { title: "Düşme önleme ve kognitif yeniden değerlendirme", why: "B12 replasmanından 3 ay sonra MMSE ve yürüme yeniden ölçülür." }
      ],
      pearl: "Metformin + PPI + nöropati: “normal” B12'ye güvenme; ama KBH'de MMA da yükselir, tabloyu bütün olarak oku.",
      pitfall: "Nöropatiyi diyabete bağlayıp B12'yi ve böbrek dozu ayarlanmamış ilaçları sorgulamamak."
    }
  ]
});
