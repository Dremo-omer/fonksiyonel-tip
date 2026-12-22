window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m14", no: 14,
  title: "Takviyelerin Yeri ve Kullanımı",
  subtitle: "Kime, hangi formda, ne kadar, ne zamana kadar? Reçete disipliniyle takviye",
  scene: "cell",
  objectives: [
    "Bir takviyenin gerekli olup olmadığına beş geçerli gerekçeyle karar verebileceksiniz.",
    "Elementel miktarı, formu ve alım saatini hastaya açık bir yönergeye çevirebileceksiniz.",
    "Takviye–ilaç etkileşimlerini ve en riskli hasta gruplarını tanıyabileceksiniz.",
    "D, B12, folat, demir, magnezyum, iyot, selenyum ve çinkoyu hedefe göre doz ve süreyle kullanabileceksiniz.",
    "Popüler biyoaktifleri kanıt düzeyine göre sıralayabileceksiniz.",
    "Takviye planını yazabilecek, izleyebilecek ve gereksiz kutuları güvenle kesebileceksiniz."
  ],
  lessons: [
  { id: "m14-l1", title: "Takviyenin Yeri: Beş Geçerli Gerekçe", minutes: 20, scene: "plate", sceneState: "healthy",
    sceneCaption: "Ne görüyorsunuz: Dengeli tabak. Takviye bu tabağın yerine geçmez; tabağın ulaşamadığı belirli bir boşluğu kapatır.",
    blocks: [
      { type: "p", text: "Fonksiyonel tıpta en sık yapılan hata, yaşam tarzı planının yerine uzun bir takviye listesi koymaktır. Takviye bir **ilaç gibi düşünülmelidir**: endikasyonu, dozu, süresi, yan etkisi ve bitiş tarihi vardır. Bu modülde “hangi takviye iyidir?” sorusu yerine “bu hastada bu takviye neyi değiştirecek?” sorusunu soracağız." },
      { type: "h", text: "Beş geçerli gerekçe" },
      { type: "table", head: ["Gerekçe", "Örnek", "Nasıl doğrularsınız?"], rows: [
        ["Kanıtlanmış eksiklik", "Ferritin 9 ng/mL olan kadında demir", "Laboratuvar ve klinik birlikte"],
        ["Artmış gereksinim", "Gebelik öncesi folik asit", "Yaşam dönemi"],
        ["Yetersiz alım veya emilim", "Veganda B12; bariatrik cerrahi sonrası", "Beslenme öyküsü, ameliyat öyküsü"],
        ["İlaca bağlı kayıp", "Metformin kullananda B12", "İlaç listesi ve hedefli test"],
        ["Kanıtlı tedavi endikasyonu", "Kabızlıkta psyllium", "Randomize çalışma ve kılavuz"]
      ] },
      { type: "callout", tone: "tip", title: "Kural", text: "Bu beş gerekçeden hiçbirini yazamıyorsanız takviyeyi de yazmayın. “Zararı olmaz” bir endikasyon değildir." },
      { type: "h", text: "Dolu bardağa su eklemek" },
      { type: "p", text: "Besin ögelerinde ilişki çoğu zaman doğrusal değildir. Eksik kişide küçük bir doz büyük fark yaratır; yeterli kişide aynı doz hiçbir şey yapmaz, çok yüksek doz ise zarar verebilir. Büyük takviye çalışmalarının çoğu, düzeyi zaten yeterli olan sağlıklı kişilerde yapıldığı için “etkisiz” çıkmıştır. Bu sonuç eksik hastayı tedavi etmeyin demek değildir; **dolu bardağı doldurmayın** demektir." },
      { type: "table", head: ["Çalışma veya kılavuz", "Ne gösterdi?", "Pratik karşılığı"], rows: [
        ["VITAL (2022)", "Genel erişkinde günde 2000 IU D vitamini kırığı azaltmadı", "Eksiklik ve risk grubu seçilir, herkese verilmez"],
        ["USPSTF (2022)", "Kalp hastalığı ve kanser önlemede multivitamin için kanıt yetersiz; β-karoten ve E vitamini önerilmez", "Antioksidan kapsülü koruma aracı değildir"],
        ["COSMOS (2024)", "60 yaş üstünde multivitaminle bilişsel puanlarda küçük fayda", "Umut verici, ama demans önleme kanıtı değil"]
      ] },
      { type: "callout", tone: "evidence", title: "Kanıtı okurken", text: "Bir takviyenin kan düzeyini yükseltmesi, hastanın daha iyi olduğunu göstermez. Selenyum Hashimoto'da antikoru düşürebilir; belirtiyi veya levotiroksin ihtiyacını değiştirdiği gösterilmemiştir. Antikor vekil sonuçtur, hasta gerçek sonuçtur." },
      { type: "h", text: "Karar sırası" },
      { type: "priority", title: "Takviye yazmadan önce", items: [
        { title: "Kırmızı bayrağı dışla", why: "Demir eksikliğinin arkasında kolon kanseri olabilir; kapsül tanıyı geciktirir." },
        { title: "Bütün kutuları masaya koydur", why: "Hastaların önemli bölümü takviyeyi ilaç saymaz ve söylemez." },
        { title: "Tabaktan çözülüp çözülmeyeceğine bak", why: "Besin, yanında lif ve protein getirir; doz aşımı riski düşüktür." },
        { title: "Sonuç kararı değiştirecekse ölç", why: "Veganda B12 vermek için düzey beklenmez; demirde ise beklenir." },
        { title: "Tek takviye, tek hedef, tek tarih", why: "Aynı gün başlanan beş üründen hangisinin yaradığını kimse bilemez." }
      ] },
      { type: "case", title: "Nuran Hanım'ın poşeti (kurgusal vaka)", text: "58 yaşında Nuran Hanım yorgunlukla geliyor ve masaya dokuz kutu koyuyor: iki farklı multivitamin, D vitamini, “kemik formülü”, magnezyum + B6, omega-3, kurkumin, kolajen ve kelp. Toplamda B6 günde 58 mg, D vitamini 7.000 IU. Ayaklarında üç aydır uyuşma var. İlk müdahale onuncu kutu değil, **B6 içeren ürünleri kesmektir**. Uyuşma için B12, glukoz ve TSH istenir; kelp de tiroid değerlendirmesi bitene kadar durdurulur." },
      { type: "reflect", text: "Son bir ayda önerdiğiniz veya kullandığınız bir takviyeyi düşünün. Beş gerekçeden hangisine giriyordu? Bitiş tarihi var mıydı?" }
    ],
    pearls: [
      "Beş gerekçe: eksiklik, artmış gereksinim, yetersiz alım/emilim, ilaca bağlı kayıp, kanıtlı endikasyon. Hiçbiri yoksa takviye de yok.",
      "Dolu bardağa su eklenmez: yeterli kişide takviye çoğu zaman etkisizdir.",
      "Kan düzeyini yükseltmek tedavi başarısı değildir; hastanın sonucunu ölçün.",
      "En iyi ilk takviye müdahalesi bazen bir kutuyu kesmektir.",
      "“İlaç kullanıyor musunuz?” yetmez; “vitamin, bitki, çay, toz, damla?” diye sorun."
    ],
    quiz: [
      { q: "Hangisi takviye için geçerli bir gerekçedir?", options: ["Sosyal medyada çok önerilmesi", "Hastanın kendini “yavaş” hissetmesi", "Uzun süredir metformin kullanan hastada düşük B12", "Ürünün doğal olması"], answer: 2, explain: "İlaca bağlı, laboratuvarla doğrulanmış eksiklik açık bir gerekçedir." },
      { q: "VITAL çalışmasının kırık sonucu nasıl yorumlanmalıdır?", options: ["Eksikliğe göre seçilmemiş genel erişkinde rutin D vitamini kırığı azaltmadı", "D vitamini hiç kimseye verilmemeli", "Eksik hasta da tedavi edilmemeli", "Doz 10 katına çıkarılmalı"], answer: 0, explain: "Çalışma eksik hastaları seçmedi. Belgelenmiş eksiklik ve osteomalazi tedavisi ayrı bir sorudur." },
      { q: "Nuran Hanım'da uyuşmaya yönelik ilk adım nedir?", options: ["Alfa lipoik asit eklemek", "B6 dozunu artırmak", "Kolajeni değiştirmek", "B6 içeren ürünleri kesip nedenleri araştırmak"], answer: 3, explain: "Günde 58 mg B6 duyusal nöropati yapabilir. Kesilir; B12, glukoz ve TSH bakılır." },
      { type: "order", q: "Takviye kararının sırasını kurun.", items: ["Kırmızı bayrakları dışla", "Kullanılan bütün ürünleri listele", "Besinle çözülür mü, değerlendir", "Gerekiyorsa hedefli test iste", "Tek ürünü hedef ve bitiş tarihiyle başlat"], explain: "Önce güvenlik ve mevcut yük; ürün eklemek en son basamaktır." }
    ] },
  { id: "m14-l2", title: "Form, Doz ve Zamanlama: Etiketi Okumak", minutes: 20, scene: "gut", sceneState: "healthy",
    sceneCaption: "Ne görüyorsunuz: Bağırsak bariyeri. Mineraller burada aynı taşıyıcılar için yarışır; form ve saat emilimi değiştirir.",
    blocks: [
      { type: "p", text: "Aynı “500 mg” yazısı iki kutuda çok farklı anlamlara gelebilir. Etikette aradığımız sayı **elementel miktardır**: tuzun değil, vücudun kullanacağı mineralin ağırlığı." },
      { type: "h", text: "Tuz ağırlığı ile elementel miktar" },
      { type: "table", head: ["Bileşik", "Elementel oran (yaklaşık)", "Klinik not"], rows: [
        ["Magnezyum oksit", "%60", "Az emilir, dışkıyı yumuşatır"],
        ["Magnezyum sitrat", "%16", "Daha iyi çözünür, hafif laksatif"],
        ["Magnezyum bisglisinat", "%14", "İshali daha azdır; uykuya üstünlüğü kanıtlı değil"],
        ["Kalsiyum karbonat", "%40", "Yemekle; mide asidi ister"],
        ["Kalsiyum sitrat", "%21", "PPI kullanana ve bariatrik hastaya uygun"],
        ["Ferröz sülfat (kuru olmayan)", "%20", "325 mg tablet yaklaşık 65 mg demir içerir"],
        ["Ferröz fumarat", "%33", "Aynı elementel dozda yan etkisi benzer"],
        ["Çinko glukonat", "%14", "Pastil formunda sık"]
      ] },
      { type: "callout", tone: "tip", title: "Etiket okuma sırası", text: "**1)** Elementel miktar. **2)** O miktar kaç kapsülde? **3)** Form. **4)** Diğer içerikler: gizli B6, piperin, yeşil çay özütü. **5)** Seri numarası ve son kullanma tarihi. Balık yağında toplam yağı değil EPA + DHA'yı toplayın." },
      { type: "h", text: "Birim tuzağı" },
      { type: "list", items: [
        "**D vitamini:** 1 µg = 40 IU. 25 µg, 1000 IU demektir.",
        "**Demir:** Reçetedeki 100 mg tuz mu, elementel mi? Yazarken “elementel” kelimesini ekleyin.",
        "**Folat:** Takviyedeki folik asit, besin folatından daha iyi emilir; bu yüzden etikette DFE yazabilir.",
        "**Probiyotik:** CFU sayısı üretim gününe değil, raf ömrünün sonuna ait olmalıdır."
      ] },
      { type: "h", text: "Saat ve eşlik" },
      { type: "table", head: ["Takviye", "Ne zaman?", "Neyden uzak?"], rows: [
        ["Demir", "Sabah, aç; günde bir veya gün aşırı", "Çay, kahve, süt, kalsiyum: 2 saat"],
        ["D, E, K, omega-3, CoQ10", "Yağ içeren öğünle", "Orlistat, safra asidi bağlayıcı"],
        ["Kalsiyum karbonat", "Yemekle, en çok 500 mg", "Demir, levotiroksin"],
        ["Magnezyum", "Yemekle veya akşam", "Kinolon, tetrasiklin, bifosfonat"],
        ["Psyllium", "Bol suyla", "Bütün ilaçlar: 2 saat"],
        ["Bütün mineraller", "Levotiroksinden 4 saat sonra", "Levotiroksin"]
      ] },
      { type: "callout", tone: "evidence", title: "Orta kanıt: Demiri azaltarak daha çok emdirmek", text: "Bir doz demir, hepsidini yükseltir ve izleyen dozun emilimini yaklaşık bir gün boyunca baskılar. Stoffel ve arkadaşlarının demiri düşük kadınlarda yaptığı çalışmada gün aşırı alım, ardışık günlere göre doz başına emilimi artırdı. Belirgin anemide günlük tek doz da uygundur; bölünmüş dozun üstünlüğü yoktur." },
      { type: "h", text: "Emilimde yarış" },
      { type: "p", text: "Kalsiyum, demir, çinko ve magnezyum yüksek dozda birbirinin önünü keser. Çinko uzun sürede bağırsak hücresinde bakırı bağlayan **metallotioneini** artırır; bakır dışkıyla kaybolur. Sonuç aylar sonra anemi, nötropeni ve yürüme bozukluğu olabilir. Bu yüzden mineraller “ne kadar çok, o kadar iyi” mantığıyla birleştirilmez." },
      { type: "scene", scene: "vitd", state: "all", caption: "D vitamininin iki aktivasyon basamağı: karaciğer ve böbrek. Hangi basamağın bozuk olduğu, hangi formun gerektiğini belirler." }
    ],
    pearls: [
      "Etikette tuzun değil, elementel mineralin miligramını okuyun.",
      "Levotiroksin yalnız kalmayı sever: minerallerle arasında 4 saat bırakın.",
      "Demiri günde üç kez vermek emilimi üçe katlamaz; hepsidin kapıyı kapatır.",
      "PPI kullanan hastada kalsiyum karbonat yerine sitrat düşünün.",
      "1000 mg balık yağı, 1000 mg omega-3 değildir."
    ],
    quiz: [
      { q: "325 mg ferröz sülfat (kuru olmayan) yaklaşık kaç mg elementel demir içerir?", options: ["325 mg", "65 mg", "165 mg", "10 mg"], answer: 1, explain: "Yaklaşık %20'si elementel demirdir: 65 mg." },
      { q: "PPI kullanan osteoporozlu hastada kalsiyum takviyesi gerekiyorsa en uygun form hangisidir?", options: ["Kalsiyum karbonat, aç", "Demirle birlikte karbonat", "Kalsiyum sitrat", "Tek seferde 1500 mg"], answer: 2, explain: "Sitratın emilimi mide asidine daha az bağlıdır." },
      { q: "Demirin gün aşırı verilmesinin dayandığı mekanizma nedir?", options: ["Hepsidinin bir dozdan sonra yükselmesi", "Demirin böbrekten atılması", "Ferritinin demiri yok etmesi", "Tiroid hormonunun azalması"], answer: 0, explain: "Hepsidin ferroportini azaltır ve sonraki dozun emilimini düşürür." },
      { q: "Kabızlığı olan, böbrek işlevi normal hastada hangi magnezyum formu mantıklıdır?", options: ["Bisglisinat, çünkü hiç emilmez", "Hiçbiri, magnezyum kabız yapar", "Yalnız damar içi", "Oksit veya sitrat, çünkü dışkıyı yumuşatır"], answer: 3, explain: "Ozmotik etki burada istenen etkidir." }
    ] },
  { id: "m14-l3", title: "Güvenlik: Takviye–İlaç Etkileşimleri ve Riskli Hastalar", minutes: 25, scene: "liver", sceneState: "overload",
    sceneCaption: "Ne görüyorsunuz: Yüklenmiş karaciğer. Birçok takviye ilaçlarla aynı enzim ve taşıyıcıları kullanır.",
    blocks: [
      { type: "p", text: "“Doğal” kelimesi farmakolojik bir sınıf değildir. Etkileşimleri ezberlemek yerine dört mekanizmayla düşünün; yeni bir ürünle karşılaştığınızda da doğru soruyu sorarsınız." },
      { type: "steps", items: [
        { title: "Emilimi bağlar", text: "Mineral, lif veya kömür ilacı bağırsakta tutar. Çözüm çoğu zaman **saat ayırmaktır**." },
        { title: "Yıkımı değiştirir", text: "Sarı kantaron CYP3A4 ve P-gp'yi hızlandırır, ilaç düşer. Berberin ve greyfurt yavaşlatır, ilaç yükselir. Saat ayırmak **çözmez**." },
        { title: "Aynı etkiyi ekler", text: "Kırmızı maya + statin, 5-HTP + SSRI, potasyum + spironolakton. İki ılımlı etki bir tehlikeye dönüşür." },
        { title: "Testi yanıltır", text: "Biotin TSH'yi, kreatin kreatinini etkiler. Hasta değil, ölçüm değişmiştir." }
      ] },
      { type: "h", text: "Önce bunları yakalayın" },
      { type: "table", head: ["İlaç", "Takviye", "Olası sonuç"], rows: [
        ["Varfarin", "K vitamini, sarı kantaron", "INR düşer, pıhtı"],
        ["Varfarin, DOAK, antiagregan", "Yüksek doz omega-3, E vitamini, ginkgo, kurkumin", "Kanama eğilimi"],
        ["DOAK, doğum kontrol hapı, siklosporin, takrolimus", "Sarı kantaron", "İlaç düzeyi düşer: pıhtı, gebelik, organ reddi"],
        ["SSRI, SNRI, MAOİ, tramadol", "5-HTP, triptofan, sarı kantaron", "Serotonin sendromu"],
        ["Statin", "Kırmızı maya pirinci", "Rabdomiyoliz"],
        ["ACE inhibitörü, ARB, spironolakton", "Potasyum, potasyumlu tuz", "Hiperkalemi"],
        ["Tiyazid", "Kalsiyum + D vitamini", "Hiperkalsemi"],
        ["Diüretik, digoksin", "Meyan kökü", "Hipokalemi, hipertansiyon, aritmi"],
        ["İnsülin, sülfonilüre", "Berberin, alfa lipoik asit", "Hipoglisemi"],
        ["Levotiroksin, kinolon, tetrasiklin, bifosfonat, dolutegravir", "Ca, Fe, Mg, Zn", "İlaç emilmez"]
      ] },
      { type: "callout", tone: "warn", title: "Saat ayırmanın çözmediği etkileşimler", text: "Sarı kantaron, berberin ve kırmızı maya sabah-akşam ayrılarak güvenli hâle gelmez. Enzim ve kas etkisi gün boyu sürer. Sarı kantaronun etkisi kesildikten sonra yaklaşık iki hafta devam eder." },
      { type: "h", text: "Riskli hasta grupları" },
      { type: "table", head: ["Hasta", "Özellikle sorun"], rows: [
        ["Böbrek hastalığı", "Magnezyum (eGFR <30 kontrendike), potasyum, fosfor, yüksek doz C vitamini, içeriği bilinmeyen bitkiler"],
        ["Gebelik", "Retinol: günde 3000 µg üstü teratojen olabilir. Ashwagandha, berberin ve sarı kantarondan kaçının"],
        ["Karaciğer hastalığı", "Yeşil çay özütü, kurkumin özütü, ashwagandha, kırmızı maya"],
        ["Sigara içen", "β-karoten takviyesi akciğer kanserini artırmıştır"],
        ["Hemokromatoz", "Demir ve C vitamini takviyesi"],
        ["Ameliyat bekleyen", "Kanama, sedasyon ve glukoz etkili ürünler"],
        ["Bağışıklığı baskılanmış", "Canlı probiyotik, etkileşimli bitkiler"]
      ] },
      { type: "h", text: "Karaciğer: artan sorun" },
      { type: "p", text: "ABD verilerinde yetişkinlerin yaklaşık **%4,7'si** son 30 günde karaciğere zarar verebilen altı bitkiselden birini kullanmıştı: zerdeçal, yeşil çay özütü, ashwagandha, Garcinia, kırmızı maya ve karayılan otu. Kaşıntı, koyu idrar veya sarılık varsa önce ürünü kesin; ALT, ALP, bilirubin ve **INR** isteyin. Sarılıkla birlikte bilinç değişikliği veya INR yükselmesi acildir." },
      { type: "h", text: "Ameliyat öncesi" },
      { type: "p", text: "Perioperatif uzlaşı raporu, faydası gösterilmemiş bitkisel ürünleri ameliyattan önce kesmenin kaybı az bir seçim olduğunu söyler. Uygulamada birçok merkez yaklaşık **iki hafta** önce keser; ürün bazlı kararı anestezi ekibi verir. Hastanın kendi kendine kesmemesi gerekenler de vardır: bariatrik cerrahi vitaminleri veya B12 eksikliği tedavisi gibi." },
      { type: "h", text: "Laboratuvarı yanıltanlar" },
      { type: "list", items: [
        "**Biotin:** Yönteme göre TSH'yi yalancı düşük, serbest T4'ü yalancı yüksek gösterir. Troponini yalancı düşük gösterebilir; göğüs ağrısında laboratuvara haber verin.",
        "**Kreatin:** Kreatinini hafif yükseltir; sistatin C ile ayırın.",
        "**Yüksek doz C vitamini:** Bazı glukometrelerde yalancı yüksek glukoz verir."
      ] },
      { type: "case", title: "Emre Bey'in çayı (kurgusal vaka)", text: "39 yaşında, böbrek nakilli Emre Bey üç haftadır “moral için” sarı kantaron çayı ve kapsülü kullanıyor. Kreatinini 1,2'den 1,9'a çıkmış, takrolimus düzeyi belirgin düşük. Bu bir takviye danışmanlığı değil, **aynı gün nakil merkezi** işidir. Ürün durdurulur; ilaç dozunu nakil ekibi ayarlar, çünkü enzim etkisi geçerken düzey bu kez yükselebilir." }
    ],
    pearls: [
      "Dört mekanizma: bağlar, yıkımı değiştirir, aynı etkiyi ekler, testi yanıltır.",
      "Sarı kantaronu gören herkes ilaç listesinin tamamını yeniden okur.",
      "Kaşıntı + koyu idrar + bitkisel özüt: önce kes, sonra ALT, bilirubin ve INR.",
      "Göğüs ağrısında biotin sorusu hayat kurtarabilir: troponin yalancı düşük çıkabilir.",
      "Emilim etkileşimi saatle çözülür, enzim etkileşimi çözülmez."
    ],
    quiz: [
      { q: "Hangi etkileşim dozların saatini ayırarak çözülebilir?", options: ["Sarı kantaron – takrolimus", "Kalsiyum – levotiroksin", "Kırmızı maya – atorvastatin", "5-HTP – sertralin"], answer: 1, explain: "Kalsiyum ilacı bağırsakta bağlar; 4 saat ara yeterlidir. Diğerleri sistemik etkidir." },
      { q: "Hasta klinik olarak ötiroid; TSH çok düşük, serbest T4 yüksek. Saç vitamini kullanıyor. İlk adım?", options: ["Antitiroid ilaç başlamak", "Radyoaktif iyot", "Biotini kesip testi tekrarlamak", "Selenyum başlamak"], answer: 2, explain: "Biotin bazı yöntemlerde Graves benzeri tablo yaratır." },
      { q: "Böbrek nakilli hastada sarı kantaron kullanımı saptandı ve kreatinin yükselmiş. Doğru davranış?", options: ["Aynı gün nakil merkeziyle görüşmek", "Bir ay sonra kontrol", "Takrolimusu kendiniz iki katına çıkarmak", "Çayı azaltmak"], answer: 0, explain: "Olası rejeksiyon acildir; doz ayarı düzey izlemiyle nakil ekibinindir." },
      { q: "Magnezyum takviyesi hangi hastada kontrendikedir?", options: ["Migrenli genç kadın", "Kabız hasta", "Bacak krampı olan sporcu", "eGFR 24 olan hasta"], answer: 3, explain: "eGFR 30'un altında magnezyum birikir; hipotansiyon ve solunum baskılanması yapabilir." }
    ] },
  { id: "m14-l4", title: "Mikrobesinler: Hedefe Göre Doz ve Süre", minutes: 25, scene: "cell", sceneState: "overview",
    sceneCaption: "Ne görüyorsunuz: Hücre. Mikrobesinler enzimlerin yardımcı parçalarıdır; eksik parça tamamlanınca iş yürür, fazlası hızı artırmaz.",
    blocks: [
      { type: "p", text: "Modül 3'te eksiklikleri nasıl tanıdığınızı gördünüz. Burada soru şudur: **Tanı kondu, şimdi ne yazacağım ve ne zaman duracağım?** Ayrıntılı kartlar “Takviyeler” sayfasındadır." },
      { type: "h", text: "Tek bakışta tedavi ve bitiş" },
      { type: "table", head: ["Besin", "Tedavi veya koruma", "Ne zaman bakılır, ne zaman biter?"], rows: [
        ["D vitamini", "Eksiklikte sık şema 50.000 IU/hafta, 6–8 hafta; sonra 800–2000 IU/gün", "3. ayda 25(OH)D ve kalsiyum; hedefe ulaşınca idame"],
        ["B12", "Nörolojik bulgu varsa enjeksiyon; yoksa oral 1000 µg/gün", "4–8 haftada hemogram; neden kalıcıysa ömür boyu"],
        ["Folik asit", "Gebelikten en az 1 ay önce 400 µg/gün; yüksek riskte 4–5 mg", "İlk 12 haftanın sonunda yeniden değerlendir"],
        ["Demir", "40–100 mg elementel, günde bir veya gün aşırı", "2–4 haftada Hb; düzelince yaklaşık 3 ay daha"],
        ["Magnezyum", "200–400 mg/gün; migrende 400–600 mg", "Migren günlüğü 8–12 hafta; fayda yoksa kes"],
        ["İyot", "Gebelik ve emzirmede 150 µg/gün", "Emzirme bitince"],
        ["Selenyum", "Hafif, yeni Graves orbitopatisinde günde 2 kez 100 µg", "6 ay, sonra kes"],
        ["Çinko", "10–25 mg/gün", "Birkaç hafta; uzarsa bakır izle"]
      ] },
      { type: "callout", tone: "evidence", title: "Güçlü kanıt: Folik asit", text: "Gebelik öncesi başlanan folik asit nöral tüp defektini belirgin azaltır. Nöral tüp, gebeliğin yaklaşık 28. gününde kapanır; çoğu kadın gebeliğini henüz yeni öğrenmiştir. Bu yüzden takviye test pozitif olduktan sonra değil, **öncesinde** başlar." },
      { type: "h", text: "D vitamini: kime test, kime doğrudan takviye?" },
      { type: "list", items: [
        "**Test:** Osteoporoz, malabsorpsiyon, bariatrik cerrahi, KBH, hiperparatiroidi, kemik ağrısı ve proksimal kas güçsüzlüğü.",
        "**Testsiz günlük takviye:** 75 yaş üstü, gebelik ve yüksek riskli prediyabet (Endocrine Society 2024).",
        "**İkisi de rutin değil:** Risk etkeni olmayan 50 yaş altı erişkin.",
        "**Mega dozdan kaçının:** Yayımlanmış bir vakada 20 ay boyunca günde ortalama 130.000 IU alan kadında hiperkalsemi ve akut böbrek hasarı gelişti; D düzeyi 18 ayda normale döndü."
      ] },
      { type: "h", text: "Demir: tedavi ederken nedeni aramak" },
      { type: "p", text: "Demir tedavisine yanıt vermeyen hastada beş soru sorun: Gerçekten alıyor mu? Çayla mı alıyor? PPI kullanıyor mu? Çölyak, *H. pylori* veya otoimmün gastrit var mı? Kanama sürüyor mu? Yanıtsızlık, kanamanın sürmesi, bariatrik cerrahi veya aktif inflamatuvar bağırsak hastalığında **damar içi demir** düşünülür." },
      { type: "h", text: "İki ucu keskin mineraller" },
      { type: "table", head: ["Mineral", "Azı", "Fazlası"], rows: [
        ["İyot", "Guatr, hipotiroidi, gebelikte gelişim riski", "Tirotoksikoz veya hipotiroidi"],
        ["Selenyum", "Nadir; ağır malabsorpsiyon", "Saç ve tırnak kaybı, tip 2 diyabet sinyali"],
        ["Çinko", "Tat bozukluğu, yara iyileşmesinde gecikme", "Bakır eksikliği: anemi, nötropeni, miyelonöropati"],
        ["Demir", "Anemi, huzursuz bacak", "Aşırı yük; çocukta ölümcül zehirlenme"],
        ["Kalsiyum", "Kemik kaybı", "Taş, hiperkalsemi"]
      ] },
      { type: "callout", tone: "warn", title: "Folik asit B12'yi gizler", text: "Folik asit makrositer anemiyi düzeltebilir, B12 eksikliğinin sinir hasarı ise sürer. Makrositozda ikisine birlikte bakın; uyuşma varsa sonucu beklerken bile B12 tedavisini geciktirmeyin." },
      { type: "scene", scene: "metil", state: "all", caption: "Folat ve B12'nin buluştuğu yer: metionin döngüsü. B12 yoksa folat metil formunda tuzağa düşer." }
    ],
    pearls: [
      "Her mikrobesin reçetesinde iki tarih yazılıdır: kontrol tarihi ve bitiş tarihi.",
      "Nöral tüp yaklaşık 28. günde kapanır: folik asit gebelik testini beklemez.",
      "Demire yanıt yoksa dozu değil, uyumu, emilimi ve kanamayı sorgulayın.",
      "Anemi + nötropeni + ataksi ve normal B12: bakıra bakın, çinkoyu sorun.",
      "Graves orbitopatisinde selenyum 6 aydır, ömür boyu değildir."
    ],
    quiz: [
      { q: "Ayaklarında uyuşma ve denge kaybı olan veganda B12 110 pg/mL. En uygun tedavi?", options: ["Yalnız folik asit", "Enjeksiyonla B12 başlamak", "B6 100 mg/gün", "Yalnız diyet önerisi"], answer: 1, explain: "Nörolojik bulgu varsa parenteral B12 ile başlanır; gecikme kalıcı hasar bırakabilir." },
      { q: "Hb'si demirle 6 haftada yükselmeyen 66 yaşında erkekte ilk düşünce?", options: ["Dozu üç katına çıkarmak", "Çinko eklemek", "Uyum, emilim ve sindirim kanalı kanamasını araştırmak", "Demiri kesip beklemek"], answer: 2, explain: "Bu yaşta demir eksikliği anemisinde sindirim kanalı incelemesi zaten gereklidir." },
      { q: "Uzun süre yüksek doz çinko kullanan hastada anemi, nötropeni ve ataksi var. Hangi test?", options: ["Serum bakır", "Vitamin A", "İdrar iyotu", "Kortizol"], answer: 0, explain: "Çinko bakır emilimini baskılar; bakır eksikliği B12 eksikliğini taklit eder." },
      { q: "Folik asit takviyesi en geç ne zaman başlamalıdır?", options: ["Test pozitif olunca", "İkinci trimesterde", "Doğumdan sonra", "Gebelikten en az bir ay önce"], answer: 3, explain: "Nöral tüp, çoğu kadın gebeliğini yeni öğrenirken kapanır." }
    ] },
  { id: "m14-l5", title: "Biyoaktifler ve Bitkiseller: Kanıta Göre Sıralamak", minutes: 25, scene: "mito", sceneState: "healthy",
    sceneCaption: "Ne görüyorsunuz: Mitokondri. CoQ10 ve kreatin gibi maddeler burada görev yapar; mekanizmanın güzel olması klinik faydayı kanıtlamaz.",
    blocks: [
      { type: "p", text: "Biyoaktiflerde tuzak, **mekanizmanın kanıt sanılmasıdır**. Kurkumin deney kabında inflamasyonu baskılar; bu, dizinizin daha az ağrıyacağını tek başına göstermez. Aşağıdaki sıralama insan çalışmalarındaki sonuca dayanır." },
      { type: "table", head: ["Kanıt", "Takviye ve endikasyon", "Beklenen etki"], rows: [
        ["Güçlü", "Psyllium: LDL ve kabızlık", "LDL'de yaklaşık %5–10 düşüş"],
        ["Güçlü", "Kreatin + direnç egzersizi: güç", "Küçük-orta kazanç"],
        ["Güçlü", "Omega-3 (2–4 g): yüksek trigliserid", "Yaklaşık %20–30 düşüş"],
        ["Orta", "Kurkumin: diz osteoartriti", "Kısa süreli ağrı azalması"],
        ["Orta", "S. boulardii, LGG: antibiyotik ishali", "Riskte azalma"],
        ["Zayıf", "CoQ10: migren, kalp yetmezliği", "Küçük çalışmalar"],
        ["Zayıf", "Ashwagandha: stres; L-teanin: gerginlik", "Kısa çalışmalar, küçük etki"],
        ["Zayıf", "Berberin: glukoz ve lipid", "Kısa çalışmalar; olay verisi yok"],
        ["Yararsız", "“Detoks” karışımları, sağlıklı kişide biotin", "Maliyet ve risk"]
      ] },
      { type: "h", text: "Omega-3: doz soruyu değiştirir" },
      { type: "p", text: "Yüksek doz omega-3 trigliseridi düşürür, fakat bedeli vardır. Gencer ve arkadaşlarının meta-analizinde atriyal fibrilasyon riski genel olarak arttı (HR 1,25). Risk günde 1 gramın üstünde daha belirgindi (HR 1,49), 1 gram ve altında küçüktü (HR 1,12). AF öyküsü olan hastaya yüksek doz vermeden önce kardiyolojiye danışın." },
      { type: "h", text: "CoQ10 ve statin" },
      { type: "p", text: "Statin, kolesterolle birlikte CoQ10 yapımını da azaltır; mekanizma ikna edicidir. Kas ağrısı çalışmaları ise çelişkilidir. Önce CK, TSH, D vitamini, etkileşen ilaç ve doz gözden geçirilir. Hasta denemek isterse 100–200 mg/gün, **3 ay sınırlı deneme** makuldür; statini kesmenin yerine geçmez." },
      { type: "scene", scene: "ets", state: "all", caption: "CoQ10 elektron taşıma zincirinde gezici taşıyıcıdır. Demir, B2 ve B3 de aynı zincirde çalışır." },
      { type: "h", text: "Probiyotikte üç soru" },
      { type: "steps", items: [
        { title: "Hangi suş?", text: "“Lactobacillus” yeterli değildir; cins, tür ve suş kodu gerekir." },
        { title: "Hangi yakınma?", text: "Antibiyotik ishalindeki kanıt, İBS şişkinliğine taşınamaz." },
        { title: "Ne kadar süre?", text: "İBS'de en çok 12 hafta denenir; belirti puanı değişmezse kesilir." }
      ] },
      { type: "h", text: "Uyku ve ruh hali ürünleri" },
      { type: "list", items: [
        "**Melatonin** saati kaydırır; kronik uykusuzluğun ilk basamağı BDT-İ'dir (Modül 9).",
        "**Sarı kantaron** hafif-orta depresyonda plasebodan üstündür, ama doğum kontrolünden DOAK'a kadar birçok ilacı bozar.",
        "**5-HTP** antidepresanla birleştirilmez.",
        "**Ashwagandha** en çok 8–12 hafta; kaşıntı veya sarılıkta hemen kesilir."
      ] },
      { type: "callout", tone: "warn", title: "“Doğal statin” ve “doğal GLP-1”", text: "Kırmızı maya pirincindeki monakolin K, lovastatinle aynı moleküldür: yan etkisi de aynıdır, dozu ise belirsizdir. Berberin GLP-1 ilacı değildir; kilo etkisi küçüktür. Bu adlar bilgi değil, pazarlamadır." },
      { type: "reflect", text: "Hastanız “Statin istemiyorum, doğal bir şey verin” dedi. Kırmızı mayanın içeriğini suçlamadan iki cümlede nasıl anlatırsınız?" }
    ],
    pearls: [
      "Mekanizma hipotezdir, randomize sonuç kanıttır.",
      "Kırmızı maya pirinci = dozu belirsiz lovastatin.",
      "Omega-3 1 gramın üstüne çıkınca trigliserid düşer, atriyal fibrilasyon riski artar.",
      "Suş adı yazmayan probiyotik, etken maddesi yazmayan ilaç gibidir.",
      "Kreatin egzersizle çalışır; kanepede işe yaramaz."
    ],
    quiz: [
      { q: "AF öyküsü olan hastada günde 4 g omega-3 için en önemli endişe nedir?", options: ["Hipotiroidi", "Atriyal fibrilasyonun tekrarlaması", "Bakır eksikliği", "Taş"], answer: 1, explain: "1 g/gün üstünde HR 1,49 bildirilmiştir." },
      { q: "LDL'si sınırda, kabızlığı olan ve ilaç kullanmayan hastaya kanıtı en güçlü takviye?", options: ["Kolajen", "Berberin", "Psyllium", "K2 vitamini"], answer: 2, explain: "İki hedefe birden etki eder, ucuzdur ve güvenlidir. Bol suyla alınmalıdır." },
      { q: "Kırmızı maya pirinci için doğru ifade hangisidir?", options: ["Monakolin K, lovastatinle aynı moleküldür", "Statinle birleştirmek güvenlidir", "Kas hasarı yapamaz", "Gebelikte tercih edilir"], answer: 0, explain: "Statinin bütün uyarıları geçerlidir." },
      { q: "İBS'li hasta 12 haftadır probiyotik kullanıyor, belirti puanı değişmemiş. Ne yaparsınız?", options: ["Dozu iki katına çıkarırım", "İkinci probiyotik eklerim", "Ömür boyu sürdürürüm", "Keserim ve planı yeniden değerlendiririm"], answer: 3, explain: "Süreli deneme başarısızsa ürün kesilir." }
    ] },
  { id: "m14-l6", title: "Takviye Planını Yazmak, İzlemek ve Kesmek", minutes: 20, scene: "circadian", sceneState: "day",
    sceneCaption: "Ne görüyorsunuz: Günün ritmi. İyi plan, takviyeyi hastanın gerçek gününe yerleştirir: uyanma, öğün, ilaç ve uyku.",
    blocks: [
      { type: "p", text: "İyi bir takviye planı bir kâğıda sığar ve hastanın eşi okuduğunda da anlaşılır. Her satırda yedi bilgi bulunur: **ne, form, elementel doz, saat, neden, kontrol, bitiş**." },
      { type: "h", text: "Örnek plan" },
      { type: "table", head: ["Ürün ve doz", "Saat", "Neden?", "Kontrol ve bitiş"], rows: [
        ["Demir, 60 mg elementel", "Gün aşırı sabah, aç; çaydan 2 saat uzak", "Ferritin 9, yoğun adet", "Hb 4. hafta; düzeldikten 3 ay sonra bitiş"],
        ["B12, 1000 µg", "Kahvaltıyla", "Metformin, B12 170 pg/mL", "8. hafta; metformin sürdükçe yılda bir ölçüm"],
        ["Psyllium, 3 g'dan 7 g'a", "Akşam, 1 bardak suyla; ilaçtan 2 saat ayrı", "Kabızlık", "4. hafta dışkı günlüğü"]
      ] },
      { type: "h", text: "Kaliteli ürün seçmek" },
      { type: "list", items: [
        "Bakanlık onay numarası, üretici adı, seri numarası ve son kullanma tarihi olmalı.",
        "Etken maddenin miktarı açık yazmalı; “özel karışım” ifadesi dozu gizler.",
        "Bağımsız kalite programları vardır: USP, [[NSF Certified for Sport]] ve [[Informed Sport]]. Bunlar içeriği doğrular, **etkinliği doğrulamaz**.",
        "Zayıflama, cinsel güç ve kas geliştirme ürünlerinde gizli ilaç katkısı riski yüksektir.",
        "Hastalık tedavi ettiğini iddia eden takviye, yalnız bu iddiasıyla bile güvenilmezdir."
      ] },
      { type: "callout", tone: "info", title: "Türkiye'de sınırlar", text: "Takviye edici gıdalar Tarım ve Orman Bakanlığı onayıyla satılır ve ilaç değildir. Tebliğin ekinde 11 yaş üstü için günlük en yüksek miktarlar yer alır; örneğin D vitamini 25 µg (1000 IU), magnezyum 250 mg, çinko 15 mg, B6 10 mg, iyot 150 µg. Daha yüksek tedavi dozu hekim kararı ve ilaç ruhsatlı ürün gerektirir. Ekler güncellenir; yazmadan önce yürürlükteki listeye bakın." },
      { type: "h", text: "Takviyeyi kesmek de tedavidir" },
      { type: "steps", items: [
        { title: "Topla", text: "Bütün kutular gelsin; aynı besin ögelerinin toplam günlük dozunu hesaplayın." },
        { title: "Ayır", text: "Üç grup yapın: gerekli, süreli deneme, gereksiz veya riskli." },
        { title: "Önce tehlikeliyi durdur", text: "Etkileşen, üst sınırı aşan ve içeriği bilinmeyen ürünler aynı gün kesilir." },
        { title: "Kalanı birer birer sadeleştir", text: "Belirti geri gelirse hangisinin işe yaradığını öğrenirsiniz." },
        { title: "Yeni listeyi yazdır", text: "Eczacı ve diğer hekimler aynı listeyi görsün." }
      ] },
      { type: "h", text: "Hastayla konuşmak" },
      { type: "p", text: "“Bunların hepsi çöp” cümlesi hastayı kaybettirir ve sonraki ürünü sizden gizletir. Şöyle deneyin: “Kendinize iyi bakmak için emek vermişsiniz. Bu listeyi birlikte güvenli ve sade hâle getirelim. Hangisi size gerçekten iyi geliyor?”" },
      { type: "priority", title: "Kontrol vizitinde sıra", items: [
        { title: "Yeni ilaç başladı mı?", why: "Dün güvenli olan takviye, bugün etkileşebilir." },
        { title: "Yan etki var mı?", why: "İshal, uyuşma, kaşıntı ve çarpıntı en öğretici dört sorudur." },
        { title: "Hedef gerçekleşti mi?", why: "Başta yazılan ölçütle karşılaştırılır; izlenim yanıltır." },
        { title: "Bugün hangisini kesebiliriz?", why: "Her vizitte liste büyüyorsa plan değil, birikim vardır." }
      ] }
    ],
    pearls: [
      "Yedi bilgi: ne, form, elementel doz, saat, neden, kontrol, bitiş.",
      "Kalite sertifikası içeriği doğrular, işe yaradığını değil.",
      "Her vizitte “Bugün hangisini kesebiliriz?” diye sorun.",
      "Hasta takviyesini gizliyorsa sorun üründe değil, konuşmadadır.",
      "Yeni ilaç başlayınca takviye listesi baştan kontrol edilir."
    ],
    quiz: [
      { q: "Takviye planında en sık unutulan bilgi hangisidir ve neden önemlidir?", options: ["Kutunun rengi", "Bitiş veya yeniden değerlendirme tarihi; yoksa geçici deneme kalıcı olur", "Reklamı yapan kişi", "Kapsülün şekli"], answer: 1, explain: "Tarihsiz takviye yıllarca birikir." },
      { q: "Kalite sertifikası neyi gösterir?", options: ["Hastalığı tedavi ettiğini", "Etkileşimi olmadığını", "İçeriğin etikete uyduğunu ve belirli kirleticilerin arandığını", "Herkese uygun olduğunu"], answer: 2, explain: "Etkinlik ve kişisel uygunluk ayrıca değerlendirilir." },
      { type: "order", q: "On iki takviye kullanan hastada sadeleştirme sırasını kurun.", items: ["Bütün kutuları ve toplam dozları çıkar", "Etkileşen ve üst sınırı aşan ürünleri kes", "Kalanları gerekli, deneme ve gereksiz diye ayır", "Gereksizleri birer birer azalt", "Yeni listeyi yaz ve kontrol tarihi ver"], explain: "Önce tam resim, sonra tehlike, ardından yavaş sadeleştirme." },
      { q: "“Özel karışım 1200 mg” yazan ve bileşen miktarlarını vermeyen ürün için doğru yorum?", options: ["Doz bilinemediği için etki ve güvenlik değerlendirilemez", "Güvenlidir", "Daha etkilidir", "Yalnız çocuklara uygundur"], answer: 0, explain: "Dozu bilinmeyen ürün izlenemez." }
    ] }
  ],
  profiles: [
    { id: "m14-p1", title: "Zayıflama kapsülünden sonra gelen sarılık", who: "24 yaşında kadın, diş hekimliği öğrencisi", tags: ["kadın", "20'ler", "yeşil çay özütü", "acil"], system: "Karaciğer", level: 3,
      complaint: "Beş gündür kaşıntı, bulantı ve koyu idrar.", history: "Yedi haftadır internetten aldığı yeşil çay özütü ve Garcinia içeren zayıflama kapsülünü kullanıyor. Alkol yok. Parasetamolü adet ağrısında iki tablet almış. Kaşıntıyı alerji sanıp kapsüle devam etmiş.",
      findings: ["ALT 1.140 U/L, ALP 128 U/L", "Total bilirubin 6,2 mg/dL", "INR 1,6", "Bilinç açık, asteriksis yok"], redFlags: ["Sarılıkla birlikte INR ≥1,5: ağır ilaç hasarı; bugün hastaneye yatış gerekir", "Uyku hali veya konfüzyon gelişirse akut karaciğer yetmezliği"],
      atm: { a: ["Genetik yatkınlık olasılığı"], t: ["Yeşil çay özütü ve Garcinia"], m: ["Belirtiye rağmen kapsüle devam etmek"] },
      priorities: [{ title: "Ürünü kes, aynı gün hastaneye gönder", why: "INR yükselmesi sentez bozukluğunu gösterir." }, { title: "Parasetamol düzeyi, viral ve otoimmün hepatit testleri", why: "Takviye hasarı dışlama tanısıdır." }, { title: "Kutuyu sakla, TÜFAM'a bildir", why: "Gizli katkı ve seri sorunu araştırılabilir." }, { title: "İyileşince beden algısı ve yeme davranışını konuş", why: "Asıl tetikleyici sürerse başka ürün gelir." }],
      pearl: "Yeşil çay içmek ile yeşil çay özütü yutmak farklı risklerdir.", pitfall: "Kaşıntıyı alerji sayıp ALT istemeden antihistaminik vermek." },
    { id: "m14-p2", title: "On dört kutu, bir düşme", who: "81 yaşında erkek, emekli öğretmen, eşiyle yaşıyor", tags: ["erkek", "80'ler", "çoklu ilaç", "deprescribing"], system: "Yapı", level: 2,
      complaint: "Halsizlik, ishal ve geçen hafta banyoda düşme.", history: "Ramipril, spironolakton, apiksaban, metformin ve atorvastatin kullanıyor. Kızı bağışıklık ve hafıza için dokuz takviye almış: magnezyum, potasyumlu tuz, ginkgo, omega-3 3 g, E vitamini ve diğerleri.",
      findings: ["Potasyum 6,1 mmol/L", "eGFR 28 mL/dk", "Magnezyum 3,1 mg/dL", "Kollarda yaygın morluk"], redFlags: ["K 6,1 mmol/L: aynı gün EKG ve acil tedavi", "Apiksabanla düşme: kafa travmasını ayrıntılı sorgula"],
      atm: { a: ["İleri yaş, kronik böbrek hastalığı"], t: ["Potasyumlu tuz ve magnezyum"], m: ["Kanama riskini artıran ürünler", "Tek ve güncel ilaç listesinin olmaması"] },
      priorities: [{ title: "EKG ve acil hiperkalemi tedavisi", why: "Aritmi ölümcül olabilir." }, { title: "Potasyum ve magnezyumu bugün kes", why: "Böbrek ikisini de atamıyor." }, { title: "Ginkgo, E vitamini ve yüksek doz omega-3'ü kes", why: "Apiksabanla kanama ve düşme birleşiyor." }, { title: "Metformin ve spironolaktonu hekimle yeniden değerlendir", why: "eGFR 30'un altında metformin kesilir." }],
      pearl: "“Tansiyona iyi gelen tuz” potasyum klorürdür: ACE inhibitörü ve KBH'de tehlikelidir.", pitfall: "Halsizliğe vitamin eklemek; listeyi toplamamak." },
    { id: "m14-p3", title: "Metformini berberinle değiştiren usta", who: "52 yaşında erkek, oto tamircisi", tags: ["erkek", "50'ler", "diyabet", "berberin"], system: "Metabolik", level: 2,
      complaint: "“Şekerim iyi, ilacı bıraktım” diyor; geceleri sık idrara çıkıyor.", history: "Sekiz ay önce metformini bırakıp berberin başlamış. Metformin ishal yapıyormuş. Hızlı salımlı formu aç karnına alıyormuş.",
      findings: ["HbA1c %9,1 (sekiz ay önce %7,0)", "LDL 148 mg/dL", "Keton negatif", "Ayakta azalmış titreşim duyusu"], redFlags: ["Kilo kaybı, kusma veya keton varlığında aynı gün değerlendirme"],
      atm: { a: ["Babada tip 2 diyabet"], t: ["Metformin ishali"], m: ["Kanıtlı ilacın bırakılması", "Vardiyada düzensiz öğün"] },
      priorities: [{ title: "Suçlamadan neden bıraktığını konuş", why: "Asıl sorun ishaldi ve çözülebilir." }, { title: "Uzatılmış salımlı metformini yemekle, düşük dozdan başlat", why: "Sindirim yan etkisi belirgin azalır." }, { title: "Berberini kes", why: "Birlikte mide yan etkisi artar; uzun dönem sonucu yoktur." }, { title: "Göz, böbrek ve ayak taraması; B12 ölçümü", why: "Nöropatinin iki olası nedeni var." }],
      pearl: "Hasta “doğal”a geçtiyse önce ilacın hangi yan etkisinden kaçtığını sorun.", pitfall: "“Uyumsuz hasta” deyip ishali hiç sormamak." },
    { id: "m14-p4", title: "Planlı gebelik, plansız A vitamini", who: "33 yaşında kadın, grafik tasarımcı", tags: ["kadın", "30'lar", "gebelik öncesi", "folat"], system: "İletişim", level: 1,
      complaint: "Üç ay içinde gebe kalmak istiyor; “en iyi vitaminleri” soruyor.", history: "İki multivitamin ve balık karaciğeri yağı kullanıyor. İnternette “MTHFR'si olan folik asit alamaz” diye okumuş. Epilepsi yok, önceki gebelik yok.",
      findings: ["Toplam retinol 4.200 µg/gün", "Hb 12,6 g/dL, ferritin 24 ng/mL", "TSH 1,9 mIU/L"], redFlags: ["Gebelikte retinol fazlası teratojen olabilir; gebelik varsa kadın doğumla aynı hafta görüşme"],
      atm: { a: ["Düşük ferritin"], t: ["Gebelik planı"], m: ["Ürünlerin çakışması", "MTHFR korkusu"] },
      priorities: [{ title: "Retinol içeren ürünleri bugün kes", why: "Günde 3000 µg üst sınırını aşıyor." }, { title: "Folik asit 400 µg başlat", why: "MTHFR varyantı olanlarda da nöral tüp defektini önleyen form budur." }, { title: "İyot alımını ve iyotlu tuzu değerlendir", why: "Gebelikte gereksinim artar." }, { title: "Demiri besinle destekle, ferritini izle", why: "Gebelik depoyu hızla tüketir." }],
      pearl: "Gebelik öncesinde bir ürün eklenir, birkaç ürün çıkarılır.", pitfall: "“Hepsi vitamin” diyerek toplam retinolü hesaplamamak." },
    { id: "m14-p5", title: "B12 normal, yürüyüş bozuk", who: "67 yaşında erkek, emekli marangoz", tags: ["erkek", "60'lar", "çinko", "bakır", "yanıltıcı lab"], system: "Nörolojik", level: 3,
      complaint: "Altı aydır ayaklarda uyuşma, karanlıkta dengesizlik.", history: "Üst protezi oynadığı için çinkolu yapıştırıcıyı çok kullanıyor; ayrıca prostat için günde 50 mg çinko alıyor. Nörolojide B12 normal bulunmuş, yine de B12 iğnesi yapılmış ve düzelmemiş.",
      findings: ["Hb 10,1 g/dL, nötrofil 1.100/µL", "B12 540 pg/mL, MMA normal", "Romberg pozitif", "Serum bakır 21 µg/dL"], redFlags: ["Hızlı ilerleyen güçsüzlük veya idrar tutamama: acil omurilik görüntülemesi", "Nötropenide ateş: acil"],
      atm: { a: ["Uyumsuz protez"], t: ["Yüksek doz çinko"], m: ["Çinkonun iki kaynaktan sürmesi", "B12 tanısında ısrar"] },
      priorities: [{ title: "İki çinko kaynağını da kes", why: "Emilim engeli sürerken bakır yerine konamaz." }, { title: "Nöroloji ve hematolojiyle bakır tedavisi", why: "Kan tablosu düzelir; sinir hasarı kalıcı olabilir." }, { title: "Düşme önlemi ve fizyoterapi", why: "Denge kaybı bugünün riskidir." }, { title: "Protezi yenilet", why: "Asıl neden çözülmezse yapıştırıcı geri gelir." }],
      pearl: "B12 gibi görünen ama B12 olmayan tabloda bakıra bakın.", pitfall: "Normal B12'ye rağmen iğneyi sürdürüp tanıyı kapatmak." },
    { id: "m14-p6", title: "Troponin negatif, ama hasta terliyor", who: "46 yaşında kadın, kuaför", tags: ["kadın", "40'lar", "biotin", "acil", "yanıltıcı lab"], system: "Kalp-damar", level: 3,
      complaint: "Kırk dakikadır göğüste baskı, sol kola yayılıyor.", history: "Saç dökülmesi için günde 10 mg biotin alıyor. Sigara 20 paket-yıl. Dün de merdivende aynı baskı olmuş.",
      findings: ["Soğuk terleme, KB 104/66", "EKG'de sınırda ST çökmesi", "İlk troponin “negatif”"], redFlags: ["Tipik göğüs ağrısı: 112 ve acil servis; takviye sorgusu sevki geciktirmez"],
      atm: { a: ["Sigara, aile öyküsü"], t: ["Koroner olay olasılığı"], m: ["Tek teste güvenmek"] },
      priorities: [{ title: "Acil koroner sendrom olarak yönet", why: "Klinik ve EKG tek troponinden güçlüdür." }, { title: "Biotini laboratuvara bildir", why: "Bazı yöntemlerde troponin yalancı düşük çıkar." }, { title: "Seri EKG ve etkilenmeyen yöntemle troponin", why: "Tanı zaman içinde netleşir." }, { title: "Sonra saç dökülmesinin gerçek nedenini ara", why: "Ferritin ve TSH biotinden daha değerlidir." }],
      pearl: "Test hastayla uyuşmuyorsa hastaya inanın, testi sorgulayın.", pitfall: "Negatif troponinle eve göndermek." },
    { id: "m14-p7", title: "Başarısız plan: aynı gün yedi takviye", who: "38 yaşında erkek, yazılımcı", tags: ["erkek", "30'lar", "başarısız plan", "uyku"], system: "Enerji", level: 2,
      complaint: "Yorgunluk; “verdiğiniz hiçbir şey işe yaramadı”.", history: "Önceki merkez aynı gün yedi takviye başlamış. İkinci haftada ishal ve çarpıntı olmuş, hepsini bırakmış. Gece 02.00'de yatıyor, horluyor ve günde altı kahve içiyor.",
      findings: ["BKİ 32, boyun çevresi 44 cm", "Epworth 15", "Ferritin, TSH, B12 normal", "KB 146/94"], redFlags: ["Araç kullanırken uyuklama: uyku apnesi değerlendirmesi hızlandırılır, sürüş kısıtlanır"],
      atm: { a: ["Obezite, geniş boyun"], t: ["Gece çalışma düzeni"], m: ["Olası uyku apnesi", "Kafein", "Dağınık plan"] },
      priorities: [{ title: "Uyku testine yönlendir", why: "Yorgunluğun en olası nedeni taranmamış." }, { title: "Takviye başlama", why: "Eksiklik yok; yedi ürün nedeni gizledi." }, { title: "Kafeini öğlene çek, yatışı 30 dakika öne al", why: "Tek ve ölçülebilir davranış." }, { title: "Tansiyonu evde izle", why: "Apneyle birlikte sık yükselir." }],
      pearl: "Çok sayıda takviye, sorulmamış bir soruyu örtebilir: “Horluyor musunuz?”", pitfall: "Başarısız planı farklı yedi takviyeyle yinelemek." },
    { id: "m14-p8", title: "Ameliyata on gün kala", who: "59 yaşında kadın, kütüphaneci", tags: ["kadın", "50'ler", "ameliyat", "sertralin"], system: "Yapı", level: 2,
      complaint: "Diz protezi öncesi takviyelerini soruyor.", history: "Sertralin ve levotiroksin kullanıyor. Eklem için piperinli kurkumin, moral için sarı kantaron, uyku için 5-HTP, ayrıca kalsiyum alıyor. Anestezi formuna “ilaç: iki tane” yazmış.",
      findings: ["Hafif titreme ve terleme, refleksler canlı", "TSH 7,8 mIU/L", "Kalsiyumu levotiroksinle birlikte içiyor"], redFlags: ["Ateş, ajitasyon, klonus veya kas sertliği: serotonin sendromu, acil servis"],
      atm: { a: ["Osteoartrit, depresyon"], t: ["Ameliyat hazırlığı"], m: ["Serotonerjik üçlü", "Kalsiyum–levotiroksin çakışması", "Eksik beyan"] },
      priorities: [{ title: "Sarı kantaron ve 5-HTP'yi hemen kes", why: "Sertralinle serotonin sendromu riski." }, { title: "Anestezi ekibine tam listeyi bugün ilet", why: "Sarı kantaronun enzim etkisi yaklaşık iki hafta sürer; tarih değişebilir." }, { title: "Kurkumini kes", why: "Kanama riski; ameliyat öncesi faydası yok." }, { title: "Kalsiyumu 4 saat ayır, TSH'yi 6–8 haftada yinele", why: "Doz artışından önce emilim düzeltilir." }],
      pearl: "Yükselen TSH'de levotiroksini artırmadan önce kahvaltı masasındaki kutulara bakın.", pitfall: "Antidepresanı aniden kesmek; kesilmesi gereken takviyelerdir." }
  ],
  caseStudy: { title: "Selma Hanım'ın Takviye Çekmecesi", patient: "56 yaşında kadın, lise müdürü (kurgusal vaka)",
    story: "Selma Hanım altı aydır yorgunluk, ellerde uyuşma ve kabızlık yaşıyor. Tip 2 diyabet için dokuz yıldır metformin, reflü için üç yıldır omeprazol, hipotiroidi için levotiroksin kullanıyor. Menopoza 51 yaşında girmiş.\n\nÇekmecesinde yedi ürün var: demirli multivitamin, magnezyum + B6 (B6 25 mg), kalsiyum + D3 + K2, saç vitamini (biotin 10 mg), berberin, ashwagandha ve kolajen. Hepsini levotiroksinle birlikte sabah içiyor.\n\nLab: Hb 12,4 g/dL, MCV 99 fL, B12 178 pg/mL, ferritin 88 ng/mL, 25(OH)D 31 ng/mL, HbA1c %6,9, eGFR 82. TSH 0,2 mIU/L ve serbest T4 hafif yüksek; nabzı 68, titremesi yok, kilosu sabit. Hedefi: “Akşam okuldan gelince koltuğa yığılmamak.”",
    questions: [
      { q: "TSH sonucuna güvenir misiniz?", answer: "Hayır, henüz değil. Klinik ötiroid ve hatta kabız. Biotin bazı yöntemlerde TSH'yi yalancı düşük, serbest T4'ü yalancı yüksek gösterir. Ashwagandha ise tiroid hormonunu gerçekten artırabilir. İkisi de kesilir; biotin kesildikten birkaç gün sonra test yinelenir ve levotiroksin dozu o zamana kadar değiştirilmez. Çarpıntı, göğüs ağrısı veya AF olsaydı beklenmezdi." },
      { q: "Uyuşmanın olası nedenlerini sıralayın.", answer: "En olası neden metformin ve omeprazole bağlı B12 eksikliğidir: 178 pg/mL ve MCV üst sınırda. Diyabetik nöropati, B6 fazlalığı ve karpal tünel de eşlik edebilir. Uyuşma nörolojik bulgudur; B12 enjeksiyonla başlatılır. Toplam B6 alımı EFSA üst sınırının (12 mg) üstünde olduğu için ürün kesilir." },
      { q: "Yedi ürünü üç gruba ayırın.", answer: "Bugün kes: biotin, ashwagandha, berberin (metformin zaten işe yarıyor), magnezyum + B6. Gereksiz: demirli multivitamin (ferritin 88), kolajen; K2 için kanıt zayıf. Yeniden değerlendir: kalsiyum. Önce diyetten gelen kalsiyumu hesaplayın; eksik kalıyorsa omeprazol nedeniyle sitrat formu düşünülür ve levotiroksinden 4 saat ayrılır." },
      { q: "Tek sayfalık planı yazın.", answer: "1) B12 enjeksiyonu, ardından oral 1000 µg/gün; metformin sürdükçe yılda bir ölçüm. 2) Levotiroksin sabah aç ve tek başına; biotin kesildikten sonra TSH. Diğer ürünler levotiroksinle birlikte içilmeyeceği için TSH 6–8 haftada yinelenir. 3) Kabızlık için psyllium 3 gramla başlar, levotiroksinden ayrı ve bol suyla. 4) Omeprazolün hâlâ gerekip gerekmediği hekimle konuşulur. 5) Dört haftada enerji puanı, uyuşma ve dışkı günlüğü." },
      { q: "Bu vakanın ana dersi nedir?", answer: "Yakınmaların bir bölümünü açıklayan gerçek eksiklik (B12), yedi kutunun hiçbirinde hedeflenmemişti. Takviye listesi uzadıkça gereksinim görünmez oldu. Plan yedi üründen iki ürüne indi ve daha güçlü hâle geldi." }
    ] },
  glossary: [
    { term: "Elementel miktar", def: "Bir tuzun içindeki asıl mineralin ağırlığı; etikette ve reçetede esas alınan sayı." },
    { term: "UL (tolere edilebilir üst alım düzeyi)", def: "Çoğu sağlıklı kişide uzun süre zarar beklenmeyen en yüksek günlük alım; hedef doz değildir." },
    { term: "Biyoyararlanım", def: "Alınan maddenin dolaşıma ulaşıp kullanılabilen oranı." },
    { term: "Hepsidin", def: "Karaciğerden salınan ve bağırsaktan demir emilimini azaltan hormon." },
    { term: "Metallotionein", def: "Çinko ile artan, bağırsak hücresinde bakırı tutan protein." },
    { term: "Monakolin K", def: "Kırmızı maya pirincindeki etken madde; lovastatinle aynı moleküldür." },
    { term: "Deprescribing", def: "Gereksiz veya riskli ilaç ve takviyelerin planlı biçimde azaltılması ya da kesilmesi." },
    { term: "Vekil sonuç", def: "Hastanın yaşadığı sonucun yerine ölçülen laboratuvar göstergesi; ör. antikor düzeyi." },
    { term: "CFU", def: "Koloni oluşturan birim; probiyotikte canlı mikroorganizma sayısı." },
    { term: "Serotonin sendromu", def: "Aşırı serotonerjik etkiyle ajitasyon, titreme, terleme, ishal ve klonus görülen acil tablo." },
    { term: "Perioperatif", def: "Ameliyat öncesini, ameliyatı ve sonrasını kapsayan dönem." }
  ]
});
