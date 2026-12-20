window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m06",
  no: 6,
  title: "Savunma ve Onarım: Bağışıklık ve İnflamasyon",
  subtitle: "Koruyan ateş, yakan ateş: bağışıklık sistemi, kronik inflamasyon ve otoimmünite",
  scene: "immune",
  objectives: [
    "Doğal ve edinsel bağışıklığın klinik karşılıklarını (nötropeni, lenfopeni, eozinofili, hipogamaglobulinemi) hemogram ve basit testlerle yorumlayabilmek.",
    "Tekrarlayan enfeksiyonda birincil ve ikincil bağışıklık yetmezliğini ayırt eden değerlendirme sırasını kurabilmek.",
    "hs-CRP, ESR ve ferritinin yorumlanmasında eşikleri, tuzakları (hs-CRP > 10, ESR-CRP ayrışması, inflamasyonda ferritin) ve sonraki adımları uygulayabilmek.",
    "Kronik düşük dereceli inflamasyonun kaynaklarını (viseral yağ, periodontitis, sigara, uyku, gizli enfeksiyon) öncelik sırasıyla aramak.",
    "Erken romatoid artrit, lupus ve çölyakta “pencere” kavramını, otoantikorların ön test olasılığına bağlı yorumunu ve sevk ölçütlerini uygulayabilmek.",
    "Uzun süreli kortikosteroid ve DMARD kullanan hastada kemik, metabolik, enfeksiyon ve adrenal güvenlik izlemini planlayabilmek.",
    "Akdeniz tipi beslenme, omega-3, kurkumin ve D vitamininin kanıtını ve etkileşimlerini klinik kararla ilişkilendirebilmek."
  ],
  lessons: [
    {
      id: "m06-l1",
      title: "Bağışıklık Sistemine Giriş: İki Katmanlı Savunma",
      minutes: 20,
      scene: "immune",
      sceneState: "acute",
      sceneCaption: "Ne görüyorsunuz: Bir yaralanma ya da enfeksiyon bölgesine hızla toplanan bağışıklık hücreleri. Hücrelerin damardan dokuya geçtiğine ve tehdidin çevresinde yoğunlaştığına dikkat edin; bu, sağlıklı ve sınırlı bir akut yanıttır.",
      blocks: [
        {
          type: "p",
          text: "Savunma ve Onarım düğümünde klinik soru iki yönlüdür: Bağışıklık **yetersiz mi** (tekrarlayan, ağır, olağandışı enfeksiyonlar) yoksa **yanlış hedefli veya sönmeyen mi** (alerji, otoimmünite, kronik inflamasyon)? Bu ders temel mimariyi yalnızca bu iki klinik soruya cevap verecek kadar özetler."
        },
        {
          type: "h",
          text: "Temel soru: Ben ve ben olmayan"
        },
        {
          type: "p",
          text: "Bağışıklık sisteminin en temel görevi bir ayrım yapmaktır: Neye saldırmalı, neye tolerans göstermeli? Mikroplar, zararlı maddeler ve hasarlı hücreler “tehlike”dir. Kendi dokularımız, yediğimiz besinler ve bağırsaktaki yararlı bakteriler ise “tolere edilmesi gereken”dir. Sağlık, bu ayrımın doğru yapılmasına bağlıdır. Ayrım bozulduğunda iki tür sorun çıkar: Sistem tehdide yetersiz yanıt verirse sık ve ağır enfeksiyonlar görülür (bağışıklık yetmezliği); zararsız bir şeye ya da kendi dokusuna saldırırsa **alerji** veya **otoimmün hastalık** ortaya çıkar."
        },
        {
          type: "h",
          text: "Birinci katman: Fiziksel bariyerler"
        },
        {
          type: "p",
          text: "Savunmanın ilk hattı aslında hücreler değil, **bariyerlerdir**: deri, solunum yollarının mukusu ve titrek tüyleri, mide asidi, gözyaşındaki lizozim enzimi, bağırsağın tek katlı hücre duvarı ve bu duvarın üzerindeki mukus tabakası. Bağırsak yüzeyinin büyüklüğü düşünüldüğünde (kabaca bir tenis kortu mertebesinde olduğu sıkça söylenir), vücudun dış dünyayla en geniş temas yüzeyinin bağırsak olduğu anlaşılır. Bağışıklık hücrelerinin büyük bir kısmının bağırsak çevresinde yerleşmesi bu yüzdendir. Modül 4'te öğrendiğiniz bağırsak bariyeri konusu, burada bağışıklıkla buluşur."
        },
        {
          type: "h",
          text: "İkinci katman: Doğal (doğuştan) bağışıklık"
        },
        {
          type: "p",
          text: "**Doğal bağışıklık ([[innate immunity]])**, doğuştan sahip olduğumuz, hızlı ama özgül olmayan savunmadır. Bir mahallenin bekçilerine benzer: Herkesin yüzünü tanımazlar ama şüpheli bir hareket gördüklerinde dakikalar içinde müdahale ederler. Doğal bağışıklık hücreleri mikropların ortak özelliklerini (örneğin bakteri duvarındaki belirli molekülleri) tanıyan **örüntü tanıma reseptörleri** taşır. Bunların en bilineni **Toll benzeri reseptörlerdir (TLR)**."
        },
        {
          type: "list",
          items: [
            "**Hız:** Dakikalar-saatler içinde devreye girer.",
            "**Özgüllük:** Düşüktür; genel tehlike işaretlerini tanır.",
            "**Bellek:** Klasik anlamda yoktur; aynı mikroba ikinci kez de benzer biçimde yanıt verir (yine de “eğitilmiş bağışıklık” denen bir tür uzun süreli ayarlama olabildiği araştırılmaktadır).",
            "**Başlıca oyuncular:** Nötrofiller, makrofajlar, dendritik hücreler, doğal öldürücü (NK) hücreler, mast hücreleri ve kompleman sistemi (kanda dolaşan, mikropları delen ve işaretleyen proteinler)."
          ]
        },
        {
          type: "h",
          text: "Üçüncü katman: Edinsel (kazanılmış) bağışıklık"
        },
        {
          type: "p",
          text: "**Edinsel bağışıklık ([[adaptive immunity]])**, yaşam boyunca karşılaştığımız mikroplara göre şekillenen, yavaş başlayan ama son derece özgül ve hafızalı savunmadır. Bir istihbarat birimine benzer: Belirli bir “suçlunun” yüzünü öğrenmesi birkaç gün sürer ama bir kez öğrendiğinde yıllarca, hatta ömür boyu hatırlar. Aşıların çalışma prensibi budur: Edinsel bağışıklığa zararsız bir “fotoğraf” gösterilir ve gerçek mikropla karşılaşıldığında hızlı ve güçlü bir yanıt hazır olur."
        },
        {
          type: "table",
          head: ["Özellik", "Doğal bağışıklık", "Edinsel bağışıklık"],
          rows: [
            ["Yanıt hızı", "Dakikalar-saatler", "Günler (ilk karşılaşmada)"],
            ["Özgüllük", "Genel tehlike örüntüleri", "Tek bir hedefe çok özgül"],
            ["Bellek", "Sınırlı", "Güçlü ve uzun süreli"],
            [
              "Başlıca hücreler",
              "Nötrofil, makrofaj, dendritik hücre, NK hücresi",
              "T lenfositler, B lenfositler (ve ürettikleri antikorlar)"
            ]
          ]
        },
        {
          type: "callout",
          tone: "info",
          title: "Bağışıklık yetmezliğini ne zaman düşünmeli: SPUR",
          text: "[[**S**erious]] (ağır: pnömoni ile hastaneye yatış, menenjit, sepsis), [[**P**ersistent]] (uzun süren, tedaviye geç yanıt veren), [[**U**nusual]] (olağandışı etken: Pneumocystis, atipik mikobakteri, tekrarlayan Neisseria), [[**R**ecurrent]] (yılda ≥ 2 pnömoni veya ≥ 2 ciddi sinüzit). Yetişkinde yetmezliklerin büyük çoğunluğu **ikincildir**: kontrolsüz diyabet, kortikosteroid ve diğer immünsüpresifler, KBH, siroz, HIV, malnütrisyon, KLL veya miyelom, rituksimab sonrası hipogamaglobulinemi. Tekrarlayan Neisseria enfeksiyonu terminal kompleman eksikliğini, tekrarlayan sinopulmoner enfeksiyon ise ortak değişken immün yetmezliği (CVID) düşündürür."
        },
        {
          type: "priority",
          title: "Tekrarlayan enfeksiyonda değerlendirme sırası",
          items: [
            {
              title: "Anatomik ve lokal nedenler",
              why: "Tekrarlayan idrar yolu enfeksiyonunda rezidü idrar ve taş, tekrarlayan pnömonide bronşektazi ve aspirasyon; en sık nedenler bunlardır."
            },
            {
              title: "İkincil nedenler",
              why: "HbA1c, ilaç listesi (steroid, biyolojik, rituksimab), eGFR, karaciğer, HIV testi."
            },
            {
              title: "Hemogram ve formül",
              why: "Nötropeni, lenfopeni veya atipik hücreler hematolojik maligniteyi ya da ilaç etkisini gösterebilir."
            },
            {
              title: "Serum IgG, IgA, IgM ve protein elektroforezi",
              why: "Hipogamaglobulinemi ve monoklonal gamopati (miyelom) ucuz testlerle yakalanır."
            },
            {
              title: "Aşı yanıtı ve kompleman",
              why: "Pnömokok aşı yanıtı ve CH50; ancak ilk dört basamak açıklamazsa immünolojiye sevkle birlikte."
            }
          ]
        },
        {
          type: "h",
          text: "İki katmanın iş birliği"
        },
        {
          type: "p",
          text: "Bu iki sistem birbirinden ayrı çalışmaz. Doğal bağışıklık hücreleri, özellikle **dendritik hücreler**, yakaladıkları mikrop parçalarını lenf bezlerine taşıyarak T hücrelerine “gösterir”; buna **antijen sunumu** denir. T hücreleri böylece eğitilir ve harekete geçer. Edinsel bağışıklık da ürettiği antikorlarla mikropları işaretleyerek doğal bağışıklık hücrelerinin onları daha kolay yutmasını sağlar. Bu karşılıklı konuşmanın dili, bir sonraki derste göreceğimiz **sitokinlerdir**."
        },
        {
          type: "callout",
          tone: "info",
          title: "Bağışıklığı “güçlendirmek” mi, “dengelemek” mi?",
          text: "Reklamlarda sıkça “bağışıklığı güçlendiren” ürünler görürsünüz. Ancak bağışıklık sistemi bir kas değildir; daha güçlü olması her zaman daha iyi değildir. Aşırı aktif bir bağışıklık sistemi alerji, otoimmün hastalık ve kronik iltihap demektir. Doğru hedef, sistemin **dengeli ve iyi düzenlenmiş** olmasıdır: tehdide hızlı ve yeterli yanıt verip, iş bitince sakinleşebilmesi. Bu modülün temel mesajı budur."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi",
          text: "Güçlü kanıt: Doğal ve edinsel bağışıklığın temel işleyişi, aşıların koruyuculuğu ve bariyerlerin önemi temel immünolojidir. Güçlü kanıt: Yeterli uyku, dengeli beslenme ve düzenli egzersizin bağışıklık işlevini desteklediği ve aşılara yanıtı iyileştirebildiği gösterilmiştir. Zayıf veya tartışmalı: Sağlıklı kişilerde ticari “bağışıklık güçlendirici” karışımların enfeksiyonları anlamlı biçimde önlediği iddiaları; çoğu için sağlam kanıt yoktur."
        }
      ],
      pearls: [
        "SPUR: ağır, uzun süren, olağandışı, tekrarlayan. İkisi varsa bağışıklık yetmezliğini araştırın; yetişkinde neden çoğunlukla ikincildir.",
        "Tekrarlayan Neisseria enfeksiyonu: terminal kompleman eksikliği. Ekulizumab kullanan hastada meningokok aşısı zorunludur.",
        "Rituksimab sonrası tekrarlayan sinüzit ve pnömoni: önce serum IgG; hipogamaglobulinemi aylar-yıllar sürebilir.",
        "Tekrarlayan enfeksiyonda serum protein elektroforezi ucuzdur ve miyelomu yakalar; yaşlıda unutmayın.",
        "Bağışıklık “güçlendirilmez”, düzenlenir: aşırı yanıt alerji ve otoimmünite demektir."
      ],
      quiz: [
        {
          q: "Antijen sunumunda en önemli rolü hangi hücre oynar?",
          options: ["Kırmızı kan hücresi", "Dendritik hücre", "Yağ hücresi", "Trombosit"],
          answer: 1,
          explain: "Dendritik hücreler mikrop parçalarını yakalayıp lenf bezlerine taşır ve T hücrelerine sunar. Böylece doğal ve edinsel bağışıklık arasında köprü kurarlar."
        },
        {
          q: "Romatoid artrit nedeniyle 2 yıl önce rituksimab almış 58 yaşında kadın, son bir yılda üç sinüzit ve bir pnömoni geçiriyor. İlk istenecek en yararlı test hangisidir?",
          options: [
            "IgG gıda hassasiyeti paneli",
            "Serum IgG, IgA, IgM düzeyleri",
            "Tükürük kortizol testi",
            "Vitamin C düzeyi"
          ],
          answer: 1,
          explain: "Rituksimab B hücrelerini tüketir ve bazı hastalarda uzun süreli hipogamaglobulinemi yapar. IgG düşükse ve ciddi enfeksiyonlar sürüyorsa immünoglobulin replasmanı ve sonraki doz kararları immünoloji/romatolojiyle planlanır."
        },
        {
          q: "19 yaşında erkek iki yıl içinde iki kez meningokokal menenjit geçiriyor. En olası altta yatan sorun hangisidir?",
          options: [
            "Selektif IgA eksikliği",
            "Terminal kompleman (C5–C9) eksikliği",
            "D vitamini eksikliği",
            "Stres"
          ],
          answer: 1,
          explain: "Membran atak kompleksi Neisseria'ya karşı kritik bir savunmadır. Tekrarlayan veya nadir serogruplu Neisseria enfeksiyonunda CH50 ile tarama yapılır; hasta ve ailesi aşılanır."
        },
        {
          q: "Kontrolsüz diyabeti olan (HbA1c %10,2) hastada tekrarlayan deri apsesi ve idrar yolu enfeksiyonu varsa, bağışıklık açısından en olası mekanizma hangisidir?",
          options: [
            "Birincil antikor eksikliği",
            "Hiperglisemiye bağlı nötrofil kemotaksisi, fagositozu ve oksidatif öldürmenin bozulması",
            "Kompleman fazlalığı",
            "Eozinofili"
          ],
          answer: 1,
          explain: "Glukoz yaklaşık 200 mg/dL'nin üzerinde seyrettikçe nötrofil işlevleri bozulur; glukozüri ayrıca üriner enfeksiyon riskini artırır. Glisemik kontrol bu hastada en güçlü “bağışıklık müdahalesi”dir."
        },
        {
          type: "order",
          q: "Tekrarlayan enfeksiyonla gelen yetişkinde değerlendirme sırasını kurun.",
          items: [
            "Anatomik ve lokal nedenleri araştırmak",
            "İkincil nedenleri aramak (HbA1c, ilaçlar, eGFR, HIV)",
            "Hemogram ve formül",
            "Serum immünoglobulinleri ve protein elektroforezi",
            "Aşı yanıtı, kompleman ve immünoloji sevki"
          ],
          explain: "Önce sık ve düzeltilebilir olan (anatomi, diyabet, ilaç), sonra ucuz tarama testleri, en son özel immünolojik testler. Bu sıra hem maliyet hem tanı verimi açısından en akılcı olanıdır."
        }
      ]
    },
    {
      id: "m06-l2",
      title: "Hücreler ve Haberciler: Makrofajdan Sitokinlere",
      minutes: 25,
      scene: "cell",
      sceneState: "membrane",
      sceneCaption: "Ne görüyorsunuz: Bir hücrenin zarı ve üzerindeki reseptörler. Bağışıklık hücreleri birbirleriyle bu zar reseptörlerine bağlanan sitokinler aracılığıyla konuşur; zar yüzeyindeki yapılara odaklanın.",
      blocks: [
        {
          type: "p",
          text: "Hemogramdaki lökosit formülü, bağışıklık durumuna en ucuz penceredir. Bu ders hücreleri işlevleriyle birlikte, ama asıl olarak **anormal formülü nasıl yorumlayacağınızı** öğretir: hangi sayı tehlikelidir, hangisi ilaçtır, hangisi gözden kaçmış bir tanıdır."
        },
        {
          type: "h",
          text: "Doğal bağışıklığın hücreleri"
        },
        {
          type: "steps",
          items: [
            {
              title: "Nötrofiller",
              text: "Bakteri ve mantara karşı ilk hat. Mutlak nötrofil sayısı (ANC) < 1500/µL nötropeni, < 500/µL ağır nötropenidir. Ağır nötropenide ateş tıbbi acildir. Steroid nötrofili yapar (kemik iliğinden salınım, damar duvarından ayrılma); tek başına enfeksiyon göstergesi değildir."
            },
            {
              title: "Monosit/makrofajlar",
              text: "Fagositoz ve sitokin orkestrası. M1 (pro-inflamatuvar) ve M2 (onarıcı) uçlar arasında esnek bir yelpaze. Viseral yağ dokusundaki makrofaj birikimi kronik inflamasyonun ana kaynağıdır (Ders 4). Kalıcı monositoz kronik enfeksiyon (TB), inflamatuvar barsak hastalığı ve KMML'yi düşündürür."
            },
            {
              title: "NK hücreleri",
              text: "Virüslü ve tümör hücrelerini antikor gerektirmeden öldürür. Ticari “NK hücre aktivitesi” testlerinin klinik yönlendirici değeri yoktur."
            },
            {
              title: "Mast hücreleri ve bazofiller",
              text: "IgE aracılı alerjide histamin ve triptaz salgılar. Anafilaksi şüphesinde 1–2 saat içinde alınan serum triptazı tanıyı destekler."
            },
            {
              title: "Eozinofiller",
              text: "Parazit savunması ve alerjik inflamasyon. > 500/µL eozinofili, > 1500/µL hipereozinofilidir ve organ hasarı açısından değerlendirilir."
            }
          ]
        },
        {
          type: "h",
          text: "Edinsel bağışıklığın hücreleri: Lenfositler"
        },
        {
          type: "list",
          items: [
            "**Yardımcı T hücreleri (CD4+)**: Ordunun komutanlarıdır. Hangi tür yanıtın verileceğine karar verir ve diğer hücreleri yönlendirirler. Farklı alt tipleri vardır: Th1 (virüs ve hücre içi mikroplar), Th2 (parazitler; aşırı çalıştığında alerji), Th17 (bakteri ve mantarlar; aşırı çalıştığında bazı otoimmün hastalıklar).",
            "**Sitotoksik T hücreleri (CD8+)**: Enfekte olmuş veya kanserleşmiş hücreleri tek tek bulup öldüren keskin nişancılardır.",
            "**Düzenleyici T hücreleri (Treg)**: Barış elçileridir. Bağışıklık yanıtını frenler, kendi dokularımıza ve zararsız maddelere toleransı sağlar. Treg işlevindeki zayıflık otoimmünite ve alerjiyle ilişkilendirilmiştir. İlginç bir şekilde bazı bağırsak bakterilerinin ürettiği kısa zincirli yağ asitleri (örneğin bütirat) Treg gelişimini destekleyebilir; bu, lif tüketiminin bağışıklıkla bağlantısını açıklayan mekanizmalardan biridir.",
            "**B hücreleri ve antikorlar**: B hücreleri olgunlaşınca plazma hücresine dönüşür ve **antikor (immünoglobulin)** üretir. Antikorlar, belirli bir hedefe yapışan Y biçimli proteinlerdir. Başlıca türleri: IgM (ilk yanıt), IgG (uzun süreli koruma, en bol olan), IgA (mukoza yüzeylerinde, örneğin bağırsakta), IgE (alerji ve parazitler).",
            "**Bellek hücreleri**: Enfeksiyon veya aşıdan sonra uzun yıllar yaşayan T ve B hücreleridir; hızlı ikincil yanıtın temelidir."
          ]
        },
        {
          type: "h",
          text: "Sitokinler: Bağışıklığın haberleşme dili"
        },
        {
          type: "p",
          text: "**Sitokinler**, bağışıklık hücrelerinin (ve yağ, kas, bağırsak hücreleri gibi başka hücrelerin de) birbirlerine mesaj göndermek için salgıladığı küçük proteinlerdir. Hormonlara benzerler ama genellikle daha yerel ve kısa ömürlüdürler. Bir benzetmeyle, sitokinler ordunun telsiz konuşmalarıdır: “Burada saldırı var, takviye gönderin”, “Ateşi yükseltin”, “Tehlike geçti, onarıma başlayın”."
        },
        {
          type: "table",
          head: ["Sitokin", "Başlıca etkisi", "Klinik bağlantı"],
          rows: [
            [
              "IL-1 (interlökin-1)",
              "Ateş, iltihabı başlatma",
              "Bazı otoinflamatuvar hastalıklarda hedef alınır"
            ],
            [
              "IL-6 (interlökin-6)",
              "Karaciğerde CRP yapımını uyarır, ateş",
              "Kronik inflamasyonda yüksek; kas egzersizle de geçici olarak salgılar"
            ],
            [
              "TNF-alfa (tümör nekroz faktörü)",
              "Güçlü iltihap uyarıcısı, insülin direncine katkı",
              "Romatoid artrit ve bağırsak hastalıklarında ilaçla baskılanır"
            ],
            [
              "IL-10 ve TGF-beta",
              "İltihabı söndürme, tolerans",
              "Düzenleyici T hücreleri ve onarıcı makrofajlarca salgılanır"
            ]
          ]
        },
        {
          type: "callout",
          tone: "info",
          title: "IL-6'nın iki yüzü",
          text: "IL-6 iyi bir “bağlam önemlidir” örneğidir. Enfeksiyonda ve kronik iltihapta yüksek IL-6 olumsuz bir işarettir. Ama egzersiz sırasında çalışan kaslar da IL-6 salgılar ve bu kısa süreli artış, iltihabı söndüren başka sinyalleri tetikler. Yani aynı molekül, süresine, kaynağına ve bağlamına göre farklı anlamlar taşır. Bu nedenle tek bir sitokin değerine bakarak hüküm vermek doğru değildir."
        },
        {
          type: "h",
          text: "Hemogramı okumak: Kısa bir rehber"
        },
        {
          type: "p",
          text: "**Formülün klinik okuması:** Lenfopeni (< 1000/µL) kortikosteroid, SLE, HIV, lenfoma ve ağır stres/sepsiste görülür. **Nötrofil/lenfosit oranı (NLR)** prognostik bir sistemik inflamasyon göstergesidir ama tanı koydurmaz ve steroidden doğrudan etkilenir. Lökosit sayısı ilaçla kolayca değişir: steroid nötrofili, klozapin, metamizol ve karbimazol agranülositoz, metotreksat ve azatioprin sitopeni yapabilir; bu ilaçları kullanan hastada ateş + boğaz ağrısı aynı gün hemogram gerektirir."
        },
        {
          type: "priority",
          title: "Eozinofili (> 500/µL) değerlendirme sırası",
          items: [
            {
              title: "İlaç reaksiyonu ve DRESS",
              why: "Ateş, döküntü, yüz ödemi ve karaciğer enzim yüksekliğiyle birlikte eozinofili hayatı tehdit edebilir; şüpheli ilaç hemen kesilir."
            },
            {
              title: "Parazitler, özellikle Strongyloides",
              why: "Kırsal kökenli veya göçmen hastada steroid başlamadan önce seroloji; steroid hiperenfeksiyon sendromunu tetikleyebilir."
            },
            {
              title: "Alerjik hastalıklar",
              why: "Astım, atopik dermatit ve alerjik rinit en sık nedendir ama tanı ancak diğerleri düşünüldükten sonra konur."
            },
            {
              title: "Vaskülit ve organ tutulumu",
              why: "Astım + sinüzit + nöropati + eozinofili EGPA'yı düşündürür; kalp, akciğer, sinir tutulumu sorgulanır."
            },
            {
              title: "Hematolojik nedenler",
              why: "> 1500/µL ve açıklanamayan eozinofilide hipereozinofilik sendrom ve miyeloid neoplazmlar için hematoloji."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi",
          text: "Güçlü kanıt: Bağışıklık hücrelerinin işlevleri ve TNF-alfa, IL-6 gibi sitokinlerin rolü; bu bilgiye dayanan biyolojik ilaçlar (örneğin TNF baskılayıcılar) romatoid artrit gibi hastalıklarda etkinliği kanıtlanmış tedavilerdir. Orta düzey kanıt: Lif ve bağırsak bakterilerinin ürettiği kısa zincirli yağ asitlerinin Treg gelişimini desteklemesi (hayvan ve bazı insan verileri). Zayıf veya tartışmalı: Ticari “sitokin panelleri” veya “Th1/Th2 dengesi” testleriyle kişiye özel takviye önerilmesi; bu yaklaşımın klinik değeri gösterilmemiştir."
        }
      ],
      pearls: [
        "Steroid başlamadan önce eozinofilisi olan, kırsal veya göçmen kökenli hastada Strongyloides serolojisi: steroid hiperenfeksiyonu öldürücüdür.",
        "Metamizol, karbimazol veya klozapin kullanan hastada ateş ve boğaz ağrısı: aynı gün hemogram, agranülositozu dışlayın.",
        "Steroid nötrofili ve lenfopeni yapar; steroid alan hastada lökositoz tek başına enfeksiyon kanıtı değildir.",
        "ANC < 500/µL ve ateş: nötropenik ateş, saatler içinde ampirik antibiyotik gerektirir.",
        "Anafilaksi şüphesinde 1–2 saat içinde serum triptazı alın; sonradan tanı tartışmasını çözer."
      ],
      quiz: [
        {
          q: "Düzenleyici T hücrelerinin (Treg) temel görevi nedir?",
          options: [
            "Antikor üretmek",
            "Oksijen taşımak",
            "Bağışıklık yanıtını frenlemek ve toleransı sağlamak",
            "Virüslü hücreleri doğrudan öldürmek"
          ],
          answer: 2,
          explain: "Treg'ler bağışıklığın barış elçileridir. İşlevleri zayıfladığında vücut kendi dokularına veya zararsız maddelere saldırabilir; bu da otoimmünite ve alerjiyle ilişkilidir."
        },
        {
          q: "Ağrı için 10 gündür metamizol kullanan 64 yaşında kadın, 39 °C ateş ve şiddetli boğaz ağrısıyla başvuruyor. En öncelikli adım hangisidir?",
          options: [
            "Bitkisel çay ve istirahat önermek",
            "Aynı gün hemogram ile agranülositozu dışlamak; ANC çok düşükse acil yatış ve metamizolün kesilmesi",
            "Bir hafta sonra kontrol",
            "C vitamini ve çinko başlamak"
          ],
          answer: 1,
          explain: "Metamizol nadir ama ölümcül agranülositoz yapabilir. Ateş + mukozit tablosu bu ilacı kullanan hastada her zaman acil hemogram gerektirir."
        },
        {
          q: "Astımı olan 47 yaşında erkekte kronik sinüzit, ayaklarda uyuşma ve eozinofil 3200/µL saptanıyor. En olası tanı hangisidir?",
          options: [
            "Basit alerjik rinit",
            "Eozinofilik granülomatöz polianjiit (EGPA)",
            "Demir eksikliği",
            "Laktoz intoleransı"
          ],
          answer: 1,
          explain: "Astım + sinüzit + mononöropati + belirgin eozinofili EGPA'nın klasik tablosudur. ANCA (çoğunlukla MPO) ve organ tutulumu araştırılır; romatolojiye hızlı sevk gerekir."
        },
        {
          q: "Ağır KOAH alevlenmesi için yüksek doz steroid başlanacak, Hatay kırsalından gelen ve eozinofilisi olan 70 yaşında hasta için hangi test önceliklidir?",
          options: [
            "IgG gıda paneli",
            "Strongyloides serolojisi (ve gerekirse ampirik ivermektin)",
            "Saç mineral analizi",
            "Homosistein"
          ],
          answer: 1,
          explain: "Strongyloides yıllarca sessiz kalabilir; steroid hiperenfeksiyon ve yaygın hastalığa yol açar, mortalitesi yüksektir. Endemik bölgeden gelen eozinofilik hastada steroid öncesi tarama veya ampirik tedavi önerilir."
        },
        {
          type: "order",
          q: "Eozinofilisi olan bir hastada nedenleri ele alma sırasını kurun.",
          items: [
            "İlaç reaksiyonu ve DRESS",
            "Parazitler (özellikle Strongyloides)",
            "Alerjik hastalıklar",
            "Vaskülit ve organ tutulumu",
            "Hematolojik neoplazmlar"
          ],
          explain: "Önce hemen müdahale gerektiren ve geri döndürülebilen (ilacı kesmek, steroid öncesi paraziti dışlamak), sonra en sık olan (alerji), sonra organ tehdit eden ve nadir nedenler."
        }
      ]
    },
    {
      id: "m06-l3",
      title: "Akut ve Kronik İnflamasyon: Belirteçler ve “Inflammaging”",
      minutes: 25,
      scene: "immune",
      sceneState: "chronic",
      sceneCaption: "Ne görüyorsunuz: Kronik düşük dereceli inflamasyon. Akut durumdan farklı olarak yanıtın hiçbir zaman tam sönmediğine, hücrelerin dokuda sürekli düşük bir aktivite içinde kaldığına dikkat edin.",
      blocks: [
        {
          type: "p",
          text: "İnflamasyon sorunu nadiren varlığıdır; sorun **yer, zaman ve süre** hatasıdır. Klinikte bu farkı en çok CRP, ESR ve ferritinin yorumunda görürsünüz. Bu ders belirteçleri eşikleri ve tuzaklarıyla ele alır."
        },
        {
          type: "h",
          text: "Akut inflamasyon: Koruyan ateş"
        },
        {
          type: "p",
          text: "Akut inflamasyonun klasik bulguları (rubor, calor, tumor, dolor, functio laesa) damar genişlemesi, geçirgenlik artışı ve hücre göçünün görünür sonucudur. Klinik açıdan kritik olan, programın **aktif olarak kapanmasıdır**:"
        },
        {
          type: "steps",
          items: [
            {
              title: "Alarm",
              text: "Hasarlı doku ve mikroplar tehlike sinyalleri yayar. Dokudaki makrofaj ve mast hücreleri bunları algılar."
            },
            {
              title: "Damar genişlemesi",
              text: "Histamin ve diğer aracılar damarları genişletir ve geçirgenliğini artırır: kızarıklık ve sıcaklık bu yüzdendir. Damardan sızan sıvı şişliğe yol açar."
            },
            {
              title: "Hücre göçü",
              text: "Sitokinler ve kemokinler nötrofilleri ve monositleri bölgeye çağırır. Hücreler damar duvarından dokuya geçer."
            },
            {
              title: "Temizlik",
              text: "Nötrofiller ve makrofajlar mikropları ve hasarlı dokuyu yutar."
            },
            {
              title: "Çözülme (rezolüsyon)",
              text: "Bu basamak çok önemlidir ve uzun süre pasif bir süreç sanılmıştır. Oysa iltihabın sönmesi aktif bir programdır: Makrofajlar onarıcı moda geçer, IL-10 ve TGF-beta salgılanır, omega-3 yağ asitlerinden türeyen **özelleşmiş çözücü aracılar (SPM: rezolvinler, protektinler, marezinler)** iltihabın “kapanışını” düzenler."
            },
            {
              title: "Onarım",
              text: "Fibroblastlar yeni bağ dokusu yapar, yeni kılcal damarlar oluşur ve doku iyileşir."
            }
          ]
        },
        {
          type: "h",
          text: "Kronik düşük dereceli inflamasyon: Yakan ateş"
        },
        {
          type: "p",
          text: "Bazı hastalarda inflamasyon kapanmaz: belirgin bulgu yoktur ama CRP ve IL-6 sürekli hafif yüksektir. **Kronik düşük dereceli sistemik inflamasyon** ateroskleroz, tip 2 diyabet, MASLD, depresyon ve sarkopeninin ortak zeminidir ve bu modülün asıl hedefidir."
        },
        {
          type: "p",
          text: "Kronik düşük dereceli inflamasyonun; ateroskleroz (damar sertliği), tip 2 diyabet, yağlı karaciğer, bazı kanserler, depresyon ve nörodejeneratif hastalıklar gibi birçok kronik hastalığın gelişiminde rol oynadığı düşünülmektedir. Bu ortak zemin, fonksiyonel tıbbın “farklı hastalıkların ortak kökleri” yaklaşımının en güçlü bilimsel dayanaklarından biridir."
        },
        {
          type: "callout",
          tone: "info",
          title: "[[Inflammaging]]: Yaşlanmanın sessiz ateşi",
          text: "Yaşla birlikte birçok kişide iltihap belirteçlerinin hafifçe yükselme eğiliminde olduğu gözlenmiştir. İtalyan araştırmacı Claudio Franceschi bu duruma “[[inflammaging]]” (inflamasyon ve yaşlanma kelimelerinin birleşimi) adını vermiştir. Olası nedenleri arasında yaşlanmış ve bölünmeyi bırakmış ama iltihap sinyali salgılamaya devam eden hücreler (senesan hücreler), artan viseral yağ, kas kaybı, bağırsak mikrobiyotasındaki değişiklikler, hasarlı mitokondriler (Modül 5) ve kronik enfeksiyonlar sayılır. Önemli bir nokta: Düzenli egzersiz, kas kütlesinin korunması ve sağlıklı kilo, [[inflammaging]] belirteçlerini azaltmakla ilişkilidir."
        },
        {
          type: "h",
          text: "İnflamasyonu nasıl ölçeriz?"
        },
        {
          type: "table",
          head: ["Belirteç", "Ne gösterir?", "Dikkat edilmesi gerekenler"],
          rows: [
            [
              "CRP ve hs-CRP",
              "Karaciğerin IL-6'ya yanıt olarak ürettiği akut faz proteini",
              "hs-CRP düşük düzeyleri ölçer; kalp-damar riski için kullanılır. Enfeksiyon ve yaralanma geçici yükseltir"
            ],
            [
              "Sedimantasyon (ESR)",
              "Kırmızı kan hücrelerinin çökme hızı; dolaylı iltihap göstergesi",
              "Yavaş değişir; yaş, anemi, gebelik ve böbrek hastalığından etkilenir"
            ],
            [
              "Ferritin",
              "Demir deposu ve akut faz reaktanı",
              "İltihap, karaciğer hastalığı ve alkolde yükselir; tek başına demir fazlalığı demek değildir"
            ],
            [
              "Fibrinojen, albümin",
              "Fibrinojen iltihapta artar; albümin azalır (negatif akut faz)",
              "Beslenme ve karaciğer durumundan da etkilenir"
            ]
          ]
        },
        {
          type: "p",
          text: "**hs-CRP** kardiyovasküler risk sınıflaması için: < 1 mg/L düşük, 1–3 mg/L orta, > 3 mg/L yüksek risk. Akut hastalık olmadan, en az 2 hafta arayla iki ölçümün ortalaması alınır. **> 10 mg/L** değer risk sınıflamasında kullanılmaz; aktif enfeksiyon, periodontal apse, inflamatuvar hastalık veya malignite araştırılır ve değer tekrarlanır. hs-CRP, statin kararında sınırda riskli hastada (örneğin %5–7,5 on yıllık risk) yeniden sınıflandırıcı bir “risk artırıcı” olarak kullanılabilir (JUPITER)."
        },
        {
          type: "callout",
          tone: "info",
          title: "ESR ile CRP ayrıştığında",
          text: "ESR yüksek, CRP normal: SLE aktivitesi, Sjögren, monoklonal gamopati (miyelom), anemi, ileri yaş, KBH, gebelik. Bu tabloda protein elektroforezi istemek akıllıcadır. **SLE'li hastada CRP belirgin yüksekse** önce enfeksiyon veya serozit düşünülür; lupus aktivitesi CRP'yi genellikle çok yükseltmez. CRP yüksek, ESR normal: erken akut süreç (CRP 6–8 saatte yükselir, ESR günler içinde)."
        },
        {
          type: "h",
          text: "Ferritin tuzağı"
        },
        {
          type: "p",
          text: "Ferritin hem demir deposu hem akut faz reaktanıdır. **Yüksek ferritin vakalarının büyük çoğunluğu demir fazlalığı değildir:** metabolik sendrom/MASLD, alkol, inflamasyon, malignite ve hücre hasarı (hepatit) en sık nedenlerdir. Ayırımın anahtarı **transferrin satürasyonudur (TSAT)**: TSAT normalse demir yüklenmesi olası değildir; TSAT > %45 ise HFE genotipi istenir. Ferritin > 1000 ng/mL ile birlikte karaciğer enzim yüksekliği varsa fibroz riski artar. Ferritin > 10.000 ng/mL ise HLH ve erişkin Still hastalığı akla gelmelidir."
        },
        {
          type: "priority",
          title: "Yüksek ferritin (> 300 erkekte, > 200 kadında): değerlendirme sırası",
          items: [
            {
              title: "Akut tablo ve aşırı yükseklik",
              why: "Ferritin > 10.000 ve ateş, sitopeni: HLH veya Still hastalığı acil değerlendirme ister."
            },
            {
              title: "TSAT ile birlikte yorumla",
              why: "TSAT normal ise demir yüklenmesi beklenmez; yanlışlıkla flebotomi veya şelasyon önerilmez."
            },
            {
              title: "Metabolik ve hepatik nedenler",
              why: "MASLD, metabolik sendrom ve alkol en sık nedenlerdir; karaciğer testleri ve FIB-4 ile ilerlenir."
            },
            {
              title: "İnflamasyon ve malignite",
              why: "CRP, ESR ve klinik bulgulara göre; açıklanamayan yükseklikte malignite taraması."
            },
            {
              title: "TSAT > %45 ise HFE genotipi",
              why: "C282Y homozigotluğu hemokromatozdur; ferritin > 1000 ise karaciğer fibrozu değerlendirilir."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: İnflamasyon belirteçleri",
          text: "Güçlü kanıt: hs-CRP'nin kalp-damar olayları için bağımsız bir risk göstergesi olduğu pek çok büyük gözlemsel çalışmada gösterilmiştir; ayrıca iltihabın doğrudan baskılanmasının kalp krizi geçirmiş kişilerde yeni olayları azaltabildiği büyük bir ilaç çalışmasıyla (CANTOS) desteklenmiştir. Orta düzey kanıt: Kronik düşük dereceli inflamasyonun depresyon ve nörodejeneratif hastalıklardaki rolü. Zayıf veya tartışmalı: hs-CRP'yi düşürmeye yönelik takviyelerin, yaşam tarzı değişikliğinden bağımsız olarak hastalık sonuçlarını iyileştirdiği iddiaları. Ayrıca bazı fonksiyonel tıp uygulamalarında kullanılan “optimal” hs-CRP veya ferritin aralıkları uzlaşıya dayanmaz."
        }
      ],
      pearls: [
        "hs-CRP > 10 mg/L kardiyovasküler risk değil, aktif bir süreçtir: kaynağı arayın, 2–4 haftada tekrarlayın.",
        "Lupus hastasında CRP çok yüksekse önce enfeksiyon veya serozit; lupus alevlenmesi tipik olarak ESR'yi yükseltir, CRP'yi az etkiler.",
        "ESR yüksek, CRP normal, globulin artmış: protein elektroforezi isteyin, miyelomu kaçırmayın.",
        "Yüksek ferritin + normal TSAT = demir yüklenmesi değil; çoğunlukla MASLD, alkol veya inflamasyon.",
        "Ferritin > 10.000 ve ateş: HLH veya erişkin Still; bu sayı takviye değil acil hematoloji demektir."
      ],
      quiz: [
        {
          q: "İltihabın çözülmesi (rezolüsyon) ile ilgili güncel anlayış hangisidir?",
          options: [
            "Kendiliğinden, pasif biçimde olur",
            "IL-10, TGF-beta ve omega-3 kaynaklı çözücü aracıların yönettiği aktif bir programdır",
            "Sadece ilaçla sağlanabilir",
            "Hiçbir zaman tamamlanmaz"
          ],
          answer: 1,
          explain: "Eskiden iltihabın kendiliğinden söndüğü düşünülürdü. Bugün rezolvinler gibi aracılarla düzenlenen aktif bir “kapanış” programı olduğu biliniyor; bu programın aksaması kronikleşmeye katkıda bulunabilir."
        },
        {
          q: "Kontrol muayenesinde hs-CRP 14 mg/L bulunan 52 yaşında, şikâyetsiz erkekte en doğru yorum hangisidir?",
          options: [
            "Yüksek kardiyovasküler risk; statin ve anti-inflamatuvar takviye başla",
            "Aktif bir süreç olasılığı; diş, idrar, deri ve eklem sorgusu/muayenesi, gerekirse kaynak araştırması ve 2–4 haftada tekrar",
            "Normal varyasyon, takip gerekmez",
            "Hemen antibiyotik başla"
          ],
          answer: 1,
          explain: "hs-CRP > 10 risk sınıflamasında kullanılmaz. Sık atlanan kaynaklar periodontal apse, idrar yolu enfeksiyonu, kronik yara ve henüz belirti vermemiş inflamatuvar hastalıklardır."
        },
        {
          q: "BKİ 33, ALT 62 U/L olan, alkol kullanmayan 48 yaşında erkekte ferritin 780 ng/mL, TSAT %31. En olası açıklama hangisidir?",
          options: [
            "Kalıtsal hemokromatoz; hemen flebotomi",
            "Metabolik disfonksiyonla ilişkili karaciğer yağlanması (MASLD) ve inflamasyona bağlı hiperferritinemi",
            "Demir eksikliği",
            "Ölçüm hatası"
          ],
          answer: 1,
          explain: "TSAT < %45 olduğu için demir yüklenmesi olası değildir. Metabolik hiperferritinemi en sık nedendir; değerlendirme MASLD ve fibroz riski (FIB-4) üzerinden yapılır (Modül 8)."
        },
        {
          q: "SLE'si bilinen 27 yaşında kadında ESR 72 mm/sa, CRP 98 mg/L, ateş 38,6 °C. Bu tablo için en uygun düşünce hangisidir?",
          options: [
            "Tipik lupus alevlenmesi; steroid dozunu artır",
            "Belirgin CRP yüksekliği SLE'de öncelikle enfeksiyon (veya serozit) düşündürür; kültürler ve kaynak araştırması",
            "Normal bulgu",
            "Takviye ile izlem"
          ],
          answer: 1,
          explain: "SLE aktivitesi genellikle ESR'yi yükseltirken CRP'yi sınırlı etkiler. İmmünsüpresif kullanan lupus hastasında yüksek CRP + ateş enfeksiyon dışlanmadan immünsüpresyon artırılmaz."
        },
        {
          type: "order",
          q: "Ferritini yüksek bulunan bir hastada değerlendirme sırasını kurun.",
          items: [
            "Akut tablo ve aşırı yükseklik (> 10.000, ateş, sitopeni) var mı bak",
            "Transferrin satürasyonu ile birlikte yorumla",
            "Metabolik ve hepatik nedenleri değerlendir",
            "İnflamasyon ve maligniteyi araştır",
            "TSAT > %45 ise HFE genotipi"
          ],
          explain: "Önce hayatı tehdit eden tablolar, sonra yorumun anahtarı olan TSAT, sonra en sık nedenler, en son kalıtsal demir yüklenmesi."
        }
      ]
    },
    {
      id: "m06-l4",
      title: "Kronik İnflamasyonun Tetikleyicileri",
      minutes: 25,
      scene: "body",
      sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Tüm vücut. Bu derste kronik inflamasyonun karın içi yağ dokusu, bağırsak, ağız, akciğer ve beyin gibi farklı kaynaklardan beslenebileceğini öğrenirken modelde bu bölgeleri bulun.",
      blocks: [
        {
          type: "p",
          text: "Kronik düşük dereceli inflamasyonun tek nedeni nadiren vardır; birkaç kaynağın üst üste binmesiyle oluşur. Klinik iş, bunları **etki büyüklüğü ve değiştirilebilirliğe göre sıralamak** ve ölçülebilir olanı (bel çevresi, periodontal durum, uyku apnesi, sigara) önce ele almaktır."
        },
        {
          type: "h",
          text: "1. Viseral (karın içi) yağ dokusu"
        },
        {
          type: "p",
          text: "Yağ dokusu eskiden pasif bir enerji deposu sanılırdı. Bugün aktif bir **endokrin ve bağışıklık organı** olduğunu biliyoruz. Özellikle organların çevresinde biriken **viseral yağ**, deri altı yağından farklı davranır. Yağ hücreleri aşırı büyüdüğünde yeterince kanlanamaz, strese girer ve ölmeye başlar. Ölen yağ hücrelerinin çevresinde makrofajlar toplanır ve TNF-alfa, IL-6 gibi iltihap sitokinleri salgılar. Bu sitokinler doğrudan karaciğere giden kana (portal dolaşım) karışır. Sonuç: karaciğerde CRP yapımı artar, insülin direnci gelişir ve iltihap ile metabolik bozukluk birbirini besler. Bu döngüyü Modül 8'de ayrıntılı işleyeceğiz."
        },
        {
          type: "callout",
          tone: "info",
          title: "Ölçüm: bel çevresi ve bel/boy oranı",
          text: "Bel/boy oranı > 0,5 viseral adipozitenin pratik göstergesidir ve BKİ'den bağımsız olarak kardiyometabolik riski öngörür. Türkiye için yaygın kullanılan bel çevresi eşikleri kadında ≥ 88 cm, erkekte ≥ 102 cm'dir (bazı kılavuzlarda daha düşük). %5–10 kilo kaybı CRP'yi anlamlı düşürür; GLP-1 agonistleri ve bariatrik cerrahi sonrası CRP düşüşü kilo kaybıyla orantılıdır."
        },
        {
          type: "h",
          text: "2. Bağırsak bariyeri ve mikrobiyota"
        },
        {
          type: "p",
          text: "Modül 4'te gördüğümüz gibi bağırsak duvarı, dış dünya ile iç ortam arasındaki en büyük sınırdır. Bariyer zayıfladığında bakteri parçaları, özellikle **lipopolisakkarit (LPS)** denen bakteri duvarı molekülleri, kana az miktarda geçebilir. Bu duruma **metabolik endotoksemi** denir ve özellikle yağdan çok zengin, lifden fakir beslenmeyle ilişkilendirilmiştir. LPS, Toll benzeri reseptörleri uyararak düşük dereceli bir iltihap başlatabilir. Mikrobiyota çeşitliliğinin azalması (disbiyoz) ve lifden fakir beslenme de iltihabı söndüren kısa zincirli yağ asitlerinin üretimini azaltır."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Bağırsak ve inflamasyon",
          text: "Orta düzey kanıt: Bağırsak geçirgenliğinin artması ve metabolik endotoksemi mekanizma olarak gerçektir; obezite ve tip 2 diyabette gösterilmiştir. Zayıf veya tartışmalı: “Sızdıran bağırsak sendromunun” her türlü kronik belirtinin bağımsız bir hastalığı olarak tanılanması ve ticari zonulin testleriyle ölçülmesi; bu testlerin güvenilirliği sorgulanmıştır."
        },
        {
          type: "h",
          text: "3. Uyku eksikliği ve sirkadiyen bozulma"
        },
        {
          type: "p",
          text: "Kısa süreli uyku kısıtlaması bile kanda iltihap sitokinlerinin ve CRP'nin artmasına yol açabilir. Uzun süreli vardiyalı çalışma ve düzensiz uyku saatleri, iç saatin bağışıklık hücreleri üzerindeki düzenleyici etkisini bozar. Kötü uyku aynı zamanda iştahı ve kan şekeri kontrolünü olumsuz etkileyerek dolaylı yoldan da iltihabı artırır. Uyku apnesi ise her gece tekrarlanan oksijen düşüşleriyle güçlü bir iltihap tetikleyicisidir."
        },
        {
          type: "h",
          text: "4. Kronik psikolojik stres"
        },
        {
          type: "p",
          text: "Akut stres kortizol aracılığıyla inflamasyonu baskılar; aylarca süren stres ise bağışıklık hücrelerinde **glukokortikoid reseptör direncine** yol açabilir ve kortizol ile inflamatuvar sitokinler birlikte yüksek kalır. Olumsuz çocukluk deneyimleri (ACE) yetişkinlikte daha yüksek CRP ve kronik hastalıkla ilişkilidir; öyküde sorgulanması tedavi planını değiştirebilir. HPA ekseni Modül 9'da ele alınır."
        },
        {
          type: "h",
          text: "5. Sigara, alkol ve çevresel maruziyetler"
        },
        {
          type: "list",
          items: [
            "**Sigara**: İltihabın en güçlü ve en iyi kanıtlanmış değiştirilebilir nedenlerinden biridir. Akciğerde ve damar duvarında doğrudan iltihap başlatır, romatoid artrit gibi otoimmün hastalıkların riskini de artırır. Pasif içicilik de etkilidir.",
            "**Aşırı alkol**: Bağırsak geçirgenliğini artırır, karaciğerde iltihaba yol açar.",
            "**Hava kirliliği**: İnce partiküllere uzun süreli maruziyet, sistemik iltihap ve kalp-damar hastalığı riskiyle ilişkilidir.",
            "**Ultra işlenmiş gıdalar**: Gözlemsel çalışmalarda daha yüksek iltihap belirteçleriyle ilişkilidir; ancak bu gıdaların hangi bileşeninin (şeker, rafine yağ, katkı maddeleri veya lif eksikliği) sorumlu olduğu henüz net değildir."
          ]
        },
        {
          type: "h",
          text: "6. Kronik ve gizli enfeksiyonlar"
        },
        {
          type: "p",
          text: "**Periodontitis** yetişkinlerin önemli bir kısmında vardır ve kronik inflamasyonun en sık atlanan kaynağıdır. Diyabetle iki yönlü ilişkilidir: periodontal tedavi HbA1c'yi yaklaşık %0,3–0,4 düşürebilir. Fırçalarken kanama, diş eti çekilmesi ve diş sallanması sorulmalı, ağız içi muayene edilmelidir. Diğer gizli kaynaklar: H. pylori, kronik hepatit B ve C, kronik prostatit, iyileşmeyen ayak yarası ve osteomiyelit. Buna karşın standart testlerle gösterilmemiş “gizli kronik enfeksiyon” etiketleri (kronik [[Lyme]], kronik EBV) için uzun antimikrobiyal kürlerin kanıtı yoktur ve zarar verebilir."
        },
        {
          type: "h",
          text: "7. Hareketsizlik ve kas kaybı"
        },
        {
          type: "p",
          text: "Kas dokusu, kasılırken iltihabı söndüren sinyal molekülleri (**miyokinler**) salgılar. Hareketsizlikte bu sinyaller azalır, kas kütlesi düşer, viseral yağ artar. Düzenli egzersiz yapanlarda iltihap belirteçlerinin genellikle daha düşük olduğu tutarlı biçimde gösterilmiştir."
        },
        {
          type: "table",
          head: ["Tetikleyici", "Etki mekanizması", "Değiştirilebilirlik"],
          rows: [
            [
              "Viseral yağ",
              "Yağ dokusu makrofajları, TNF-alfa, IL-6",
              "Yüksek (beslenme, egzersiz, gerekirse tıbbi tedavi)"
            ],
            [
              "Bağırsak bariyeri / disbiyoz",
              "LPS geçişi, kısa zincirli yağ asidi azalması",
              "Orta–yüksek (lif, çeşitli bitkisel gıdalar)"
            ],
            [
              "Uyku eksikliği / apne",
              "Sitokin artışı, oksijen düşüşleri",
              "Yüksek (uyku düzeni, apne tedavisi)"
            ],
            ["Sigara", "Doğrudan doku hasarı, oksidatif stres", "Çok yüksek (bırakma desteği)"],
            [
              "Diş eti hastalığı",
              "Kronik bakteriyel iltihap",
              "Yüksek (diş hekimi tedavisi, ağız hijyeni)"
            ]
          ]
        },
        {
          type: "priority",
          title: "hs-CRP'si 3–10 mg/L olan hastada kaynak arama sırası",
          items: [
            {
              title: "Sigara",
              why: "En güçlü ve en kanıtlı değiştirilebilir neden; bırakma desteği (vareniklin veya NRT + davranışsal destek) en yüksek getirili müdahaledir."
            },
            {
              title: "Viseral adipozite ve metabolik sendrom",
              why: "Bel çevresi, TG/HDL, glukoz ve karaciğer testleri; en sık kaynak budur."
            },
            {
              title: "Periodontitis ve ağız sağlığı",
              why: "Muayene edilmeden atlanır; tedavisi hem CRP'yi hem HbA1c'yi düşürür."
            },
            {
              title: "Uyku apnesi ve uyku süresi",
              why: "STOP-BANG; tekrarlayan hipoksi güçlü bir inflamatuvar uyarandır."
            },
            {
              title: "Gizli inflamatuvar hastalık",
              why: "Eklem, deri, bağırsak ve göz bulgularını sorun; psoriatik artrit ve inflamatuvar barsak hastalığı sık atlanır."
            },
            {
              title: "Diyet örüntüsü, hareketsizlik ve stres",
              why: "Uzun vadede belirleyici; diğerleri ele alınırken paralel başlatılır."
            }
          ]
        }
      ],
      pearls: [
        "Periodontal tedavi diyabetik hastada HbA1c'yi yaklaşık 0,3–0,4 puan düşürür: ağıza bakmadan inflamasyon değerlendirmesi bitmez.",
        "Bel/boy oranı > 0,5: BKİ normal olsa bile viseral adipozite ve kardiyometabolik risk.",
        "Sigara bırakma, kronik inflamasyonda herhangi bir takviyeden daha büyük etki yaratır; önce bunu sorun.",
        "“Sızdıran bağırsak” mekanizma olarak gerçek, tanı olarak tartışmalı; ticari zonulin testleri güvenilir değil.",
        "Standart testlerle gösterilmeyen “kronik [[Lyme]]” için uzun antibiyotik kürü yarar sağlamaz, zarar verebilir."
      ],
      quiz: [
        {
          q: "Kronik stresin iltihabı artırmasında öne sürülen mekanizma hangisidir?",
          options: [
            "Kortizolün tamamen kaybolması",
            "Bağışıklık hücrelerinin kortizolün sakinleştirici mesajına duyarsızlaşması (glukokortikoid direnci)",
            "Kırmızı kan hücrelerinin artması",
            "Mide asidinin azalması"
          ],
          answer: 1,
          explain: "Kısa süreli kortizol iltihabı baskılar. Ancak uzun süreli yüksek kortizol, hücrelerin bu sinyale yanıtını azaltabilir; sonuçta hem stres hem iltihap yüksek kalabilir."
        },
        {
          q: "Tip 2 diyabetli, HbA1c %8,1, hs-CRP 5,6 mg/L olan 55 yaşında kadın fırçalarken diş eti kanaması tarifliyor ve 5 yıldır diş hekimine gitmemiş. En yüksek getirili bir sonraki adım hangisidir?",
          options: [
            "Kurkumin başlamak",
            "Periodontal değerlendirme ve tedaviye yönlendirmek",
            "IgG gıda paneli",
            "Glutensiz diyet"
          ],
          answer: 1,
          explain: "Periodontitis diyabetle iki yönlü ilişkilidir; tedavisi hem sistemik inflamasyonu hem glisemik kontrolü iyileştirir. Basit, ucuz ve kanıtı olan bir adımdır."
        },
        {
          q: "BKİ'si 24 olan 46 yaşında erkek “kilom normal, inflamasyon nereden?” diyor. Bel çevresi 101 cm, boy 172 cm, TG 220, HDL 34 mg/dL. Doğru yorum hangisidir?",
          options: [
            "BKİ normal olduğu için metabolik risk yoktur",
            "Bel/boy oranı yaklaşık 0,59; viseral adipozite ve aterojenik dislipidemi kronik inflamasyonun olası kaynağıdır",
            "Laboratuvar hatası",
            "Yalnızca genetik"
          ],
          answer: 1,
          explain: "Normal kilolu ama viseral yağı fazla (“metabolik obez”) bireyler BKİ ile kaçırılır. Bel/boy oranı ve TG/HDL bu fenotipi yakalar."
        },
        {
          type: "order",
          q: "hs-CRP'si 3–10 mg/L olan ve belirgin bir hastalığı olmayan hastada kaynak arama sırasını kurun.",
          items: [
            "Sigara kullanımını sormak",
            "Viseral adipozite ve metabolik sendromu değerlendirmek",
            "Periodontal durumu muayene etmek",
            "Uyku apnesini taramak",
            "Gizli inflamatuvar hastalık bulgularını sorgulamak"
          ],
          explain: "Sıralama, sıklık ve müdahalenin getirisiyle belirlenir: sigara ve viseral yağ en güçlü ve en sık nedenlerdir; periodontitis ve OSA sık atlanır; inflamatuvar hastalıklar daha az sıktır ama tedavisi spesifiktir."
        }
      ]
    },
    {
      id: "m06-l5",
      title: "Hedef Şaşıran Savunma: Otoimmünite ve Alerji",
      minutes: 35,
      scene: "body",
      sceneState: "thyroid",
      sceneCaption: "Ne görüyorsunuz: Tiroid bezi vurgulanmış insan figürü. Hashimoto tiroiditi, bağışıklık sisteminin bu bezi yanlışlıkla hedef aldığı en yaygın otoimmün hastalıklardan biridir.",
      blocks: [
        {
          type: "p",
          text: "**Otoimmünite**, bağışıklık sisteminin vücudun kendi dokularını yabancı gibi algılayıp onlara saldırmasıdır. **Alerji** ise zararsız bir dış maddeye (polen, ev tozu akarı, bir besin) abartılı bir yanıt verilmesidir. Her ikisi de bağışıklık sisteminin “ayırt etme” görevindeki bir hatadır. Otoimmün hastalıklar kadınlarda belirgin biçimde daha sık görülür; bunun nedenlerinde hormonların ve X kromozomundaki bazı bağışıklık genlerinin rolü olduğu düşünülmektedir."
        },
        {
          type: "h",
          text: "Tolerans nasıl kurulur, nasıl bozulur?"
        },
        {
          type: "p",
          text: "T hücreleri gelişirken timus bezinde bir tür “okula” giderler. Burada kendi dokularımıza güçlü tepki veren hücrelerin büyük kısmı elenir (merkezî tolerans). Ancak bu eleme mükemmel değildir; kendine karşı tepki verebilecek bazı hücreler her sağlıklı insanda da dolaşımdadır. Onları kontrol altında tutan şey, düzenleyici T hücreleri gibi ek fren mekanizmalarıdır (periferik tolerans). Otoimmün hastalık, bu frenler zayıfladığında ve uygun tetikleyiciler bir araya geldiğinde ortaya çıkar."
        },
        {
          type: "h",
          text: "Otoimmünite mozaiği: Üç parça bir arada"
        },
        {
          type: "p",
          text: "Otoimmün hastalıkların tek bir nedeni yoktur. Araştırmacılar bunu bir **mozaik** olarak tarif eder. Çölyak hastalığı üzerine yaptığı çalışmalarla bilinen Alessio Fasano ve arkadaşları, birçok otoimmün hastalıkta ortak olabilecek üç bileşen önermiştir:"
        },
        {
          type: "steps",
          items: [
            {
              title: "Genetik yatkınlık",
              text: "Belirli genler, özellikle doku uyum antijenlerini kodlayan HLA genleri, riski artırır. Ancak yatkınlık genlerini taşıyanların büyük çoğunluğu hastalanmaz. Örneğin çölyakla ilişkili HLA-DQ2 veya DQ8 genleri toplumun kabaca üçte birinde bulunur, oysa çölyak hastalığı yaklaşık yüzde 1 civarında görülür."
            },
            {
              title: "Çevresel tetikleyici",
              text: "Enfeksiyonlar (örneğin bazı virüsler), sigara, belirli ilaçlar, gebelik ve doğum sonrası dönem, aşırı iyot (tiroid için), gluten (çölyak için), D vitamini yetersizliği ve kronik stres tetikleyici olabilir. Bazı mikroplar vücut proteinlerine benzeyen yapılar taşır; bağışıklık sistemi mikroba saldırırken benzer görünen kendi dokusuna da saldırabilir. Buna **moleküler benzeşim** denir."
            },
            {
              title: "Bariyer işlev bozukluğu",
              text: "Bağırsak bariyerinin artmış geçirgenliğinin, bağışıklık sisteminin normalde karşılaşmayacağı maddelerle karşılaşmasına izin vererek sürece katkıda bulunabileceği öne sürülmüştür. Bu, çölyak hastalığında iyi gösterilmiş bir mekanizmadır; diğer otoimmün hastalıklardaki rolü ise hâlâ araştırılmaktadır."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Otoimmünite mozaiği",
          text: "Güçlü kanıt: Otoimmün hastalıkların genetik ve çevresel etkenlerin birleşiminden doğduğu; sigaranın romatoid artrit, glutenin çölyak hastalığı için tetikleyici olduğu. Orta düzey kanıt: Bağırsak bariyerinin çölyak dışındaki otoimmün hastalıklardaki rolü; bulgular umut verici ama nedensellik tam kanıtlanmış değildir. Zayıf veya tartışmalı: Tüm otoimmün hastalıklarda glutensiz beslenmenin veya katı “otoimmün protokol” diyetlerinin herkese yararlı olduğu iddiası. Bu diyetler küçük, kontrolsüz çalışmalarda denenmiştir ve beslenme yetersizliği riski taşır; diyetisyen ve hekim gözetimi şarttır."
        },
        {
          type: "h",
          text: "Üç önemli otoimmün hastalık"
        },
        {
          type: "table",
          head: ["Hastalık", "Ne olur?", "Tanıda kullanılan başlıca testler"],
          rows: [
            [
              "Hashimoto tiroiditi",
              "Bağışıklık sistemi tiroid bezine saldırır; zamanla tiroid yetmezliği (hipotiroidi) gelişebilir",
              "TSH, serbest T4, anti-TPO, anti-tiroglobulin; gerekirse ultrason"
            ],
            [
              "Romatoid artrit (RA)",
              "Eklem zarının iltihabı; özellikle el ve ayakların küçük eklemlerinde simetrik ağrı, şişlik, sabah tutukluğu",
              "RF, anti-CCP, CRP, sedimantasyon, görüntüleme"
            ],
            [
              "Çölyak hastalığı",
              "Gluten, yatkın kişilerde ince bağırsakta otoimmün hasar başlatır; emilim bozulur",
              "Doku transglutaminaz IgA (tTG-IgA) ve total IgA; tanı genellikle endoskopik biyopsiyle doğrulanır"
            ]
          ]
        },
        {
          type: "p",
          text: "**Hashimoto tiroiditi** hipotiroidinin en sık nedenidir. Anti-TPO pozitifliği ötiroid bireylerde yılda yaklaşık %2–4 oranında aşikâr hipotiroidiye ilerleme riski taşır; izlem yılda bir TSH ile yapılır, gebelik planlanıyorsa daha sık. Anti-TPO titresini “düşürmek” için yapılan müdahalelerin (selenyum, glutensiz diyet) klinik sonlanım kanıtı yoktur. Bir otoimmün hastalık diğerleri için risk göstergesidir: Hashimoto'da çölyak, pernisiyöz anemi, vitiligo ve tip 1 diyabet daha sıktır. Tiroid ayrıntıları Modül 10'dadır."
        },
        {
          type: "p",
          text: "**Romatoid artritte “pencere”**: semptom başlangıcından sonraki ilk 3–6 ay içinde başlanan DMARD (çoğunlukla metotreksat) erozyonları ve kalıcı hasarı belirgin biçimde azaltır. Bu nedenle erken artrit şüphesi beslenme denemesiyle bekletilmez. Beslenme, sigarayı bırakma ve egzersiz DMARD'ı tamamlar, yerine geçmez. Anti-CCP pozitifliği ve sigara birlikteliği daha agresif seyrin göstergesidir."
        },
        {
          type: "priority",
          title: "Erken artrit şüphesinde sıra",
          items: [
            {
              title: "Septik artriti dışla",
              why: "Tek, sıcak, kırmızı, çok ağrılı eklem acil artrosentez ister; birkaç saatte kıkırdak hasarı başlar."
            },
            {
              title: "Sinovit var mı, muayeneyle belgele",
              why: "≥ 3 şiş eklem, MKF/MTF sıkma testinde ağrı, > 30 dk sabah tutukluğu inflamatuvar artriti düşündürür."
            },
            {
              title: "Laboratuvar: RF, anti-CCP, CRP/ESR, hemogram, karaciğer ve böbrek",
              why: "Seronegatiflik RA'yı dışlamaz; testler sevki geciktirmemeli."
            },
            {
              title: "6 hafta içinde romatoloji sevki",
              why: "DMARD penceresi kapanmadan tedavi kalıcı hasarı önler."
            },
            {
              title: "Sigara bırakma, egzersiz ve Akdeniz tipi beslenme",
              why: "DMARD'ı tamamlar; sigara hem riski hem ilaç yanıtını kötüleştirir."
            }
          ]
        },
        {
          type: "callout",
          tone: "warn",
          title: "Çölyak testinden önce gluten kesilmez",
          text: "tTG-IgA ve biyopsi ancak gluten tüketimi sürerken güvenilirdir. Hasta glutensiz diyete geçmişse tanı için 6–8 hafta boyunca günde yaklaşık 3–10 g gluten (2–4 dilim ekmek) ile yeniden yükleme gerekir. Total IgA mutlaka ölçülür: IgA eksikliği çölyakta daha sıktır ve tTG-IgA'yı yalancı negatif yapar (bu durumda IgG bazlı testler). HLA-DQ2/DQ8 negatifliği çölyakı neredeyse dışlar (yüksek negatif öngörü değeri). Çölyakta glutensiz diyet ömür boyu tıbbi tedavidir."
        },
        {
          type: "h",
          text: "ANA testi ve otoantikor tuzağı"
        },
        {
          type: "p",
          text: "**ANA** pozitifliği 1:40 titrede sağlıklı bireylerin yaklaşık dörtte birinde, 1:160'ta yaklaşık yüzde 5'inde görülür ve yaşla artar. ANA, SLE için duyarlı (%95'in üzerinde) ama özgül değildir; bu yüzden **yalnızca ön test olasılığı makul olan hastada** (çok sistemli bulgu: artrit, fotosensitif döküntü, oral ülser, serozit, sitopeni, proteinüri) istenir. ANA pozitifse anti-dsDNA, ENA paneli, kompleman (C3, C4), hemogram ve idrar tetkiki ile ilerlenir. Belirtisi olmayan hastada “tarama” amaçlı geniş otoantikor panelleri yanlış pozitiflik, kaygı ve gereksiz tetkik zinciri üretir."
        },
        {
          type: "callout",
          tone: "warn",
          title: "Lupusta acil kırmızı bayraklar",
          text: "Yeni ödem, köpüklü idrar, proteinüri, hematüri veya kreatinin artışı (lupus nefriti); yeni hipertansiyon; plöritik göğüs ağrısı ve dispne (serozit); nöbet, psikoz veya konfüzyon (nöropsikiyatrik lupus); trombosit < 50.000/µL veya hemolitik anemi; gebelikte trombotik olay öyküsü (antifosfolipid sendromu). Bu tablolarda aynı hafta, ağır olanlarda aynı gün romatoloji ve nefroloji değerlendirmesi gerekir. Hidroksiklorokin, gebelikte de sürdürülen temel ilaçtır; yıllık göz taraması gerektirir."
        },
        {
          type: "h",
          text: "Alerjiler ve gıda intoleransları"
        },
        {
          type: "p",
          text: "Gerçek **gıda alerjisi**, çoğunlukla IgE aracılıdır ve besin alındıktan dakikalar-iki saat içinde kurdeşen, dudak ve dil şişmesi, kusma, hırıltılı solunum ve en ağır biçimiyle **anafilaksi** (hayatı tehdit eden yaygın alerjik tepki) yapabilir. Tanı; öykü, deri prik testi, spesifik IgE ölçümü ve gerekirse hekim gözetiminde yapılan besin yükleme testleriyle konur. **Gıda intoleransı** ise bağışıklık sistemiyle ilgili olmayabilir; örneğin laktoz intoleransı bir enzim eksikliğidir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: IgG gıda hassasiyeti testleri",
          text: "Zayıf veya tartışmalı: Ticari olarak satılan IgG gıda hassasiyeti panelleri bilimsel olarak doğrulanmamıştır. Avrupa ve Amerika alerji dernekleri bu testlerin kullanılmamasını önermektedir. IgG antikorları çoğu zaman yalnızca bir besinle karşılaşıldığını, hatta toleransı gösterir; sık yenen besinlere karşı yüksek çıkması beklenir. Bu testlere dayanan geniş eliminasyon diyetleri gereksiz kısıtlamaya, beslenme yetersizliğine ve besin kaygısına yol açabilir. Gıda tepkisinden şüphelenildiğinde daha doğru yol, belirti günlüğü ve diyetisyen gözetiminde yapılan, yapılandırılmış ve süreli bir eliminasyon-yeniden ekleme denemesidir."
        },
        {
          type: "p",
          text: "“Eski dostlar” hipotezi, mikrobiyal çeşitlilikle erken karşılaşmanın toleransı eğittiğini öne sürer. Klinik olarak en güçlü uygulaması **LEAP** çalışmasıdır: yüksek riskli bebeklerde yer fıstığının 4–11 aylıkken diyete eklenmesi fıstık alerjisini belirgin azalttı. Ağır egzaması veya yumurta alerjisi olan bebekte bu giriş öncesinde alerji değerlendirmesi yapılır."
        }
      ],
      pearls: [
        "Erken RA'da ilk 3–6 ay pencere: DMARD erozyonları önler. Eklem şişliğini diyet denemesiyle bekletmeyin, 6 haftada romatolojiye.",
        "ANA 1:40 sağlıklıların yaklaşık dörtte birinde pozitif: ön test olasılığı yoksa ANA istemeyin.",
        "Glutensiz diyetteki hastada çölyak testi negatifse tanı dışlanmaz: 6–8 hafta gluten yüklemesi veya HLA-DQ2/DQ8.",
        "Bir otoimmün hastalık diğerinin habercisidir: Hashimoto + yorgunluk = çölyak, B12 ve gerekirse sabah kortizolü.",
        "Lupus hastasında yeni ödem veya köpüklü idrar: idrar tetkiki ve kreatinin aynı gün; nefrit sessiz ilerler.",
        "IgG gıda panelleri toleransı ölçer, alerjiyi değil; Avrupa ve Amerikan alerji dernekleri kullanılmamasını önerir."
      ],
      quiz: [
        {
          q: "IgG gıda hassasiyeti testleri hakkında doğru ifade hangisidir?",
          options: [
            "Gıda alerjisinin altın standart testidir",
            "Bilimsel olarak doğrulanmamıştır; IgG çoğu zaman sadece besinle karşılaşmayı veya toleransı gösterir",
            "Çölyak tanısı koyar",
            "Tüm alerji dernekleri tarafından önerilir"
          ],
          answer: 1,
          explain: "Uluslararası alerji dernekleri bu testleri önermemektedir. Gereksiz eliminasyon diyetleri beslenme yetersizliği ve besin kaygısına yol açabilir."
        },
        {
          q: "41 yaşında kadın, 7 haftadır her iki elde MKF eklemlerinde şişlik ve 90 dakika süren sabah tutukluğu tarifliyor. RF negatif, anti-CCP sonucu bekleniyor, CRP 18 mg/L. Bir arkadaşı 3 ay otoimmün protokol diyeti önermiş. En uygun yaklaşım hangisidir?",
          options: [
            "Diyet denemesini bitirip 3 ay sonra yeniden değerlendirmek",
            "RF negatif olduğu için RA dışlanır",
            "Erken inflamatuvar artrit tablosu; testleri beklemeden romatolojiye hızlı sevk, sigara ve yaşam tarzını paralel ele almak",
            "Yüksek doz kurkumin ile izlem"
          ],
          answer: 2,
          explain: "Seronegatif RA hastaların yaklaşık üçte birini oluşturur. Klinik sinovit + uzun sabah tutukluğu + CRP yüksekliği erken RA'yı düşündürür; DMARD penceresi kapanmadan tedavi kalıcı hasarı önler."
        },
        {
          q: "Hashimoto tanılı, glutensiz beslenen 29 yaşında kadında tTG-IgA negatif bulunuyor. Demir eksikliği ve osteopeni var. En doğru yorum hangisidir?",
          options: [
            "Çölyak kesin dışlanmıştır",
            "Glutensiz diyette test güvenilir değildir; total IgA, gerekirse HLA-DQ2/DQ8 ve tanı için gluten yüklemesi düşünülmelidir",
            "IgG gıda paneli istenmelidir",
            "Selenyum başlanmalıdır"
          ],
          answer: 1,
          explain: "Gluten alınmadığında antikorlar düşer. HLA negatifliği çölyakı pratik olarak dışlar; pozitifse 6–8 haftalık gluten yüklemesi ve sonrasında serolojiyle tanı netleştirilir. Demir eksikliği ve osteopeni çölyak şüphesini artırır."
        },
        {
          q: "Halsizlik ve eklem ağrısı nedeniyle istenen ANA 1:80 pozitif çıkan 55 yaşında kadında döküntü, oral ülser, sitopeni, proteinüri veya serozit yok. En doğru tutum hangisidir?",
          options: [
            "SLE tanısı koyup hidroksiklorokin başlamak",
            "Düşük titre, düşük ön test olasılığı: tek başına anlamlı değildir; klinik izlem ve yeni bulgu olursa yeniden değerlendirme",
            "Geniş otoantikor paneli ve tüm vücut görüntüleme",
            "Glutensiz diyet"
          ],
          answer: 1,
          explain: "Düşük titrede ANA sağlıklı bireylerde sıktır ve yaşla artar. Klinik bulgu yoksa SLE olasılığı düşüktür; gereksiz tetkik zinciri ve etiketleme zarar verir."
        },
        {
          type: "order",
          q: "Ellerde yeni başlayan eklem şişliği olan hastada yaklaşım sırasını kurun.",
          items: [
            "Tek sıcak eklem varsa septik artriti dışlamak",
            "Sinoviti muayeneyle belgelemek",
            "RF, anti-CCP, CRP/ESR ve temel laboratuvarı istemek",
            "6 hafta içinde romatolojiye sevk etmek",
            "Sigara bırakma, egzersiz ve beslenmeyi tedaviye eklemek"
          ],
          explain: "Önce eklemi birkaç saatte yok edebilecek enfeksiyon, sonra artritin klinik kanıtı, sonra destekleyici testler; testler sevki geciktirmez. Yaşam tarzı müdahaleleri DMARD'ı tamamlar."
        }
      ]
    },
    {
      id: "m06-l6",
      title: "İnflamasyonu Yatıştırmak: Beslenme, Yaşam Tarzı, Takviyeler ve Kırmızı Bayraklar",
      minutes: 30,
      scene: "immune",
      sceneState: "chronic",
      sceneCaption: "Ne görüyorsunuz: Kronik inflamasyon. Bu derste öğreneceğiniz yaşam tarzı araçlarının, bu sürekli yanan “ocak gözünü” nasıl kısabileceğini düşünerek modeli inceleyin; ardından akut durumla karşılaştırın.",
      blocks: [
        {
          type: "p",
          text: "Kronik inflamasyonda en güçlü araçlar beslenme örüntüsü, kilo, sigara, uyku ve harekettir; takviyeler bu temelin üzerine belirli endikasyonda eklenir. Bu ders ayrıca immünsüpresif ilaç kullanan hastada fonksiyonel müdahalelerin güvenlik sınırlarını çizer."
        },
        {
          type: "h",
          text: "Anti-inflamatuvar beslenme düzeni"
        },
        {
          type: "p",
          text: "Tek bir “mucize besin” yoktur; önemli olan genel **beslenme örüntüsüdür**. Kanıtı en güçlü örüntü **Akdeniz tipi beslenmedir**. İspanya'da yapılan büyük randomize PREDIMED çalışmasında, sızma zeytinyağı veya kuruyemişle zenginleştirilmiş Akdeniz diyeti uygulayan yüksek riskli kişilerde majör kalp-damar olaylarının azaldığı gösterilmiştir. Akdeniz tipi beslenme birçok çalışmada CRP ve IL-6 gibi belirteçlerde de azalmayla ilişkilendirilmiştir. Türk mutfağının zeytinyağlıları, baklagilleri, sebze yemekleri ve yoğurdu bu örüntüye çok uygundur."
        },
        {
          type: "list",
          items: [
            "**Bol miktarda:** Sebzeler (özellikle yeşil yapraklılar ve renkli sebzeler), meyveler, baklagiller (mercimek, nohut, fasulye), tam tahıllar (bulgur, yulaf), kuruyemiş ve tohumlar, sızma zeytinyağı, baharatlar ve otlar.",
            "**Düzenli olarak:** Yağlı balık (sardalya, hamsi, uskumru, somon) haftada 1–2 kez, fermente süt ürünleri (yoğurt, kefir).",
            "**Ölçülü:** Kırmızı et, yumurta, peynir.",
            "**Azaltılması gerekenler:** Ultra işlenmiş gıdalar, şekerli içecekler, rafine unlu ürünler, işlenmiş et (sucuk, salam), trans yağlar ve aşırı alkol."
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Beslenme örüntüleri",
          text: "Güçlü kanıt: Akdeniz tipi beslenmenin kalp-damar olaylarını azalttığı (randomize çalışmalar) ve iltihap belirteçlerini düşürme eğiliminde olduğu. Güçlü kanıt: Lif tüketiminin artmasıyla kalp-damar hastalığı ve tip 2 diyabet riskinin azalması (büyük meta-analizler). Orta düzey kanıt: Ultra işlenmiş gıdaların iltihap ve kronik hastalıkla ilişkisi (çoğunlukla gözlemsel). Zayıf veya tartışmalı: Gece gölgesi sebzelerinin (domates, patlıcan, biber) herkeste iltihabı artırdığı iddiası; buna dair sağlam kanıt yoktur."
        },
        {
          type: "h",
          text: "Yaşam tarzı: İlacı olmayan güçlü araçlar"
        },
        {
          type: "steps",
          items: [
            {
              title: "Hareket",
              text: "Haftada 150 dk orta yoğunluk + 2 gün kuvvet; kasılan kas IL-6 üzerinden IL-10 ve IL-1ra gibi anti-inflamatuvar sinyalleri artırır. RA ve psoriatik artritte egzersiz ağrı ve yorgunluğu azaltır, eklem hasarını artırmaz."
            },
            {
              title: "Kilo",
              text: "%5–10 kayıp CRP'yi düşürür; psoriasiste kilo kaybı biyolojik tedaviye yanıtı da iyileştirir."
            },
            {
              title: "Sigara",
              text: "RA riskini ve anti-CCP pozitif hastalığı artırır, metotreksat ve TNF inhibitörü yanıtını azaltır."
            },
            {
              title: "Uyku",
              text: "7–9 saat; horlama ve tanıklı apne varsa OSA değerlendirmesi. Kısa uyku IL-6 ve CRP'yi artırır."
            },
            {
              title: "Stres",
              text: "[[Mindfulness]] ve bilişsel davranışçı yaklaşımlar bazı çalışmalarda inflamatuvar belirteçlerde küçük düşüşlerle ilişkilidir; asıl yararı ağrı ve uyku üzerinden görülür."
            }
          ]
        },
        {
          type: "h",
          text: "Omega-3 yağ asitleri"
        },
        {
          type: "p",
          text: "Omega-3 yağ asitleri (özellikle balıktaki **EPA** ve **DHA**), hücre zarlarına yerleşir ve iltihabı çözen rezolvin gibi aracıların öncüsüdür. Omega-6 yağ asitlerinden (bazı bitkisel yağlarda bol) türeyen aracılar ise genel olarak daha iltihap uyarıcıdır; ancak omega-6'nın tamamen “kötü” olduğu fikri de aşırı basitleştirmedir."
        },
        {
          type: "table",
          head: ["Kullanım alanı", "Kanıt özeti", "Kanıt düzeyi"],
          rows: [
            [
              "Romatoid artrit",
              "Eklem ağrısı ve sabah tutukluğunda küçük-orta düzeyde azalma; ağrı kesici ihtiyacında azalma",
              "Orta"
            ],
            [
              "Yüksek trigliserit",
              "Yüksek dozda trigliseridi belirgin düşürür (reçeteli formlar)",
              "Güçlü"
            ],
            [
              "Kalp-damar hastalığını önleme (genel toplum)",
              "Büyük çalışmalarda (örneğin VITAL) genel toplumda belirgin önleyici etki gösterilememiştir; belirli yüksek riskli gruplarda yüksek doz reçeteli EPA ile olumlu sonuç bildirilmiştir",
              "Tartışmalı"
            ],
            ["Depresyon", "EPA ağırlıklı formüllerle bazı çalışmalarda küçük fayda", "Zayıf–orta"]
          ]
        },
        {
          type: "callout",
          tone: "warn",
          title: "Omega-3: etkileşim ve ritim",
          text: "Meta-analizlerde günde ≥ 1 g omega-3 takviyesi doz bağımlı olarak atriyal fibrilasyon riskinde artışla ilişkili bulunmuştur (REDUCE-IT'te ikosapent etil ile AF ve kanama artışı). Antikoagülan veya ikili antiplatelet kullananlarda yüksek doz klinik kanamayı belirgin artırmasa da cerrahi öncesi değerlendirilir. Önce besin: haftada 2 porsiyon yağlı balık."
        },
        {
          type: "h",
          text: "Kurkumin (zerdeçal)"
        },
        {
          type: "p",
          text: "Kurkumin, zerdeçalın sarı rengini veren bileşendir ve laboratuvar çalışmalarında birçok iltihap yolunu baskılar. Ancak insan vücuduna emilimi çok düşüktür ve hızla yıkılır; bu yüzden üreticiler emilimi artırılmış formlar (karabiber özütü piperin, lipit formülasyonları) geliştirmiştir. Ayrıca kurkuminin laboratuvar testlerinde pek çok sistemde “olumlu sonuç” verme eğilimi olduğu, bunun bir kısmının deney düzeneğiyle ilgili yanıltıcı etkilerden kaynaklanabileceği bilim insanlarınca uyarılmıştır."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Kurkumin",
          text: "Orta düzey kanıt: Diz osteoartritinde ağrıyı azaltmada bazı randomize çalışmalarda klasik ağrı kesicilere yakın etki bildirilmiştir; ancak çalışmalar genellikle küçük ve kısa sürelidir. Zayıf: Kanser, depresyon ve diğer kronik hastalıklardaki iddialar. Güvenlik uyarısı: Özellikle emilimi artırılmış zerdeçal takviyeleriyle ilişkili ilaç kaynaklı karaciğer hasarı vakaları çeşitli ülkelerde bildirilmiştir. Kan sulandırıcılar, bazı diyabet ilaçları ve safra kesesi taşı olanlarda dikkat gerekir. Yemeklerde baharat olarak kullanımı güvenlidir ve tavsiye edilebilir."
        },
        {
          type: "callout",
          tone: "warn",
          title: "İmmünsüpresif kullanan hastada takviye etkileşimleri",
          text: "Metotreksat: alkol ve hepatotoksik takviyeler (yüksek doz zerdeçal, yeşil çay ekstresi, kava) karaciğer riskini artırır; trimetoprim-sülfametoksazol ve NSAİİ'ler metotreksat toksisitesini artırabilir. Metotreksat **haftada bir** alınır; günlük alım ölümcül sitopeniye yol açabilir. Takrolimus ve siklosporin: sarı kantaron düzeylerini düşürür (rejeksiyon riski), greyfurt artırır. Ekinezya gibi “bağışıklık uyarıcı” ürünlerin otoimmün hastalıkta ve transplant hastasında kullanımı gerekçesizdir."
        },
        {
          type: "h",
          text: "D vitamini"
        },
        {
          type: "p",
          text: "D vitamini, bağışıklık hücrelerinin birçoğunda reseptörü bulunan, hormon gibi davranan bir vitamindir. Düşük D vitamini düzeyleri birçok otoimmün ve iltihabi hastalıkla gözlemsel olarak ilişkilidir. Ancak gözlemsel ilişki, takviyenin fayda sağlayacağı anlamına gelmez; çünkü hasta ve hareketsiz kişiler zaten daha az güneşe çıkar. Büyük randomize VITAL çalışmasında, genel toplumda D vitamini takviyesi kalp-damar hastalığı ve kanseri belirgin biçimde azaltmamıştır. Öte yandan aynı çalışmanın bir alt analizinde, beş yıllık D vitamini takviyesinin (günde 2000 IU) otoimmün hastalık tanısı alma riskini azalttığı bildirilmiştir; bu umut verici bulgu doğrulanmayı beklemektedir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: D vitamini",
          text: "Güçlü kanıt: Gösterilmiş eksikliğin düzeltilmesi kemik sağlığı ve osteomalazi için gereklidir; kortikosteroid alan hastada kalsiyum + D vitamini standarttır. Orta düzey kanıt: VITAL alt analizinde 5 yılda otoimmün hastalık insidansında yaklaşık %22 azalma (tek çalışma, doğrulanmalı). Zayıf: Normal düzeyde yüksek doz takviyenin inflamasyonu veya hastalıkları önlediği. Güvenlik: Granülomatöz hastalıkta (sarkoidoz, TB) ve yüksek dozlarda hiperkalsemi ve böbrek taşı; 25-OH D > 100 ng/mL hedeflenmez."
        },
        {
          type: "h",
          text: "Kırmızı bayraklar: Beklemeyin, başvurun"
        },
        {
          type: "callout",
          tone: "warn",
          title: "Acil veya hızlı tıbbi değerlendirme gerektiren durumlar",
          text: "Yüksek ateşle birlikte ense sertliği, bilinç bulanıklığı veya yaygın mor döküntü; tek bir eklemde aniden gelişen sıcak, kırmızı, çok ağrılı şişlik (eklem enfeksiyonu olabilir); dudak, dil veya boğazda şişme, nefes darlığı, bayılma hissi (anafilaksi); 50 yaş üstünde yeni başlayan şakak ağrısı, çiğnerken çene ağrısı veya görme bozukluğu (dev hücreli arterit; körlüğe yol açabilir); açıklanamayan ateş, gece terlemesi ve kilo kaybı; dışkıda kan veya kronik kanlı ishal; tekrarlayan ağır enfeksiyonlar; nedeni bilinmeyen ve tekrar ölçümlerde de yüksek kalan CRP veya sedimantasyon. Bu durumlar beslenme veya takviyeyle değil, konvansiyonel tıbbi değerlendirmeyle ele alınmalıdır."
        },
        {
          type: "priority",
          title: "Uzun süreli kortikosteroid alan hastada izlem sırası",
          items: [
            {
              title: "Ani kesmeyi önle ve stres dozunu öğret",
              why: "≥ 3 hafta ≥ 5 mg prednizolon eşdeğeri alan hastada HPA baskılanması olasıdır; ani kesme adrenal krize yol açabilir, ateşli hastalıkta doz geçici artırılır."
            },
            {
              title: "Kemik koruması",
              why: "≥ 3 ay ≥ 2,5 mg prednizolon planlanıyorsa kalsiyum + D vitamini, FRAX/DXA ve gerekirse bisfosfonat; kırık riski ilk aylarda en hızlı artar."
            },
            {
              title: "Glukoz, tansiyon ve göz",
              why: "Steroid diyabeti öğleden sonra-akşam glukozunu yükseltir (açlık normal olabilir); katarakt ve glokom için göz muayenesi."
            },
            {
              title: "Enfeksiyon ve aşılar",
              why: "İnaktif aşılar (grip, pnömokok, rekombinant zona) güncellenir; ≥ 20 mg/gün ≥ 2 hafta alana canlı aşı yapılmaz; başka immünsüpresifle birlikte PJP profilaksisi düşünülür."
            },
            {
              title: "Steroid koruyucu tedavi ve en düşük doz",
              why: "Uzun süreli ihtiyaçta steroid koruyucu DMARD veya biyolojik ile doz azaltılır; yaşam tarzı müdahaleleri bu planı tamamlar."
            }
          ]
        }
      ],
      pearls: [
        "Metotreksat haftada bir: günlük yazılan veya alınan metotreksat ölümcül sitopeni yapar. Reçetede günü açıkça yazın.",
        "Üç haftadan uzun ≥ 5 mg prednizolon alan hastada steroid aniden kesilmez; ateşli hastalıkta stres dozu öğretilir.",
        "Steroid diyabeti akşam glukozunu yükseltir; yalnız açlık glukozuna bakan izlem onu kaçırır.",
        "Günde ≥ 1 g omega-3 takviyesi AF riskini doz bağımlı artırır; ritim hastasında önce balık.",
        "Takrolimus veya siklosporin alan hastada sarı kantaron rejeksiyon, greyfurt toksisite riski demektir.",
        "Akdeniz tipi beslenme (PREDIMED) randomize kanıtla kardiyovasküler olayları azaltır; tek “süper gıda” yoktur."
      ],
      quiz: [
        {
          q: "VITAL çalışmasının D vitamini ile ilgili bulguları için hangisi doğrudur?",
          options: [
            "D vitamini genel toplumda kanseri ve kalp hastalığını belirgin azaltmıştır",
            "Genel toplumda kalp-damar hastalığı ve kanseri belirgin azaltmamış; bir alt analizde otoimmün hastalık riskinde azalma bildirilmiştir",
            "D vitamini zararlı bulunmuştur",
            "Çalışma sadece çocuklarda yapılmıştır"
          ],
          answer: 1,
          explain: "Bu sonuçlar, gözlemsel ilişkilerin her zaman takviyeyle düzelmediğini gösterir. Otoimmünite bulgusu umut vericidir ama doğrulanmayı beklemektedir."
        },
        {
          q: "60 yaşında bir kadında yeni başlayan şakak ağrısı, çiğnerken çene ağrısı ve görme bulanıklığı varsa ne yapılmalıdır?",
          options: [
            "Zerdeçal başlanmalı",
            "Birkaç hafta beklenmeli",
            "Dev hücreli arterit olasılığı nedeniyle acil tıbbi değerlendirme yapılmalı",
            "Uyku düzeni değiştirilmeli"
          ],
          answer: 2,
          explain: "Dev hücreli arterit, tedavi edilmezse kalıcı körlüğe yol açabilen bir damar iltihabıdır. Hızlı tanı ve tedavi gerektiren bir kırmızı bayraktır."
        },
        {
          q: "Polimiyalji romatika nedeniyle 18 aydır prednizolon 7,5 mg kullanan 72 yaşında kadın, “doğal bir şeye geçmek” için ilacını bugün kesmek istiyor. En doğru yaklaşım hangisidir?",
          options: [
            "İlacı bugün kesip meyan kökü başlamak",
            "Ani kesmenin adrenal kriz ve alevlenme riskini açıklamak; romatologla yavaş azaltma planı, stres dozu eğitimi, kemik ve glukoz izlemini düzenlemek",
            "Dozu iki katına çıkarmak",
            "Takviye ile birlikte kesmek"
          ],
          answer: 1,
          explain: "Uzun süreli steroid HPA eksenini baskılar. Azaltma romatologla, hastalık aktivitesi izlenerek yapılır. Meyan kökü mineralokortikoid etkisiyle hipertansiyon ve hipokalemi yapabilir; steroidin yerini tutmaz."
        },
        {
          q: "Romatoid artrit için metotreksat 15 mg/hafta kullanan hastaya idrar yolu enfeksiyonu nedeniyle trimetoprim-sülfametoksazol başlanması düşünülüyor. En doğru tutum hangisidir?",
          options: [
            "Sorun yok, birlikte verilebilir",
            "Kombinasyon antifolat etkiyi artırarak ciddi sitopeniye yol açabilir; başka bir antibiyotik seçilmelidir",
            "Metotreksatı günlük dozlamaya çevirmek",
            "Folik asidi kesmek"
          ],
          answer: 1,
          explain: "Trimetoprim de dihidrofolat redüktazı inhibe eder ve metotreksatın böbrek atılımını azaltır. Pansitopeni ve mukozit bildirilmiştir; nitrofurantoin veya fosfomisin gibi alternatifler tercih edilir."
        },
        {
          type: "order",
          q: "Uzun süreli kortikosteroid tedavisi başlanan hastada güvenlik önlemlerini öncelik sırasına koyun.",
          items: [
            "Ani kesmeyi önleme ve stres dozu eğitimi",
            "Kalsiyum + D vitamini ve kırık riski değerlendirmesi",
            "Glukoz, tansiyon ve göz izlemi",
            "Aşıların güncellenmesi ve enfeksiyon profilaksisi",
            "Steroid koruyucu tedaviyle en düşük doza inme"
          ],
          explain: "En hızlı öldürebilecek risk adrenal krizdir; kemik kaybı ilk aylarda en hızlı olduğu için ikinci sıradadır. Metabolik ve enfeksiyon izlemleri sürekli, steroid koruyucu strateji ise uzun vadeli hedeftir."
        }
      ]
    }
  ],
  profiles: [
    {
      id: "m06-p1",
      title: "Altı ay diyetle beklenen romatoid artrit: kaybedilen pencere",
      who: "45 yaşında kadın, demanslı annesine bakan, evden yarı zamanlı muhasebe yapıyor",
      tags: ["kadın", "40'lar", "bakım veren", "romatoid artrit", "metotreksat", "başarısız plan"],
      system: "Savunma ve Onarım",
      level: 2,
      complaint: "Ellerim sabahları iki saat açılmıyor, annemi kaldıramıyorum, çok yorgunum.",
      history: "Bir yıl önce el bileklerinde ve MKF eklemlerinde şişlik başlamış. Anti-CCP yüksek bulunmuş ve metotreksat önerilmiş; ilaçtan korktuğu için 6 ay otoimmün protokol diyeti, yüksek doz kurkumin ve kolajen denemiş. Ağrı için günde 2–3 kez ibuprofen alıyor. Diyetle 4 kg vermiş ama şişlikler artmış. Üç ay önce metotreksat 15 mg/hafta + folik asit başlanmış; bulantı nedeniyle haftalık dozu iki güne bölerek almaya başlamış. Günde 10 sigara içiyor, gece annesi için 2–3 kez kalkıyor.",
      findings: [
        "8 şiş, 10 hassas eklem; DAS28-CRP 5,4 (yüksek aktivite)",
        "El grafisi: iki MKF ekleminde yeni erozyon",
        "Hb 10,8 g/dL, ferritin 64 ng/mL, TSAT %12, CRP 32 mg/L",
        "ALT 71 U/L (metotreksat öncesi 24), lökosit 4100/µL",
        "PHQ-9: 13; bakım veren yük ölçeği yüksek"
      ],
      redFlags: [
        "Metotreksat dozlama hatası ve ALT yüksekliği: toksisite açısından hemogram, karaciğer ve böbrek testleri",
        "Ateş, ağız yarası veya öksürük gelişirse metotreksat toksisitesi ve pnömonit"
      ],
      atm: {
        a: ["Anti-CCP pozitifliği, sigara (HLA-DRB1 paylaşılan epitop ile etkileşim)"],
        t: ["Muhtemel sigara ve bakım stresinin eşlik ettiği başlangıç"],
        m: [
          "Gecikmiş DMARD",
          "Sigara",
          "Kronik uyku bölünmesi ve bakım yükü",
          "NSAİİ ile GİS kaybı ve inflamasyon anemisi",
          "Hepatotoksik takviyeler"
        ]
      },
      priorities: [
        {
          title: "Metotreksat kullanımını düzelt ve toksisiteyi dışla",
          why: "Haftalık doz tek günde alınır; bulantı için akşam alma, folik asit artırma veya subkutan forma geçiş."
        },
        {
          title: "Hastalık aktivitesini romatologla hızla kontrol altına al",
          why: "DAS28 5,4 ve yeni erozyon: kombinasyon DMARD veya biyolojik basamağı geciktirilmez."
        },
        {
          title: "Kurkumin ve diğer hepatotoksik takviyeleri kes, alkolü sorgula",
          why: "ALT yüksekliğinin düzeltilebilir katkıları önce çıkarılır."
        },
        {
          title: "NSAİİ yükünü azalt, anemiyi değerlendir",
          why: "Ferritin 64 + TSAT %12 inflamasyonda eşlik eden demir eksikliğini düşündürür; GİS kaybı sorgulanır."
        },
        {
          title: "Sigara bırakma desteği",
          why: "Sigara metotreksat ve TNF inhibitörü yanıtını azaltır."
        },
        {
          title: "Bakım yükü, uyku ve depresyon için destek",
          why: "Evde bakım desteği ve sosyal hizmet; depresyon tedavisi ağrı algısını ve uyumu iyileştirir."
        }
      ],
      pearl: "RA'da DMARD'ı geciktiren her ay, diyetle geri alınamayan erozyon demektir; beslenme DMARD'ın eşlikçisidir, alternatifi değil.",
      pitfall: "Hastanın ilaç korkusunu konuşmadan reçete yazmak; hasta dozu kendi kafasına göre bölerek veya keserek uyum sorununu gizler."
    },
    {
      id: "m06-p2",
      title: "Sedef, yağlı karaciğer ve şişen parmak: deriden fazlası",
      who: "41 yaşında erkek, Gaziantep'te kendi lokantasını işleten esnaf",
      tags: ["erkek", "40'lar", "esnaf", "psoriasis", "MASLD", "çok sistemli"],
      system: "Savunma ve Onarım / Asimilasyon",
      level: 3,
      complaint: "Dirsek ve saçlı derideki sedef plakları yayıldı, sağ ayağımın parmağı sosis gibi şişti.",
      history: "15 yıldır psoriasis vulgaris; topikal steroidlerle izlenmiş. Son 2 yılda 14 kg almış (BKİ 33). Akşamları haftada 4–5 gün rakı içiyor, günde 1,5 paket sigara. Gece geç saatte lokantada yemek yiyor. İnternette okuduğu bir glutensiz-süt ürünsüz diyeti 3 hafta denemiş, uyum sağlayamamış ve bırakmış. Ağız kuruluğu ve sık idrara çıkma tarifliyor. Plaklar yüzünden müşterilerle tokalaşmaktan kaçındığını, keyfinin olmadığını anlatıyor.",
      findings: [
        "PASI 14, tırnaklarda çukurlaşma, sağ 3. parmakta daktilit, topukta entezit hassasiyeti",
        "Açlık glukozu 132 mg/dL, HbA1c %6,9, TG 310, HDL 33 mg/dL",
        "ALT 88, AST 54, GGT 140 U/L; FIB-4 1,6",
        "hs-CRP 7,8 mg/L; ürik asit 8,4 mg/dL",
        "PHQ-9: 12"
      ],
      redFlags: [
        "Sistemik tedavi seçiminden önce karaciğer fibroz değerlendirmesi (elastografi); alkol + MASLD varken metotreksat hepatotoksik",
        "Biyolojik öncesi TB taraması (IGRA) ve hepatit B/C serolojisi"
      ],
      atm: {
        a: ["Psoriasis genetik yatkınlık", "Ailede tip 2 diyabet"],
        t: ["Kilo artışı, alkol, sigara"],
        m: [
          "Viseral adipozite ve yeni tanı diyabet",
          "Alkol ve MASLD",
          "Tedavi edilmemiş psoriatik artrit",
          "Depresyon ve damgalanma"
        ]
      },
      priorities: [
        {
          title: "Psoriatik artriti tanı ve tedavi için romatoloji/dermatolojiye yönlendir",
          why: "Daktilit ve entezit kalıcı eklem hasarı riskidir; topikal tedavi yetmez, sistemik tedavi endikedir."
        },
        {
          title: "Diyabet tanısını kesinleştir ve tedavi et",
          why: "HbA1c %6,9 + glukoz 132; kilo kaybı sağlayan ajanlar (GLP-1 agonisti) hem metabolik hem deri yükünü azaltabilir."
        },
        {
          title: "Alkolü azalt-bırak ve karaciğer fibrozunu değerlendir",
          why: "Alkol psoriasisi alevlendirir, metotreksat seçeneğini kapatır ve MASLD'yi hızlandırır."
        },
        {
          title: "Sigara bırakma",
          why: "Sigara psoriasis şiddeti ve tedavi yanıtsızlığıyla ilişkilidir."
        },
        {
          title: "Uygulanabilir beslenme planı",
          why: "Başarısız kısıtlayıcı diyet yerine kalori açığı + lokanta düzenine uygun Akdeniz tipi plan; %5–10 kilo kaybı PASI'yi düşürür."
        },
        {
          title: "Depresyonu tara ve tedavi et",
          why: "Psoriasiste depresyon sık ve tedaviye uyumu belirler."
        }
      ],
      pearl: "Sedef hastasında tırnak çukurlaşması + daktilit = psoriatik artrit; deri hekimi kadar eklem ve metabolik tarama gerekir.",
      pitfall: "Psoriasisi yalnız deri hastalığı sayıp diyabet, MASLD, alkol ve depresyonu atlamak; ya da tutulamayacak kısıtlayıcı bir diyetle zaman kaybetmek."
    },
    {
      id: "m06-p3",
      title: "Huzurevinde tekrarlayan enfeksiyonlar: diyabet, SGLT2 ve dokuz ilaç",
      who: "83 yaşında erkek, huzurevi sakini, emekli demiryolu işçisi",
      tags: ["erkek", "80'ler", "huzurevi", "diyabet", "polifarmasi", "acil sevk"],
      system: "Savunma ve Onarım",
      level: 3,
      complaint: "Son 6 ayda üç idrar yolu enfeksiyonu ve iki deri apsesi; bu sabah skrotumda ağrılı kızarıklık ve ateş.",
      history: "Tip 2 diyabet (20 yıl), BPH, hafif Alzheimer, hipertansiyon. İlaçları: metformin 2 × 1000 mg, dapagliflozin 10 mg, gliklazid MR 60 mg, ramipril 10 mg, atorvastatin 40 mg, omeprazol 20 mg, tamsulosin, donepezil, gece için ketiapin. Personel son haftalarda iştahının azaldığını, iki kez sabah terli ve konfüze bulunduğunu söylüyor. Sıvı alımı düşük. Huzurevi doktoru “bağışıklığını güçlendirmek için” ekinezya ve çinko başlamış.",
      findings: [
        "Ateş 38,7 °C, nabız 108, TA 96/58",
        "Perine ve skrotumda hızla yayılan, krepitasyonlu, dokunmakla aşırı ağrılı eritem",
        "Glukoz 286 mg/dL, HbA1c %9,4, kreatinin 1,8 (bazal 1,2), laktat 3,1 mmol/L",
        "Lökosit 19.800/µL; mesane taramasında rezidü idrar 240 mL",
        "B12 168 pg/mL"
      ],
      redFlags: [
        "Fournier gangreni (nekrotizan fasiit) şüphesi: acil cerrahi ve sepsis yönetimi, saatler önemli",
        "SGLT2 inhibitörü + sepsis + düşük alım: öglisemik ketoasidoz için keton bakılmalı",
        "Sabah terleme ve konfüzyon: gliklazide bağlı gece hipoglisemisi"
      ],
      atm: {
        a: ["İleri yaş, uzun süreli diyabet, BPH"],
        t: ["Kontrolsüz hiperglisemi, glukozüri (SGLT2)", "Mesane boşaltım bozukluğu"],
        m: [
          "Polifarmasi ve hipoglisemi",
          "Düşük sıvı alımı",
          "Rezidü idrar",
          "B12 eksikliği ve kırılganlık"
        ]
      },
      priorities: [
        {
          title: "Acil servise sevk: sepsis ve olası Fournier gangreni",
          why: "Nekrotizan fasiitte mortalite cerrahi debridmanın gecikmesiyle artar."
        },
        {
          title: "Akut dönemde metformin, SGLT2 inhibitörü ve sülfonilüreyi durdur",
          why: "Böbrek hasarı, laktat yüksekliği, ketoasidoz ve hipoglisemi riski."
        },
        {
          title: "İyileşmeden sonra glisemik hedefi yaşa göre yeniden belirle",
          why: "Kırılgan yaşlıda HbA1c < %8–8,5 yeterlidir; gliklazid yerine hipoglisemi riski düşük ajanlar."
        },
        {
          title: "Tekrarlayan İYE için rezidü idrarı tedavi et",
          why: "240 mL rezidü enfeksiyon odağıdır; ürolojik değerlendirme, gerekirse aralıklı kateter."
        },
        {
          title: "İlaçları sadeleştir: ketiapin, omeprazol, ekinezya",
          why: "Antipsikotik demanslıda düşme ve ölüm riski; PPI endikasyonu sorgulanır; ekinezyanın kanıtı yok."
        },
        {
          title: "B12'yi yerine koy ve beslenme-sıvı planı kur",
          why: "Metformin + PPI; B12 eksikliği bilişsel yıkımı artırabilir."
        }
      ],
      pearl: "SGLT2 inhibitörü alan hastada perinede ateşli, orantısız ağrılı kızarıklık: Fournier gangreni, saatler içinde cerrahi.",
      pitfall: "Tekrarlayan enfeksiyonu “zayıf bağışıklık” deyip takviyeyle geçiştirmek; asıl nedenler hiperglisemi, rezidü idrar ve polifarmasidir."
    },
    {
      id: "m06-p4",
      title: "Kaşıntılı çocuk, 12 yasaklı besin ve durmuş büyüme",
      who: "9 yaşında erkek çocuk, evde iki ebeveynin sigara içtiği kalabalık bir apartman dairesinde yaşıyor",
      tags: ["erkek çocuk", "çocukluk", "pasif sigara", "atopik dermatit", "yanıltıcı test"],
      system: "Savunma ve Onarım / Asimilasyon",
      level: 2,
      complaint: "Egzaması hiç geçmiyor, geceleri kaşınmaktan uyuyamıyor, okulda uyukluyor.",
      history: "Bebeklikten beri atopik dermatit. Ebeveynler “kortizon cildi inceltir” korkusuyla reçete edilen topikal steroidi kullanmamış. Özel bir merkezde yapılan IgG gıda panelinde 12 besine “hassasiyet” çıkmış (süt, yumurta, buğday, domates, tavuk dahil); 8 aydır hepsi kesilmiş. Bu dönemde büyüme eğrisinde kilo persantili 50'den 15'e düşmüş. Banyo sonrası nemlendirici düzensiz. Kardeşinde astım var. Evde iki kişi sigara içiyor.",
      findings: [
        "SCORAD 52 (orta-ağır); fleksural likenifikasyon, ekskoriasyonlar, yer yer sarı kabuk",
        "Boy persantili 40, kilo persantili 15",
        "Spesifik IgE: yumurta ve süt pozitif (sensitizasyon), ancak eliminasyon öncesi bu besinlerle tepki öyküsü yok",
        "Hb 11,1 g/dL, ferritin 12 ng/mL, 25-OH D 11 ng/mL",
        "Kalsiyum alımı günlük ihtiyacın yaklaşık üçte biri"
      ],
      redFlags: [
        "Önce dışla: egzama herpetikum (ağrılı, delikli veziküller, ateş) ve yaygın stafilokok enfeksiyonu",
        "Büyüme geriliği ve malnütrisyon: eliminasyon diyetinin zararı"
      ],
      atm: {
        a: ["Atopik aile öyküsü, olası filagrin bariyer kusuru"],
        t: ["Kuru hava, pasif sigara dumanı"],
        m: [
          "Steroid fobisi nedeniyle tedavisiz inflamasyon",
          "Kaşıntı-kaşıma döngüsü",
          "Yanıltıcı test ve gereksiz eliminasyon",
          "Uyku kaybı"
        ]
      },
      priorities: [
        {
          title: "Enfeksiyonu değerlendir ve tedavi et",
          why: "Sarı kabuk impetiginizasyonu düşündürür; egzama herpetikum acildir."
        },
        {
          title: "Topikal anti-inflamatuvar tedaviyi ebeveyn eğitimiyle başlat",
          why: "Doğru güçte steroid veya kalsinörin inhibitörü, parmak ucu birimiyle; steroid fobisi konuşulmadan uyum olmaz."
        },
        {
          title: "Eliminasyon diyetini çocuk diyetisyeniyle kaldır",
          why: "IgG paneli tolerans gösterir; spesifik IgE yalnız sensitizasyondur, klinik tepki yoksa alerji kanıtı değildir."
        },
        {
          title: "Demir, D vitamini ve kalsiyum açığını kapat, büyümeyi izle",
          why: "8 aylık kısıtlama ölçülebilir hasar bırakmış."
        },
        {
          title: "Nemlendirme ve uyku planı",
          why: "Günde 2 kez bol emoliyen, ıslak sargı; uyku kaybı okul performansını bozar."
        },
        {
          title: "Evde sigarayı bırakma ve dumansız ev",
          why: "Pasif sigara egzama ve astım riskini artırır; kardeşi de korur."
        }
      ],
      pearl: "Spesifik IgE pozitifliği sensitizasyondur, alerji değil; klinik tepki öyküsü yoksa besin kesilmez. IgG paneli ise toleransın göstergesidir.",
      pitfall: "Egzamayı besin alerjisine bağlayıp cildi tedavi etmemek; çocuk hem kaşıntıyla hem malnütrisyonla kalır."
    },
    {
      id: "m06-p5",
      title: "İki yıldır kortizon: kırılan omur ve “doğal kortizon” isteği",
      who: "68 yaşında kadın, eşini 3 yıl önce kaybetmiş, yalnız yaşıyor",
      tags: ["kadın", "60'lar", "yalnız yaşayan", "kortikosteroid", "osteoporoz"],
      system: "Savunma ve Onarım / Yapısal",
      level: 2,
      complaint: "Sırtımda ani başlayan ağrı var; kortizon beni bitirdi, bıraktırıp doğal bir şey verin.",
      history: "İki yıl önce polimiyalji romatika tanısıyla prednizolon başlanmış; birkaç azaltma denemesinde omuz-kalça ağrısı geri gelmiş, şu an 7,5 mg/gün. Kalsiyum-D vitamini veya kemik koruyucu tedavi başlanmamış. Bir hafta önce mutfakta eğilirken şiddetli sırt ağrısı olmuş. Son kontrolde açlık glukozu 104 ama akşamları ağız kuruluğu var. Gözlerinde bulanıklık başlamış. Bir komşusu meyan kökü çayı ve “bitkisel kortizon” kapsülü önermiş; iki gün önce steroidi kendi başına bırakmış.",
      findings: [
        "T11 düzeyinde perküsyon hassasiyeti; grafide T11 kompresyon kırığı",
        "Halsizlik, bulantı, ortostatik baş dönmesi (steroidi 2 gündür almıyor); TA 98/60",
        "Na 133, K 4,9 mmol/L; glukoz (öğleden sonra) 218 mg/dL; HbA1c %6,7",
        "ESR 18 mm/sa, CRP 4 mg/L",
        "Göz: arka subkapsüler katarakt başlangıcı"
      ],
      redFlags: [
        "Ani steroid kesilmesine bağlı adrenal yetmezlik bulguları: steroid aynı gün yeniden başlanmalı, kusma varsa acil",
        "Dev hücreli arterit sorgusu (baş ağrısı, çene klodikasyonu, görme kaybı): PMR'ye eşlik edebilir"
      ],
      atm: {
        a: ["Postmenopozal kadın, düşük kas kütlesi"],
        t: ["Uzun süreli glukokortikoid"],
        m: [
          "Kemik koruması yapılmamış steroid tedavisi",
          "Steroid diyabeti",
          "Sosyal yalnızlık ve bilgi kaynağı olarak komşu önerileri",
          "Sık nüks eden PMR ve steroid koruyucu tedavinin yokluğu"
        ]
      },
      priorities: [
        {
          title: "Steroidi bugün yeniden başlat, adrenal yetmezliği tedavi et",
          why: "Ani kesme sonrası hipotansiyon, bulantı ve hiponatremi adrenal krizin habercisidir."
        },
        {
          title: "Meyan kökü ve bitkisel kapsülü kes",
          why: "Meyan mineralokortikoid etkiyle hipertansiyon ve hipokalemi yapar; bazı “bitkisel kortizon” ürünlerinde gizli steroid bulunur."
        },
        {
          title: "Kırık ağrısını tedavi et ve kemik korumasını başlat",
          why: "Kalsiyum + D vitamini, DXA ve antirezorptif (bisfosfonat veya denosumab); steroid kullanıcısında ilk kırık sonraki kırıkların habercisidir."
        },
        {
          title: "Steroid diyabetini öğleden sonra glukozuyla izle ve tedavi et",
          why: "Açlık glukozu normal görünürken akşam hiperglisemisi gözden kaçar."
        },
        {
          title: "Romatologla steroid koruyucu plan",
          why: "Sık nükseden PMR'de metotreksat veya IL-6 inhibitörü steroid dozunu azaltmaya yardım eder."
        },
        {
          title: "Göz takibi, düşme önleme ve sosyal destek",
          why: "Katarakt ve kırık riski birlikte düşmeyi artırır; yalnız yaşayan hastada güvenlik planı."
        }
      ],
      pearl: "Steroid alan hastada açlık glukozu normal olabilir; steroid diyabetini öğleden sonra veya akşam glukozu gösterir.",
      pitfall: "İki yıl steroid verip kalsiyum, D vitamini ve kemik koruyucu tedaviyi atlamak; ilk bulgu kırık olur."
    },
    {
      id: "m06-p6",
      title: "hs-CRP 14: kalp riski mi, diş apsesi mi?",
      who: "36 yaşında erkek, sürekli yolda olan ilaç firması satış temsilcisi",
      tags: ["erkek", "30'lar", "sık seyahat", "obezite", "yanıltıcı lab"],
      system: "Savunma ve Onarım",
      level: 1,
      complaint: "Check-up'ta inflamasyonum yüksek çıktı; bir laboratuvar “anti-inflamatuvar protokol” paketi önerdi.",
      history: "BKİ 31, bel çevresi 108 cm. Haftanın 4 günü otelde kalıyor, yemeklerini yol üstünde yiyor. Haftada 2–3 kez 3–4 bira. Sigara içmiyor. Bir haftadır sol alt azı dişinde zonklayan ağrı var, ağrı kesici kullanıyor. Babası 52 yaşında miyokard enfarktüsü geçirmiş. Check-up paketinde hs-CRP 14 mg/L, LDL 168 mg/dL bulunmuş. Bir laboratuvar 3 aylık omega-3, kurkumin ve “sistemik enzim” paketi önermiş.",
      findings: [
        "Sol alt 7 numaralı dişte perküsyon ağrısı ve diş eti şişliği",
        "hs-CRP 14 mg/L (ilk), periodontal tedaviden 4 hafta sonra 3,6 mg/L",
        "LDL 168, HDL 36, TG 240 mg/dL; HbA1c %5,8",
        "Lp(a) 92 nmol/L",
        "ALT 54 U/L"
      ],
      redFlags: [
        "Diş kaynaklı apsenin derin boyun enfeksiyonuna ilerlemesi (yutma güçlüğü, trismus, boyun şişliği) acil"
      ],
      atm: {
        a: ["Erken koroner arter hastalığı aile öyküsü", "Lp(a) yüksekliği"],
        t: ["Akut dental apse"],
        m: ["Viseral adipozite", "Düzensiz yolda beslenme ve alkol", "Aterojenik dislipidemi"]
      },
      priorities: [
        {
          title: "Dental apseyi tedavi ettir",
          why: "hs-CRP > 10 aktif süreçtir; kaynak tedavi edilmeden risk sınıflaması yapılmaz."
        },
        {
          title: "hs-CRP'yi 4 hafta sonra tekrarla",
          why: "İyileşme sonrası 3,6 mg/L: gerçek bazal değer ve yüksek risk kategorisi."
        },
        {
          title: "Kardiyovasküler riski bütün olarak hesapla",
          why: "Aile öyküsü, LDL 168 ve Lp(a) yüksekliği statin kararını yönlendirir; hs-CRP ek bir risk artırıcıdır."
        },
        {
          title: "Viseral yağ ve alkol için uygulanabilir plan",
          why: "Otel ve yol koşullarına uygun öğün seçimi, alkol azaltma, haftada 150 dk hareket; %5–10 kilo kaybı CRP'yi düşürür."
        },
        {
          title: "Takviye paketini reddet",
          why: "Omega-3, kurkumin ve “sistemik enzim” paketinin bu tabloda sonlanım kanıtı yok; asıl kazanç lipid ve kilo yönetimindedir."
        }
      ],
      pearl: "hs-CRP > 10 mg/L ile risk hesaplanmaz; kaynak bulunup tedavi edildikten sonra tekrarlanan değer gerçek riski gösterir.",
      pitfall: "Akut bir enfeksiyonun yükselttiği CRP'ye “kronik inflamasyon” deyip aylarca takviye satmak; dislipidemi ve Lp(a) ise tedavisiz kalır."
    },
    {
      id: "m06-p7",
      title: "Lohusalıkta otoimmün küme: tiroid, vitiligo, çölyak ve yorgunluk",
      who: "33 yaşında kadın, doğum sonrası 5. ayda, emziren anne",
      tags: ["kadın", "30'lar", "lohusa", "emzirme", "otoimmün küme", "çok sistemli"],
      system: "Savunma ve Onarım / İletişim / Asimilasyon",
      level: 3,
      complaint: "Doğumdan sonra önce çarpıntı ve kilo kaybı, şimdi aşırı yorgunluk, üşüme ve unutkanlık.",
      history: "Doğumdan 2 ay sonra çarpıntı, sıcak intoleransı ve kilo kaybı olmuş; “lohusa telaşı” denmiş. Şu an aşırı yorgunluk, kabızlık, saç dökülmesi ve depresif duygudurum var. 10 yaşından beri ellerde vitiligo. Gebelikte demir eksikliği oral demire yanıtsızmış. Kronik şişkinlik ve yumuşak dışkı tarifliyor. Annesinde Hashimoto, teyzesinde tip 1 diyabet var. Bebeğini emziriyor ve “bebeğe geçer” diye her ilaçtan kaçınıyor. Son haftalarda tuz isteği ve ayağa kalkınca baş dönmesi olmuş.",
      findings: [
        "TSH 38 mIU/L, sT4 düşük; anti-TPO > 1000 IU/mL (2 ay önce TSH 0,05)",
        "tTG-IgA 10 × ÜSN, total IgA normal",
        "Hb 10,4 g/dL, ferritin 7 ng/mL; B12 185 pg/mL",
        "Na 132, K 5,2 mmol/L; TA 92/58; diş etlerinde hiperpigmentasyon",
        "EPDS (doğum sonrası depresyon ölçeği): 15"
      ],
      redFlags: [
        "Hiponatremi + hiperkalemi + hipotansiyon + hiperpigmentasyon: Addison hastalığı (otoimmün poliglandüler sendrom tip 2) dışlanana dek levotiroksin tek başına başlanmaz; sabah kortizol ve ACTH aynı gün",
        "Doğum sonrası depresyonda intihar ve bebeğe zarar düşüncesi sorgulanmalı"
      ],
      atm: {
        a: ["Güçlü otoimmün aile öyküsü, vitiligo"],
        t: ["Gebelik sonrası bağışıklık geri tepmesi (postpartum tiroidit)"],
        m: [
          "Tanı almamış çölyak ve malabsorpsiyon",
          "Hipotiroidi",
          "Olası adrenal yetmezlik",
          "Uykusuzluk ve doğum sonrası depresyon"
        ]
      },
      priorities: [
        {
          title: "Adrenal yetmezliği aynı gün değerlendir",
          why: "Addison varken tek başına levotiroksin kortizol yıkımını hızlandırıp adrenal krizi tetikleyebilir; önce glukokortikoid."
        },
        {
          title: "Hipotiroidiyi tedavi et",
          why: "Levotiroksin emzirmede güvenlidir; adrenal durum netleşince başlanır."
        },
        {
          title: "Çölyak tanısını endoskopiyle doğrula, sonra ömür boyu glutensiz diyet",
          why: "Biyopsiden önce gluten kesilmez; demir yanıtsızlığı ve B12 düşüklüğünü açıklar."
        },
        {
          title: "Demir ve B12'yi yerine koy",
          why: "Emilim bozukluğu nedeniyle IV demir ve parenteral B12 gerekebilir."
        },
        {
          title: "Doğum sonrası depresyonu tedavi et",
          why: "EPDS 15; psikoterapi ve emzirmeyle uyumlu antidepresanlar (sertralin) seçenektir."
        },
        {
          title: "Diğer otoimmün tarama ve aile danışmanlığı",
          why: "Tip 1 diyabet ve pernisiyöz anemi riski; birinci derece akrabalarda çölyak taraması."
        }
      ],
      pearl: "Hipotiroidi + hiponatremi + hiperkalemi + hiperpigmentasyon: levotiroksinden önce kortizol. Addison'da yalnız tiroid tedavisi krizi tetikleyebilir.",
      pitfall: "Her bulguyu “lohusalık” veya “Hashimoto” ile açıklamak; otoimmün kümenin diğer üyeleri (çölyak, Addison, B12) atlanır."
    },
    {
      id: "m06-p8",
      title: "Detoks çayıyla geçirilen lupus nefriti",
      who: "19 yaşında kadın, Kayseri'den İzmir'e gelmiş, yurtta kalan üniversite birinci sınıf öğrencisi",
      tags: ["kadın", "10'lar", "üniversite öğrencisi", "lupus", "acil sevk"],
      system: "Savunma ve Onarım / Taşıma",
      level: 3,
      complaint: "Yüzümde güneşte kızaran döküntü, eklem ağrıları ve bu hafta göz kapaklarımda, bacaklarımda şişlik.",
      history: "Dört aydır yorgunluk, el ve diz eklemlerinde gezici ağrı, ağızda ağrısız yaralar ve yazın güneşle belirginleşen yüz döküntüsü var. Bir sosyal medya hesabının önerisiyle glutensiz beslenmeye ve “ödem atıcı detoks çayı”na başlamış. Son bir haftada göz kapaklarında ve bacaklarda şişlik, köpüklü idrar ve baş ağrısı olmuş. Ailesine haber vermek istemiyor; sağlık güvencesi ve randevu konusunda bilgisi az. Oral kontraseptif kullanıyor.",
      findings: [
        "TA 156/98; malar döküntü, damakta ağrısız ülser, alt ekstremitede gode bırakan ödem",
        "İdrar: protein +++, eritrosit silendirleri; spot protein/kreatinin 3,1 g/g",
        "Kreatinin 1,3 mg/dL, albümin 2,6 g/dL",
        "Lökosit 3200/µL, lenfosit 700/µL, trombosit 118.000/µL",
        "ANA 1:1280 homojen, anti-dsDNA yüksek, C3 ve C4 düşük; antifosfolipid antikorları bekleniyor"
      ],
      redFlags: [
        "Aktif lupus nefriti (proteinüri, silendir, hipertansiyon, kreatinin artışı): aynı gün nefroloji/romatoloji, biyopsi ve indüksiyon tedavisi",
        "Östrojenli kontraseptif + olası antifosfolipid antikoru: tromboz riski, yöntem değiştirilmeli"
      ],
      atm: {
        a: ["Genç kadın, olası genetik yatkınlık"],
        t: ["UV maruziyeti"],
        m: [
          "Tanı gecikmesi",
          "Detoks çayının (diüretik/laksatif) elektrolit ve böbrek yükü",
          "Sosyal destek ve sağlık okuryazarlığı eksikliği"
        ]
      },
      priorities: [
        {
          title: "Aynı gün nefroloji ve romatolojiye sevk",
          why: "Lupus nefritinde erken indüksiyon böbrek sağkalımını belirler; biyopsi sınıflaması tedaviyi seçer."
        },
        {
          title: "Detoks çayını ve bitkisel ürünleri kes",
          why: "Diüretik ve laksatif içerikler hipovolemi, elektrolit bozukluğu ve böbrek hasarını ağırlaştırır."
        },
        {
          title: "Östrojenli kontraseptifi bırak, güvenli yöntemi planla",
          why: "Aktif SLE ve olası antifosfolipid antikoru tromboz riskini artırır; immünsüpresif tedavi döneminde gebelik planlı olmalı."
        },
        {
          title: "Hidroksiklorokin, tansiyon ve proteinüri kontrolünü başlat",
          why: "Hidroksiklorokin her SLE hastasının temel ilacıdır; RAS blokajı proteinüriyi azaltır."
        },
        {
          title: "Güneşten korunma, aşılar ve sosyal destek",
          why: "UV alevlenme tetikleyicisidir; immünsüpresyon öncesi aşılar; üniversite sağlık birimi ve aile ile destek ağı."
        }
      ],
      pearl: "Genç kadında döküntü + artralji + oral ülser + yeni ödem: idrar stribini aynı gün yapın; lupus nefriti sessizce böbreği tüketir.",
      pitfall: "Ödemi “su tutma” sayıp diüretik çay veya diyetle tedavi etmek; nefrit haftalar içinde kalıcı hasar bırakır."
    }
  ],
  caseStudy: {
    title: "Yorgun eklemler, sessiz ateş",
    patient: "49 yaşında kadın, ilkokul öğretmeni (kurgusal vaka)",
    story: "Fatma Hanım 49 yaşında, ilkokul öğretmeni. İki yıldır sabahları “paslanmış” gibi uyanıyor; dizlerinde ve belinde ağrı var, gün içinde çabuk yoruluyor. Ellerinde şişlik yok, sabah tutukluğu 10 dakika sürüyor. Adet düzeni bir yıldır bozuluyor.\n\nBoyu 1,62 m, kilosu 84 kg, bel çevresi 98 cm; beş yılda 12 kg almış. Annesinin hastalığı nedeniyle yoğun stres altında. Gece 5–6 saat uyuyor, eşi horladığını söylüyor. On beş yıldır günde yarım paket sigara içiyor. Fırçalarken diş etleri kanıyor; son diş hekimi ziyareti dört yıl önce. Beslenmesi hazır gıda, beyaz ekmek ve akşam atıştırmalıklarına dayanıyor; balık yemiyor.\n\nTestlerde hs-CRP 5,8 mg/L (bir ay sonra 5,2), ESR hafif yüksek, ferritin yüksek-normal, TSAT normal, açlık glukozu 108 mg/dL, TG yüksek, HDL düşük. RF ve anti-CCP negatif. TSH normal, anti-TPO hafif pozitif. Bir IgG gıda panelinde 23 besine “hassasiyet” çıkmış; hepsini bırakmayı düşünüyor.",
    questions: [
      {
        q: "Kronik düşük dereceli inflamasyonun olası kaynaklarını etki büyüklüğüne göre sıralayın.",
        answer: "En büyükten küçüğe: (a) Sigara: en güçlü değiştirilebilir neden; aynı zamanda RA ve kardiyovasküler risk çarpanı. (b) Viseral adipozite ve metabolik sendrom: bel/boy oranı yaklaşık 0,60, TG yüksek, HDL düşük, açlık glukozu 108; olası MASLD ferritini de açıklar. (c) Periodontitis: kanayan diş etleri ve 4 yıllık ihmal; muayene edilmeden atlanır. (d) Olası OSA ve kısa uyku: horlama + 5–6 saat uyku. (e) Kronik bakım stresi. (f) Lifden fakir, omega-3'ten yoksun, ultra işlenmiş ağırlıklı beslenme. Perimenopoz geçişi ağrı ve metabolik değişime katkı yapar."
      },
      {
        q: "Laboratuvarı nasıl yorumlarsınız ve neyi istemezsiniz?",
        answer: "hs-CRP iki ölçümde 3–10 aralığında: kronik düşük dereceli inflamasyon ve yüksek kardiyovasküler risk kategorisi; tekrar ölçüm doğruydu. Normal TSAT ile yüksek-normal ferritin demir yüklenmesi değil, metabolik/inflamatuvar hiperferritinemiyi düşündürür; karaciğer testleri ve FIB-4 istenir. RF/anti-CCP negatif ve 10 dakikalık tutukluk inflamatuvar artritten çok obeziteyle ilişkili osteoartriti destekler; sinovit yoksa ANA veya geniş otoantikor paneli istenmez. Anti-TPO pozitifliği yıllık TSH izlemini gerektirir. IgG paneli klinik karar için kullanılmaz."
      },
      {
        q: "IgG gıda testi sonucunu ona nasıl anlatırsınız?",
        answer: "IgG antikorları sık yenen besinlere karşı beklenen bir yanıttır ve çoğu zaman toleransı gösterir; Avrupa ve Amerikan alerji dernekleri bu testlerin kullanılmamasını önerir. 23 besini kesmek beslenme yetersizliği, besin kaygısı ve sosyal zorluk getirir ve asıl kaynakları (sigara, viseral yağ, diş eti, uyku) çözmez. Belirli bir besinle tekrarlayan belirti fark ederse belirti günlüğü ve diyetisyen gözetiminde süreli eliminasyon-yeniden ekleme denemesi yapılabilir."
      },
      {
        q: "Üç aylık planı öncelik sırasıyla kurun.",
        answer: "Hafta 0: sigara bırakma (vareniklin veya NRT + davranışsal destek), diş hekimi ve periodontal tedavi sevki, STOP-BANG ve gerekirse uyku çalışması, karaciğer testleri ve FIB-4, kardiyovasküler risk hesabı. Hafta 0–4: diyetisyenle Akdeniz tipi plan (akşam atıştırmalıklarını zeytinyağlı sebze-baklagil öğünüyle değiştirmek, haftada 2 balık, tam tahıl); dizleri korumak için yüzme veya bisikletle başlayan, kuvvet çalışmasını da içeren hareket planı. Paralel: annesinin bakımı için sosyal destek ve kısa stres yönetimi araçları. Hafta 12: hs-CRP, lipidler, glukoz/HbA1c, kilo ve bel çevresi; sigara durumu. Omega-3 veya D vitamini ancak ölçüme veya belirli endikasyona göre düşünülür."
      }
    ]
  },
  glossary: [
    {
      term: "Doğal (doğuştan) bağışıklık",
      def: "Doğuştan var olan, hızlı ama özgül olmayan savunma; nötrofil, makrofaj, dendritik hücre ve NK hücrelerini içerir."
    },
    {
      term: "Edinsel (kazanılmış) bağışıklık",
      def: "Karşılaşılan mikroplara göre şekillenen, yavaş başlayan ama özgül ve hafızalı savunma; T ve B lenfositleri ile antikorlar."
    },
    {
      term: "Makrofaj",
      def: "Mikropları ve ölü hücreleri yutan, sitokin salgılayarak iltihabı hem başlatabilen hem de söndürebilen bağışıklık hücresi."
    },
    {
      term: "Düzenleyici T hücresi (Treg)",
      def: "Bağışıklık yanıtını frenleyen ve kendi dokularımıza toleransı sağlayan T hücresi alt tipi."
    },
    {
      term: "Sitokin",
      def: "Bağışıklık hücreleri ve diğer hücreler arasında mesaj taşıyan küçük proteinler; IL-1, IL-6, TNF-alfa, IL-10 gibi."
    },
    {
      term: "Akut faz reaktanı",
      def: "İltihap sırasında karaciğerde üretimi artan (CRP, ferritin, fibrinojen) veya azalan (albümin) proteinler."
    },
    {
      term: "hs-CRP",
      def: "Yüksek duyarlıklı C-reaktif protein; düşük düzeydeki iltihabı ölçer ve kalp-damar riskinin değerlendirilmesinde kullanılır."
    },
    {
      term: "Kronik düşük dereceli inflamasyon",
      def: "Belirgin belirti vermeden uzun süre devam eden, hafif ama sürekli sistemik iltihap durumu."
    },
    {
      term: "Inflammaging",
      def: "Yaşlanmayla birlikte görülen kronik düşük dereceli inflamasyon eğilimi."
    },
    {
      term: "Rezolüsyon (iltihabın çözülmesi)",
      def: "İltihabın aktif olarak sonlandırılması ve onarımın başlatılması süreci; omega-3 kaynaklı rezolvinler bu süreçte rol oynar."
    },
    {
      term: "Metabolik endotoksemi",
      def: "Bağırsak bariyerinin zayıflamasıyla bakteri duvarı parçalarının (LPS) az miktarda kana geçerek düşük dereceli iltihap başlatması."
    },
    {
      term: "Otoimmünite",
      def: "Bağışıklık sisteminin vücudun kendi dokularını hedef alması."
    },
    {
      term: "Moleküler benzeşim",
      def: "Bir mikrobun yapısının vücut proteinlerine benzemesi nedeniyle bağışıklık yanıtının kendi dokulara da yönelmesi."
    },
    {
      term: "Anafilaksi",
      def: "Hızla gelişen, hayatı tehdit edebilen yaygın alerjik tepki; acil tıbbi müdahale gerektirir."
    },
    {
      term: "ANA (antinükleer antikor)",
      def: "Birçok otoimmün hastalığın taramasında kullanılan otoantikor testi; sağlıklı kişilerde de düşük titrede pozitif çıkabilir."
    }
  ]
});
