window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m10",
  no: 10,
  title: "Hormonlar: Tiroid ve Kadın Sağlığı",
  subtitle: "Metabolizmanın termostatı, adet döngüsü, perimenopoz ve menopoz",
  scene: "thyroid",
  objectives: [
    "Tiroid hormonlarının üretimini TRH → TSH → T4 → T3 zinciri ve deiyodinaz enzimleri üzerinden adım adım açıklayabilmek",
    "İyot, selenyum, demir ve çinkonun tiroid için önemini; Türkiye'deki iyotlu tuz uygulamasını ve iyot fazlalığının risklerini bilmek",
    "Hashimoto ve Graves hastalıklarını, temel tiroid testlerini ve “optimal TSH” tartışmasını dengeli biçimde değerlendirebilmek",
    "Adet döngüsünün evrelerini, östrojen ve progesteronun görevlerini ve PKOS'u açıklayabilmek",
    "Perimenopoz ve menopozu belirtileri, kemik, kalp ve beyin üzerindeki etkileriyle ayrıntılı tanımlayabilmek; menopozal hormon tedavisinin güncel kanıtını özetleyebilmek",
    "Östrojen metabolizmasını, karaciğer ve bağırsağın (estrobolom) rolünü, kemik sağlığını ve erkek hormonlarının temellerini kavramak"
  ],
  lessons: [
    {
      id: "m10-l1",
      title: "Tiroid Fizyolojisi: Metabolizmanın Termostatı",
      minutes: 25,
      scene: "thyroid",
      sceneState: "normal",
      sceneCaption: "Ne görüyorsunuz: Boynun ön tarafındaki kelebek biçimli tiroid bezi. Bezden çoğunlukla T4 çıktığını ve dokularda T4'ün aktif T3'e dönüştüğünü izleyin. T3, hücre çekirdeğine girerek metabolizma hızını ayarlar.",
      blocks: [
        { type: "h", text: "Komuta zinciri: TRH → TSH → T4 → T3" },
        { type: "steps", items: [{ title: "1. Hipotalamus: TRH", text: "Beyindeki hipotalamus, vücudun enerji durumunu, ısısını ve kandaki tiroid hormonu düzeyini izler. Daha fazla hormon gerektiğinde **TRH** (tirotropin salgılatıcı hormon) salgılar." }, { title: "2. Hipofiz: TSH", text: "TRH hipofiz bezini uyarır ve hipofiz **TSH** (tiroid uyarıcı hormon) salgılar. TSH kan yoluyla tiroide gider ve “hormon üret” emrini verir." }, { title: "3. Tiroid: İyotun yakalanması", text: "Tiroid hücreleri kandan iyotu özel bir pompa (sodyum-iyot taşıyıcısı) ile toplar. İyot, bezin içinde **tiroid peroksidaz (TPO)** enzimi tarafından tiroglobulin adlı büyük bir proteine eklenir. TPO enzimi çalışmak için demir içeren bir yapıya (hem) ihtiyaç duyar." }, { title: "4. T4 ve T3 üretimi", text: "Dört iyot taşıyan **T4 (tiroksin)** ve üç iyot taşıyan **T3 (triiyodotironin)** oluşur. Bezden çıkan hormonun büyük kısmı (yaklaşık %80'i) T4'tür. T4 daha çok bir “depo” veya “ön hormon” gibidir; asıl etkili hormon T3'tür." }, { title: "5. Dokularda dönüşüm", text: "Kandaki T3'ün büyük çoğunluğu bezden değil, karaciğer, böbrek, kas ve beyin gibi dokularda T4'ten bir iyot koparılmasıyla oluşur. Bu işi **deiyodinaz** enzimleri yapar." }, { title: "6. Hücre çekirdeğinde etki", text: "T3 hücre çekirdeğindeki tiroid hormonu reseptörüne bağlanır ve enerji üretimi, mitokondri sayısı, ısı üretimi ve protein yapımıyla ilgili genleri açar." }, { title: "7. Negatif geri bildirim", text: "Kanda T4 ve T3 yeterli olunca hipotalamus ve hipofiz TRH ve TSH üretimini azaltır. Bu nedenle tiroid az çalışınca TSH **yükselir**, fazla çalışınca TSH **düşer**. TSH'nin ters yönde hareket ettiğini akılda tutmak testleri anlamanın anahtarıdır." }] },
        { type: "h", text: "Deiyodinazlar ve ters T3 (rT3)" },
        { type: "table", head: ["Enzim", "Nerede?", "Ne yapar?"], rows: [["Tip 1 deiyodinaz (D1)", "Karaciğer, böbrek, tiroid", "T4'ü T3'e çevirerek kana T3 sağlar; ayrıca ters T3'ün temizlenmesine katılır"], ["Tip 2 deiyodinaz (D2)", "Beyin, hipofiz, kas, kahverengi yağ", "Hücrenin içinde yerel T3 üretir; hipofizin kandaki T4'ü algılamasını sağlar"], ["Tip 3 deiyodinaz (D3)", "Beyin, cilt, gebelikte plasenta", "T4'ü etkisiz ters T3'e (rT3), T3'ü de etkisiz forma çevirerek hormonu kapatır"]] },
        { type: "p", text: "**Ters T3 (rT3)**, T4'ün D3 ile etkisizleştirilmiş biçimidir. Açlık, ağır hastalık, cerrahi, yoğun stres ve bazı ilaçlarla (glukokortikoid, amiodaron, propranolol) D1 baskılanır, rT3 artar, T3 düşer: enerji tasarrufu uyumu. Bazı fonksiyonel kaynakların önerdiği rutin rT3 ölçümü ve “rT3 baskınlığı”nı T3 ile tedavi etme yaklaşımı ana akım endokrinolojide kabul görmez; rT3 TSH ve sT4'ün vermediği, karar değiştiren bir bilgi sağlamaz." },
        { type: "h", text: "Tiroid için gerekli besin öğeleri" },
        { type: "table", head: ["Besin öğesi", "Tiroiddeki görevi", "Önemli notlar"], rows: [["İyot", "Hormonun yapı taşı; T4 dört, T3 üç iyot içerir", "Yetişkinde günlük ihtiyaç yaklaşık 150 mikrogram, gebelik ve emzirmede daha fazla. Hem eksiklik hem fazlalık zararlıdır"], ["Selenyum", "Deiyodinazlar ve bezi oksidatif hasardan koruyan enzimler selenyum içerir", "Brezilya cevizi, balık, yumurta, et. Fazlası zehirlidir; üst güvenli sınır aşılmamalıdır"], ["Demir", "TPO enzimi demir içeren hem yapısına ihtiyaç duyar", "Demir eksikliği (düşük ferritin) tiroid hormonu yapımını azaltabilir; özellikle adet gören kadınlarda sık"], ["Çinko", "Tiroid hormonu reseptörünün yapısında ve TRH-TSH işleyişinde rol alır", "Ciddi eksiklik nadirdir; uzun süreli yüksek doz çinko bakır eksikliğine yol açabilir"]] },
        { type: "h", text: "Türkiye ve iyot: Bir halk sağlığı başarı hikâyesi" },
        { type: "p", text: "Türkiye geçmişte, özellikle Karadeniz ve Doğu Anadolu bölgelerinde yaygın **guatr** (iyot eksikliğine bağlı tiroid büyümesi) görülen bir ülkeydi. 1990'larda başlayan ulusal program kapsamında sofra tuzunun iyotlanması 1998'den itibaren zorunlu hale getirildi. Bunun sonucunda iyot eksikliği büyük ölçüde azaldı. Ancak bazı noktalar hâlâ önemlidir:" },
        { type: "list", items: ["**Kaya tuzu, deniz tuzu, “Himalaya tuzu”** genellikle iyotsuzdur; yalnızca bunları kullanan, süt ürünü ve deniz ürünü tüketmeyen (vegan) hastada iyot alımı yetersiz kalabilir.", "**İyotlu tuz** ışık, nem ve ısıyla iyot kaybeder; kapalı, ışık almayan kapta saklanır, pişirme sonunda eklenir.", "**Gebelik ve emzirme:** Önerilen alım yaklaşık 250 µg/gün; prekonsepsiyonel ve gebelikte iyot içeren prenatal vitamin (yaklaşık 150 µg) birçok kılavuzda önerilir.", "**Tuz kısıtlaması** ile iyot ihtiyacı çelişmez: az ama iyotlu tuz; süt, yoğurt, yumurta ve balık iyot kaynağıdır."] },
        { type: "callout", tone: "warn", title: "İyot fazlalığı ve amiodaron", text: "Kelp tabletleri ve yüksek doz iyot damlaları günlük ihtiyacın yüzlerce katını içerebilir. Aşırı iyot yatkın kişide hipotiroidi (Wolff-Chaikoff etkisinden kaçamama, Hashimoto'da sık) veya nodüler guatrda hipertiroidi (Jod-Basedow) yapar. **Amiodaron** ağırlıkça yaklaşık %37 iyot içerir; 200 mg'lık tablet günlük ihtiyacın çok üzerinde iyot salar ve yarı ömrü haftalar-aylar olduğundan tiroid etkisi ilaç kesildikten sonra da sürebilir. İyotlu kontrast madde de benzer risk taşır." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Orta düzey kanıt – Selenyum ve Hashimoto", text: "Randomize çalışmalarda selenyum (çoğunlukla 200 µg/gün selenometiyonin) anti-TPO düzeylerini düşürmüştür; ancak bunun semptom, levotiroksin ihtiyacı veya hastalık seyrine yansıdığı gösterilmemiştir. Selenyumu yeterli bölgelerde etki daha belirsizdir; uzun süreli yüksek alım tip 2 diyabet riskiyle ilişkilendirilmiştir (üst güvenli sınır ~400 µg/gün). Gebelikte postpartum tiroidit riskini azaltabileceğine dair sınırlı veri vardır." },
        { type: "priority", title: "Düşük T3 bulunan hastada (non-tiroidal hastalık mı, hipotiroidi mi?) sıralama", items: [{ title: "Klinik bağlamı belirle", why: "Akut hastalık, açlık/ağır diyet, aşırı egzersiz veya Ramazan gibi uzun açlık dönemleri T3'ü düşürür." }, { title: "TSH ve sT4'ü birlikte yorumla", why: "TSH yüksek + sT4 düşük primer hipotiroidi; TSH düşük/normal + sT4 düşük ise santral hipotiroidi veya ağır hastalık." }, { title: "İlaçları sorgula", why: "Glukokortikoid, dopamin, amiodaron, propranolol ve biotin testleri değiştirir." }, { title: "İyileşmeden 4–6 hafta sonra tekrarla", why: "İyileşme fazında TSH geçici yükselebilir; bu dönemde tedavi kararı verilmez." }, { title: "Santral hipotiroidi şüphesinde hipofiz değerlendirmesi", why: "Düşük sT4'e uygunsuz düşük/normal TSH: kortizol ve diğer hipofiz aksları da incelenir." }] }
      ],
      pearls: [
        "TSH log-lineer çalışır: sT4'teki küçük değişim TSH'de büyük değişim yapar; tarama için en duyarlı test budur.",
        "Düşük T3 + ağır hastalık veya ağır diyet: uyum; T3 tedavisi yarar sağlamaz, rT3 ölçümü kararı değiştirmez.",
        "Amiodaron ağırlıkça ~%37 iyottur; tiroid etkileri ilaç kesildikten aylar sonra bile görülebilir.",
        "Vegan + kaya/deniz tuzu + kelp: iyot hem eksik hem fazla olabilir; kaynağı tek tek sorgula.",
        "Selenyum anti-TPO'yu düşürür ama semptom ve ilaç ihtiyacını değiştirdiği gösterilmemiştir; >400 µg/gün aşılmaz.",
        "Düşük sT4 + normal TSH = santral hipotiroidi olabilir; TSH ile doz izlenmez, hipofiz aksları incelenir."
      ],
      quiz: [
        { q: "Pankreatit nedeniyle 10 gün yoğun bakımda kalan 58 yaşında hastada sT3 düşük, sT4 alt sınırda, TSH 0,6 mIU/L. En doğru yaklaşım?", options: ["Liyotironin (T3) başlamak", "Non-tiroidal hastalık olarak yorumlayıp iyileşmeden 4–6 hafta sonra tekrar etmek", "rT3 ölçüp yüksekse T3 vermek", "Selenyum yüklemek"], answer: 1, explain: "Ağır hastalıkta D1 baskılanır, D3 artar; T3 düşer. Tedavinin yararı gösterilmemiştir. İyileşme döneminde TSH geçici yükselebilir; erken karar yanıltır." },
        { q: "Paroksismal AF nedeniyle amiodaron başlanan hastaya bazal ve izlem planında hangisi doğrudur?", options: ["Tiroid testi gerekmez", "Başlangıçta TSH/sT4, sonra yaklaşık 3–6 ayda bir izlem; ilaç kesildikten sonra da bir süre takip", "Yalnızca rT3 izlenir", "Kelp ile iyot desteği verilir"], answer: 1, explain: "Amiodaron hem hipotiroidi hem iki tip tirotoksikoz yapabilir; uzun yarı ömrü nedeniyle etkiler kesilmeden sonra da ortaya çıkabilir." },
        { q: "Vegan, yalnızca Himalaya tuzu kullanan ve gebelik planlayan 30 yaşında kadın. İyot için en uygun öneri?", options: ["Yüksek doz kelp tableti", "Yaklaşık 150 µg iyot içeren prenatal takviye ve iyotlu tuza geçiş", "İyot gereksizdir", "Lugol solüsyonu"], answer: 1, explain: "Gebelikte gereksinim ~250 µg/gün'e çıkar; vegan beslenmede ana kaynaklar (süt, balık, yumurta) yoktur. Kelp içeriği öngörülemez ve aşırı iyot riski taşır." },
        { q: "Hipofiz adenomu cerrahisi sonrası levotiroksin kullanan hastada TSH 0,05 mIU/L, sT4 orta normal. Doz değişikliği gerekir mi?", options: ["Evet, TSH baskılı, doz azaltılmalı", "Hayır; santral hipotiroidide TSH güvenilmez, doz sT4'e göre ayarlanır", "Doz iki katına çıkarılmalı", "T3'e geçilmeli"], answer: 1, explain: "Santral hipotiroidide hipofiz TSH üretemez; izlem sT4'ün orta-üst normal aralıkta tutulmasıyla yapılır." },
        { type: "order", q: "Tiroid hormonunun yapımından etkisine kadar olan adımları sıralayın.", items: ["Hipotalamustan TRH", "Hipofizden TSH", "Tiroid hücresinde iyot yakalama ve TPO ile organifikasyon", "Bezden çoğunlukla T4 salınımı", "Dokularda deiyodinazla T4'ten T3 oluşumu", "T3'ün nükleer reseptöre bağlanması"], explain: "Her basamak ayrı bir klinik tuzağa karşılık gelir: santral hastalık, iyot eksikliği/fazlası, TPO antikorları, dönüşümü baskılayan hastalık ve ilaçlar." }
      ]
    },
    {
      id: "m10-l2",
      title: "Tiroid Hastalıkları ve Testleri: Hashimoto, Graves ve “Optimal TSH” Tartışması",
      minutes: 35,
      scene: "thyroid",
      sceneState: "low",
      sceneCaption: "Ne görüyorsunuz: Az çalışan (hipotiroidi) tiroid. Hormon üretiminin azaldığını ve hipofizin daha fazla TSH ile bezi uyarmaya çalıştığını izleyin.",
      blocks: [
        { type: "h", text: "Hipotiroidi ve hipertiroidi" },
        { type: "table", head: ["", "Hipotiroidi (az çalışma)", "Hipertiroidi (fazla çalışma)"], rows: [["Enerji ve ruh hali", "Yorgunluk, halsizlik, depresif duygu durumu, yavaş düşünme", "Huzursuzluk, kaygı, uykusuzluk, titreme"], ["Kilo ve ısı", "Kilo artışı eğilimi, üşüme", "Kilo kaybı (iştah artmasına rağmen), sıcağa dayanamama, terleme"], ["Kalp ve bağırsak", "Yavaş nabız, kabızlık", "Çarpıntı, hızlı nabız, sık dışkılama"], ["Cilt, saç, adet", "Kuru cilt, saç dökülmesi, yoğun adet kanaması", "İnce saç, adetlerde azalma"]] },
        { type: "h", text: "Hashimoto tiroiditi" },
        { type: "p", text: "Hashimoto tiroiditi, iyotun yeterli olduğu bölgelerde hipotiroidinin en sık nedenidir. Anti-TPO yetişkin kadınların yaklaşık onda birinde pozitiftir ve çoğunda tiroid işlevi uzun süre normal kalır. Pozitiflik ilerleme riskini gösterir: subklinik hipotiroidide anti-TPO pozitifse aşikâr hipotiroidiye ilerleme yılda yaklaşık %4, negatifse yaklaşık %2 civarındadır. Gebelik planlayan antikor pozitif kadında önem kazanır (düşük ve erken doğum riskiyle ilişki; levotiroksinin bu riski azalttığı ötiroid kadınlarda gösterilmemiştir)." },
        { type: "table", head: ["Tablo", "Tanım", "Yaklaşım (yaklaşık eşikler)"], rows: [["Antikor pozitif, ötiroid", "Anti-TPO yüksek, TSH ve sT4 normal", "Yılda bir TSH; gebelik planında prekonsepsiyon ve gebelikte sık TSH"], ["Subklinik hipotiroidi", "TSH yüksek, sT4 normal; 2–3 ayda tekrarla doğrulanır", "TSH ≥10 mIU/L: genellikle tedavi. TSH 4–10: yaş <65–70, belirti, anti-TPO, gebelik planı varsa düşünülür; 70 yaş üstünde genellikle izlem"], ["Aşikâr hipotiroidi", "TSH yüksek, sT4 düşük", "Levotiroksin; tam replasman yaklaşık 1,6 µg/kg/gün, yaşlıda ve koroner hastada düşük dozdan başlanır"], ["Gebelik", "Trimestere özgü aralıklar; ilk trimesterde TSH üst sınırı yaklaşık 4,0 mIU/L", "Tedavi altındaki kadın gebelik testi pozitifleşince dozu ~%25–30 artırır (haftada 2 ek tablet); 4 haftada bir TSH"]] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – Hashimoto'da glutensiz beslenme", text: "Çölyak hastalığı otoimmün tiroid hastalığı olanlarda daha sık görülür; bu nedenle uygun belirtileri olanlarda çölyak taraması mantıklıdır ve çölyak tanısı konanlarda glutensiz beslenme şarttır. Ancak çölyak olmayan Hashimoto hastalarında glutensiz beslenmenin antikorları veya hastalık seyrini anlamlı biçimde iyileştirdiğine dair kanıt az sayıda küçük çalışmaya dayanır ve zayıftır. Deneme yapılacaksa önce çölyak serolojisi (gluten tüketirken) alınmalı, eliminasyon diyetisyen eşliğinde ve süreli yapılmalıdır." },
        { type: "h", text: "[[Graves]] hastalığı" },
        { type: "p", text: "[[Graves]] hastalığında TSH reseptörünü uyaran antikorlar (**TRAb**) bezi sürekli çalıştırır: diffüz guatr, hipertiroidi, bazen oftalmopati (sigara belirgin kötüleştirir) ve pretibial miksödem. Tirotoksikozun ayırıcı tanısı tedaviyi belirler: [[Graves]] (TRAb pozitif, sintigrafide artmış tutulum), toksik nodül, ağrısız/postpartum tiroidit (tutulum düşük, kendini sınırlar; antitiroid ilaç işe yaramaz), subakut tiroidit (ağrılı, CRP yüksek), iyot ve amiodaron kaynaklı tirotoksikoz, aşırı levotiroksin. Tedaviyi endokrinoloji yönetir; tedavisiz hipertiroidi AF, kalp yetmezliği ve kemik kaybı yapar." },
        { type: "h", text: "Tiroid testleri ve tipik referans aralıkları" },
        { type: "table", head: ["Test", "Ne ölçer?", "Tipik yetişkin referans aralığı (laboratuvara göre değişir)"], rows: [["TSH", "Hipofizin tiroidi uyarma sinyali; en duyarlı tarama testi", "Yaklaşık 0,4–4,0 mIU/L"], ["Serbest T4 (sT4)", "Kanda bağlı olmayan, dokuya geçebilen T4", "Yaklaşık 0,9–1,7 ng/dL (laboratuvarlar arasında farklılık gösterir)"], ["Serbest T3 (sT3)", "Bağlı olmayan aktif hormon", "Yaklaşık 2,0–4,4 pg/mL"], ["Anti-TPO", "Tiroid peroksidaza karşı antikor; Hashimoto belirteci", "Laboratuvarın eşik değerine göre negatif/pozitif"], ["Anti-Tg", "Tiroglobuline karşı antikor", "Laboratuvarın eşik değerine göre"], ["TRAb / TSI", "TSH reseptör antikoru; [[Graves]] belirteci", "Hipertiroidi araştırmasında istenir"]] },
        { type: "callout", tone: "warn", title: "Testi bozan durumlar", text: "**Biotin** (saç-tırnak ürünlerinde 5–10 mg) streptavidin-biotin [[immunoassay]]'lerinde TSH'yi yanlış düşük, sT4/sT3'ü ve TRAb'ı yanlış yüksek gösterebilir: [[Graves]] taklidi. Testten genellikle en az 2–3 gün, yüksek dozda daha uzun ara verilir. Heterofil antikorlar, makro-TSH ve T4 otoantikorları uyumsuz sonuç yapabilir: klinikle uyuşmayan sonuçta laboratuvarla konuşulur, farklı platformda tekrar istenir. Levotiroksin test sabahı alınırsa sT4 birkaç saat yüksek görünür. Ağır hastalık, glukokortikoid, dopamin, amiodaron, lityum ve gebelik sonuçları değiştirir." },
        { type: "h", text: "“Optimal TSH” tartışması" },
        { type: "p", text: "Birçok fonksiyonel tıp kaynağı, TSH için “optimal” aralığın 0,5–2,5 gibi daha dar bir aralık olduğunu ve 2,5'in üzerindeki değerlerin “fonksiyonel hipotiroidi” sayılabileceğini savunur. Bu görüşün dayanakları şunlardır: Sağlıklı genç bireylerin çoğunun TSH'si 2,5'in altındadır; referans aralıkları oluşturulurken bazı popülasyonlarda fark edilmemiş tiroid hastalığı olan kişiler de dahil edilmiş olabilir. 2000'lerin başında bazı uzmanlar da üst sınırın düşürülmesini önermişti." },
        { type: "p", text: "Karşı görüşler güçlüdür: TSH yaşla fizyolojik olarak yükselir (80 yaş üstünde üst sınır 6–7 mIU/L'ye yaklaşır); tek ölçüm günden güne ve gün içinde değişir, hafif yüksek değerlerin önemli kısmı tekrarda normale döner. Yaşlı subklinik hipotiroidi hastalarındaki büyük randomize **TRUST** çalışmasında levotiroksin yorgunluk ve yaşam kalitesinde plaseboya üstün bulunmamıştır. Gereksiz tiroid hormonu ise iyatrojenik subklinik hipertiroidiyle AF ve kemik kaybı riskini artırır; özellikle postmenopozal kadında ve yaşlıda." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – “Optimal TSH aralığı”", text: "Normal referans aralığı içindeki bir TSH değerini “düşük fonksiyonlu tiroid” olarak yorumlayıp tedavi etmenin fayda sağladığını gösteren güçlü kanıt yoktur. Bu nedenle “optimal aralık” bir görüş olup uluslararası bir uzlaşı değildir. Makul yaklaşım şudur: Sınırda değerlerde test birkaç hafta sonra tekrarlanır, anti-TPO, belirtiler, yaş, gebelik planı ve diğer nedenler (demir eksikliği, uyku, depresyon) birlikte değerlendirilir. Gebelik planlayan veya gebe olan kadınlarda ise hedefler farklıdır ve daha sıkı takip edilir." },
        { type: "callout", tone: "tip", title: "Levotiroksin: emilim ve etkileşimler", text: "Standart: sabah aç karnına, kahvaltıdan 30–60 dk önce yalnız suyla. Alternatif: son öğünden ≥3 saat sonra yatarken (randomize çalışmalarda eşdeğer). Demir, kalsiyum, magnezyum, alüminyumlu antasitler ve sevelamerle arasında ~4 saat; kahve 30–60 dk sonra. Emilimi azaltan durumlar: PPI ve atrofik gastrit (asit gerekir), H. pylori, çölyak, bariatrik cerrahi; bu hastalarda sıvı veya yumuşak kapsül formlar yararlı olabilir. Östrojen (TBG artışı) doz ihtiyacını artırır; karbamazepin, fenitoin, rifampisin klirensi hızlandırır. Doz veya marka değişikliğinden 6–8 hafta sonra TSH." },
        { type: "priority", title: "Levotiroksin alan hastada TSH beklenmedik yükselirse sıralama", items: [{ title: "Uyum ve alım biçimi", why: "En sık neden: atlanan dozlar, kahve veya kahvaltıyla alım." }, { title: "Yeni ilaç ve takviyeler", why: "Demir, kalsiyum, PPI, östrojen/OKS, enzim indükleyiciler; ashwagandha ve biotin ters yönde yanıltır." }, { title: "Fizyolojik değişiklikler", why: "Gebelik (doz ~%25–30 artar), kilo artışı, ilerleyen Hashimoto." }, { title: "Malabsorpsiyon araştırması", why: "Çölyak serolojisi, atrofik gastrit (B12, gastrin), H. pylori, bariatrik cerrahi öyküsü." }, { title: "Laboratuvar interferansı ve adrenal yetmezlik", why: "Klinikle uyumsuz sonuçta [[assay]] sorunu; açıklanamayan yorgunluk ve hiponatremide eşlik eden Addison." }] }
      ],
      pearls: [
        "TSH ≥10 → genellikle tedavi; 4–10 arası → yaşa, anti-TPO'ya, belirtiye ve gebelik planına göre; 70 yaş üstünde çoğunlukla izlem.",
        "Tedavi altındaki hipotiroidi + pozitif gebelik testi: hemen haftada 2 ek tablet (~%30 artış), 4 haftada bir TSH.",
        "Saç-tırnak biotini TSH'yi düşük, sT4 ve TRAb'ı yüksek gösterebilir: “[[Graves]]” tanısından önce biotini sor.",
        "Levotiroksin + PPI veya atrofik gastrit: emilim azalır; sıvı/yumuşak kapsül form veya yatarken dozlama düşünülebilir.",
        "Tirotoksikozda antitiroid ilaçtan önce mekanizmayı ayır: tiroiditte ilaç işe yaramaz, beta bloker yeterlidir.",
        "TRUST: Yaşlıda TSH 4,6–19,9 aralığında levotiroksin semptom ve yaşam kalitesini iyileştirmedi."
      ],
      quiz: [
        { q: "29 yaşında kadın, Hashimoto nedeniyle levotiroksin 75 µg kullanıyor; bugün gebelik testi pozitif. En doğru ilk adım?", options: ["Doğumdan sonra kontrol", "Dozu hemen yaklaşık %25–30 artırmak (haftada 2 ek tablet) ve 4 haftada bir TSH izlemek", "Levotiroksini kesmek", "T3'e geçmek"], answer: 1, explain: "Gebelikte TBG ve hormon gereksinimi ilk trimesterden itibaren artar; fetüs ilk haftalarda annenin T4'üne bağımlıdır. Gecikme hipotiroksinemiye yol açar." },
        { q: "35 yaşında kadın çarpıntı nedeniyle başvuruyor: TSH 0,02 mIU/L, sT4 yüksek, TRAb hafif pozitif. Klinik ötiroid görünümde, saç dökülmesi için 10 mg/gün biotin kullanıyor. Doğru adım?", options: ["Metimazol başlamak", "Biotini birkaç gün kesip testleri (gerekirse farklı yöntemle) tekrarlamak", "Radyoaktif iyot", "Tiroidektomi"], answer: 1, explain: "Biotin streptavidin bazlı testlerde TSH'yi düşük, sT4 ve TRAb'ı yüksek göstererek Graves'i taklit edebilir. Klinikle uyumsuz sonuç her zaman interferans sorgusu gerektirir." },
        { q: "84 yaşında erkekte iki ölçümde TSH 7,2 mIU/L, sT4 normal, anti-TPO negatif; hafif yorgunluk. En uygun yaklaşım?", options: ["Levotiroksin 100 µg", "İzlem; yaşa özgü TSH aralığını dikkate alıp 6–12 ayda tekrar", "T3 başlamak", "Selenyum"], answer: 1, explain: "TSH yaşla yükselir; 80 yaş üstünde bu düzey çoğunlukla fizyolojiktir. TRUST çalışmasında tedavi yarar göstermemiştir; aşırı tedavi AF ve kırık riskini artırır." },
        { q: "Levotiroksin dozu 4 kez artırılmış, TSH hâlâ 9 mIU/L olan 45 yaşında kadın; uyumlu olduğunu söylüyor, demir anemisi ve şişkinlik var. Öncelikli araştırma?", options: ["T3 eklemek", "Çölyak serolojisi ve atrofik gastrit/H. pylori değerlendirmesi", "Dozu yeniden artırmak", "rT3 ölçmek"], answer: 1, explain: "Demir eksikliği + artan levotiroksin ihtiyacı malabsorpsiyonu düşündürür; çölyak ve otoimmün gastrit Hashimoto'ya sık eşlik eder." },
        { type: "order", q: "Levotiroksin alan hastada beklenmedik TSH yüksekliğinde değerlendirme sırasını kurun.", items: ["Uyum ve alım biçimi", "Yeni ilaç ve takviyeler", "Gebelik ve kilo gibi fizyolojik değişiklikler", "Malabsorpsiyon araştırması", "Laboratuvar interferansı ve eşlik eden adrenal yetmezlik"], explain: "En sık ve en kolay düzeltilen nedenlerden başlanır; pahalı ve invaziv araştırmalar sona kalır." }
      ]
    },
    {
      id: "m10-l3",
      title: "Adet Döngüsü Adım Adım ve PKOS",
      minutes: 30,
      scene: "body",
      sceneState: "reproductive",
      sceneCaption: "Ne görüyorsunuz: Üreme organları vurgulanmış. Hipotalamus ve hipofizden gelen sinyallerin yumurtalıklara ulaştığını, yumurtalıkların da östrojen ve progesteron üreterek rahim iç zarını hazırladığını düşünün.",
      blocks: [
        { type: "h", text: "Oyuncular: Hipotalamus–hipofiz–yumurtalık ekseni" },
        { type: "list", items: ["**GnRH:** Hipotalamustan ritmik atımlar halinde salgılanır; hipofizi uyarır. Stres, aşırı egzersiz ve yetersiz enerji alımı bu atımları baskılayabilir.", "**FSH (folikül uyarıcı hormon):** Yumurtalıklarda içinde yumurta bulunan küçük keseciklerin (foliküllerin) büyümesini uyarır.", "**LH (lüteinleştirici hormon):** Döngünün ortasında ani bir yükselişle (LH dalgası) yumurtlamayı tetikler.", "**Östrojen (özellikle estradiol):** Büyüyen foliküller tarafından üretilir; rahim iç zarını kalınlaştırır, kemik, damar, beyin ve cilt üzerinde koruyucu etkileri vardır.", "**Progesteron:** Yumurtlamadan sonra oluşan sarı cisim (korpus luteum) tarafından üretilir; rahim iç zarını gebeliğe hazırlar, sakinleştirici etkisi vardır ve vücut ısısını hafifçe yükseltir."] },
        { type: "h", text: "Döngünün evreleri" },
        { type: "steps", items: [{ title: "1. Adet evresi (yaklaşık 1–5. günler)", text: "Döngünün ilk günü kanamanın başladığı gündür. Önceki döngüde gebelik olmadığı için progesteron ve östrojen düşmüştür ve rahim iç zarı dökülür. Hormonlar en düşük düzeydedir; enerji bazı kadınlarda azalabilir." }, { title: "2. Foliküler evre (1. günden yumurtlamaya kadar)", text: "FSH hafifçe yükselir ve birkaç folikül büyümeye başlar. Genellikle bunlardan biri “baskın folikül” olur. Büyüyen folikül giderek artan miktarda östrojen üretir; rahim iç zarı yeniden kalınlaşır. Birçok kadın bu evrede enerjisinin ve ruh halinin daha iyi olduğunu bildirir." }, { title: "3. Yumurtlama (28 günlük döngüde yaklaşık 14. gün)", text: "Östrojen belirli bir düzeyi aştığında hipofiz büyük bir LH dalgası salgılar. Yaklaşık 24–36 saat sonra olgun yumurta folikülden atılır. Bu dönemde rahim ağzı salgısı artar, şeffaf ve kaygan hale gelir." }, { title: "4. Luteal evre (yumurtlamadan adete kadar, yaklaşık 12–14 gün)", text: "Boşalan folikül sarı cisme dönüşür ve bol miktarda progesteron üretir. Vücut ısısı yaklaşık 0,3–0,5 °C yükselir. Gebelik olmazsa sarı cisim yaklaşık 10–14 gün sonra geriler, hormonlar düşer ve yeni adet başlar. Bu evrenin sonunda bazı kadınlarda adet öncesi belirtiler (PMS) görülür." }] },
        { type: "callout", tone: "info", title: "Normal döngü ne kadar sürer?", text: "Ortalama 28 gün sıkça söylenir, ama yetişkinlerde yaklaşık 24–38 gün arası döngüler normal kabul edilir ve döngüden döngüye birkaç günlük değişkenlik olağandır. Değişkenliğin çoğu foliküler evreden kaynaklanır; luteal evre daha sabittir. Kanama genellikle 2–7 gün sürer." },
        { type: "callout", tone: "warn", title: "Kırmızı bayraklar: değerlendirme gerektiren kanama örüntüleri", text: "Çok yoğun kanama (saatte bir ped değiştirmek, büyük pıhtılar), 7 günden uzun kanama, adetler arası veya cinsel ilişki sonrası kanama, 3 aydan uzun süre adet görmeme (gebelik dışı), şiddetli ağrı ve **menopozdan sonra herhangi bir vajinal kanama** mutlaka kadın doğum uzmanı tarafından değerlendirilmelidir." },
        { type: "h", text: "Polikistik over sendromu (PKOS)" },
        { type: "p", text: "PKOS, üreme çağındaki kadınlarda en sık görülen hormon bozukluğudur; uluslararası kılavuzlara göre kadınların yaklaşık %8–13'ünü etkiler. Adı yanıltıcıdır: Yumurtalıklarda gerçek kistler değil, olgunlaşamamış çok sayıda küçük folikül vardır. PKOS sadece bir “yumurtalık sorunu” değil, **metabolik ve hormonal bir sendromdur**." },
        { type: "table", head: ["Rotterdam ölçütleri (en az 2'si)", "Açıklama"], rows: [["Seyrek veya hiç olmayan yumurtlama", "Düzensiz, seyrek veya hiç olmayan adetler"], ["Androjen fazlalığı", "Klinik (kıllanma artışı, akne, saç incelmesi) veya kan testinde yüksek androjen"], ["Polikistik over görünümü", "Ultrasonda çok sayıda küçük folikül; yetişkinlerde AMH yüksekliği de kullanılabilir"]] },
        { type: "p", text: "Tanı öncesi dışlanacaklar: gebelik, tiroid hastalığı (TSH), hiperprolaktinemi, klasik olmayan konjenital adrenal hiperplazi (sabah, foliküler fazda 17-OH progesteron), [[Cushing]] ve androjen salgılayan tümör. **Hızlı ilerleyen virilizasyon** (ses kalınlaşması, klitoromegali, aylar içinde belirgin kıllanma) veya total testosteron belirgin yüksekliği (yaklaşık >150–200 ng/dL) tümör için acil görüntüleme gerektirir. PKOS'ta insülin direnci kilodan bağımsız sıktır: hiperinsülinemi teka hücresinde androjen üretimini artırır ve karaciğerde SHBG'yi düşürür. Sonuç: tip 2 diyabet, gebelik diyabeti, MASLD, OUA ve depresyon riski artar; tanıda 75 g OGTT önerilir. Yılda 4'ten az kanaması olanda karşılanmamış östrojen nedeniyle endometrium hiperplazisi riski vardır." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Güçlü kanıt – PKOS'ta yaşam tarzı ve ilaçlar", text: "Uluslararası PKOS kılavuzu (2023) tüm hastalarda yaşam tarzını temel alır; fazla kiloluda %5–10 kilo kaybı ovulasyonu ve metabolik göstergeleri iyileştirir; tek bir “PKOS diyeti”nin üstünlüğü yoktur. Kombine OKS adet düzeni ve hirsutizmde birinci basamaktır (endometrium koruması da sağlar). Metformin metabolik özellikler ve kilo yönetiminde eklenir (uzun kullanımda B12 izlemi). Ovulasyon indüksiyonunda letrozol klomifene tercih edilir. İnositolün kanıtı sınırlıdır." },
        { type: "h", text: "Fonksiyonel bakış: Döngüyü etkileyen yaşam faktörleri" },
        { type: "list", items: ["**Enerji yeterliliği:** Düşük enerji alımı ve aşırı egzersiz GnRH'yi baskılar (fonksiyonel hipotalamik amenore; Modül 9). PKOS'tan ayrımı: FHA'da LH ve estradiol düşük, PKOS'ta LH normal/yüksek ve androjen fazlası vardır.", "**Kan şekeri ve insülin:** PKOS'ta adet düzeninin anahtarıdır (Modül 8).", "**Demir:** Yoğun kanama demir eksikliğine, demir eksikliği yorgunluk, saç dökülmesi ve huzursuz bacağa yol açar.", "**Tiroid ve prolaktin:** Her iki yönde tiroid bozukluğu ve hiperprolaktinemi döngüyü bozar; antipsikotikler ve metoklopramid prolaktini yükseltir."] },
        { type: "priority", title: "Oligomenore ile gelen hastada değerlendirme sırası", items: [{ title: "Gebelik testi", why: "Her amenore ve oligomenorede ilk adımdır." }, { title: "TSH ve prolaktin", why: "Sık, kolay ölçülen ve tedavisi farklı nedenler." }, { title: "Androjen değerlendirmesi ve 17-OH progesteron; virilizasyonu sorgula", why: "PKOS'u doğrular, klasik olmayan KAH'ı ve tümörü ayırır." }, { title: "Metabolik tarama: OGTT, lipidler, ALT, TA, OUA sorgusu", why: "PKOS'un uzun vadeli yükü metaboliktir." }, { title: "Endometrium koruması ve kişiye göre tedavi hedefi", why: "Yılda <4 kanama: progestin veya OKS; hedef (gebelik, hirsutizm, kilo) tedaviyi belirler." }] }
      ],
      pearls: [
        "Hızlı virilizasyon veya testosteron >150–200 ng/dL: PKOS değil, androjen salgılayan tümör dışlanana kadar acil.",
        "PKOS taklitçisi klasik olmayan KAH: sabah, foliküler fazda 17-OH progesteron ile tara.",
        "Yılda 4'ten az kanama = karşılanmamış östrojen; endometrium koruması (progestin veya OKS) gerekir.",
        "Düşük LH + düşük estradiol + yoğun egzersiz/diyet: PKOS değil hipotalamik amenore; kemiği koru.",
        "PKOS'ta metformin alan hastada uzun dönemde B12 izle; ovulasyon indüksiyonunda letrozol önce gelir.",
        "PKOS'ta HbA1c yetersiz kalabilir; glukoz toleransı için 75 g OGTT tercih edilir."
      ],
      quiz: [
        { q: "26 yaşında kadın: 6 ayda belirgin kıllanma artışı, ses kalınlaşması, klitoromegali; total testosteron 260 ng/dL. En doğru adım?", options: ["PKOS tanısı ve OKS", "Acil görüntüleme ile androjen salgılayan over/adrenal tümörü araştırmak", "İnositol", "6 ay yaşam tarzı ve kontrol"], answer: 1, explain: "Hızlı ilerleyiş ve virilizasyon PKOS'ta beklenmez; testosteronun belirgin yüksekliği tümörü düşündürür." },
        { q: "Hirsutizm ve oligomenoreli 22 yaşında kadında PKOS tanısı konmadan önce hangi test özellikle istenmelidir?", options: ["IgG gıda paneli", "Sabah, foliküler fazda 17-OH progesteron", "Tükürük kortizolü", "Saç mineral analizi"], answer: 1, explain: "Klasik olmayan konjenital adrenal hiperplazi PKOS'u taklit eder; tedavisi ve genetik danışmanlığı farklıdır." },
        { q: "Yılda 2–3 kez adet gören, gebelik istemeyen 31 yaşında PKOS hastası için uzun vadede en önemli koruyucu adım?", options: ["Hiçbir şey; düzensiz adet zararsızdır", "Endometrium koruması (OKS veya dönemsel progestin) ve metabolik tarama", "Yalnızca inositol", "Yüksek doz biotin"], answer: 1, explain: "Ovulasyon olmayınca progesteron yoktur; karşılanmamış östrojen endometrium hiperplazisi ve kanser riskini artırır." },
        { q: "Haftada 50 km koşan, VKİ 18,5 olan 24 yaşında kadında 8 aydır adet yok; LH 1,2 IU/L, estradiol düşük, androjenler normal. En olası tanı?", options: ["PKOS", "Fonksiyonel hipotalamik amenore", "Erken menopoz", "Hipertiroidi"], answer: 1, explain: "Düşük LH ve estradiol santral baskılanmayı gösterir; tedavi enerji dengesidir. Uzun süren hipoöstrojenizm kemik kaybı yapar; DEXA düşünülür." },
        { type: "order", q: "Oligomenore ile gelen hastada değerlendirme sırasını kurun.", items: ["Gebelik testi", "TSH ve prolaktin", "Androjenler ve 17-OH progesteron, virilizasyon sorgusu", "Metabolik tarama", "Endometrium koruması ve hedefe göre tedavi"], explain: "Önce gebelik ve kolay dışlanan endokrin nedenler, sonra PKOS'un doğrulanması, ardından uzun vadeli riskler ve tedavi." }
      ]
    },
    {
      id: "m10-l4",
      title: "Perimenopoz ve Menopoz: Bedende ve Zihinde Neler Oluyor?",
      minutes: 35,
      scene: "body",
      sceneState: "reproductive",
      sceneCaption: "Ne görüyorsunuz: Üreme sistemi. Menopoz geçişinde yumurtalıklardaki folikül rezervinin azaldığını, beynin FSH'yi artırarak yanıt almaya çalıştığını ve hormonların dalgalı seyrettiğini düşünün.",
      blocks: [
        { type: "p", text: "Menopoz geçişi yıllar süren, çok sistemli bir dönemdir; belirtilerin önemli kısmı tanınmaz veya başka nedenlere bağlanır. Bu ders klinik tanımları, hormonal dinamikleri, anormal kanamanın değerlendirilmesini ve uzun vadeli kardiyometabolik ve iskelet risklerini ele alır." },
        { type: "h", text: "Tanımlar: Perimenopoz, menopoz, postmenopoz" },
        { type: "table", head: ["Dönem", "Tanım", "Hormonal durum"], rows: [["Perimenopoz (menopoz geçişi)", "Döngülerin değişmeye başladığı dönemden son adetten sonraki 12 aya kadar; genellikle 40'lı yaşlarda başlar ve birkaç yıl sürer", "Hormonlar düşmekten çok dalgalanır: östrojen bazen normalden yüksek, bazen çok düşük; progesteron azalır"], ["Menopoz", "Son adetten sonra 12 ay hiç adet görülmemesiyle geriye dönük konan tanı", "Yumurtalık folikülleri büyük ölçüde tükenmiştir"], ["Postmenopoz", "Menopozdan sonraki tüm yaşam", "Östrojen düşük ve sabit; FSH yüksek"], ["Erken / prematür menopoz", "45 yaş öncesi erken, 40 yaş öncesi prematür yumurtalık yetmezliği", "Nedensel araştırma ve en az doğal menopoz yaşına kadar hormon replasmanı gerekir"]] },
        { type: "p", text: "Doğal menopoz yaşı ortalama yaklaşık 51'dir; Türkiye'deki çalışmalarda biraz daha erken bulunmuştur. Sigara menopozu birkaç yıl öne çeker. Kontrasepsiyon, 50 yaş altında son adetten sonra 2 yıl, 50 yaş üstünde 1 yıl sürdürülür. Histerektomili ama overleri yerinde kadında tanı belirtilere dayanır." },
        { type: "h", text: "Perimenopozda hormonlara ne olur? Adım adım" },
        { type: "steps", items: [{ title: "1. Folikül rezervi azalır", text: "Kadın doğduğunda yumurtalıklarında sınırlı sayıda folikül vardır ve bu sayı yaşam boyu azalır. 40'lı yaşlarda kalan foliküller hem az hem de hormonal uyarıya daha az duyarlıdır." }, { title: "2. Önce progesteron düşer", text: "Yumurtlamasız döngüler sıklaşır. Yumurtlama olmayınca sarı cisim oluşmaz ve progesteron üretilmez. Bu, perimenopozun erken döneminde daha kısa döngüler, adet öncesi belirtilerin artması, uyku bozulması ve bazen yoğun kanamalarla kendini gösterebilir." }, { title: "3. Beyin FSH'yi artırır", text: "Yumurtalıklardan gelen inhibin ve östrojen geri bildirimi azalınca hipofiz FSH'yi artırarak yanıt almaya çalışır. Bu yüksek FSH bazı döngülerde foliküllerin aşırı uyarılmasına ve **normalden yüksek östrojen** dönemlerine yol açabilir." }, { title: "4. Dalgalanma dönemi", text: "Östrojen bazen yüksek (göğüs hassasiyeti, yoğun kanama, migren), bazen çok düşük (sıcak basmaları, gece terlemeleri) seyreder. Bu dalgalanmalar perimenopozun belki de en zorlu yanıdır ve tek bir kan testinin neden yanıltıcı olabileceğini açıklar." }, { title: "5. Son adet ve sonrası", text: "Sonunda foliküller tükenir, adetler durur, östrojen düşük ve sabit bir düzeye yerleşir. Postmenopozda başlıca östrojen kaynağı yağ dokusunda androjenlerden aromataz enzimiyle üretilen daha zayıf bir östrojen olan **estron**dur." }] },
        { type: "callout", tone: "info", title: "Kan testi ne zaman gerekir?", text: "45 yaş üstünde tipik belirtilerde tanı klinik konur; FSH ve estradiol günden güne değiştiği için tek ölçüm tanıyı ne doğrular ne dışlar. Kombine OKS kullanırken FSH yorumlanamaz. Test gerektiren durumlar: 40–45 yaş altı (FSH iki kez, 4–6 hafta arayla; prematür over yetmezliği için ≥25 IU/L), atipik tablo, TSH ve prolaktinle ayırıcı tanı." },
        { type: "h", text: "Belirtiler: Sadece sıcak basması değil" },
        { type: "table", head: ["Alan", "Belirtiler", "Notlar"], rows: [["Vazomotor", "Sıcak basmaları, gece terlemeleri, çarpıntı hissi", "Kadınların büyük çoğunluğunda görülür; ortalama birkaç yıl, bazılarında 10 yıldan uzun sürer"], ["Uyku", "Uykuya dalmada zorluk, sık uyanma, erken uyanma", "Gece terlemeleri, kaygı ve uyku apnesi riskindeki artış katkıda bulunur"], ["Zihin ve duygu", "Unutkanlık, kelime bulmada zorluk (“beyin sisi”), kaygı, sinirlilik, depresif duygu durumu", "Perimenopoz, depresyon riskinin arttığı bir dönemdir; ağır belirtilerde ruh sağlığı desteği gerekir"], ["Genitoüriner sendrom", "Vajinal kuruluk, ilişkide ağrı, sık idrara çıkma, tekrarlayan idrar yolu enfeksiyonları", "Sıcak basmalarının aksine zamanla genellikle kendiliğinden geçmez, ilerleyebilir; etkili tedavileri vardır"], ["Kas-iskelet", "Eklem ağrıları, kas kütlesinde azalma, kemik kaybının hızlanması", "Direnç egzersizi ve yeterli protein önemlidir"], ["Cilt ve saç", "Ciltte incelme ve kuruluk, saç incelmesi", "Kolajen kaybı ilk yıllarda hızlıdır"]] },
        { type: "callout", tone: "info", title: "Anormal uterin kanama: kimde endometrium örneklemesi?", text: "Perimenopozda düzensiz kanama beklenir; ancak 45 yaş üstünde sık, uzamış veya ara kanamada, daha gençte ise obezite, PKOS, tamoksifen, [[Lynch]] sendromu gibi risk etkenleri ve tedaviye yanıtsız kanamada endometrium örneklemesi gerekir. **Postmenopozal her kanama** değerlendirilir: transvajinal ultrasonda endometrium kalınlığı ≤4 mm ise kanser olasılığı çok düşüktür; kalınsa veya kanama sürerse biyopsi. Yoğun kanamada demir eksikliği ayrıca tedavi edilir. Beyin sisi ise SWAN verilerine göre çoğunlukla geçicidir; postmenopozda büyük ölçüde toparlanır." },
        { type: "h", text: "Uzun vadeli sağlık: Kemik, kalp ve metabolizma" },
        { type: "list", items: ["**Kemik:** Son adeti izleyen yaklaşık 2–3 yılda kemik kaybı en hızlıdır (Ders 6).", "**Kalp ve damar:** LDL ve ApoB genellikle yükselir, damar sertliği ve TA artar. Erken menopoz ve şiddetli/uzun süren vazomotor belirtiler daha yüksek kardiyovasküler riskle ilişkilidir; lipid ve ApoB değerlendirmesi için Modül 11.", "**Metabolizma:** Yağ karına kayar, insülin duyarlılığı azalır (Modül 8).", "**Uyku apnesi:** Progesteronun solunum uyarıcı etkisinin kaybıyla risk belirgin artar ve tablo sessizdir (Modül 9)."] },
        { type: "h", text: "Yaşam tarzı: Kanıtı olan adımlar" },
        { type: "list", items: ["**Direnç egzersizi** (haftada ≥2 gün) ve **darbe içeren hareketler**: kas ve kemik için (güçlü kanıt).", "**Protein**: öğün başına yaklaşık 25–30 g, günde yaklaşık 1,0–1,2 g/kg; sarkopeni önleme (orta düzey kanıt).", "**Akdeniz tipi beslenme** ve **sigarasızlık**: kardiyovasküler risk (güçlü kanıt).", "**Fazla kiloda kilo kaybı**: bazı çalışmalarda vazomotor belirtileri azaltmıştır (orta düzey).", "**Vazomotor belirtilerde BDT ve klinik hipnoz**: rahatsızlık düzeyini azaltır (orta düzey).", "**Alkolü sınırlamak**: meme kanseri riski, uyku ve sıcak basması için (güçlü kanıt)."] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – Bitkisel ürünler", text: "Soya izoflavonları küçük ve tutarsız fayda gösterir. Karayılan otu ([[black cohosh]]) için kanıt tutarsızdır ve hepatotoksisite bildirilmiştir. Kırmızı yonca ve “menopoz karışımları” için güçlü kanıt yoktur. **Sarı kantaron** CYP3A4 ve P-glikoprotein indükleyicisidir: OKS, varfarin, takrolimus, birçok antidepresan ve tamoksifen dahil kanser ilaçlarının düzeyini düşürür. Meme kanseri öyküsünde fitoöstrojen konsantreleri onkolojiyle konuşulmadan kullanılmamalıdır." },
        { type: "priority", title: "Perimenopozda yoğun kanama ile gelen hastada sıralama", items: [{ title: "Hemodinamik durum ve hemoglobin", why: "Akut yoğun kanama veya Hb <8 g/dL acil yaklaşım gerektirir." }, { title: "Gebeliği dışla", why: "Perimenopozda da gebelik mümkündür." }, { title: "Endometrium örneklemesi gerekliliğini değerlendir", why: "45 yaş üstü veya risk etkeni varsa malignite dışlanmadan hormonal tedavi sürdürülmez." }, { title: "Demir eksikliğini tedavi et", why: "Ferritin <30 ng/mL ve anemi; ağır eksiklikte IV demir." }, { title: "Yapısal nedenler ve tedavi seçenekleri", why: "Ultrasonla miyom/polip; LNG-RİA, traneksamik asit, progestin veya cerrahi." }] }
      ],
      pearls: [
        "45 yaş üstünde tipik belirtide FSH gereksiz; OKS kullanırken FSH yorumlanamaz.",
        "Postmenopozal kanama + endometrium >4 mm veya süren kanama: biyopsi. Her postmenopozal kanama değerlendirilir.",
        "Kontrasepsiyon: 50 yaş altında son adetten sonra 2 yıl, 50 üstünde 1 yıl.",
        "40 yaş altı amenore + iki kez FSH ≥25 IU/L: prematür over yetmezliği; en az 51 yaşına kadar hormon replasmanı.",
        "Sarı kantaron OKS, varfarin ve tamoksifenin etkinliğini düşürür; “bitkisel menopoz” ürünlerinde içeriği sor.",
        "Genitoüriner sendrom vazomotor belirtilerin aksine geçmez, ilerler; sorulmazsa söylenmez."
      ],
      quiz: [
        { q: "48 yaşında kadın: son 6 ayda 2–3 haftada bir uzamış kanama, Hb 9,8 g/dL, ferritin 5 ng/mL; VKİ 34. Hormonal tedaviden önce gereken adım?", options: ["Doğrudan OKS başlamak", "Endometrium örneklemesi ve pelvik ultrason; demir eksikliğinin tedavisi", "Yalnızca soya izoflavonu", "FSH ölçüp menopoz tanısı koymak"], answer: 1, explain: "45 yaş üstü ve obez kadında anormal kanamada endometrium hiperplazisi ve kanseri dışlanmalıdır." },
        { q: "38 yaşında kadında 7 aydır adet yok; gebelik testi negatif, iki ölçümde FSH 48 ve 52 IU/L. En doğru yaklaşım?", options: ["Erken menopoz normaldir, izlem", "Prematür over yetmezliği; nedensel araştırma ve en az doğal menopoz yaşına kadar hormon replasmanı", "Yalnızca bitkisel destek", "Yalnızca gebelik testi tekrarı"], answer: 1, explain: "POİ'de tedavisiz östrojen eksikliği kemik, kalp ve bilişsel risk taşır. Karyotip, FMR1 premutasyonu ve otoimmünite değerlendirilir." },
        { q: "Postmenopozal 58 yaşında kadında tek seferlik lekelenme; transvajinal ultrasonda endometrium 3 mm. Yorum?", options: ["Kanser olasılığı yüksek, histerektomi", "Malignite olasılığı çok düşük; kanama tekrarlarsa yeniden değerlendirme", "Hiçbir değerlendirme gerekmez", "Hemen MHT başlamak"], answer: 1, explain: "≤4 mm endometrium yüksek negatif öngörü değerine sahiptir; ancak süren veya tekrarlayan kanamada biyopsi yapılır." },
        { q: "Depresyon için sarı kantaron kullanmaya başlayan, kombine OKS alan 46 yaşında kadında ara kanamalar başladı. Mekanizma?", options: ["Sarı kantaronun östrojenik etkisi", "CYP3A4 indüksiyonu ile OKS düzeylerinin düşmesi ve kontraseptif başarısızlık riski", "Perimenopozun doğal seyri kesin", "Plasebo etkisi"], answer: 1, explain: "Sarı kantaron güçlü bir enzim indükleyicisidir; kontrasepsiyon güvenilirliği azalır ve ek yöntem gerekir." },
        { type: "order", q: "Perimenopozda yoğun kanama ile gelen hastada sıralamayı kurun.", items: ["Hemodinamik durum ve hemoglobin", "Gebeliği dışla", "Endometrium örneklemesi gerekliliğini değerlendir", "Demir eksikliğini tedavi et", "Yapısal nedenler ve tedavi seçeneği"], explain: "Önce acil durum, sonra gebelik ve malignite, ardından sonuçların (anemi) ve nedenin tedavisi." }
      ]
    },
    {
      id: "m10-l5",
      title: "Menopozal Hormon Tedavisi ve Diğer Seçenekler: Güncel Kanıt",
      minutes: 35,
      scene: "body",
      sceneState: "reproductive",
      sceneCaption: "Ne görüyorsunuz: Üreme sistemi ve onun hormonlarının hedef dokuları. Hormon tedavisinin etkileri yalnızca rahim ve memede değil; kemik, damar, beyin ve ciltte de görülür.",
      blocks: [
        { type: "p", text: "Menopozal hormon tedavisi (MHT) 2002 WHI duyurusundan sonra dramatik biçimde terk edildi; sonraki yaş temelli analizler tabloyu değiştirdi. Bu ders güncel kanıtı, endikasyon ve kontrendikasyonları, yol ve doz seçimini ve hormon alamayan kadınlar (özellikle meme kanseri sonrası) için seçenekleri ele alır." },
        { type: "h", text: "WHI hikâyesi: Ne oldu, nasıl yeniden yorumlandı?" },
        { type: "steps", items: [{ title: "1. Çalışma", text: "ABD'de yürütülen Kadın Sağlığı Girişimi ([[Women's Health Initiative]], WHI), hormon tedavisinin kalp hastalığını önleyip önlemediğini test etmek için on binlerce postmenopozal kadını içeren büyük bir randomize çalışmaydı. Bir kolda rahmi olan kadınlara at idrarından elde edilen östrojen ile sentetik bir progestin (medroksiprogesteron asetat) birlikte, diğer kolda rahmi alınmış kadınlara yalnızca östrojen verildi." }, { title: "2. 2002 duyurusu", text: "Östrojen + progestin kolu, meme kanseri, inme, pıhtı ve kalp krizinde artış nedeniyle erken durduruldu. Basında “hormon tedavisi kanser yapar” başlıkları çıktı ve kullanım dünya çapında çok hızlı düştü." }, { title: "3. Kimler katılmıştı?", text: "Katılımcıların ortalama yaşı 60'ın üzerindeydi ve çoğu menopozdan 10 yıldan uzun süre sonra tedaviye başlamıştı; belirgin sıcak basması olan kadınlar azdı. Yani çalışma, bugün tedaviyi en çok kullanan grubu, yani 50'li yaşlarının başındaki semptomlu kadınları, tam yansıtmıyordu." }, { title: "4. Yaşa göre yeniden analiz", text: "Veriler yaşa ve menopozdan geçen süreye göre incelendiğinde, 60 yaş altında veya menopozdan sonraki ilk 10 yıl içinde başlayan kadınlarda mutlak risklerin düşük olduğu, hatta bazı sonuçlarda olumlu eğilimler bulunduğu görüldü. Buna **“zamanlama hipotezi”** denir: Sağlıklı damarlarda erken başlanan östrojen, ilerlemiş damar hastalığı olan yaşlı kadınlardaki etkiden farklı davranabilir." }, { title: "5. Yalnız östrojen kolu", text: "Rahmi alınmış kadınlarda yalnızca östrojen kullanımı meme kanseri riskini artırmamış, uzun takipte bu grupta meme kanseri sıklığı plasebodan biraz daha düşük bulunmuştur. Bu, meme kanseri riskinin büyük ölçüde progestin bileşeni ve kullanım süresiyle ilişkili olabileceğini düşündürmüştür." }] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Güçlü kanıt – Güncel uluslararası görüş", text: "Kuzey Amerika Menopoz Derneği (bugün [[The Menopause Society]]), Uluslararası Menopoz Derneği ve benzeri kuruluşların görüşlerine göre: 60 yaşından küçük veya menopozdan sonraki ilk 10 yıl içindeki, tedaviye engel durumu olmayan kadınlarda, sıcak basmaları ve gece terlemeleri gibi rahatsız edici vazomotor belirtilerin tedavisi ve kemik kaybının önlenmesi için hormon tedavisinin **yarar-risk dengesi genellikle olumludur**. Hormon tedavisi sıcak basmaları için en etkili tedavidir. Ancak kalp hastalığı, demans veya diğer kronik hastalıkları **önlemek amacıyla** başlatılması önerilmez." },
        { type: "h", text: "Riskler ve dikkat edilen noktalar" },
        { type: "table", head: ["Konu", "Güncel bilgi"], rows: [["Pıhtı (venöz tromboemboli)", "Ağızdan alınan östrojenle risk artar. Cilt yoluyla (bant, jel) verilen östrojenle bu riskin belirgin artmadığını gösteren gözlemsel veriler vardır; bu nedenle risk taşıyan kadınlarda cilt yolu tercih edilebilir"], ["İnme", "Ağızdan östrojenle özellikle ileri yaşta küçük bir artış; düşük doz ve cilt yolu daha güvenli görünür"], ["Meme kanseri", "Östrojen + progestin kullanımında süreyle birlikte küçük bir mutlak risk artışı; yalnız östrojende artış gösterilmemiştir. Alkol ve fazla kilo da önemli risk etkenleridir"], ["Rahim iç zarı (endometrium)", "Rahmi olan kadınlarda yalnız östrojen rahim iç zarı kanseri riskini artırır; bu nedenle mutlaka bir progestojen eklenir"], ["Kemik", "Kemik kaybını önler ve kırık riskini azaltır; bu etki tedavi kesilince zamanla kaybolur"]] },
        { type: "callout", tone: "warn", title: "Hormon tedavisinin genellikle uygun olmadığı durumlar", text: "Meme kanseri öyküsü veya şüphesi, nedeni açıklanmamış vajinal kanama, aktif karaciğer hastalığı, geçirilmiş pıhtı (derin ven trombozu, akciğer embolisi), geçirilmiş inme veya kalp krizi ve bazı kalıtsal pıhtılaşma bozuklukları. Migrende (özellikle auralı), hipertrigliseridemide, safra kesesi hastalığında ve VTE riskinde transdermal yol tercih edilir." },
        { type: "h", text: "Tedavi seçeneklerinin haritası" },
        { type: "list", items: ["**Transdermal estradiol** (bant 25–50 µg/gün veya jel): obezite, migren, VTE riski, hipertrigliseridemi, sigara ve 60 yaş üstünde tercih edilir.", "**Oral estradiol** (1–2 mg/gün): kolay, ancak karaciğerde ilk geçişle VTE riskini artırır.", "**Endometrium koruması** (rahmi olan kadında zorunlu): mikronize progesteron 100 mg/gün sürekli veya 200 mg/gün 12–14 gün/ay; veya LNG-RİA (52 mg). Mikronize progesteron meme ve VTE açısından sentetik progestinlere göre daha olumlu gözlemsel verilere sahiptir.", "**Düşük doz vajinal östrojen:** Genitoüriner sendromda çok etkili; sistemik emilim çok düşük, tek başına kullanımda progestojen gerekmez.", "**Tibolon:** Östrojenik, progestojenik ve androjenik etkili; meme kanseri öyküsünde ve 60 yaş üstünde inme riski nedeniyle uygun değildir.", "**Hormon dışı vazomotor seçenekler:** Fezolinetant (NK3 reseptör antagonisti; karaciğer enzim izlemi), venlafaksin/desvenlafaksin, paroksetin 7,5 mg, sitalopram/essitalopram, gabapentin, oksibutinin."] },
        { type: "callout", tone: "warn", title: "Meme kanseri sonrası sıcak basması: etkileşim tuzağı", text: "Tamoksifen aktif metaboliti endoksifene **CYP2D6** ile dönüşür. Güçlü CYP2D6 inhibitörleri (**paroksetin, fluoksetin**, bupropion) tamoksifen etkinliğini azaltabilir; bu hastalarda venlafaksin, sitalopram/essitalopram (zayıf inhibitör), gabapentin, oksibutinin veya fezolinetant tercih edilir. Sistemik MHT meme kanseri öyküsünde genellikle kontrendikedir; aromataz inhibitörü alan hastada vajinal östrojen bile onkolojiyle birlikte kararlaştırılır. Tamoksifen kullanana anormal kanamada endometrium değerlendirilir." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – Magistral “biyoidentik” hormonlar", text: "Vücut hormonuyla aynı yapıdaki estradiol ve mikronize progesteron ruhsatlı formlarda zaten vardır. Tartışmalı olan, kişiye özel karıştırılan kremler ve tükürük hormon düzeyine göre doz ayarlamadır: doz tutarlılığı, saflık ve endometrium koruması denetlenmez; tükürük düzeyleri doz yanıtını yansıtmaz. Transdermal progesteron kremleri endometriumu güvenilir biçimde korumaz. Menopoz dernekleri ruhsatlı ürünleri önerir." },
        { type: "h", text: "Kadınlarda testosteron" },
        { type: "p", text: "Uluslararası uzlaşıya göre postmenopozal kadında testosteronun tek kanıta dayalı endikasyonu sıkıntı veren **hipoaktif cinsel istek bozukluğudur**; kadın için uygun dozda transdermal form, 3–6 ayda yanıt değerlendirmesi ve total testosteronun kadın fizyolojik aralığında tutulması önerilir. Erkek preparatlarının kadında kullanımı aşırı doza yol açar. Enerji, kemik, kognisyon ve kas için kanıt yetersizdir." },
        { type: "priority", title: "MHT öncesi değerlendirme sırası", items: [{ title: "Kontrendikasyon taraması", why: "Meme kanseri, açıklanamayan kanama, aktif karaciğer hastalığı, VTE, inme/MI öyküsü, trombofili." }, { title: "Kardiyovasküler ve VTE riski, migren, VKİ", why: "Risk taşıyanda transdermal yol ve düşük doz seçilir." }, { title: "Meme taraması güncelliği ve anormal kanamanın açıklanması", why: "Tedavi öncesi bazal durum belgelenir." }, { title: "Uterus var mı?", why: "Varsa progestojen zorunludur; yoksa yalnız östrojen." }, { title: "Yol, doz ve rejim seçimi; hedef belirtiyi tanımla", why: "Ölçülebilir hedef (sıcak basması sayısı, uyku, genitoüriner belirti) yanıt değerlendirmesini sağlar." }, { title: "3 ayda yanıt ve yan etki değerlendirmesi, sonra yıllık gözden geçirme", why: "Sabit bir “5 yıl sonra bırak” kuralı yoktur; süre yarar-risk dengesine göre belirlenir." }] }
      ],
      pearls: [
        "60 yaş altı veya menopozdan sonraki ilk 10 yıl + engel yok: vazomotor belirtide MHT'nin yarar-risk dengesi genellikle olumludur.",
        "Obezite, migren, VTE riski veya 60 yaş üstü: oral değil transdermal estradiol.",
        "Tamoksifen + paroksetin/fluoksetin: CYP2D6 inhibisyonu tamoksifeni zayıflatır; venlafaksin veya gabapentin seç.",
        "Rahim varsa progestojen şart: mikronize progesteron 100 mg sürekli veya 200 mg 12–14 gün ya da LNG-RİA.",
        "Transdermal progesteron kremi endometriumu korumaz; magistral karışımlar denetimsizdir.",
        "Kadında testosteronun tek kanıtlı endikasyonu hipoaktif cinsel istek bozukluğudur; erkek dozları kullanılmaz."
      ],
      quiz: [
        { q: "52 yaşında, son adeti 1 yıl önce, günde 10 sıcak basması, VKİ 33 ve auralı olmayan migreni olan kadın; uterus var. En uygun MHT rejimi?", options: ["Oral estradiol tek başına", "Transdermal estradiol + mikronize progesteron (veya LNG-RİA)", "Tibolon", "Magistral progesteron kremi"], answer: 1, explain: "Obezite ve migrende transdermal yol VTE ve inme açısından avantajlıdır; uterus varken progestojen zorunludur ve krem endometriumu korumaz." },
        { q: "Tamoksifen kullanan 47 yaşında meme kanseri sonrası hasta şiddetli sıcak basmaları için paroksetin 20 mg başlamış. En doğru öneri?", options: ["Paroksetin dozunu artırmak", "Paroksetini CYP2D6'yı daha az inhibe eden bir seçenekle (venlafaksin, gabapentin, oksibutinin veya fezolinetant) değiştirmek", "Sistemik MHT başlamak", "Tamoksifeni bırakmak"], answer: 1, explain: "Paroksetin güçlü CYP2D6 inhibitörüdür ve tamoksifenin aktif metabolitini azaltabilir. Tamoksifen uyumu da sıcak basması kontrolüne bağlıdır." },
        { q: "Rahmi olan 55 yaşında kadın, internetten aldığı estradiol jel ile birlikte magistral progesteron kremi kullanıyor; 2 aydır lekelenme var. İlk adım?", options: ["Kremi artırmak", "Endometrium değerlendirmesi ve endometriumu koruyan ruhsatlı progestojene geçiş", "Estradiolü artırmak", "Hiçbir şey; normaldir"], answer: 1, explain: "Transdermal progesteron kremleri yeterli endometrium koruması sağlamaz; karşılanmamış östrojen hiperplaziye yol açar." },
        { q: "Hangi amaçla MHT başlatılması önerilmez?", options: ["Rahatsız edici vazomotor belirtiler", "Uygun kadında kemik kaybının önlenmesi", "65 yaşında, belirtisiz kadında kalp hastalığı ve demansı önlemek", "Prematür over yetmezliğinde replasman"], answer: 2, explain: "MHT kronik hastalık önleme amacıyla önerilmez; ileri yaşta başlanınca inme ve VTE riski ağır basar." },
        { type: "order", q: "MHT başlamadan önce değerlendirme sırasını kurun.", items: ["Kontrendikasyon taraması", "Kardiyovasküler ve VTE riski, migren, VKİ", "Meme taraması ve anormal kanamanın açıklanması", "Uterus durumuna göre progestojen gerekliliği", "Yol, doz ve hedef belirtinin tanımlanması", "3 ayda yanıt ve yan etki değerlendirmesi"], explain: "Güvenlik önce, sonra kişiye özel risk, sonra rejim; yanıt ölçülebilir hedefle izlenir." }
      ]
    },
    {
      id: "m10-l6",
      title: "Östrojen Metabolizması, Estrobolom, Kemik Sağlığı ve Erkek Hormonları",
      minutes: 35,
      scene: "dna",
      sceneState: "methylation",
      sceneCaption: "Ne görüyorsunuz: DNA sarmalı ve üzerindeki metil grupları. Östrojenin karaciğerde temizlenmesinde de metilasyon (COMT enzimi) rol oynar. Genler bir yatkınlık sunar; beslenme ve yaşam tarzı bu genlerin nasıl çalıştığını etkiler.",
      blocks: [
        { type: "h", text: "Östrojenin yolculuğu: Üretimden atılıma" },
        { type: "steps", items: [{ title: "1. Üretim", text: "Üreme çağında östrojen başlıca yumurtalıklarda üretilir. Menopozdan sonra ise yağ dokusu ve diğer dokularda androjenlerin **aromataz** enzimiyle östrojene çevrilmesi ana kaynak olur. Bu nedenle menopoz sonrası fazla yağ dokusu daha fazla östrojen üretimi anlamına gelir; bu, menopoz sonrası meme ve rahim kanseri riskinin obezitede artmasının nedenlerinden biridir." }, { title: "2. Faz I: Karaciğerde hidroksilasyon", text: "Karaciğerde sitokrom P450 enzimleri östrojene bir hidroksil grubu ekler. Üç ana yol vardır: 2-hidroksi yolu (genellikle daha zararsız kabul edilir), 4-hidroksi yolu (DNA'ya hasar verebilen ara ürünler oluşturabilir) ve 16-alfa-hidroksi yolu (östrojenik etkisi daha güçlü)." }, { title: "3. Faz II: Metilasyon ve bağlama", text: "**COMT** enzimi 2- ve 4-hidroksi östrojenlere metil grubu ekleyerek onları etkisizleştirir. Ayrıca glukuronik asit (glukuronidasyon) ve sülfat bağlanması ile östrojen suda çözünür hale getirilir. Bu süreçler için yeterli protein, B vitaminleri, folat ve magnezyum gereklidir." }, { title: "4. Safra ve bağırsak", text: "Bağlanmış östrojenler safra ile bağırsağa atılır. Normalde dışkıyla vücuttan çıkarlar." }, { title: "5. Estrobolom: Bağırsakta geri dönüşüm", text: "Bazı bağırsak bakterileri **beta-glukuronidaz** enzimi üretir. Bu enzim östrojenden glukuronik asidi koparır ve östrojen yeniden aktif hale gelip kana geri emilebilir (enterohepatik dolaşım). Östrojeni işleyebilen bakteri genlerinin toplamına **estrobolom** denir." }] },
        { type: "scene", scene: "liver", state: "balanced", caption: "Karaciğerdeki biyotransformasyon hattına bakın: Faz I'de hormon dönüştürülür, Faz II'de bağlanır ve sonra safra ile atılır. Östrojen de bu hattan geçer." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Orta düzey kanıt (mekanizma) / Zayıf kanıt (test ve takviyeler)", text: "Östrojen metabolizmasının yolları ve estrobolom kavramı biyolojik olarak gerçektir ve aktif bir araştırma alanıdır. Ancak idrarda östrojen metabolitlerinin oranına bakan testler (örneğin “2:16 oranı”) ile meme kanseri riski arasındaki ilişki çalışmalarda tutarsız bulunmuştur ve bu testlerin sonucu tedaviyi yönlendirmek için doğrulanmamıştır. DIM (diindolilmetan) veya kalsiyum-D-glukarat gibi “östrojen detoksu” takviyelerinin klinik sonuçları iyileştirdiğine dair güçlü kanıt yoktur ve DIM bazı ilaçlarla etkileşebilir." },
        { type: "h", text: "Östrojen metabolizmasını destekleyen kanıtlı alışkanlıklar" },
        { type: "list", items: ["**Lif ve sebze ağırlıklı beslenme:** bağırsak geçişini ve mikrobiyomu destekler; gözlemsel çalışmalarda yüksek lif daha düşük meme kanseri riskiyle ilişkilidir (Modül 4, 7).", "**Turpgiller:** besin olarak güvenli ve faydalı; konsantre DIM özütleri için klinik sonuç kanıtı yoktur ve DIM tamoksifen metabolizmasıyla etkileşebilir.", "**Alkol:** meme kanseri için doz-bağımlı ve iyi kanıtlanmış risk etkenidir (güçlü kanıt).", "**Sağlıklı vücut ağırlığı ve hareket:** postmenopozal aromataz kaynaklı östrojeni azaltır (güçlü kanıt)."] },
        { type: "h", text: "Kemik sağlığı: Sessiz hırsızı tanımak" },
        { type: "p", text: "Kemik canlı bir dokudur ve sürekli yenilenir: **Osteoklastlar** eski kemiği yıkar, **osteoblastlar** yeni kemik yapar. Kemik kütlesi yaklaşık 30 yaş civarında zirveye ulaşır. Östrojen osteoklastları frenlediği için menopozla birlikte yıkım yapımı geçer ve özellikle menopozu izleyen ilk yıllarda kemik kaybı hızlanır. **Osteoporoz**, kemiğin hem miktarının hem de iç yapısının bozulduğu, kırık riskinin arttığı bir hastalıktır ve genellikle kırık olana kadar belirti vermez; bu yüzden “sessiz hırsız” denir. Kalça kırıkları özellikle ileri yaşta ciddi sakatlık ve ölüm riski taşır." },
        { type: "table", head: ["Kemik yoğunluğu (DEXA) T skoru", "Anlamı"], rows: [["-1,0 ve üzeri", "Normal"], ["-1,0 ile -2,5 arası", "Osteopeni (düşük kemik kütlesi)"], ["-2,5 ve altı", "Osteoporoz"], ["-2,5 ve altı + kırık", "Ağır (yerleşik) osteoporoz"]] },
        { type: "p", text: "DEXA 65 yaş üstündeki tüm kadınlarda, daha genç postmenopozal kadında ve 70 yaş üstü erkekte risk etkeni varsa önerilir. **FRAX** 10 yıllık majör osteoporotik kırık ve kalça kırığı riskini hesaplar. Tedavi eşikleri (yaklaşık): kalça veya vertebra frajilite kırığı, T skoru ≤ -2,5, ya da osteopenide FRAX majör ≥%20 veya kalça ≥%3. Risk etkenleri: ailede kalça kırığı, düşük VKİ, sigara, alkol, ≥3 ay glukokortikoid, erken menopoz, romatoid artrit, aromataz inhibitörü, androjen deprivasyonu, bariatrik cerrahi, PPI ve antiepileptikler. **İkincil nedenler** tedavi öncesi taranır: Ca, fosfor, ALP, 25(OH)D, PTH, kreatinin, TSH, çölyak serolojisi; erkekte testosteron; vertebra kırığında serum protein elektroforezi." },
        { type: "list", items: ["**Kalsiyum:** toplam yaklaşık 1000–1200 mg/gün, öncelikle besinle; takviye yalnızca açığı kapatmak için. Kalsiyum karbonat asit gerektirir (PPI'da ve bariatrik cerrahi sonrası sitrat tercih edilir).", "**D vitamini:** 25(OH)D'yi en az ~20–30 ng/mL'ye getirmek; antirezorptif tedavi öncesi hipokalsemi riskini önlemek için zorunlu.", "**Protein ve egzersiz:** protein ~1,0–1,2 g/kg/gün; direnç, darbe ve denge egzersizi (düşmeleri azaltır).", "**Bifosfonatlar:** oral alendronat/risedronat birinci basamak; eGFR <30–35 mL/dk'da kaçınılır, özofagus hastalığında ve Roux-en-Y bypass sonrası oral form yerine IV zoledronat. Diş sağlığı tedavi öncesi değerlendirilir (çene osteonekrozu nadirdir).", "**Denosumab:** böbrek yetmezliğinde kullanılabilir; ancak **kesilirse 6–12 ayda [[rebound]] vertebra kırıkları** görülür; kesilecekse bifosfonata geçiş planlanır, doz geciktirilmez.", "**Anabolik ajanlar** (teriparatid, romosozumab): çok yüksek riskte önce anabolik, sonra antirezorptif."] },
        { type: "h", text: "Kısaca erkek hormonları" },
        { type: "p", text: "Erkekte testosteron yaşla yavaş azalır; ani bir “andropoz” yoktur. Obezite, tip 2 diyabet, OUA, opioid, glukokortikoid, aşırı alkol ve kronik hastalık testosteronu belirgin düşürür (fonksiyonel hipogonadizm). **Obezitede SHBG düşer**: total testosteron düşük, serbest testosteron normal olabilir; sınırda değerlerde SHBG ile hesaplanmış serbest testosteron kullanılır. LH/FSH düşük veya normal ise ikincil hipogonadizm: prolaktin, ferritin (hemokromatoz), diğer hipofiz aksları; total testosteron belirgin düşükse (yaklaşık <150 ng/dL) veya başka hipofiz bulgusu varsa hipofiz MR." },
        { type: "callout", tone: "warn", title: "Testosteron tedavisi: tanı ve güvenlik", text: "Tanı: uyumlu belirtiler + sabah aç karnına, en az iki kez düşük total testosteron (yaklaşık <264–300 ng/dL). Akut hastalık, gece vardiyası sonrası veya öğleden sonra ölçüm yanıltır. Tedaviden önce: fertilite isteği (eksojen testosteron spermatogenezi baskılar), hematokrit (>%50 ise dikkat, >%54 ise tedavi yapılmaz/kesilir), PSA ve prostat değerlendirmesi, tedavisiz ağır OUA, yakın kardiyovasküler olay. Fonksiyonel hipogonadizmde ilk tedavi kilo kaybı ve nedenin düzeltilmesidir. İnternet ve spor salonu kaynaklı androjen kullanımı polisitemi, infertilite, dislipidemi ve hepatotoksisite yapar." },
        { type: "priority", title: "Obez erkekte düşük testosteron: sıralama", items: [{ title: "Ölçümü doğrula: sabah, aç, iki kez; SHBG ve serbest testosteron", why: "Obezitede düşük SHBG total değeri yanıltıcı biçimde düşürür." }, { title: "LH/FSH, prolaktin, ferritin", why: "Birincil/ikincil ayrımı ve tedavi edilebilir hipofiz nedenleri." }, { title: "Geri döndürülebilir nedenler: OUA, opioid, alkol, glukoz, ilaçlar", why: "Fonksiyonel hipogonadizm nedenin düzeltilmesiyle iyileşir." }, { title: "Kilo kaybı programı", why: "%10 civarında kilo kaybı testosteronu anlamlı yükseltir; OUA ve glukozu da düzeltir." }, { title: "Fertilite isteği ve kontrendikasyonlar", why: "Çocuk isteyen erkeğe testosteron verilmez." }, { title: "Seçilmiş hastada testosteron tedavisi ve izlem", why: "Hematokrit, PSA ve semptom yanıtı 3–6 ayda değerlendirilir." }] }
      ],
      pearls: [
        "Denosumab kesilirse 6–12 ayda [[rebound]] vertebra kırıkları: asla plansız bırakma, bifosfonata geçir.",
        "Roux-en-Y sonrası osteoporoz: oral bifosfonat yerine IV zoledronat; önce D vitamini ve PTH'yi düzelt.",
        "Osteopenide FRAX majör ≥%20 veya kalça ≥%3 tedavi eşiğidir; T skoru tek başına karar değildir.",
        "PPI kullanan veya bariatrik hastada kalsiyum sitrat; karbonat asit gerektirir.",
        "Obez erkekte düşük total testosteron çoğu zaman düşük SHBG'dir; serbest testosteronu hesapla.",
        "Hematokrit >%54 veya çocuk isteği: testosteron tedavisi yok."
      ],
      quiz: [
        { q: "68 yaşında kadın 4 yıldır denosumab alıyor; diş hekimi “çene sorunu olmasın” diye son dozu ertelemiş, 10 aydır doz yok. En önemli risk ve adım?", options: ["Risk yok, tedavi bitti", "Rebound çoklu vertebra kırığı riski; denosumab yeniden başlanır veya bifosfonata geçiş planlanır", "Yalnızca kalsiyum artırılır", "Yalnızca DEXA tekrarı"], answer: 1, explain: "Denosumab etkisi hızla kaybolur ve kemik yıkımı rebound yapar; kesilmesi gerekiyorsa son dozdan ~6 ay sonra bifosfonata geçilir." },
        { q: "Roux-en-Y gastrik bypass öyküsü, T skoru -3,0, 25(OH)D 11 ng/mL ve PTH yüksek olan 60 yaşında kadın. İlk adım?", options: ["Hemen oral alendronat", "D vitamini ve kalsiyum (sitrat) replasmanı ile sekonder hiperparatiroidinin düzeltilmesi; ardından IV antirezorptif", "Yalnızca egzersiz", "Hemen denosumab, D vitamini gereksiz"], answer: 1, explain: "D eksikliğinde antirezorptif hipokalsemi yapar; malabsorpsiyon nedeniyle sitrat ve yüksek doz D gerekir; oral bifosfonat anastomoz ülseri riski ve emilim sorunu nedeniyle tercih edilmez." },
        { q: "VKİ 37, OUA'sı tedavisiz 42 yaşında erkek: öğleden sonra ölçülen total testosteron 230 ng/dL, SHBG düşük. En doğru adım?", options: ["Hemen testosteron jeli", "Sabah aç karnına tekrar, serbest testosteron hesabı, LH/FSH; OUA tedavisi ve kilo kaybı", "Klomifen", "Hiçbir şey"], answer: 1, explain: "Öğleden sonra ve düşük SHBG'de total testosteron yanıltıcıdır; fonksiyonel hipogonadizmde nedeni düzeltmek ilk basamaktır." },
        { q: "Osteoporoz tanısı alan 70 yaşında erkekte tedavi öncesi hangi ek değerlendirme özellikle önemlidir?", options: ["IgG gıda testi", "İkincil nedenler: testosteron, Ca/PTH/25(OH)D, çölyak, böbrek, vertebra kırığı varsa protein elektroforezi", "Saç mineral analizi", "Tükürük kortizolü"], answer: 1, explain: "Erkek osteoporozunda ikincil neden sıktır (hipogonadizm, glukokortikoid, alkol, miyelom)." },
        { type: "order", q: "Obez erkekte düşük testosteron bulgusunda sıralamayı kurun.", items: ["Sabah ve aç karnına tekrar ölçüm, SHBG ve serbest testosteron", "LH/FSH, prolaktin, ferritin", "OUA, opioid, alkol ve glukoz gibi geri döndürülebilir nedenler", "Kilo kaybı programı", "Fertilite isteği ve kontrendikasyonlar", "Seçilmiş hastada tedavi ve hematokrit/PSA izlemi"], explain: "Doğrulama ve neden arayışı tedaviden önce gelir; fonksiyonel hipogonadizmin çoğu nedenin düzeltilmesiyle iyileşir." }
      ]
    }
  ],
  caseStudy: {
    title: "Gece terlemeleri, unutkanlık ve sınırda bir TSH",
    patient: "49 yaşında kadın, ilkokul öğretmeni (kurgusal vaka)",
    story: "Fatma Hanım 49 yaşında bir ilkokul öğretmeni. Son bir yıldır adetleri düzensiz: bazen 21 günde bir, bazen 2 ay arayla ve bazen çok yoğun. Haftada birkaç gece terleyerek uyanıyor, sınıfta ani sıcak basmaları yaşıyor. Kelime bulmakta zorlanıyor ve “Alzheimer mı oluyorum?” diye korkuyor. Sabahları eklemleri ağrıyor, son bir yılda 4 kilo almış, çoğu bel bölgesinde. Eşi horlamasının başladığını söylüyor.\n\nTestlerde TSH 3,6 mIU/L, serbest T4 normal, anti-TPO hafif pozitif, ferritin 12 ng/mL, hemoglobin 11,9 g/dL; LDL iki yıl öncesine göre yükselmiş. Annesi 70 yaşında kalça kırığı geçirmiş. Sigara içmiyor, akşamları bazen bir kadeh şarap içiyor. Sosyal medyadaki bir sayfa TSH'sinin “optimal aralık dışında” olduğunu ve tiroid hormonu kullanması gerektiğini söylemiş; bir arkadaşı ise “hormon tedavisi kanser yapar” demiş.\n\nFatma Hanım size başvuruyor ve ne yapması gerektiğini soruyor.",
    questions: [
      { q: "Fatma Hanım'ın belirtilerini hangi süreçlerle ilişkilendirirsiniz?", answer: "Düzensiz ve zaman zaman yoğun adetler, gece terlemeleri, sıcak basmaları, uyku bozulması, beyin sisi ve eklem ağrıları 49 yaşındaki bir kadında tipik olarak perimenopozu düşündürür; hormonlar bu dönemde dalgalanır, progesteron azalır. Yoğun adet kanamaları ferritin düşüklüğünü (demir eksikliği) açıklayabilir; demir eksikliği de yorgunluk, konsantrasyon güçlüğü ve tiroid işlevinde bozulmaya katkıda bulunabilir. Anti-TPO pozitifliği otoimmün tiroid yatkınlığına işaret eder. Bel bölgesinde kilo artışı ve LDL yükselmesi menopoz geçişiyle uyumludur. Yeni başlayan horlama uyku apnesi açısından değerlendirme gerektirir. Unutkanlık büyük olasılıkla uyku bozukluğu, perimenopoz ve demir eksikliğiyle ilişkilidir; ilerleyici veya işlevi bozan bellek sorunu ise ayrıca değerlendirilir." },
      { q: "“TSH 3,6 optimal değil, tiroid hormonu kullanmalısın” önerisini nasıl değerlendirirsiniz?", answer: "TSH 3,6 mIU/L çoğu laboratuvarın referans aralığı içindedir. “Optimal TSH” yaklaşımı uluslararası bir uzlaşı değildir ve hafif TSH yüksekliğinde tedavinin belirtileri iyileştirdiğine dair güçlü kanıt yoktur. Ayrıca belirtilerin çoğu perimenopoz ve demir eksikliğiyle daha iyi açıklanmaktadır. Anti-TPO pozitif olduğu için ileride hipotiroidi gelişme olasılığı vardır; bu nedenle yılda bir TSH takibi uygundur. Gereksiz tiroid hormonu kalp ritmi ve kemik kaybı riskini artırabilir; özellikle annesinde kalça kırığı olan bir kadın için bu önemlidir." },
      { q: "“Hormon tedavisi kanser yapar” görüşüne dengeli bir yanıt nasıl olur?", answer: "WHI çalışmasının ilk sonuçlarının ağırlıklı olarak 60 yaş üstü ve menopozdan uzun süre sonra tedaviye başlayan kadınlardan geldiği, sonraki analizlerde 60 yaş altında veya menopozdan sonraki ilk 10 yıl içinde başlayan, engel durumu olmayan semptomlu kadınlarda yarar-risk dengesinin genellikle olumlu bulunduğu açıklanır. Östrojen + progestin kullanımında süreyle ilişkili küçük bir meme kanseri riski artışı vardır; alkol ve kilo da önemli risk etkenleridir. Cilt yoluyla östrojen pıhtı riski açısından avantajlı görünür. Karar kişisel ve aile öyküsü, öncelikleri ve muayenesiyle birlikte verilir. Hormon dışı seçenekler de mevcuttur." },
      { q: "Hangi yönlendirmeler ve yaşam tarzı adımları planlanabilir?", answer: "Yönlendirmeler: Kadın doğum uzmanı (perimenopoz, yoğun kanama nedeninin araştırılması, tedavi seçenekleri); demir eksikliğinin nedeninin araştırılması ve tedavisi; horlama için uyku değerlendirmesi; annesindeki kalça kırığı nedeniyle kemik sağlığı ve uygun zamanda kemik yoğunluğu ölçümü ve FRAX; tiroid için periyodik takip. Yaşam tarzı: belirti günlüğü tutmak; haftada en az 2 gün direnç egzersizi ve düzenli yürüyüş; protein, demir ve lif açısından zengin Akdeniz tipi beslenme (demirin C vitaminiyle birlikte alınması, çayın yemeklerden ayrı içilmesi); kalsiyumdan zengin besinler; alkolün azaltılması; serin yatak odası ve uyku düzeni. Demir için gün aşırı oral dozlama emilimi artırır; ferritin 3 ayda kontrol edilir." }
    ]
  },
  glossary: [
    { term: "TSH", def: "Tiroid uyarıcı hormon. Hipofizden salgılanır; tiroid az çalışınca yükselir, fazla çalışınca düşer. En duyarlı tiroid tarama testidir." },
    { term: "T4 (tiroksin)", def: "Tiroid bezinden en çok salgılanan, dört iyot içeren ön hormon." },
    { term: "T3 (triiyodotironin)", def: "Üç iyot içeren aktif tiroid hormonu; çoğu dokularda T4'ten üretilir." },
    { term: "Deiyodinaz", def: "T4'ten iyot kopararak T3 veya etkisiz ters T3 üreten, selenyum içeren enzim ailesi." },
    { term: "Ters T3 (rT3)", def: "T4'ün etkisiz biçimi; açlık, ağır hastalık ve stresle artar." },
    { term: "Hashimoto tiroiditi", def: "Bağışıklık sisteminin tiroide saldırdığı otoimmün hastalık; anti-TPO ve anti-Tg antikorlarıyla tanınır." },
    { term: "Graves hastalığı", def: "TSH reseptörünü uyaran antikorlarla tiroidin aşırı çalıştığı otoimmün hastalık." },
    { term: "Perimenopoz", def: "Adet döngülerinin değişmeye başladığı, hormonların dalgalandığı ve son adetten sonraki 12 aya kadar süren geçiş dönemi." },
    { term: "Menopoz", def: "Son adetten sonra 12 ay hiç adet görülmemesiyle geriye dönük konan tanı." },
    { term: "PKOS", def: "Polikistik over sendromu; seyrek yumurtlama, androjen fazlalığı ve polikistik over görünümünden en az ikisiyle tanınan hormonal-metabolik sendrom." },
    { term: "Menopozal hormon tedavisi (MHT)", def: "Menopoz belirtilerini tedavi etmek için östrojen (rahmi olanlarda progestojenle birlikte) kullanımı; karar kadın doğum uzmanıyla verilir." },
    { term: "Genitoüriner sendrom", def: "Menopozda östrojen azalmasına bağlı vajinal kuruluk, ilişkide ağrı ve idrar yolu belirtileri." },
    { term: "Estrobolom", def: "Bağırsakta östrojeni işleyebilen bakteri genlerinin toplamı." },
    { term: "Osteoporoz", def: "Kemik miktarı ve yapısının bozulduğu, kırık riskinin arttığı hastalık; DEXA'da T skoru -2,5 ve altı." },
    { term: "Aromataz", def: "Androjenleri östrojene çeviren enzim; menopoz sonrası özellikle yağ dokusunda aktiftir." }
  ],
  profiles: [
    {
      id: "m10-p1",
      title: "Gebelik planlayan vegan kadında Hashimoto: iyot hem eksik hem fazla",
      who: "31 yaşında kadın, grafik tasarımcı, 6 yıldır vegan",
      tags: ["kadın", "30'lar", "vegan", "levotiroksin", "gebelik planı"],
      system: "İletişim (tiroid) / Asimilasyon",
      level: 2,
      complaint: "“Bir yıldır bebek istiyoruz; tiroidim yüzünden olur mu diye korkuyorum, çok da yorgunum.”",
      history: "2 yıl önce Hashimoto tanısıyla levotiroksin 50 µg başlanmış; ilacı kahvaltıda soya sütlü kahveyle birlikte içiyor. Evde yalnızca Himalaya tuzu kullanıyor; “tiroidi desteklemek” için bir aydır kelp tableti ve yüksek doz biotinli saç vitamini alıyor. Süt ürünü, balık ve yumurta tüketmiyor; B12 takviyesini düzensiz alıyor. Adetleri düzenli ama yoğun.",
      findings: [
        "TSH 3,8 mIU/L (6 ay önce 2,1), sT4 alt sınırda",
        "Anti-TPO 420 IU/mL",
        "Ferritin 14 ng/mL, Hb 11,6 g/dL; B12 210 pg/mL, homosistein 18 µmol/L",
        "Spot idrar iyodu: tek ölçümde çok yüksek (kelp sonrası)",
        "Biotin kullanırken alınan önceki test: TSH 0,9 “normal” görünmüş"
      ],
      redFlags: [
        "Önce dışla: plansız gebelikte yetersiz tedavi edilmiş hipotiroidi (erken gebelikte fetüs annenin T4'üne bağımlı)",
        "B12 eksikliği gebelikte nöral tüp ve nörolojik risk taşır"
      ],
      atm: {
        a: ["Otoimmün yatkınlık (anne Hashimoto)"],
        t: ["Kelp ile ani iyot yükü"],
        m: [
          "Levotiroksinin kahve ve soya ile alınması",
          "Demir eksikliği (TPO hem enzimidir; levotiroksin emilimi de etkilenir)",
          "B12 ve iyot yönünden plansız vegan beslenme",
          "Biotin nedeniyle yanıltıcı test sonuçları"
        ]
      },
      priorities: [
        { title: "Biotin ve kelpi kes, testleri 1 hafta sonra tekrarla", why: "Biotin sonucu maskeliyor; kelp Hashimoto'da hipotiroidiyi kötüleştirir." },
        { title: "Levotiroksin alımını düzelt ve dozu prekonsepsiyon hedefine göre ayarla", why: "Gebelik öncesi TSH'nin alt-normal yarıda olması hedeflenir; gebelik testinde doz hemen ~%30 artırılır." },
        { title: "B12'yi yerine koy ve düzenli takviyeye bağla", why: "Homosistein yüksek; gebelik öncesi düzeltilmelidir." },
        { title: "Demir eksikliğini tedavi et ve yoğun kanamayı değerlendir", why: "Ferritin <30: yorgunluk ve gebelik anemisi riski; levotiroksinle 4 saat ara." },
        { title: "Folik asit + yaklaşık 150 µg iyot içeren prenatal takviye; iyotlu tuz", why: "Vegan beslenmede iyot için güvenilir kaynak budur; kelp değildir." },
        { title: "Bir yıllık infertilite için çiftin birlikte değerlendirilmesi", why: "12 ay korunmasız ilişkiye rağmen gebelik yoksa infertilite incelemesi başlar." }
      ],
      pearl: "Vegan hastada iyotun güvenli kaynağı iyotlu tuz ve standart takviyedir; kelp dozu öngörülemez.",
      pitfall: "Biotin kullanırken alınan “normal” TSH'ye güvenmek ve levotiroksini kahveyle almayı sorgulamamak."
    },
    {
      id: "m10-p2",
      title: "Doğum sonrası 4. ayda çarpıntı, sonra bitkinlik: postpartum tiroidit",
      who: "23 yaşında kadın, ilk bebeğini emziren lohusa",
      tags: ["kadın", "20'ler", "lohusa", "emzirme", "yanıltıcı yorum"],
      system: "İletişim (tiroid) / Savunma",
      level: 2,
      complaint: "“Doğumdan sonra önce kalbim çarpıp kilo verdim, şimdi de yataktan çıkamıyorum; herkes doğum sonrası depresyon diyor.”",
      history: "Doğumdan yaklaşık 3 ay sonra çarpıntı, sıcak intoleransı, uykusuzluk ve 4 kg kayıp; “emzirmeden” denmiş. Son 3 haftadır halsizlik, üşüme, kabızlık, ağlama nöbetleri ve unutkanlık. Gebelikte anti-TPO pozitif bulunmuş ama takip edilmemiş. Bebek tamamen anne sütüyle besleniyor. Annesi tip 1 diyabetli.",
      findings: [
        "Doğum sonrası 3. ay (dış merkez): TSH <0,01 mIU/L, sT4 yüksek; TRAb istenmemiş",
        "Şimdi: TSH 12,4 mIU/L, sT4 düşük",
        "Anti-TPO 650 IU/mL; boyun ağrısız, guatr minimal",
        "EPDS (Edinburgh) 14; Hb 11,4 g/dL, ferritin 18 ng/mL"
      ],
      redFlags: [
        "Önce dışla: postpartum depresyon ve intihar/bebeğe zarar düşüncesi (EPDS 10. madde açıkça sorulur)",
        "Hipertiroid fazda TRAb ile Graves ayrımı (tedavi farklıdır)"
      ],
      atm: {
        a: ["Anti-TPO pozitifliği, aile öyküsünde otoimmünite"],
        t: ["Doğum sonrası immün rebound"],
        m: [
          "Hipotiroid faz",
          "Uyku yoksunluğu ve demir eksikliği",
          "Belirtilerin “lohusalık” diye normalleştirilmesi"
        ]
      },
      priorities: [
        { title: "Duygu durumu ve güvenlik değerlendirmesi", why: "Hipotiroidi postpartum depresyonu taklit eder ama ikisi birlikte de olabilir; intihar düşüncesi önce sorulur." },
        { title: "Hipotiroid fazı tedavi et (emzirmeyle uyumlu levotiroksin)", why: "Semptomatik veya TSH >10 ve emziren/gebelik planlayan kadında tedavi önerilir." },
        { title: "Geçmiş hipertiroid fazı belgelendir: TRAb ve klinik seyir", why: "Tiroiditte antitiroid ilaç gerekmez; Graves'te gerekir. Emzirirken radyoaktif iyot sintigrafisi yapılmaz." },
        { title: "Demir eksikliğini tedavi et", why: "Ferritin 18: yorgunluğa katkı; levotiroksinle 4 saat ara." },
        { title: "6–12 ay sonra levotiroksini azaltıp yeniden değerlendir, sonra yıllık TSH", why: "Hastaların önemli kısmı düzelir, ancak kalıcı hipotiroidi riski yüksektir; sonraki gebelikte tekrar edebilir." }
      ],
      pearl: "Doğumdan sonraki ilk yılda tirotoksikoz + sonra hipotiroidi: postpartum tiroidit; hipertiroid fazda beta bloker yeter.",
      pitfall: "Her şeyi “lohusalık” veya “depresyon” diye geçip TSH bakmamak; ya da tiroidit fazında metimazol başlamak."
    },
    {
      id: "m10-p3",
      title: "Perimenopozda yoğun kanama ve Hb 8,9: önce endometrium",
      who: "47 yaşında kadın, temizlik işçisi, düşük gelirli hane, üç çocuk annesi",
      tags: ["kadın", "40'lar", "düşük gelir", "anemi", "perimenopoz"],
      system: "Taşıma (kan) / İletişim (hormon)",
      level: 2,
      complaint: "“Adetlerim çok bollaştı, merdiven çıkarken nefesim kesiliyor; bir de buz yemeden duramıyorum.”",
      history: "1 yıldır adetler 18–24 günde bir, 8–10 gün sürüyor; pıhtılı, gece pedi taşırıyor. İş yerinde sık izin alamadığı için başvurmayı ertelemiş. Pagofaji (buz yeme) ve huzursuz bacak. Et tüketimi maddi nedenlerle az; çay tüketimi yüksek. Bir komşusunun önerisiyle “hormon dengeleyici” bitki karışımı (sarı kantaron içeren) kullanıyor. VKİ 33; PKOS öyküsü var.",
      findings: [
        "Hb 8,9 g/dL, MCV 68 fL, ferritin 4 ng/mL, trombosit 480.000/µL",
        "TSH 2,2 mIU/L; gebelik testi negatif",
        "Transvajinal ultrason: endometrium 16 mm, 3 cm intramural miyom",
        "TA 128/80 mmHg, istirahat nabzı 104/dk"
      ],
      redFlags: [
        "Önce dışla: endometrium hiperplazisi/kanseri (45 yaş üstü + obezite + PKOS + kalın endometrium)",
        "Semptomatik ağır anemi (taşikardi, eforla dispne)"
      ],
      atm: {
        a: ["PKOS, obezite (karşılanmamış östrojen)"],
        t: ["Perimenopozda anovulatuvar döngüler"],
        m: [
          "Miyom",
          "Demir eksikliği ve düşük demir alımı, çayla emilim azalması",
          "Erişim engelleri: izin alamama, maliyet"
        ]
      },
      priorities: [
        { title: "Anemi şiddetini değerlendir; gerekirse acil yönlendirme", why: "Taşikardi ve eforla dispne: hemodinamik etki; çok ağır kanamada acil." },
        { title: "Endometrium örneklemesi", why: "Malignite dışlanmadan hormonal tedavi sürdürülmez." },
        { title: "Demir yerine koyma: ağır eksiklikte IV demir", why: "Ferritin 4 ve süren kayıpta oral demir yetersiz kalır; IV demir hızlı ve tek seferlik olabilir." },
        { title: "Kanama kontrolü: LNG-RİA, traneksamik asit veya progestin", why: "LNG-RİA hem kanamayı azaltır hem endometriumu korur." },
        { title: "Bitki karışımını bırak; erişim için sosyal destek planı", why: "Sarı kantaron etkileşim yapar; randevu ve maliyet engelleri planın parçasıdır." }
      ],
      pearl: "Perimenopozal yoğun kanama + obezite/PKOS: önce endometrium, sonra hormon.",
      pitfall: "Yalnızca demir tableti verip kanamanın nedenini ve endometriumu araştırmamak."
    },
    {
      id: "m10-p4",
      title: "Bariatrik cerrahiden 8 yıl sonra vertebra kırığı",
      who: "63 yaşında kadın, ev hanımı, 8 yıl önce Roux-en-Y gastrik bypass",
      tags: ["kadın", "60'lar", "bariatrik cerrahi sonrası", "PPI", "osteoporoz"],
      system: "Yapısal bütünlük / Asimilasyon",
      level: 3,
      complaint: "“Eğilince sırtımda bıçak gibi ağrı başladı; boyum da kısalmış.”",
      history: "Bypass sonrası 45 kg vermiş; ilk iki yıldan sonra takviyelerini bırakmış. 51 yaşında menopoz, MHT kullanmamış. Reflü için 6 yıldır omeprazol, gece kalsiyum karbonat tableti. Son yıllarda kas krampları ve yürürken bacak ağrıları. Süt ürününü “dokunuyor” diye tüketmiyor. Annesinde kalça kırığı var.",
      findings: [
        "Boy 4 cm kısalmış; torakal 12 vertebrada kompresyon kırığı (düşük enerjili)",
        "DEXA: lomber T -3,1, femur boynu T -2,7",
        "Ca 8,5 mg/dL, fosfor 2,4 mg/dL, ALP 180 U/L, 25(OH)D 9 ng/mL, PTH 142 pg/mL",
        "Hb 11,2 g/dL, MCV 96 fL, B12 170 pg/mL, ferritin 15 ng/mL; albümin 3,5 g/dL"
      ],
      redFlags: [
        "Önce dışla: vertebra kırığında malignite/miyelom (serum protein elektroforezi) ve nörolojik bası bulguları",
        "Osteomalazi bileşeni (düşük fosfor, yüksek ALP): antirezorptif öncesi düzeltilmezse hipokalsemi"
      ],
      atm: {
        a: ["Aile öyküsü, erken menopoz, MHT yok"],
        t: ["Bariatrik cerrahi ve takviyelerin bırakılması"],
        m: [
          "Kalsiyum, D vitamini, B12, demir ve protein malabsorpsiyonu",
          "PPI ile kalsiyum karbonat emiliminin azalması",
          "Sekonder hiperparatiroidi"
        ]
      },
      priorities: [
        { title: "Ağrı kontrolü ve nörolojik değerlendirme; malignite/miyelom dışlama", why: "Kırık değerlendirmesinde önce ciddi nedenler." },
        { title: "D vitamini yüklemesi ve kalsiyum sitrata geçiş; PTH ve fosforun normalleşmesi", why: "Osteomalazi düzeltilmeden antirezorptif hipokalsemi yapar ve etkisizdir." },
        { title: "B12 (parenteral), demir ve protein açığını kapat", why: "Bypass sonrası oral B12 emilimi güvenilmez; protein kas ve kemik için gerekli." },
        { title: "Antiosteoporotik tedavi: IV zoledronat veya denosumab, çok yüksek riskte anabolik ajan", why: "Roux-en-Y sonrası oral bifosfonat emilim ve anastomoz ülseri nedeniyle tercih edilmez." },
        { title: "PPI endikasyonunu gözden geçir", why: "Uzun PPI kırık riski, B12 ve magnezyum eksikliğiyle ilişkilidir." },
        { title: "Düşme önleme, denge ve direnç egzersizi; ömür boyu bariatrik takip", why: "Takviyelerin bırakılması bu tablonun ana sürdürücüsüdür." }
      ],
      pearl: "Bariatrik hastada osteoporoz tedavisinden önce D vitamini, PTH ve fosfor: önce osteomalaziyi düzelt.",
      pitfall: "Doğrudan oral alendronat başlamak; D eksikliği ve malabsorpsiyon varken hem etkisiz hem riskli."
    },
    {
      id: "m10-p5",
      title: "Obez erkekte “düşük testosteron”: öğleden sonra alınan kan",
      who: "44 yaşında erkek, bankada masa başı çalışan",
      tags: ["erkek", "40'lar", "masa başı", "yanıltıcı test", "obezite"],
      system: "İletişim (hormon) / Enerji",
      level: 2,
      complaint: "“Enerjim, isteğim yok, karnım büyüyor; spor salonundaki hoca testosteron iğnesi önerdi.”",
      history: "10 yılda 25 kg almış, VKİ 36. Günde 10 saat oturarak çalışıyor, akşamları 2–3 bira. Horlama ve gündüz uyuklama var. Testosteron, öğle yemeğinden sonra 15:30'da ölçülmüş. Eşiyle ikinci çocuğu planlıyorlar. Antrenör, internetten testosteron enantat temin edebileceğini söylemiş.",
      findings: [
        "Total testosteron 240 ng/dL (15:30, tok); SHBG 14 nmol/L (düşük)",
        "Sabah aç tekrar: total testosteron 310 ng/dL; hesaplanmış serbest testosteron alt-normal; LH 3,1 IU/L, prolaktin normal",
        "HbA1c %6,1, TG 240 mg/dL, ALT 62 U/L, Hct %47",
        "STOP-BANG 6; bel çevresi 118 cm"
      ],
      redFlags: [
        "Önce dışla: tedavisiz OUA (testosteron tedavisi kötüleştirebilir) ve çocuk isteği varken eksojen testosteron (spermatogenezi baskılar)",
        "Belirgin düşük testosteron veya hipofiz bulgusunda prolaktin/MR"
      ],
      atm: {
        a: ["Genetik obezite yatkınlığı"],
        t: ["Masa başı iş, kilo artışı"],
        m: ["Viseral yağda aromatizasyon ve düşük SHBG", "OUA ve uyku bölünmesi", "Alkol", "Hareketsizlik"]
      },
      priorities: [
        { title: "Ölçümü doğru tekrarla: sabah, aç, SHBG ile serbest testosteron", why: "Öğleden sonra ve tok ölçüm ile düşük SHBG yanıltıcı düşüklük yapar." },
        { title: "Uyku testi ve OUA tedavisi", why: "OUA testosteronu düşürür; tedavisi hem hormonu hem enerjiyi düzeltir." },
        { title: "Kilo kaybı programı (gerekirse farmakoterapi) ve alkolün azaltılması", why: "Yaklaşık %10 kilo kaybı fonksiyonel hipogonadizmi çoğu zaman düzeltir." },
        { title: "Fertilite planını açıkça konuş", why: "Çocuk isteyen erkeğe eksojen testosteron verilmez; kontrolsüz kullanım azoospermi yapabilir." },
        { title: "Prediyabet ve MASLD yönetimi", why: "Aynı metabolik zemin; ALT ve HbA1c 3 ayda izlenir." },
        { title: "3–6 ay sonra yeniden değerlendirme", why: "Neden düzeltildikten sonra hâlâ düşük ve semptomatikse uzman değerlendirmesi." }
      ],
      pearl: "Obez erkekte düşük total testosteron çoğu zaman düşük SHBG'dir: önce sabah tekrar ve serbest testosteron.",
      pitfall: "Öğleden sonra alınmış tek değere dayanıp, çocuk isteyen ve OUA'lı erkeğe testosteron başlatmak."
    },
    {
      id: "m10-p6",
      title: "Huzurevindeki 83 yaşında erkek: TSH 7,8 ve yeni levotiroksin",
      who: "83 yaşında erkek, huzurevinde yaşıyor",
      tags: ["erkek", "80'ler", "huzurevi", "polifarmasi", "antikoagülan"],
      system: "İletişim (tiroid) / Taşıma (kalp)",
      level: 2,
      complaint: "“Son haftalarda kalbim teklemeye başladı, uykularım kaçtı; yorgunluk zaten vardı.”",
      history: "Kalp yetmezliği, paroksismal AF ve KOAH. İlaçları: bisoprolol, furosemid, apiksaban, ramipril, omeprazol, kalsiyum karbonat + D vitamini, inhaler. Yorgunluk nedeniyle bakılan TSH 7,8 bulununca 6 hafta önce levotiroksin 75 µg başlanmış; tablet sabah diğer ilaçlarla ve kalsiyumla birlikte veriliyor. TSH ölçümü bronşit sonrası iyileşme döneminde yapılmış.",
      findings: [
        "Başlangıç: TSH 7,8 mIU/L, sT4 normal, anti-TPO negatif (bronşitten 2 hafta sonra)",
        "Şimdi: TSH 0,3 mIU/L, sT4 üst sınırda; EKG'de AF atakları",
        "Kilo 4 kg azalmış, ortostatik TA düşüşü",
        "eGFR 44 mL/dk/1,73 m²"
      ],
      redFlags: [
        "Önce dışla: hızlı ventrikül yanıtlı AF, kalp yetmezliği dekompansasyonu",
        "Düşme ve kırık riski (aşırı tiroid hormonu + ortostatik hipotansiyon)"
      ],
      atm: {
        a: ["İleri yaş, yapısal kalp hastalığı"],
        t: ["Akut hastalık sonrası iyileşme fazında ölçülen TSH"],
        m: [
          "Gereksiz/aşırı levotiroksin",
          "Kalsiyum ile birlikte alım nedeniyle değişken emilim",
          "Polifarmasi"
        ]
      },
      priorities: [
        { title: "Kardiyak değerlendirme: AF hızı ve kalp yetmezliği", why: "Tirotoksikoz AF'yi tetikler; hız kontrolü önce gelir." },
        { title: "Levotiroksini kes veya belirgin azalt", why: "Başlangıç TSH'si iyileşme fazında ölçülmüş ve 80 yaş üstü için fizyolojik aralığa yakın; TRUST verisi tedaviyi desteklemiyor." },
        { title: "6–8 hafta sonra TSH ve sT4'ü tekrarla", why: "Gerçek hipotiroidi varsa yeniden ve düşük dozdan başlanır." },
        { title: "İlaç uzlaştırması: zamanlama ve etkileşimler", why: "Levotiroksin kalsiyum ve PPI'dan ayrı verilmeli; huzurevi ilaç saatleri buna göre düzenlenir." },
        { title: "Yorgunluğun diğer nedenleri", why: "Kalp yetmezliği, KOAH, anemi, depresyon, beta bloker ve hiponatremi." }
      ],
      pearl: "80 yaş üstünde TSH 7–8 çoğu zaman yaşın normalidir; hasta iyileşme döneminde ölçülen TSH ise tekrar edilir.",
      pitfall: "Yorgun yaşlıda tek TSH değeriyle levotiroksin başlamak: AF, kemik kaybı ve düşme."
    },
    {
      id: "m10-p7",
      title: "Amiodaron alan hastada kilo kaybı, AF nüksü ve INR 4,8",
      who: "68 yaşında erkek, eşini kaybetmiş, şehirde yalnız yaşıyor",
      tags: ["erkek", "60'lar", "yalnız yaşayan", "amiodaron", "varfarin"],
      system: "İletişim (tiroid) / Taşıma (kalp, pıhtılaşma)",
      level: 3,
      complaint: "“İki aydır 6 kilo verdim, çarpıntım geri geldi; dişimi fırçalarken dişetim kanıyor.”",
      history: "Mekanik mitral kapak nedeniyle varfarin ve 2 yıldır AF için amiodaron 200 mg kullanıyor. Son 2 ayda kilo kaybı, sıcak intoleransı, titreme, ishal; AF atakları yeniden başlamış. Dişeti kanaması ve kolay morarma. Yalnız yaşadığı için öğünleri düzensiz; ilaçlarını haftalık kutuya kendisi diziyor.",
      findings: [
        "TSH <0,01 mIU/L, sT4 3,9 ng/dL (yüksek), sT3 yüksek",
        "INR 4,8 (hedef 2,5–3,5), Hb 12,8 g/dL",
        "Tiroid ultrasonu: nodül yok, vaskülarite düşük; TRAb negatif",
        "EKG: hızlı ventrikül yanıtlı AF (118/dk)"
      ],
      redFlags: [
        "Önce dışla: tirotoksikozun tetiklediği kardiyak dekompansasyon ve kanama (aşırı antikoagülasyon)",
        "Amiodaron kaynaklı tirotoksikoz tip 2 (destrüktif) olasılığı: glukokortikoid gerektirebilir, endokrinoloji ve kardiyoloji ortak yönetimi"
      ],
      atm: {
        a: ["Yapısal kalp hastalığı"],
        t: ["Amiodaronun iyot yükü ve doğrudan tiroid toksisitesi"],
        m: [
          "Hipertiroidide pıhtılaşma faktörlerinin hızlı yıkımı ile varfarin etkisinin artması",
          "Yalnız yaşam: belirtilerin geç fark edilmesi, ilaç yönetimi"
        ]
      },
      priorities: [
        { title: "Aynı gün: kanama değerlendirmesi ve INR düzeltmesi", why: "Hipertiroidi varfarin etkisini artırır; mekanik kapakta dikkatli doz ayarı gerekir." },
        { title: "AF hız kontrolü ve kardiyak durum", why: "Tirotoksikoz kalp yetmezliğine ilerleyebilir; beta bloker temel taştır." },
        { title: "Amiodaron kaynaklı tirotoksikozun tipini ayır (endokrinoloji)", why: "Tip 1 (iyotla artmış sentez) tionamid, tip 2 (destrüktif tiroidit) glukokortikoid ile tedavi edilir." },
        { title: "Amiodaronun sürdürülmesi kararını kardiyolojiyle ver", why: "Kesmek etkiyi hızla ortadan kaldırmaz (uzun yarı ömür) ve aritmi kontrolünü bozabilir." },
        { title: "INR'yi sık izle; ötiroidi geldikçe varfarin ihtiyacı yeniden artar", why: "Tiroid durumu değiştikçe doz yeniden ayarlanır." },
        { title: "Yalnız yaşam için destek: ilaç denetimi, beslenme, acil iletişim", why: "Karmaşık rejimde güvenlik ağı gerekir." }
      ],
      pearl: "Varfarin alan hastada tirotoksikoz INR'yi yükseltir, hipotiroidi düşürür: tiroid değişince INR'ye bak.",
      pitfall: "Kilo kaybı ve çarpıntıyı yaşlılık veya AF'ye bağlayıp amiodaron alan hastada TSH bakmamak."
    },
    {
      id: "m10-p8",
      title: "Tamoksifen alan meme kanseri sonrası hasta: sıcak basmaları ve bırakılan ilaç",
      who: "52 yaşında kadın, meme kanseri sonrası, muhasebe ofisi sahibi",
      tags: ["kadın", "50'ler", "kanser sonrası", "tamoksifen", "uyum sorunu"],
      system: "İletişim (hormon) / Savunma",
      level: 3,
      complaint: "“Günde 15 kez sıcak basıyor, geceleri uyuyamıyorum; tamoksifeni iki aydır bıraktım.”",
      history: "2 yıl önce hormon reseptörü pozitif meme kanseri; cerrahi ve radyoterapi sonrası tamoksifen başlanmış. Sıcak basmaları için başka bir hekim paroksetin 20 mg vermiş; ek olarak internetten soya izoflavonu ve karayılan otu (black cohosh) almış. Fayda görmeyince ve “kanser ilacı beni yaşlandırdı” düşüncesiyle tamoksifeni onkoloğuna söylemeden bırakmış. Annesinde de meme kanseri var; genetik test yapılmamış.",
      findings: [
        "Vazomotor belirti günlüğü: günde 12–15 atak, gecede 4 uyanma",
        "ALT 68 U/L (önceki 22)",
        "PHQ-9: 11; ISI: 19",
        "Son mamografi 14 ay önce"
      ],
      redFlags: [
        "Önce dışla: tedavinin bırakılmasıyla artan nüks riski (onkolojiye hızlı dönüş)",
        "Karaciğer enzim yüksekliği (karayılan otu hepatotoksisitesi?)",
        "Aile öyküsü: kalıtsal kanser sendromu için genetik danışmanlık"
      ],
      atm: {
        a: ["Meme kanseri, aile öyküsü"],
        t: ["Tamoksifenin vazomotor yan etkileri"],
        m: [
          "Paroksetin–tamoksifen etkileşimi ve etkisiz semptom kontrolü",
          "Bilgilendirme eksikliği ve korku",
          "Uykusuzluk ve depresif belirtiler"
        ]
      },
      priorities: [
        { title: "Onkolojiyle iletişim ve tamoksifenin yeniden başlanması planı", why: "Endokrin tedavinin bırakılması nüks riskini artırır; kararı onkoloji verir." },
        { title: "Paroksetini değiştir (venlafaksin, gabapentin, oksibutinin veya fezolinetant)", why: "Paroksetin CYP2D6'yı inhibe ederek tamoksifen etkinliğini azaltabilir." },
        { title: "Karayılan otu ve izoflavon konsantrelerini bırak; ALT'yi tekrarla", why: "Hepatotoksisite olasılığı; fitoöstrojen konsantrelerinin güvenliği belirsiz." },
        { title: "Uykusuzluk ve sıcak basması için BDT; depresyon takibi", why: "BDT vazomotor rahatsızlığı ve uykusuzluğu azaltır; uyumu destekler." },
        { title: "Genetik danışmanlık ve tarama takvimini güncelle", why: "Anne öyküsü + kendi kanseri: BRCA testi aile için de karar değiştirir; mamografi gecikmiş." }
      ],
      pearl: "Tamoksifen + sıcak basması: paroksetin ve fluoksetin değil; venlafaksin, gabapentin veya fezolinetant.",
      pitfall: "Semptom kontrolü başarısız olunca hastanın kanser tedavisini sessizce bırakmasını fark etmemek."
    }
  ]
});
