window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m05",
  no: 5,
  title: "Enerji Üretimi ve Mitokondri",
  subtitle: "Hücrenin santralleri: ATP, kofaktörler, oksidatif stres ve yorgunluğun dili",
  scene: "mito",
  objectives: [
    "Yorgunluk ve efor intoleransını oksijen sunumu → substrat → kofaktör → mitokondriyal kapasite → enerji talebi eksenlerinde lokalize edebilmek.",
    "Glikoliz, Krebs döngüsü ve elektron taşıma zincirini klinik karşılıklarıyla (laktat yüksekliği, tiamin eksikliği, CO zehirlenmesi, metformin, statin) ilişkilendirebilmek.",
    "B12, demir, magnezyum, CoQ10, karnitin ve alfa-lipoik asit için test eşiklerini, çalışılan doz aralıklarını, etkileşimleri ve gerçek kanıt düzeyini ayırt edebilmek.",
    "Antioksidan takviyelerinin hormesisi köreltebileceğini ve onkoloji hastasında neden ayrı değerlendirme gerektirdiğini açıklayabilmek.",
    "Statinle ilişkili kas yakınmalarını, rabdomiyolizi ve anti-HMGCR miyopatisini sınıflandırıp yönetim sırasını kurabilmek.",
    "Kronik yorgunlukta kırmızı bayrak → ilaç gözden geçirme → temel laboratuvar → uyku/duygudurum taraması → PEM taraması → egzersiz reçetesi sırasını uygulayabilmek.",
    "ME/KYS'de kademeli egzersiz yerine tempo ayarlamanın, diğer hastalarda ise FITT temelli egzersiz reçetesinin gerekçesini savunabilmek."
  ],
  lessons: [
    {
      id: "m05-l1",
      title: "Hücrenin Enerji Ekonomisi: ATP ve Mitokondri",
      minutes: 20,
      scene: "cell",
      sceneState: "mitochondria",
      sceneCaption: "Mitokondrinin iç zarındaki kıvrımlara (kristalar) bakın: ATP'nin çoğu bu yüzeyde üretilir. Kalp, beyin, böbrek ve kasın neden ilk etkilenen dokular olduğunu bu yüzey ihtiyacı açıklar.",
      blocks: [
        {
          type: "p",
          text: "Yorgunluk birinci basamakta en sık başvuru nedenlerinden biridir ve “mitokondri” bu alanda en çok kötüye kullanılan kelimedir. Bu modülün amacı, enerji yakınmasını biyokimyasal olarak lokalize etmek ve gerçekten mitokondriyal olanı, oksijen sunumu, kofaktör eksikliği, ilaç etkisi veya düşük talepten ayırmaktır. Matristeki karşılığı **Enerji** düğümüdür."
        },
        {
          type: "h",
          text: "Enerji para birimi: ATP"
        },
        {
          type: "p",
          text: "Hücre besin enerjisini doğrudan kullanamaz; önce **ATP (adenozin trifosfat)** biçimine çevirir. Terminal fosfat bağının hidrolizi (ATP → ADP + Pi) enerji verir; ADP besin oksidasyonundan gelen enerjiyle sürekli yeniden fosforile edilir. ATP'nin biyolojik olarak aktif formu **Mg-ATP**'dir; magnezyum eksikliğinin yaygın ve özgül olmayan yorgunluk yapmasının bir nedeni budur (Ders 4)."
        },
        {
          type: "callout",
          tone: "info",
          title: "Şaşırtıcı bir gerçek",
          text: "Vücudumuzda herhangi bir anda depolanmış ATP miktarı çok azdır; yalnızca birkaç saniyelik yoğun kas çalışmasına yetecek kadardır. Buna karşın gün boyunca yeniden üretilip harcanan toplam ATP miktarının, kabaca kişinin kendi vücut ağırlığı mertebesinde olduğu tahmin edilmektedir. Bu, enerji üretiminin bir “depo” değil, kesintisiz çalışan bir “fabrika” olduğunu gösterir. Fabrikada küçük bir aksama bile kendini hızla yorgunluk olarak hissettirebilir."
        },
        {
          type: "h",
          text: "Mitokondri: hücrenin santrali"
        },
        {
          type: "p",
          text: "ATP'nin büyük bölümü **mitokondri** adı verilen küçük organellerde üretilir. Bir hücrede, türüne göre, birkaç adetten birkaç bine kadar mitokondri bulunabilir. Kalp kası, beyin, böbrek ve iskelet kası gibi enerjiye en çok ihtiyaç duyan dokular mitokondri bakımından en zengin dokulardır. Bu yüzden mitokondri sorunları çoğu zaman önce bu dokularda belirti verir: yorgunluk, egzersiz intoleransı, kas ağrısı, konsantrasyon güçlüğü."
        },
        {
          type: "p",
          text: "Mitokondrinin iki zarı vardır. Dış zar düzdür; iç zar ise **krista (cristae)** denen çok sayıda kıvrım yapar. Bu kıvrımlar, enerji üretim makinelerinin yerleşeceği yüzey alanını büyük ölçüde artırır. İç zarın çevrelediği sıvı alana **matriks** denir; Krebs döngüsü burada döner. İç zardaki makineler ise elektron taşıma zincirini ve ATP sentazı oluşturur."
        },
        {
          type: "table",
          head: ["Bölüm", "Ne olur?", "Neden önemli?"],
          rows: [
            [
              "Sitoplazma (hücre sıvısı)",
              "Glikoliz: glukoz ikiye bölünür",
              "Oksijensiz, hızlı ama az ATP"
            ],
            [
              "Mitokondri matriksi",
              "Krebs döngüsü, yağ asidi yıkımı (beta-oksidasyon)",
              "Elektron taşıyıcıları (NADH, FADH2) doldurulur"
            ],
            [
              "İç zar (kristalar)",
              "Elektron taşıma zinciri ve ATP sentaz",
              "ATP'nin büyük kısmı burada üretilir"
            ],
            ["Mitokondriyal DNA", "Zincirin bazı parçalarını kodlar", "Anneden geçer; hasara açıktır"]
          ]
        },
        {
          type: "h",
          text: "Mitokondrinin kendine ait DNA'sı"
        },
        {
          type: "p",
          text: "Mitokondrilerin ilginç bir özelliği, hücre çekirdeğindeki DNA'dan ayrı, kendilerine ait küçük, halka biçimli bir DNA taşımalarıdır (**mtDNA**). Bilim insanları bunun, çok eski zamanlarda serbest yaşayan bir bakterinin başka bir hücrenin içine yerleşip ortaklık kurmasının izi olduğunu düşünmektedir (endosimbiyoz kuramı). Mitokondriyal DNA neredeyse tamamen anneden çocuğa geçer. Çekirdek DNA'sına göre koruyucu proteinlerden yoksundur ve enerji üretimi sırasında oluşan reaktif moleküllere çok yakındır; bu nedenle hasara daha açıktır. Yaşlanmayla mitokondriyal işlevin azalmasında bu durumun payı olduğu düşünülmektedir."
        },
        {
          type: "callout",
          tone: "info",
          title: "Klinik ipucu: birincil mitokondriyal hastalığı ne zaman düşünmeli?",
          text: "Tek organ değil, **birbiriyle ilgisiz görünen çok sayıda yüksek enerjili dokunun** birlikte tutulması: miyopati veya egzersiz intoleransı + ptozis/oftalmopleji, sensörinöral işitme kaybı, diyabet, kardiyomiyopati, 40 yaş altı inme benzeri ataklar, anne tarafında benzer tablo, istirahatte yüksek laktat. Bu hastalar fonksiyonel takviye protokolüyle değil, nörometabolik bir merkezde genetik tanıyla izlenir. İki ilaç uyarısı: **valproat** POLG mutasyonlu hastalarda karaciğer yetmezliği yapabilir; **aminoglikozitler** m.1555A>G taşıyıcılarında tek dozda kalıcı sağırlık yapabilir."
        },
        {
          type: "h",
          text: "Mitokondri sadece enerji üretmez"
        },
        {
          type: "p",
          text: "Mitokondriyi yalnızca bir pil olarak düşünmek eksik kalır. Mitokondriler aynı zamanda:"
        },
        {
          type: "list",
          items: [
            "**Hücre ölümünü (apoptoz)** yönetir: hasarlı bir hücrenin kontrollü biçimde kendini yok etmesi kararında rol oynarlar.",
            "**Kalsiyum dengesini** düzenler; bu da kas kasılması ve sinir iletimi için önemlidir.",
            "**Sinyal molekülü** üretir: az miktarda oluşan reaktif oksijen türleri, hücreye “daha çok mitokondri yap” ya da “savunmayı güçlendir” mesajı verebilir.",
            "**Isı üretir**: özellikle kahverengi yağ dokusunda enerji ATP yerine ısı olarak açığa çıkar.",
            "**Hormon yapımına katılır**: steroid hormonlarının (kortizol, östrojen, testosteron gibi) yapımının ilk adımı mitokondride gerçekleşir.",
            "**Bağışıklık sinyallerinde** rol alır: hasar gören mitokondrilerden sızan parçalar iltihabı tetikleyebilir. Bu, enerji ve savunma düğümlerinin nasıl birbirine bağlı olduğunun güzel bir örneğidir."
          ]
        },
        {
          type: "h",
          text: "Üç yakıt, tek para birimi"
        },
        {
          type: "p",
          text: "Vücut üç ana besin grubundan enerji elde edebilir: **karbonhidratlar** (glukoza dönüşür), **yağlar** (yağ asitlerine ayrılır) ve gerektiğinde **proteinler** (amino asitlere ayrılır). Bu yakıtların hepsi farklı kapılardan girer ama sonunda aynı ortak yola, yani Krebs döngüsü ve elektron taşıma zincirine bağlanır. Sağlıklı bir metabolizmanın önemli özelliklerinden biri **metabolik esnekliktir**: duruma göre yağ yakmaktan şeker yakmaya ve tersine rahatça geçebilmek. İnsülin direnci gibi durumlarda bu esneklik azalır; bu konuyu Modül 8'de ayrıntılı işleyeceğiz."
        },
        {
          type: "priority",
          title: "Enerji yakınmasını lokalize ederken düşünme sırası",
          items: [
            {
              title: "Oksijen sunumu",
              why: "Anemi, kalp ve akciğer hastalığı, CO maruziyeti en sık ve en tehlikeli nedenlerdir; mitokondri sağlam olsa da ATP üretilemez."
            },
            {
              title: "Hormonal ve sistemik düzenleyiciler",
              why: "Hipotiroidi, diyabet, böbrek/karaciğer yetmezliği, depresyon ve uyku bozukluğu talebi ve verimi bütünüyle değiştirir."
            },
            {
              title: "İlaçlar ve toksinler",
              why: "Beta bloker, sedatif, antihistaminik, statin, metformin, alkol; zamanlama ilişkisi çoğu zaman tek başına tanı koydurur."
            },
            {
              title: "Substrat ve kofaktörler",
              why: "Demir, B12, tiamin, magnezyum eksikliği ölçülebilir ve düzeltilebilir; tahmin yerine ölçülür."
            },
            {
              title: "Mitokondriyal kapasite",
              why: "Hareketsizlik en sık nedendir ve egzersizle geri döner; birincil mitokondriyal hastalık nadirdir ve çok sistemli ipucu verir."
            }
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: mitokondri ve hastalık",
          text: "Güçlü kanıt: Mitokondrinin ATP üretimindeki merkezî rolü ve kalıtsal mitokondriyal hastalıkların (örneğin MELAS gibi nadir genetik sendromlar) varlığı tartışmasızdır. Orta düzey kanıt: Yaşlanma, tip 2 diyabet, kalp yetmezliği ve bazı nörodejeneratif hastalıklarda mitokondriyal işlevin bozulduğu pek çok çalışmada gösterilmiştir; ancak bunun neden mi sonuç mu olduğu her zaman net değildir. Zayıf veya tartışmalı: “Mitokondriyal işlev bozukluğu” etiketinin, standart testlerle ölçülmeden her türlü yorgunluğa yapıştırılması. Bu terimi kullanırken ölçülebilir bulgulara dayanmak gerekir."
        }
      ],
      pearls: [
        "Vücutta depolanan ATP birkaç saniyelik maksimal kasılmaya yeter; günlük döngü vücut ağırlığı kadardır. Yorgunluk depo değil üretim sorunudur.",
        "Mitokondriyal DNA anneden geçer: çok sistemli tablo + anne tarafında benzer öykü = birincil mitokondriyal hastalık şüphesi.",
        "POLG mutasyonunda valproat karaciğer yetmezliği; m.1555A>G taşıyıcısında aminoglikozit kalıcı sağırlık yapar.",
        "Mitokondriyal hastalıkta tipik üçlü: miyopati + işitme kaybı + diyabet. Tek başına yorgunluk mitokondriyal hastalık değildir.",
        "“Mitokondriyal disfonksiyon” ölçülmeden konulan bir etiket değildir; önce oksijen sunumu, hormonlar ve ilaçlar sorgulanır."
      ],
      quiz: [
        {
          q: "Vücuttaki ATP ile ilgili hangisi doğrudur?",
          options: [
            "Büyük miktarlarda depolanır ve günlerce yeter",
            "Çok az depolanır, sürekli yeniden üretilir",
            "Yalnızca karaciğerde üretilir",
            "Sadece egzersiz sırasında üretilir"
          ],
          answer: 1,
          explain: "ATP deposu yalnızca birkaç saniyelik yoğun çalışmaya yeter. Bu yüzden hücreler ATP'yi ADP'den sürekli yeniden üretir; enerji üretimi bir depo değil, kesintisiz çalışan bir fabrikadır."
        },
        {
          q: "34 yaşında kadın; ilerleyici egzersiz intoleransı, iki taraflı ptozis, işitme kaybı ve yeni tanı diyabet. Annesinde de işitme kaybı ve diyabet var. İstirahat laktatı yüksek. En uygun yaklaşım hangisidir?",
          options: [
            "CoQ10, karnitin ve B kompleks içeren mitokondri protokolü başlamak",
            "Birincil mitokondriyal hastalık şüphesiyle nörometabolik/genetik değerlendirmeye yönlendirmek",
            "Tükürük kortizol paneli istemek",
            "Kademeli egzersiz programıyla izlemek"
          ],
          answer: 1,
          explain: "Çok sistemli tutulum (kas, göz kapağı, işitme, pankreas) + anne yoluyla aktarım + laktat yüksekliği birincil mitokondriyal hastalığı (örneğin m.3243A>G ilişkili tablolar) düşündürür. Tanı genetik testle konur; kardiyak ve endokrin izlem, ilaç kaçınma listesi (valproat, aminoglikozit) gerekir. Takviye ancak uzman merkez planının parçası olabilir."
        },
        {
          q: "Mitokondriyal hastalık şüphesi olan bir hastada epilepsi için hangi ilaç özellikle sorunludur?",
          options: ["Levetirasetam", "Valproik asit", "Lamotrijin", "Klobazam"],
          answer: 1,
          explain: "Valproat hem karnitin tüketir hem de POLG mutasyonlu hastalarda ölümcül karaciğer yetmezliği yapabilir. Mitokondriyal hastalık düşünülen her hastada antiepileptik seçimi bu açıdan gözden geçirilir."
        },
        {
          q: "Steroid hormon sentezi ile mitokondri arasındaki bağlantı hangisidir?",
          options: [
            "Steroidler yalnızca ribozomda sentezlenir",
            "Kolesterolün pregnenolona dönüşümü (ilk ve hız kısıtlayıcı basamak) mitokondri iç zarında gerçekleşir",
            "Mitokondri steroidleri yıkar ama üretmez",
            "Bağlantı yoktur"
          ],
          answer: 1,
          explain: "StAR proteini kolesterolü iç zara taşır; CYP11A1 pregnenolonu üretir. Bu, enerji düğümü ile iletişim (hormon) düğümünün mekanistik bağlantılarından biridir."
        },
        {
          type: "order",
          q: "Yeni başlayan yorgunlukta olası nedenleri düşünme sırasına koyun (ilk düşünülecek en üstte).",
          items: [
            "Oksijen sunumu (anemi, kalp-akciğer, CO)",
            "Hormonal ve sistemik nedenler (tiroid, glukoz, böbrek, duygudurum, uyku)",
            "İlaç ve toksinler",
            "Ölçülebilir kofaktör eksiklikleri",
            "Mitokondriyal kapasite (hareketsizlik, nadiren birincil hastalık)"
          ],
          explain: "Sıra hem sıklığı hem tehlikeyi yansıtır: oksijen sunumundaki bir sorun hayatı tehdit edebilir ve mitokondri ne kadar sağlıklı olursa olsun ATP üretimini sınırlar. Mitokondriyal kapasite en sona kalır; çünkü en sık nedeni (hareketsizlik) ancak diğerleri dışlandıktan sonra güvenle hedeflenir."
        }
      ]
    },
    {
      id: "m05-l2",
      title: "Glikoliz ve Krebs Döngüsü: Yakıtın Parçalanması",
      minutes: 25,
      scene: "mito",
      sceneState: "healthy",
      sceneCaption: "Ne görüyorsunuz: Sağlıklı bir mitokondri. İç bölgedeki matrikse odaklanın; Krebs döngüsü burada döner ve elektron taşıyıcılarını (NADH, FADH2) doldurarak iç zardaki zincire gönderir.",
      blocks: [
        {
          type: "p",
          text: "Bu ders glukozun yolculuğunu klinik açıdan önemli üç noktada durdurur: laktat (glikolizin çıkışı), pirüvat dehidrogenaz (tiamine en bağımlı kavşak) ve Krebs döngüsü (demir-kükürt enzimleri ve B vitaminleri). Her biri günlük pratikte karşınıza çıkan bir tabloya karşılık gelir."
        },
        {
          type: "h",
          text: "Önce iki önemli yardımcı: NAD+ ve FAD"
        },
        {
          type: "p",
          text: "Elektron taşıyıcıları **NAD+** (niasinden, B3) ve **FAD** (riboflavinden, B2) yüklenince **NADH** ve **FADH2** olur ve elektronları zincire taşır. NAD+/NADH oranı yalnızca enerjiyi değil, laktat/pirüvat dengesini, alkol metabolizmasını ve sirtuin sinyalini de belirler; alkolün karaciğerde NADH'yi artırması, alkoliklerde laktik asidoz, hipoglisemi ve yağlanma eğiliminin ortak biyokimyasal zeminidir."
        },
        {
          type: "h",
          text: "Birinci aşama: Glikoliz (hücre sıvısında)"
        },
        {
          type: "p",
          text: "**Glikoliz**, “şekerin parçalanması” anlamına gelir. Mitokondrinin dışında, sitoplazmada gerçekleşir ve oksijen gerektirmez. Altı karbonlu bir glukoz molekülü, on basamaklık bir dizi enzim tepkimesiyle iki adet üç karbonlu **pirüvat** molekülüne ayrılır."
        },
        {
          type: "steps",
          items: [
            {
              title: "Yatırım evresi",
              text: "Hücre önce 2 ATP harcar. Bu, glukozu “aktive etmek” ve hücrenin içinde tutmak içindir; tıpkı bir işe başlamadan önce sermaye koymak gibi. Bu basamaklardaki enzimlerin bazıları magnezyuma ihtiyaç duyar."
            },
            {
              title: "Bölünme",
              text: "Aktive edilmiş altı karbonlu şeker, iki adet üç karbonlu parçaya bölünür."
            },
            {
              title: "Kazanç evresi",
              text: "Her üç karbonlu parça işlenirken ATP ve NADH üretilir. Toplamda 4 ATP ve 2 NADH elde edilir."
            },
            {
              title: "Net sonuç",
              text: "Harcanan 2 ATP düşüldüğünde, bir glukozdan glikolizle net 2 ATP, 2 NADH ve 2 pirüvat kalır. Bu, glukozun içindeki enerjinin yalnızca küçük bir kısmıdır."
            }
          ]
        },
        {
          type: "p",
          text: "Oksijen veya mitokondriyal kapasite yetersizse pirüvat **laktata** çevrilir; bu NAD+ geri kazandırır ve glikolizi sürdürür. Laktat bir atık değil, kalp ve kas için yakıttır; egzersiz yorgunluğunun asıl nedeni de değildir. Klinikte önemli olan, **istirahatteki** laktat yüksekliğinin ayırıcı tanısıdır."
        },
        {
          type: "priority",
          title: "İstirahatte laktat yüksekliği: değerlendirme sırası",
          items: [
            {
              title: "Hipoperfüzyon ve hipoksi (tip A)",
              why: "Sepsis, şok, kalp yetmezliği, ağır anemi, CO zehirlenmesi; dakikalar içinde ölüm riski taşır."
            },
            {
              title: "İlaçlar ve toksinler (tip B2)",
              why: "Metformin (özellikle eGFR düşükken), linezolid, propofol, NRTI'ler, alkol, siyanür; ilacı kesmek tedavinin parçasıdır."
            },
            {
              title: "Tiamin eksikliği",
              why: "Alkol, bariatrik cerrahi, malnütrisyon öyküsünde; tedavisi ucuz, gecikmesi kalıcı hasar bırakır."
            },
            {
              title: "Sistemik hastalık (tip B1)",
              why: "Karaciğer yetmezliği laktat temizlenmesini azaltır; hematolojik maligniteler laktat üretebilir."
            },
            {
              title: "Birincil mitokondriyal hastalık",
              why: "Diğerleri dışlandıktan sonra, çok sistemli ipuçlarıyla birlikte düşünülür."
            }
          ]
        },
        {
          type: "h",
          text: "Köprü basamak: Pirüvattan asetil-KoA'ya"
        },
        {
          type: "p",
          text: "Oksijen yeterliyse pirüvat mitokondrinin içine taşınır ve **pirüvat dehidrogenaz (PDH)** adlı büyük bir enzim kompleksi tarafından **asetil-KoA**'ya dönüştürülür. Bu basamak, besin kofaktörlerinin önemini anlatmak için mükemmel bir örnektir; çünkü PDH kompleksi çalışmak için birçok yardımcıya ihtiyaç duyar:"
        },
        {
          type: "list",
          items: [
            "**Tiamin (B1)** — tiamin pirofosfat formunda; ağır B1 eksikliğinde (örneğin uzun süreli alkol kullanımında) bu basamak tıkanır ve laktat birikebilir.",
            "**Riboflavin (B2)** — FAD olarak.",
            "**Niasin (B3)** — NAD+ olarak.",
            "**Pantotenik asit (B5)** — koenzim A'nın (KoA) yapı taşı.",
            "**Alfa-lipoik asit** — enzim kompleksine bağlı bir kofaktör olarak; vücut bunu kendisi de üretebilir."
          ]
        },
        {
          type: "callout",
          tone: "warn",
          title: "Klinik güvenlik: glukozdan önce tiamin",
          text: "Kronik alkol kullanımı, bariatrik cerrahi sonrası, hiperemezis gravidarum, uzun süreli kusma, ağır malnütrisyon ve yeniden beslenme ([[refeeding]]) durumlarında, tiamin depoları boşken verilen glukoz PDH basamağını tıkar ve **Wernicke ensefalopatisini** (konfüzyon, ataksi, oftalmopleji; üçlünün tamamı hastaların azınlığında görülür) tetikleyebilir. Bu hastalarda glukozlu sıvıdan önce parenteral tiamin verilir. Yeniden beslenmede hipofosfatemi, hipokalemi ve hipomagnezemi de aynı dönemde izlenir."
        },
        {
          type: "h",
          text: "İkinci aşama: Krebs döngüsü (sitrik asit döngüsü)"
        },
        {
          type: "p",
          text: "Asetil-KoA, mitokondri matriksinde **Krebs döngüsüne** (sitrik asit döngüsü veya TCA döngüsü de denir) girer. Bu bir “döngü”dür çünkü başlangıçtaki molekül (oksaloasetat) her turun sonunda yeniden oluşur ve yeni bir asetil-KoA'yı kabul etmeye hazır hâle gelir. Bir dönme dolap düşünün: her turda yeni bir yolcu (asetil grubu) biner, çeşitli duraklarda enerjisi alınır ve karbon atomları karbondioksit olarak dışarı çıkar."
        },
        {
          type: "steps",
          items: [
            {
              title: "Giriş",
              text: "Asetil-KoA (2 karbon), oksaloasetat (4 karbon) ile birleşerek sitratı (6 karbon) oluşturur. Döngü adını bu sitrattan alır."
            },
            {
              title: "Yeniden düzenleme",
              text: "Sitrat, akonitaz enzimiyle izositrata dönüştürülür. Akonitaz demir-kükürt kümesi içerir; demir eksikliğinin enerji üretimini etkilemesinin yollarından biri budur."
            },
            {
              title: "İlk karbon kaybı",
              text: "İzositrat bir karbonunu CO2 olarak kaybeder ve NADH üretilir."
            },
            {
              title: "İkinci karbon kaybı",
              text: "Alfa-ketoglutarat dehidrogenaz kompleksi bir CO2 daha uzaklaştırır, bir NADH daha üretir. Bu kompleks de PDH gibi B1, B2, B3, B5 ve lipoik asit gerektirir."
            },
            {
              title: "Doğrudan enerji",
              text: "Bir basamakta doğrudan bir GTP (ATP'ye eşdeğer bir molekül) üretilir."
            },
            {
              title: "FADH2 üretimi",
              text: "Süksinat dehidrogenaz, süksinatı fumarata çevirirken FADH2 üretir. Bu enzim aynı zamanda elektron taşıma zincirinin Kompleks II'sidir; döngü ile zincir arasında doğrudan bir köprüdür."
            },
            {
              title: "Döngünün kapanması",
              text: "Son basamaklarda bir NADH daha üretilir ve oksaloasetat yeniden oluşur. Döngü yeni bir tura hazırdır."
            }
          ]
        },
        {
          type: "table",
          head: ["Aşama (bir glukoz için)", "Doğrudan ATP/GTP", "Yüklenen taşıyıcılar"],
          rows: [
            ["Glikoliz", "Net 2", "2 NADH"],
            ["Pirüvat → Asetil-KoA (x2)", "0", "2 NADH"],
            ["Krebs döngüsü (x2 tur)", "2", "6 NADH + 2 FADH2"],
            ["Toplam", "Yaklaşık 4", "10 NADH + 2 FADH2"]
          ]
        },
        {
          type: "p",
          text: "Tabloya dikkat edin: Bu ilk iki aşama doğrudan çok az ATP üretir. Asıl kazanç, doldurulan NADH ve FADH2 “kamyonlarında” saklıdır. Bu kamyonların yükünü ATP'ye çevirmek, bir sonraki dersin konusu olan elektron taşıma zincirinin işidir."
        },
        {
          type: "h",
          text: "Yağlar ve proteinler bu yola nereden girer?"
        },
        {
          type: "p",
          text: "Yağ asitleri **beta-oksidasyon** denen bir süreçle iki karbonluk parçalara (asetil-KoA) bölünür ve doğrudan Krebs döngüsüne girer. Uzun zincirli yağ asitlerinin mitokondri içine girebilmesi için **karnitin** adlı bir taşıyıcıya ihtiyaç vardır; buna karnitin mekiği denir. Yağlar, gram başına karbonhidratların iki katından fazla enerji içerir. Amino asitler ise farklı noktalarda döngüye katılabilir. Böylece Krebs döngüsü, metabolizmanın gerçek anlamda “kavşak noktası” olur."
        },
        {
          type: "callout",
          tone: "info",
          title: "Klinik bağlantı: karnitin mekiği ve açlık",
          text: "Uzun zincirli yağ asidi oksidasyon bozuklukları ve karnitin eksikliği, açlık veya enfeksiyonla tetiklenen **hipoketotik hipoglisemi** ve rabdomiyoliz ile ortaya çıkar. Yetişkinde tekrarlayan efor sonrası koyu idrar ve kas ağrısında (özellikle uzun egzersiz veya oruçla) CPT2 eksikliği akla gelmelidir; bu hastalarda uzun açlık ve oruç protokolleri tehlikelidir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi",
          text: "Güçlü kanıt: Bu dersteki biyokimyasal yollar ve B vitaminlerinin kofaktör rolleri temel biyokimyadır, tartışmasızdır. Güçlü kanıt: Ağır tiamin eksikliğinin (beriberi, Wernicke ensefalopatisi) ciddi enerji metabolizması bozukluklarına yol açtığı iyi bilinir. Zayıf veya tartışmalı: Eksikliği olmayan sağlıklı kişilerde yüksek doz B vitamini takviyesinin enerjiyi artırdığı iddiası; kontrollü çalışmalarda tutarlı biçimde gösterilmemiştir."
        }
      ],
      pearls: [
        "Alkol, bariatrik cerrahi, hiperemezis veya yeniden beslenme: glukozlu sıvıdan önce tiamin. Wernicke üçlüsü vakaların azınlığında tamdır.",
        "İstirahat laktatı yüksekse önce perfüzyon ve oksijen, sonra ilaçlar (metformin, linezolid), sonra tiamin düşünülür.",
        "Laktat yakıttır, atık değil; egzersiz yorgunluğunun ve ertesi gün kas ağrısının nedeni laktat değildir.",
        "Uzun egzersiz veya oruçla tekrarlayan koyu idrar ve kas ağrısı: CPT2 eksikliğini düşünün; oruç protokolü kontrendikedir.",
        "PDH ve alfa-ketoglutarat dehidrogenaz aynı beşliyi ister: B1, B2, B3, B5, lipoik asit. En kırılgan halka B1'dir."
      ],
      quiz: [
        {
          q: "Uzun süreli yoğun alkol kullanan birinde pirüvat dehidrogenaz basamağının aksamasında öne çıkan eksiklik hangisidir?",
          options: ["C vitamini", "Tiamin (B1)", "D vitamini", "Çinko"],
          answer: 1,
          explain: "Alkol, tiamin emilimini ve depolanmasını bozar. Tiamin, pirüvat dehidrogenaz ve alfa-ketoglutarat dehidrogenaz için zorunlu bir kofaktördür; ağır eksiklik Wernicke ensefalopatisi gibi ciddi tablolara yol açabilir ve acil tıbbi tedavi gerektirir."
        },
        {
          q: "Kronik alkol kullanan, konfüze ve hipoglisemik bir hasta acile getiriliyor. İlk tedavi sırasında en doğru yaklaşım hangisidir?",
          options: [
            "Önce yüksek konsantrasyonlu glukoz, tiamin gerekirse ertesi gün",
            "Glukozdan önce (veya eş zamanlı) parenteral tiamin, ardından glukoz",
            "Yalnızca oral B kompleks",
            "Glukoz kontrendikedir, verilmez"
          ],
          answer: 1,
          explain: "Tiamin deposu boşken verilen glukoz, tiamine bağımlı PDH ve alfa-KGDH basamaklarını zorlar ve Wernicke ensefalopatisini başlatabilir veya kötüleştirebilir. Hipoglisemi de tedavi edilmelidir; bu yüzden tiamin önce veya eş zamanlı verilir, glukoz geciktirilmez."
        },
        {
          q: "eGFR'si 24 mL/dk/1,73 m² olan, metformin kullanan bir hastada istirahatte laktat 5,8 mmol/L bulunuyor. Perfüzyonu ve oksijenlenmesi normal. Laktat yüksekliğinin en olası mekanizması nedir?",
          options: [
            "Glikolizin aşırı hızlanması nedeniyle yağ yakımı",
            "Metformin birikimi; Kompleks I ve mitokondriyal gliserofosfat dehidrogenaz baskılanmasıyla laktat temizlenmesinin azalması",
            "Tiamin fazlalığı",
            "Laktatın böbrekten aşırı atılması"
          ],
          answer: 1,
          explain: "Metformin böbrekle atılır; eGFR < 30'da kontrendikedir. Biriktiğinde hepatik glukoneogenezi ve laktatın glukoza geri dönüşümünü baskılar. Bu, tip B (ilaca bağlı) laktik asidozun tipik örneğidir."
        },
        {
          q: "Uzun bir dağ yürüyüşü ve 18 saatlik açlıktan sonra koyu idrar ve şiddetli kas ağrısı yaşayan 24 yaşında erkek, aynı tabloyu iki yıl önce de geçirmiş. En olası altta yatan tanı hangisidir?",
          options: [
            "McArdle hastalığı (glikojen depo)",
            "CPT2 eksikliği (yağ asidi oksidasyon bozukluğu)",
            "Laktat birikimine bağlı normal kas ağrısı",
            "Fibromiyalji"
          ],
          answer: 1,
          explain: "CPT2 eksikliğinde uzun süreli, orta yoğunlukta egzersiz veya açlık (yağ asidi oksidasyonuna en çok dayanılan durumlar) rabdomiyolizi tetikler. McArdle'da ise yakınma egzersizin ilk dakikalarında başlar ve “ikinci rüzgâr” fenomeni görülür."
        },
        {
          type: "order",
          q: "İstirahatte laktatı yüksek bulunan bir hastada nedenleri araştırma sırasına koyun.",
          items: [
            "Perfüzyon ve oksijenlenme (şok, sepsis, hipoksi, CO)",
            "İlaç ve toksinler (metformin, linezolid, alkol)",
            "Tiamin eksikliği riski",
            "Karaciğer yetmezliği ve malignite",
            "Birincil mitokondriyal hastalık"
          ],
          explain: "Önce dakikalar içinde öldürebilecek tip A nedenler, sonra kesilmesi tedavi olan ilaçlar, sonra ucuz ve hızlı düzeltilebilen tiamin eksikliği, sonra sistemik hastalıklar ve en son nadir genetik nedenler."
        }
      ]
    },
    {
      id: "m05-l3",
      title: "Elektron Taşıma Zinciri ve Oksidatif Fosforilasyon",
      minutes: 25,
      scene: "mito",
      sceneState: "healthy",
      sceneCaption: "Ne görüyorsunuz: İç zara yerleşmiş protein kompleksleri ve zarın bir tarafında biriken protonlar. ATP sentazın bir türbin gibi dönerek ATP ürettiğine dikkat edin.",
      blocks: [
        {
          type: "p",
          text: "Glukozun enerjisinin yaklaşık yüzde 90'ı, NADH ve FADH2'nin elektronlarını oksijene aktaran **elektron taşıma zincirinde (ETZ)** ATP'ye çevrilir. Zincirin her kompleksi ayrı bir kofaktöre, ilaca veya toksine karşı hassastır; klinik açıdan bu ders “hangi ilaç ve hangi zehir hangi halkayı vurur” dersidir."
        },
        {
          type: "h",
          text: "Bir baraj benzetmesi"
        },
        {
          type: "p",
          text: "Zincir, elektron enerjisiyle protonları iç zarlar arası boşluğa pompalar ve bir elektrokimyasal gradiyent kurar. Protonlar **ATP sentazdan** (Kompleks V) geri akarken ADP fosforile edilir ([[Mitchell]]'in **kemiozmotik kuramı**). Gradiyent ATP sentazı atlayarak boşalırsa (ayrıştırma, [[uncoupling]]) enerji ısı olarak kaybolur; 2,4-dinitrofenolün “zayıflama ilacı” olarak ölümcül hipertermi yapmasının mekanizması budur."
        },
        {
          type: "h",
          text: "Zincirin halkaları adım adım"
        },
        {
          type: "steps",
          items: [
            {
              title: "Kompleks I (NADH dehidrogenaz)",
              text: "NADH elektronlarını buraya bırakır ve tekrar NAD+ olur. Elektronların enerjisiyle protonlar zarın dışına pompalanır. Bu kompleks demir-kükürt kümeleri ve FMN (B2 türevi) içerir. Bazı toksinler ve ilaçlar bu kompleksi baskılayabilir; örneğin metforminin etki mekanizmasında Kompleks I üzerinde hafif bir baskılayıcı etkinin rolü olduğu düşünülmektedir."
            },
            {
              title: "Kompleks II (süksinat dehidrogenaz)",
              text: "Krebs döngüsünden gelen FADH2'nin elektronları buradan zincire girer. Kompleks II proton pompalamaz; bu yüzden FADH2, NADH'ye göre biraz daha az ATP sağlar."
            },
            {
              title: "Koenzim Q10 (ubikinon)",
              text: "Kompleks I ve II'den gelen elektronları toplayıp Kompleks III'e taşıyan, yağda çözünen küçük, hareketli bir taşıyıcıdır. CoQ10'u, iki istasyon arasında yolcu taşıyan bir servis aracı gibi düşünebilirsiniz. Vücut CoQ10'u kendisi üretir; bu üretim kolesterolle aynı yolu (mevalonat yolu) paylaşır. Bu ayrıntı, statin–CoQ10 tartışmasını anlamak için önemlidir."
            },
            {
              title: "Kompleks III (sitokrom bc1)",
              text: "Elektronları CoQ10'dan alır, sitokrom c'ye aktarır ve bu sırada protonları pompalar. Hem (demir içeren yapı) grupları içerir."
            },
            {
              title: "Sitokrom c",
              text: "Zarın dış yüzeyinde hareket eden, demir içeren küçük bir protein. Elektronları Kompleks IV'e taşır. İlginç bir şekilde sitokrom c, mitokondriden sızdığında hücre ölümünü (apoptoz) başlatan sinyallerden biridir."
            },
            {
              title: "Kompleks IV (sitokrom c oksidaz)",
              text: "Zincirin son durağıdır. Elektronları solunumla aldığımız **oksijene** verir; oksijen protonlarla birleşerek suya dönüşür. Nefes almamızın en temel nedeni budur: oksijen, zincirin sonundaki elektron alıcısıdır. Bu kompleks demir ve bakır içerir. Siyanür ve karbonmonoksit bu kompleksi bloke ederek ölümcül olabilir."
            },
            {
              title: "Kompleks V (ATP sentaz)",
              text: "Pompalanan protonlar bu döner türbinin içinden geri akar. Türbinin dönüşü ADP ile fosfatı birleştirerek ATP yapar. Oluşan ATP, magnezyumla bağlanarak biyolojik olarak aktif Mg-ATP formunda kullanılır."
            }
          ]
        },
        {
          type: "table",
          head: ["Hedef", "Etken", "Klinik sonuç"],
          rows: [
            [
              "Kompleks I",
              "Metformin (hafif), rotenon (pestisit), MPP+",
              "Glukoneogenez baskılanması; toksik dozda laktik asidoz; parkinsonizm modelleri"
            ],
            [
              "CoQ10 havuzu",
              "Statinler (mevalonat yolu)",
              "Plazma CoQ10 düşer; kas yakınmalarıyla nedensel ilişki tartışmalı"
            ],
            [
              "Kompleks IV",
              "Siyanür, karbonmonoksit, hidrojen sülfür",
              "Oksijen var ama kullanılamaz; ani ölüm riski"
            ],
            [
              "Mitokondriyal ribozom",
              "Linezolid (> 2–4 hafta), tetrasiklinler, kloramfenikol",
              "Laktik asidoz, optik ve periferik nöropati"
            ],
            [
              "mtDNA polimeraz gama",
              "Eski NRTI'ler (stavudin, didanozin), valproat (POLG'de)",
              "Miyopati, nöropati, karaciğer yağlanması"
            ]
          ]
        },
        {
          type: "scene",
          scene: "mito",
          state: "stressed",
          caption: "Stres altındaki mitokondri: zincirde elektronlar “sızdıkça” reaktif oksijen türleri artar ve ATP üretimi azalır. Sağlıklı durumla karşılaştırmak için iki durum arasında geçiş yapın."
        },
        {
          type: "h",
          text: "Ne kadar ATP kazanıyoruz?"
        },
        {
          type: "p",
          text: "Eski ders kitaplarında bir glukozdan 36–38 ATP elde edildiği yazardı. Daha yeni ölçümler, proton sızıntısı ve taşıma maliyetleri hesaba katıldığında gerçek sayının **yaklaşık 30–32 ATP** olduğunu göstermektedir. Kesin sayı önemli değil; önemli olan oranı görmek: Glikoliz tek başına 2 ATP verirken, oksijenli mitokondriyal yol bunun yaklaşık on beş katını sağlar."
        },
        {
          type: "bars",
          title: "Bir glukozdan elde edilen yaklaşık ATP katkısı",
          items: [
            {
              label: "Glikoliz (doğrudan)",
              value: 7,
              note: "Net 2 ATP"
            },
            {
              label: "Krebs döngüsü (doğrudan)",
              value: 7,
              note: "2 GTP/ATP"
            },
            {
              label: "Oksidatif fosforilasyon",
              value: 86,
              note: "Yaklaşık 26–28 ATP"
            }
          ]
        },
        {
          type: "h",
          text: "Elektron sızıntısı ve reaktif oksijen türleri"
        },
        {
          type: "p",
          text: "Zincir mükemmel değildir. Elektronların küçük bir kısmı, özellikle Kompleks I ve III'te, zincirden “sızar” ve oksijenle erken tepkimeye girerek **süperoksit** gibi **reaktif oksijen türleri (ROS)** oluşturur. ROS miktarı; zincir aşırı yüklendiğinde (örneğin sürekli fazla kalori alımında), kofaktörler eksik olduğunda veya zincirin parçaları hasar gördüğünde artar. Bir sonraki derslerde ROS'un hem zararlı hem de gerekli bir sinyal olduğunu göreceğiz."
        },
        {
          type: "callout",
          tone: "info",
          title: "Bağlantı: Kahverengi yağ ve ayrıştırıcı proteinler",
          text: "Bazı dokularda, özellikle kahverengi yağ dokusunda, ayrıştırıcı proteinler ([[uncoupling proteins]], UCP) protonların ATP sentaza uğramadan geri akmasına izin verir. Böylece enerji ATP yerine ısı olarak açığa çıkar. Bu, soğukta vücut ısısını korumanın bir yoludur. Hafif ayrıştırmanın ROS üretimini azaltabileceği de düşünülmektedir. Soğuğa maruz kalmanın metabolik etkileri araştırılmaktadır ancak insanlarda sağlık sonuçlarına dair kanıt henüz sınırlıdır."
        },
        {
          type: "h",
          text: "Zincirin ihtiyaç listesi"
        },
        {
          type: "table",
          head: ["Bileşen", "Gerekli besin/madde", "Eksiklikte olası sonuç"],
          rows: [
            ["Kompleks I, II", "B2 (FMN, FAD), B3 (NAD), demir-kükürt", "Elektron girişi azalır"],
            ["Koenzim Q10", "Vücut üretir (mevalonat yolu)", "Elektron aktarımı yavaşlar"],
            ["Kompleks III, IV, sitokrom c", "Demir (hem), bakır", "Oksijen kullanımı azalır"],
            ["ATP sentaz ve ATP kullanımı", "Magnezyum", "Mg-ATP oluşumu azalır"],
            [
              "Son elektron alıcısı",
              "Oksijen (akciğer, kan, dolaşım)",
              "Anemi, akciğer ya da kalp hastalığında enerji düşer"
            ]
          ]
        },
        {
          type: "p",
          text: "Son satır özellikle önemlidir: Mitokondri ne kadar sağlıklı olursa olsun, oksijen dokuya ulaşmıyorsa ATP üretemez. Bu yüzden yorgunluk değerlendirmesinde **anemi, kalp ve akciğer hastalıkları** her zaman ilk akla gelmesi gereken nedenlerdir. Fonksiyonel tıp burada geleneksel tıpla aynı noktadan başlar."
        },
        {
          type: "callout",
          tone: "warn",
          title: "Kış yorgunluğunda gözden kaçan tanı: karbonmonoksit",
          text: "Soba, şofben ve kombi kullanılan evlerde aynı hanede birden fazla kişide baş ağrısı, bulantı, halsizlik ve ev dışında düzelme **CO zehirlenmesidir** aksi kanıtlanana dek. Standart nabız oksimetresi karboksihemoglobini oksihemoglobin gibi okur; SpO2 normal görünür. Tanı CO-oksimetri (COHb) ile konur; tedavi %100 oksijen, ağır vakada hiperbarik oksijendir. Gecikmiş nöropsikiyatrik sekel haftalar sonra ortaya çıkabilir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi",
          text: "Güçlü kanıt: Elektron taşıma zincirinin yapısı, kemiozmotik model ve oksijenin son elektron alıcısı olması temel bilimdir. Güçlü kanıt: Demir eksikliği anemisinin yorgunluk ve egzersiz kapasitesinde azalmaya yol açtığı iyi bilinir. Orta düzey kanıt: Belirli hastalıklarda (örneğin kalp yetmezliği, tip 2 diyabet) zincir işlevinin azaldığını gösteren çalışmalar vardır. Zayıf veya tartışmalı: Ticari “mitokondri destek” karışımlarının sağlıklı kişilerde enerjiyi ölçülebilir biçimde artırdığı iddiaları."
        },
        {
          type: "priority",
          title: "Efor intoleransında oksijen zincirini sırayla sorgulayın",
          items: [
            {
              title: "Akut tehlike: göğüs ağrısı, senkop, istirahat dispnesi",
              why: "Koroner sendrom, pulmoner emboli, aort darlığı ve aritmi ilk saatlerde ayırt edilmelidir."
            },
            {
              title: "Taşıma kapasitesi: hemoglobin ve COHb",
              why: "Anemi ve CO zehirlenmesi en hızlı doğrulanan ve düzeltilen nedenlerdir."
            },
            {
              title: "Kardiyak pompa ve ritim",
              why: "NT-proBNP, EKG ve gerekirse ekokardiyografi; kronotropik yetersizliğe (beta bloker) dikkat."
            },
            {
              title: "Pulmoner değişim",
              why: "Spirometri, efor desatürasyonu; KOAH ve interstisyel hastalık sık gözden kaçar."
            },
            {
              title: "Periferik kullanım: kas ve mitokondri",
              why: "Hareketsizlik, sarkopeni, hipotiroidi, ilaç miyopatisi; ancak yukarıdakiler dışlandıktan sonra."
            }
          ]
        },
        {
          type: "reflect",
          text: "Ocak ayında aynı apartman dairesinde yaşayan anne, baba ve 10 yaşındaki çocuk birkaç gündür sabahları baş ağrısı, bulantı ve halsizlikle uyanıyor; gün içinde dışarıda iyileşiyorlar. Parmak ucu SpO2 üçünde de %98. Sizi hangi tanıya götürür, neden SpO2 sizi yanıltabilir ve ilk adımınız ne olur?"
        }
      ],
      pearls: [
        "Aynı evde birden çok kişide kışın baş ağrısı ve halsizlik: CO. Nabız oksimetresi normal gösterir; COHb ölçün.",
        "Linezolid 2–4 haftayı aşarsa laktik asidoz ve optik nöropati: mitokondriyal ribozomlar bakteriyel ribozoma benzer.",
        "Beta bloker kullanan hastada kalp hızı hedefli egzersiz reçetesi yanıltır; Borg algılanan zorluk ölçeği kullanın.",
        "Bir glukozdan yaklaşık 30–32 ATP; glikoliz tek başına 2 verir. Oksijen yoksa enerji yaklaşık 15 kat düşer.",
        "2,4-dinitrofenol bir ayrıştırıcıdır: internetten alınan “yağ yakıcı” ile gelen hipertermi ve taşikardi ölümcül olabilir."
      ],
      quiz: [
        {
          q: "CoQ10 ile ilgili hangisi doğrudur?",
          options: [
            "Sadece besinlerle alınabilir, vücut üretmez",
            "Elektronları Kompleks I/II'den Kompleks III'e taşır ve vücutta mevalonat yolu üzerinden üretilir",
            "Oksijeni hücreye taşır",
            "Kompleks IV'ün içinde sabit durur"
          ],
          answer: 1,
          explain: "CoQ10 vücutta üretilen, yağda çözünen hareketli bir taşıyıcıdır. Kolesterolle aynı üretim yolunu paylaşması, statin ilaçların CoQ10 düzeylerini düşürebilmesini açıklar."
        },
        {
          q: "Kış aylarında aynı evde yaşayan üç kişi sabahları baş ağrısı ve halsizlikle uyanıyor; parmak ucu SpO2 hepsinde %98. En doğru sonraki adım hangisidir?",
          options: [
            "SpO2 normal olduğu için viral enfeksiyon kabul edip semptomatik izlem",
            "Evden uzaklaştırıp CO-oksimetri ile karboksihemoglobin ölçümü ve %100 oksijen",
            "Demir ve B12 düzeyi istemek",
            "Mitokondri destek takviyesi başlamak"
          ],
          answer: 1,
          explain: "Standart oksimetre COHb'yi ayırt edemez ve normal değer verir. Hanede kümelenme ve ev dışında düzelme CO zehirlenmesinin klasik ipucudur. Kaynaktan uzaklaştırma ve yüksek akımlı oksijen tedavinin ilk adımıdır."
        },
        {
          q: "Diyabetik ayak osteomiyeliti nedeniyle 6 haftadır linezolid alan hastada görmede bulanıklaşma, ayaklarda yanma ve laktat yüksekliği gelişiyor. Mekanizma nedir?",
          options: [
            "Linezolidin insülin salgısını artırması",
            "Mitokondriyal ribozomun baskılanmasıyla zincir proteinlerinin sentezinin azalması",
            "Linezolidin B12'yi bağlaması",
            "Hipoglisemi"
          ],
          answer: 1,
          explain: "Mitokondriyal ribozomlar bakteriyel kökenlidir; uzun süreli linezolid mtDNA kodlu ETZ alt birimlerinin sentezini baskılar. Optik ve periferik nöropati ile laktik asidoz bu yüzden süreye bağlıdır."
        },
        {
          q: "Beta bloker kullanan kalp hastasına egzersiz yoğunluğu nasıl reçete edilmelidir?",
          options: [
            "220 – yaş formülüyle hesaplanan maksimum kalp hızının %60–70'i",
            "Algılanan zorluk (Borg 12–14, “orta-biraz zor”) veya konuşma testiyle; ideal olarak efor testine dayalı",
            "Kalp hızı 150'nin üzerine çıkana kadar",
            "Beta bloker kullananlar egzersiz yapmamalıdır"
          ],
          answer: 1,
          explain: "Beta bloker kalp hızı yanıtını kör eder; yaş temelli formüller anlamsızlaşır. Borg ölçeği ve konuşma testi ilaçtan bağımsızdır; mümkünse kardiyopulmoner efor testi en doğru yoğunluk bölgelerini verir."
        },
        {
          type: "order",
          q: "Yeni başlayan efor intoleransında değerlendirme sırasını kurun.",
          items: [
            "Göğüs ağrısı, senkop, istirahat dispnesi gibi akut tehlike bulgularını sorgulamak",
            "Hemoglobin ve gerekirse COHb ile taşıma kapasitesini kontrol etmek",
            "EKG, NT-proBNP ve gerekirse ekokardiyografi",
            "Spirometri ve efor desatürasyonu",
            "Kas ve mitokondriyal kapasite (hareketsizlik, miyopati)"
          ],
          explain: "Oksijen zincirini merkezden çevreye doğru sorgulamak hem en tehlikeli nedenleri öne alır hem de en sık bulunan ve en hızlı düzeltilen nedenleri (anemi) erken yakalar."
        }
      ]
    },
    {
      id: "m05-l4",
      title: "Mitokondrinin Besin İhtiyaçları: Kofaktörler ve Dürüst Kanıt",
      minutes: 35,
      scene: "mito",
      sceneState: "healthy",
      sceneCaption: "Ne görüyorsunuz: Zincirin farklı halkaları. Bu derste her halkanın hangi besine ihtiyaç duyduğunu öğrenirken modeldeki ilgili kompleksi bulmaya çalışın.",
      blocks: [
        {
          type: "p",
          text: "“Mitokondri desteği” adıyla satılan karışımların neredeyse hepsi bu derste ele alınan maddelerden oluşur. Her biri için üç soru sorulur: **Eksikliği nasıl ölçerim? Kimde beklerim? Eksiklik yokken takviyenin kanıtı nedir?** Dozlar literatürde çalışılan aralıklardır; karar hastanın böbrek işlevi, ilaçları ve ölçülmüş değerlerine göre verilir."
        },
        {
          type: "h",
          text: "B vitaminleri ailesi"
        },
        {
          type: "p",
          text: "Önceki derslerde gördüğümüz gibi B1, B2, B3 ve B5, enerji yollarının neredeyse her basamağında kofaktördür. **B12 ve folat** ise doğrudan zincirde yer almasa da kırmızı kan hücresi yapımı ve sinir sistemi için gereklidir; eksikliklerinde anemi ve yorgunluk görülür. B12, ayrıca bir mitokondriyal enzim (metilmalonil-KoA mutaz) için de gereklidir."
        },
        {
          type: "list",
          items: [
            "**B12 riski:** metformin (kullanıcıların yaklaşık onda birinden fazlasında düşük B12; ADA periyodik ölçüm önerir), PPI/H2 bloker, 60 yaş üstü (atrofik gastrit), vegan beslenme, bariatrik cerrahi, pernisiyöz anemi, çölyak, azot protoksit (gülme gazı) kullanımı.",
            "**Tiamin (B1) riski:** alkol, bariatrik cerrahi, uzun kusma, yüksek doz [[loop]] diüretik (kalp yetmezliği), ağır malnütrisyon.",
            "**Riboflavin (B2):** migren profilaksisinde günde yaklaşık 400 mg ile çalışılmıştır; idrarı parlak sarıya boyar, hastaya önceden söylenir.",
            "**NAD+ öncülleri (NR, NMN):** NAD+ düzeyini yükseltir; insanda anlamlı klinik sonlanım kanıtı yoktur. Yüksek doz nikotinik asit ise hepatotoksisite ve glukoz yükselmesi yapabilir."
          ]
        },
        {
          type: "table",
          head: ["Serum B12", "Yorum", "Sonraki adım"],
          rows: [
            [
              "< 150 pmol/L (≈ 200 pg/mL)",
              "Eksiklik olası",
              "Nedeni ara (pernisiyöz anemi, ilaç, emilim); nörolojik bulgu varsa parenteral tedavi"
            ],
            [
              "150–220 pmol/L (≈ 200–300 pg/mL)",
              "Gri bölge",
              "Metilmalonik asit (MMA) veya holotranskobalamin; yüksek MMA fonksiyonel eksikliği doğrular"
            ],
            [
              "Normal ama klinik şüphe güçlü",
              "Analitik tuzak",
              "Anti-intrinsik faktör antikoru varsa serum B12 yalancı normal çıkabilir; MMA ölçün"
            ]
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: B vitaminleri",
          text: "Güçlü kanıt: Gösterilmiş eksikliğin (örneğin düşük B12) yerine konması yorgunluk ve nörolojik belirtileri düzeltebilir; tedavi edilmeyen B12 eksikliği kalıcı sinir hasarına yol açabilir. Orta düzey kanıt: Riboflavinin migren sıklığını azaltmadaki rolü. Zayıf veya tartışmalı: Eksikliği olmayan kişilerde B kompleks takviyelerinin enerjiyi artırması; NAD+ öncüllerinin insanlarda yaşlanmayı yavaşlatması."
        },
        {
          type: "h",
          text: "Magnezyum"
        },
        {
          type: "p",
          text: "Magnezyum yüzlerce enzim tepkimesinde görev alır. ATP'nin hücrede çoğunlukla magnezyuma bağlı (Mg-ATP) formda kullanılması, magnezyumu enerji metabolizmasının merkezine koyar. Önemli bir sorun ölçümdür: Vücuttaki magnezyumun yalnızca yaklaşık yüzde biri kandadır; bu yüzden **serum magnezyumu normal olsa da doku düzeyinde eksiklik olabilir**. Kas krampları, yorgunluk, kabızlık, uyku sorunları ve çarpıntı eksiklikte görülebilir ama bunlar özgül değildir."
        },
        {
          type: "list",
          items: [
            "**Eksiklik riski:** PPI (> 1 yıl), [[loop]] ve tiyazid diüretikler, alkol, kontrolsüz diyabet (glukozüri ile kayıp), kronik ishal, kalsinörin inhibitörleri, sisplatin.",
            "**Ölçüm:** serum Mg normal olabilir; klinik şüphede hipokalemi ve hipokalsemiye eşlik edip etmediğine bakın. 24 saatlik idrar Mg böbrek kaybını ayırır.",
            "**Formlar:** oksit ucuz ama emilimi düşük ve laksatif; sitrat, glisinat ve laktat daha iyi tolere edilir. Literatürde elementer Mg olarak günde yaklaşık 200–400 mg çalışılmıştır."
          ]
        },
        {
          type: "callout",
          tone: "warn",
          title: "Magnezyum: iki gerçek kontrendikasyon ve bir zamanlama kuralı",
          text: "eGFR < 30'da oral magnezyum hipermagnezemi (hipotansiyon, bradikardi, refleks kaybı) yapabilir; takviye ancak düzey izlemiyle verilir. Yüksek dereceli AV blok ve miyastenia gravis de dikkat gerektirir. Magnezyum, kalsiyum ve demir; **levotiroksin**, tetrasiklin ve kinolonların emilimini azaltır: levotiroksinle en az 4 saat, kinolonlarla 2–6 saat ara verilir. PPI'ye bağlı hipomagnezemi genellikle 1 yıldan uzun kullanımda gelişir ve hipokalsemi ile dirençli hipokalemiye yol açabilir; magnezyum düzeltilmeden potasyum düzelmez."
        },
        {
          type: "h",
          text: "Koenzim Q10 (CoQ10)"
        },
        {
          type: "p",
          text: "CoQ10'un zincirdeki taşıyıcı rolünü gördük. Vücut CoQ10'u kendisi üretir ve üretim yaşla azalma eğilimindedir. CoQ10 hakkındaki kanıtı ayrı ayrı durumlar için değerlendirmek gerekir:"
        },
        {
          type: "table",
          head: ["Durum", "Kanıt özeti", "Kanıt düzeyi"],
          rows: [
            [
              "Kalıtsal birincil CoQ10 eksikliği",
              "Nadir genetik hastalık; takviye standart tedavinin parçası",
              "Güçlü"
            ],
            [
              "Kalp yetmezliği",
              "Bazı randomize çalışmalar olumlu (örn. Q-SYMBIO); daha büyük doğrulayıcı çalışmalara ihtiyaç var",
              "Orta"
            ],
            ["Migren önleme", "Küçük çalışmalarda sıklıkta azalma", "Zayıf–orta"],
            ["Statine bağlı kas ağrısı", "Meta-analizler çelişkili sonuçlar veriyor", "Tartışmalı"],
            ["Sağlıklı kişilerde enerji artışı", "İkna edici kanıt yok", "Zayıf"]
          ]
        },
        {
          type: "p",
          text: "CoQ10 iyi tolere edilir; **varfarinin** INR yanıtını azaltabileceği bildirilmiştir, başlarken INR izlenir. Yağda çözündüğü için yemekle alınır; ubikinol ile ubikinon arasında klinik sonlanım farkı gösterilmemiştir. Çalışılan aralık günde 100–300 mg'dır (kalp yetmezliğinde Q-SYMBIO: 3 × 100 mg)."
        },
        {
          type: "h",
          text: "Karnitin"
        },
        {
          type: "p",
          text: "Karnitin, uzun zincirli yağ asitlerini mitokondriye taşır. Sağlıklı insanlar karnitini karaciğer ve böbreklerde kendileri üretir ve kırmızı etten alır. **Gerçek eksiklik**; diyaliz hastalarında, bazı kalıtsal metabolik hastalıklarda ve **valproik asit** gibi bazı ilaçların kullanımında görülebilir. Bu gruplarda karnitin tedavisinin yeri vardır."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Karnitin",
          text: "Güçlü kanıt: Birincil karnitin eksikliği ve belirli ikincil eksikliklerde tedavi. Zayıf veya tartışmalı: Sağlıklı kişilerde yağ yakımını artırma ve yorgunluğu giderme iddiaları. Ayrıca bağırsak bakterileri karnitini TMAO adlı bir maddeye dönüştürebilir; yüksek TMAO düzeyleri gözlemsel çalışmalarda kalp-damar riskiyle ilişkilendirilmiştir. Bu ilişkinin nedensel olup olmadığı henüz net değildir; yine de gereksiz yüksek doz kullanımına karşı temkinli olmak için bir nedendir."
        },
        {
          type: "h",
          text: "Demir"
        },
        {
          type: "p",
          text: "Demir hem hemoglobinde (oksijen taşınması) hem de zincirin sitokromlarında ve demir-kükürt kümelerinde (elektron aktarımı) bulunur. Yani demir eksikliği enerjiyi **iki yoldan** düşürür. Demir eksikliği dünyada en yaygın besin eksikliğidir ve doğurganlık çağındaki kadınlarda, özellikle yoğun adet kanaması olanlarda sıktır."
        },
        {
          type: "list",
          items: [
            "**Eşikler:** ferritin < 30 ng/mL (CRP normalken) demir eksikliği; inflamasyon, KBH veya kalp yetmezliğinde ferritin < 100 ya da 100–299 + TSAT < %20 demir eksikliği kabul edilir.",
            "**Anemisiz demir eksikliği:** randomize çalışmalarda ferritini düşük, anemisi olmayan yorgun kadınlarda demir yorgunluğu azalttı; normal hemoglobin tanıyı dışlamaz.",
            "**Oral tedavi:** gün aşırı tek doz (yaklaşık 60–120 mg elementer demir), çay/kahve/kalsiyumdan ayrı. PPI, H. pylori, çölyak ve bariatrik cerrahi emilimi bozar; bu durumlarda veya kalp yetmezliğinde intravenöz demir düşünülür.",
            "**Kırmızı bayrak:** postmenopozal kadında ve erkekte açıklanamayan demir eksikliği üst ve alt endoskopiyle GİS kaybı açısından araştırılır.",
            "**Fazlası zararlıdır:** “her ihtimale karşı” demir verilmez; ferritin > 300 ve TSAT > %45'te hemokromatoz (HFE) düşünülür."
          ]
        },
        {
          type: "h",
          text: "Alfa-lipoik asit (ALA)"
        },
        {
          type: "p",
          text: "Alfa-lipoik asit, pirüvat dehidrogenaz ve alfa-ketoglutarat dehidrogenaz komplekslerinin kofaktörüdür ve antioksidan özellikleri de vardır. Vücut kendi ihtiyacını üretebilir. En çok çalışıldığı alan **diyabetik nöropatidir** (şekere bağlı sinir hasarı); bazı çalışmalarda yanma ve uyuşma gibi belirtilerde orta düzeyde iyileşme bildirilmiştir. Kan şekerini düşürebileceği için diyabet ilacı kullananlarda hipoglisemi riskine dikkat edilmesi gerekir; ayrıca nadir de olsa bir otoimmün hipoglisemi sendromuyla ilişkilendirilmiştir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Alfa-lipoik asit",
          text: "Orta düzey kanıt: Diyabetik nöropati belirtilerinde (özellikle damar yoluyla verildiği çalışmalarda) kısa dönemli iyileşme. Zayıf: Kilo verme, genel enerji artışı ve yaşlanma karşıtı iddialar."
        },
        {
          type: "h",
          text: "Klinik akış: ölç, düzelt, yeniden ölç"
        },
        {
          type: "priority",
          title: "Kofaktör eksikliğinde müdahale sırası",
          items: [
            {
              title: "Kaybı veya emilim bozukluğunu bul",
              why: "Demir eksikliğinde kanama, B12'de pernisiyöz anemi veya ilaç; nedeni düzeltilmeyen eksiklik tekrar eder."
            },
            {
              title: "Ölçülmüş eksikliği ilk düzelt",
              why: "Demir, B12 ve D vitamini eksikliğinin yerine konmasının yarar kanıtı güçlüdür."
            },
            {
              title: "Etkileşimi ve kontrendikasyonu kontrol et",
              why: "eGFR, levotiroksin, varfarin, kinolon; takviye ilaç kadar etkileşir."
            },
            {
              title: "Hedefli ve süreli tedavi",
              why: "Doz, form ve süre yazılır; 8–12 haftada yeniden ölçülür."
            },
            {
              title: "Kanıtı zayıf takviyeler en son ve deneme olarak",
              why: "CoQ10, karnitin, NAD+ öncülleri ancak belirli endikasyonda ve bitiş tarihi olan bir [[n-of-1]] denemesi olarak düşünülür."
            }
          ]
        }
      ],
      pearls: [
        "Metformin + PPI kullanan yorgun hastada önce B12, sonra magnezyum; B12 gri bölgedeyse MMA ölçün.",
        "Ferritin < 30 ng/mL: CRP normalse demir eksikliği neredeyse kesin; inflamasyonda ferritin 100'e kadar yanıltabilir, TSAT'a bakın.",
        "Oral demir gün aşırı tek doz: hepsidin 24 saat yüksek kalır; günlük bölünmüş doz emilimi artırmaz, yan etkiyi artırır.",
        "Hipokalemi düzelmiyorsa magnezyumu ölçün: Mg eksikliğinde böbrekten potasyum kaybı sürer.",
        "Levotiroksinle magnezyum, kalsiyum ve demir arasında en az 4 saat bırakın; TSH'deki açıklanamayan yükselişin sık nedenidir.",
        "Postmenopozal kadında veya erkekte demir eksikliği = gastrointestinal kanama araştırması; demir reçetesi tanının yerini tutmaz."
      ],
      quiz: [
        {
          q: "Uzun süreli PPI kullanan, kas krampları ve çarpıntısı olan hastada serum magnezyum 1,9 mg/dL (normal) çıkıyor. Bu sonuç için en doğru yorum hangisidir?",
          options: [
            "Çünkü testler hep yanlıştır",
            "Çünkü vücuttaki magnezyumun çok küçük bir kısmı kandadır; kan düzeyi sıkı biçimde korunur",
            "Çünkü magnezyum yalnızca beyinde bulunur",
            "Çünkü magnezyum vücutta hiç depolanmaz"
          ],
          answer: 1,
          explain: "Toplam vücut magnezyumunun yaklaşık yüzde biri serumdadır ve serum düzeyi kemik ve hücre içi depolardan beslenerek korunur. Normal serum değeri doku eksikliğini dışlamaz; eşlik eden hipokalemi/hipokalsemi ve risk profili değerlendirilir. eGFR < 30 ise takviye ancak düzey izlemiyle verilir."
        },
        {
          q: "Karnitin takviyesi için gerçek bir tıbbi endikasyon hangisidir?",
          options: [
            "Sağlıklı birinde kilo vermek",
            "Diyaliz hastasında veya valproik asit kullanımına bağlı ikincil eksiklikte",
            "Genel enerji artışı",
            "Cilt güzelliği"
          ],
          answer: 1,
          explain: "Karnitin eksikliği diyaliz, bazı kalıtsal metabolik hastalıklar ve bazı ilaçlarla ortaya çıkabilir; bu durumlarda tedavinin yeri vardır. Sağlıklı kişilerde yağ yakımı ve enerji iddialarının kanıtı zayıftır."
        },
        {
          q: "68 yaşında erkek, 7 yıldır metformin 2 × 1000 mg ve pantoprazol kullanıyor. Ayaklarda uyuşma ve yorgunluk var; serum B12 245 pg/mL (laboratuvar alt sınırı 197). En uygun sonraki adım hangisidir?",
          options: [
            "B12 normal olduğu için diyabetik nöropati kabul etmek",
            "Metilmalonik asit (veya holotranskobalamin) ölçerek fonksiyonel eksikliği değerlendirmek",
            "Metformini hemen kesmek",
            "Yüksek doz folik asit başlamak"
          ],
          answer: 1,
          explain: "200–300 pg/mL gri bölgedir; MMA yüksekliği doku düzeyinde eksikliği gösterir. Metformin ve PPI birlikte riski artırır. Folik asit tek başına verilirse anemiyi düzeltip nörolojik hasarın ilerlemesini maskeleyebilir."
        },
        {
          q: "Romatoid artritli, CRP'si 28 mg/L olan yorgun kadın hastada Hb 10,9 g/dL, ferritin 85 ng/mL, transferrin satürasyonu %11. Demir durumu için en doğru yorum hangisidir?",
          options: [
            "Ferritin normal, demir eksikliği yok",
            "İnflamasyon varlığında ferritin yanıltıcıdır; düşük TSAT ile birlikte mutlak veya karma demir eksikliği olasıdır",
            "Demir fazlalığı vardır",
            "Yalnızca kronik hastalık anemisi vardır, demir hiçbir zaman verilmez"
          ],
          answer: 1,
          explain: "Ferritin akut faz reaktanıdır. İnflamasyonda ferritin < 100 ng/mL ve TSAT < %20, eşlik eden mutlak demir eksikliğini güçlü biçimde düşündürür. Kaynak araştırması (NSAİİ kullanımı, GİS kaybı) da gerekir."
        },
        {
          q: "Demir eksikliği olan bir kadında oral demir bulantı ve kabızlık nedeniyle bırakılmış. Kanıta dayalı en mantıklı değişiklik hangisidir?",
          options: [
            "Dozu günde üçe bölmek",
            "Gün aşırı, sabah aç karnına tek doz (yaklaşık 60–120 mg elementer demir) vermek",
            "Demiri çay ile birlikte almak",
            "Tedaviyi tamamen bırakmak"
          ],
          answer: 1,
          explain: "Kontrollü izotop çalışmalarında tek doz sonrası hepsidin 24 saat yüksek kalır; gün aşırı dozlama fraksiyonel emilimi artırır ve yan etkiyi azaltır. Çay ve kahve tanenleri emilimi düşürür; C vitamini içeren besin artırabilir. Yanıt alınamazsa veya emilim bozukluğu varsa intravenöz demir düşünülür."
        },
        {
          type: "order",
          q: "Yorgun bir hastada takviye kararı öncesi sırayı kurun.",
          items: [
            "Kırmızı bayrakları ve kanama kaynağını dışlamak",
            "İlaç ve diyet temelli risk profilini çıkarmak (metformin, PPI, vegan, alkol, bariatrik)",
            "Ölçülebilir olanı ölçmek (hemogram, ferritin+TSAT+CRP, B12±MMA, Mg, TSH)",
            "Saptanan eksikliği doz ve süre belirterek tedavi etmek",
            "8–12 haftada yeniden ölçmek ve gerekmeyeni bırakmak"
          ],
          explain: "Ölçülebilen eksiklik tahminle tedavi edilmez. Önce tehlikeli nedenler, sonra risk profili, sonra ölçüm, sonra süreli ve hedefe yönelik tedavi, en son yeniden değerlendirme ve gereksiz takviyenin kesilmesi."
        }
      ]
    },
    {
      id: "m05-l5",
      title: "Oksidatif Stres, Antioksidanlar ve Mitokondriyi Yoran Etkenler",
      minutes: 30,
      scene: "mito",
      sceneState: "stressed",
      sceneCaption: "Ne görüyorsunuz: Stres altındaki bir mitokondri. Kristaların düzensizleştiğine, ATP üretiminin azaldığına ve zincirden sızan reaktif moleküllerin arttığına dikkat edin.",
      blocks: [
        {
          type: "p",
          text: "Antioksidan takviyeleri fonksiyonel pratikte en sık önerilen ve en çok yanlış kullanılan ürünlerdir. Bu ders iki klinik soruya cevap verir: Yüksek doz antioksidan ne zaman zararlıdır, ve statin kullanan kas ağrılı hastayı nasıl yönetirim?"
        },
        {
          type: "h",
          text: "Serbest radikal ve reaktif oksijen türü nedir?"
        },
        {
          type: "p",
          text: "**Serbest radikal**, dış yörüngesinde eşleşmemiş bir elektron taşıyan, bu yüzden çok tepkimeye yatkın bir moleküldür. Eksik elektronunu tamamlamak için çevresindeki yağlardan, proteinlerden veya DNA'dan elektron “çalar” ve onlara zarar verebilir. **Reaktif oksijen türleri (ROS)**; süperoksit, hidrojen peroksit ve hidroksil radikali gibi oksijen içeren reaktif moleküllerin genel adıdır. Bir önceki derste gördüğümüz gibi mitokondri, zincirden sızan elektronlar nedeniyle ROS'un ana kaynaklarından biridir."
        },
        {
          type: "p",
          text: "**Oksidatif stres**, ROS üretimi ile antioksidan kapasite arasındaki dengenin ROS lehine bozulmasıdır. Ölçümü zordur: F2-izoprostanlar ve 8-OHdG araştırma belirteçleridir; ticari “oksidatif stres panelleri”nin tedaviyi yönlendirdiğine dair doğrulama yoktur."
        },
        {
          type: "h",
          text: "Vücudun kendi antioksidan sistemi"
        },
        {
          type: "table",
          head: ["Savunma", "Ne yapar?", "Bağlı olduğu besin"],
          rows: [
            [
              "Süperoksit dismutaz (SOD)",
              "Süperoksiti hidrojen peroksite çevirir",
              "Mangan (mitokondride), bakır ve çinko"
            ],
            ["Katalaz", "Hidrojen peroksiti suya ve oksijene ayırır", "Demir"],
            ["Glutatyon peroksidaz", "Peroksitleri glutatyon yardımıyla zararsızlaştırır", "Selenyum"],
            [
              "Glutatyon",
              "Hücrenin ana antioksidanı; detoksifikasyonda da görevli",
              "Sistein, glisin, glutamat (protein)"
            ],
            [
              "Diyet antioksidanları",
              "C vitamini, E vitamini, karotenoidler, polifenoller",
              "Sebze, meyve, kuruyemiş, zeytinyağı"
            ]
          ]
        },
        {
          type: "p",
          text: "Dikkat edin: Vücudun en güçlü antioksidan sistemleri **enzimlerdir** ve bu enzimleri hücre kendisi, ihtiyaca göre üretir. Bu üretimin ana anahtarı **Nrf2** adlı bir “ana düğme”dir. Hücre hafif bir oksidatif stresle karşılaştığında Nrf2 aktive olur ve onlarca koruyucu genin çalışmasını artırır. Brokoli filizindeki sülforafan gibi bazı bitki bileşiklerinin etkisinin bir kısmının, doğrudan antioksidan olmalarından çok bu sistemi hafifçe uyarmalarından kaynaklandığı düşünülmektedir."
        },
        {
          type: "h",
          text: "ROS her zaman kötü değildir: Hormesis"
        },
        {
          type: "p",
          text: "Burada kritik bir nokta var. Düşük ve kısa süreli ROS artışı, hücreye önemli **sinyaller** gönderir. Egzersiz sırasında kaslarda ROS artar ve bu artış, kas hücresine “daha fazla mitokondri yap, antioksidan enzimlerini güçlendir, insüline daha duyarlı ol” mesajını verir. Bu olguya **hormesis** (az miktarda bir stresin uyumlu, güçlendirici bir yanıt doğurması) denir; mitokondriye özgü olana **mitohormesis** adı verilir. Aşı nasıl bağışıklığı eğitirse, kısa ve kontrollü stres de hücreyi eğitir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Yüksek doz antioksidan takviyeleri",
          text: "Güçlü kanıt (olumsuz yönde): Büyük randomize çalışmalarda (ATBC ve CARET), sigara içenlerde yüksek doz beta-karoten takviyesi akciğer kanseri riskini azaltmamış, aksine artırmıştır. SELECT çalışmasında E vitamini takviyesi prostat kanseri riskinde hafif bir artışla ilişkili bulunmuştur. Orta düzey kanıt: Bazı çalışmalarda yüksek doz C ve E vitamini takviyesinin, egzersizin insülin duyarlılığı ve mitokondri yapımı üzerindeki olumlu etkilerini köreltebildiği gösterilmiştir. Güçlü kanıt (olumlu yönde): Sebze ve meyveden zengin beslenme, gözlemsel çalışmalarda daha düşük hastalık riskiyle tutarlı biçimde ilişkilidir. Sonuç: Antioksidanlar gıda içinde, doğal oranlarında yararlıdır; izole, yüksek doz takviyeler aynı etkiyi göstermez ve bazen zarar verebilir."
        },
        {
          type: "p",
          text: "Sonuç: Amaç ROS'u sıfırlamak değil, sinyal ile hasar arasındaki dengeyi korumaktır. **Onkoloji hastası** ayrı bir kategoridir: radyoterapi ve bazı kemoterapiler (antrasiklinler, alkilleyiciler, platinler) etkisinin bir kısmını oksidatif hasarla gösterir; aktif tedavi sırasında yüksek doz antioksidan kullanımı gözlemsel çalışmalarda (örneğin meme kanserinde SWOG S0221) daha kötü nüks ve sağkalımla ilişkili bulunmuştur. Aktif tedavide antioksidan takviyesi onkoloji ekibiyle birlikte planlanır."
        },
        {
          type: "h",
          text: "Mitokondriyi ne yorar?"
        },
        {
          type: "steps",
          items: [
            {
              title: "Hareketsizlik",
              text: "En sık ve en düzeltilebilir neden. İki haftalık yatak istirahati bile kas mitokondriyal kapasitesini ve insülin duyarlılığını ölçülebilir biçimde düşürür; hastanede yatan yaşlıda bu kayıp aylar içinde ancak geri kazanılır."
            },
            {
              title: "Kronik besin fazlası",
              text: "Sürekli pozitif enerji dengesi zinciri aşırı yükler; ters elektron akışı ve ROS artar, insülin direnci gelişir (Modül 8)."
            },
            {
              title: "Yaşlanma",
              text: "mtDNA hasarı ve mitofaji kaybı birikir; ancak düzenli egzersiz yapan yaşlılarda kapasite kaybı belirgin biçimde yavaşlar."
            },
            {
              title: "Toksinler",
              text: "Sigara, alkol, kurşun, arsenik, bazı pestisitler (rotenon, parakuat), hava kirliliği. Gerçek maruziyet öyküsü ile ticari “toksin yükü” söylemi ayrıştırılmalıdır (Modül 7)."
            },
            {
              title: "İlaçlar",
              text: "Statin, valproat, linezolid, eski NRTI'ler, aminoglikozitler, doksorubisin, toksik doz parasetamol. İlaç listesi her yorgunluk değerlendirmesinin parçasıdır."
            },
            {
              title: "Kronik inflamasyon ve uyku yoksunluğu",
              text: "İnflamatuvar sitokinler mitokondriyal solunumu baskılar; hasarlı mitokondriden sızan mtDNA inflamasyonu artırır (Modül 6). Uyku yoksunluğu ertesi gün insülin duyarlılığını düşürür (Modül 9)."
            },
            {
              title: "Kalıtsal mitokondriyal hastalıklar",
              text: "Nadir, çok sistemli; uzman merkezde izlenir (Ders 1)."
            }
          ]
        },
        {
          type: "h",
          text: "Statin ve CoQ10 tartışmasına yakından bakış"
        },
        {
          type: "p",
          text: "Statinler HMG-KoA redüktazı baskılayarak mevalonat yolundan türeyen CoQ10'u da düşürür. Klinik tablo ise bir spektrumdur: (1) **Statinle ilişkili kas semptomları (SAMS)** — CK normal veya hafif yüksek; (2) **miyopati** — CK > 10 × ÜSN; (3) **rabdomiyoliz** — genellikle CK > 10.000 U/L, miyoglobinüri ve akut böbrek hasarı; (4) **anti-HMGCR otoimmün nekrotizan miyopati** — nadir, statin kesildikten sonra da ilerleyen proksimal güçsüzlük. SAMSON (2021) [[n-of-1]] çalışmasında, statin dönemindeki yakınmaların yaklaşık yüzde 90'ı plasebo döneminde de görüldü: yakınmaların büyük kısmı nosebo kaynaklıdır, ama ciddi formlar gerçektir ve kaçırılmamalıdır. CoQ10 takviyesinin SAMS'ı azalttığına dair meta-analizler tutarsızdır."
        },
        {
          type: "priority",
          title: "Statin alan hastada kas yakınması: yönetim sırası",
          items: [
            {
              title: "Ciddiyeti ayır: güçsüzlük, koyu idrar, CK",
              why: "CK > 10 × ÜSN veya miyoglobinüri statini hemen kesmeyi ve böbrek işlevini izlemeyi gerektirir."
            },
            {
              title: "Etkileşim ve tetikleyici ara",
              why: "CYP3A4 inhibitörleri (klaritromisin, azoller, greyfurt), simvastatin + amlodipin/diltiazem, fibrat (gemfibrozil), hipotiroidi, D vitamini eksikliği, ağır egzersiz."
            },
            {
              title: "Klinik olasılığı tartıştır",
              why: "Simetrik proksimal ağrı, başlangıçtan 2–12 hafta sonra başlama ve kesince düzelme gerçek SAMS'ı destekler; nosebo payını hastayla konuşmak uyumu artırır."
            },
            {
              title: "Kısa ara ve yeniden deneme",
              why: "2–4 hafta ara, düzelirse aynı veya farklı statinle (rosuvastatin, pravastatin) düşük dozda yeniden başlama hastaların çoğunda başarılıdır."
            },
            {
              title: "Alternatif LDL düşürücüler",
              why: "Ezetimib, bempedoik asit, PCSK9 inhibitörü; kardiyovasküler risk statinsiz bırakılmaz."
            },
            {
              title: "Kesince düzelmeyen güçsüzlük: anti-HMGCR",
              why: "Statin kesildiği hâlde süren proksimal güçsüzlük ve yüksek CK romatoloji/nöroloji sevki ister."
            }
          ]
        }
      ],
      pearls: [
        "SAMSON: statin yakınmalarının yaklaşık yüzde 90'ı plasebo döneminde de vardı. Nosebo sık; ama CK ölçmeden “nosebo” denmez.",
        "Simvastatin + klaritromisin = rabdomiyoliz reçetesi. Kısa antibiyotik kürü için statine ara verin veya makrolid dışı seçin.",
        "Statin kesildiği hâlde ilerleyen proksimal güçsüzlük ve yüksek CK: anti-HMGCR otoimmün miyopati.",
        "Yeni statin intoleransında önce TSH: hipotiroidi miyopati riskini artırır ve LDL'yi de yükseltir.",
        "Sigara içene yüksek doz beta-karoten akciğer kanserini artırdı (ATBC, CARET). Antioksidan gıdadan, megadoz kapsülden değil.",
        "Yüksek doz C + E vitamini egzersizin insülin duyarlılığı ve mitokondriyal biyogenez kazancını köreltebilir."
      ],
      quiz: [
        {
          q: "Sigara içenlerde yüksek doz beta-karoten takviyesiyle yapılan büyük çalışmaların sonucu ne olmuştur?",
          options: [
            "Akciğer kanserini belirgin biçimde önlemiştir",
            "Hiçbir etkisi olmamıştır ve güvenlidir",
            "Akciğer kanseri riskini azaltmamış, aksine artırmıştır",
            "Sadece cildi güzelleştirmiştir"
          ],
          answer: 2,
          explain: "ATBC ve CARET çalışmaları, izole yüksek doz antioksidanların gıdalardaki antioksidanlarla aynı etkiyi göstermediğinin ve zarar verebileceğinin en çarpıcı örnekleridir."
        },
        {
          q: "62 yaşında erkek, simvastatin 40 mg kullanıyor. Pnömoni için 5 gün önce klaritromisin başlanmış. Şiddetli kas ağrısı, güçsüzlük ve koyu idrar var. En uygun yaklaşım hangisidir?",
          options: [
            "CoQ10 ekleyip izlemek",
            "Statini ve klaritromisini kesip aynı gün CK, kreatinin, potasyum ve idrar değerlendirmesi; rabdomiyoliz açısından acil sevk",
            "Statini yarı doza indirmek",
            "Antioksidan desteği ve bol su ile evde izlemek"
          ],
          answer: 1,
          explain: "Klaritromisin güçlü CYP3A4 inhibitörüdür ve simvastatin düzeylerini katlarca artırır. Koyu idrar miyoglobinüriyi düşündürür; akut böbrek hasarı ve hiperkalemi riski acil değerlendirme gerektirir."
        },
        {
          q: "Atorvastatin 20 mg ile hafif, simetrik uyluk ağrısı tarifleyen, CK'sı normal olan 58 yaşında kadın statini bırakmak istiyor. Kanıta dayalı en iyi yaklaşım hangisidir?",
          options: [
            "Statini kalıcı olarak kesmek",
            "TSH ve D vitamini kontrolü, etkileşim taraması, 2–4 hafta ara sonrası farklı statinle düşük dozda yeniden deneme ve nosebo bilgisinin paylaşılması",
            "Statini sürdürüp ağrıyı yok saymak",
            "Yalnızca CoQ10 eklemek"
          ],
          answer: 1,
          explain: "Gerçek SAMS ile nosebo ayrımı ancak yapılandırılmış ara ve yeniden denemeyle yapılır. Hipotiroidi gibi düzeltilebilir nedenler aranır. Hastaların çoğu yeniden denemede statini tolere eder; tolere edemeyenlerde ezetimib, bempedoik asit veya PCSK9 inhibitörleri vardır."
        },
        {
          q: "Meme kanseri nedeniyle doksorubisin-siklofosfamid kemoterapisi alan hasta, “hücrelerimi korumak için” günlük yüksek doz C ve E vitamini, NAC ve selenyum kullanmak istiyor. En dengeli yaklaşım nedir?",
          options: [
            "Tümüyle zararsızdır, desteklenmelidir",
            "Aktif tedavi sırasında yüksek doz antioksidanların tedavi etkinliğini azaltabileceğine dair veriler var; onkoloji ekibiyle planlanmalı, besinden alım teşvik edilmeli",
            "Kemoterapi bırakılıp antioksidan tedavisine geçilmeli",
            "Yalnızca selenyum sorunludur"
          ],
          answer: 1,
          explain: "Antrasiklin ve alkilleyiciler kısmen oksidatif hasarla etki eder. SWOG S0221 gözlemsel verilerinde tedavi sırasında antioksidan takviyesi kullananlarda nüks riski daha yüksekti. Nedensellik kesin değildir ama risk-yarar dengesi takviyeden yana değildir."
        },
        {
          type: "order",
          q: "Statin kullanan hastada kas yakınmasında yönetim sırasını kurun.",
          items: [
            "Güçsüzlük, koyu idrar ve CK ile ciddiyeti belirlemek",
            "Etkileşimleri ve tetikleyicileri (CYP3A4 inhibitörü, hipotiroidi, D vitamini) aramak",
            "Kısa ara verip yakınmanın düzelip düzelmediğini görmek",
            "Farklı statin veya düşük dozla yeniden denemek",
            "Gerekirse statin dışı LDL düşürücüye geçmek"
          ],
          explain: "Önce tehlikeli tabloyu (rabdomiyoliz, miyopati) ayırırsınız; sonra düzeltilebilir nedenleri ararsınız. Ara ve yeniden deneme gerçek intoleransı nosebodan ayırır. Kardiyovasküler risk hiçbir aşamada tedavisiz bırakılmaz."
        }
      ]
    },
    {
      id: "m05-l6",
      title: "Yorgunluğun Değerlendirilmesi ve Egzersizle Mitokondri İnşası",
      minutes: 35,
      scene: "body",
      sceneState: "all",
      sceneCaption: "Ne görüyorsunuz: Tüm vücut. Yorgunluğun tek bir organdan değil; kan, tiroid, beyin, kalp, akciğer, karaciğer ve kas gibi pek çok sistemden kaynaklanabileceğini hatırlamak için modeldeki farklı organları gezin.",
      blocks: [
        {
          type: "p",
          text: "Kronik yorgunlukta fonksiyonel bakış ancak tedavi edilebilir ve tehlikeli nedenler sistematik biçimde dışlandıktan sonra anlam kazanır. Birinci basamak serilerinde yorgunlukla başvuranların önemli bir kısmında duygudurum bozukluğu, uyku bozukluğu veya ilaç etkisi; daha küçük bir kısmında anemi, tiroid, diyabet gibi laboratuvarla gösterilen bir neden bulunur; malignite nadirdir ama kaçırılması en pahalı olandır."
        },
        {
          type: "h",
          text: "Önce kırmızı bayraklar"
        },
        {
          type: "callout",
          tone: "warn",
          title: "Kırmızı bayraklar: aynı gün veya acil değerlendirme",
          text: "Açıklanamayan kilo kaybı (6–12 ayda > %5); ateş veya gece terlemesi; efor dispnesi, göğüs ağrısı, senkop; melena, rektal kanama, postmenopozal kanama; yeni fokal nörolojik bulgu veya proksimal güçsüzlük; büyüyen lenfadenopati veya splenomegali; poliüri-polidipsi; intihar düşüncesi; 50 yaş üstünde yeni başlayan baş ağrısı ve çene klodikasyonu (dev hücreli arterit); ileri yaşta hızla ilerleyen yorgunluk. Bu tablolar takviye veya yaşam tarzı denemesiyle beklenmez."
        },
        {
          type: "priority",
          title: "Kronik yorgunlukta değerlendirme sırası",
          items: [
            {
              title: "Kırmızı bayraklar",
              why: "Malignite, kalp-akciğer hastalığı, GİS kanama ve intihar riski gecikmeye tahammül etmez."
            },
            {
              title: "İlaç ve madde gözden geçirmesi",
              why: "Beta bloker, benzodiazepin, antihistaminik, gabapentinoid, opioid, statin, alkol; en ucuz ve en hızlı kazanılan tanı."
            },
            {
              title: "Temel laboratuvar paketi",
              why: "Hemogram, ferritin+CRP, TSH, glukoz/HbA1c, eGFR, karaciğer testleri, kalsiyum; risk varsa B12 ve çölyak."
            },
            {
              title: "Uyku ve duygudurum taraması",
              why: "STOP-BANG/[[Epworth]] ve PHQ-2/9; laboratuvarı normal yorgunluğun en sık nedenleridir."
            },
            {
              title: "PEM ve ortostatik tarama",
              why: "ME/KYS ve POTS'ta egzersiz reçetesi zarar verir; reçeteden önce taranır."
            },
            {
              title: "Yaşam tarzı ve egzersiz reçetesi",
              why: "Yukarıdakiler dışlandığında en güçlü kanıtlı mitokondriyal müdahale."
            }
          ]
        },
        {
          type: "h",
          text: "Mutlaka dışlanması gereken yaygın nedenler"
        },
        {
          type: "table",
          head: ["Durum", "İpuçları", "İlk değerlendirme"],
          rows: [
            [
              "Anemi ve demir eksikliği",
              "Solukluk, nefes nefese kalma, saç dökülmesi, yoğun adet",
              "Hemogram, ferritin, transferrin satürasyonu"
            ],
            [
              "Hipotiroidi",
              "Üşüme, kilo alma, kabızlık, kuru cilt, yavaşlama",
              "TSH, serbest T4 (Modül 10)"
            ],
            [
              "Depresyon ve anksiyete",
              "İlgi kaybı, keyifsizlik, uyku ve iştah değişimi",
              "PHQ-9 gibi tarama ölçekleri, klinik görüşme"
            ],
            [
              "Uyku apnesi",
              "Horlama, tanıklı solunum durması, sabah baş ağrısı, gündüz uyuklama",
              "STOP-BANG gibi anketler, uyku testi (polisomnografi)"
            ],
            [
              "Diyabet ve prediyabet",
              "Susama, sık idrar, yemek sonrası uyuklama",
              "Açlık glukozu, HbA1c (Modül 8)"
            ],
            [
              "B12, D vitamini eksikliği",
              "Uyuşma, karıncalanma, kas ağrıları",
              "B12, 25-OH D vitamini"
            ],
            [
              "Böbrek ve karaciğer hastalığı",
              "Ödem, kaşıntı, sarılık",
              "Kreatinin, eGFR, karaciğer enzimleri"
            ],
            [
              "İlaç yan etkileri",
              "Yeni başlanan ilaçla zamanlama ilişkisi",
              "İlaç listesinin hekim ve eczacıyla gözden geçirilmesi"
            ],
            [
              "Enfeksiyon sonrası durumlar, kalp-akciğer hastalıkları",
              "Yakın zamanda geçirilmiş enfeksiyon, efor kısıtlılığı",
              "Fizik muayene, gerekirse ileri tetkik"
            ]
          ]
        },
        {
          type: "p",
          text: "Sık atlanan iki neden: **Obstrüktif uyku apnesi (OSA)** — STOP-BANG ≥ 5 yüksek risk, 3–4 orta risk; [[Epworth]] > 10 aşırı gündüz uykululuğu. Dirençli hipertansiyon, AF, metabolik sendrom ve menopoz sonrası dönemde sıklığı belirgin artar; tanı poligrafi veya polisomnografiyle konur, mesleki sürücülerde trafik güvenliği nedeniyle önceliklidir. **Depresyon** — yorgunluk sıklıkla tek ifade edilen yakınmadır. PHQ-2 ile tarayın; pozitifse PHQ-9 (≥ 10 orta, 9. madde intihar düşüncesi). Duygudurum sorgusu atlanırsa hasta aylar boyu “mitokondri” protokolünde kalabilir."
        },
        {
          type: "h",
          text: "ME/KYS: Ayrı ve önemli bir durum"
        },
        {
          type: "p",
          text: "**Miyaljik ensefalomiyelit / kronik yorgunluk sendromu (ME/KYS, İngilizce ME/CFS)**, gerçek ve ciddi bir hastalıktır; “tembellik” veya “sadece psikolojik” değildir. Sıklıkla bir enfeksiyondan sonra başlar; uzun COVID'li hastaların bir bölümünde de benzer bir tablo görülmektedir. Tanı ölçütleri arasında, en az altı ay süren ve önceki işlevselliği belirgin düşüren yorgunluk, dinlendirmeyen uyku ve bilişsel güçlük ya da ayağa kalkınca kötüleşme (ortostatik intolerans) bulunur."
        },
        {
          type: "p",
          text: "En belirleyici özellik **efor sonrası kötüleşmedir ([[post-exertional malaise]], PEM)**: fiziksel veya zihinsel bir çabadan sıklıkla 12–48 saat sonra başlayan ve günler sürebilen belirgin kötüleşme. Bu nedenle aşağıdaki egzersiz reçetesi **ME/KYS'li hastalara uygulanmaz**. NICE 2021 kademeli egzersiz terapisini (GET) artık önermemekte, enerjiyi sınırlar içinde kullanmayı hedefleyen **tempo ayarlamayı ([[pacing]])** esas almaktadır."
        },
        {
          type: "list",
          items: [
            "**PEM'i sorun:** “Normalden biraz fazla efordan sonra ne olur, ne zaman başlar, kaç gün sürer?” Kötüleşmenin 12–48 saat gecikmesi ve günlerce sürmesi tipiktir.",
            "**Ortostatik test (NASA yatma-ayakta durma):** 10 dk ayakta durmada nabzın ≥ 30/dk artması (19 yaş altında ≥ 40/dk) ve hipotansiyon olmaması POTS'u düşündürür; post-viral tablolarda sıktır.",
            "**Tanı (IOM 2015):** ≥ 6 ay süren işlev kaybı + PEM + dinlendirmeyen uyku + bilişsel bozukluk veya ortostatik intolerans.",
            "**Yönetim:** tempo ayarlama (enerji zarfı), uyku ve ortostatik semptomların tedavisi (sıvı-tuz, kompresyon), eşlik eden depresyon ve ağrının tedavisi. NICE 2021 kademeli egzersiz terapisini (GET) önermez."
          ]
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: yorgunlukta testler",
          text: "Güçlü kanıt: hemogram, ferritin (+CRP, gerekirse TSAT), TSH, glukoz/HbA1c, kreatinin/eGFR, karaciğer testleri, kalsiyum ve risk varsa B12, çölyak serolojisi; ilk basamakta yeterlidir ve tanıların çoğunu yakalar. Zayıf veya tartışmalı: “adrenal yorgunluk” tanınmış bir tanı değildir; tükürük kortizol panelleriyle konulamaz (doğru çerçeve HPA ekseni düzensizliğidir, Modül 9). İdrar organik asit ve ticari “mitokondri profilleri”nin standart değerlendirmesi normal olan yorgun hastada tedaviyi anlamlı biçimde yönlendirdiği gösterilmemiştir."
        },
        {
          type: "h",
          text: "Egzersiz: Mitokondri yapmanın en güçlü yolu"
        },
        {
          type: "p",
          text: "Ciddi nedenler dışlandıktan sonra, mitokondri sağlığı için kanıtı en güçlü müdahale **düzenli fiziksel aktivitedir**. Egzersiz sırasında kas hücresinde ATP harcanır, AMP artar ve **AMPK** adlı bir enerji sensörü devreye girer. Bu sensör ve egzersizle oluşan hafif ROS, **PGC-1alfa** adlı bir “ana düzenleyiciyi” aktive eder. PGC-1alfa, yeni mitokondri yapımını (**mitokondriyal biyogenez**) başlatır. Aynı zamanda hasarlı mitokondrilerin temizlenmesi (mitofaji) de hızlanır. Kısacası egzersiz hem fabrika sayısını artırır hem de eski makineleri yeniler."
        },
        {
          type: "h",
          text: "Bölge 2 ([[zone 2]]) nedir?"
        },
        {
          type: "p",
          text: "Son yıllarda çok popüler olan **bölge 2 antrenmanı**, konuşabildiğiniz ama şarkı söyleyemeyeceğiniz, burnunuzdan rahatça nefes almakta biraz zorlanmaya başladığınız orta yoğunlukta bir egzersizdir. Kabaca maksimum kalp hızının yaklaşık yüzde 60–70'ine karşılık gelir; ancak bu formüller kişiden kişiye çok değişir ve kalp hızını etkileyen ilaç (örneğin beta bloker) kullananlarda geçerli değildir. Bu yoğunlukta kaslar ağırlıklı olarak yağ yakar ve mitokondriler güçlü biçimde uyarılır. Tempolu yürüyüş, rahat bisiklet, yüzme ve hafif yokuş yürüyüşü iyi örneklerdir."
        },
        {
          type: "callout",
          tone: "evidence",
          title: "Kanıt düzeyi: Bölge 2 ve diğer egzersiz türleri",
          text: "Güçlü kanıt: Düzenli aerobik egzersiz mitokondri sayısını ve işlevini artırır; daha yüksek kardiyorespiratuvar zindelik (VO2max), gözlemsel çalışmalarda daha düşük ölüm riskiyle güçlü ve tutarlı biçimde ilişkilidir. Güçlü kanıt: Kuvvet antrenmanı kas kütlesini korur ve yaşlılıkta düşmeleri ve sarkopeniyi (kas kaybı) önlemede kritiktir. Zayıf veya tartışmalı: Bölge 2'nin diğer egzersiz türlerinden “özel” veya üstün olduğu iddiası. Yüksek yoğunluklu aralıklı antrenman (HIIT) da mitokondriyal biyogenezi güçlü biçimde uyarır. En iyi egzersiz, düzenli olarak yapabildiğiniz ve güvenli olandır."
        },
        {
          type: "h",
          text: "Uygulamada haftalık bir çerçeve"
        },
        {
          type: "p",
          text: "Genel hedef DSÖ önerisidir: haftada 150–300 dk orta veya 75–150 dk yüksek yoğunlukta aerobik aktivite, en az 2 gün kuvvet, yaşlılarda denge çalışması. Klinik pratikte bunu **FITT** (sıklık, yoğunluk, süre, tür) formatında yazılı reçeteye dönüştürmek uyumu artırır:"
        },
        {
          type: "steps",
          items: [
            {
              title: "Ön değerlendirme",
              text: "Bilinen kardiyovasküler, metabolik veya böbrek hastalığı olan ya da efor semptomu tarifleyen hasta, yoğun egzersizden önce değerlendirilir (ACSM ön katılım algoritması). Asemptomatik ve hafif-orta aktivite planlanan çoğu hastada rutin efor testi gerekmez."
            },
            {
              title: "Başlangıç dozu",
              text: "Hareketsiz hastada günde 10–15 dk yürüyüş; mümkünse yemek sonrası (glukoz piklerini düşürür, Modül 8). Hedef sayılabilir olmalı: adım sayısı veya dakika."
            },
            {
              title: "Aerobik taban",
              text: "Haftada 3–5 gün, 30–45 dk, konuşabilir tempoda (Borg 12–13). Haftalık artış hacimde yaklaşık %10."
            },
            {
              title: "Kuvvet",
              text: "Haftada 2–3 gün, büyük kas grupları, 8–12 tekrar, 1–3 set; yaşlıda sarkopeni ve düşme önlemede aerobikten daha önceliklidir."
            },
            {
              title: "Yoğunluk",
              text: "Uyum sağlanınca haftada 1–2 kez aralıklı çalışma (örneğin 4 × 4 dk zor, 3 dk hafif); kardiyak hastada kardiyak rehabilitasyon çerçevesinde."
            },
            {
              title: "İzlem ve PEM taraması",
              text: "Egzersizden 12–48 saat sonra başlayıp günler süren kötüleşme PEM'dir; bu hastada programı durdurup ME/KYS açısından değerlendirin ve tempo ayarlamaya geçin."
            }
          ]
        },
        {
          type: "case",
          title: "Kısa örnek",
          text: "58 yaşındaki bir kadın (kurgusal örnek), menopozdan sonra yorgunluk ve merdiven çıkarken nefes nefese kalma şikâyetiyle başvuruyor. Hekimi önce hemogram, ferritin, TSH ve HbA1c istiyor; ferritin düşük çıkıyor ve sindirim kanalı değerlendirmesinde kanayan küçük bir polip bulunup alınıyor. Demir tedavisi ve ardından kademeli bir yürüyüş programıyla enerjisi birkaç ay içinde belirgin düzeliyor. Bu örnekte “mitokondri takviyesi” ile başlanmış olsaydı, kanayan polip gözden kaçabilirdi."
        },
        {
          type: "reflect",
          text: "45 yaşında, kilolu, horlayan, iki antihipertansifle tansiyonu kontrol altına alınamayan bir erkek “yorgunum, vitamin yazar mısınız?” diyor. Hemogram, TSH ve HbA1c normal. Hangi iki taramayı aynı vizitte yaparsınız, hangi sonucu hangi sırayla ele alırsınız ve neden egzersiz reçetesi bu hastada üçüncü sıradadır?"
        }
      ],
      pearls: [
        "Laboratuvarı normal yorgunlukta en sık iki neden uyku ve duygudurum: STOP-BANG ve PHQ-2 her yorgunluk vizitinde.",
        "Dirençli hipertansiyon + horlama + yorgunluk = OSA'yı tanı koyulana kadar düşünün; CPAP hem enerjiyi hem tansiyonu iyileştirir.",
        "PEM varsa egzersiz reçetesi yazılmaz: ME/KYS'de kademeli egzersiz zarar verebilir; tempo ayarlama yaklaşımı esas alınır.",
        "Ayakta 10 dakikada nabız ≥ 30 artıyor, tansiyon düşmüyorsa POTS. Post-viral yorgunlukta yatak başı testle yakalanır.",
        "Yaşlıda kuvvet antrenmanı aerobikten önce gelir: sarkopeni ve düşme, yorgunluğun hem nedeni hem sonucudur.",
        "50 yaş üstü yeni baş ağrısı + yorgunluk + çene klodikasyonu: dev hücreli arterit, aynı gün ESR/CRP ve steroid kararı."
      ],
      quiz: [
        {
          q: "Egzersizin mitokondri sayısını artırmasındaki temel mekanizma hangisidir?",
          options: [
            "Egzersizin kan şekerini yükseltmesi",
            "AMPK ve egzersizle oluşan hafif ROS sinyallerinin PGC-1alfa'yı aktive ederek mitokondriyal biyogenezi başlatması",
            "Egzersizin vitamin üretmesi",
            "Egzersizin mitokondri DNA'sını silmesi"
          ],
          answer: 1,
          explain: "Enerji harcaması AMPK'yi, kısa süreli ROS artışı da uyumlu yanıtları tetikler. PGC-1alfa yeni mitokondri yapımının ana düzenleyicisidir. Bu nedenle yüksek doz antioksidanlar bu sinyali köreltebilir."
        },
        {
          q: "Kronik yorgunluk yakınmasıyla gelen 47 yaşında kadında hemogram, ferritin, TSH, HbA1c ve böbrek testleri normal. Sizce en olası tanıyı yakalayacak bir sonraki adım hangisidir?",
          options: [
            "İdrar organik asit testi",
            "PHQ-2/PHQ-9 ile duygudurum ve STOP-BANG/Epworth ile uyku taraması",
            "Tükürük kortizol paneli",
            "Saç mineral analizi"
          ],
          answer: 1,
          explain: "Laboratuvarı normal yorgunlukta en sık nedenler depresyon/anksiyete ve uyku bozukluklarıdır. Bu taramalar ucuz, doğrulanmış ve tedaviyi doğrudan değiştirir. Diğer seçeneklerin klinik geçerliliği kanıtlanmamıştır."
        },
        {
          q: "COVID-19'dan 8 ay sonra yorgunluk yakınması olan 31 yaşında kadına bir spor salonu kademeli egzersiz programı vermiş. Her yoğun günden sonra 2–3 gün yataktan çıkamıyor. En doğru yorum ve adım hangisidir?",
          options: [
            "Kondisyon kaybıdır; programın yoğunluğu artırılmalı",
            "Efor sonrası kötüleşme (PEM) tablosudur; kademeli egzersiz bırakılıp ME/KYS ve POTS açısından değerlendirme ve tempo ayarlama planlanmalı",
            "Psikolojiktir, görmezden gelinmeli",
            "Yüksek doz antioksidan eklenmeli"
          ],
          answer: 1,
          explain: "Gecikmeli başlayan ve günlerce süren kötüleşme PEM'in tanımıdır. NICE 2021 GET'i önermez; enerji zarfı içinde kalmak, ortostatik intoleransı tanımak ve tedavi etmek önceliklidir."
        },
        {
          q: "Beta bloker ve iki antihipertansif kullanan, horlayan, BKİ 33 olan taksi şoförünün yorgunluğunda en öncelikli tanısal adım hangisidir?",
          options: [
            "Bölge 2 egzersiz programı",
            "Uyku apnesi için uyku çalışması (poligrafi/polisomnografi)",
            "CoQ10 başlamak",
            "Yalnızca kilo vermesini önermek"
          ],
          answer: 1,
          explain: "Dirençli hipertansiyon, obezite ve horlama OSA olasılığını çok yükseltir. Mesleki sürücülükte gündüz uykululuğu trafik güvenliği sorunudur. Tanı konduğunda CPAP hem yorgunluğu hem kan basıncını iyileştirir."
        },
        {
          type: "order",
          q: "Kronik yorgunluk değerlendirmesinin sırasını kurun.",
          items: [
            "Kırmızı bayrakları sorgulamak",
            "İlaç ve madde listesini gözden geçirmek",
            "Temel laboratuvar paketini istemek",
            "Uyku ve duygudurum taraması yapmak",
            "PEM ve ortostatik intolerans taraması",
            "Yazılı egzersiz reçetesi (FITT)"
          ],
          explain: "Tehlikeli olan ilk, ucuz ve hızlı olan sonra gelir. Egzersiz en son yazılır; çünkü PEM varlığında zarar verebilir ve OSA, depresyon veya anemi düzeltilmeden uyum düşüktür."
        }
      ]
    }
  ],
  profiles: [
    {
      id: "m05-p1",
      title: "COVID sonrası yorgunluk: kademeli egzersiz neden işe yaramadı?",
      who: "31 yaşında kadın, bankada masa başı çalışan",
      tags: ["kadın", "30'lar", "masa başı", "post-viral", "PEM"],
      system: "Enerji",
      level: 2,
      complaint: "COVID-19'dan 8 ay sonra hâlâ işten eve gelince yığılıp kalıyor; ayakta durunca kalbi çarpıyor.",
      history: "Enfeksiyon öncesi haftada 3 gün koşuyormuş. Enfeksiyondan sonra yorgunluk, beyin sisi ve dinlendirmeyen uyku başlamış. Bir spor salonunda “kondisyon kaybı” denilerek haftalık %20 artırılan bir program verilmiş; her yoğun günden 24–36 saat sonra 2–3 gün süren çöküşler yaşamış ve programı bırakmış. Kendi başına NAD+ öncülü ve yüksek doz C vitamini kullanıyor. Uzun toplantılarda ayakta beklerken baş dönmesi tarifliyor. İşini evden sürdürmek için izin istiyor.",
      findings: [
        "Hemogram, ferritin (54 ng/mL), TSH, HbA1c, CRP, eGFR normal",
        "NASA yatma-ayakta testi: yatarken nabız 68, 10. dakikada 108/dk; tansiyon düşüşü yok",
        "DePaul PEM sorgusu: gecikmeli ve günlerce süren kötüleşme pozitif",
        "PHQ-9: 8 (hafif); intihar düşüncesi yok",
        "Epworth 7"
      ],
      redFlags: [
        "Önce dışla: miyokardit ve pulmoner emboli (efor göğüs ağrısı, istirahat dispnesi, senkop sorgusu negatif), anemi, hipotiroidi, depresyon"
      ],
      atm: {
        a: [
          "Yüksek performans beklentisi olan, aktif bir kişilik",
          "Kadın cinsiyet ve 30'lu yaşlar (ME/KYS risk profili)"
        ],
        t: ["SARS-CoV-2 enfeksiyonu"],
        m: [
          "Tekrarlayan aşırı yüklenme (boom-bust döngüsü)",
          "Ortostatik intolerans",
          "Bozulmuş uyku ve iş stresi"
        ]
      },
      priorities: [
        {
          title: "Kalp ve akciğer kırmızı bayraklarını sorgula",
          why: "Post-COVID'de miyokardit ve emboli egzersiz önerisinden önce dışlanır."
        },
        {
          title: "PEM varlığını belgele ve kademeli egzersizi durdur",
          why: "PEM varken yük artışı çöküş döngüsünü sürdürür; NICE 2021 GET'i önermez."
        },
        {
          title: "Ortostatik intoleransı tedavi et",
          why: "Sıvı 2–3 L, tuz artışı, kompresyon çorabı; POTS kontrolü günlük kapasiteyi en hızlı artıran adımdır."
        },
        {
          title: "Tempo ayarlamayı öğret ve işyeri uyarlaması planla",
          why: "Enerji zarfı içinde kalmak, kalp hızı izlemi ve evden çalışma çöküşleri azaltır."
        },
        {
          title: "Uyku ve duygudurumu ayrı ayrı izle",
          why: "Hafif depresif belirtiler ikincil olabilir ama tedavi edilebilir; uyku düzeni dinlendirmeyen uykuyu kısmen düzeltir."
        },
        {
          title: "Kanıtı zayıf takviyeleri sadeleştir",
          why: "NAD+ öncülü ve megadoz C vitamininin kanıtı yok; maliyet ve beklenti yükü azaltılır."
        }
      ],
      pearl: "Egzersizden 12–48 saat sonra başlayıp günlerce süren çöküş PEM'dir; bu hastaya egzersiz reçetesi değil tempo ayarlama yazılır.",
      pitfall: "Post-viral yorgunluğu kondisyon kaybı sanıp kademeli egzersizle zorlamak; hasta kötüleşir ve tedaviden kopar."
    },
    {
      id: "m05-p2",
      title: "Hasat sonrası kas ağrısı: statin, antibiyotik ve koyu idrar",
      who: "71 yaşında erkek, Konya'da buğday ve şeker pancarı çiftçisi",
      tags: ["erkek", "70'ler", "kırsal", "çiftçi", "statin", "acil sevk"],
      system: "Enerji",
      level: 2,
      complaint: "Üç gündür bacaklarında şiddetli ağrı ve güçsüzlük var, merdiven çıkamıyor, idrarı koyulaşmış.",
      history: "Altı yıldır simvastatin 40 mg ve hipertansiyon için amlodipin 10 mg kullanıyor. Bir hafta önce öksürük ve ateş nedeniyle klaritromisin 2 × 500 mg başlanmış. Aynı hafta tarlada organofosfatlı ilaçlama yapmış. Sıcakta az su içtiğini söylüyor. Yorgunluğu “yaşlılık ve hasat yorgunluğu” diye açıklıyor; oğlu “vitamin iğnesi” yaptırmak istiyor.",
      findings: [
        "Proksimal kaslarda belirgin hassasiyet ve güçsüzlük (kalça fleksiyonu 3/5)",
        "İdrar stribi: kan +++ ama mikroskopide eritrosit yok (miyoglobinüri)",
        "CK 18.400 U/L, kreatinin 1,9 mg/dL (bazal 0,9), potasyum 5,7 mmol/L",
        "Plazma kolinesteraz normal",
        "Miyozis, hipersalivasyon, fasikülasyon yok"
      ],
      redFlags: [
        "Rabdomiyoliz + akut böbrek hasarı + hiperkalemi: aynı gün acil servise sevk",
        "Organofosfat zehirlenmesini dışla (kolinesteraz, muskarinik bulgular)"
      ],
      atm: {
        a: [
          "İleri yaş, düşük kas kütlesi",
          "Simvastatin 40 mg + amlodipin (birlikte simvastatin için önerilen üst doz 20 mg)"
        ],
        t: ["Klaritromisin (güçlü CYP3A4 inhibitörü)", "Dehidratasyon ve ağır fiziksel iş"],
        m: [
          "Devam eden statin + makrolid",
          "Sıvı açığı ve miyoglobin yüküyle ilerleyen böbrek hasarı"
        ]
      },
      priorities: [
        {
          title: "Acile sevk et; statin ve klaritromisini kes",
          why: "CK > 10.000, kreatinin artışı ve hiperkalemi ölüm riski taşır; IV sıvı ve monitörizasyon gerekir."
        },
        {
          title: "Hiperkalemi için EKG",
          why: "Potasyum 5,7 ve böbrek hasarı aritmi riski yaratır."
        },
        {
          title: "Organofosfat zehirlenmesini dışla",
          why: "Pestisit maruziyeti olan çiftçide kas güçsüzlüğünün ayırıcı tanısıdır; tedavisi farklıdır."
        },
        {
          title: "İyileşme sonrası lipid tedavisini yeniden kur",
          why: "Simvastatine dönülmez; etkileşimi az bir statin (rosuvastatin/pravastatin) düşük dozla veya ezetimib ile risk yönetilir."
        },
        {
          title: "Hasta ve aile için ilaç etkileşim listesi hazırla",
          why: "Bundan sonraki her antibiyotik reçetesinde makrolid-statin etkileşimi hatırlatılmalıdır."
        }
      ],
      pearl: "Simvastatin + klaritromisin + sıcakta ağır iş: koyu idrar ve güçsüzlük rabdomiyolizdir, vitamin iğnesi değil acil servis gerekir.",
      pitfall: "Yaşlı çiftçinin kas ağrısını “hasat yorgunluğu” sayıp CK ölçmemek ve statini sürdürmek."
    },
    {
      id: "m05-p3",
      title: "Hemoglobin normal, ferritin 9: yoğun adet ve bırakılan demir",
      who: "23 yaşında kadın, kreş öğretmeni, 6 yıldır vejetaryen",
      tags: ["kadın", "20'ler", "vejetaryen", "menoraji", "uyum sorunu"],
      system: "Enerji / Taşıma",
      level: 2,
      complaint: "Sürekli yorgun, saçları dökülüyor, merdivende nefesi daralıyor; “kan değerlerim normal” diyor.",
      history: "Menarştan beri adetleri 7–8 gün sürüyor, ilk iki gün saatte bir ped değiştiriyor ve gece taşırıyor. Diş fırçalarken diş eti kanaması ve kolay morarma var; annesi de doğumda çok kanamış. Daha önce günde üç kez demir sülfat başlanmış, bulantı ve kabızlık nedeniyle ilk haftada bırakmış. Kahvaltıda ve yemekte bol çay içiyor. Bir yıl önceki hemogramı “normal” diye yorgunluğu kaygıya bağlanmış.",
      findings: [
        "Hb 12,4 g/dL, MCV 81 fL, RDW %15,8",
        "Ferritin 9 ng/mL, TSAT %8, CRP normal",
        "B12 310 pg/mL, TSH 1,9 mIU/L",
        "Doku transglutaminaz IgA negatif (total IgA normal)",
        "Kanama değerlendirme skoru yüksek; PT/aPTT normal"
      ],
      redFlags: [
        "Önce dışla: von Willebrand hastalığı ve diğer kanama bozuklukları (menarştan beri menoraji + mukozal kanama + aile öyküsü)"
      ],
      atm: {
        a: ["Olası kalıtsal kanama bozukluğu", "Vejetaryen beslenme (hem demiri yok)"],
        t: ["Menarş ile başlayan yoğun adet kanaması"],
        m: ["Süren menoraji", "Yemekle birlikte çay", "Yan etki nedeniyle bırakılan tedavi"]
      },
      priorities: [
        {
          title: "Kanama bozukluğu için hematolojiye yönlendir",
          why: "vWF antijen ve aktivitesi, faktör VIII; PT/aPTT normal olması vWD'yi dışlamaz."
        },
        {
          title: "Menorajiyi jinekolojiyle birlikte kontrol et",
          why: "Traneksamik asit veya hormonal tedavi kaybı durdurmadan demir depoları dolmaz."
        },
        {
          title: "Demiri gün aşırı tek doza çevir",
          why: "Hepsidin döngüsüne uygun dozlama emilimi artırır, yan etkiyi azaltır ve uyumu kurtarır."
        },
        {
          title: "Çayı demirden 1–2 saat ayır, vejetaryen demir kaynaklarını C vitaminiyle eşle",
          why: "Tanenler hem dışı demir emilimini belirgin düşürür."
        },
        {
          title: "8–12 haftada ferritin ve Hb'yi yeniden ölç",
          why: "Yanıt yoksa uyum, emilim ve süren kaybı yeniden ara; gerekirse IV demir."
        }
      ],
      pearl: "Menarştan beri yoğun adet + mukozal kanama + aile öyküsü: demirden önce von Willebrand'ı düşünün.",
      pitfall: "Normal hemoglobini “demir normal” diye yorumlamak; anemisiz demir eksikliği de yorgunluk ve saç dökülmesi yapar."
    },
    {
      id: "m05-p4",
      title: "Direksiyonda uyuklayan taksi şoförü: dirençli tansiyon ve yorgunluk",
      who: "48 yaşında erkek, İstanbul'da gece taksi şoförü",
      tags: ["erkek", "40'lar", "mesleki sürücü", "antihipertansif", "OSA"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "“Hep yorgunum, kırmızı ışıkta gözüm kapanıyor; bana güçlü bir vitamin yazın.”",
      history: "Günde 10–12 saat, gece çalışıyor. Amlodipin 10 mg, valsartan 160 mg ve hidroklorotiyazid 12,5 mg kullanmasına rağmen tansiyonu 150/95 civarında. Günde 5–6 bardak çay, 2 enerji içeceği ve 1 paket sigara. Eşi yüksek sesle horladığını ve uykuda nefesinin durduğunu söylüyor. Son ayda bir kez hafif kaza atlatmış. Sabahları baş ağrısıyla uyanıyor; gece 2–3 kez idrara kalkıyor.",
      findings: [
        "BKİ 34, boyun çevresi 44 cm",
        "STOP-BANG 7/8, Epworth 15",
        "Hemogram, TSH, HbA1c (%5,9), eGFR normal; potasyum 3,6 mmol/L",
        "Ev poligrafisi: AHİ 42/saat, en düşük SpO2 %78"
      ],
      redFlags: [
        "Araç kullanırken uyuklama: tanı ve tedavi tamamlanana kadar gece sürüşünün güvenliği konuşulmalı",
        "Dirençli hipertansiyonda primer aldosteronizm (aldosteron/renin oranı)"
      ],
      atm: {
        a: ["Obezite, erkek cinsiyet, kalın boyun", "Ailede hipertansiyon"],
        t: ["Gece çalışmaya geçiş ve kilo artışı"],
        m: [
          "Tedavi edilmemiş ağır OSA",
          "Sigara, enerji içeceği ile maskelenen uykululuk",
          "Hareketsiz çalışma"
        ]
      },
      priorities: [
        {
          title: "Ağır OSA'yı CPAP ile tedaviye başlat",
          why: "AHİ 42 ve kaza öyküsü: hem yaşam hem trafik güvenliği açısından en acil müdahale."
        },
        {
          title: "Uyumu ilk 4 haftada yakından izle",
          why: "CPAP uyumu ilk haftalarda belirlenir; maske sorunu erken çözülmezse tedavi terk edilir."
        },
        {
          title: "Dirençli hipertansiyon için aldosteron/renin oranı",
          why: "OSA ile primer aldosteronizm sık birlikte bulunur; spironolakton eklenmesi tansiyonu belirgin düşürür."
        },
        {
          title: "Sigara bırakma ve enerji içeceğini azaltma",
          why: "Sigara üst solunum yolu ödemini, kafein ise uyku bölünmesini artırır."
        },
        {
          title: "Kilo kaybı ve uyku penceresi",
          why: "%10 kilo kaybı AHİ'yi anlamlı düşürür; gündüz uykusu için karanlık ve sabit uyku penceresi."
        }
      ],
      pearl: "Üç ilaca rağmen yüksek tansiyon + horlama + yorgunluk: önce uyku çalışması, sonra dördüncü ilaç.",
      pitfall: "Mesleki sürücünün uykululuğunu vitamin ve kafeinle geçiştirmek; asıl risk direksiyonda."
    },
    {
      id: "m05-p5",
      title: "“Bedenim yorgun” diyen göçmen işçi: maskelenmiş depresyon",
      who: "38 yaşında erkek, Suriye'den 9 yıl önce göç etmiş inşaat işçisi",
      tags: ["erkek", "30'lar", "göç", "depresyon", "intihar riski"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "Sırt ağrısı ve bitkinlik; “gücüm kalmadı, belki kanım azdır.”",
      history: "Günlük yevmiyeyle çalışıyor, ailesine para gönderiyor. Son 6 ayda iki kez iş bulamamış. Uykuya dalmakta zorluk ve sabah 4'te uyanma var. İştahı azalmış, 4 kg vermiş. Kardeşini savaşta kaybetmiş; bundan bahsetmekten kaçınıyor. Başka bir merkezde D vitamini düşük bulunup 3 ay yüksek doz D vitamini verilmiş, yorgunluk değişmemiş. Tercüman olmadan muayene edilmiş. Alkol kullanmıyor.",
      findings: [
        "Hb 14,8 g/dL, ferritin 120 ng/mL, TSH 2,1, HbA1c %5,3",
        "25-OH D vitamini (tedavi sonrası) 38 ng/mL",
        "PHQ-9 (Arapça form, tercümanla): 18; 9. madde 1 puan",
        "Kilo kaybı 4 kg / 6 ay; lenfadenopati yok; muayene normal"
      ],
      redFlags: [
        "İntihar düşüncesi (PHQ-9 madde 9 pozitif): aynı vizitte risk değerlendirmesi",
        "Kilo kaybı nedeniyle tüberküloz ve malignite sorgusu (öksürük, ateş, gece terlemesi negatif)"
      ],
      atm: {
        a: ["Savaş travması ve kayıp", "Göç, dil engeli, sosyal destek kaybı"],
        t: ["İşsizlik dönemleri ve ekonomik baskı"],
        m: [
          "Sürekli ekonomik belirsizlik",
          "Uyku bozukluğu",
          "Ruh sağlığı hizmetine erişim güçlüğü ve damgalanma"
        ]
      },
      priorities: [
        {
          title: "İntihar riskini aynı vizitte değerlendir",
          why: "Madde 9 pozitifse plan, araç ve koruyucu etkenler sorulur; yüksek riskte acil psikiyatri."
        },
        {
          title: "Kilo kaybının organik nedenlerini dışla",
          why: "TB ve malignite, kalabalık koşullarda yaşayan göçmende akılda tutulur."
        },
        {
          title: "Depresyonu tanı olarak koy ve tedavi et",
          why: "Orta-ağır depresyonda psikoterapi ve/veya SSRI; travma odaklı terapiye erişim."
        },
        {
          title: "Profesyonel tercüman ve kültüre uygun dil kullan",
          why: "Bedensel ifade sık; tercümansız görüşme tanıyı kaçırır."
        },
        {
          title: "Sosyal hizmet ve ücretsiz kaynaklara bağla",
          why: "Ekonomik stresör sürerken tedavi yanıtı sınırlı kalır."
        },
        {
          title: "Gereksiz takviyeyi bırak",
          why: "D vitamini düzeltildi; yorgunluk sürüyorsa asıl neden başka yerdedir."
        }
      ],
      pearl: "Düzeltilmiş bir laboratuvar değerine rağmen süren yorgunluk, yanlış hedefe ateş edildiğinin işaretidir: duygudurumu sorun.",
      pitfall: "Bedensel yakınmayı laboratuvar avına çevirip depresyonu ve intihar riskini sormamak; dil engeli bunu kolaylaştırır."
    },
    {
      id: "m05-p6",
      title: "Meme kanseri sonrası yorgunluk: tamoksifen, paroksetin ve kalp",
      who: "52 yaşında kadın, meme kanseri tedavisinden 2 yıl sonra",
      tags: ["kadın", "50'ler", "kanser sonrası", "tamoksifen", "SSRI", "çok sistemli"],
      system: "Enerji / İletişim / Savunma",
      level: 3,
      complaint: "Tedavi bitti ama enerjim dönmedi; yürürken nefesim daralıyor, sıcak basmalarına dayanamıyorum.",
      history: "Sol meme kanseri için 4 kür doksorubisin-siklofosfamid, ardından taksan ve sol göğüs duvarına radyoterapi almış. Kemoterapiyle menopoza girmiş, 2 yıldır tamoksifen kullanıyor. Sıcak basmaları için 6 ay önce paroksetin 20 mg başlanmış. Son 3 ayda merdivende nefes darlığı ve akşamları ayak bileklerinde şişlik var. Kendi başına yüksek doz zerdeçal, yeşil çay ekstresi ve antioksidan karışımı kullanıyor. Nüksten çok korkuyor ve hareket etmekten kaçınıyor.",
      findings: [
        "NT-proBNP 680 pg/mL; EKG sinüs taşikardisi",
        "Ekokardiyografi: EF %44 (tedavi öncesi %62)",
        "TSH 6,8 mIU/L, sT4 alt sınırda",
        "Hb 12,6 g/dL, ferritin 40 ng/mL, ALT 58 U/L (önceden normal)",
        "PHQ-9: 11"
      ],
      redFlags: [
        "Antrasiklin kardiyotoksisitesi: kardiyo-onkoloji sevki",
        "Yeni kemik ağrısı, öksürük veya nörolojik bulgu nüks açısından sorgulanmalı"
      ],
      atm: {
        a: ["Antrasiklin ve göğüs radyoterapisi", "Erken, tedaviye bağlı menopoz"],
        t: ["Kemoterapi ve radyoterapi"],
        m: [
          "Kardiyomiyopati",
          "Hipotiroidi",
          "Tamoksifen etkinliğini azaltabilen etkileşim",
          "Hareketsizlik ve nüks korkusu",
          "Hepatotoksik olabilecek takviyeler"
        ]
      },
      priorities: [
        {
          title: "Kardiyo-onkolojiye sevk ve kalp yetmezliği tedavisi",
          why: "EF düşüşü ve yüksek NT-proBNP: erken tedavi ventrikül işlevini kısmen geri kazandırabilir."
        },
        {
          title: "Paroksetini onkoloğa bildir ve değiştir",
          why: "Güçlü CYP2D6 inhibitörü tamoksifenin aktif metaboliti endoksifeni düşürür; venlafaksin veya gabapentin seçilebilir."
        },
        {
          title: "Tiroid işlevini tamamla",
          why: "Göğüs/boyun radyoterapisi sonrası hipotiroidi sıktır; yorgunluğu, lipidleri ve kalbi etkiler."
        },
        {
          title: "Hepatotoksik takviyeleri kes",
          why: "Yeşil çay ekstresi ve yüksek doz zerdeçal ALT yüksekliğiyle ilişkili; antioksidanlar onkoloji ekibiyle planlanır."
        },
        {
          title: "Kardiyak durum stabilleşince denetimli egzersiz",
          why: "Kansere bağlı yorgunlukta en güçlü kanıtlı müdahale egzersizdir; kardiyak rehabilitasyon çerçevesinde."
        },
        {
          title: "Nüks korkusu ve depresyon için psiko-onkoloji",
          why: "Korku hareketsizliği, hareketsizlik yorgunluğu besler."
        }
      ],
      pearl: "Tamoksifen alan hastada paroksetin veya fluoksetin kullanmayın; sıcak basması için venlafaksin daha güvenli bir seçenektir.",
      pitfall: "Kanser sonrası yorgunluğu “kemoterapinin doğal sonucu” sayıp kardiyotoksisite, hipotiroidi ve ilaç etkileşimini aramamak."
    },
    {
      id: "m05-p7",
      title: "Kalp yetmezliği ve on bir ilaç: ferritin 150 ama demir eksik",
      who: "82 yaşında kadın, emekli terzi, kızıyla yaşıyor",
      tags: ["kadın", "80'ler", "emekli", "kalp yetmezliği", "polifarmasi", "yanıltıcı lab"],
      system: "Enerji / Taşıma",
      level: 3,
      complaint: "Evin içinde bile yoruluyor, sandalyeden kalkmakta zorlanıyor, son ayda iki kez düşmüş.",
      history: "EF'si düşük kalp yetmezliği (EF %35), AF, tip 2 diyabet, osteoartrit ve reflü tanıları var. İlaçları: furosemid 80 mg, spironolakton 25 mg, ramipril 5 mg, bisoprolol 5 mg, digoksin 0,25 mg, apiksaban, metformin 2 × 1000 mg, pantoprazol 40 mg (8 yıldır), zolpidem, kalsiyum-D vitamini; ağrı için arada eczaneden ibuprofen alıyor. Kızı yorgunluk için “kan yapıcı şurup ve vitamin” istiyor. İştahı azalmış, protein alımı düşük.",
      findings: [
        "Nabız 52/dk, ortostatik sistolik düşüş 24 mmHg",
        "Hb 12,1 g/dL, ferritin 150 ng/mL, TSAT %14",
        "Na 129, K 5,4 mmol/L, eGFR 38",
        "Digoksin 1,6 ng/mL; B12 190 pg/mL; Mg 1,6 mg/dL",
        "30 sn sandalyeden kalkma testi: 5 tekrar; kavrama gücü düşük"
      ],
      redFlags: [
        "Önce dışla: digoksin toksisitesi, bradikardi ve hiperkalemi (EKG)",
        "Düşmeler: antikoagülan kullandığı için kafa travması ve kırık sorgusu"
      ],
      atm: {
        a: ["İleri yaş, kalp yetmezliği, KBH evre 3b"],
        t: ["Polifarmasi ve eklenen NSAİİ"],
        m: [
          "Demir eksikliği",
          "Digoksin birikimi",
          "Hiponatremi, hiperkalemi, ortostatik hipotansiyon",
          "Sarkopeni ve düşük protein",
          "Uzun süreli PPI ve metformine bağlı B12 eksikliği",
          "Sedatif kullanımı"
        ]
      },
      priorities: [
        {
          title: "Bradikardi, digoksin ve potasyumu düzelt",
          why: "eGFR 38'de digoksin birikir (hedef < 1,0 ng/mL); bradikardi ve hiperkalemi düşmelerin ve yorgunluğun en tehlikeli nedenleridir."
        },
        {
          title: "İbuprofeni kes",
          why: "NSAİİ kalp yetmezliğini kötüleştirir, potasyumu ve böbrek hasarını artırır, antikoagülanla kanamayı artırır."
        },
        {
          title: "Demir eksikliğini HF tanımıyla değerlendir, IV demir planla",
          why: "Ferritin 100–299 + TSAT < %20 demir eksikliğidir; oral demir HF'de yetersiz, IV demir semptom ve kapasiteyi iyileştirir."
        },
        {
          title: "İlaçları STOPP/START ile sadeleştir",
          why: "Zolpidem düşme riski; metformin eGFR 30–45'te azaltılır; PPI endikasyonu sorgulanır."
        },
        {
          title: "B12 ve magnezyumu yerine koy",
          why: "Metformin + 8 yıllık PPI; Mg düşüklüğü aritmi ve digoksin toksisitesi riskini artırır."
        },
        {
          title: "Protein ve kuvvet odaklı rehabilitasyon",
          why: "Sarkopeni yorgunluğun ve düşmelerin ortak paydasıdır."
        }
      ],
      pearl: "Kalp yetmezliğinde ferritin 150 normal değildir: TSAT < %20 ise demir eksikliği vardır ve IV demir yarar sağlar.",
      pitfall: "Polifarmasi yaşlısına yorgunluk için on ikinci ürünü (vitamin, şurup) eklemek; çözüm çoğu zaman çıkarmaktır."
    },
    {
      id: "m05-p8",
      title: "Performansı düşen genç bisikletçi: aşırı antrenman mı, enerji açığı mı?",
      who: "22 yaşında erkek, üniversite öğrencisi, yarışmacı yol bisikletçisi",
      tags: ["erkek", "20'ler", "sporcu", "RED-S", "acil kardiyoloji"],
      system: "Enerji / İletişim",
      level: 2,
      complaint: "Üç aydır antrenmanlarda güç değerleri düşüyor, istirahat nabzı yükseldi, sürekli üşütüyor.",
      history: "Haftada 18–20 saat antrenman yapıyor; tırmanış performansı için 4 ayda 6 kg vermiş. Karbonhidratı azaltmış, akşamları aç yatıyor. Sınav dönemi nedeniyle gece 5–6 saat uyuyor. Libidosu azalmış, son ayda iki üst solunum yolu enfeksiyonu geçirmiş. İnternetten aldığı içeriğini bilmediği bir “performans karışımı” kullanıyor. Bir kez yoğun tırmanışta göğüs sıkışması ve baş dönmesi olmuş.",
      findings: [
        "İstirahat nabzı 62/dk (eskiden 46); BKİ 19,4",
        "Ferritin 22 ng/mL, Hb 14,1 g/dL",
        "Sabah total testosteron 270 ng/dL, LH düşük-normal; T3 düşük-normal",
        "Hesaplanan enerji erişilebilirliği yaklaşık 22 kcal/kg yağsız kütle/gün",
        "EKG: sol ventrikül hipertrofisi voltajı ve lateral derivasyonlarda derin T negatiflikleri"
      ],
      redFlags: [
        "Efor sırasında göğüs sıkışması + anormal EKG: hipertrofik kardiyomiyopati dışlanana kadar yarışma ve yoğun antrenman durdurulur, kardiyoloji sevki",
        "Etiketsiz takviyede uyarıcı veya anabolik madde (doping ve kardiyak risk)"
      ],
      atm: {
        a: ["Zayıflık odaklı spor kültürü", "Yüksek antrenman hacmi"],
        t: ["Bilinçli kilo verme ve karbonhidrat kısıtlaması", "Sınav stresi"],
        m: [
          "Düşük enerji erişilebilirliği",
          "Yetersiz uyku",
          "Demir eksikliği",
          "Bilinmeyen içerikli takviye"
        ]
      },
      priorities: [
        {
          title: "Kardiyolojik değerlendirme bitene kadar yoğun antrenmanı durdur",
          why: "Efor semptomu + anormal EKG gençte ani kardiyak ölümün önde gelen nedenini düşündürür."
        },
        {
          title: "Takviyeyi bırak ve içeriğini incele",
          why: "Uyarıcı içeren ürünler hem semptomu hem doping riskini açıklayabilir."
        },
        {
          title: "Enerji erişilebilirliğini düzelt",
          why: "Yaklaşık 45 kcal/kg yağsız kütle/gün hedefi; spor diyetisyeniyle karbonhidrat periyodizasyonu. Testosteron ve T3 baskılanması bununla geri döner."
        },
        {
          title: "Demir eksikliğini tedavi et",
          why: "Sporcuda ferritin < 30 performansı düşürür; hepsidin antrenmandan sonra yükseldiği için demir sabah ve gün aşırı verilir."
        },
        {
          title: "Uyku ve antrenman yükünü yeniden düzenle",
          why: "Sınav döneminde hacmi azaltmak ve 8 saat uyku toparlanmanın temelidir."
        }
      ],
      pearl: "Performans düşüşü + sık enfeksiyon + düşük libido erkek sporcuda da RED-S'tir; çözüm daha fazla takviye değil daha fazla enerji.",
      pitfall: "Sporcunun efor sırasındaki göğüs sıkışmasını “aşırı antrenman” deyip EKG ve kardiyak değerlendirmeyi atlamak."
    }
  ],
  caseStudy: {
    title: "Yorgunluğun ardındaki çoklu düğüm",
    patient: "54 yaşında kadın, muhasebeci (kurgusal vaka)",
    story: "Ayşe Hanım 54 yaşında, 30 yıldır muhasebeci. Bir yıldır “pilim bitmiş gibi” hissediyor; sabah dinlenmemiş uyanıyor, öğleden sonra uyukluyor, üçüncü kat merdivenlerinde nefesi daralıyor. Bir aydır CoQ10, B kompleks ve L-karnitin içeren pahalı bir karışım kullanıyor; değişiklik yok.\n\nİki yıl önce menopoza girmiş, son altı ayda 6 kg almış. Eşi çok horladığını ve nefesinin durduğunu söylüyor. Beş yıldır her gün PPI, üç yıldır atorvastatin 20 mg kullanıyor; son aylarda bacaklarda hafif ağrı var. Kendini “isteksiz” hissediyor. Neredeyse hiç egzersiz yapmıyor, akşam yemeği 21.30 civarında.\n\nDeğerlendirmede Hb 12,3 g/dL, ferritin 18 ng/mL (CRP normal), B12 228 pg/mL, TSH 6,1 mIU/L, sT4 normal, Mg 1,7 mg/dL, CK normal. STOP-BANG 5, PHQ-9 9.",
    questions: [
      {
        q: "Ayşe Hanım'ın yorgunluğuna katkıda bulunan etkenleri öncelik sırasıyla sıralayın.",
        answer: "Birinci: olası OSA (STOP-BANG 5, tanıklı apne, menopoz sonrası kilo artışı); uyku çalışması ilk istenecek testtir, tedavi edilmezse diğer müdahaleler sınırlı kalır. İkinci: anemisiz demir eksikliği (ferritin 18); postmenopozal kadında GİS kaybı araştırılır, PPI emilimi bozar. Üçüncü: gri bölgede B12 + uzun süreli PPI; MMA ile doğrulanır. Dördüncü: subklinik hipotiroidi (TSH 6,1); 6–12 haftada TSH ve anti-TPO tekrarlanır. TSH < 10'da rutin levotiroksinin kanıtı zayıftır; hipotiroidi statin kas yakınmasına da katkı yapar. Beşinci: hafif depresif belirtiler (PHQ-9 9); izlem ve davranışsal müdahale. Altıncı: hareketsizlik ve geç akşam yemeği; diğerleri ele alınırken başlatılacak yaşam tarzı hedefleri."
      },
      {
        q: "Kullandığı takviye karışımı neden fayda sağlamadı ve ne yapılmalı?",
        answer: "Karışım asıl sorunları (OSA, demir eksikliği, B12, tiroid, hareketsizlik) hedeflemiyor. Eksikliği gösterilmemiş kişide CoQ10, B kompleks ve karnitinin enerjiyi artırdığına dair kanıt zayıf; karnitin TMAO açısından da gereksiz. Karışım kesilir; yerine ölçülmüş eksikliklere yönelik, dozu ve süresi belirli tedavi (gün aşırı oral demir, MMA'ya göre B12) konur ve 8–12 haftada yeniden ölçülür. Asıl risk, takviyenin kanayan bir lezyonun tanısını geciktirmesidir."
      },
      {
        q: "Statin ve kas ağrısı nasıl yönetilmeli?",
        answer: "CK normal, güçsüzlük ve koyu idrar yok: ciddi miyopati değil. Önce düzeltilebilir nedenler: TSH yüksekliği (hipotiroidi miyopati riskini artırır), D vitamini, etkileşen ilaçlar. Nosebo payı hastayla açıkça konuşulur (SAMSON). Yakınma belirginse 2–4 hafta ara verilip düzelme izlenir, ardından düşük doz veya farklı statinle yeniden denenir. Kardiyovasküler risk statinsiz bırakılmaz; gerekirse ezetimib eklenir. CoQ10'un bu endikasyonda kanıtı tutarsızdır."
      },
      {
        q: "İlk üç ay için öncelikli plan nedir ve ekipte kim ne yapar?",
        answer: "Hafta 0: uyku çalışması, GİS kanama araştırması için gastroenteroloji sevki, MMA, TSH + anti-TPO tekrarı planı, takviye karışımının kesilmesi, PPI endikasyonunun gözden geçirilmesi ve azaltma denemesi. Hafta 2–4: OSA doğrulanırsa CPAP ve uyum izlemi; demir tedavisinin başlatılması. Paralel davranış hedefleri (sağlık koçu ve diyetisyen desteğiyle): akşam yemeğini 19.30'a çekmek, yemek sonrası 10–15 dk yürüyüş, haftada 2 gün kuvvet çalışması, demirden zengin ve çaydan ayrılmış öğünler. Hafta 12: ferritin, Hb, B12/MMA, TSH tekrarı; enerji ve uyku günlüğünün gözden geçirilmesi; PHQ-9 tekrarı."
      }
    ]
  },
  glossary: [
    {
      term: "ATP (adenozin trifosfat)",
      def: "Hücrenin enerji para birimi. Son fosfat bağının kopmasıyla enerji açığa çıkar; ADP'den sürekli yeniden üretilir."
    },
    {
      term: "Mitokondri",
      def: "Hücre içinde ATP'nin büyük kısmını üreten, iki zarlı, kendi DNA'sı olan organel. Apoptoz, kalsiyum dengesi ve hormon yapımında da görev alır."
    },
    {
      term: "Glikoliz",
      def: "Glukozun sitoplazmada, oksijen gerektirmeden iki pirüvata parçalanması; net 2 ATP ve 2 NADH sağlar."
    },
    {
      term: "Krebs döngüsü (sitrik asit döngüsü)",
      def: "Mitokondri matriksinde asetil-KoA'nın yakıldığı ve NADH ile FADH2'nin üretildiği döngüsel tepkimeler dizisi."
    },
    {
      term: "Elektron taşıma zinciri (ETZ)",
      def: "Mitokondri iç zarında, elektronları NADH ve FADH2'den oksijene aktaran ve bu sırada proton pompalayan protein kompleksleri dizisi."
    },
    {
      term: "Oksidatif fosforilasyon",
      def: "Proton gradyanının ATP sentaz aracılığıyla ATP üretimine dönüştürülmesi; ATP'nin büyük kısmı bu yolla üretilir."
    },
    {
      term: "NAD+ / NADH",
      def: "B3 vitamininden (niasin) türeyen elektron taşıyıcısı. NADH, elektron yüklü formudur."
    },
    {
      term: "Koenzim Q10 (ubikinon)",
      def: "Elektronları Kompleks I ve II'den Kompleks III'e taşıyan, vücutta mevalonat yolu üzerinden üretilen yağda çözünen molekül."
    },
    {
      term: "Reaktif oksijen türleri (ROS)",
      def: "Süperoksit, hidrojen peroksit gibi oksijen içeren reaktif moleküller. Fazlası hasar verir, az miktarı önemli sinyaller taşır."
    },
    {
      term: "Oksidatif stres",
      def: "ROS üretimi ile antioksidan savunma arasındaki dengenin ROS lehine bozulması."
    },
    {
      term: "Hormesis / mitohormesis",
      def: "Az miktarda ve kısa süreli bir stresin hücrede güçlendirici, uyumlu yanıt doğurması; egzersizin faydalarının temel mekanizmalarından biri."
    },
    {
      term: "Mitokondriyal biyogenez",
      def: "Yeni mitokondrilerin yapılması. Başta egzersiz olmak üzere AMPK ve PGC-1alfa sinyalleriyle uyarılır."
    },
    {
      term: "Ferritin",
      def: "Demir depolarını gösteren kan testi. Düşük değer demir eksikliğini gösterir; iltihap varlığında yanlış biçimde yüksek çıkabilir."
    },
    {
      term: "ME/KYS (ME/CFS)",
      def: "Miyaljik ensefalomiyelit / kronik yorgunluk sendromu. En az altı ay süren, işlevi belirgin düşüren yorgunluk ve efor sonrası kötüleşme ile karakterize ciddi bir hastalık."
    },
    {
      term: "Bölge 2 (zone 2) antrenmanı",
      def: "Konuşabildiğiniz ama şarkı söyleyemeyeceğiniz orta yoğunlukta aerobik egzersiz; yağ yakımını ve mitokondri uyumunu güçlü biçimde uyarır."
    }
  ]
});
