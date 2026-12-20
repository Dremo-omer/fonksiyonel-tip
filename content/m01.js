window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m01",
  no: 1,
  title: "Fonksiyonel Tıbba Giriş",
  subtitle: "Kök nedenler, sistem düşüncesi ve dürüst bir başlangıç",
  scene: "tree",
  objectives: [
    "Fonksiyonel modeli, kronik ve çok sistemli yakınmalarda konvansiyonel tanı sürecine ne zaman ve nasıl ekleneceğini belirleyerek kullanabileceksiniz.",
    "Kronik yakınmayla gelen hastada ilk görüşmenin öncelik sırasını (alarm bulgusu → ilaç → tanınmış hastalık → kaldıraç) uygulayabileceksiniz.",
    "Sistem biyolojisi ve ağ tıbbı kavramlarını somut klinik kümelerle (OSA, hipotiroidi, santral duyarlılaşma, ilaç kaynaklı eksiklikler) ilişkilendirebileceksiniz.",
    "Biyokimyasal bireyselliği farmakogenetik ve beslenme yanıtı örnekleriyle, ticari abartıdan ayırarak açıklayabileceksiniz.",
    "Fonksiyonel tıp bileşenlerinin kanıt düzeyini (güçlü, orta, zayıf/tartışmalı) ayırt edip test istemi için karar kuralı kullanabileceksiniz.",
    "Türkiye'deki yasal çerçeveyi (1219, GETAT, takviye edici gıda mevzuatı, KVKK, reklam yasağı) ve etik çıkar çatışmalarını klinik pratiğe uygulayabileceksiniz."
  ],
  lessons: [
    {
      id: "m01-l1",
      title: "Fonksiyonel Tıp Nedir, Ne Değildir?",
      minutes: 20,
      scene: "tree", sceneState: "whole",
      sceneCaption: "Ne görüyorsunuz: Köklerde yaşam tarzı ve çevre, gövdede temel fizyolojik süreçler, yapraklarda belirti ve tanılar. Aynı yaprağın birden fazla köke bağlı olduğuna bakın.",
      blocks: [
        { type: "p", text: "Fonksiyonel tıp ([[functional medicine]]), kronik hastalığı bir tanı etiketiyle sınırlamadan, o etiketin bu hastada **hangi mekanizmalarla** ve **hangi etkenlerin katkısıyla** oluştuğunu soran, sistem odaklı bir klinik modeldir. Tanının yerine geçmez; tanıdan sonra (veya tanı konamayan durumda) sorulan ikinci sorudur: “Bu tabloyu ne başlattı, ne sürdürüyor ve en büyük kaldıraç nerede?”" },
        { type: "h", text: "Modelin sınırları: Ne zaman uygun, ne zaman değil" },
        { type: "table", head: ["Klinik durum", "Fonksiyonel bakışın yeri"], rows: [
          ["Akut koroner sendrom, sepsis, inme, akut karın", "Yok. Standart acil tıp. Fonksiyonel bakış ancak sekonder korunmada devreye girer."],
          ["Tanısı konmuş kronik hastalık (T2DM, HT, Hashimoto, RA)", "Kılavuz tedavisine **ek** olarak: sürdürücüler, yaşam tarzı, ilaç-besin etkileşimleri."],
          ["Çok sistemli, tanısız kronik yakınma (yorgunluk, yaygın ağrı, şişkinlik, beyin sisi)", "En verimli alan; ancak önce tanınmış hastalıklar dışlanmalı."],
          ["Risk faktörü dönemi (prediyabet, MASLD, sınırda HT)", "Güçlü kanıtlı yaşam tarzı müdahalesinin tam yeri."]
        ] },
        { type: "priority", title: "Kronik, çok sistemli yakınmayla ilk görüşmede sıra", items: [
          { title: "Alarm bulgularını tara", why: "Kilo kaybı, gece terlemesi, kanama, nörolojik defisit, yeni başlayan ağrı >50 yaş: önce bunlar; fonksiyonel yorum tanıyı geciktirmemeli." },
          { title: "İlaç ve takviye listesini çıkar", why: "Yorgunluk, kas ağrısı, uykusuzluk ve sindirim yakınmalarının belirgin bir kısmı iyatrojeniktir; en ucuz ve en hızlı kazanç burada." },
          { title: "Sık tanınmış hastalıkları dışla", why: "Hipotiroidi, anemi/demir eksikliği, diyabet, depresyon, OSA, çölyak: tedavisi bilinen ve atlanması pahalı olanlar." },
          { title: "Kaldıraç noktalarını belirle", why: "Uyku, alkol, hareket, öğün düzeni birden çok sistemi aynı anda düzeltir; kanıtı en güçlü katman." },
          { title: "Hedefli ileri değerlendirme", why: "Ancak sonucu kararı değiştirecekse ve test doğrulanmışsa." }
        ] },
        { type: "h", text: "Sık yanlış algılar" },
        { type: "table", head: ["Yanlış algı", "Gerçek"], rows: [
          ["Modern tıbbın alternatifidir.", "Fizyoloji, farmakoloji ve laboratuvar tıbbını kullanır; kılavuz tedavisini dışlamaz."],
          ["“Doğal” olduğu için zararsızdır.", "Sarı kantaron OKS, varfarin ve takrolimus düzeylerini düşürür; yeşil çay ekstresi ve yüksek doz kurkumin hepatotoksisite bildirimleriyle ilişkilidir."],
          ["Her şeyin kökü bağırsaktır / toksinlerdir.", "Tek nedenli açıklama sistem düşüncesine aykırıdır."],
          ["Bir uzmanlık dalıdır.", "Türkiye'de resmi tıpta uzmanlık dalı değildir; bir yaklaşım ve eğitim çerçevesidir (Ders 6)."]
        ] },
        { type: "callout", tone: "info", title: "Terminoloji", text: "Yaşam tarzı tıbbı ([[lifestyle medicine]]), bütünleştirici tıp ([[integrative medicine]]) ve fonksiyonel tıp örtüşür ama aynı değildir; fark ve kanıt düzeyleri Ders 5'te." }
      ],
      pearls: [
        "Fonksiyonel model tanının yerine değil, tanıdan sonra gelir: önce “ne?” sonra “neden bu hastada?”",
        "Kronik yorgunlukta ilk bakılacak liste laboratuvar değil, ilaç listesidir.",
        "Akut tabloda fonksiyonel bakışın yeri yoktur; yeri sekonder korunmadır.",
        "Sarı kantaron: OKS başarısızlığı, varfarin etkisizliği, SSRI ile serotonin sendromu; “doğal” etkileşimsiz demek değildir.",
        "Tanısız çok sistemli yakınma, modelin en verimli ama en riskli alanıdır: atlanan tanı burada saklanır."
      ],
      quiz: [
        { type: "order", q: "Üç yıldır yorgunluk, yaygın ağrı ve şişkinlikle gelen 48 yaşındaki hastada değerlendirme sırasını kurun.", items: ["Alarm bulgularını sorgula (kilo kaybı, kanama, gece terlemesi)", "İlaç ve takviye listesini gözden geçir", "Hipotiroidi, anemi, diyabet, depresyon, OSA gibi tanınmış hastalıkları dışla", "Uyku, alkol, hareket ve öğün düzenini değerlendir", "Gerekirse hedefli ileri test planla"], explain: "Güvenlik önce gelir; ardından en ucuz ve en sık neden (ilaç), sonra tedavisi bilinen hastalıklar. Yaşam tarzı kaldıraçları ve ileri testler bunları izler." },
        { q: "52 yaşında, iki yıldır atorvastatin kullanan bir erkek “kaslarım ağrıyor, enerjim yok” diyor ve “fonksiyonel” bir protokol istiyor. En uygun ilk adım hangisi?", options: ["CoQ10 başlamak", "Kapsamlı mikrobesin paneli istemek", "Statin ilişkili kas semptomunu (CK, TSH, D vitamini, ilaç etkileşimi) değerlendirmek ve tedavi eden hekimle doz/ajan seçeneklerini konuşmak", "Statini kesmesini söylemek"], answer: 2, explain: "Statin miyaljisinde hipotiroidi ve D vitamini eksikliği riski artırır; CYP3A4 inhibitörleri (klaritromisin, greyfurt) düzeyi yükseltir. CoQ10'un kas semptomlarındaki etkisi meta-analizlerde tutarsızdır. Statin kendi başına kesilmez; ajan değişimi veya doz azaltma hekim kararıdır." },
        { q: "Hangi durumda fonksiyonel değerlendirmenin katkısı en sınırlıdır?", options: ["Prediyabet", "Tanısız yaygın ağrı ve yorgunluk", "Akut miyokard enfarktüsü", "Kontrollü hipertansiyonda yaşam tarzı optimizasyonu"], answer: 2, explain: "Akut olayda standart acil tedavi esastır; fonksiyonel bakış ancak sonrasında, sekonder korunmada yer alır." },
        { q: "Kombine OKS kullanan, yeni depresif belirtileri olan bir kadın kendi başına sarı kantaron başlamış. Asıl kritik risk hangisi?", options: ["Kilo artışı", "CYP3A4 indüksiyonuyla kontraseptif etkinliğin azalması ve istenmeyen gebelik", "Hipoglisemi", "Hiperkalemi"], answer: 1, explain: "Hiperforin CYP3A4 ve P-gp'yi indükler; OKS, varfarin, siklosporin, bazı antiretroviraller ve digoksin düzeyleri düşer. SSRI ile birlikteyse serotonin sendromu riski de vardır." }
      ]
    },
    {
      id: "m01-l2",
      title: "Tarihçe: Jeffrey Bland'den IFM'ye ve Bugüne",
      minutes: 15,
      scene: "dna", sceneState: "default",
      sceneCaption: "Ne görüyorsunuz: DNA sarmalı. Alanın çıkış fikri gen-çevre etkileşimidir; epigenetik bu etkileşimin moleküler köprüsüdür.",
      blocks: [
        { type: "h", text: "Kısa kronoloji" },
        { type: "table", head: ["Dönem", "Gelişme", "Klinik önemi"], rows: [
          ["1956", "[[Roger J. Williams]], “[[Biochemical Individuality]]”", "Besin gereksinimi ve metabolizmada bireyler arası büyük fark fikri"],
          ["1960–80'ler", "[[Linus Pauling]] ve ortomoleküler tıp", "Yüksek doz C vitamini iddiaları RKÇ'lerde doğrulanmadı: büyük isim kanıt değildir"],
          ["1991", "[[Jeffrey]] ve [[Susan Bland]] IFM'yi kurdu", "Matris, ATM, GOTOIT gibi klinik araçlar"],
          ["2000'ler", "Genomik, epigenetik, mikrobiyom", "Gen-çevre etkileşimine mekanistik zemin"],
          ["2014", "[[Cleveland Clinic Center for Functional Medicine]]", "İlk büyük akademik merkez uygulaması"],
          ["2019", "[[JAMA Network Open]] kohortu (Beidelschies ve ark.)", "Alanın en çok atıf alan sonuç verisi"]
        ] },
        { type: "callout", tone: "evidence", title: "Orta düzey kanıt: [[Cleveland Clinic]] kohortu (2019)", text: "Retrospektif kohortta fonksiyonel tıp merkezine başvuranlarda 6. ayda PROMIS küresel fiziksel sağlık puanındaki iyileşme birinci basamağa göre daha büyüktü; 12. ayda eşleştirilmiş gruplar arası fark anlamlı değildi. Randomizasyon yok, hastalar kendini seçmiş, ücretli hizmet ve takipten çıkma yanlılığı var. Hipotez üretir, üstünlük kanıtlamaz." },
        { type: "h", text: "Gen-çevre etkileşimi: Neden önemli?" },
        { type: "p", text: "“Genler silahı doldurur, çevre tetiği çeker” sloganı basitleştirmedir ama klinikte işe yarar: Kronik hastalıkların büyük çoğunluğu poligeniktir ve tek bir genin etkisi küçüktür; buna karşın çevresel etkenlerin (sigara, kilo, hareketsizlik, uyku, beslenme) etkisi büyük ve değiştirilebilirdir. **Epigenetik** mekanizmalar (DNA metilasyonu, histon modifikasyonu, mikroRNA) bu etkileşimin moleküler köprüsüdür. Hollanda Açlık Kışı (1944–45) kohortunda prenatal açlığa maruz kalanlarda onlarca yıl sonra IGF2 metilasyon farkı ve daha yüksek kardiyometabolik risk bildirilmiştir." },
        { type: "callout", tone: "evidence", title: "Güçlü kanıt: Yaşam tarzıyla diyabet önleme", text: "[[Diabetes Prevention Program]]'da (2002) yoğun yaşam tarzı (yaklaşık %7 kilo kaybı + haftada 150 dk hareket) prediyabetten diyabete ilerlemeyi yaklaşık %58, metformin yaklaşık %31 azalttı. Finlandiya Diyabet Önleme Çalışması da benzer (%58) sonuç verdi. Etki 60 yaş üstünde daha da belirgindi." },
        { type: "priority", title: "Aile öyküsü güçlü hastada risk iletişimi sırası", items: [
          { title: "Mutlak riski somutlaştır", why: "“Babanızdaki erken MI riskinizi yaklaşık iki kat artırır” göreli risk; hastaya kendi 10 yıllık riskini (SCORE2) söylemek daha anlamlı." },
          { title: "Değiştirilebilir kısmı ayır", why: "Sigara, LDL, kan basıncı, kilo, glisemi: riskin büyük bölümü buradadır." },
          { title: "Tek bir kaldıraçla başla", why: "En yüksek getirili ve hastanın hazır olduğu davranış; Modül 12'deki aşama modeline göre." },
          { title: "Ticari genetik testi yerine aile öyküsünü kullan", why: "Poligenik risk skorları klinik karar için henüz tutarlı ek değer göstermedi; aile öyküsü ücretsiz ve doğrulanmıştır." }
        ] }
      ],
      pearls: [
        "DPP: yaşam tarzı %58, metformin %31 azalma; 60 yaş üstünde yaşam tarzının avantajı daha büyük.",
        "[[Pauling]] dersi: iki Nobel bile RKÇ'nin yerini tutmaz; yüksek doz C vitamini kanser ve soğuk algınlığında beklenen etkiyi göstermedi.",
        "[[Cleveland]] 2019: 6. ayda fark var, 12. ayda eşleştirilmiş fark anlamsız; kohort, RKÇ değil.",
        "Ticari “genetik diyet” paneli yerine birinci derece aile öyküsü: ucuz, doğrulanmış ve kararı değiştirir.",
        "Göreli risk korkutur, mutlak risk motive eder: hastaya kendi 10 yıllık riskini söyleyin."
      ],
      quiz: [
        { q: "Babası 52 yaşında MI geçirmiş 40 yaşındaki bir hasta 1.200 TL'lik “genetik kalp risk paneli” yaptırmak istiyor. En kanıta dayalı yanıt hangisi?", options: ["Panel mutlaka yaptırılmalı", "Aile öyküsü, lipit profili (gerekirse Lp(a) bir kez), kan basıncı ve sigara ile risk hesaplanmalı; panel kararı genellikle değiştirmez", "Hiçbir değerlendirme gerekmez", "Yalnızca MTHFR testi yeterli"], answer: 1, explain: "Erken aile öyküsü bağımsız risk faktörüdür. Lp(a) yaşamda bir kez ölçülmesi önerilen, genetik belirlenen bir risk göstergesidir. Ticari poligenik paneller klasik risk skorlarına anlamlı klinik ek değer göstermemiştir; MTHFR polimorfizmi kardiyovasküler risk yönetiminde önerilmez." },
        { q: "Cleveland Clinic 2019 kohort çalışmasının en önemli sınırlılığı hangisidir?", options: ["Örneklemin çok küçük olması", "Randomize olmaması ve hastaların kendini seçmesi (seçilim yanlılığı)", "Sadece çocukları içermesi", "Yaşam kalitesini ölçmemesi"], answer: 1, explain: "Ücret ödeyip fonksiyonel merkeze gelen hastalar motivasyon ve sosyoekonomik açıdan farklıdır; bu fark sonucu açıklayabilir." },
        { q: "DPP'de prediyabetten diyabete ilerlemeyi en çok azaltan müdahale hangisiydi?", options: ["Metformin", "Yoğun yaşam tarzı programı", "Plasebo", "Krom takviyesi"], answer: 1, explain: "Yaşam tarzı yaklaşık %58, metformin yaklaşık %31 azalma sağladı; etki uzun izlemde (DPPOS) azalarak da olsa sürdü." },
        { q: "Epigenetik değişikliğe en iyi klinik örnek hangisidir?", options: ["Orak hücre mutasyonu", "Prenatal açlığa maruz kalanlarda onlarca yıl sonra görülen metilasyon farkı ve metabolik risk", "Kan grubunun kalıtımı", "Trizomi 21"], answer: 1, explain: "Hollanda Açlık Kışı kohortu, gen dizisini değiştirmeden çevresel maruziyetin gen ifadesini kalıcı etkileyebileceğinin klasik insan örneğidir." }
      ]
    },
    {
      id: "m01-l3",
      title: "Sistem Biyolojisi ve Organ Temelli Tıp",
      minutes: 20,
      scene: "body", sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Organlar ayrı bölümlerde değil, aynı dolaşım, sinir ve bağışıklık ağında. Bir organa tıklayın ve başka hangi sistemlerle ortak sinyal paylaştığını düşünün.",
      blocks: [
        { type: "p", text: "Organ temelli uzmanlaşma derinlik sağlar ama aynı hastayı beş parçaya bölebilir. **Ağ tıbbı** ([[network medicine]]) çalışmaları, farklı adlar taşıyan hastalıkların ortak gen, protein ve yolak modülleri paylaştığını ve bu ortaklığın komorbidite örüntülerini öngördüğünü göstermiştir. Klinik karşılığı: Bir hastada birden fazla yakınma varsa, önce **ortak bir düğüm** olup olmadığını sormak." },
        { type: "h", text: "“Bir neden, birçok sonuç”: Klinikte sık kümeler" },
        { type: "table", head: ["Ortak düğüm", "Aynı hastada görülebilen tablo", "İlk test / adım"], rows: [
          ["Obstrüktif uyku apnesi", "Dirençli HT, AF, insülin direnci, depresyon, noktüri, sabah baş ağrısı, erektil disfonksiyon", "STOP-BANG; ≥3 ise uyku çalışması"],
          ["Hipotiroidi", "Yorgunluk, kabızlık, LDL artışı, depresyon, menoraji, CK artışı, hiponatremi", "TSH (± sT4)"],
          ["Santral duyarlılaşma", "IBS, fibromiyalji, migren, interstisyel sistit, TME ağrısı, anksiyete", "Dışlama + uyku/hareket/BDT; ağrı nöroscience eğitimi"],
          ["İnsülin direnci", "PKOS, MASLD, akantozis, hipertrigliseridemi, gut, OSA", "Bel çevresi, TG/HDL, açlık glukoz, HbA1c"],
          ["İlaç kaynaklı eksiklik", "PPI → B12, Mg, demir; metformin → B12; diüretik → K, Mg, Na", "İlaç listesi + hedefli düzey"]
        ] },
        { type: "callout", tone: "warn", title: "Ters yön: “Birçok neden, bir sonuç”", text: "Yorgunluk için ayırıcı tanı listesi uzundur: anemi, hipotiroidi, diyabet, depresyon, OSA, KBH, karaciğer hastalığı, malignite, enfeksiyon (HIV, hepatit, TB), adrenal yetmezlik, hiperkalsemi, ilaç. Ortak düğüm aramak, bu listeyi atlamak demek değildir." },
        { type: "h", text: "Sistem düşüncesinin dört kavramı" },
        { type: "steps", items: [
          { title: "Bağlantılılık", text: "Tiroid hormonu, kortizol, insülin ve sitokinler hemen her dokuya ulaşır; bir sinyal bozukluğu çok organlı belirti verir." },
          { title: "Geri bildirim döngüleri", text: "HPA ve HPT eksenlerinde negatif geri bildirim; kronik stres, ağır hastalık veya eksojen steroid bu döngüyü bozar (örn. kortikosteroid kesilince sekonder adrenal yetmezlik)." },
          { title: "Kısır döngüler", text: "Ağrı → uykusuzluk → ağrı eşiğinde düşme → hareketsizlik → kilo → OSA → daha kötü uyku. Döngü herhangi bir halkadan kırılabilir." },
          { title: "Kaldıraç noktaları", text: "Uyku, alkolün kesilmesi, hareket ve OSA tedavisi aynı anda 3–5 sistemi düzeltir; planda önce bunlar gelir." }
        ] },
        { type: "priority", title: "Çok sistemli tabloda müdahale sırası", items: [
          { title: "Güvenliği tehdit eden düğüm", why: "Tedavi edilmemiş OSA, ağır anemi, kontrolsüz diyabet: hem risk taşır hem diğer tüm müdahaleleri boşa çıkarır." },
          { title: "İyatrojenik düğüm", why: "Gereksiz PPI, antikolinerjikler, benzodiazepinler; [[deprescribing]] hızlı ve ucuz kazançtır." },
          { title: "Kısır döngünün en kolay kırılan halkası", why: "Genellikle uyku zamanlaması veya akşam alkolü; hasta için en uygulanabilir olanı." },
          { title: "Yapısal yaşam tarzı değişikliği", why: "Beslenme düzeni ve hareket; etkisi haftalar içinde birikir." },
          { title: "Hedefli takviye veya ileri test", why: "Kanıtlanmış eksiklik veya kararı değiştirecek soru varsa." }
        ] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi", text: "Güçlü: Sistemler arası bağlantılar (HPA, bağırsak-beyin ekseni, inflamasyonun çok organlı etkisi) temel fizyolojidir. Zayıf: Bunlara dayanarak bireysel hastada kurulan her “kök neden” hikâyesi; bağlantı bir hipotezdir ve test edilmelidir." },
        { type: "reflect", text: "Son bir ayda gördüğünüz, üç veya daha fazla ayrı uzmana gitmiş bir hastayı düşünün. Yakınmalarını yukarıdaki tablodaki ortak düğümlerden hangisiyle birleştirebilirsiniz? Bu hipotezi doğrulayacak veya çürütecek tek bir test ya da soru nedir?" }
      ],
      pearls: [
        "Dirençli hipertansiyon + noktüri + sabah baş ağrısı: önce OSA'yı düşünün; STOP-BANG ≥3 uyku çalışmasına yönlendirir.",
        "Açıklanamayan CK yüksekliği ve hiperlipidemi birlikteyse TSH bakın; hipotiroidi statin miyopatisi riskini de artırır.",
        "IBS + fibromiyalji + migren aynı hastada: santral duyarlılaşma; her biri için ayrı tetkik zinciri değil, ortak strateji.",
        "Uzun süre PPI kullanan yaşlıda yorgunluk ve kramp: önce magnezyum ve B12.",
        "Ortak düğüm aramak ayırıcı tanı listesini kısaltmaz; sadece sıralar."
      ],
      quiz: [
        { q: "56 yaşında erkek: üç ilaca rağmen kontrolsüz HT, yeni AF, HbA1c %6,2, gece iki kez idrara kalkma, eşi horladığını söylüyor. En yüksek getirili sonraki adım hangisi?", options: ["Dördüncü antihipertansif eklemek", "Uyku çalışması için yönlendirmek", "Kapsamlı mikrobiyom analizi", "Magnezyum takviyesi"], answer: 1, explain: "Dirençli HT, AF, insülin direnci ve noktüri OSA'nın klasik kümesidir. OSA tedavisi bu sonuçların birkaçını birlikte etkiler; tanı uyku çalışmasıyla konur." },
        { type: "order", q: "Kronik ağrı, uykusuzluk, kilo artışı ve depresif belirtileri olan, 8 ilaç kullanan 64 yaşındaki hastada müdahale sırasını kurun.", items: ["OSA, ağır anemi gibi güvenliği tehdit eden düğümleri değerlendir", "Antikolinerjik ve sedatif yük açısından ilaçları gözden geçir", "Uyku zamanlaması veya akşam alkolü gibi en kolay halkayı kır", "Beslenme düzeni ve kademeli hareket planı", "Kanıtlanmış eksiklik varsa hedefli takviye"], explain: "Güvenlik ve iyatrojenik yük önce gelir; ardından en uygulanabilir döngü kırıcı, sonra birikimli yaşam tarzı ve en sonda hedefli takviye." },
        { q: "Hangi bulgu kombinasyonu en çok hipotiroidiyi düşündürür?", options: ["Kilo kaybı, ishal, taşikardi", "Kabızlık, LDL artışı, CK yüksekliği, menoraji", "Hiperkalsemi, poliüri", "Ateş, gece terlemesi"], answer: 1, explain: "Hipotiroidi; LDL reseptör ekspresyonunu azaltır, CK'yı yükseltir, motiliteyi yavaşlatır ve menorajiye yol açabilir." },
        { q: "Sistem yaklaşımının en sık hatası hangisidir?", options: ["Hastayı uzun dinlemek", "Bağlantıyı test etmeden kanıtlanmış saymak", "İlaç listesini incelemek", "Uyku sorgulamak"], answer: 1, explain: "Bağlantı bir hipotezdir. Her şeyi her şeye bağlamak tanıyı geciktirir ve gereksiz müdahale üretir." }
      ]
    },
    {
      id: "m01-l4",
      title: "Temel İlkeler: Kök Neden, Hasta Merkezlilik, Biyokimyasal Bireysellik ve Sağlık Ağacı",
      minutes: 20,
      scene: "tree", sceneState: "roots",
      sceneCaption: "Ne görüyorsunuz: Kökler (beslenme, uyku, hareket, stres, ilişkiler, maruziyet, genler). Aynı kökün birden çok yaprağı beslediğine dikkat edin.",
      blocks: [
        { type: "table", head: ["Ağaç", "Karşılığı", "Klinik soru"], rows: [
          ["Kök ve toprak", "Yaşam tarzı, çevre, genetik, yaşam öyküsü", "Hangi kök en zayıf ve en değiştirilebilir?"],
          ["Gövde", "Matris düğümleri (Modül 2)", "Hangi fizyolojik süreç bozulmuş?"],
          ["Yapraklar", "Belirti ve tanılar", "Hangi yaprak acil tedavi gerektiriyor?"]
        ] },
        { type: "scene", scene: "tree", state: "leaves", caption: "Bahçıvan sararan yaprağı boyamaz, ama yapraktaki enfeksiyonu da tedavi eder: Belirti tedavisi ile kök çalışması birbirinin alternatifi değildir." },
        { type: "h", text: "Kök neden: Dürüst kullanım" },
        { type: "p", text: "Kronik hastalıkların çoğunda tek bir kök neden yoktur; birbirini besleyen katkıda bulunan etkenler vardır. Bu nedenle klinik dil “kök neden budur” değil, “bu hastada **sürdürücü olarak öncelikli** gördüğüm üç etken” olmalıdır. Hipotez, müdahaleye verilen yanıtla test edilir: Değiştirdiğiniz etken düzelmeye yol açmıyorsa hipotez zayıflar." },
        { type: "priority", title: "Kök neden hipotezini test etme sırası", items: [
          { title: "Zamansal ilişki", why: "Yakınma, şüphelenilen etkenden sonra mı başladı? (Yaşam çizgisi, Modül 2)" },
          { title: "Biyolojik akla yatkınlık", why: "Bilinen bir mekanizma var mı? Yoksa hikâye mi kuruyoruz?" },
          { title: "Alternatif açıklamaların dışlanması", why: "Aynı tabloyu açıklayan tanınmış hastalık var mı?" },
          { title: "Müdahale ile sınama", why: "Tek değişken değiştir, 4–8 hafta izle; aynı anda beş şey değiştirirsen hangisinin işe yaradığını bilemezsin." }
        ] },
        { type: "h", text: "Hasta merkezlilik" },
        { type: "p", text: "Ortak karar verme ([[shared decision making]]), seçeneklerin mutlak fayda-zararını hastanın değerleriyle birleştirir. Uyum ([[adherence]]), hastanın kendi hedefine bağlanan ve günlük hayatına sığan planlarda belirgin daha yüksektir. Hedef sorusu biyomedikal değil işlevsel olmalıdır: “HbA1c'yi düşürmek” değil, “torunla yürüyebilmek”. Davranış değişikliği teknikleri Modül 12'de." },
        { type: "h", text: "Biyokimyasal bireysellik: Gerçek örnekler" },
        { type: "table", head: ["Alan", "Örnek", "Klinik sonuç"], rows: [
          ["Farmakogenetik", "CYP2C19 zayıf metabolizör", "Klopidogrel aktive olamaz; stent trombozu riski"],
          ["Farmakogenetik", "CYP2D6 ultra hızlı metabolizör", "Kodein/tramadolden aşırı morfin; emziren annede bebek ölümü bildirildi"],
          ["Farmakogenetik", "CYP2D6 inhibisyonu (paroksetin, fluoksetin)", "Tamoksifen aktif metaboliti endoksifen azalır"],
          ["Beslenme genetiği", "Laktaz persistansı yokluğu", "Yetişkin laktoz intoleransı; Türkiye'de yaygın"],
          ["Beslenme yanıtı", "Postprandiyal glukoz yanıtı (Zeevi, [[Cell]] 2015)", "Aynı yiyeceğe kişiler arası çok farklı yanıt; mikrobiyom katkısı"]
        ] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyleri", text: "Güçlü: Farmakogenetik farklılıklar (CPIC kılavuzları), laktoz intoleransı. Orta: Mikrobiyomun glisemik yanıtı etkilemesi; kişiselleştirilmiş diyetin kısa dönem glisemiyi iyileştirmesi. Zayıf: Ticari “genetik diyet” ve “MTHFR'ye göre beslenme” testlerinin klinik sonuçları iyileştirdiği." },
        { type: "list", items: [
          "**Yaşam evresi:** Gebelikte levotiroksin gereksinimi %25–50 artar; yaşlıda böbrek fonksiyonuna göre doz ayarı gerekir.",
          "**Dayanıklılık ([[resilience]]):** Aynı stresöre farklı fizyolojik yanıt; uyku, sosyal destek ve fiziksel kapasite belirler.",
          "**Önleme:** Risk faktörü döneminde müdahale, hastalık döneminden daha yüksek getirilidir."
        ] }
      ],
      pearls: [
        "Kök neden bir sonuç değil, hipotezdir; müdahaleye yanıt vermiyorsa hipotezi değiştirin, dozu değil.",
        "Aynı anda tek değişken: beş şeyi birden değiştiren plan hangi etkenin işe yaradığını asla söylemez.",
        "Tamoksifen kullanan kadında sıcak basmaya paroksetin/fluoksetin değil; venlafaksin veya essitalopram düşünülür.",
        "Emziren annede kodein yok: CYP2D6 ultra hızlı metabolizörde bebekte opioid toksisitesi.",
        "Hedefi işlevsel sorun: “HbA1c” değil “torunla yürümek”; uyum hedefe bağlıdır."
      ],
      quiz: [
        { q: "Meme kanseri sonrası tamoksifen kullanan 46 yaşında kadın sıcak basması ve depresif belirtiler için paroksetin başlamış. Asıl sorun hangisi?", options: ["Kilo artışı", "Paroksetinin CYP2D6'yı güçlü inhibe ederek tamoksifenin aktif metaboliti endoksifeni azaltması", "Hiponatremi", "QT uzaması"], answer: 1, explain: "Güçlü CYP2D6 inhibitörleri (paroksetin, fluoksetin, bupropion) tamoksifen etkinliğini azaltabilir. Venlafaksin, essitalopram veya gabapentin gibi alternatifler tedavi eden hekimle konuşulur." },
        { type: "order", q: "“Şişkinliğim süt ürünlerinden” diyen hastada bu hipotezi test etme sırasını kurun.", items: ["Yakınmanın süt tüketimiyle zamansal ilişkisini sorgula", "Laktoz intoleransının mekanizmasını ve hastanın tüketim miktarını değerlendir", "Çölyak, IBS, ilaç gibi alternatif açıklamaları dışla", "2–4 hafta tek değişkenli eliminasyon ve yeniden yükleme ile sına"], explain: "Zaman → mekanizma → alternatifler → tek değişkenli sınama. Yeniden yükleme yapılmayan eliminasyon gereksiz kısıtlamaya yol açar." },
        { q: "Hangi biyokimyasal bireysellik iddiası en zayıf kanıta sahiptir?", options: ["CYP2C19 polimorfizminin klopidogrel yanıtını etkilemesi", "Laktaz persistansının kalıtımsal olması", "Ticari MTHFR testine göre herkese metilfolat önerilmesi", "Gebelikte levotiroksin gereksiniminin artması"], answer: 2, explain: "MTHFR C677T polimorfizmi toplumda çok yaygındır; rutin test ve buna göre takviye klinik kılavuzlarca önerilmez." },
        { q: "Hasta merkezli bir hedef tanımı hangisidir?", options: ["LDL'yi 100 mg/dL altına indirmek", "Sabahları bahçede bir saat çalışabilmek", "Takviye sayısını artırmak", "Her ay test yaptırmak"], answer: 1, explain: "İşlevsel ve hastanın değerine bağlı hedefler motivasyonu ve uyumu artırır; biyomedikal hedefler bunun altında izlenir." }
      ]
    },
    {
      id: "m01-l5",
      title: "Konvansiyonel Tıp, Yaşam Tarzı Tıbbı ve Kanıt Tartışması",
      minutes: 25,
      scene: "tree", sceneState: "trunk",
      sceneCaption: "Ne görüyorsunuz: Ağacın gövdesi. Farklı yaklaşımlar aynı gövdeye farklı açılardan bakar; bu ders hangi bileşenin ne kadar kanıta dayandığını ayırır.",
      blocks: [
        { type: "table", head: ["Yaklaşım", "Özü", "Kanıt durumu"], rows: [
          ["Konvansiyonel tıp", "Tanı, ilaç, cerrahi, kılavuz", "Alana göre değişen kalitede RKÇ ve sistematik derleme"],
          ["Yaşam tarzı tıbbı", "Beslenme, hareket, uyku, stres, madde, sosyal bağ", "Bileşenlerin çoğu için güçlü"],
          ["Bütünleştirici tıp", "Konvansiyonel + kanıtlı tamamlayıcı yöntemler", "Yönteme göre çok değişken"],
          ["Fonksiyonel tıp", "Sistem/kök neden modeli + yaşam tarzı + ileri test + takviye", "Yaşam tarzı kısmı güçlü; modelin bütünü ve özel testler sınırlı"]
        ] },
        { type: "p", text: "Kritik gözlem: Fonksiyonel tıbbın **kanıtı en güçlü kısmı, yaşam tarzı tıbbıyla ortak kısmıdır.** Alana özgü olan ileri test panelleri ve çoklu takviye protokolleri ise en zayıf kanıta sahip katmandır. Kanıt hiyerarşisi ve yanlılık türleri Modül 13'te ayrıntılı işlenir." },
        { type: "h", text: "Sayılarla güçlü kanıt" },
        { type: "table", head: ["Çalışma", "Müdahale", "Sonuç"], rows: [
          ["PREDIMED (2018 yeniden analiz)", "Akdeniz diyeti + zeytinyağı veya kuruyemiş", "Majör KV olaylarda yaklaşık %30 göreli azalma"],
          ["DiRECT (2017)", "Düşük kalorili formül diyet, T2DM ilk 6 yıl", "1. yılda remisyon yaklaşık %46; ≥15 kg kayıpta yaklaşık %86"],
          ["[[Look AHEAD]] (2013)", "Yoğun yaşam tarzı, T2DM", "Kilo ve HbA1c iyileşti ama KV olay azalmadı: her ara sonuç sert sonuca çevrilmez"],
          ["Sigarayı bırakma", "40 yaş öncesi bırakma", "Sigaraya bağlı ölüm fazlalığının büyük kısmı ortadan kalkar"]
        ] },
        { type: "bars", title: "Bileşenlere göre yaklaşık kanıt gücü (eğitsel, kaba sıralama)", items: [
          { label: "Sigarayı bırakma", value: 95, note: "Çok güçlü ve tutarlı" },
          { label: "Düzenli fiziksel aktivite", value: 90, note: "Büyük kohortlar ve meta-analizler" },
          { label: "Akdeniz tipi beslenme", value: 80, note: "PREDIMED dahil RKÇ'ler" },
          { label: "Yeterli uyku / BDT-U", value: 70, note: "BDT-U için RKÇ; süre için gözlemsel" },
          { label: "Kişiselleştirilmiş takviye protokolleri", value: 35, note: "Ürüne ve endikasyona göre değişken" },
          { label: "IgG gıda hassasiyeti testleri", value: 10, note: "Alerji kuruluşlarınca tanı için önerilmez" }
        ] },
        { type: "h", text: "Tartışmalı kavramlar: Hastaya ne söylenir?" },
        { type: "table", head: ["Kavram", "Durum", "Yerine"], rows: [
          ["Adrenal yorgunluk", "Sistematik derlemede (2016) tanı kriteri ve kanıt yok; [[Endocrine Society]] tanımaz", "HPA ekseni düzensizliği; gerçek adrenal yetmezlik şüphesinde sabah kortizol ± ACTH uyarı testi"],
          ["IgG gıda testi", "IgG tolerans/maruziyet göstergesi; EAACI ve AAAAI tanı için önermez", "Öykü + yapılandırılmış eliminasyon ve yeniden yükleme"],
          ["Saç mineral analizi", "Aynı örnek farklı laboratuvarlarda tutarsız sonuç verdi (JAMA 2001)", "Kan/idrar düzeyleri; ağır metal şüphesinde kan kurşunu"],
          ["Ticari detoks kürleri", "Toksin atılımını artırdığına dair kontrollü kanıt yok", "Maruziyetin azaltılması; karaciğer işlevini destekleyen temel önlemler (Modül 7)"],
          ["“Fonksiyonel/optimal” aralıklar", "Konsensüs yok; aşırı tanı ve gereksiz tedavi", "Popülasyon referans aralığı + klinik bağlam + trend"]
        ] },
        { type: "priority", title: "Test istemeden önce karar kuralı", items: [
          { title: "Sonuç kararımı değiştirecek mi?", why: "Değiştirmeyecekse istemeyin; normal sonuç da anormal sonuç da aynı plana çıkıyorsa test gereksizdir." },
          { title: "Test analitik ve klinik olarak doğrulanmış mı?", why: "Referans aralığı, tekrarlanabilirlik ve klinik sonuçla ilişki gösterilmiş mi?" },
          { title: "Ön test olasılığı yeterli mi?", why: "Düşük olasılıkta pozitif sonuçların çoğu yanlış pozitiftir; kaygı ve kaskad tetkik doğurur." },
          { title: "Maliyet ve hasta yükü kabul edilebilir mi?", why: "Cebinden ödeyen hasta için 5.000 TL'lik panel, haftalık sebze bütçesiyle yarışır." }
        ] },
        { type: "h", text: "Haklı eleştiriler" },
        { type: "list", items: [
          "Modelin bütününü test eden RKÇ yok denecek kadar az.",
          "Hem test hem takviye satan uygulayıcıda çıkar çatışması.",
          "Ciddi hastalığın “işlevsel dengesizlik” sanılmasıyla tanı gecikmesi (profil vakalarına bakın).",
          "Maliyet: uzun seans + panel + takviye; eşitsizliği artırır."
        ] }
      ],
      pearls: [
        "[[Look AHEAD]] dersi: kilo ve HbA1c düzeldi, KV olay azalmadı; ara sonuç sert sonuç değildir.",
        "DiRECT: 15 kg ve üzeri kayıpta T2DM remisyonu yaklaşık %86; hastalığın ilk yıllarında şans en yüksek.",
        "IgG pozitifliği gıdaya maruz kaldığınızı gösterir, intoleransı değil.",
        "Sonuç ne çıkarsa çıksın plan aynıysa, test gereksizdir.",
        "“Adrenal yorgunluk” diyen hastada gerçek adrenal yetmezliği atlamayın: hiponatremi, hiperkalemi, hiperpigmentasyon, steroid öyküsü."
      ],
      quiz: [
        { q: "34 yaşında kadın, IgG gıda panelinde 27 gıdaya “hassasiyet” çıkmış, 4 aydır 27 gıdayı kesmiş, 5 kg vermiş ve sosyal yemeklerden kaçıyor. En uygun yaklaşım hangisi?", options: ["Listeyi genişletmek", "IgG'nin maruziyet göstergesi olduğunu açıklamak, yeme bozukluğu riskini taramak ve yapılandırılmış yeniden yükleme planlamak", "Testi 3 ay sonra tekrarlamak", "Probiyotik eklemek"], answer: 1, explain: "IgG4 sıklıkla tükettiğimiz gıdalara karşı normal tolerans yanıtıdır. Gereksiz eliminasyon beslenme yetersizliği ve düzensiz yeme davranışı riski taşır; yeniden yükleme bu riski azaltır." },
        { q: "Look AHEAD çalışmasının klinisyen için başlıca dersi nedir?", options: ["Yaşam tarzı değişikliği işe yaramaz", "Ara sonuçlardaki (kilo, HbA1c) iyileşme her zaman sert sonuçlara (KV olay) dönüşmez", "Diyabette kilo kaybı zararlıdır", "Metformin gereksizdir"], answer: 1, explain: "Yoğun kolda kilo, HbA1c, uyku apnesi, depresyon ve mobilite iyileşti ama KV olay azalmadı. Ara sonuç-sert sonuç ayrımı tüm müdahalelerde geçerlidir." },
        { type: "order", q: "Hastanın getirdiği 6.000 TL'lik “kapsamlı fonksiyonel panel” önerisini değerlendirirken sırayla sorulacak soruları dizin.", items: ["Sonuç klinik kararımı değiştirecek mi?", "Test analitik ve klinik olarak doğrulanmış mı?", "Bu hastada ön test olasılığı yeterli mi?", "Maliyet ve hasta yükü kabul edilebilir mi?"], explain: "Karar etkisi en önemli filtredir; doğrulanmamış veya karar değiştirmeyen test, ucuz da olsa istenmez." },
        { q: "Yorgunluk, kilo kaybı, tuz isteği ve hiperpigmentasyonu olan hastada laboratuvarda Na 129, K 5,6 mmol/L. “Adrenal yorgunluk” protokolü isteniyor. Doğru yaklaşım?", options: ["Adaptojen başlamak", "Tükürük kortizol profili", "Primer adrenal yetmezlik şüphesiyle sabah kortizol ve ACTH, ivedi endokrinoloji", "Tuz kısıtlaması"], answer: 2, explain: "Hiponatremi + hiperkalemi + hiperpigmentasyon Addison hastalığını düşündürür; adrenal krize ilerleyebilir. Bu tablo işlevsel değil, acil endokrin tanıdır." }
      ]
    },
    {
      id: "m01-l6",
      title: "Türkiye'de Yasal ve Etik Çerçeve: Hekim ve Sağlık Koçu Rolleri",
      minutes: 15,
      scene: "body", sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Bütün beden. Hekim, diyetisyen, psikolog, fizyoterapist ve koç aynı bütünün farklı parçalarından sorumludur.",
      blocks: [
        { type: "h", text: "Mevzuatın temel taşları" },
        { type: "table", head: ["Düzenleme", "Klinik anlamı"], rows: [
          ["1219 sayılı Tababet ve Şuabatı Kanunu", "Tanı, tedavi ve reçete yetkisi lisanslı hekimdedir."],
          ["GETAT Yönetmeliği (28 Nisan 2026; 2014 yönetmeliğinin yerini aldı)", "15 uygulama (akupunktur, apiterapi, fitoterapi, hipnoz, sülük, homeopati, kayropraktik, kupa, larva, mezoterapi, proloterapi, osteopati, ozon, refleksoloji, müzikterapi) yalnızca Bakanlıkça tescilli sertifikayla ve izinli merkez/ünitede yapılır. Çoğunda yetkili uygulayıcı sertifikalı tabip ve diş tabibidir; bazılarında sertifikalı fizyoterapist, klinik psikolog veya başka sağlık meslek mensupları da sayılır. Tanı ve tedavi planı yalnızca tabip/diş tabibindedir. Fonksiyonel tıp bu listede yer almaz."],
          ["Takviye Edici Gıdalar Tebliği (Türk Gıda Kodeksi)", "Takviyeler gıda statüsündedir (Tarım ve Orman Bakanlığı); hastalık önleme/tedavi iddiasıyla tanıtılamaz."],
          ["Sağlık hizmetlerinde tanıtım ve reklam mevzuatı", "Sağlık kuruluşu ve meslek mensubunun reklamı sınırlıdır; “kesin tedavi” vaadi yasaktır."],
          ["6698 sayılı KVKK", "Sağlık verisi özel nitelikli kişisel veridir; açık rıza, güvenli saklama, üçüncü kişiye aktarımda kısıt."]
        ] },
        { type: "h", text: "Roller ve sınırlar" },
        { type: "table", head: ["Rol", "Yapar", "Yapamaz"], rows: [
          ["Hekim", "Tanı, test istemi ve yorumu, reçete, [[deprescribing]], takviye önerisi, yaşam tarzı planı", "Kanıtsız yöntemi kanıtlı tedavi gibi sunamaz; ürün satışından çıkar sağlaması etik dışıdır"],
          ["Diyetisyen", "Tıbbi beslenme tedavisi, beslenme değerlendirmesi", "Tanı, reçete"],
          ["Psikolog", "Değerlendirme ve psikoterapi", "Reçete"],
          ["Hemşire / ebe", "Bakım, eğitim, izlem, ölçüm; protokol dahilinde uygulama", "Bağımsız tanı ve reçete"],
          ["Sağlık koçu", "Hedef koyma, motivasyonel görüşme, alışkanlık desteği", "Tanı, tahlil yorumuyla tedavi planı, hastalığa özgü takviye, “tedavi” vaadi"]
        ] },
        { type: "priority", title: "İlacını bırakmak isteyen hastada sıra", items: [
          { title: "Nedeni anla", why: "Yan etki mi, maliyet mi, inanç mı, “doğal” arayışı mı? Her biri farklı çözüm ister." },
          { title: "Kesilme riskini somutla", why: "Beta bloker rebound taşikardi/iskemi, SSRI kesilme sendromu, kortikosteroid adrenal kriz, antiepileptik nöbet, levotiroksin hipotiroidi." },
          { title: "Tedavi eden hekimle iletişim kur", why: "Doz azaltma, ajan değişimi veya planlı [[deprescribing]] mümkün olabilir; hasta kendi başına kesmemeli." },
          { title: "Yaşam tarzı ile ilaç ihtiyacını azaltacak hedef koy", why: "Örn. kilo ve sodyum azaltımıyla antihipertansif doz azaltımı ölçümle izlenerek yapılabilir." }
        ] },
        { type: "h", text: "Etik ikilemler" },
        { type: "list", items: [
          "**Çıkar çatışması:** Muayenehanede takviye satışı TTB Hekimlik Meslek Etiği Kuralları açısından sorunludur; ürün önerisinde marka bağımsız etken madde ve doz belirtin.",
          "**Yetkinlik sınırı:** Bilmediğinizi söylemek ve yönlendirmek profesyonelliktir.",
          "**Paket satışı:** Herkese aynı test-takviye paketi hem bireysellik hem adalet ilkesine aykırıdır.",
          "**Umut-gerçek dengesi:** “Hashimoto'yu tersine çeviririz” gibi vaatler etik dışıdır; ölçülebilir, gerçekçi hedef koyun."
        ] },
        { type: "reflect", text: "Bir hasta muayene sonunda “önerdiğiniz takviyeleri buradan alabilir miyim?” diye soruyor. Çıkar çatışması, KVKK ve reklam mevzuatı açısından vereceğiniz yanıtı iki cümleyle yazın." }
      ],
      pearls: [
        "Takviye Türkiye'de gıda statüsündedir: etiketinde veya tanıtımında hastalık tedavi iddiası yasaktır.",
        "Fonksiyonel tıp GETAT listesinde yoktur; “fonksiyonel tıp uzmanı” unvanı resmi değildir.",
        "Kortikosteroid alan hastada “doğal” geçiş isteği: ani kesilme adrenal kriz riskidir, kademeli azaltma hekimdedir.",
        "Beta bloker ani kesilirse rebound taşikardi ve iskemi; SSRI ani kesilirse baş dönmesi, elektrik çarpması hissi.",
        "Ürün önerirken marka değil etken madde, doz ve süre yazın; çıkar çatışmasının en basit panzehiri."
      ],
      quiz: [
        { q: "Metoprolol kullanan koroner arter hastası 60 yaşında erkek, “doğal yöntemlere geçtim” diyerek ilacı dün kesmiş. En kritik risk ve yaklaşım hangisi?", options: ["Risk yok, izlenir", "Rebound taşikardi ve iskemi riski; ivedi hekim iletişimi ve ilacın plansız kesilmemesi", "Magnezyum başlanır", "Doz iki katına çıkarılır"], answer: 1, explain: "Beta bloker ani kesilmesi adrenerjik rebound ile anjina, MI ve aritmi riskini artırır. Azaltma gerekiyorsa haftalar içinde, hekim planıyla yapılır." },
        { q: "Türkiye'de takviye edici gıdaların hukuki statüsü hakkında doğru ifade hangisi?", options: ["İlaçtır, reçete gerekir", "Gıdadır; hastalığı önleme veya tedavi etme iddiasıyla tanıtılamaz", "GETAT kapsamındadır", "Hiçbir düzenlemeye tabi değildir"], answer: 1, explain: "Takviye edici gıdalar Türk Gıda Kodeksi kapsamında Tarım ve Orman Bakanlığı denetimindedir; tedavi iddiası mevzuata aykırıdır." },
        { type: "order", q: "Hashimoto tanılı, levotiroksin kullanan ve “ilacı bırakıp beslenmeyle düzelteceğim” diyen hastada adımları sıralayın.", items: ["Bırakma isteğinin nedenini anla", "Kesilmenin klinik sonuçlarını somut anlat", "Tedavi eden hekimle iletişimi sağla", "Yaşam tarzı hedeflerini ilaçla birlikte planla ve TSH ile izle"], explain: "Hastanın özerkliğine saygı, doğru bilgilendirme ve güvenli yolu gerektirir; levotiroksin replasman tedavisidir ve beslenme yerine geçmez." },
        { q: "Bir sağlık koçu için yetki dışında kalan eylem hangisi?", options: ["Uyku için SMART hedef belirlemek", "Ferritin sonucuna göre demir dozu belirlemek", "Motivasyonel görüşme yapmak", "Yürüyüş grubuna yönlendirmek"], answer: 1, explain: "Tahlil yorumuna dayanan tedavi kararı hekimin yetkisindedir; koç davranış desteğiyle sınırlıdır." }
      ]
    }
  ],
  profiles: [
    {
      id: "m01-p1",
      title: "Ergen kızda yorgunluk ve ağır adet: sadece demir mi?",
      who: "15 yaşında kız, lise öğrencisi, voleybol takımında",
      tags: ["kadın", "10'lar", "ergen", "menoraji", "anemi"],
      system: "Taşıma",
      level: 2,
      complaint: "Altı aydır derste uyuklama, antrenmanda nefes nefese kalma ve baş dönmesi.",
      history: "Menarş 12 yaşında; adetler 7–8 gün sürüyor, ilk iki gün saatte bir ped değiştiriyor ve gece taşırıyor. Annesi “bizde adetler ağırdır” diyor; annede doğum sonrası kanama ve diş çekimi sonrası uzun kanama öyküsü var. Kolay morarma ve burun kanaması tarif ediyor. Son 4 ayda et tüketimini azaltmış (arkadaş grubu vejetaryen). Haftada 5 gün antrenman yapıyor.",
      findings: ["Muayene: soluk konjonktiva, nabız 98/dk, sistolik üfürüm 1/6", "Lab: Hb 9,6 g/dL, MCV 71 fL, ferritin 5 ng/mL, CRP normal", "PT normal, aPTT 38 sn (sınırda)", "PBAC skoru 210 (>100 ağır kanama)"],
      redFlags: ["Önce dışla: kalıtsal kanama bozukluğu (von Willebrand); Hb < 8 g/dL veya hemodinamik bulgu varsa acil değerlendirme"],
      atm: { a: ["Annede kanama öyküsü (olası vWH)", "Ergenlikte artan demir gereksinimi"], t: ["Menarş ve anovulatuvar döngüler"], m: ["Menoraji", "Et tüketiminin azalması", "Yoğun antrenmanla hepsidin artışı ve emilim düşüşü"] },
      priorities: [
        { title: "Hemodinamik durum ve Hb düzeyini değerlendir", why: "Ağır anemi veya aktif yoğun kanama acil tedavi gerektirir." },
        { title: "Kanama bozukluğu taraması ve jinekoloji/hematoloji yönlendirmesi", why: "Menorajili ergenlerin yaklaşık %10–20'sinde kanama bozukluğu bulunur; aile öyküsü olasılığı yükseltir." },
        { title: "Demir replasmanı (gün aşırı oral dozlama düşünülebilir)", why: "Gün aşırı dozlama hepsidin artışını azaltıp emilimi iyileştirebilir; yanıt 2–4 haftada retikülosit ve Hb ile izlenir." },
        { title: "Vejetaryen beslenmede demir stratejisi", why: "Baklagil + C vitamini, öğünle çay/kahveden kaçınma; tek başına diyet ferritin 5'i düzeltmez." },
        { title: "Antrenman yükü ve enerji erişilebilirliği", why: "Düşük enerji erişilebilirliği (RED-S) ve yeme bozukluğu açısından nazik tarama." }
      ],
      pearl: "Menorajili ergen + ailede kanama öyküsü: demir vermeden önce von Willebrand'ı düşünün.",
      pitfall: "Ağır adeti “ergenlikte normal” sayıp yalnızca demir başlamak; kanama kaynağı sürdükçe demir eksikliği tekrarlar."
    },
    {
      id: "m01-p2",
      title: "Sınav döneminde şişkinlik ve 40 gıdalık IgG listesi",
      who: "21 yaşında erkek, mühendislik öğrencisi, yurtta kalıyor",
      tags: ["erkek", "20'ler", "öğrenci", "IBS", "yanıltıcı test"],
      system: "Sindirim ve emilim",
      level: 1,
      complaint: "Bir yıldır dışkılamayla rahatlayan karın ağrısı ve şişkinlik; sınav haftalarında kötüleşiyor.",
      history: "Günde 2–3 enerji içeceği, gece 3'te yatıp öğlen kalkıyor. Yurtta yemek düzensiz; hazır makarna ve tost ağırlıklı. İnternetten yaptırdığı IgG panelinde 40 gıdaya “orta-yüksek hassasiyet” çıkmış ve 2 aydır bu gıdaları kesmiş, 4 kg vermiş. Gece uyandıran ağrı, kanama, ateş yok. Ailede çölyak veya İBH yok.",
      findings: ["Muayene: hafif yaygın hassasiyet, defans yok", "Lab: Hb 14,8 g/dL, CRP 1 mg/L, tTG-IgA negatif (total IgA normal)", "Fekal kalprotektin 22 µg/g", "IgG gıda paneli: 40 gıda pozitif (tanısal değeri yok)"],
      redFlags: [],
      atm: { a: ["Kaygılı mizaç"], t: ["Sınav stresi", "Yurt yaşamına geçiş"], m: ["Gecikmiş uyku fazı", "Kafein yükü", "Gereksiz eliminasyonla gıda kaygısı"] },
      priorities: [
        { title: "Alarm bulgusu yokluğunu ve negatif testleri hastayla netleştir", why: "Güvence vermek IBS yönetiminin ilk adımıdır; belirsizlik semptomu büyütür." },
        { title: "IgG listesini kaldırıp yapılandırılmış yeniden yükleme", why: "IgG tolerans göstergesidir; 40 gıdalık kısıtlama beslenme yetersizliği ve ortoreksiya riski taşır." },
        { title: "Uyku zamanlaması ve kafein azaltımı", why: "Sirkadiyen bozulma ve kafein motiliteyi ve viseral duyarlılığı etkiler." },
        { title: "Gerekirse kısa süreli, diyetisyen eşliğinde düşük FODMAP", why: "IBS'de orta düzey kanıt; yeniden yükleme fazı olmadan uygulanmaz." },
        { title: "Bağırsak-beyin odaklı psikolojik destek (BDT veya hipnoterapi)", why: "Stres tetiklemeli IBS'de RKÇ kanıtı vardır." }
      ],
      pearl: "IgG pozitif = maruz kalmışsınız; intolerans değil. Yeniden yüklemesiz eliminasyon kaygı üretir.",
      pitfall: "Genç ve alarmsız IBS'de kapsamlı dışkı ve gıda panelleriyle hastayı “hastalık arayışına” sokmak."
    },
    {
      id: "m01-p3",
      title: "Gebelikte yorgunluk, kabızlık ve “doğal” takviye isteği",
      who: "31 yaşında kadın, 22 haftalık gebe, Hashimoto, öğretmen",
      tags: ["kadın", "30'lar", "gebe", "levotiroksin", "plan değişikliği"],
      system: "İletişim",
      level: 2,
      complaint: "Aşırı yorgunluk ve kabızlık; internetten gördüğü bitkisel “gebelik detoksu” çayını sormak istiyor.",
      history: "Gebelik öncesi levotiroksin 75 µg; gebelik testi pozitif olunca doz artırılmamış. Levotiroksini sabah kahvaltıda demir ve kalsiyum içeren gebelik multivitamini ile birlikte alıyor. 14. haftada başlanan oral demir (günde 2 kez) şiddetli kabızlık yapınca kendi başına bırakmış. Bulantı nedeniyle yemekleri düzensiz.",
      findings: ["Kan basıncı 112/70 mmHg, ödem yok", "Lab: TSH 4,6 mIU/L (trimester hedefinin üstünde), sT4 alt sınırda", "Hb 10,2 g/dL, ferritin 11 ng/mL", "İdrar: protein negatif"],
      redFlags: ["Önce dışla: preeklampsi bulguları (KB ≥140/90, baş ağrısı, görme bozukluğu, epigastrik ağrı) acil değerlendirme gerektirir"],
      atm: { a: ["Hashimoto tiroiditi"], t: ["Gebelikte artan T4 gereksinimi"], m: ["Levotiroksinin demir/kalsiyumla birlikte alınması", "Oral demir intoleransı ve bırakılması", "Kabızlığın tiroid ve demir üzerinden kısır döngüsü"] },
      priorities: [
        { title: "Levotiroksin dozu ve zamanlamasını ivedi olarak kadın doğum/endokrinoloji ile düzelt", why: "Gebelikte hipotiroksinemi fetal nörogelişim için risklidir; gereksinim %25–50 artar." },
        { title: "Levotiroksin ile demir/kalsiyum arasında en az 4 saat bırak", why: "Bu mineraller levotiroksin emilimini belirgin azaltır; TSH yüksekliğinin bir nedeni olabilir." },
        { title: "Demir tedavisini değiştir: gün aşırı tek doz veya 2. trimesterde IV demir", why: "İlk plan yan etki nedeniyle çöktü; tolerans sağlanmadan ferritin yükselmez." },
        { title: "Kabızlık için lif, sıvı, hareket ve gebelikte güvenli ozmotik laksatif", why: "Kabızlık tedavisi demir uyumunu da artırır." },
        { title: "Bitkisel “detoks” çayını önerme", why: "Gebelikte güvenlik verisi yok; bazıları sinameki gibi uyarıcı laksatif içerir." }
      ],
      pearl: "Gebelik testi pozitif olan hipotiroid kadında levotiroksin dozu genellikle hemen yaklaşık %25–30 artırılır.",
      pitfall: "TSH yüksekliğini “doz az” diye yorumlayıp levotiroksinin demir-kalsiyumla birlikte alındığını sormamak."
    },
    {
      id: "m01-p4",
      title: "Yaygın kemik ağrısı ve yorgunluk: “fibromiyalji” denmeden önce",
      who: "38 yaşında erkek, Suriye'den göç etmiş, inşaat işçisi",
      tags: ["erkek", "30'lar", "göç", "D vitamini", "osteomalazi"],
      system: "Yapısal bütünlük",
      level: 2,
      complaint: "Bir yıldır kalça ve kaburgalarda ağrı, merdiven çıkarken bacaklarda güçsüzlük.",
      history: "8 yıldır Türkiye'de; Türkçesi sınırlı, görüşmeye yeğeni tercüman olarak katılıyor. Gece vardiyalarında da çalışıyor, gündüz kapalı barakada uyuyor. Beslenme ekmek, bulgur, çay ağırlıklı; süt ürünü az. Bir hastanede “fibromiyalji, stres” denmiş ve analjezik verilmiş. Ağrıdan son 3 ayda çalışamadığı günler artmış; ailesine para gönderemiyor.",
      findings: ["Muayene: kaburga ve pelviste basmakla kemik hassasiyeti, ördekvari yürüme, proksimal kas güçsüzlüğü", "Lab: 25(OH)D 5 ng/mL, ALP 380 U/L, Ca 8,1 mg/dL, fosfor 2,2 mg/dL, PTH 160 pg/mL", "Hb 13,9 g/dL, CRP normal, CK normal", "Grafi: pubik ramusta Looser zonu"],
      redFlags: ["Önce dışla: patolojik kırık, ciddi hipokalsemi (tetani, QT uzaması); malabsorpsiyon (çölyak) ve KBH"],
      atm: { a: ["Koyu ten", "Göç ve iç mekân yaşamı"], t: ["Gece çalışma ve kapalı ortamda uyku ile güneş maruziyetinin sıfırlanması"], m: ["Düşük kalsiyum alımı", "Dil engeli ve geç tanı", "Ekonomik baskı ve ağrıyla çalışma"] },
      priorities: [
        { title: "Kırık ve hipokalsemi güvenliğini değerlendir", why: "Looser zonu ve düşük Ca, kırık riskini artırır; ağır iş geçici olarak kısıtlanır." },
        { title: "Osteomalazi tanısını doğrula, D vitamini + kalsiyum replasmanı başlat", why: "Fibromiyalji etiketi tedavi edilebilir bir hastalığı gizliyordu." },
        { title: "Çölyak serolojisi ve böbrek fonksiyonu", why: "Ağır eksiklikte malabsorpsiyon ve KBH dışlanmadan yanıt beklenmez." },
        { title: "Profesyonel tercüman ve yazılı Arapça bilgilendirme", why: "Akraba tercümanı ağrı ve psikososyal yükü eksik aktarabilir; uyum anlaşılırlıkla artar." },
        { title: "Sosyal hizmet ve işyeri raporu", why: "Ekonomik baskı tedaviye uyumu ve iyileşmeyi doğrudan belirler." }
      ],
      pearl: "Yaygın kemik ağrısı + yüksek ALP + düşük fosfor: fibromiyalji değil, osteomalazi; fibromiyaljide ALP normaldir.",
      pitfall: "Göçmen, ağır işte çalışan hastanın yaygın ağrısını “stres” diye etiketleyip ALP ve D vitaminine bakmamak."
    },
    {
      id: "m01-p5",
      title: "Taksi şoförünün “sadece yorgunluğu”: beş tablo, tek düğüm",
      who: "52 yaşında erkek, taksi şoförü, amlodipin kullanıyor",
      tags: ["erkek", "50'ler", "şoför", "OSA", "çok sistemli"],
      system: "Enerji",
      level: 3,
      complaint: "Sürekli yorgunluk, trafik ışıklarında uyuklama ve isteksizlik.",
      history: "Günde 12 saat direksiyonda, molada bile araçtan inmiyor; günde 1 paket sigara, 6 bardak çay. 5 yılda 14 kg almış (BKİ 33). Amlodipin 10 mg'a rağmen KB yüksek. Eşi horlama ve nefes durması tarif ediyor; gece 3 kez idrara kalkıyor. Libido azalmış, “keyfim yok” diyor. Aile hekimi TSH ve hemogramı normal bulup “dinlenmesini” önermiş.",
      findings: ["Boyun çevresi 44 cm, bel 112 cm, KB 152/96 mmHg", "STOP-BANG 7/8, Epworth uykululuk skoru 16", "Lab: HbA1c %6,1, TG 260 mg/dL, HDL 34 mg/dL, ALT 58 U/L, TSH 2,1 mIU/L (normal ama açıklayıcı değil)", "Sabah total testosteron 240 ng/dL", "PHQ-9: 11"],
      redFlags: ["Önce dışla: uyuklayarak araç kullanma nedeniyle kaza riski; tanı ve tedavi tamamlanana dek uykulu sürüş yapmaması açıkça söylenir"],
      atm: { a: ["Babada MI", "Erkek cinsiyet"], t: ["Taksiciliğe başlayıp sporu bırakma"], m: ["Tedavi edilmemiş OSA", "Günde 12 saat kesintisiz oturma", "Sigara", "Hareketsizlik ve visseral yağlanma"] },
      priorities: [
        { title: "Uyku çalışması için ivedi yönlendirme ve sürüş güvenliği uyarısı", why: "Epworth 16 ve STOP-BANG 7 ağır OSA olasılığı; hem hastanın hem başkalarının hayatı riskte." },
        { title: "PAP tedavisi sonrası KB, glisemi, testosteron ve ruh halini yeniden değerlendir", why: "Dirençli HT, noktüri, düşük testosteron ve depresif belirtiler OSA tedavisiyle düzelebilir; testosteron replasmanı OSA'yı kötüleştirebilir." },
        { title: "Sigara bırakma desteği", why: "Kardiyovasküler riskte en büyük tek değiştirilebilir etken." },
        { title: "Her molada 5 dakika yürüme ve düzenli öğün", why: "Uzun kesintisiz oturma, egzersizden bağımsız olarak metabolik riski artırır (Modül 12)." },
        { title: "Kilo kaybı hedefi (%7–10)", why: "OSA şiddetini, KB'yi ve MASLD'yi birlikte azaltır." }
      ],
      pearl: "Uykulu sürücüde önce OSA; düşük testosteronu replase etmeden önce uykuyu tedavi edin.",
      pitfall: "Normal TSH ve hemogramla yorgunluğu kapatıp “dinlenin” demek; asıl tanı uyku öyküsündeydi."
    },
    {
      id: "m01-p6",
      title: "Meme kanseri sonrası eklem ağrısı ve kendi başlattığı takviyeler",
      who: "58 yaşında kadın, meme kanseri sonrası 2. yıl, letrozol ve paroksetin kullanıyor",
      tags: ["kadın", "50'ler", "kanser sonrası", "aromataz inhibitörü", "SSRI"],
      system: "Yapısal bütünlük",
      level: 2,
      complaint: "Ellerde ve dizlerde sabah tutukluğu, uykusuzluk ve sıcak basmaları; “hormonsuz doğal çözüm” istiyor.",
      history: "Lumpektomi + radyoterapi sonrası letrozol başlanmış. Sıcak basmalar için başka bir hekim paroksetin başlamış. Arkadaşının önerisiyle soya izoflavon kapsülü, kırmızı yonca ve yüksek doz kurkumin almaya başlamış. Ağrı nedeniyle hareketi azaltmış; 6 kg almış. Kemik yoğunluğu ölçümü yapılmamış. Letrozolü “bu ağrıyla devam edemem” diyerek bırakmayı düşünüyor.",
      findings: ["Muayene: sinovit yok, tetik parmak başlangıcı", "Lab: CRP 2 mg/L, RF ve anti-CCP negatif, 25(OH)D 14 ng/mL", "ALT 64 U/L (yeni yükseklik)", "DEXA yapılmamış"],
      redFlags: ["Önce dışla: yeni lokalize, gece artan veya ilerleyici kemik ağrısında kemik metastazı; onkolojiye ivedi bildirim"],
      atm: { a: ["Hormon reseptörü pozitif meme kanseri"], t: ["Aromataz inhibitörü başlanması"], m: ["Hareketsizlik", "D vitamini eksikliği", "Uykusuzluk ve sıcak basmalar", "Koordine edilmemiş takviyeler"] },
      priorities: [
        { title: "Takviyeleri durdur ve onkoloğa bildir", why: "Fitoöstrojenlerin hormon duyarlı tümörde güvenliği belirsiz; yüksek doz kurkumin hepatotoksisite bildirimleriyle ilişkili ve ALT yükselmiş." },
        { title: "Letrozolü bırakma isteğini onkolojiyle konuş", why: "Ajan değişimi veya kısa ara mümkün olabilir; kendi başına bırakmak nüks riskini artırır." },
        { title: "DEXA ve D vitamini replasmanı", why: "Aromataz inhibitörü kemik kaybını hızlandırır; başlangıçta DEXA önerilir." },
        { title: "Denetimli egzersiz programı", why: "Aromataz inhibitörü artraljisinde egzersiz RKÇ'de ağrıyı azaltmış ve ilaç uyumunu korumuştur." },
        { title: "Uykusuzlukta BDT-U; sıcak basmada SSRI/SNRI seçimini tamoksifen olasılığını da düşünerek planla", why: "Tamoksifene geçilirse paroksetin CYP2D6 inhibisyonu nedeniyle uygun değildir." }
      ],
      pearl: "Aromataz inhibitörü artraljisinde en iyi “doğal” tedavi egzersizdir; ilacı bırakmanın nüks bedeli büyüktür.",
      pitfall: "Kanser sonrası hastanın kendi başlattığı fitoöstrojen ve hepatotoksik takviyeleri sormamak."
    },
    {
      id: "m01-p7",
      title: "Terzinin iştahsızlığı: detoks değil endoskopi",
      who: "74 yaşında erkek, hâlâ dükkânını işleten terzi, aspirin ve atorvastatin kullanıyor",
      tags: ["erkek", "70'ler", "kırmızı bayrak", "kilo kaybı", "anemi"],
      system: "Sindirim ve emilim",
      level: 2,
      complaint: "Üç aydır halsizlik ve iştahsızlık; kızı “karaciğer detoksu” paketi almış.",
      history: "Son 4 ayda 6 kg vermiş (yaklaşık %8). Dışkılama alışkanlığı değişmiş: kabızlık-ishal dönemleri, dışkı koyu. Merdiven çıkarken nefesi daralıyor. Hiç kolonoskopi olmamış. Kızı yorgunluğu “toksin birikimi” diye yorumlayan bir sosyal medya hesabından 21 günlük detoks paketi almış.",
      findings: ["Muayene: soluk, nabız 96/dk, karında kitle ele gelmiyor", "Lab: Hb 9,1 g/dL, MCV 72 fL, ferritin 8 ng/mL", "Gaitada gizli kan pozitif", "Albümin 3,4 g/dL"],
      redFlags: ["Önce dışla: kolorektal kanser — yaşlı erkekte demir eksikliği anemisi + kilo kaybı + bağırsak alışkanlığı değişikliği; ivedi alt ve üst endoskopi"],
      atm: { a: ["Yaş", "Tarama yapılmamış olması"], t: ["Bilinmiyor"], m: ["Aspirin ile gizli kanamanın artması"] },
      priorities: [
        { title: "Detoks paketini durdur ve ivedi gastroenteroloji yönlendirmesi", why: "Yaşlı erkekte demir eksikliği anemisi aksi kanıtlanana dek GİS malignitesidir." },
        { title: "Aspirin endikasyonunu ilgili hekimle gözden geçir", why: "Primer korunmadaysa kanama riski faydayı aşabilir." },
        { title: "Demir replasmanını tanısal süreçle eş zamanlı planla", why: "Replasman endoskopiyi geciktirmemeli." },
        { title: "Aileyle sağlık okuryazarlığı görüşmesi", why: "İyi niyetli yanlış bilgi tanıyı aylarca geciktirebilirdi." }
      ],
      pearl: "Erkekte veya menopoz sonrası kadında demir eksikliği anemisi, endoskopi yapılmadan açıklanmış sayılmaz.",
      pitfall: "Yaşlıda iştahsızlık ve halsizliği “yaşlılık, toksin, stres” diye yorumlayıp kilo kaybını ölçmemek."
    },
    {
      id: "m01-p8",
      title: "83 yaşında düşme ve unutkanlık: dokuz ilaçlı poşet",
      who: "83 yaşında kadın, yalnız yaşıyor, kızı haftada iki gün uğruyor",
      tags: ["kadın", "80'ler", "polifarmasi", "düşme", "uyum sorunu"],
      system: "İletişim",
      level: 3,
      complaint: "Son 2 ayda iki kez düşme, gündüz uyuklama, unutkanlık ve kabızlık.",
      history: "Beş farklı hekimden reçete: metformin 2×1000 mg, amlodipin 10 mg, hidroklorotiyazid 25 mg, atorvastatin 40 mg, pantoprazol 40 mg (8 yıldır), oksibutinin (idrar kaçırma), zolpidem, ibuprofen (diz ağrısı) ve ginkgo. İlaçları karıştırıyor; kızı bazı kutuların dolu, bazılarının erken bittiğini fark etmiş. Yemekleri azalmış, idrar kaçırma korkusuyla su içmekten kaçınıyor.",
      findings: ["Ortostatik ölçüm: yatarken 138/76, ayakta 3. dk 112/64 mmHg", "Lab: Na 128 mmol/L, B12 168 pg/mL, Mg 1,5 mg/dL, eGFR 41 mL/dk/1,73m², HbA1c %6,0", "Mini-Cog 2/5", "Yüksek antikolinerjik yük (oksibutinin)"],
      redFlags: ["Önce dışla: deliryum, düşme sonrası subdural hematom, hipoglisemi; ani bilinç değişikliği acil"],
      atm: { a: ["İleri yaş", "Azalmış böbrek fonksiyonu"], t: ["İlaçların birikimli eklenmesi (reçete kaskadı)"], m: ["Hiponatremi (tiyazid)", "Antikolinerjik ve sedatif yük", "B12 eksikliği (metformin + PPI)", "NSAİİ'nin böbrek ve KB etkisi", "Dehidratasyon ve ortostaz"] },
      priorities: [
        { title: "Deliryum ve düşme sonrası kafa travmasını dışla", why: "Yeni konfüzyon + düşme + ginkgo/NSAİİ: kanama riski göz ardı edilemez." },
        { title: "Kahverengi poşet ilaç incelemesi ve STOPP/START ile deprescribing", why: "Oksibutinin, zolpidem ve ibuprofen Beers kriterlerinde; düşme ve bilişsel bozulmanın en hızlı geri dönen nedenleri." },
        { title: "Hiponatremi ve ortostaz için tiyazid ve antihipertansif yükünü gözden geçir", why: "Na 128 ve ortostatik düşüş düşmelerin doğrudan nedeni olabilir." },
        { title: "Metformin dozunu eGFR'ye göre ayarla, B12 ve Mg'yi replase et, PPI endikasyonunu sorgula", why: "eGFR 30–45'te metformin azaltılır; HbA1c %6,0 bu yaşta aşırı sıkı kontroldür." },
        { title: "Haftalık ilaç kutusu, eczane-aile koordinasyonu ve tek sorumlu hekim", why: "Uyum hatası planın en zayıf halkası; sadeleştirme uyumu artırır." }
      ],
      pearl: "Yaşlıda yeni belirti, aksi kanıtlanana dek ilaç yan etkisidir; yeni ilaç eklemeden önce listeyi kısaltın.",
      pitfall: "Unutkanlığa demans ilacı ekleyip asıl nedenleri (antikolinerjik yük, hiponatremi, B12) atlamak: reçete kaskadı."
    }
  ],
  caseStudy: {
    title: "Ayşe Hanım'ın Parçalanmış Hikâyesi",
    patient: "52 yaşında kadın, emekli öğretmen (kurgusal vaka)",
    story: "Ayşe Hanım 52 yaşında, iki yıl önce emekli olmuş bir öğretmen. Son üç yıldır yorgunluk, sabahları 20 dakikadan kısa süren eklem tutukluğu, şişkinlik, uykuya dalmakta güçlük ve unutkanlık yaşıyor. Romatolog inflamatuvar artrit bulmamış, gastroenterolog IBS demiş, aile hekimi rutin tahlilleri normal bulmuş, psikiyatrist hafif depresyon için sertralin önermiş ama başlamamış.\n\nYakınmalar annesinin uzun hastalığı ve vefatıyla aynı döneme denk geliyor. Bakım verirken uykusu bölünmüş, yürüyüşleri bitmiş, beslenmesi hamur işi ve tatlı ağırlıklı olmuş. Adetleri 49 yaşında düzensizleşmiş, son bir yıldır gece terlemeleri var. Emeklilikle sosyal çevresi daralmış. Reflü için 3 yıldır pantoprazol kullanıyor.\n\nİnternetteki bir merkezde IgG gıda testi ve saç mineral analizi içeren yüksek ücretli bir “kök neden paketi” yaptırmayı düşünüyor.",
    questions: [
      { q: "Yakınmaları sağlık ağacına yerleştirin ve olası ortak düğümleri belirtin.", answer: "Yapraklar: yorgunluk, eklem tutukluğu, şişkinlik, uykusuzluk, unutkanlık, gece terlemesi, depresif ruh hali. Kökler: bölünmüş uyku, hareketsizlik, rafine karbonhidrat ağırlıklı beslenme, yas ve bakım verme stresi, sosyal izolasyon. Yaşam evresi: perimenopoz. Ortak düğümler: uyku bozulması ve depresyon (birbirini besler), perimenopoz, uzun süreli PPI (B12 ve magnezyum eksikliği). Bu bir harita, tanı değildir." },
      { q: "İlk değerlendirmede öncelik sıranız nedir?", answer: "Önce alarm bulguları: açıklanamayan kilo kaybı, ateş, perimenopozla açıklanamayacak gece terlemesi, rektal kanama, bağırsak alışkanlığında yeni değişiklik; 50 yaş üstü kolorektal tarama durumu. Sonra ilaç: PPI endikasyonu, B12 ve magnezyum. Sonra tanınmış hastalıklar: TSH, hemogram ve ferritin, HbA1c, depresyon taraması (PHQ-9 ve intihar düşüncesi sorusu), gerekirse çölyak serolojisi. Ardından kaldıraçlar: uyku, hareket, öğün düzeni, sosyal bağ. Vazomotor belirtiler için menopozal hormon tedavisi seçenekleri ayrıca konuşulur." },
      { q: "Test paketi hakkında ne söylersiniz?", answer: "IgG gıda testi tanısal değildir ve gereksiz kısıtlayıcı diyetlere yol açar; saç mineral analizi tekrarlanabilir değildir. Kararı değiştirecek doğrulanmış testler yukarıdaki listededir ve çoğu düşük maliyetlidir. Paketin parası hareket programı veya psikolojik destek gibi kanıtlı müdahalelere ayrılabilir." },
      { q: "Kanıtı güçlü ilk müdahaleler ve iş bölümü nedir?", answer: "BDT-U ilkeleri (sabit kalkış, yatakta uyanık kalmayı sınırlama), kademeli yürüyüş ve haftada 2 gün kuvvet çalışması, düzenli protein ve lif içeren öğünler, yas için psikolojik destek ve sosyal etkinlik. Hekim: depresyon ve vazomotor belirtiler için tedavi seçenekleri (MHT, SSRI/SNRI), PPI deprescribing planı, eksikliklerin replasmanı. Diyetisyen beslenme, psikolog yas ve uyku, koç uygulama desteği. Tek seferde en fazla iki-üç değişiklik; 4–6 haftada bir izlem." }
    ]
  },
  glossary: [
    { term: "Fonksiyonel tıp", def: "Kronik hastalıkta tanının ardından mekanizma ve katkıda bulunan etkenleri sistem bakışıyla arayan, yaşam tarzını merkeze alan klinik model." },
    { term: "Ağ tıbbı (network medicine)", def: "Hastalıkları ortak gen, protein ve yolak modülleri üzerinden inceleyen; komorbidite örüntülerini açıklayan sistem biyolojisi alanı." },
    { term: "Kaldıraç noktası", def: "Aynı anda birden çok sistemi etkileyen, bu nedenle planda öncelik verilen müdahale (uyku, alkol, OSA tedavisi, hareket)." },
    { term: "Reçete kaskadı", def: "Bir ilacın yan etkisinin yeni bir hastalık sanılıp ikinci bir ilaçla tedavi edilmesi." },
    { term: "Deprescribing", def: "Fayda-zarar dengesi olumsuzlaşan ilaçların planlı olarak azaltılması veya kesilmesi." },
    { term: "Biyokimyasal bireysellik", def: "Genetik, metabolik ve çevresel farklılıklar nedeniyle besin gereksinimi ve ilaç yanıtının kişiden kişiye değişmesi (Roger J. Williams)." },
    { term: "Farmakogenetik", def: "Gen varyantlarının ilaç metabolizması ve yanıtına etkisi; örn. CYP2C19-klopidogrel, CYP2D6-kodein/tamoksifen." },
    { term: "Epigenetik", def: "Gen dizisi değişmeden gen ifadesini düzenleyen mekanizmalar (DNA metilasyonu, histon modifikasyonu)." },
    { term: "Ara sonuç / sert sonuç", def: "Ara sonuç: laboratuvar veya fizyolojik gösterge (HbA1c, LDL). Sert sonuç: ölüm, MI, inme gibi klinik olay." },
    { term: "Ön test olasılığı", def: "Test yapılmadan önce hastalığın bulunma olasılığı; düşükse pozitif sonuçların çoğu yanlış pozitiftir." },
    { term: "HPA ekseni düzensizliği", def: "Kronik stres, uyku bozukluğu veya hastalıkla hipotalamus-hipofiz-adrenal ekseninin ritim ve yanıtındaki değişiklik; “adrenal yorgunluk”un bilimsel karşılığı." },
    { term: "GETAT", def: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği (Resmî Gazete 28.04.2026, Sayı 33237; 2014 yönetmeliğinin yerini aldı); 15 yöntemi tescilli sertifikalı uygulayıcı ve izinli merkez/üniteyle sınırlar." },
    { term: "Takviye edici gıda", def: "Türkiye'de Türk Gıda Kodeksi kapsamında gıda statüsündeki ürünler; hastalık tedavi iddiası taşıyamaz." }
  ]
});
