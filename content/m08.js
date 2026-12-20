window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m08",
  no: 8,
  title: "Kan Şekeri, İnsülin Direnci ve Metabolik Sağlık",
  subtitle: "Şeker dengesinden yağlı karaciğere: metabolizmayı anlamak ve yönetmek",
  scene: "glucose",
  objectives: [
    "Glukoz homeostazını (insülin, glukagon, inkretinler, karşı düzenleyici hormonlar) hipoglisemi ve hiperglisemi tablolarının yönetimine bağlayabilmek.",
    "İnsülin direncinin evrelerini, seçici hepatik insülin direncini ve tarama ölçütlerini (kimi, ne zaman, hangi testle) uygulayabilmek.",
    "HbA1c'nin yanıltıcı olduğu durumları (anemi, KBH, hemoglobinopati, gebelik) tanıyıp alternatif testleri seçebilmek; LADA ve MODY ipuçlarını yakalayabilmek.",
    "MASLD'de FIB-4 → elastografi → hepatoloji basamaklarını ve zayıf (lean) MASLD'yi yönetebilmek.",
    "Beslenme müdahalelerini (glisemik yük, yemek sırası, lif, protein, yemek sonrası yürüyüş) kanıt düzeyleri ve ilaç dozu ayarlamasıyla birlikte planlayabilmek.",
    "Metformin, SGLT2 inhibitörü, GLP-1 agonisti ve sülfonilürelerin metabolik müdahalelerle etkileşimlerini (öglisemik ketoasidoz, hipoglisemi, B12) yönetebilmek.",
    "Aralıklı oruç, Ramazan orucu, CGM ve PCOS'ta abartıyı kanıttan ayırıp risk temelli karar verebilmek."
  ],
  lessons: [
    {
      id: "m08-l1",
      title: "Kan Şekeri Dengesi: İnsülin ve Glukagonun Dansı",
      minutes: 20,
      scene: "glucose",
      sceneState: "sensitive",
      sceneCaption: "Ne görüyorsunuz: İnsüline duyarlı bir hücre. İnsülin reseptöre bağlandığında hücre içindeki glukoz taşıyıcılarının zara çıktığına ve glukozun hücreye rahatça girdiğine dikkat edin.",
      blocks: [
        {
          type: "p",
          text: "Glukoz homeostazı birkaç hormonun dar bir aralıkta tuttuğu bir dengedir. Bu dersin klinik amacı iki uçtur: dakikalar içinde zarar veren **hipoglisemi** ve yıllar içinde zarar veren **hiperglisemi**. Matristeki yeri Enerji ve İletişim düğümlerinin kesişimidir."
        },
        {
          type: "callout",
          tone: "info",
          title: "Kandaki şeker aslında ne kadar az?",
          text: "Sağlıklı bir yetişkinin tüm kan hacminde dolaşan glukoz, kabaca yalnızca bir çay kaşığı şeker kadardır (yaklaşık 4–5 gram). Bir kutu şekerli içecekte bunun birkaç katı şeker bulunur. Vücudun bu fazlalığı kandan hızla uzaklaştırmak için ne kadar sıkı çalışması gerektiğini bu karşılaştırma iyi anlatır."
        },
        {
          type: "h",
          text: "İki ana hormon: İnsülin ve glukagon"
        },
        {
          type: "p",
          text: "Langerhans adacıklarında **beta hücreleri insülin**, **alfa hücreleri glukagon** üretir. Tip 2 diyabette sorun yalnızca insülin direnci değildir: glukagon da yemekten sonra baskılanamaz ve hiperglisemiye katkı yapar; GLP-1 agonistlerinin glukagonu baskılaması etkilerinin bir parçasıdır."
        },
        {
          type: "table",
          head: ["Özellik", "İnsülin", "Glukagon"],
          rows: [
            ["Üretildiği yer", "Pankreas beta hücreleri", "Pankreas alfa hücreleri"],
            [
              "Ne zaman salgılanır?",
              "Yemekten sonra, kan şekeri yükselince",
              "Açlıkta, kan şekeri düşünce"
            ],
            ["Kan şekerine etkisi", "Düşürür", "Yükseltir"],
            ["Ana mesajı", "“Bolluk var: depola”", "“Kıtlık var: depodan çıkar”"]
          ]
        },
        {
          type: "h",
          text: "Yemekten sonra ne olur? Adım adım"
        },
        {
          type: "steps",
          items: [
            {
              title: "Sindirim ve emilim",
              text: "Karbonhidratlar bağırsakta glukoza parçalanır ve kana geçer. Lif, protein ve yağ bu geçişi yavaşlatır."
            },
            {
              title: "İnkretin sinyalleri",
              text: "Besinler bağırsağa ulaşır ulaşmaz bağırsak hücreleri GLP-1 ve GIP adlı hormonları (inkretinler) salgılar. Bunlar pankreasa “yemek geliyor, insülin hazırla” mesajı verir, mide boşalmasını yavaşlatır ve tokluk hissi oluşturur. Son yıllarda çok konuşulan GLP-1 temelli ilaçlar bu doğal sistemi taklit eder."
            },
            {
              title: "İnsülin salgısı",
              text: "Kan şekeri yükseldikçe beta hücreleri insülin salgılar. İnsülin salgısı iki evrelidir: hızlı bir ilk dalga ve ardından daha uzun süren ikinci evre. İnsülin direnci geliştikçe ilk erken dalga zayıflar."
            },
            {
              title: "Kaslara ve yağ dokusuna giriş",
              text: "İnsülin kas ve yağ hücrelerindeki reseptörüne bağlanır. Bu bağlanma, hücre içinde bekleyen **GLUT4** adlı glukoz taşıyıcılarının zar yüzeyine çıkmasını sağlar. Glukoz bu kapılardan hücreye girer. Yemek sonrası glukozun büyük kısmını iskelet kasları alır."
            },
            {
              title: "Karaciğerde depolama",
              text: "İnsülin karaciğere glukoz üretmeyi durdurmasını ve fazla glukozu **glikojen** olarak depolamasını söyler. Depolar dolduğunda fazla glukoz yağa (trigliserit) çevrilir."
            },
            {
              title: "Yağ depolama",
              text: "İnsülin yağ hücrelerinde yağ yıkımını (lipoliz) frenler ve yağ depolanmasını teşvik eder. Bu nedenle insülinin sürekli yüksek olması yağ yakımını zorlaştırır."
            },
            {
              title: "Dengeye dönüş",
              text: "Sağlıklı bir kişide kan şekeri yemekten sonra yükselir ve genellikle 2–3 saat içinde başlangıç düzeyine döner."
            }
          ]
        },
        {
          type: "h",
          text: "Açlıkta ne olur?"
        },
        {
          type: "p",
          text: "Gece uykusunda veya öğünler arasında kan şekeri düşmeye başlayınca insülin azalır, glukagon artar. Glukagon karaciğere iki şey yaptırır: depolanmış glikojeni parçalayıp glukoz olarak kana vermek (**glikojenoliz**) ve amino asit, laktat ve gliserol gibi maddelerden yeni glukoz üretmek (**glukoneogenez**). Aynı zamanda yağ hücrelerinden yağ asitleri serbest bırakılır ve kaslar enerji için daha çok yağ kullanmaya başlar. Uzun açlıkta karaciğer yağ asitlerinden **keton cisimleri** üretir; beyin bunları da yakıt olarak kullanabilir."
        },
        {
          type: "p",
          text: "Bu dengeye katılan başka hormonlar da vardır: **kortizol, adrenalin ve büyüme hormonu** kan şekerini yükseltici yönde etki eder. Bu yüzden kronik stres, uykusuzluk ve kortizon içeren ilaçlar kan şekerini yükseltebilir. Sabah uyanmadan önce kortizol ve büyüme hormonunun artmasıyla kan şekerinin hafifçe yükselmesine **şafak fenomeni** denir."
        },
        {
          type: "callout",
          tone: "warn",
          title: "Hipoglisemi: sınıflama ve tuzaklar",
          text: "Düzey 1: < 70 mg/dL; düzey 2: < 54 mg/dL (klinik olarak anlamlı); düzey 3: bilinç değişikliği nedeniyle başkasının yardımına ihtiyaç. Risk insülin ve sülfonilüre kullananlarda yoğunlaşır; metformin, SGLT2 inhibitörü, DPP-4 inhibitörü ve GLP-1 agonisti tek başına nadiren hipoglisemi yapar. **Beta blokerler** adrenerjik uyarı belirtilerini (çarpıntı, titreme) maskeler; terleme korunur. Tekrarlayan hipoglisemi **farkındalık kaybına** yol açar: yaşlıda ilk bulgu düşme, konfüzyon veya gece kâbusu olabilir. Diyabeti olmayan birinde hipoglisemi düşünmek için **Whipple üçlüsü** gerekir (belirti + belgelenmiş düşük glukoz + glukozla düzelme); ardından insülinoma, bariatrik cerrahi sonrası hipoglisemi, gizli sülfonilüre kullanımı, adrenal yetmezlik ve alkol araştırılır."
        },
        {
          type: "priority",
          title: "Hipoglisemi yönetim sırası",
          items: [
            {
              title: "Bilinci açıksa 15 g hızlı karbonhidrat, 15 dk sonra yeniden ölç",
              why: "“15-15 kuralı”: 3–4 tablet glukoz veya 150 mL meyve suyu; çikolata gibi yağlı besinler emilimi yavaşlatır."
            },
            {
              title: "Bilinç bozuksa ağızdan verme; glukagon veya IV glukoz",
              why: "Aspirasyon riski; yakınlara glukagon (intranazal veya enjeksiyon) kullanımı öğretilir."
            },
            {
              title: "Düzeldikten sonra uzun etkili karbonhidrat ve gözlem",
              why: "Sülfonilüre ve uzun etkili insüline bağlı hipoglisemi saatler içinde tekrarlar; yaşlıda yatırarak izlem gerekebilir."
            },
            {
              title: "Nedeni bul",
              why: "Öğün atlama, egzersiz, alkol, böbrek işlevinde düşme, ilaç etkileşimi veya doz hatası."
            },
            {
              title: "Rejimi değiştir",
              why: "Hipoglisemiye yol açan ilacın dozu azaltılır veya düşük riskli bir ajanla değiştirilir; hedef HbA1c gevşetilir."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi",
          text: "Güçlü kanıt: İnsülin ve glukagonun etkileri, GLUT4 aracılı glukoz alımı, inkretin sistemi ve stres hormonlarının kan şekerini yükseltmesi temel fizyolojidir. Güçlü kanıt: Kas kasılmasının insülinden bağımsız olarak da GLUT4'ü zara taşıdığı; bu, egzersizin kan şekeri üzerindeki etkisinin önemli bir mekanizmasıdır."
        }
      ],
      pearls: [
        "Beta bloker hipogliseminin çarpıntı ve titremesini gizler, terlemeyi gizlemez: “nedensiz terleme” sorun.",
        "Sülfonilüre hipoglisemisi düzeldikten sonra saatler içinde tekrarlar; yaşlıda glukoz düzelince taburcu etmeyin.",
        "Diyabeti olmayanda hipoglisemi için önce Whipple üçlüsü; sonra insülinoma, bariatrik cerrahi, gizli sülfonilüre, adrenal yetmezlik.",
        "Hipoglisemide çikolata değil glukoz: yağ emilimi geciktirir. 15 g, 15 dakika, tekrar ölç.",
        "Kortizol, adrenalin ve büyüme hormonu glukozu yükseltir: steroid, stres ve uykusuzluk hiperglisemi nedenidir."
      ],
      quiz: [
        {
          q: "Kronik stres ve uykusuzluğun kan şekerini yükseltebilmesinin nedeni nedir?",
          options: [
            "İnsülini artırmaları",
            "Kortizol ve adrenalin gibi kan şekerini yükselten hormonları artırmaları",
            "Bağırsak emilimini durdurmaları",
            "Kas kütlesini artırmaları"
          ],
          answer: 1,
          explain: "Kortizol ve adrenalin karaciğerde glukoz üretimini artırır ve insülinin etkisini azaltır. Bu, stres yönetimi ve uykunun metabolik sağlık için neden önemli olduğunu açıklar."
        },
        {
          q: "Bisoprolol ve gliklazid kullanan 74 yaşında erkek, gece terleyerek ve konfüze uyanıyor; sabah glukozu 58 mg/dL. Çarpıntı tarif etmiyor. En doğru yorum hangisidir?",
          options: [
            "Çarpıntı olmadığı için hipoglisemi olamaz",
            "Beta bloker adrenerjik belirtileri maskeler; tekrarlayan gece hipoglisemisi ve farkındalık kaybı olasıdır, sülfonilüre azaltılmalı veya değiştirilmelidir",
            "Gece terlemesi yalnızca enfeksiyon belirtisidir",
            "Akşam yemeğini atlaması önerilmelidir"
          ],
          answer: 1,
          explain: "Beta blokerler titreme ve çarpıntıyı baskılar; terleme kolinerjik olduğu için korunur. Yaşlıda sülfonilüre en sık ciddi hipoglisemi nedenidir; düşük riskli ajana geçiş ve hedefin gevşetilmesi gerekir."
        },
        {
          q: "Diyabeti olmayan, 3 yıl önce Roux-en-Y gastrik bypass geçirmiş 38 yaşında kadın, yemekten 1–3 saat sonra titreme, terleme ve bir kez bayılma tarifliyor. Belgelenmiş glukoz 48 mg/dL ve glukozla düzeliyor. En olası mekanizma hangisidir?",
          options: [
            "Reaktif “adrenal yorgunluk”",
            "Bariatrik cerrahi sonrası hiperinsülinemik hipoglisemi (hızlı emilim ve aşırı inkretin/insülin yanıtı)",
            "Tip 1 diyabet",
            "Hipotiroidi"
          ],
          answer: 1,
          explain: "Whipple üçlüsü tamamlanmış. Bypass sonrası glukoz hızlı emilir, GLP-1 ve insülin aşırı yükselir, geç hipoglisemi gelişir. Tedavi küçük, düşük glisemik yüklü ve proteinli öğünlerle başlar; ağır olgularda ilaç ve uzman değerlendirmesi gerekir."
        },
        {
          type: "order",
          q: "İnsülin kullanan bir hastada hipoglisemi yönetiminin sırasını kurun.",
          items: [
            "Bilinç açıksa 15 g hızlı karbonhidrat ver",
            "15 dakika sonra glukozu yeniden ölç",
            "Düzeldiyse uzun etkili karbonhidrat ve gözlem",
            "Tetikleyiciyi bul (öğün, egzersiz, alkol, böbrek işlevi)",
            "Rejimi ve hedefi yeniden düzenle"
          ],
          explain: "Önce glukozu güvenle yükseltmek, sonra yanıtı doğrulamak, sonra tekrarı önlemek, en son nedeni ve tedavi planını düzeltmek. Bilinç bozuksa ağızdan verilmez; glukagon kullanılır."
        }
      ]
    },
    {
      id: "m08-l2",
      title: "İnsülin Direnci: Hücrede Ne Oluyor?",
      minutes: 25,
      scene: "glucose",
      sceneState: "resistant",
      sceneCaption: "Ne görüyorsunuz: İnsüline dirençli bir hücre. Çok sayıda insülin molekülü olmasına rağmen reseptör sinyalinin zayıf kaldığına, daha az GLUT4 kapısının açıldığına ve glukozun hücre dışında biriktiğine dikkat edin.",
      blocks: [
        {
          type: "p",
          text: "**İnsülin direnci**, hedef dokuların insüline azalmış yanıtıdır; beta hücreleri daha fazla insülin salgılayarak yıllarca normoglisemiyi korur. Bu yüzden açlık glukozu ve HbA1c geç bozulur; erken ipuçları bel çevresi, TG/HDL, karaciğer yağlanması ve klinik bulgulardır."
        },
        {
          type: "h",
          text: "Hücre düzeyinde mekanizma"
        },
        {
          type: "p",
          text: "İnsülin reseptörüne bağlandığında hücre içinde bir “sinyal bayrak yarışı” başlar: Reseptör, IRS (insülin reseptör substratı) proteinlerini işaretler, onlar PI3K ve Akt adlı enzimleri harekete geçirir ve sonunda GLUT4 kapıları zara taşınır. İnsülin direncinde bu bayrak yarışının çeşitli halkalarında aksama olur. Başlıca nedenler şunlardır:"
        },
        {
          type: "list",
          items: [
            "**Hücre içi yağ birikimi (ektopik yağ):** Kas ve karaciğer hücrelerinde biriken diaçilgliserol ve seramid gibi yağ türevleri, sinyal zincirini doğrudan bozabilir. Yağın nerede depolandığı, ne kadar olduğundan bile önemli olabilir.",
            "**İltihap:** Viseral yağdan salgılanan TNF-alfa ve IL-6 gibi sitokinler (Modül 6), IRS proteinlerini “yanlış yerden” işaretleyerek sinyali zayıflatır.",
            "**Mitokondriyal aşırı yük:** Hareketsizlik ve sürekli fazla enerji alımıyla mitokondriler aşırı yüklenir, oksidatif stres artar (Modül 5).",
            "**Hareketsizlik:** Kullanılmayan kaslar glukoz depolama kapasitesini kaybeder. Kas, vücudun en büyük glukoz deposudur; kas kaybı (sarkopeni) insülin direncini artırır.",
            "**Uyku eksikliği ve kronik stres:** Birkaç gecelik uyku kısıtlamasının bile sağlıklı gençlerde insülin duyarlılığını ölçülebilir biçimde azaltabildiği gösterilmiştir.",
            "**Genetik ve etnik yatkınlık, yaş, bazı ilaçlar** (kortikosteroidler, bazı antipsikotikler ve bazı diüretikler gibi) ve hormonal durumlar (PCOS, menopoz, gebelik)."
          ]
        },
        {
          type: "h",
          text: "Seçici insülin direnci: Bir paradoks"
        },
        {
          type: "p",
          text: "İnsülin direnci her yolda aynı değildir. Karaciğerde insülin, glukoz üretimini durdurma görevini artık iyi yapamaz; ama yağ yapımını uyarma görevini yapmaya devam eder. Sonuç: Hem kan şekeri yükselir hem de karaciğerde yağ yapımı ve trigliserit üretimi artar. Bu **seçici insülin direnci**, insülin direnci olan kişilerde neden hem yüksek trigliserit hem de yağlı karaciğerin sık görüldüğünü açıklar."
        },
        {
          type: "h",
          text: "Yıllara yayılan bir süreç"
        },
        {
          type: "steps",
          items: [
            {
              title: "Evre 1: Sessiz direnç",
              text: "Hücreler insüline daha az duyarlıdır; pankreas daha fazla insülin salgılayarak telafi eder. Açlık kan şekeri ve HbA1c normaldir; açlık insülini yüksek olabilir. Bel çevresi artmaya, trigliserit yükselmeye, HDL düşmeye başlayabilir."
            },
            {
              title: "Evre 2: Yemek sonrası bozulma",
              text: "Pankreasın hızlı ilk insülin dalgası zayıflar. Yemekten sonra kan şekeri daha yüksek çıkar ve daha geç iner. OGTT'de bozulmuş glukoz toleransı saptanabilir."
            },
            {
              title: "Evre 3: Prediyabet",
              text: "Açlık kan şekeri ve/veya HbA1c tanı eşiklerinin altında ama normalin üzerindedir. Beta hücre işlevi belirgin biçimde azalmaya başlamıştır."
            },
            {
              title: "Evre 4: Tip 2 diyabet",
              text: "Pankreas artık direnci telafi edemez; kan şekeri tanı eşiklerini aşar. Tanı konduğunda beta hücre işlevinin önemli bir kısmının zaten kaybedilmiş olduğu düşünülmektedir."
            }
          ]
        },
        {
          type: "callout",
          tone: "tip",
          title: "Umut verici haber",
          text: "Bu süreç geri döndürülebilir ve en çok erken evrelerde etkilenebilir. Amerika'da yapılan büyük Diyabet Önleme Programı (DPP) çalışmasında, prediyabeti olan kişilerde yoğun yaşam tarzı programı (vücut ağırlığının yaklaşık yüzde 7'sini kaybetmek ve haftada 150 dakika hareket) diyabete geçiş riskini yaklaşık yüzde 58 azaltmıştır; metformin ise yaklaşık yüzde 31 azaltmıştır. Ayrıca İngiltere'deki DiRECT çalışmasında, yakın zamanda tip 2 diyabet tanısı alan ve belirgin kilo veren kişilerin önemli bir kısmında diyabetin ilaçsız remisyona girdiği gösterilmiştir."
        },
        {
          type: "callout",
          tone: "info",
          title: "Kimi tarayalım?",
          text: "ADA: 35 yaş üstü herkes 3 yılda bir. Daha erken ve sık tarama: BKİ ≥ 25 kg/m² (Asya kökenlilerde ≥ 23) + bir risk etkeni (birinci derece akrabada diyabet, hipertansiyon, HDL < 35 veya TG > 250 mg/dL, hareketsizlik, akantozis, KVH); gebelik diyabeti öyküsü (en az 3 yılda bir, ömür boyu); PCOS; prediyabet (yılda bir); antipsikotik, uzun süreli steroid, HIV tedavisi alanlar. Çocuk ve ergende fazla kilo + risk etkeni varsa 10 yaş veya puberte sonrası tarama başlar."
        },
        {
          type: "priority",
          title: "Prediyabette müdahale sırası",
          items: [
            {
              title: "Tanıyı doğrula ve eşlik eden riskleri say",
              why: "İkinci test veya tekrar; tansiyon, lipid, MASLD, OSA ve sigara aynı vizitte değerlendirilir."
            },
            {
              title: "Yapılandırılmış yaşam tarzı programı",
              why: "DPP: %7 kilo kaybı + 150 dk/hafta aktivite diyabete geçişi yaklaşık %58 azalttı; en güçlü kanıtlı müdahaledir."
            },
            {
              title: "Kas kütlesini hedefle",
              why: "Kas glukoz deposudur; kuvvet antrenmanı ve yeterli protein özellikle 50 yaş üstünde önceliklidir."
            },
            {
              title: "Uyku ve sirkadiyen düzen",
              why: "Kısa uyku ve gece yemesi insülin duyarlılığını düşürür; vardiyalı çalışanda öğün zamanlaması planlanır."
            },
            {
              title: "Yüksek riskte metformin",
              why: "BKİ ≥ 35, 60 yaş altı, gebelik diyabeti öyküsü veya ilerleyen glukozda ADA metformini önerir; B12 izlenir."
            }
          ]
        },
        {
          type: "h",
          text: "İnsülin direncini düşündüren işaretler"
        },
        {
          type: "table",
          head: ["İşaret", "Neyi düşündürür?", "Not"],
          rows: [
            ["Artan bel çevresi", "Viseral yağ birikimi", "Kilo normal olsa bile önemli"],
            [
              "Yüksek trigliserit, düşük HDL",
              "Karaciğerde seçici insülin direnci",
              "Basit lipit testiyle görülebilir"
            ],
            [
              "Akantozis nigrikans",
              "Boyun, koltuk altı gibi bölgelerde koyu, kadifemsi deri",
              "Yüksek insülinin deri bulgusu"
            ],
            [
              "Deri etleri (akrokordon)",
              "Boyun ve koltuk altında küçük deri çıkıntıları",
              "Özgül değildir"
            ],
            [
              "Yemek sonrası belirgin uyuklama",
              "Kan şekeri dalgalanmaları olabilir",
              "Özgül değildir; birçok nedeni vardır"
            ],
            [
              "Yağlı karaciğer, yüksek tansiyon, PCOS",
              "Metabolik sendromun eşlikçileri",
              "Birlikte görülme eğilimindedir"
            ]
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi",
          text: "Güçlü kanıt: İnsülin direncinin tip 2 diyabet, kalp-damar hastalığı ve yağlı karaciğerle ilişkisi; yaşam tarzı değişikliğinin prediyabetten diyabete geçişi önlemesi (DPP ve benzeri randomize çalışmalar). Orta düzey kanıt: Ektopik yağ ve seramidlerin hücre içi mekanizmadaki rolü (insan ve hayvan çalışmaları). Zayıf veya tartışmalı: “İnsülin direnci her türlü belirtinin nedenidir” şeklindeki genellemeler; yorgunluk, şişkinlik veya tatlı isteği gibi özgül olmayan belirtiler tek başına insülin direnci tanısı koydurmaz."
        }
      ],
      pearls: [
        "Gebelik diyabeti öyküsü olan kadın, kilosu normal olsa bile ömür boyu en az 3 yılda bir taranır.",
        "TG/HDL > 3 ve bel/boy > 0,5: açlık glukozu normalken bile insülin direncinin en ucuz iki ipucu.",
        "Akantozis nigrikans gençte hiperinsülinemi; yaşlıda yeni ve hızlı yayılıyorsa mide kanseri gibi maligniteyi düşünün.",
        "DPP: yaşam tarzı %58, metformin %31 azalttı; 60 yaş üstünde yaşam tarzının etkisi daha da belirgindi.",
        "Seçici hepatik insülin direnci: glukoz üretimi durmaz, yağ yapımı sürer. Yüksek TG + yağlı karaciğer bu yüzden birlikte gelir."
      ],
      quiz: [
        {
          q: "“Seçici insülin direnci” neyi açıklar?",
          options: [
            "Neden bazı kişilerin hiç kilo almadığını",
            "İnsülin direnci olan kişilerde neden hem yüksek kan şekeri hem de yüksek trigliserit ve yağlı karaciğerin birlikte görüldüğünü",
            "Neden insülinin hiç salgılanmadığını",
            "Neden tip 1 diyabetin geliştiğini"
          ],
          answer: 1,
          explain: "Karaciğerde insülinin glukoz üretimini durdurma etkisi azalırken yağ yapımını uyarma etkisi sürer. Sonuçta kan şekeri, trigliserit ve karaciğer yağı birlikte artar."
        },
        {
          q: "Boyun ve koltuk altında koyu, kadifemsi deri değişikliği (akantozis nigrikans) neyi düşündürebilir?",
          options: [
            "Güneş yanığı",
            "Kan insülin düzeyinin yüksekliği ve insülin direnci",
            "D vitamini fazlalığı",
            "Bir mantar enfeksiyonu (kesin olarak)"
          ],
          answer: 1,
          explain: "Akantozis nigrikans yüksek insülinin keratinosit ve fibroblastlar üzerindeki IGF-1 benzeri etkisiyle oluşur. Gençte insülin direncinin görünür işaretidir; ileri yaşta ani başlayıp hızla yayılıyorsa paraneoplastik (özellikle gastrik adenokarsinom) olabilir."
        },
        {
          q: "BKİ 24, bel çevresi 96 cm, TG 230 mg/dL, HDL 38 mg/dL, açlık glukozu 94 mg/dL olan 42 yaşında erkek için en doğru yorum hangisidir?",
          options: [
            "Glukoz normal, metabolik risk yok",
            "Açlık glukozu henüz normal olsa da viseral adipozite ve aterojenik dislipidemi insülin direncini düşündürür; HbA1c, karaciğer değerlendirmesi ve yaşam tarzı müdahalesi uygundur",
            "Kesin tip 2 diyabet",
            "Yalnızca statin başlanmalı"
          ],
          answer: 1,
          explain: "Erken evrede hiperinsülinemi normoglisemiyi korur. Bel çevresi ve TG/HDL oranı (yaklaşık 6) bu sessiz evreyi yakalar."
        },
        {
          q: "Boynunda ve koltuk altında 3 ayda hızla yayılan akantozis nigrikans, 8 kg kilo kaybı ve erken doyma tarifleyen 67 yaşında erkek. En öncelikli adım hangisidir?",
          options: [
            "İnsülin direnci diyeti",
            "Paraneoplastik akantozis şüphesiyle üst gastrointestinal endoskopi dahil malignite araştırması",
            "Topikal krem ile izlem",
            "HOMA-IR ölçmek"
          ],
          answer: 1,
          explain: "İleri yaşta ani, yaygın ve kilo kaybıyla birlikte akantozis maligniteye eşlik edebilir; en sık gastrik adenokarsinom. Kilo kaybı ve erken doyma kırmızı bayraktır."
        },
        {
          q: "Gebelik diyabeti öyküsü olan, doğumdan 4 yıl sonra HbA1c %6,0, BKİ 29 olan 36 yaşında kadın için kanıta en uygun yaklaşım hangisidir?",
          options: [
            "Yalnızca 5 yıl sonra yeniden ölçüm",
            "Yoğun yaşam tarzı programı; metformin de bu grupta özellikle etkili bulunduğu için eklenmesi düşünülebilir; yıllık tarama",
            "Hemen insülin",
            "Glutensiz diyet"
          ],
          answer: 1,
          explain: "DPP alt analizinde gebelik diyabeti öyküsü olan kadınlarda metformin ve yaşam tarzı diyabete geçişi benzer ölçüde (yaklaşık yarı yarıya) azalttı. Prediyabette yıllık izlem önerilir."
        },
        {
          type: "order",
          q: "Yeni tanı prediyabetli hastada müdahale sırasını kurun.",
          items: [
            "Tanıyı doğrulamak ve eşlik eden riskleri değerlendirmek",
            "Yapılandırılmış yaşam tarzı programı başlatmak",
            "Kuvvet antrenmanı ve protein ile kas kütlesini hedeflemek",
            "Uyku ve öğün zamanlamasını düzenlemek",
            "Yüksek risk ölçütleri varsa metformin eklemek"
          ],
          explain: "Doğru tanı ve risk profili olmadan plan kurulmaz. Yaşam tarzı en güçlü kanıta sahiptir; kas ve uyku bu etkiyi büyütür. Metformin yüksek riskli alt gruplarda eklenir, yaşam tarzının yerine geçmez."
        }
      ]
    },
    {
      id: "m08-l3",
      title: "Ölçmek ve Tanımak: Tanı Değerleri, Metabolik Sendrom ve Göstergeler",
      minutes: 25,
      scene: "body",
      sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Tüm vücut. Metabolik sendromun bel bölgesi (viseral yağ), damarlar (tansiyon), karaciğer ve pankreas gibi birçok sistemi birlikte ilgilendirdiğini hatırlamak için modeldeki bu bölgelere bakın.",
      blocks: [
        {
          type: "p",
          text: "Bu ders standart tanı değerlerini, HbA1c'nin yanıltıcı olduğu durumları, metabolik sendromu ve insülin direncini tahmin eden yardımcı göstergeleri ele alır. Hedef doğru testi doğru hastada seçmektir."
        },
        {
          type: "h",
          text: "Prediyabet ve tip 2 diyabet tanı değerleri"
        },
        {
          type: "p",
          text: "Aşağıdaki değerler Amerikan Diyabet Derneği (ADA) tarafından kullanılan ve Türkiye Endokrinoloji ve Metabolizma Derneği (TEMD) kılavuzlarıyla da büyük ölçüde uyumlu standart değerlerdir. Belirti olmayan durumlarda diyabet tanısı için genellikle anormal sonucun tekrar edilmesi veya iki farklı testle doğrulanması gerekir."
        },
        {
          type: "table",
          head: ["Test", "Normal", "Prediyabet", "Diyabet"],
          rows: [
            [
              "Açlık plazma glukozu (en az 8 saat açlık)",
              "100 mg/dL altı",
              "100–125 mg/dL (bozulmuş açlık glukozu)",
              "126 mg/dL ve üzeri"
            ],
            ["HbA1c", "Yüzde 5,7 altı", "Yüzde 5,7–6,4", "Yüzde 6,5 ve üzeri"],
            [
              "OGTT 2. saat glukozu (75 g glukoz)",
              "140 mg/dL altı",
              "140–199 mg/dL (bozulmuş glukoz toleransı)",
              "200 mg/dL ve üzeri"
            ],
            ["Rastgele plazma glukozu", "—", "—", "200 mg/dL ve üzeri + klasik belirtiler"]
          ]
        },
        {
          type: "p",
          text: "DSÖ bozulmuş açlık glukozu alt sınırını 110 mg/dL kabul eder. Belirtisiz hastada tanı için iki anormal sonuç gerekir (aynı örnekte iki farklı test veya iki ayrı örnekte aynı test). Klasik semptomlar (poliüri, polidipsi, kilo kaybı) + rastgele glukoz ≥ 200 mg/dL tek başına tanı koydurur; bu tabloda zayıf veya genç hastada ketoz ve tip 1 diyabet aynı gün düşünülür."
        },
        {
          type: "h",
          text: "HbA1c'yi anlamak"
        },
        {
          type: "p",
          text: "**HbA1c** son 2–3 ayın ortalama glukozunu yansıtır ama eritrosit ömrüne ve hemoglobin yapısına bağlıdır. **Yalancı yüksek:** demir veya B12 eksikliği (yaşlı eritrosit birikimi), splenektomi. **Yalancı düşük:** hemoliz, akut kan kaybı, yakın transfüzyon, demir/B12/EPO tedavisi başlangıcı, gebelik (2. ve 3. trimester), ileri KBH ve diyaliz, dapson. **Hemoglobin varyantları** (talasemi, HbS, HbC; Akdeniz ve Çukurova'da sık) yönteme göre her iki yönde sapma yapar. Bu durumlarda açlık glukozu, OGTT, fruktozamin veya CGM'den hesaplanan glukoz yönetim göstergesi (GMI) kullanılır."
        },
        {
          type: "callout",
          tone: "info",
          title: "Her diyabet tip 2 değildir: LADA ve MODY ipuçları",
          text: "**LADA** (erişkinde latent otoimmün diyabet): zayıf veya normal kilolu erişkin, otoimmün hastalık öyküsü, oral ajanlara hızla kaybolan yanıt, kilo kaybı. GAD antikoru ve C-peptid istenir; insülin ihtiyacı erken gelir, sülfonilüreden kaçınılır. **MODY**: 25 yaş altında başlangıç, üç kuşakta otozomal dominant öykü, obezite ve insülin direnci bulgusu yok, C-peptid korunmuş. HNF1A-MODY sülfonilüreye çok duyarlıdır; GCK-MODY'de hafif sabit açlık hiperglisemisi tedavi gerektirmez. Genetik test tedaviyi değiştirir."
        },
        {
          type: "priority",
          title: "Glukoz bozukluğunda tanısal sıra",
          items: [
            {
              title: "Akut tehlikeyi ayır",
              why: "Semptomlu hiperglisemide keton ve bikarbonat: DKA ve HHS aynı gün tedavi gerektirir."
            },
            {
              title: "Tanıyı iki testle doğrula",
              why: "Belirtisiz hastada tek değerle etiket konmaz."
            },
            {
              title: "HbA1c'nin güvenilirliğini sorgula",
              why: "Anemi, KBH, hemoglobinopati, gebelik varsa glukoz temelli testlere geç."
            },
            {
              title: "Diyabet tipini düşün",
              why: "Zayıf, genç, otoimmün öykülü veya güçlü aile öyküsü olan hastada GAD antikoru, C-peptid veya MODY değerlendirmesi."
            },
            {
              title: "Eşlik eden riskleri ölç",
              why: "Tansiyon, lipid, idrar albümin/kreatinin oranı, eGFR, FIB-4, göz ve ayak muayenesi."
            }
          ]
        },
        {
          type: "h",
          text: "Metabolik sendrom ölçütleri"
        },
        {
          type: "p",
          text: "**Metabolik sendrom**, kalp-damar hastalığı ve tip 2 diyabet riskini artıran bir risk etkenleri kümesidir. Uluslararası kuruluşların 2009'da uzlaştığı “uyumlaştırılmış” tanıma göre aşağıdaki beş ölçütten **en az üçünün** bulunması metabolik sendrom olarak tanımlanır:"
        },
        {
          type: "table",
          head: ["Ölçüt", "Eşik değer"],
          rows: [
            [
              "Bel çevresi",
              "Topluma özgü eşikler (ör. IDF Avrupa kökenliler için erkek 94 cm, kadın 80 cm ve üzeri; ABD ATP III için erkek 102 cm, kadın 88 cm ve üzeri)"
            ],
            ["Trigliserit", "150 mg/dL ve üzeri (veya tedavi altında)"],
            ["HDL kolesterol", "Erkekte 40 mg/dL, kadında 50 mg/dL altı (veya tedavi altında)"],
            ["Kan basıncı", "Sistolik 130 ve/veya diyastolik 85 mmHg ve üzeri (veya tedavi altında)"],
            ["Açlık kan şekeri", "100 mg/dL ve üzeri (veya tedavi altında)"]
          ]
        },
        {
          type: "callout",
          tone: "info",
          title: "Türkiye için bel çevresi",
          text: "Bel çevresi eşikleri etnik kökene göre farklılık gösterir. Türk toplumunda yapılan çalışmalar (örneğin TEKHARF) uluslararası eşiklerden biraz farklı değerler önermiştir ve tek bir uzlaşı yoktur. Bu nedenle bel çevresini tek başına bir “geçti/kaldı” sınavı gibi değil, zaman içindeki değişimi ve diğer bulgularla birlikte değerlendirmek daha anlamlıdır. Basit bir pratik hedef olarak bel/boy oranının 0,5'in altında tutulması sıklıkla önerilir."
        },
        {
          type: "h",
          text: "İnsülin direncini tahmin eden yardımcı göstergeler"
        },
        {
          type: "steps",
          items: [
            {
              title: "HOMA-IR",
              text: "Açlık insülini (µU/mL) ile açlık glukozunun (mg/dL) çarpımının 405'e bölünmesiyle hesaplanır. Örneğin açlık insülini 12 ve glukozu 95 ise: 12 × 95 ÷ 405 ≈ 2,8. Değer yükseldikçe insülin direnci olasılığı artar. Türkiye'de pratikte sıklıkla 2,5 veya 2,7 civarında eşikler kullanılsa da evrensel olarak kabul edilmiş bir eşik yoktur."
            },
            {
              title: "Trigliserit/HDL oranı",
              text: "Her iki değer mg/dL olarak alındığında oranın yaklaşık 3'ün üzerinde olması, bazı toplumlarda insülin direnciyle ilişkili bulunmuştur. Rutin lipit testinden hesaplanabildiği için pratik bir ipucudur; ancak eşik değerler etnik kökene ve cinsiyete göre değişir."
            },
            {
              title: "Bel çevresi ve bel/boy oranı",
              text: "Viseral yağın en basit göstergeleridir. Normal kilolu ama bel çevresi geniş olan kişilerde (bazen “normal kilolu obezite” denir) metabolik risk gözden kaçabilir."
            },
            {
              title: "Açlık insülini",
              text: "Tek başına bir gösterge olarak da kullanılır; ancak laboratuvarlar arası farklılıklar büyüktür."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: HOMA-IR ve benzeri göstergeler",
          text: "Güçlü kanıt: Açlık glukozu, HbA1c ve OGTT standart, doğrulanmış tanı testleridir. Orta düzey kanıt: HOMA-IR araştırmalarda insülin direncini tahmin etmede yararlıdır ve risk değerlendirmesine katkı sağlayabilir. Sınırlılıklar: İnsülin ölçüm yöntemleri laboratuvarlar arasında standartlaştırılmamıştır; aynı kan örneği farklı laboratuvarlarda farklı insülin değeri verebilir. HOMA-IR için evrensel bir eşik yoktur ve uluslararası diyabet kılavuzları onu tanı aracı olarak önermez. Yalnızca HOMA-IR değerine bakarak “insülin direnci tanısı” koymak veya ilaç başlamak doğru değildir. Benzer şekilde bazı uygulamalarda önerilen çok dar “optimal” açlık glukozu veya insülin aralıkları uzlaşıya dayanmaz."
        },
        {
          type: "case",
          title: "Kısa örnek",
          text: "52 yaşında kadın (kurgusal): açlık glukozu 104 mg/dL, HbA1c %5,9, TG 190, HDL 44 mg/dL, TA 134/86 mmHg, bel 96 cm. Prediyabet + metabolik sendromun beş ölçütü; TG/HDL yaklaşık 4,3. Bu hastada sırada FIB-4, uyku apnesi taraması ve kardiyovasküler risk hesabı vardır; HOMA-IR ölçmek yönetimi değiştirmez."
        }
      ],
      pearls: [
        "Demir eksikliği HbA1c'yi yalancı yükseltir; demir tedavisi başlayınca birkaç hafta yalancı düşürür.",
        "Talasemi taşıyıcısında HbA1c'ye güvenmeden önce laboratuvar yöntemini sorun; gerekirse OGTT veya fruktozamin.",
        "Zayıf erişkinde hızla bozulan diyabet: GAD antikoru ve C-peptid. LADA'da sülfonilüre beta hücresini hızla tüketir.",
        "HbA1c %6,5 sınırında “prediyabet” diye izlenen gençte üç kuşak öykü varsa MODY; tedavi tümüyle değişir.",
        "HOMA-IR araştırma aracıdır: insülin ölçümleri standart değil, evrensel eşik yok, kılavuzlar tanıda kullanmaz."
      ],
      quiz: [
        {
          q: "Açlık kan şekeri 112 mg/dL ve HbA1c yüzde 6,0 olan biri hangi kategoridedir?",
          options: ["Normal", "Prediyabet", "Kesin tip 2 diyabet", "Hipoglisemi"],
          answer: 1,
          explain: "Açlık glukozu 100–125 mg/dL ve HbA1c yüzde 5,7–6,4 aralığı prediyabet olarak kabul edilir. Bu evre yaşam tarzı müdahalesinin en etkili olduğu dönemdir."
        },
        {
          q: "HOMA-IR hakkında en dürüst ifade hangisidir?",
          options: [
            "İnsülin direncinin altın standart tanı testidir",
            "Yararlı bir tahmin aracıdır ama insülin ölçümleri standartlaştırılmamıştır, evrensel eşik yoktur ve tek başına tanı koydurmaz",
            "Hiçbir değeri yoktur",
            "Diyabet tanısı için kılavuzlarca önerilir"
          ],
          answer: 1,
          explain: "HOMA-IR araştırmalarda değerlidir ve klinikte ipucu verebilir; ancak diyabet kılavuzları tanı için açlık glukozu, HbA1c ve OGTT'yi kullanır."
        },
        {
          q: "Diyaliz öncesi KBH evre 4'te, EPO ve IV demir alan diyabetli hastada HbA1c %5,8, ama parmak ucu ölçümleri çoğu zaman 180–250 mg/dL. En doğru yorum hangisidir?",
          options: [
            "HbA1c doğrudur, ölçümler hatalı",
            "KBH ve EPO/demir tedavisi eritrosit ömrünü değiştirir ve HbA1c'yi yalancı düşürür; glukoz izlemi CGM veya fruktozaminle yapılmalıdır",
            "İlaçlar kesilmeli",
            "Hasta hipoglisemide"
          ],
          answer: 1,
          explain: "Yeni eritrosit yapımının hızlanması ve üremik değişiklikler HbA1c'yi düşük gösterir. ADA, ileri KBH'de CGM veya glukoz temelli göstergeleri önerir."
        },
        {
          q: "29 yaşında, BKİ 22, hipotiroidisi olan kadın 6 ay önce tip 2 diyabet tanısıyla metformin ve gliklazid almış; HbA1c %7,1'den %9,4'e yükselmiş, 4 kg vermiş. En uygun sonraki adım hangisidir?",
          options: [
            "Gliklazid dozunu artırmak",
            "GAD antikoru ve C-peptid ile LADA/tip 1 diyabet değerlendirmesi; insülin ihtiyacını değerlendirmek",
            "Düşük karbonhidratlı diyetle izlem",
            "Berberin eklemek"
          ],
          answer: 1,
          explain: "Zayıf, genç, otoimmün öyküsü olan ve oral tedaviye rağmen hızla bozulan hasta tip 2 profiline uymaz. LADA'da sülfonilüre beta hücre kaybını hızlandırabilir; erken insülin gerekir."
        },
        {
          q: "Hatay'da yaşayan, beta talasemi taşıyıcısı 45 yaşında erkekte HbA1c %5,4 ama açlık glukozu iki kez 131 ve 138 mg/dL. Tanı açısından doğru yaklaşım hangisidir?",
          options: [
            "HbA1c normal olduğu için diyabet yoktur",
            "İki ayrı açlık glukozu ≥ 126 mg/dL diyabet tanısı koydurur; hemoglobinopatide HbA1c yöntem bağımlıdır ve tek başına tanıyı dışlamaz",
            "OGTT yapılması kontrendikedir",
            "HOMA-IR ile karar verilir"
          ],
          answer: 1,
          explain: "Tanı için iki anormal glukoz değeri yeterlidir. Hemoglobin varyantlarında HbA1c sonucu yönteme göre sapabilir; izlemde de glukoz temelli göstergeler tercih edilir."
        }
      ]
    },
    {
      id: "m08-l4",
      title: "Viseral Yağ ve Yağlı Karaciğer (MASLD)",
      minutes: 30,
      scene: "body",
      sceneState: "liver",
      sceneCaption: "Ne görüyorsunuz: Karaciğer vurgulanmış insan figürü. Karaciğerin karın boşluğundaki konumuna ve viseral yağ dokusuna ne kadar yakın olduğuna dikkat edin; viseral yağdan gelen kan doğrudan karaciğere ulaşır.",
      blocks: [
        {
          type: "p",
          text: "Karaciğer yağlanması, son yıllarda dünyada en yaygın karaciğer hastalığı hâline gelmiştir. Yetişkinlerin yaklaşık dörtte birinden fazlasını etkilediği tahmin edilmektedir ve fazla kilolu, tip 2 diyabetli kişilerde bu oran çok daha yüksektir. Çoğu zaman hiçbir belirti vermez; genellikle başka bir nedenle yapılan ultrasonda ya da hafif yüksek karaciğer enzimleriyle fark edilir."
        },
        {
          type: "h",
          text: "Yeni adlandırma: NAFLD'den MASLD'ye"
        },
        {
          type: "p",
          text: "2023 yılında uluslararası karaciğer dernekleri hastalığın adını değiştirdi. Eskiden “alkolsüz yağlı karaciğer hastalığı” (**NAFLD**) denirdi; yeni adı **metabolik işlev bozukluğuyla ilişkili steatotik karaciğer hastalığı (MASLD)**'dir. Bu değişiklik, hastalığı “ne olmadığıyla” (alkol değil) değil, “ne olduğuyla” (metabolik bir hastalık) tanımlamayı amaçlar. Tanı için karaciğer yağlanmasının (steatoz) yanında en az bir kardiyometabolik risk etkeni (fazla kilo veya geniş bel çevresi, yüksek kan şekeri veya diyabet, yüksek tansiyon, yüksek trigliserit, düşük HDL) bulunması gerekir."
        },
        {
          type: "table",
          head: ["Terim", "Anlamı"],
          rows: [
            ["MASLD", "Metabolik risk etkeniyle birlikte karaciğer yağlanması (eski adı NAFLD)"],
            [
              "MASH",
              "Yağlanmaya iltihap ve hücre hasarının eşlik ettiği ilerleyici form (eski adı NASH)"
            ],
            [
              "MetALD",
              "Metabolik risk etkenleri ile orta düzeyde alkol tüketiminin bir arada olduğu durum"
            ],
            ["Fibroz ve siroz", "Uzun süreli hasarla gelişen yara dokusu; ileri evresi sirozdur"]
          ]
        },
        {
          type: "h",
          text: "Viseral yağ ve karaciğer: Doğrudan hat"
        },
        {
          type: "p",
          text: "Karaciğerin özel bir konumu vardır: Bağırsaklardan ve karın içi (viseral) yağ dokusundan gelen kan, **portal ven** aracılığıyla önce karaciğere ulaşır. Viseral yağ dokusu insüline dirençli olduğunda, yağ asitlerini ve iltihap sitokinlerini sürekli olarak bu yolla karaciğere gönderir. Karaciğere üç kaynaktan yağ yüklenir: viseral yağdan gelen yağ asitleri, besinlerle gelen yağ ve karaciğerin kendisinin şekerden yaptığı yağ (**de novo lipogenez**)."
        },
        {
          type: "callout",
          tone: "info",
          title: "Fruktozun özel rolü",
          text: "Sofra şekerinin yarısı ve yüksek fruktozlu mısır şurubunun önemli bir kısmı fruktozdur. Fruktoz büyük ölçüde karaciğerde işlenir ve fazlası karaciğerde yağa dönüşmeye çok yatkındır. Özellikle şekerli içecekler, karaciğer yağlanmasıyla güçlü biçimde ilişkilidir. Ancak bütün meyvedeki doğal fruktoz, lif ve su içeriği nedeniyle yavaş emilir ve normal miktarlarda tüketildiğinde aynı sorunu yaratmaz. Sorun meyve değil, eklenmiş şeker ve şekerli içeceklerdir."
        },
        {
          type: "h",
          text: "Neden önemli?"
        },
        {
          type: "list",
          items: [
            "MASLD'li kişilerin çoğunda hastalık basit yağlanma düzeyinde kalır; ancak bir kısmında MASH, fibroz ve siroza ilerleyebilir. Siroz, karaciğer yetmezliği ve karaciğer kanseri riski taşır.",
            "MASLD'li kişilerde en sık ölüm nedeni karaciğer hastalığı değil, **kalp-damar hastalığıdır**. Bu nedenle yağlı karaciğer saptanan birinde tüm kalp-damar risk etkenleri değerlendirilmelidir.",
            "MASLD, tip 2 diyabet riskini artırır; diyabet de MASLD'nin ilerlemesini hızlandırır."
          ]
        },
        {
          type: "h",
          text: "Değerlendirme nasıl yapılır?"
        },
        {
          type: "priority",
          title: "MASLD değerlendirme basamakları",
          items: [
            {
              title: "Saptama ve diğer nedenleri dışla",
              why: "Alkol (AUDIT-C), HBV/HCV, ilaçlar (amiodaron, metotreksat, tamoksifen, steroid), demir yüklenmesi, otoimmün hepatit; 40 yaş altında Wilson. Normal ALT yağlanmayı ve fibrozu dışlamaz."
            },
            {
              title: "FIB-4 hesapla",
              why: "Yaş, AST, ALT, trombosit; < 1,3 düşük risk (65 yaş üstünde < 2,0), 1,3–2,67 belirsiz, > 2,67 yüksek risk."
            },
            {
              title: "Belirsiz veya yüksekse elastografi",
              why: "Titreşim kontrollü geçici elastografi (VCTE) < 8 kPa düşük risk, > 12 kPa ileri fibroz olasılığı."
            },
            {
              title: "İleri fibrozda hepatoloji",
              why: "Siroz şüphesinde 6 ayda bir ultrason ile HCC ve varis taraması gerekir."
            },
            {
              title: "Kardiyovasküler riski tedavi et",
              why: "MASLD'de en sık ölüm nedeni KVH'dir; statin MASLD'de güvenlidir ve gereksiz yere kesilmez."
            }
          ]
        },
        {
          type: "h",
          text: "Tedavinin temeli: Kilo ve yaşam tarzı"
        },
        {
          type: "p",
          text: "MASLD tedavisinin temel taşı kilo kaybı ve yaşam tarzı değişikliğidir. Çalışmalar, fazla kilolu kişilerde vücut ağırlığının **yaklaşık yüzde 5'inin** kaybının karaciğer yağını azaltabildiğini, **yüzde 7–10'unun** iltihabı (MASH) belirgin biçimde iyileştirebildiğini ve **yüzde 10 ve üzerinin** fibrozda gerilemeyle ilişkili olabildiğini göstermiştir. Kilo vermeden de düzenli egzersizin karaciğer yağını azalttığı gösterilmiştir."
        },
        {
          type: "callout",
          tone: "info",
          title: "Zayıf ([[lean]]) MASLD",
          text: "BKİ < 25 kg/m² (Asya kökenlilerde < 23) olan hastaların bir kısmında da MASLD görülür. Ön plandaki etkenler: viseral adipozite (bel/boy > 0,5), PNPLA3 ve TM6SF2 gen varyantları, yüksek fruktoz/şekerli içecek tüketimi, sarkopeni ve hareketsizlik. Fibroz riski kilolu MASLD'den düşük değildir; aynı FIB-4 algoritması uygulanır. Bu hastada hedef %3–5 kilo kaybı, şekerli içeceklerin kesilmesi ve kuvvet antrenmanıdır."
        },
        {
          type: "bars",
          title: "Kilo kaybı miktarı ve karaciğerdeki beklenen yarar (yaklaşık, gözlemsel ve klinik çalışmalardan)",
          items: [
            {
              label: "Yüzde 3–5 kilo kaybı",
              value: 35,
              note: "Karaciğer yağında azalma"
            },
            {
              label: "Yüzde 7–10 kilo kaybı",
              value: 70,
              note: "İltihapta (MASH) belirgin iyileşme"
            },
            {
              label: "Yüzde 10 ve üzeri",
              value: 90,
              note: "Fibrozda gerileme olasılığı"
            }
          ]
        },
        {
          type: "list",
          items: [
            "**Beslenme:** Akdeniz tipi beslenme en çok önerilen örüntüdür. Şekerli içeceklerin ve eklenmiş şekerin azaltılması, rafine karbonhidratların yerine lifli besinlerin tercih edilmesi.",
            "**Alkol:** Yağlı karaciğerde alkolün azaltılması, ilerlemiş fibrozda ise tamamen bırakılması önerilir.",
            "**Kahve:** Gözlemsel çalışmalarda düzenli kahve tüketimi daha düşük fibroz riskiyle ilişkili bulunmuştur (orta düzey kanıt; şekersiz tüketim kastedilir).",
            "**Egzersiz:** Hem aerobik egzersiz hem de kuvvet çalışması karaciğer yağını azaltır.",
            "**İlaç tedavileri:** Son yıllarda bazı ülkelerde MASH için özel olarak onaylanmış ilaçlar ortaya çıkmıştır; GLP-1 temelli ilaçlar da araştırılmakta ve kullanılmaktadır. Bu tedaviler tamamen hekim kararıdır."
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: MASLD'de ilaç ve takviyeler",
          text: "Güçlü kanıt: %7–10 kilo kaybı MASH'i, ≥ %10 fibrozu iyileştirir; GLP-1 agonistleri (semaglutid) MASH çözülmesini artırır ve bazı ülkelerde fibrozlu MASH için onay almıştır; resmetirom (tiroid hormon beta reseptör agonisti) F2–F3 MASH için onaylanmıştır. Orta düzey kanıt: diyabeti olmayan, biyopsiyle MASH'li hastada E vitamini (günde 800 IU; PIVENS) ve pioglitazon; E vitamininin uzun süreli yüksek dozda hemorajik inme ve prostat kanseri sinyalleri vardır. Zayıf: silimarin (deve dikeni) ve diğer bitkiseller. Ticari “karaciğer detoks” ürünleri kanıtsızdır; yeşil çay ekstresi, kurkumin ve bazı vücut geliştirme ürünleri ilaç kaynaklı karaciğer hasarının bilinen nedenleridir."
        }
      ],
      pearls: [
        "ALT normal olabilir: MASLD'de fibroz riskini enzim değil FIB-4 ve elastografi belirler.",
        "FIB-4 < 1,3 ise fibroz olasılığı düşük; 65 yaş üstünde eşik 2,0'dır, yoksa yaşlılar gereksiz sevk edilir.",
        "MASLD hastası en sık kalpten ölür: statini karaciğer yüzünden kesmeyin, gerekirse başlayın.",
        "Zayıf MASLD'de fibroz riski hafife alınmaz; PNPLA3, şekerli içecek ve sarkopeniyi sorun.",
        "Günlük şekersiz kahve gözlemsel çalışmalarda daha az fibrozla ilişkili; şekerli içecek ise MASLD'nin en net diyet nedeni."
      ],
      quiz: [
        {
          q: "Viseral yağın karaciğeri özellikle etkilemesinin anatomik nedeni nedir?",
          options: [
            "Viseral yağın beyne bağlı olması",
            "Viseral yağdan gelen kanın portal ven ile doğrudan karaciğere ulaşması",
            "Karaciğerin yağ üretmemesi",
            "Viseral yağın deri altında olması"
          ],
          answer: 1,
          explain: "Portal dolaşım, karın içi organlardan ve viseral yağdan gelen kanı önce karaciğere taşır. Bu nedenle viseral yağın saldığı yağ asitleri ve sitokinler karaciğeri doğrudan etkiler."
        },
        {
          q: "MASLD'li fazla kilolu birinde karaciğer iltihabının belirgin iyileşmesi için çalışmalarda ilişkilendirilen yaklaşık kilo kaybı miktarı hangisidir?",
          options: ["Yüzde 1", "Yüzde 7–10", "Yüzde 30", "Hiç kilo kaybı gerekmez"],
          answer: 1,
          explain: "Yaklaşık yüzde 5 kilo kaybı yağlanmayı azaltır; yüzde 7–10 iltihapta belirgin iyileşme, yüzde 10 ve üzeri ise fibrozda gerileme ile ilişkilidir."
        },
        {
          q: "Tip 2 diyabetli, 58 yaşında kadında ultrasonda grade 2 yağlanma var; ALT 31, AST 34 U/L, trombosit 168.000/µL. FIB-4 yaklaşık 2,0. Bir sonraki en doğru adım hangisidir?",
          options: [
            "Enzimler normal, izlem gerekmez",
            "Belirsiz risk aralığı: elastografi (VCTE) ile fibroz değerlendirmesi",
            "Hemen karaciğer biyopsisi",
            "Karaciğer detoks kürü"
          ],
          answer: 1,
          explain: "FIB-4 1,3–2,67 arası belirsizdir; diyabet ileri fibroz riskini artırır. VCTE < 8 kPa ise birinci basamakta izlenir, > 12 kPa ise hepatolojiye sevk edilir."
        },
        {
          q: "MASLD tanılı, LDL 172 mg/dL olan 54 yaşında erkek “karaciğerim yağlı, statin karaciğere zarar verir” diyerek statini reddediyor. Doğru bilgi hangisidir?",
          options: [
            "Statin MASLD'de kontrendikedir",
            "Statinler MASLD ve kompanse sirozda güvenlidir; MASLD'de ölümün en sık nedeni kardiyovasküler hastalıktır",
            "Önce karaciğer tamamen düzelmeli",
            "Yalnızca omega-3 yeterlidir"
          ],
          answer: 1,
          explain: "Statinlerin MASLD'de güvenli olduğu ve kardiyovasküler olayları azalttığı gösterilmiştir; hafif transaminaz yüksekliği statini kesme gerekçesi değildir."
        },
        {
          type: "order",
          q: "Yağlı karaciğer saptanan hastada değerlendirme sırasını kurun.",
          items: [
            "Alkol, viral hepatit ve ilaç gibi diğer nedenleri dışlamak",
            "FIB-4 hesaplamak",
            "Belirsiz veya yüksek FIB-4'te elastografi yapmak",
            "İleri fibrozda hepatolojiye sevk etmek",
            "Kardiyovasküler riski ve metabolik eşlik edenleri tedavi etmek"
          ],
          explain: "Önce doğru tanı, sonra basit risk skoru, sonra hedefli görüntüleme ve uzman sevki. Kardiyovasküler risk yönetimi her basamakta paralel yürür; en son yazılması önemsiz olduğu anlamına gelmez."
        }
      ]
    },
    {
      id: "m08-l5",
      title: "Tabaktan Başlayan Değişim: Glisemik Yük, Yemek Sırası, Lif ve Hareket",
      minutes: 30,
      scene: "plate",
      sceneState: "healthy",
      sceneCaption: "Ne görüyorsunuz: Dengeli bir tabak. Tabağın yarısının sebze, dörtte birinin protein, dörtte birinin lifli karbonhidrat olduğuna dikkat edin; ardından standart tabakla karşılaştırın.",
      blocks: [
        {
          type: "p",
          text: "Beslenme ve hareket müdahaleleri metabolik hastalıkta ilaç kadar güçlü olabilir; bu yüzden ilaç gibi **dozlanmalı, sıralanmalı ve ilaç tedavisiyle eşgüdümlenmelidir**. Bu ders hangi aracın ne kadar kanıtı olduğunu ve hipoglisemiye neden olan ilaç kullanan hastada nasıl güvenle uygulanacağını ele alır."
        },
        {
          type: "h",
          text: "Glisemik indeks ve glisemik yük"
        },
        {
          type: "p",
          text: "**Glisemik indeks (Gİ)**, bir besindeki karbonhidratın kan şekerini ne kadar hızlı yükselttiğini saf glukoza (100) göre gösterir. Genel olarak **55 ve altı düşük, 56–69 orta, 70 ve üzeri yüksek** kabul edilir. Ancak Gİ'nin önemli bir eksikliği vardır: Besinin bir porsiyonunda ne kadar karbonhidrat olduğunu hesaba katmaz. Örneğin karpuzun Gİ'si yüksektir ama bir dilimde az karbonhidrat bulunur."
        },
        {
          type: "p",
          text: "Bu eksikliği gidermek için **glisemik yük (GY)** kullanılır: Gİ × porsiyondaki karbonhidrat (gram) ÷ 100. Genellikle **10 ve altı düşük, 11–19 orta, 20 ve üzeri yüksek** glisemik yük kabul edilir. Glisemik yük, gerçek hayattaki etkiyi daha iyi yansıtır."
        },
        {
          type: "table",
          head: ["Etkileyen etken", "Kan şekeri yanıtına etkisi", "Örnek"],
          rows: [
            [
              "İşlenme derecesi",
              "Ne kadar öğütülmüş/işlenmişse o kadar hızlı yükseltir",
              "Yulaf ezmesi yerine iri kesilmiş yulaf; un yerine bulgur"
            ],
            ["Lif içeriği", "Lif emilimi yavaşlatır", "Kepekli ekmek, baklagiller"],
            [
              "Pişirme süresi",
              "Uzun pişirme nişastayı daha kolay sindirilir yapar",
              "Diri (al dente) makarna daha düşük Gİ'lidir"
            ],
            [
              "Soğutma",
              "Pişirilip soğutulan nişastanın bir kısmı dirençli nişastaya dönüşür",
              "Soğutulmuş patates veya pirinç salatası (etkisi orta düzeydedir)"
            ],
            [
              "Birlikte yenen besinler",
              "Protein, yağ, lif ve asit yanıtı azaltır",
              "Ekmeğin yanında yumurta, peynir, zeytinyağlı salata"
            ]
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Glisemik indeks ve yük",
          text: "Orta–güçlü kanıt: Düşük glisemik indeksli/yüklü beslenme diyabetli kişilerde HbA1c'de mütevazı ama anlamlı iyileşme sağlar. Sınırlılık: Gİ kişiden kişiye ve aynı kişide günden güne değişebilir; tek başına “iyi besin-kötü besin” listesi gibi kullanılmamalıdır. Örneğin bazı ultra işlenmiş, yağlı ve şekerli ürünlerin Gİ'si düşük çıkabilir ama sağlıklı değildir. Genel beslenme kalitesi her zaman önce gelir."
        },
        {
          type: "h",
          text: "Tabak modeli: Basit ve etkili"
        },
        {
          type: "steps",
          items: [
            {
              title: "Tabağın yarısı: Nişastasız sebzeler",
              text: "Yeşil yapraklılar, brokoli, karnabahar, kabak, patlıcan, biber, domates, salatalık, mantar. Zeytinyağlı sebze yemekleri bu bölüm için idealdir."
            },
            {
              title: "Dörtte biri: Protein",
              text: "Balık, tavuk, yumurta, baklagiller (mercimek, nohut, kuru fasulye), yoğurt, peynir, az yağlı kırmızı et. Protein tokluğu artırır ve kas kütlesinin korunmasına yardımcı olur; bu özellikle 50 yaş üstünde önemlidir."
            },
            {
              title: "Dörtte biri: Lifli karbonhidrat",
              text: "Bulgur, tam tahıllı ekmek, yulaf, karabuğday, baklagiller, patates (kabuğuyla, ölçülü porsiyon)."
            },
            {
              title: "Sağlıklı yağ",
              text: "Sızma zeytinyağı, ceviz, fındık, badem, avokado, zeytin."
            },
            {
              title: "İçecek",
              text: "Su, maden suyu, şekersiz çay. Meyve suyu yerine bütün meyve."
            }
          ]
        },
        {
          type: "h",
          text: "Yemek sırası: Önce sebze ve protein"
        },
        {
          type: "p",
          text: "Aynı öğün, farklı sırayla yendiğinde kan şekeri yanıtı değişebilir. Küçük ama tekrarlanmış çalışmalarda, öğüne **önce sebze ve protein** ile başlayıp karbonhidratı en sona bırakmanın, yemek sonrası kan şekeri ve insülin yükselmesini belirgin biçimde azaltabildiği gösterilmiştir. Bu etkinin bir kısmı, lif ve proteinin mide boşalmasını yavaşlatmasına ve GLP-1 salgısını artırmasına bağlanmaktadır. Türk sofra düzeninde bu uygulama kolaydır: Önce salata ve çorba ya da zeytinyağlı, sonra et veya baklagil yemeği, ekmek ya da pilav en sonda."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Yemek sırası ve sirke",
          text: "Orta düzey kanıt: Önce sebze ve protein yemenin yemek sonrası kan şekerini düşürdüğü kısa süreli çalışmalarda tutarlı biçimde gösterilmiştir; ancak bu uygulamanın uzun dönemde HbA1c ve diyabet sonuçlarına etkisine dair büyük çalışmalar sınırlıdır. Zayıf–orta düzey kanıt: Yemekle birlikte bir miktar sirke tüketiminin yemek sonrası kan şekerini hafifçe düşürebildiği küçük çalışmalarda bildirilmiştir; etki küçüktür. Seyreltilmeden içilen sirke diş minesine ve yemek borusuna zarar verebilir."
        },
        {
          type: "h",
          text: "Lif: Az bilinen bir kahraman"
        },
        {
          type: "p",
          text: "Lif, kan şekeri için en güçlü kanıtlara sahip besin bileşenlerinden biridir. Özellikle **çözünür lif** (yulaf ve arpadaki beta-glukan, baklagiller, elma ve turunçgillerdeki pektin, keten tohumu) bağırsakta jel oluşturarak glukoz emilimini yavaşlatır. Bağırsak bakterileri lifi fermente ederek kısa zincirli yağ asitleri üretir; bunlar da insülin duyarlılığını ve GLP-1 salgısını destekleyebilir. Büyük meta-analizlerde günlük lif alımının yaklaşık **25–30 gram veya daha fazla** olmasının kalp-damar hastalığı, tip 2 diyabet ve erken ölüm riskinde azalmayla ilişkili olduğu gösterilmiştir. Çoğu yetişkin bu miktarın oldukça altında lif tüketmektedir. Lifi birden artırmak gaz ve şişkinlik yapabileceği için kademeli artırmak ve bol su içmek önerilir."
        },
        {
          type: "h",
          text: "Protein ve kahvaltı"
        },
        {
          type: "p",
          text: "Yalnızca karbonhidrattan oluşan kahvaltı (simit, beyaz ekmek, şekerli çay) hızlı glukoz yükselişi ve öğleden önce reaktif açlık yaratır. Kahvaltıya 20–30 g protein (yumurta, peynir, yoğurt) eklemek gün içi glisemik profili iyileştirir. Protein hedefi genel olarak 1,0–1,2 g/kg/gün, sarkopenik yaşlıda 1,2–1,5 g/kg/gündür; **KBH evre 3–5'te (diyaliz dışı) yaklaşık 0,8 g/kg/gün** önerilir."
        },
        {
          type: "h",
          text: "Yemek sonrası yürüyüş"
        },
        {
          type: "p",
          text: "İlk derste kas kasılmasının insülinden bağımsız olarak glukozu hücreye aldığını öğrendik. Bunun en pratik uygulaması **yemekten sonra kısa bir yürüyüştür**. Çalışmalarda yemekten sonraki 30 dakika içinde başlanan **10–15 dakikalık** hafif tempolu bir yürüyüşün, yemek sonrası kan şekeri yükselişini belirgin biçimde azaltabildiği gösterilmiştir. Hatta birkaç dakikalık hareket bile oturmaya göre fark yaratır. Uzun süre oturuyorsanız her 30–60 dakikada bir kalkıp birkaç dakika hareket etmek de metabolik açıdan yararlıdır."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Hareket ve kan şekeri",
          text: "Güçlü kanıt: Düzenli aerobik egzersiz ve kuvvet antrenmanı tip 2 diyabetli kişilerde HbA1c'yi düşürür ve insülin duyarlılığını artırır. Orta–güçlü kanıt: Yemek sonrası kısa yürüyüşlerin yemek sonrası kan şekerini azaltması. Orta düzey kanıt: Uzun oturmanın kısa hareket aralarıyla bölünmesinin metabolik faydaları."
        },
        {
          type: "callout",
          tone: "warn",
          title: "Beslenme değiştiğinde ilaç da değişir",
          text: "Belirgin karbonhidrat kısıtlaması veya yoğun egzersiz başlarken: sülfonilüre dozu önceden azaltılır veya kesilir; insülinde (özellikle prandiyal) doz azaltımı ve sık ölçüm planlanır. **SGLT2 inhibitörü + ketojenik/çok düşük karbonhidratlı diyet öglisemik ketoasidoz** riski taşır: glukoz 250 mg/dL'nin altındayken bulantı, kusma, karın ağrısı ve halsizlik varsa kan ketonu ölçülür. Hızlı kilo kaybında antihipertansifler de azaltılmayı gerektirebilir (ortostatik hipotansiyon)."
        },
        {
          type: "priority",
          title: "Glisemik kontrol için beslenme müdahalesinin sırası",
          items: [
            {
              title: "Şekerli içecekleri kes",
              why: "En büyük tekil glisemik ve hepatik yük; uygulaması en kolay değişiklik."
            },
            {
              title: "Kahvaltıyı ve öğle yemeğini proteinle yeniden kur",
              why: "Gün içi glukoz profilini ve öğleden sonra atıştırmayı azaltır."
            },
            {
              title: "Tabak modeli ve yemek sırası",
              why: "Sebze-protein önce, karbonhidrat sonra; porsiyon kontrolü sayım gerektirmeden sağlanır."
            },
            {
              title: "Yemek sonrası 10–15 dk yürüyüş",
              why: "İnsülinden bağımsız glukoz alımı; ilaç değişikliği gerektirmeyen güvenli bir müdahale."
            },
            {
              title: "Lifi kademeli olarak 25–30 g/gün'e çıkar",
              why: "HbA1c, LDL ve kilo üzerinde tutarlı yarar; hızlı artış şişkinlik yapar."
            },
            {
              title: "Gerekiyorsa kalori açığı ve kilo hedefi",
              why: "%5–10 kayıp; ilaçlar eşgüdümle azaltılır."
            }
          ]
        }
      ],
      pearls: [
        "SGLT2 inhibitörü + ketojenik diyet = öglisemik ketoasidoz riski. Glukoz normal görünür; bulantı ve halsizlikte keton ölçün.",
        "Karbonhidratı belirgin azaltacak hastada sülfonilüreyi önceden azaltın; hipoglisemiyi beklemeyin.",
        "Yemek sonrası 10–15 dakika yürüyüş, ilaç değişikliği gerektirmeyen en güvenli glukoz düşürücüdür.",
        "Kahvaltıya 20–30 g protein: öğleden önce reaktif açlığı ve gün içi glukoz dalgalanmasını azaltır.",
        "KBH evre 3–5'te protein yaklaşık 0,8 g/kg/gün; “yüksek protein” tavsiyesi bu hastada kopyalanmaz."
      ],
      quiz: [
        {
          q: "Glisemik yükü glisemik indeksten daha kullanışlı yapan nedir?",
          options: [
            "Sadece glukozu ölçmesi",
            "Porsiyondaki karbonhidrat miktarını da hesaba katması",
            "Sadece meyveler için kullanılması",
            "Kalori içermemesi"
          ],
          answer: 1,
          explain: "Glisemik yük = Gİ × porsiyondaki karbonhidrat ÷ 100. Böylece karpuz gibi Gİ'si yüksek ama porsiyonu az karbonhidrat içeren besinlerin gerçek etkisi daha doğru yansıtılır."
        },
        {
          q: "Yemek sırası ile ilgili çalışmaların bulgusu hangisidir?",
          options: [
            "Sıranın hiçbir etkisi yoktur",
            "Önce sebze ve protein, en son karbonhidrat yemek yemek sonrası kan şekeri ve insülin yükselişini azaltabilir",
            "Önce tatlı yemek en iyisidir",
            "Karbonhidrat hiç yenmemelidir"
          ],
          answer: 1,
          explain: "Lif ve protein mide boşalmasını yavaşlatır ve GLP-1 salgısını artırır. Kısa süreli çalışmalarda tutarlı etki gösterilmiştir; uzun dönem sonuçlara dair veri sınırlıdır."
        },
        {
          q: "Metformin + empagliflozin kullanan 56 yaşında kadın, bir koçun önerisiyle 10 gün önce ketojenik diyete başlamış. Bulantı, kusma ve halsizlik var; parmak ucu glukoz 168 mg/dL. En doğru adım hangisidir?",
          options: [
            "Glukoz normal olduğu için endişe yok",
            "Öglisemik DKA şüphesiyle aynı gün kan ketonu ve kan gazı; SGLT2 inhibitörünü durdurup acil değerlendirme",
            "Diyeti sürdürüp su içmesi",
            "Metformini artırmak"
          ],
          answer: 1,
          explain: "SGLT2 inhibitörleri glukozüri ile glukozu normal aralıkta tutarken ketogenezi artırır; düşük karbonhidrat, kusma, ameliyat veya alkol bu riski büyütür. Glukozun normal görünmesi tanıyı geciktirir."
        },
        {
          q: "Gliklazid 120 mg/gün kullanan, BKİ 34 olan 61 yaşında erkek düşük karbonhidratlı beslenmeye ve günde 1 saat yürüyüşe başlayacak. En güvenli plan hangisidir?",
          options: [
            "İlaçları değiştirmeden başlamak",
            "Gliklazid dozunu önceden azaltmak veya kesmek, sık glukoz ölçümü ve hipoglisemi eğitimiyle başlamak",
            "İnsülin eklemek",
            "Yürüyüşü bırakmak"
          ],
          answer: 1,
          explain: "Sülfonilüreler glukozdan bağımsız insülin salgılatır; karbonhidrat azalır ve egzersiz artarken hipoglisemi riski hızla yükselir. Doz önceden azaltılır, gerekirse hipoglisemi riski düşük ajanla değiştirilir."
        },
        {
          type: "order",
          q: "Tip 2 diyabetli, şekerli içecek tüketen ve hareketsiz bir hastada beslenme ve hareket müdahalelerini öncelik sırasına koyun.",
          items: [
            "Şekerli içecekleri kesmek",
            "Kahvaltı ve öğle yemeğine protein eklemek",
            "Tabak modeli ve yemek sırası",
            "Yemek sonrası 10–15 dk yürüyüş",
            "Lifi kademeli artırmak"
          ],
          explain: "En büyük yükü en az çabayla kaldıran değişiklik önce gelir. Protein ve tabak düzeni öğün yapısını değiştirir; yürüyüş ve lif bu temeli güçlendirir."
        }
      ]
    },
    {
      id: "m08-l6",
      title: "Aralıklı Oruç, CGM, PCOS ve İlaçlar: Abartı ile Kanıtı Ayırmak",
      minutes: 35,
      scene: "glucose",
      sceneState: "resistant",
      sceneCaption: "Ne görüyorsunuz: İnsüline dirençli hücre. Bu derste ele alınan tüm yaklaşımların (beslenme zamanlaması, ilaçlar, yaşam tarzı) ortak hedefinin bu hücreyi yeniden insüline duyarlı hâle getirmek olduğunu düşünerek duyarlı durumla karşılaştırın.",
      blocks: [
        {
          type: "p",
          text: "Metabolik sağlık alanı, son yıllarda en çok “trend” üreten alanlardan biri oldu: aralıklı oruç, sürekli glukoz monitörleri, “insülin direnci diyetleri” ve çeşitli takviyeler. Bu derste bu konuları tek tek ele alıp her birinde neyin bilindiğini, neyin abartıldığını dürüstçe ayıracağız."
        },
        {
          type: "h",
          text: "Aralıklı oruç ve zaman kısıtlı beslenme"
        },
        {
          type: "p",
          text: "**Aralıklı oruç** genel bir terimdir ve birkaç farklı yöntemi kapsar:"
        },
        {
          type: "list",
          items: [
            "**Zaman kısıtlı beslenme ([[time-restricted eating]]):** Günün yemek yeme süresini belirli bir pencereyle sınırlamak; örneğin 10 veya 8 saat (16:8 yöntemi gibi).",
            "**5:2 yöntemi:** Haftanın beş günü normal beslenip iki günde kaloriyi belirgin biçimde azaltmak.",
            "**Gün aşırı oruç:** Bir gün normal, bir gün çok düşük kalorili beslenme."
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Aralıklı oruç",
          text: "Orta–güçlü kanıt: Aralıklı oruç yöntemleri kilo kaybı ve metabolik göstergelerde iyileşme sağlayabilir. Ancak randomize çalışmalarda, toplam kalori eşit tutulduğunda aralıklı orucun sürekli kalori kısıtlamasından genellikle belirgin olarak üstün olmadığı gösterilmiştir. Yani etkisinin önemli bir kısmı daha az kalori alınmasından kaynaklanır. Orta düzey kanıt: Yemek penceresini günün erken saatlerine kaydırmanın (erken zaman kısıtlı beslenme) bazı küçük çalışmalarda insülin duyarlılığı için ek yarar sağlayabildiği bildirilmiştir; bu, sirkadiyen ritimle uyumlu beslenme fikrini destekler. Zayıf veya tartışmalı: Uzun dönem kalp-damar sonuçlarına etkisi; bu konudaki gözlemsel bildiriler çelişkilidir ve sonuç çıkarmak için yeterli değildir."
        },
        {
          type: "p",
          text: "Pratikte aralıklı orucun en büyük değeri, bazı kişiler için **uygulanabilir ve sürdürülebilir** olmasıdır. Gece geç saatlerde atıştırmayı bırakmak, akşam yemeğini daha erken yemek ve gece boyunca 12 saatlik bir açlık süresi bırakmak birçok kişi için makul ve güvenli bir başlangıçtır."
        },
        {
          type: "callout",
          tone: "warn",
          title: "Aralıklı oruç ve Ramazan orucu: risk temelli karar",
          text: "Uygun olmayanlar: insülin veya sülfonilüre kullanan ve doz ayarı yapılmamış diyabetliler, tip 1 diyabet, gebe ve emzirenler, yeme bozukluğu öyküsü, kırılgan veya sarkopenik yaşlılar, ileri KBH, SGLT2 inhibitörü kullanırken çok düşük karbonhidrat. **Ramazan için IDF-DAR risk skorlaması** kullanılır: yüksek riskli hastalar (son 3 ayda ağır hipoglisemi veya DKA, farkındalık kaybı, kontrolsüz tip 1 diyabet, ileri KBH, gebelik) oruç tutmamaları yönünde bilgilendirilir. Oruç tutanlarda: glibenklamid yerine gliklazid veya daha düşük riskli ajan, sülfonilürenin iftara alınması, bazal insülinin yaklaşık %15–30 azaltılması, sahurun mümkün olduğunca geç yenmesi. Glukoz < 70 veya > 300 mg/dL olduğunda veya hipoglisemi belirtisinde oruç bozulur; ölçüm yapmak orucu bozmaz."
        },
        {
          type: "h",
          text: "Sürekli glukoz monitörü (CGM): Diyabeti olmayanlarda"
        },
        {
          type: "p",
          text: "**Sürekli glukoz monitörü (CGM)**, kola veya karına yapıştırılan, deri altındaki dokuda glukozu birkaç dakikada bir ölçen küçük bir cihazdır. İnsülin kullanan diyabetliler için gerçek bir devrimdir ve bu grupta kullanımı güçlü kanıtlarla desteklenmektedir. Son yıllarda diyabeti olmayan kişilere de reçetesiz satılmaya başlanmış ve sosyal medyada “kan şekeri sivrilmelerinden kaçınma” akımı yaygınlaşmıştır."
        },
        {
          type: "table",
          head: ["İddia", "Gerçekte bilinen", "Değerlendirme"],
          rows: [
            [
              "“Her şeker sivrilmesi zararlıdır”",
              "Sağlıklı kişilerde de yemek sonrası kan şekeri zaman zaman 140 mg/dL'nin üzerine çıkabilir; bu normal fizyolojinin parçasıdır",
              "Abartılı"
            ],
            [
              "“CGM ile kişiye özel diyet bulunur”",
              "Bireyler arasında yanıt farklılıkları gerçektir; ancak bu bilgiye dayalı diyetlerin uzun dönem sağlık sonuçlarını iyileştirdiği gösterilmemiştir",
              "Umut verici ama kanıtlanmamış"
            ],
            [
              "“Glukoz dalgalanması diyabetsizlerde hastalık yapar”",
              "Diyabeti olmayanlarda glukoz değişkenliğinin hastalık sonuçlarıyla ilişkisi net değildir",
              "Zayıf kanıt"
            ],
            [
              "“Eğitim aracı olarak faydalıdır”",
              "Kısa süreli kullanım bazı kişilerde yemek ve hareketin etkisini görmeyi ve motivasyonu artırabilir",
              "Makul, kişiye bağlı"
            ]
          ]
        },
        {
          type: "p",
          text: "CGM'lerin dokudaki glukozu ölçtüğü ve kandaki değerden birkaç dakika geride kaldığı, ayrıca özellikle düşük değerlerde sapma yapabildiği de unutulmamalıdır. Bazı kişilerde sürekli izleme, besinlerle ilgili kaygıyı ve gereksiz kısıtlamayı artırabilir. Prediyabeti olan ve davranış değişikliği için motivasyon arayan biri için, hekim veya diyetisyenle birlikte kısa süreli bir “öğrenme dönemi” olarak kullanılabilir; ancak herkes için gerekli bir araç değildir."
        },
        {
          type: "h",
          text: "PCOS ve insülin direnci"
        },
        {
          type: "p",
          text: "**PCOS (Rotterdam, 2023 uluslararası kılavuz):** oligo/anovulasyon, klinik veya biyokimyasal hiperandrojenizm ve polikistik over morfolojisi (veya yüksek AMH) ölçütlerinden ikisi + benzer tabloların dışlanması (gebelik, tiroid hastalığı, hiperprolaktinemi, klasik olmayan konjenital adrenal hiperplazi için sabah 17-OH progesteron, androjen salgılayan tümör). **Ergenlerde** ultrason ve AMH kullanılmaz; menarştan sonraki ilk yıllarda düzensiz adet fizyolojiktir. Tanı için düzensiz siklus ve hiperandrojenizmin birlikte bulunması gerekir; ölçütler tam değilse “PCOS riski” denip izlenir."
        },
        {
          type: "p",
          text: "PCOS'lu kadınların büyük bir kısmında, kilolu olsun olmasın, insülin direnci vardır. Yüksek insülin, yumurtalıklarda androjen üretimini artırır ve karaciğerde cinsiyet hormonu bağlayıcı globulini (SHBG) azaltır; böylece serbest androjen düzeyi yükselir. Bu da adet düzensizliği, tüylenme ve akneyi kötüleştirir. PCOS'lu kadınlarda tip 2 diyabet, gebelik diyabeti, yağlı karaciğer ve uyku apnesi riski artmıştır; ayrıca depresyon ve kaygı da daha sık görülür."
        },
        {
          type: "steps",
          items: [
            {
              title: "Yaşam tarzı ve kilo",
              text: "Tüm hastalarda ilk basamak; fazla kilolu hastada %5–10 kilo kaybı ovulasyonu ve androjen bulgularını iyileştirir. Tek bir “PCOS diyeti” üstün değildir."
            },
            {
              title: "Adet düzeni ve endometrium koruması",
              text: "Kombine oral kontraseptif ilk seçenek; uzun süre adet görmeyen hastada endometrium hiperplazisi riski nedeniyle progestin ile koruma."
            },
            {
              title: "Metabolik özellikler",
              text: "Metformin insülin direnci ve kilo için eklenebilir; ergenlerde de kullanılır. Seçilmiş obez hastalarda GLP-1 agonistleri (gebelik planı yokken)."
            },
            {
              title: "Hirsutizm",
              text: "KOK + kozmetik yöntemler; 6 ay yetersizse spironolakton yalnızca etkin kontrasepsiyonla (teratojen)."
            },
            {
              title: "Gebelik isteği",
              text: "Ovulasyon indüksiyonunda ilk seçenek letrozoldür; gebelik öncesi glukoz taraması ve gebelikte erken OGTT."
            },
            {
              title: "Tarama",
              text: "Tanıda ve 1–3 yılda bir glukoz/OGTT, lipid, tansiyon; depresyon, anksiyete, yeme bozukluğu ve OSA taraması."
            }
          ]
        },
        {
          type: "h",
          text: "İlaçlar: Metformin ve diğerleri"
        },
        {
          type: "table",
          head: ["İlaç grubu", "Metabolik müdahaleyle ilgili kritik nokta", "İzlem / dikkat"],
          rows: [
            [
              "Metformin",
              "Hipoglisemi yapmaz; GİS yan etkisi yavaş titrasyon veya uzatılmış salımlı formla azalır",
              "B12 periyodik; eGFR 30–45'te en fazla 1000 mg/gün, < 30'da kontrendike; kontrast ve akut hastalıkta ara"
            ],
            [
              "SGLT2 inhibitörü",
              "Kalp yetmezliği ve KBH'de organ koruyucu (eGFR ≥ 20 ile başlanabilir)",
              "Öglisemik DKA (keto diyet, ameliyat, kusma), genital mantar enfeksiyonu, Fournier; ameliyattan 3 gün önce kesilir"
            ],
            [
              "GLP-1 agonisti",
              "Kilo kaybı %10–15'e ulaşabilir; ASKVH ve KBH'de yarar",
              "Bulantı, safra taşı, pankreatit öyküsünde dikkat; kas kaybını önlemek için protein + kuvvet; anestezide aspirasyon riski"
            ],
            [
              "Sülfonilüre",
              "Ucuz ve etkili ama kilo ve hipoglisemi",
              "Yaşlıda, KBH'de, Ramazan'da ve karbonhidrat kısıtlamasında en riskli grup; glibenklamidden kaçının"
            ],
            [
              "İnsülin",
              "En güçlü glukoz düşürücü",
              "Beslenme ve egzersiz değişikliğinde doz ayarı; hipoglisemi eğitimi ve glukagon"
            ]
          ]
        },
        {
          type: "priority",
          title: "Tip 2 diyabette tedavi kararında sıra",
          items: [
            {
              title: "Eşlik eden hastalığa göre organ koruyucu ajan",
              why: "ASKVH, kalp yetmezliği veya KBH varsa HbA1c'den bağımsız olarak SGLT2 inhibitörü ve/veya GLP-1 agonisti."
            },
            {
              title: "Kilo hedefi",
              why: "Obezitede güçlü kilo kaybı sağlayan ajanlar ve yapılandırılmış yaşam tarzı; remisyon (DiRECT) erken dönemde mümkündür."
            },
            {
              title: "Hipoglisemi riskini en aza indir",
              why: "Yaşlı, KBH'li, yalnız yaşayan, Ramazan'da oruç tutan hastada sülfonilüre ve insülin dikkatle."
            },
            {
              title: "Bireysel HbA1c hedefi",
              why: "Çoğu erişkinde < %7; kırılgan yaşlıda < %8–8,5; hipoglisemisiz sıkı hedef gençte."
            },
            {
              title: "Maliyet ve uyum",
              why: "Hastanın alamadığı veya kullanamadığı ilaç etkisizdir; sadeleştirme uyumu artırır."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: kan şekeri için takviyeler",
          text: "Zayıf–orta: berberin (günde yaklaşık 1–1,5 g) bazı çalışmalarda açlık glukozu ve HbA1c'yi düşürmüştür; ancak çalışma kalitesi değişkendir, CYP3A4 ve CYP2D6 üzerinden ilaç etkileşimleri (siklosporin, makrolidler) vardır, gebelik ve emzirmede kullanılmaz, sülfonilüre/insülinle hipoglisemi riski taşır. Zayıf: tarçın (kasya tarçınında kumarin yüklü, hepatotoksik olabilir), krom, “glukoz dengeleyici” karışımlar. Hiçbir takviye kanıtlanmış ilaçların organ koruyucu etkisinin yerini tutmaz."
        }
      ],
      pearls: [
        "Ramazan'da ölçüm orucu bozmaz; glukoz < 70 veya > 300 mg/dL ise oruç bozulur. Glibenklamid yerine daha güvenli ajan, bazal insülin %15–30 azaltılır.",
        "Ergen kızda PCOS için ultrason kullanılmaz: düzensiz siklus + hiperandrojenizm birlikte değilse “risk altında” deyip izleyin.",
        "PCOS'ta hirsutizm için spironolakton yalnızca etkin kontrasepsiyonla; gebelik isteğinde ilk seçenek letrozol.",
        "Kalp yetmezliği, KBH veya ASKVH varsa SGLT2/GLP-1 kararı HbA1c'ye bakmadan verilir: amaç organ korumadır.",
        "SGLT2 inhibitörü ameliyattan 3 gün önce kesilir; kusma ve oruçta da ara verilir (hasta günü kuralları).",
        "Diyabeti olmayanda yemek sonrası 140 mg/dL üstü kısa yükselişler normaldir; CGM grafiği tanı aracı değildir."
      ],
      quiz: [
        {
          q: "Aralıklı oruç hakkındaki randomize çalışmaların ana bulgusu hangisidir?",
          options: [
            "Her zaman sürekli kalori kısıtlamasından çok daha etkilidir",
            "Toplam kalori eşit tutulduğunda sürekli kalori kısıtlamasından genellikle belirgin olarak üstün değildir; etkinin önemli kısmı daha az kalori alınmasından gelir",
            "Hiçbir etkisi yoktur",
            "Sadece erkeklerde işe yarar"
          ],
          answer: 1,
          explain: "Aralıklı oruç bazı kişiler için kalori azaltmanın uygulanabilir bir yoludur. Asıl önemli olan, kişinin sürdürebileceği ve güvenli bir yöntemi seçmesidir."
        },
        {
          q: "PCOS'ta insülin direncinin adet düzensizliği ve tüylenmeyi kötüleştirmesinin mekanizması nedir?",
          options: [
            "İnsülinin östrojeni yok etmesi",
            "Yüksek insülinin yumurtalıklarda androjen üretimini artırması ve SHBG'yi azaltarak serbest androjeni yükseltmesi",
            "İnsülinin tiroidi baskılaması",
            "İnsülinin kemikleri zayıflatması"
          ],
          answer: 1,
          explain: "Yüksek insülin hem androjen üretimini uyarır hem de onları bağlayan SHBG'yi azaltır. Bu nedenle insülin duyarlılığını artıran yaşam tarzı değişiklikleri PCOS belirtilerini de iyileştirebilir."
        },
        {
          q: "Tip 2 diyabetli, metformin + gliklazid + bazal insülin glarjin kullanan 52 yaşında erkek, Ramazan'da oruç tutmak istiyor. Son 3 ayda ağır hipoglisemi yok, eGFR 78, HbA1c %7,6. En uygun yaklaşım hangisidir?",
          options: [
            "Oruç tutması kesinlikle yasaktır",
            "IDF-DAR risk değerlendirmesi; ilaç zamanlaması (metformin iftar-sahur, gliklazid iftarda), bazal insülinde yaklaşık %15–30 azaltma, gün içi ölçüm ve oruç bozma eşiklerinin öğretilmesi",
            "Tüm ilaçları Ramazan boyunca kesmek",
            "Sahuru atlayıp tek öğünle devam etmek"
          ],
          answer: 1,
          explain: "Orta riskli hasta, yapılandırılmış eğitim ve doz düzenlemesiyle oruç tutabilir. Ramazan öncesi 6–8 haftada planlama yapılır; < 70 veya > 300 mg/dL'de oruç bozulur."
        },
        {
          q: "16 yaşında, menarştan 3 yıl sonra adetleri 45–90 günde bir gelen, belirgin akne ve hirsutizmi olan kız öğrencide total testosteron yüksek. TSH, prolaktin ve 17-OH progesteron normal. En doğru tanısal yorum hangisidir?",
          options: [
            "Ultrasonda kist görülmezse PCOS dışlanır",
            "Ergenlik için düzensiz siklus ve hiperandrojenizm birlikte bulunduğundan PCOS tanısı konabilir; ultrason gerekmez",
            "Tanı için AMH şarttır",
            "Düzensiz adet ergenlikte her zaman normaldir, değerlendirme gerekmez"
          ],
          answer: 1,
          explain: "2023 kılavuzu ergenlerde ultrason ve AMH kullanılmamasını, düzensiz siklus ve hiperandrojenizmin birlikte bulunmasını şart koşar. Diğer nedenler dışlanmıştır. Metabolik tarama ve psikolojik destek planın parçasıdır."
        },
        {
          type: "order",
          q: "Tip 2 diyabetli bir hastada ilaç seçimi kararının sırasını kurun.",
          items: [
            "Eşlik eden KVH, kalp yetmezliği veya KBH'ye göre organ koruyucu ajanı belirlemek",
            "Kilo hedefini ve buna uygun tedaviyi belirlemek",
            "Hipoglisemi riskini değerlendirmek",
            "Bireysel HbA1c hedefini koymak",
            "Maliyet ve uyuma göre sadeleştirmek"
          ],
          explain: "Güncel kılavuzlar önce organ korumayı, sonra kiloyu ve hipoglisemi güvenliğini sorar; HbA1c hedefi bunlarla birlikte bireyselleştirilir. Hastanın sürdüremeyeceği plan, en iyi plan değildir."
        }
      ]
    }
  ],
  profiles: [
    {
      id: "m08-p1",
      title: "Gece vardiyası ve prediyabet: ne zaman yediği ne yediği kadar önemli",
      who: "44 yaşında erkek, otomotiv yan sanayi fabrikasında dönüşümlü vardiyalı operatör",
      tags: ["erkek", "40'lar", "vardiyalı çalışan", "prediyabet", "sirkadiyen"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "İş yeri muayenesinde şekerim yüksek çıktı; gece vardiyasında sürekli acıkıyorum.",
      history: "Haftalık dönüşümlü vardiya (08–16, 16–24, 24–08). Gece vardiyasında saat 02–04 arası kantinde börek, poğaça ve kola tüketiyor; eve gelince kahvaltı edip yatıyor. Gündüz uykusu 4–5 saat, sık bölünüyor. Beş yılda 9 kg almış. Günde 1 paket sigara. Babası 55 yaşında diyabet tanısı almış. Hafta sonları futbol oynamayı bırakmış. Birkaç kez “gece hiç yememe” kararı almış, vardiya sonunda aşırı yeme ile bitmiş.",
      findings: [
        "BKİ 30, bel çevresi 106 cm, TA 138/88 mmHg",
        "Açlık glukozu 112 ve 109 mg/dL; HbA1c %6,1",
        "TG 260, HDL 35 mg/dL; ALT 52 U/L",
        "STOP-BANG 3; Epworth 11"
      ],
      redFlags: [],
      atm: {
        a: ["Birinci derece akrabada diyabet", "Erkek cinsiyet, viseral adipozite"],
        t: ["Gece vardiyasına geçiş ve kilo artışı"],
        m: [
          "Sirkadiyen uyumsuzluk: gece 02–04 arası yüksek glisemik yük",
          "Kısa ve bölünmüş gündüz uykusu",
          "Sigara, hareketsizlik",
          "Aşırı katı kuralların aşırı yemeyle bozulması"
        ]
      },
      priorities: [
        {
          title: "Prediyabeti ve eşlik eden riskleri kayda geçir",
          why: "Tansiyon sınırda, aterojenik dislipidemi ve olası MASLD (ALT, FIB-4) aynı planın parçasıdır."
        },
        {
          title: "Gece öğününü kaldırmak yerine yeniden tasarla",
          why: "Vardiya başında ana öğün; gece yarısından sonra yalnızca hafif, proteinli ve düşük glisemik yüklü atıştırmalık. Gece glukoz toleransı belirgin düşüktür."
        },
        {
          title: "Şekerli içeceği ve kantin hamur işini değiştir",
          why: "En yüksek glisemik yük gece saatlerinde; işyeri kantiniyle çözüm (yoğurt, ayran, yumurta, kuruyemiş)."
        },
        {
          title: "Gündüz uykusunu koru ve OSA'yı değerlendir",
          why: "Karanlık, sessiz oda ve sabit uyku penceresi; Epworth 11 ve kilo nedeniyle uyku çalışması düşünülür."
        },
        {
          title: "Sigara bırakma ve haftada 150 dk hareket",
          why: "Vardiya dönüşümüne göre değişen ama haftalık toplamı sabit bir plan; futbolu geri getirmek motive edici."
        },
        {
          title: "3 ayda HbA1c, kilo ve bel çevresi",
          why: "%5–7 kilo kaybı hedefi; ilerleme yoksa yüksek risk nedeniyle metformin düşünülür."
        }
      ],
      pearl: "Aynı öğün gece 03'te yenirse sabah 09'dakinden daha yüksek glukoz yanıtı verir: vardiyalı çalışanda zamanlama da reçetenin parçasıdır.",
      pitfall: "Vardiyalı çalışana gündüz çalışanın beslenme planını vermek veya “gece hiç yeme” gibi tutulamayacak kurallar koymak."
    },
    {
      id: "m08-p2",
      title: "Akne, tüylenme ve düzensiz adet: 16 yaşında PCOS mu, ergenlik mi?",
      who: "16 yaşında kız, lise 2. sınıf öğrencisi",
      tags: ["kadın", "10'lar", "lise öğrencisi", "PCOS", "ergen"],
      system: "İletişim / Enerji",
      level: 2,
      complaint: "Adetim 2–3 ayda bir geliyor, yüzümde ve çenemde kıllanma var, sivilceler geçmiyor.",
      history: "Menarş 12,5 yaşında. Son 2 yıldır adetler 45–90 günde bir. Annesinde PCOS ve tip 2 diyabet, babasında obezite var. Sosyal medyada gördüğü “PCOS diyeti” ile şekeri, glüteni ve süt ürünlerini tamamen kesmiş; iki haftada bir tıkınma atakları ve ardından kendini aç bırakma dönemleri oluyor. Okulda arkadaşları tarafından kilosu ve tüylenmesi nedeniyle alay ediliyor. Başka bir merkezde yapılan pelvik ultrasonda “polikistik over” denip PCOS tanısı konmuş, metformin başlanmış ama bulantı nedeniyle almıyor.",
      findings: [
        "BKİ 28 (yaşa göre 92. persantil), boyunda akantozis nigrikans, Ferriman-Gallwey skoru 12",
        "Total testosteron 72 ng/dL (yüksek), SHBG düşük",
        "TSH, prolaktin, sabah 17-OH progesteron normal; β-hCG negatif",
        "OGTT: açlık 94, 2. saat 158 mg/dL (bozulmuş glukoz toleransı)",
        "Yeme bozukluğu taraması (SCOFF) pozitif"
      ],
      redFlags: [
        "Hızlı ilerleyen virilizasyon (ses kalınlaşması, klitoromegali) veya çok yüksek testosteron: androjen salgılayan tümör",
        "Tıkınma ve kısıtlama döngüsü: yeme bozukluğu değerlendirmesi"
      ],
      atm: {
        a: ["Ailede PCOS ve tip 2 diyabet"],
        t: ["Pubertal insülin direnci ve kilo artışı"],
        m: [
          "Hiperinsülinemi ve hiperandrojenemi",
          "Kısıtlama-tıkınma döngüsü",
          "Akran zorbalığı ve beden imajı",
          "Bırakılan metformin"
        ]
      },
      priorities: [
        {
          title: "Tanıyı ergen ölçütleriyle doğru koy",
          why: "Düzensiz siklus + biyokimyasal hiperandrojenizm var, diğer nedenler dışlanmış: PCOS tanısı ultrasonsuz konur; ultrason ergenlikte yanıltıcıdır."
        },
        {
          title: "Yeme bozukluğunu değerlendir ve kısıtlayıcı diyeti bırak",
          why: "Kısıtlama-tıkınma döngüsü hem metabolizmayı hem ruh sağlığını bozar; ergen ruh sağlığı ve diyetisyen desteği."
        },
        {
          title: "Bozulmuş glukoz toleransını tedavi et",
          why: "Yaşam tarzı + metformin; uzatılmış salımlı form ve yavaş titrasyonla uyum yeniden denenir."
        },
        {
          title: "Adet düzeni, akne ve hirsutizm için KOK",
          why: "Ergenlerde de ilk seçenek; endometriumu korur, androjen bulgularını azaltır."
        },
        {
          title: "Okul ortamı ve psikososyal destek",
          why: "Zorbalık ve beden imajı sorunu tedaviye uyumu doğrudan belirler."
        }
      ],
      pearl: "Ergenlikte PCOS tanısı ultrasonla konmaz: düzensiz siklus ve hiperandrojenizm birlikte değilse “risk altında” denir ve izlenir.",
      pitfall: "Kısıtlayıcı bir “PCOS diyeti”yle yeme bozukluğunu tetiklemek; ergende kilo konuşması ruh sağlığı taramasıyla birlikte yapılmalı."
    },
    {
      id: "m08-p3",
      title: "Zayıf, ALT'si normal ama karaciğeri yağlı: lean MASLD",
      who: "39 yaşında erkek, üniversitede araştırma görevlisi, günde 3–4 enerji içeceği ve şekerli kahve",
      tags: ["erkek", "30'lar", "akademisyen", "lean MASLD", "yanıltıcı lab"],
      system: "Biyotransformasyon / Enerji",
      level: 2,
      complaint: "Check-up ultrasonunda karaciğer yağlanması çıktı; “kilom normal, enzimlerim normal, önemli değil” denmiş.",
      history: "Gece geç saatlere kadar çalışıyor, günde 3–4 enerji içeceği ve 2–3 şekerli hazır kahve tüketiyor. Alkol kullanmıyor. Spor yapmıyor, bilgisayar başında günde 10 saat oturuyor. Kilosu 20'li yaşlarından beri aynı ama göbeği büyümüş, kolları incelmiş. Babası 58 yaşında alkol kullanmadığı hâlde sirozdan kaybedilmiş. Bir arkadaşının önerisiyle deve dikeni ve “karaciğer detoks” kapsülü kullanıyor.",
      findings: [
        "BKİ 23,6, bel çevresi 95 cm (bel/boy 0,54); kavrama gücü düşük",
        "ALT 32, AST 36 U/L (normal), GGT 48 U/L",
        "Trombosit 148.000/µL; FIB-4 1,9 (belirsiz)",
        "TG 198, HDL 38 mg/dL; HbA1c %5,8",
        "VCTE: 10,8 kPa (anlamlı fibroz olası); CAP 320 dB/m"
      ],
      redFlags: ["Ailede alkolsüz siroz öyküsü + belirsiz FIB-4 + yüksek elastografi: hepatoloji sevki"],
      atm: {
        a: ["Olası PNPLA3 yatkınlığı (babada siroz)"],
        t: ["Yüksek fruktoz/şekerli içecek alımı", "Yoğun masa başı çalışma"],
        m: [
          "Sarkopeni ve viseral yağ",
          "Süren şeker yükü",
          "Kanıtsız takviyelere güven ve yanlış güvence"
        ]
      },
      priorities: [
        {
          title: "Normal ALT'ye rağmen fibroz riskini kademeli değerlendir",
          why: "FIB-4 belirsiz → elastografi anlamlı fibroz → hepatoloji; ALT fibroz şiddetini yansıtmaz."
        },
        {
          title: "Diğer karaciğer hastalığı nedenlerini dışla",
          why: "Hepatit B/C, otoimmün belirteçler, ferritin/TSAT, seruloplazmin; aile öyküsü genetik yatkınlığı da düşündürür."
        },
        {
          title: "Şekerli içecekleri tamamen kes",
          why: "Fruktozun hepatik de novo lipogenezi bu hastada en güçlü değiştirilebilir etkendir."
        },
        {
          title: "Kuvvet antrenmanı ve protein ile kas kütlesini artır",
          why: "Lean MASLD'de sarkopeni sık; kilo değişmese bile karaciğer yağı azalır."
        },
        {
          title: "Takviyeleri bırak, %3–5 kilo kaybı ve bel çevresi hedefi koy",
          why: "Deve dikeninin kanıtı zayıf; bazı “detoks” ürünleri hepatotoksik."
        }
      ],
      pearl: "Normal kilo ve normal ALT fibrozu dışlamaz: bel/boy > 0,5, şekerli içecek ve aile öyküsü varsa FIB-4 hesaplayın.",
      pitfall: "Zayıf hastadaki yağlı karaciğeri “önemsiz” diye geçmek; fibroz sessizce ilerler."
    },
    {
      id: "m08-p4",
      title: "Empagliflozin, ketojenik diyet ve kusma: glukoz 168 ama acil",
      who: "58 yaşında kadın, menopozda, emekli olmaya hazırlanan okul müdür yardımcısı",
      tags: ["kadın", "50'ler", "menopoz", "SGLT2", "metformin", "acil sevk"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "Üç gündür bulantı, kusma, karın ağrısı ve aşırı halsizlik; şekerim normal, mide üşütmesi sanıyorum.",
      history: "6 yıldır tip 2 diyabet: metformin 2 × 1000 mg ve empagliflozin 10 mg. Menopozdan sonra 7 kg almış. Bir online sağlık koçunun programıyla 12 gün önce günlük 20 g karbonhidratlı ketojenik diyete başlamış, “ketonlarım yükseldi, yağ yakıyorum” diyor. Üç gün önce viral gastroenterit sonrası az yiyip içebilmiş ama ilaçlarını sürdürmüş. Ayrıca sıcak basmaları için bir bitkisel karışım kullanıyor. Son kontrolünde B12 hiç ölçülmemiş; ayaklarında yanma var.",
      findings: [
        "Nabız 112, TA 102/64, solunum derin ve hızlı (Kussmaul)",
        "Kapiller glukoz 168 mg/dL",
        "Kan beta-hidroksibütirat 5,8 mmol/L; venöz pH 7,18, bikarbonat 11 mmol/L, anyon açığı 22",
        "Kreatinin 1,3 mg/dL (bazal 0,8)",
        "B12 176 pg/mL"
      ],
      redFlags: [
        "Öglisemik diyabetik ketoasidoz: acil servis, IV sıvı, insülin-dekstroz infüzyonu",
        "SGLT2 inhibitörü akut hastalık süresince kesilir"
      ],
      atm: {
        a: ["Uzun süreli tip 2 diyabet, menopoz sonrası insülin direnci"],
        t: ["Çok düşük karbonhidratlı diyet + SGLT2 inhibitörü", "Gastroenterit ve dehidratasyon"],
        m: [
          "Hasta günü kurallarının bilinmemesi",
          "İlaç bilgisinden yoksun koçluk",
          "Metformine bağlı B12 eksikliği"
        ]
      },
      priorities: [
        {
          title: "Acil servise sevk ve DKA tedavisi",
          why: "Glukoz normal görünse de asidoz ağırdır; tedavi gecikirse ölümcül olabilir."
        },
        {
          title: "SGLT2 inhibitörünü ve metformini akut dönemde durdur",
          why: "Ketoasidoz ve akut böbrek hasarı sürerken ikisi de risklidir."
        },
        {
          title: "Hasta günü kurallarını öğret",
          why: "Kusma, ishal, ateş veya ameliyatta SGLT2 inhibitörü ve metformine ara; bol sıvı; keton ölçümü."
        },
        {
          title: "Ketojenik diyeti bırak; SGLT2 ile uyumlu beslenme planı",
          why: "Orta düzey karbonhidrat (günde > 100 g civarı) ve Akdeniz tipi plan; SGLT2 sürdürülecekse çok düşük karbonhidrattan kaçınılır."
        },
        {
          title: "B12 eksikliğini tedavi et, nöropatiyi değerlendir",
          why: "Metformin 6 yıl; ayak yanması B12 ve diyabetik nöropati açısından birlikte ele alınır."
        },
        {
          title: "Koçla iletişim ve ilaç listesi paylaşımı",
          why: "Bitkisel karışımın içeriği incelenir; diyet değişikliği ilaçla eşgüdümlü yapılır."
        }
      ],
      pearl: "SGLT2 inhibitörü alan hastada bulantı, kusma ve halsizlik: glukoz normal olsa da keton ve kan gazı. Öglisemik DKA glukozla dışlanmaz.",
      pitfall: "Kanda keton yüksekliğini “yağ yakımı” sanmak; SGLT2 kullanan hastaya ilaçtan habersiz ketojenik diyet önermek."
    },
    {
      id: "m08-p5",
      title: "Gebelik diyabeti geçti sanıldı: yapılmayan doğum sonrası OGTT",
      who: "34 yaşında kadın, iki çocuklu, eşi asgari ücretle çalışan, kendisi ev hanımı",
      tags: ["kadın", "30'lar", "düşük gelir", "gebelik diyabeti öyküsü", "başarısız plan"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "Son aylarda çok su içiyorum, gece idrara kalkıyorum, vajinal kaşıntım geçmiyor.",
      history: "İki gebeliğinde de gebelik diyabeti olmuş, ikincisinde insülin kullanmış. Doğumdan sonra 6–12 haftada yapılması gereken OGTT'ye “şeker doğumla geçti” denildiği için gitmemiş. Son doğumun üzerinden 3 yıl geçmiş; 11 kg almış. Ev bütçesi kısıtlı; beslenme ağırlıkla ekmek, makarna, patates ve şekerli çaydan oluşuyor. Bir yıl önce bir diyetisyenin verdiği somon, avokado ve kinoa içeren listeyi “bize göre değil” diye uygulayamamış. Annesi ve teyzesi diyabetli.",
      findings: [
        "BKİ 32; vulvovajinal kandidiyazis",
        "Açlık glukozu 148 mg/dL, HbA1c %7,4 (ikinci testte %7,3)",
        "Hb 11,6, ferritin 14 ng/mL",
        "İdrar albümin/kreatinin 22 mg/g; eGFR normal; TG 240 mg/dL"
      ],
      redFlags: [
        "Yeni gebelik olasılığı: hiperglisemi organogenez döneminde malformasyon riskini artırır; kontrasepsiyon ve gebelik öncesi planlama",
        "Kilo kaybı, ketonüri veya kusma: ketozis açısından değerlendirme"
      ],
      atm: {
        a: ["İki kez gebelik diyabeti, ailede diyabet"],
        t: ["Gebelikler sonrası kilo artışı"],
        m: [
          "Yapılmayan doğum sonrası tarama",
          "Uygulanamayan, pahalı beslenme planı",
          "Ekonomik kısıtlılık",
          "Demir eksikliği"
        ]
      },
      priorities: [
        {
          title: "Tip 2 diyabet tanısını koy ve tedaviye başla",
          why: "İki testte tanı eşiğinin üzerinde; metformin ilk seçenek, B12 izlemiyle."
        },
        {
          title: "Gebelik planlamasını ve kontrasepsiyonu konuş",
          why: "Plansız gebelik kontrolsüz glukozla malformasyon riskini artırır; gebelik öncesi HbA1c < %6,5 hedeflenir."
        },
        {
          title: "Bütçeye uygun, Türk mutfağına dayalı beslenme planı",
          why: "Baklagil, bulgur, yumurta, yoğurt, mevsim sebzesi; ekmek ve çayda şekeri azaltma. Pahalı listeler uyumu bozar."
        },
        {
          title: "Demir eksikliğini tedavi et",
          why: "Ferritin 14; HbA1c'yi de yalancı yükseltebilir."
        },
        {
          title: "Çocukları ve aileyi de kapsayan değişiklik",
          why: "Ailenin birlikte uygulayabileceği değişiklik sürdürülebilir; çocuklarda da obezite riski var."
        },
        {
          title: "Tarama zincirini kur",
          why: "Yıllık göz, ayak, idrar albümin ve lipid kontrolü; sosyal hizmet ve ücretsiz programlar."
        }
      ],
      pearl: "Gebelik diyabeti doğumla bitmez: doğumdan 4–12 hafta sonra OGTT ve ömür boyu en az 3 yılda bir tarama gerekir.",
      pitfall: "Düşük gelirli hastaya karşılayamayacağı “ideal” bir liste vermek; plan uygulanamaz ve hasta takipten kopar."
    },
    {
      id: "m08-p6",
      title: "HbA1c %6,2 “mükemmel”, ama düşüyor: yaşlıda aşırı tedavi",
      who: "81 yaşında erkek, hafif bilişsel bozukluğu olan, ilaçlarını kızının haftalık kutuya hazırladığı emekli öğretmen",
      tags: ["erkek", "80'ler", "bilişsel bozulma", "sülfonilüre", "polifarmasi", "hipoglisemi"],
      system: "Enerji / İletişim / Yapısal",
      level: 3,
      complaint: "Kızı: “Son ayda iki kez düştü, bir sabah konuşması bozuk, terli bulduk; şekerine bakınca 46 çıktı.”",
      history: "25 yıldır tip 2 diyabet. İlaçları: glimepirid 4 mg, metformin 2 × 1000 mg, sitagliptin, metoprolol, amlodipin, ramipril, atorvastatin, aspirin, tamsulosin, omeprazol ve uyku için difenhidramin içeren bir ürün. Son 6 ayda iştahı azalmış, 5 kg vermiş. Doktoru HbA1c'si %6,2 olduğu için “şekeriniz mükemmel” demiş. Kızı yoğun çalıştığı için babası öğle yemeğini sık atlıyor. Gece idrara kalkarken bir kez düşmüş.",
      findings: [
        "HbA1c %6,2; CGM ile 2 haftalık izlem: zamanın %9'u < 70 mg/dL, çoğu gece",
        "eGFR 38, B12 162 pg/mL",
        "Ortostatik sistolik düşüş 26 mmHg",
        "Mini-Cog 2/5; Timed Up and Go 18 sn",
        "Na 134 mmol/L"
      ],
      redFlags: [
        "Düzey 3 hipoglisemi (konuşma bozukluğu, yardıma ihtiyaç): inme ile karıştırılabilir, aritmi ve ölüm riski; aynı gün rejim değişikliği",
        "Düşmeler: kırık ve kafa içi kanama sorgusu (aspirin)"
      ],
      atm: {
        a: ["İleri yaş, uzun diyabet süresi, KBH evre 3b"],
        t: ["Azalan iştah ve kilo kaybı", "eGFR düşüşüyle birikmiş sülfonilüre"],
        m: [
          "Aşırı sıkı glisemik hedef",
          "Polifarmasi ve antikolinerjik yük",
          "Bilişsel bozukluk ve öğün atlama",
          "B12 eksikliği"
        ]
      },
      priorities: [
        {
          title: "Glimepiridi hemen kes",
          why: "eGFR 38'de birikir; ciddi ve uzun süren hipogliseminin ana nedeni."
        },
        {
          title: "Glisemik hedefi gevşet",
          why: "Bilişsel bozukluğu ve düşmeleri olan yaşlıda HbA1c < %8–8,5 yeterlidir; < %6,5 risktir."
        },
        {
          title: "Metformini eGFR'ye göre azalt, B12'yi yerine koy",
          why: "eGFR 30–45'te en fazla 1000 mg/gün; B12 eksikliği bilişsel ve nörolojik bulguları ağırlaştırabilir."
        },
        {
          title: "Antikolinerjik ve düşme riski artıran ilaçları çıkar",
          why: "Difenhidramin bilişsel bozulma ve düşmeyi artırır; ortostatik hipotansiyon için antihipertansifler gözden geçirilir."
        },
        {
          title: "Öğün ve ilaç güvenliği için bakım planı",
          why: "Öğle yemeği desteği, evde yardım, hipoglisemi belirtilerinin aileye öğretilmesi, gerekirse CGM alarmı."
        },
        {
          title: "Kilo kaybı ve kırılganlığı değerlendir",
          why: "İstemsiz 5 kg kayıp malignite, depresyon veya malnütrisyon açısından araştırılır; protein ve kuvvet programı."
        }
      ],
      pearl: "Kırılgan yaşlıda sülfonilüre ile düşük HbA1c başarı değil, alarmdır: hipoglisemi ve düşmeyi sorun.",
      pitfall: "Yaşlıda HbA1c düşüklüğünü “mükemmel kontrol” sayıp ilaçları sürdürmek; gece hipoglisemileri düşme ve inme benzeri tablolar olarak döner."
    },
    {
      id: "m08-p7",
      title: "Ramazan'da oruç tutmak isteyen diyabetli pazarcı",
      who: "52 yaşında erkek, semt pazarında sebze satıcısı, her yıl Ramazan orucu tutuyor",
      tags: ["erkek", "50'ler", "Ramazan orucu", "insülin", "sülfonilüre"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "Geçen Ramazan iki kez pazarda bayılacak gibi oldum, bu yıl da oruç tutmak istiyorum.",
      history: "8 yıldır tip 2 diyabet. Metformin 2 × 1000 mg, glibenklamid 2 × 5 mg ve gece bazal insülin glarjin 22 ünite. Geçen yıl oruçta ilaçlarını değiştirmemiş, ikindi saatlerinde pazarda iki kez titreme-terleme olmuş ama orucu bozmamak için şeker almamış. İftarda bol pide, kızartma ve güllaç; sahuru çoğu zaman atlıyor. Yaz Ramazanında 15–16 saat oruç ve sıcakta ağır iş söz konusu. Kan şekerini ölçmenin orucu bozduğunu düşünüyor.",
      findings: [
        "HbA1c %7,8; son 3 ayda ağır hipoglisemi yok",
        "eGFR 74; idrar albümin/kreatinin 45 mg/g",
        "BKİ 31, TA 142/88 mmHg",
        "Hipoglisemi farkındalığı korunmuş"
      ],
      redFlags: [
        "Geçen yıl hipoglisemi yaşarken orucu bozmama: bu yıl açık oruç bozma eşikleri öğretilmeli",
        "Sıcakta ağır iş ve dehidratasyon"
      ],
      atm: {
        a: ["Uzun süreli tip 2 diyabet"],
        t: ["Ramazan'da öğün düzeninin değişmesi"],
        m: [
          "Uzun etkili ve hipoglisemi riski yüksek glibenklamid",
          "Sahur atlama, iftarda yüksek glisemik yük",
          "Sağlık inançları (ölçümün orucu bozduğu düşüncesi)",
          "Sıcakta fiziksel iş"
        ]
      },
      priorities: [
        {
          title: "Ramazan'dan 6–8 hafta önce IDF-DAR risk değerlendirmesi",
          why: "Orta-yüksek risk sınırında; eğitim ve rejim değişikliğiyle güvenli oruç planlanabilir."
        },
        {
          title: "Glibenklamidi daha güvenli bir ajanla değiştir",
          why: "Gliklazid MR (iftarda) veya DPP-4 inhibitörü; glibenklamid uzun etkili ve hipoglisemi riski en yüksek sülfonilüredir."
        },
        {
          title: "Bazal insülini yaklaşık %15–30 azalt ve iftara/sahura göre zamanla",
          why: "Uzun açlıkta hipoglisemiyi önler; ilk günler sık ölçümle titrasyon."
        },
        {
          title: "Ölçümün orucu bozmadığını ve oruç bozma eşiklerini öğret",
          why: "< 70 veya > 300 mg/dL ya da belirti varsa oruç bozulur; dinî otoritelerin görüşünü de paylaşmak ikna edicidir."
        },
        {
          title: "Sahuru geç ye, iftarı iki aşamaya böl",
          why: "Hurma-su-çorba ile aç, sonra tabak modeliyle ana öğün; kızartma ve tatlıyı sınırla, bol sıvı."
        },
        {
          title: "Ramazan sonrası değerlendirme",
          why: "Hipoglisemi olayları, kilo, HbA1c ve albüminüri; tansiyon ve böbrek koruyucu tedavi gözden geçirilir."
        }
      ],
      pearl: "Ramazan'da en riskli ilaç glibenklamiddir; değiştirin. Ölçüm orucu bozmaz, < 70 mg/dL ise oruç bozulur.",
      pitfall: "Ya “diyabetli oruç tutamaz” deyip hastayı yalnız bırakmak ya da ilaçları değiştirmeden oruca onay vermek."
    },
    {
      id: "m08-p8",
      title: "Kronik böbrek hastalığı ve diyabet: hangi ilaç, hangi protein, hangi HbA1c?",
      who: "66 yaşında kadın, KBH evre 3b ve tip 2 diyabet, emekli tekstil işçisi",
      tags: ["kadın", "60'lar", "kronik böbrek hastalığı", "polifarmasi", "çok sistemli"],
      system: "Enerji / Taşıma / Biyotransformasyon",
      level: 3,
      complaint: "Böbrek değerlerim kötüleşiyor, ayaklarım şişiyor, ne yiyeceğimi bilmiyorum; biri “yüksek protein ye” diyor, biri “hiç et yeme”.",
      history: "15 yıldır tip 2 diyabet, 10 yıldır hipertansiyon. İlaçları: metformin 2 × 1000 mg, gliklazid MR 60 mg, losartan 50 mg, amlodipin 10 mg, atorvastatin 20 mg, eklem ağrısı için sık naproksen. Komşusunun önerisiyle yüksek doz magnezyum ve bitkisel “böbrek temizleyici” çay içiyor. Zayıflamak için internetten yüksek proteinli diyet listesi almış. Son bir yılda eGFR 48'den 36'ya düşmüş.",
      findings: [
        "eGFR 36 mL/dk/1,73 m², idrar albümin/kreatinin 640 mg/g",
        "HbA1c %6,8; Hb 10,2 g/dL, ferritin 85 ng/mL, TSAT %16",
        "K 5,3 mmol/L, Mg 2,9 mg/dL (yüksek), bikarbonat 20 mmol/L",
        "TA 148/90 mmHg; bilateral pretibial ödem",
        "Kalsiyum normal, fosfor üst sınırda, PTH hafif yüksek"
      ],
      redFlags: [
        "Hızlı eGFR kaybı (yılda > 5 mL/dk): nefroloji sevki, NSAİİ ve nefrotoksik bitkiler kesilmeli",
        "Hipermagnezemi ve hiperkalemi: takviye kesilir, EKG değerlendirilir"
      ],
      atm: {
        a: ["Uzun süreli diyabet ve hipertansiyon"],
        t: ["Düzenli NSAİİ kullanımı"],
        m: [
          "Kontrolsüz tansiyon ve albüminüri",
          "Nefrotoksik ve birikebilen takviyeler",
          "Doza uyarlanmamış metformin ve sülfonilüre",
          "KBH anemisi ve demir eksikliği"
        ]
      },
      priorities: [
        {
          title: "Naproksen, magnezyum ve bitkisel çayı kes",
          why: "NSAİİ eGFR kaybını hızlandırır ve potasyumu yükseltir; magnezyum KBH'de birikir."
        },
        {
          title: "Organ koruyucu tedaviyi kur",
          why: "SGLT2 inhibitörü (eGFR ≥ 20 ile başlanabilir), losartanı tolere edildiği maksimum doza titre et, gerekirse finerenon veya GLP-1 agonisti; albüminüriyi azaltmak birincil hedeftir."
        },
        {
          title: "Metformini ve sülfonilüreyi eGFR'ye göre ayarla",
          why: "eGFR 30–45'te metformin en fazla 1000 mg/gün; gliklazid hipoglisemi riski nedeniyle azaltılır veya değiştirilir."
        },
        {
          title: "HbA1c'yi dikkatli yorumla",
          why: "KBH anemisi ve olası demir/EPO tedavisi HbA1c'yi saptırır; gerekirse CGM veya fruktozamin."
        },
        {
          title: "Protein ve potasyumu böbreğe göre planla",
          why: "Yaklaşık 0,8 g/kg/gün protein, bitkisel protein ağırlıklı Akdeniz tipi plan; yüksek protein diyeti bırakılır, potasyum diyetisyenle ayarlanır."
        },
        {
          title: "Anemi ve mineral-kemik bozukluğunu değerlendir",
          why: "TSAT < %20 demir eksikliğini gösterir; PTH ve fosfor nefrolojiyle izlenir."
        }
      ],
      pearl: "KBH'li diyabette SGLT2 inhibitörü glukoz için değil böbrek için verilir; eGFR 20'nin üzerindeyse başlanabilir.",
      pitfall: "KBH'li hastaya genel popülasyonun “yüksek protein, bol magnezyum, böbrek çayı” önerilerini kopyalamak; nefrotoksik yük artar."
    }
  ],
  caseStudy: {
    title: "Sessiz ilerleyen metabolik tablo",
    patient: "51 yaşında kadın, banka şube yöneticisi (kurgusal vaka)",
    story: "Zeynep Hanım 51 yaşında, banka şube yöneticisi. Bir yıldır adetleri düzensiz, sıcak basmaları başlamış. Üç yılda 8 kg almış, beli kalınlaşmış. Öğle yemeğinden sonra gözleri kapanıyor, tatlı isteği artmış. Gençliğinde PCOS tanısı almış, ilk gebeliğinde gebelik diyabeti geçirmiş. Annesi ve dayısı tip 2 diyabetli.\n\nSabah simit ve şekerli çay, öğlen masa başında pilav, makarna veya börek; akşam yemeği 21.00'de, ardından televizyon karşısında atıştırma. Günde yaklaşık 2000 adım. Gece 6 saat, bölünmüş uyku. Boy 1,65 m, kilo 82 kg, bel 97 cm, TA 136/84 mmHg.\n\nAçlık glukozu 109 mg/dL, HbA1c %6,1, TG 210 mg/dL, HDL 46 mg/dL, ALT 48 U/L, AST 41 U/L, trombosit 210.000/µL, açlık insülini 18 µU/mL. Hemogram ve TSH normal. Ultrasonda grade 2 karaciğer yağlanması. Bir “insülin direnci detoks programı” ve CGM satın almayı düşünüyor.",
    questions: [
      {
        q: "Laboratuvarı standart ölçütlere göre yorumlayın; hangi hesaplamayı yaparsınız, hangisini yapmazsınız?",
        answer: "Açlık glukozu ve HbA1c prediyabet aralığında. Metabolik sendromun beş ölçütü de karşılanıyor (bel, TG, HDL, tansiyon, glukoz); TG/HDL yaklaşık 4,6. Yağlanma + kardiyometabolik risk = MASLD. Yapılması gereken hesap FIB-4'tür: yaş 51, AST 41, ALT 48, trombosit 210 ile yaklaşık 1,4; belirsiz aralığın alt sınırında, elastografi düşünülür. HOMA-IR (yaklaşık 4,8) hesaplanabilir ama yönetimi değiştirmez; insülin ölçümleri standart değildir ve tanı aracı değildir."
      },
      {
        q: "Risk etkenlerini öncelik sırasına koyun.",
        answer: "Birinci: PCOS ve gebelik diyabeti öyküsü + aile öyküsü + prediyabet; diyabete geçiş riski yüksek, DPP ölçütlerine göre metformin de düşünülebilecek grup. İkinci: MASLD ve fibroz riski. Üçüncü: perimenopoz geçişi; viseral yağ birikimi ve insülin direncini artırır, vazomotor belirtiler uykuyu bozar. Dördüncü: uyku (6 saat, bölünmüş) ve olası OSA; STOP-BANG ile taranır. Beşinci: hareketsizlik (2000 adım) ve kas kaybı riski. Altıncı: rafine karbonhidrat ağırlıklı kahvaltı-öğle yemeği, geç akşam yemeği ve gece atıştırması."
      },
      {
        q: "Detoks programı ve CGM isteğine nasıl yanıt verirsiniz?",
        answer: "Ticari detoks programlarının insülin direnci veya MASLD'de etkinliği yoktur; bazı bitkisel ürünler karaciğere zarar verebilir ve yağlı karaciğerde ek risktir. Kanıtlanmış yol yaşam tarzı programıdır (DPP: %7 kilo kaybı + 150 dk/hafta aktivite ile yaklaşık %58 risk azalması; karaciğerde %7–10 kayıpla MASH iyileşmesi). CGM diyabeti olmayan kişide uzun dönem yarar kanıtı olmayan bir araçtır; 2 haftalık, diyetisyen eşliğinde bir öğrenme dönemi olarak kullanılabilir. Sağlıklı kişide de 140 mg/dL üstü kısa yükselişlerin normal olduğu ve sürekli izlemenin besin kaygısı yaratabileceği anlatılır."
      },
      {
        q: "Üç aylık planı öncelik sırasıyla kurun.",
        answer: "Hafta 0: tanıyı ve riskleri kayda geçirmek; FIB-4 ve gerekirse elastografi, STOP-BANG, kardiyovasküler risk hesabı; perimenopozal belirtiler için tedavi seçeneklerini konuşmak (vazomotor belirtiler uykuyu düzeltmenin anahtarı). Ay 1: kahvaltıyı proteinli hâle getirmek (yumurta, peynir, zeytin, sebze, bir dilim tam tahıllı ekmek), şekersiz çay, öğle ve akşam yemeği sonrası 10–15 dk yürüyüş, akşam yemeğini 19.30'a çekmek. Ay 2: öğle yemeğinde tabak modeli ve yemek sırası; adım sayısını 7000'e, haftalık aktiviteyi 150 dakikaya çıkarmak. Ay 3: haftada 2 gün kuvvet antrenmanı, uyku penceresinin sabitlenmesi. Ay 3 sonunda glukoz, HbA1c, lipid, karaciğer testleri, kilo ve bel çevresi; ilerleme yetersizse metformin. İlk hedef %5–7 kalıcı kilo kaybıdır."
      }
    ]
  },
  glossary: [
    {
      term: "İnsülin",
      def: "Pankreasın beta hücrelerinden salgılanan, glukozun hücrelere girmesini ve depolanmasını sağlayarak kan şekerini düşüren hormon."
    },
    {
      term: "Glukagon",
      def: "Pankreasın alfa hücrelerinden salgılanan, açlıkta karaciğerden glukoz salınımını artırarak kan şekerini yükselten hormon."
    },
    {
      term: "GLUT4",
      def: "Kas ve yağ hücrelerinde insülin veya kas kasılması sinyaliyle hücre zarına çıkan glukoz taşıyıcısı."
    },
    {
      term: "İnsülin direnci",
      def: "Hücrelerin insülinin mesajına normalden daha az yanıt vermesi; pankreasın daha fazla insülin salgılamasına yol açar."
    },
    {
      term: "Prediyabet",
      def: "Kan şekerinin normalin üzerinde ama diyabet eşiğinin altında olduğu durum (açlık glukozu 100–125 mg/dL veya HbA1c yüzde 5,7–6,4)."
    },
    {
      term: "HbA1c",
      def: "Hemoglobine bağlanmış şekerin oranı; son 2–3 ayın ortalama kan şekerini yansıtır."
    },
    {
      term: "OGTT (oral glukoz tolerans testi)",
      def: "75 gram glukoz içildikten 2 saat sonra kan şekerinin ölçüldüğü test."
    },
    {
      term: "Metabolik sendrom",
      def: "Bel çevresi, trigliserit, HDL, kan basıncı ve açlık glukozundan en az üçünün eşik değerleri aştığı risk etkenleri kümesi."
    },
    {
      term: "HOMA-IR",
      def: "Açlık insülini ve glukozundan hesaplanan insülin direnci tahmin indeksi; standartlaştırılmamıştır ve tanı aracı değildir."
    },
    {
      term: "MASLD",
      def: "Metabolik işlev bozukluğuyla ilişkili steatotik karaciğer hastalığı; eski adı alkolsüz yağlı karaciğer hastalığı (NAFLD)."
    },
    {
      term: "FIB-4",
      def: "Yaş, AST, ALT ve trombosit sayısından hesaplanan, karaciğer fibroz riskini tahmin eden skor."
    },
    {
      term: "Glisemik indeks (Gİ)",
      def: "Bir besindeki karbonhidratın kan şekerini saf glukoza göre ne kadar hızlı yükselttiğinin ölçüsü."
    },
    {
      term: "Glisemik yük (GY)",
      def: "Glisemik indeks ile porsiyondaki karbonhidrat miktarını birlikte hesaba katan ölçü."
    },
    {
      term: "İnkretinler (GLP-1, GIP)",
      def: "Yemekle bağırsaktan salgılanan, insülin salgısını artıran ve tokluk hissi veren hormonlar."
    },
    {
      term: "Sürekli glukoz monitörü (CGM)",
      def: "Deri altındaki dokuda glukozu birkaç dakikada bir ölçen giyilebilir cihaz."
    }
  ]
});
