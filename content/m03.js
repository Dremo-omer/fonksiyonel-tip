window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  "id": "m03",
  "no": 3,
  "title": "Fonksiyonel Beslenmenin Temelleri",
  "subtitle": "Tabağınızdaki bilgi: makrolar, mikrolar, renkler ve kişiye özel beslenme",
  "scene": "plate",
  "objectives": [
    "Protein, yağ ve karbonhidrat hedeflerini yaş, böbrek fonksiyonu ve klinik duruma göre sayısal olarak belirleyebilmek",
    "D vitamini, B12, magnezyum, demir ve folat eksikliklerinde eşik değerleri, yanıltıcı laboratuvar sonuçlarını ve ilaç kaynaklı tükenmeyi tanımak",
    "Fitonutrientlerde besin dozu ile ekstre dozunun farkını ve etkileşim risklerini ayırt edebilmek",
    "Akdeniz diyeti kanıtlarını (PREDIMED, Lyon, CORDIOPREV) mutlak ve göreceli risk üzerinden yorumlayabilmek",
    "Eliminasyon diyetinden önce çölyak, alerji ve yeme bozukluğu taramasını doğru sırayla yapabilmek",
    "Gıda alerjisi, intolerans ve hassasiyeti ayırt etmek; IgG testlerinin neden önerilmediğini açıklayabilmek",
    "Vegan, bariatrik, gebe, sporcu, kırılgan yaşlı ve oruç tutan hastalarda beslenme önceliklerini sıralayabilmek"
  ],
  "lessons": [
    {
      "id": "m03-l1",
      "title": "Makrobesinler: Protein, Yağ ve Karbonhidratın Gerçek Hikâyesi",
      "minutes": 30,
      "scene": "plate",
      "sceneState": "standard",
      "sceneCaption": "Ne görüyorsunuz: Tipik bir “standart” tabak. Rafine karbonhidratın tabağın büyük kısmını kapladığına, sebzenin ve kaliteli proteinin ise az yer tuttuğuna dikkat edin. Ders sonunda bu tabağı nasıl dönüştüreceğimizi göreceğiz.",
      "blocks": [
        {
          "type": "p",
          "text": "Bu ders makrobesinleri klinik karar noktaları üzerinden ele alır: protein hedefinin g/kg ve öğün başına nasıl hesaplandığı ve böbrek fonksiyonuna göre nasıl değiştiği; yağ asidi profili ve omega-3 takviye çalışmalarının gerçekte ne gösterdiği; karbonhidratta miktardan çok matriks, lif ve glisemik yük. Besin yalnızca enerji değil, gen ifadesi ve mikrobiyom üzerinden **sinyal** de taşır (nutrigenomik); bu, Modül 1'deki “gıda bilgidir” ilkesinin klinik karşılığıdır."
        },
        {
          "type": "h",
          "text": "1. Protein: Vücudun yapı taşı"
        },
        {
          "type": "p",
          "text": "Proteinler, **amino asit** adı verilen küçük birimlerden oluşan zincirlerdir. Vücutta kullanılan 20 amino asidin 9 tanesi **esansiyeldir** (temel amino asit): Vücut bunları kendisi üretemez, mutlaka besinle alınmalıdır. Protein; kas, kemik matrisi, cilt (kolajen), saç, enzimler, hormonların bir kısmı (insülin gibi), bağışıklık sistemindeki antikorlar ve kanda taşıyıcı moleküller (albümin, hemoglobin) için gereklidir. Karaciğerin zararlı maddeleri etkisizleştirmesinde kullandığı glutatyon da üç amino asitten (sistein, glisin, glutamat) yapılır; bunu Modül 7'de ayrıntılı göreceğiz."
        },
        {
          "type": "p",
          "text": "Referans alım (RDA) **0,8 g/kg/gün**dür; sağlıklı genç erişkinde eksikliği önleyen minimumdur, optimal değil. PROT-AGE ve ESPEN önerileri 65 yaş üstünde **1,0–1,2 g/kg**, akut veya kronik hastalıkta **1,2–1,5 g/kg** hedefler. Yaşlı kasında **anabolik direnç** vardır: aynı protein dozu gençtekinden daha az kas protein sentezi uyarır; bu yüzden hem toplam miktar hem öğün başı doz yükselir. Kronik böbrek hastalığında (KBH) yön tersine döner: KDOQI 2020, diyalize girmeyen, metabolik olarak stabil evre 3–5 KBH'de **0,55–0,6 g/kg** (diyabetik KBH'de 0,6–0,8 g/kg) önerir; diyalize başlanınca gereksinim yeniden **1,0–1,2 g/kg**'a çıkar. Kırılgan yaşlı ve KBH'li hastada bu iki hedef çatışır; malnütrisyon riski çoğu zaman KBH ilerleme riskinden ağır basar ve karar nefroloji ile birlikte verilir."
        },
        {
          "type": "table",
          "head": [
            "Durum",
            "Protein hedefi",
            "70 kg için yaklaşık"
          ],
          "rows": [
            [
              "Sağlıklı erişkin (RDA, minimum)",
              "0,8 g/kg",
              "56 g"
            ],
            [
              "≥65 yaş, sarkopeni önleme",
              "1,0–1,2 g/kg",
              "70–84 g"
            ],
            [
              "Akut/kronik hastalık, cerrahi sonrası, düzenli direnç egzersizi",
              "1,2–1,5 g/kg (yanık, yoğun bakımda daha yüksek)",
              "84–105 g"
            ],
            [
              "KBH evre 3–5, diyaliz yok",
              "0,55–0,6 g/kg (diyabetik KBH: 0,6–0,8)",
              "40–56 g"
            ],
            [
              "Hemodiyaliz / periton diyalizi",
              "1,0–1,2 g/kg",
              "70–84 g"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Öğün başı eşik:** Kas protein sentezi öğün başına yaklaşık **25–30 g** yüksek kaliteli protein ya da yaklaşık **2,5–3 g lösin** ile platoya yaklaşır; yaşlıda bu eşik yaklaşık **0,4 g/kg/öğün**dür. Tipik Türk örüntüsü (kahvaltıda bir dilim peynir ve bol ekmek, akşam tek seferde yüksek protein) toplam hedefi tutsa bile iki öğünde eşiğin altında kalır. Bitkisel proteinler lösin ve lizinden daha fakirdir ve sindirilebilirlikleri (DIAAS) daha düşüktür; vegan yaşlıda toplam hedef yaklaşık %10–20 yukarı planlanır. Proteinin kas kütlesi ve gücü üzerindeki etkisi direnç egzersiziyle katlanır; egzersizsiz protein artışının güce etkisi sınırlıdır."
        },
        {
          "type": "list",
          "items": [
            "**Hayvansal kaynaklar:** Yumurta (1 yumurtada yaklaşık 6 g), balık (hamsi, sardalya, istavrit), tavuk, hindi, kırmızı et, yoğurt, süzme yoğurt, kefir, beyaz peynir, lor peyniri.",
            "**Bitkisel kaynaklar:** Kırmızı ve yeşil mercimek, nohut, kuru fasulye, barbunya, börülce, bakla, ceviz, fındık, kabak çekirdeği, bulgur ve tam tahıllar (az miktarda).",
            "**İpucu:** Bitkisel proteinler tek başına bazı esansiyel amino asitlerden fakir olabilir; ancak gün içinde baklagil ve tahılı birlikte yemek (örneğin mercimek çorbası ve bulgur pilavı) bu açığı kapatır. Aynı öğünde birleştirmek şart değildir."
          ]
        },
        {
          "type": "priority",
          "title": "Sarkopeni riski olan yaşlıda beslenme müdahale sırası",
          "items": [
            {
              "title": "İstemsiz kilo kaybının nedenini ara",
              "why": "Malignite, depresyon, diş/yutma sorunu ve iştah kesen ilaçlar (metformin, SSRI, digoksin) düzeltilmeden eklenen protein boşa gider."
            },
            {
              "title": "Enerji açığını kapat",
              "why": "Enerji yetersizken alınan protein yakıt olarak kullanılır; önce toplam kalori (≈30 kcal/kg) sağlanır."
            },
            {
              "title": "Toplam proteini 1,0–1,2 g/kg'a çıkar (eGFR'ye göre)",
              "why": "Kanıtı en tutarlı hedeftir; eGFR < 30'da hedef nefroloji ile bireysel belirlenir."
            },
            {
              "title": "Öğün başına 25–30 g'a yay",
              "why": "Anabolik direnç nedeniyle aynı toplam miktar eşit dağıtıldığında daha etkilidir."
            },
            {
              "title": "Direnç egzersizini ekle",
              "why": "Protein sinyali tek başına zayıftır; haftada 2–3 direnç seansı etkiyi belirgin artırır."
            },
            {
              "title": "Takviyeyi en sona bırak",
              "why": "[[Whey]], oral beslenme solüsyonu (ONS) veya kreatin yalnızca besinle hedef tutmuyorsa eklenir."
            }
          ]
        },
        {
          "type": "h",
          "text": "2. Yağlar: Düşman değil, bilgi taşıyıcısı"
        },
        {
          "type": "p",
          "text": "1980–90'ların “yağ düşmanlığı” döneminde insanlar yağı azaltıp yerine şeker ve rafine un koydu; sonuç beklenen sağlık iyileşmesi olmadı. Bugün biliyoruz ki önemli olan **yağın miktarından çok türüdür**. Yağlar hücre zarlarının (membran) ana bileşenidir; her hücrenizin zarı, yediğiniz yağların bir yansımasıdır. Ayrıca A, D, E ve K vitaminleri yağda çözünür ve emilmek için yağa ihtiyaç duyar. Beyin dokusunun önemli bir kısmı yağdan oluşur."
        },
        {
          "type": "table",
          "head": [
            "Yağ türü",
            "Başlıca kaynaklar",
            "Bilinenler"
          ],
          "rows": [
            [
              "Tekli doymamış (omega-9, oleik asit)",
              "Zeytinyağı, fındık, badem, avokado",
              "Akdeniz diyetinin temel yağı; kalp-damar sağlığıyla olumlu ilişkili"
            ],
            [
              "Çoklu doymamış omega-3 (EPA, DHA, ALA)",
              "Hamsi, sardalya, uskumru, somon (EPA/DHA); ceviz, keten tohumu, chia, semizotu (ALA)",
              "İltihap çözülmesinde rol alan moleküllerin öncüsü; beyin ve göz yapısında DHA önemli"
            ],
            [
              "Çoklu doymamış omega-6 (linoleik asit)",
              "Ayçiçek, mısır, soya yağları; birçok paketli gıda",
              "Esansiyel, ama modern beslenmede omega-3'e oranla çok fazla tüketiliyor"
            ],
            [
              "Doymuş yağ",
              "Tereyağı, kuyruk yağı, kırmızı et, tam yağlı süt ürünleri, hindistan cevizi yağı",
              "Ölçülü tüketim önerilir; kaynağına göre etkileri farklı, konu hâlâ tartışmalı"
            ],
            [
              "Trans yağ (endüstriyel)",
              "Kısmi hidrojenize yağlar, bazı margarinler, hazır hamur işleri",
              "Açıkça zararlı; mümkün olduğunca sıfıra indirilmeli"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Omega-6 / omega-3 dengesi:** Her iki yağ asidi de esansiyeldir, yani dışarıdan alınmalıdır. Ancak omega-6'dan türeyen moleküllerin bir kısmı iltihabı başlatmada, omega-3'ten türeyen moleküllerin bir kısmı (resolvinler, protektinler) ise iltihabı **sonlandırmada** görev alır. Geleneksel beslenmelerde bu oranın yaklaşık 1:1 ile 4:1 arasında olduğu, modern Batı tipi beslenmede ise 15:1 veya daha yüksek düzeylere çıktığı tahmin edilmektedir. Bu kesin bir hedef sayı değil, bir yön göstergesidir: **Daha çok balık ve ceviz, daha az ayçiçek yağıyla kızartılmış ve paketli ürün.**"
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Omega-3 takviyesi: Çalışmalar neden çelişiyor?",
          "text": "**Güçlü kanıt:** Balık tüketimi gözlemsel çalışmalarda koroner olaylarla tutarlı biçimde ters ilişkilidir. **Karışık kanıt:** [[REDUCE-IT]]'te (statin altında trigliseridi yüksek, KVH'li veya yüksek riskli hasta) 4 g/gün ikosapent etil majör kardiyak olayları yaklaşık %25 azalttı; ancak plasebo olarak kullanılan mineral yağın LDL ve CRP'yi yükseltmiş olması etkiyi büyütmüş olabilir. EPA+DHA karışımı kullanan [[STRENGTH]]'te fayda yoktu; birincil önlemde 1 g/gün kullanan VITAL de birincil sonlanımda fayda göstermedi. **Güvenlik:** Meta-analizlerde >1 g/gün dozlarda atriyal fibrilasyon riski doza bağlı artar. Pratik çıkarım: Sağlıklı kişide önce tabakta balık; yüksek doz takviye yalnızca hipertrigliseridemi + yüksek KVH riski gibi dar bir endikasyonda."
        },
        {
          "type": "p",
          "text": "ALA'nın EPA'ya dönüşümü düşüktür (çoğu kaynakta yaklaşık %5–10), DHA'ya dönüşümü daha da düşüktür (çoğunlukla %1–5'in altında) ve yüksek omega-6 alımı dönüşümü ayrıca baskılar. Bu yüzden vegan ve balık yemeyen hastada keten tohumu ve ceviz DHA gereksinimini karşılamaz; mikroalg kaynaklı DHA/EPA mantıklı seçenektir. Gebelik ve emzirmede DHA gereksinimi artar; kılavuzların çoğu günde en az ≈200 mg DHA önerir."
        },
        {
          "type": "h",
          "text": "3. Karbonhidratlar ve lif: Kalite her şeydir"
        },
        {
          "type": "p",
          "text": "Glisemik yanıtı belirleyen yalnızca karbonhidratın türü değil **matriksidir**: Mercimekteki nişasta lif, protein ve hücre duvarı içinde paketlidir ve yavaş emilir; şekerli içecekteki serbest şeker dakikalar içinde portal dolaşıma geçer. Klinikte glisemik indeksten çok porsiyonu da hesaba katan **glisemik yük** anlamlıdır. Sıvı fruktoz (meyve suyu, şekerli içecek) karaciğerde de novo lipogenezin en güçlü diyet uyaranıdır; MASLD ve hipertrigliseridemide ilk hedeftir (Modül 7 ve 8)."
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "Basit şekerler",
              "text": "Glikoz, fruktoz, sakaroz (çay şekeri). Meyvede lif ve su ile birlikte gelir; sorunlu olan eklenmiş şekerdir. Dünya Sağlık Örgütü, eklenmiş (serbest) şekerin günlük enerjinin yüzde 10'unun altında, mümkünse yüzde 5'in altında tutulmasını önerir."
            },
            {
              "title": "Rafine nişastalar",
              "text": "Beyaz ekmek, beyaz pirinç, simit, poğaça, makarna. Lif ve mikrobesinlerin çoğu işleme sırasında kaybolmuştur; kan şekerini hızlı yükseltir."
            },
            {
              "title": "Tam tahıllar ve baklagiller",
              "text": "Bulgur, yulaf, karabuğday, tam buğday, çavdar; mercimek, nohut, fasulye. Lif, B vitaminleri, magnezyum ve bitkisel protein içerir."
            },
            {
              "title": "Lif (posa)",
              "text": "İnsan enzimlerinin sindiremediği karbonhidratlar. Çözünür lif (yulaf, baklagil, elma) kolesterolü ve kan şekerini düzenlemeye yardım eder; çözünmez lif (kepek, sebze kabukları) dışkı hacmini artırır. Bazı lifler kalın bağırsak bakterileri tarafından fermente edilerek bütirat gibi koruyucu kısa zincirli yağ asitlerine dönüşür (Modül 4)."
            }
          ]
        },
        {
          "type": "p",
          "text": "Yetişkinler için önerilen lif miktarı çoğu kılavuzda **günde yaklaşık 25–30 gram** veya daha fazladır; ancak toplumların büyük kısmı bunun epey altında tüketir. Lifi birden artırmak gaz ve şişkinlik yapabilir; bu yüzden birkaç hafta içinde **yavaş yavaş** artırmak ve bol su içmek gerekir."
        },
        {
          "type": "scene",
          "scene": "plate",
          "state": "healthy",
          "caption": "Şimdi aynı tabağın dönüşmüş hâline bakın: Sebzeler yarıyı kaplıyor, protein ve tam tahıl dengeli. Modeli çevirerek renk çeşitliliğine dikkat edin."
        }
      ],
      "quiz": [
        {
          "q": "72 yaşındaki 60 kg bir kadın için kas korunması açısından en mantıklı protein yaklaşımı hangisidir (böbrek hastalığı yoksa)?",
          "options": [
            "Günde yaklaşık 30 g, tamamı akşam yemeğinde",
            "Günde yaklaşık 60–72 g, üç öğüne yayılmış",
            "Protein önemli değil, kalori yeterliyse yeter",
            "Günde 200 g protein tozu"
          ],
          "answer": 1,
          "explain": "İleri yaşta yaklaşık 1,0–1,2 g/kg önerilir; 60 kg için 60–72 g eder. Kas proteini sentezi her öğünde yeterli protein alındığında daha iyi uyarıldığı için üç öğüne yaymak avantajlıdır. Böbrek hastalığında hedef eGFR'ye göre değişir (bkz. tablo)."
        },
        {
          "q": "68 yaşında, eGFR 24 mL/dk/1,73 m², diyaliz almayan, metabolik olarak stabil diyabetik KBH hastası kas kaybından korktuğu için günde 1,5 g/kg protein almak istiyor. En uygun yanıt hangisidir?",
          "options": [
            "Yaşlı olduğu için 1,5 g/kg uygundur",
            "KDOQI'ye göre diyabetik KBH'de yaklaşık 0,6–0,8 g/kg hedeflenir; malnütrisyon riski nefroloji ve diyetisyenle birlikte izlenir",
            "Protein tamamen kesilmelidir",
            "Yalnızca bitkisel protein seçerse miktar önemsizdir"
          ],
          "answer": 1,
          "explain": "Diyaliz öncesi ileri KBH'de yüksek protein glomerüler hiperfiltrasyonu ve üremik yükü artırır. KDOQI 2020 diyabetik KBH için 0,6–0,8 g/kg önerir. Ancak yaşlı hastada aşırı kısıtlama sarkopeni ve malnütrisyonu hızlandırabilir; hedef bireyseldir ve vücut kompozisyonu, albümin ve iştah izlenir. Bitkisel protein asit yükünü azaltsa da miktar yine önemlidir."
        },
        {
          "q": "Statin kullanan, TG 280 mg/dL ve koroner arter hastalığı olan 61 yaşında bir erkekte omega-3 hakkında en doğru bilgi hangisidir?",
          "options": [
            "Her tür balık yağı kapsülü 1 g/gün eşdeğer kardiyak koruma sağlar",
            "REDUCE-IT'te yüksek doz ikosapent etil olayları azalttı; ancak plasebo seçimi tartışmalıdır ve AF riski izlenmelidir",
            "Omega-3 statinle birlikte kontrendikedir",
            "Keten tohumu aynı etkiyi gösterir"
          ],
          "answer": 1,
          "explain": "REDUCE-IT tam olarak bu profili çalıştı. Etki büyüklüğü mineral yağ plasebosu nedeniyle tartışılır; farklı form ve dozlarla yapılan STRENGTH ve VITAL fayda göstermedi. Yüksek dozda AF ve hafif kanama riski bilinir. ALA'nın EPA'ya dönüşümü bu dozlara yaklaşmaz."
        },
        {
          "type": "order",
          "q": "Son 6 ayda 4 kg istemsiz kilo kaybeden, kavrama gücü düşük 79 yaşında bir kadında beslenme müdahalesini doğru sıraya koyun.",
          "items": [
            "Kilo kaybının nedenini araştır (malignite, depresyon, diş, ilaç)",
            "Toplam enerji açığını kapat",
            "Proteini 1,0–1,2 g/kg'a çıkar ve öğünlere yay",
            "Direnç egzersizi programı ekle",
            "Besinle hedef tutmazsa whey veya ONS ekle"
          ],
          "explain": "İstemsiz kilo kaybı önce bir tanı sorunudur. Enerji yetersizken protein yakıt olarak kullanılır. Protein hedefi kanıtlıdır ama kas gücüne etkisi egzersizle ortaya çıkar. Takviye, besin stratejisi tükendiğinde gelir."
        }
      ],
      "pearls": [
        "Yaşlıda protein hedefi 1,0–1,2 g/kg ve öğün başı 25–30 g; tek akşam öğününe yığılan protein kası korumaz.",
        "KBH evre 3–5'te protein 0,55–0,6 g/kg; diyalize başlayınca hedef tersine döner: 1,0–1,2 g/kg.",
        "Vegan hastada keten tohumu DHA'nın yerini tutmaz; dönüşüm çoğunlukla %5'in altında, mikroalg DHA düşünün.",
        "Omega-3 >1 g/gün kullanan hastada çarpıntı varsa önce atriyal fibrilasyonu düşünün; risk doza bağlı artar.",
        "Direnç egzersizi olmadan protein artışı kas gücünü belirgin artırmaz: önce egzersiz reçetesi, sonra protein tozu.",
        "Sıvı fruktoz karaciğer yağlanmasının en güçlü diyet tetikleyicisidir: MASLD'de ilk kesilecek şey meyve suyu ve şekerli içecek."
      ]
    },
    {
      "id": "m03-l2",
      "title": "Mikrobesinler ve Sık Görülen Eksiklikler",
      "minutes": 35,
      "scene": "cell",
      "sceneState": "overview",
      "sceneCaption": "Ne görüyorsunuz: Bir insan hücresi. Mitokondri, çekirdek ve hücre zarı; vitamin ve minerallerin “iş başında” olduğu yerlerdir. Örneğin magnezyum mitokondrideki enerji üretiminde, folat ve B12 çekirdekteki DNA yapımında görev alır.",
      "blocks": [
        {
          "type": "p",
          "text": "Mikrobesin eksikliklerinin klinikteki zorluğu, nonspesifik başlamaları (yorgunluk, parestezi, kramp, saç dökülmesi, depresif duygudurum) ve serum düzeylerinin doku durumunu her zaman yansıtmamasıdır. Bu ders beş sık eksikliği eşik değerler, yanıltıcı laboratuvar sonuçları ve ilaç kaynaklı tükenme üzerinden ele alır. Tanı, risk grubunda hedefli testle konur; rastgele “vitamin paneli” düşük öncelikli ve yanlış yönlendiren bulgular üretir."
        },
        {
          "type": "h",
          "text": "D vitamini: Aslında bir hormon"
        },
        {
          "type": "p",
          "text": "D vitamini, güneşin UVB ışınları cilde çarptığında deride üretilir; karaciğerde 25(OH)D'ye, böbrekte aktif biçimi olan kalsitriole dönüşür. Kalsiyum emilimi, kemik sağlığı, kas gücü ve bağışıklık sisteminin düzenlenmesinde görev alır. Türkiye güneşli bir ülke olmasına rağmen D vitamini düşüklüğü, özellikle kapalı giyinen, ev içinde çok vakit geçiren, ileri yaştaki ve koyu tenli kişilerde ve kış aylarında oldukça yaygındır. Yaşla birlikte deride D vitamini üretme kapasitesi de azalır."
        },
        {
          "type": "p",
          "text": "25(OH)D eşiği tartışmalıdır: IOM/NAM < 20 ng/mL'yi eksiklik sayarken [[Endocrine Society]]'nin 2011 kılavuzu 30 ng/mL hedefliyordu. **[[Endocrine Society]] 2024** kılavuzu bu yaklaşımı değiştirdi: Sağlıklı, 75 yaş altı erişkinde **rutin 25(OH)D taraması önerilmez** ve belirli bir hedef düzey tanımlanmaz; ampirik D vitamini 1–18 yaş, 75 yaş üstü, gebelik ve yüksek riskli prediyabette önerilir. Ölçümün anlamlı olduğu durumlar: malabsorpsiyon (çölyak, bariatrik cerrahi), osteoporoz/osteomalazi, KBH, hiperparatiroidi, antiepileptik veya uzun süreli glukokortikoid kullanımı. “Optimal 60–80 ng/mL” gibi fonksiyonel aralıklar konsensüs değildir."
        },
        {
          "type": "list",
          "items": [
            "**Kaynak:** Besinle yeterli D almak zordur (yağlı balık, yumurta sarısı). Kapalı giyinen, ev içinde yaşayan, koyu tenli ve ileri yaştaki hastada cilt sentezi belirgin azalır.",
            "**Çalışılan dozlar:** Önleme amaçlı günlük 800–2000 IU sık çalışılmıştır; eksiklik tedavisinde kısa süreli daha yüksek dozlar kullanılır. Yıllık tek mega doz (ör. 500.000 IU) yaşlılarda düşme ve kırığı artırmıştır; **günlük veya haftalık doz, büyük bolusa tercih edilir.**",
            "**Toksisite:** Genellikle 25(OH)D > 150 ng/mL ile ilişkilidir: hiperkalsemi, poliüri, nefrolitiyazis. Granülomatöz hastalıkta (sarkoidoz, tüberküloz) ve lenfomada düşük dozla bile hiperkalsemi gelişebilir."
          ]
        },
        {
          "type": "h",
          "text": "B12 vitamini (kobalamin)"
        },
        {
          "type": "p",
          "text": "B12, sinir sisteminin sağlığı, kırmızı kan hücresi yapımı ve metilasyon (Modül 7'de göreceğimiz kimyasal “etiketleme” süreci) için gereklidir. B12'nin emilimi karmaşık bir yolculuktur: Midede asitle proteinden ayrılır, mideden salgılanan **intrinsik faktör** ile birleşir ve ince bağırsağın son kısmında (ileum) emilir. Bu zincirin herhangi bir halkası bozulursa eksiklik gelişir."
        },
        {
          "type": "table",
          "head": [
            "Risk grubu",
            "Neden?"
          ],
          "rows": [
            [
              "Vegan ve uzun süre katı vejetaryen beslenenler",
              "B12 neredeyse yalnızca hayvansal besinlerde bulunur"
            ],
            [
              "İleri yaş",
              "Mide asidi ve intrinsik faktör yapımı azalabilir (atrofik gastrit)"
            ],
            [
              "Uzun süre mide koruyucu (PPI) kullananlar",
              "Mide asidi azalınca B12 proteinden ayrılamaz"
            ],
            [
              "Metformin kullanan diyabet hastaları",
              "Uzun süreli kullanımda B12 emilimi azalabilir; düzenli takip önerilir"
            ],
            [
              "Pernisiyöz anemi, mide/bağırsak ameliyatı, çölyak, Crohn",
              "İntrinsik faktör eksikliği veya ileum emilim bozukluğu"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Eşikler ve tuzaklar:** Serum B12 < 200 pg/mL (≈148 pmol/L) eksikliği destekler; **200–350 pg/mL gri bölgedir** ve burada **metilmalonik asit (MMA)** (> 0,4 µmol/L) ve homosistein (> 15 µmol/L) fonksiyonel eksikliği gösterir. MMA böbrek yetmezliğinde, homosistein ise folat/B6 eksikliği, hipotiroidi ve KBH'de de yükselir. Yüksek folat alımı (zenginleştirilmiş gıda, takviye) **anemiyi düzeltirken nörolojik hasarın ilerlemesine izin verebilir**: Makrositoz olmadan da B12 eksikliği olur. Nörolojik bulgu (propriosepsiyon kaybı, ataksi, bilişsel gerileme) varsa tedavi geciktirilmez. Oral yüksek doz (1000–2000 µg/gün) pasif difüzyonla emilir ve pernisiyöz anemide bile hematolojik yanıtta IM ile benzer bulunmuştur; ağır nörolojik tabloda parenteral başlangıç tercih edilir."
        },
        {
          "type": "table",
          "head": [
            "İlaç",
            "Etkilenen besin",
            "Klinik eylem"
          ],
          "rows": [
            [
              "PPI (uzun süreli)",
              "B12, magnezyum, demir, kalsiyum",
              "Endikasyonu gözden geçir; B12 ve Mg'u periyodik bak; hipomagnezemi dirençli hipokalemi/hipokalsemi yapar"
            ],
            [
              "Metformin",
              "B12 (kullanım süresiyle artan risk)",
              "ADA: uzun süreli kullanımda periyodik B12; nöropati “diyabetik” sanılabilir"
            ],
            [
              "[[Loop]] ve tiyazid diüretikler",
              "Mg, K (tiyazid: ayrıca çinko; [[loop]]: tiamin)",
              "Kalp yetersizliğinde Mg ve tiamin düşüklüğünü düşün"
            ],
            [
              "Enzim indükleyici antiepileptikler (fenitoin, karbamazepin, fenobarbital)",
              "D vitamini, folat",
              "D yıkımı hızlanır; kemik sağlığı izlenir"
            ],
            [
              "Glukokortikoidler (≥3 ay)",
              "Kalsiyum, D vitamini; kemik kaybı",
              "Kemik koruma protokolü uygulanır"
            ],
            [
              "Kombine oral kontraseptif",
              "Folat, B6; serum B12 yalancı düşük olabilir",
              "Taşıyıcı proteinler değişir; düşük B12'yi MMA ile doğrula"
            ],
            [
              "Metotreksat",
              "Folat (bilinçli antagonizma)",
              "Haftalık folik asit yan etkiyi azaltır; şema romatoloji ile belirlenir"
            ]
          ]
        },
        {
          "type": "h",
          "text": "Magnezyum: 300'den fazla enzimin yardımcısı"
        },
        {
          "type": "p",
          "text": "Magnezyum, enerji üretimi (ATP aslında vücutta magnezyumla bağlı hâlde çalışır), kas gevşemesi, sinir iletimi, kan şekeri düzenlenmesi ve kemik yapısında rol oynar. Vücuttaki magnezyumun yalnızca çok küçük bir kısmı kandadır; bu yüzden **serum magnezyum testi normal çıksa bile** dokulardaki durum hakkında sınırlı bilgi verir. Bu, tıpta bilinen bir kısıtlılıktır."
        },
        {
          "type": "list",
          "items": [
            "**Eksiklik riskini artıranlar:** İşlenmiş gıdadan zengin beslenme, alkol, bazı idrar söktürücüler (diüretikler), uzun süreli PPI kullanımı, kontrolsüz diyabet, kronik ishal.",
            "**Olası belirtiler:** Kas krampları, göz seğirmesi, çarpıntı, uyku kalitesinde azalma, kabızlık, huzursuzluk.",
            "**Türk mutfağından kaynaklar:** Kabak çekirdeği, badem, fındık, ceviz, ıspanak, pazı, semizotu, kuru fasulye, nohut, bulgur, tam buğday ekmeği, bitter çikolata, muz."
          ]
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "Böbrek ve magnezyum; magnezyum ve potasyum",
          "text": "eGFR < 30 mL/dk'da magnezyum takviyesi hipermagnezemiye (hipotansiyon, bradikardi, derin tendon reflekslerinde kayıp) yol açabilir; takviyeden önce eGFR bakılır. Öte yandan hipomagnezemi düzeltilmeden **hipokalemi ve hipokalsemi dirençli** kalır (renal K kaybı sürer, PTH salınımı bozulur): Dirençli hipokalemide önce Mg düzeltilir."
        },
        {
          "type": "h",
          "text": "Demir: Az da çok da zararlı"
        },
        {
          "type": "p",
          "text": "Demir eksikliği dünyada en sık besin eksikliğidir. **Ferritin < 15 ng/mL** depoların boşaldığını kesin gösterir; **< 30 ng/mL** eksikliği güçlü biçimde destekler. Ferritin bir akut faz reaktanıdır: İnflamasyon, enfeksiyon, MASLD, alkol ve malignitede yükselir; bu durumlarda ferritin < 100 ng/mL ve **transferrin satürasyonu (TSAT) < %20** eksikliği düşündürür. KBH ve kalp yetersizliğinde daha yüksek eşikler kullanılır. Aneminin yokluğu eksikliği dışlamaz: Yorgunluk, huzursuz bacak, saç dökülmesi ve pika (buz yeme) anemi gelişmeden başlayabilir."
        },
        {
          "type": "p",
          "text": "Besinlerdeki demir iki biçimdedir. **Hem demir** (et, ciğer, balık) daha kolay emilir. **Hem olmayan demir** (mercimek, nohut, ıspanak, kuru kayısı, pekmez) daha zor emilir ve yanında yenen besinlerden çok etkilenir. C vitamini (limon, maydanoz, biber, domates) emilimi artırırken **çay ve kahvedeki tanenler**, kalsiyum ve bazı lifler azaltır."
        },
        {
          "type": "callout",
          "tone": "tip",
          "title": "Türk sofrasına özel ipucu",
          "text": "Yemekle birlikte ya da hemen ardından demlik çay içmek, özellikle bitkisel kaynaklı demirin emilimini belirgin biçimde azaltabilir. Demir eksikliği olan biri için çayı yemekten en az bir saat sonraya almak, mercimek çorbasına bol limon sıkmak ve yanına maydanozlu salata koymak basit ama etkili adımlardır. Pekmez demir içerir, ancak sanıldığı kadar mucizevi bir kaynak değildir."
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "Açıklanamayan demir eksikliği bir tanı değil, bulgudur",
          "text": "Erkekte ve menopoz sonrası kadında demir eksikliği anemisi, aksi kanıtlanana kadar gastrointestinal kan kaybıdır (kolorektal ve mide kanseri dahil); kılavuzlar (ör. BSG 2021) çölyak serolojisi ve **üst + alt endoskopi** önerir. Demir başlamak bu araştırmayı geciktirmemelidir. Tersine, hemokromatozda (TSAT > %45 ve yüksek ferritin) demir takviyesi organ hasarını hızlandırır; “yorgunluk” için körlemesine demir verilmez."
        },
        {
          "type": "priority",
          "title": "Demir eksikliği anemisinde iş akışı",
          "items": [
            {
              "title": "Kırmızı bayrakları sorgula",
              "why": "Melena, rektal kanama, kilo kaybı, disfaji, ileri yaş: endoskopi yolu hızlandırılır."
            },
            {
              "title": "Tanıyı doğrula: ferritin + CRP + TSAT",
              "why": "Ferritin inflamasyonda yanıltır; CRP yüksekse eşik 100 ng/mL'ye çıkar."
            },
            {
              "title": "Çölyak serolojisi (tTG-IgA + total IgA)",
              "why": "Oral demire dirençli anemide en sık atlanan emilim nedenidir."
            },
            {
              "title": "Kaynağı bul: menoraji, GİS kaybı, diyet",
              "why": "Erkek ve menopoz sonrası kadında üst + alt endoskopi standarttır."
            },
            {
              "title": "Oral demiri gün aşırı, aç karnına, çaydan uzak ver",
              "why": "Tek doz hepsidini 24–48 saat yükseltir; gün aşırı dozda fraksiyonel emilim artar, yan etki azalır."
            },
            {
              "title": "4 hafta sonra yanıtı ölç",
              "why": "Hb'de ≥1 g/dL artış yoksa uyum, emilim veya süren kayıp araştırılır; IV demir düşünülür."
            }
          ]
        },
        {
          "type": "h",
          "text": "Folat (B9)"
        },
        {
          "type": "p",
          "text": "Folat, DNA yapımı ve onarımı, hücre bölünmesi ve metilasyon için gereklidir. Adı Latince “folium” (yaprak) kelimesinden gelir; yeşil yapraklı sebzeler en iyi kaynaklardır. Gebelikten önce ve erken gebelikte yeterli folat, bebekte nöral tüp defektleri riskini belirgin şekilde azaltır; bu nedenle gebelik planlayan kadınlara folik asit önerilmesi güçlü kanıta dayanan standart bir uygulamadır."
        },
        {
          "type": "list",
          "items": [
            "**Kaynaklar:** Ispanak, roka, maydanoz, dereotu, marul, brokoli, kuşkonmaz, mercimek, nohut, kuru fasulye, portakal, ciğer.",
            "**Pişirme kaybı:** Folat ısıya duyarlıdır; sebzelerin bir kısmını çiğ (salata) veya kısa sürede pişirilmiş hâlde tüketmek faydalıdır.",
            "**MTHFR notu:** MTHFR gen varyantları toplumda çok yaygındır. Bazı kaynaklar bunu büyük bir sağlık sorunu gibi sunar; oysa çoğu kişide klinik önemi sınırlıdır ve rutin genetik test ana akım kılavuzlarca önerilmez. Konuya Modül 7'de döneceğiz."
          ]
        },
        {
          "type": "bars",
          "title": "Bazı besinlerin yaklaşık demir içeriği (100 g, göreceli karşılaştırma)",
          "items": [
            {
              "label": "Kabak çekirdeği",
              "value": 85,
              "note": "Hem olmayan demir; ayrıca magnezyum ve çinko"
            },
            {
              "label": "Kuru mercimek (pişmemiş)",
              "value": 70,
              "note": "Hem olmayan demir; C vitaminiyle birlikte yiyin"
            },
            {
              "label": "Dana/kuzu ciğeri",
              "value": 70,
              "note": "Hem demir, çok iyi emilir; türe göre değişir. A vitamini de çok yüksektir, ölçülü tüketilmeli"
            },
            {
              "label": "Ispanak (çiğ)",
              "value": 27,
              "note": "Oksalat emilimi azaltır; “demir deposu” ünü abartılıdır"
            },
            {
              "label": "Kırmızı et",
              "value": 25,
              "note": "Hem demir, iyi emilir"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Beş yıldır pantoprazol, üç yıldır metformin kullanan 68 yaşında bir kadında ayaklarda yanma ve gece bacak krampları var. İlk istenecek en verimli tetkikler hangileridir?",
          "options": [
            "Saç mineral analizi",
            "B12 (gerekirse MMA) ve serum magnezyum",
            "IgG gıda paneli",
            "Yalnızca HbA1c"
          ],
          "answer": 1,
          "explain": "Uzun süreli PPI hem B12 hem Mg emilimini, metformin B12 emilimini azaltır. Yanma nöropatiyi, kramplar hipomagnezemiyi düşündürür. Bu iki ucuz test bulguyu çoğu zaman açıklar; saç analizi ve IgG paneli validasyonsuzdur."
        },
        {
          "q": "Menopoz sonrası 63 yaşında bir kadında Hb 10,4 g/dL, MCV 74 fL, ferritin 7 ng/mL. Sindirim şikâyeti yok. En doğru sonraki adım hangisidir?",
          "options": [
            "Oral demir başlayıp 3 ay sonra kontrol etmek",
            "Pekmez ve kırmızı et önermek",
            "Çölyak serolojisi ile birlikte üst ve alt endoskopi için yönlendirmek; demir tedavisi paralel başlayabilir",
            "Ferritin düşük olduğuna göre ek araştırma gerekmez"
          ],
          "answer": 2,
          "explain": "Menopoz sonrası demir eksikliği anemisi, aksi kanıtlanana kadar GİS kan kaybıdır; asemptomatik kolorektal kanser önemli bir nedendir. Demir başlanabilir ama araştırmanın yerini tutmaz."
        },
        {
          "q": "Furosemid ve omeprazol kullanan 74 yaşında bir erkekte K 3,0 mmol/L; iki haftalık oral potasyuma rağmen düzelmiyor. Gözden kaçan en olası etken hangisidir?",
          "options": [
            "Aşırı muz tüketimi",
            "Hipomagnezemi",
            "D vitamini fazlalığı",
            "Laktoz intoleransı"
          ],
          "answer": 1,
          "explain": "Mg eksikliğinde renal K kaybı sürer; Mg düzeltilmeden K tutunmaz. Uzun süreli PPI ve loop diüretik birlikte hipomagnezeminin klasik nedenidir. Serum Mg sınırda olsa bile şüphe yüksekse replasman düşünülür; önce eGFR kontrol edilir."
        },
        {
          "q": "Vejetaryen 45 yaşında bir kadında serum B12 290 pg/mL, folat yüksek, Hb normal; ayaklarda uyuşma var. Sonraki adım hangisidir?",
          "options": [
            "B12 normaldir, başka neden aranır",
            "MMA (ve homosistein) ile fonksiyonel B12 eksikliği değerlendirilir",
            "Folat dozu artırılır",
            "B12 bir yıl sonra tekrar ölçülür"
          ],
          "answer": 1,
          "explain": "200–350 pg/mL gri bölgedir. Yüksek folat hematolojik bulguları maskeleyebilir; normal Hb eksikliği dışlamaz. MMA yüksekse tedavi başlanır; nörolojik bulgu varken gecikilmez."
        },
        {
          "type": "order",
          "q": "Oral demire 8 haftada yanıt vermeyen (Hb değişmemiş) 34 yaşında bir kadında değerlendirmeyi sıralayın.",
          "items": [
            "Uyumu ve alım şeklini sorgula (çay, kalsiyum, PPI, günde çok doz)",
            "Süren kayıp kaynağını değerlendir (menoraji, GİS kanama)",
            "Çölyak serolojisi, H. pylori ve otoimmün gastrit açısından değerlendir",
            "Emilim sorunu doğrulanırsa IV demir planla"
          ],
          "explain": "Yanıtsızlığın en sık nedeni uyumsuzluk ve yanlış alım şeklidir; sonra süren kayıp; sonra emilim bozukluğu. IV demir, neden anlaşıldıktan sonra etkili bir seçenektir."
        }
      ],
      "pearls": [
        "Ferritin < 30 ng/mL eksikliği güçlü destekler; CRP yüksekse ferritin 100'e kadar eksikliği gizleyebilir, TSAT'a bakın.",
        "Metformin + PPI kullanan diyabetlide ayakta yanma: “diyabetik nöropati” demeden önce B12 ve MMA.",
        "Dirençli hipokalemi veya hipokalsemi: önce magnezyumu düzeltin, yoksa potasyum ve kalsiyum tutunmaz.",
        "Serum B12 200–350 pg/mL gri bölgedir, karar MMA ile verilir. Yüksek folat anemiyi düzeltir, nöropatiyi düzeltmez.",
        "Oral demir gün aşırı: hepsidin bir gün yüksek kalır; gün aşırı dozda emilim artar, bulantı azalır.",
        "Sağlıklı 75 yaş altı erişkinde rutin D vitamini taraması önerilmez ([[Endocrine Society]] 2024); yıllık mega doz düşmeyi artırır."
      ]
    },
    {
      "id": "m03-l3",
      "title": "Fitonutrientler ve “Gökkuşağı Gibi Beslenme”",
      "minutes": 25,
      "scene": "plate",
      "sceneState": "healthy",
      "sceneCaption": "Ne görüyorsunuz: Renk açısından zengin bir tabak. Her renk, farklı fitonutrient ailelerini temsil eder. Modeli döndürüp kaç farklı renk saydığınızı not edin.",
      "blocks": [
        {
          "type": "p",
          "text": "Fitonutrientler bitkilerin savunma metabolitleridir (polifenoller, karotenoidler, glukozinolatlar, organosülfür bileşikler). Esansiyel değildirler; eksiklikleri klasik bir hastalık yapmaz. Klinik önemleri iki yönlüdür: **Besin dozunda** kronik hastalık riskindeki azalmayla tutarlı biçimde ilişkilidirler; **ekstre dozunda** ise ilaç gibi davranır, etkileşim, hepatotoksisite ve paradoksal zarar üretebilirler. Bu ders bu iki dozu birbirinden ayırmayı öğretir."
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "Hormesis: Antioksidan değil, sinyal",
          "text": "Polifenollerin çoğu plazmada doğrudan antioksidan etki yaratacak konsantrasyona ulaşmaz. Etkileri daha çok düşük dozda “hafif stres” sinyali vererek Nrf2 gibi savunma yollarını açmalarıyla açıklanır (hormesis). Bu yüzden “daha fazla antioksidan = daha iyi” mantığı yanlıştır; yüksek doz C ve E vitamini takviyesinin egzersize bağlı insülin duyarlılığı adaptasyonunu körelttiği küçük çalışmalarda gösterilmiştir."
        },
        {
          "type": "h",
          "text": "Mekanizma: Fitonutrientler vücutta ne yapar?"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "Sinyal yollarını etkilemek",
              "text": "Örneğin brokolideki sülforafan, hücre içinde Nrf2 adı verilen bir “ana anahtarı” açar. Nrf2 açıldığında hücre, glutatyon yapımı ve detoksifikasyon enzimleri gibi onlarca koruyucu geni çalıştırır."
            },
            {
              "title": "İltihap yollarını yatıştırmak",
              "text": "Bazı polifenoller, iltihabı başlatan NF-kB gibi sinyal yollarını baskılayabilir. Bu etkiler çoğunlukla hücre ve hayvan çalışmalarında gösterilmiştir; insandaki etki büyüklüğü daha az kesindir."
            },
            {
              "title": "Bağırsak bakterileriyle iş birliği",
              "text": "Polifenollerin büyük kısmı ince bağırsakta emilmez, kalın bağırsağa ulaşır. Orada bakteriler tarafından daha küçük, emilebilir ve aktif maddelere dönüştürülür. Aynı zamanda faydalı bakterilerin çoğalmasını destekleyebilirler."
            },
            {
              "title": "Damar sağlığı",
              "text": "Kakao flavanolleri ve bazı polifenoller damar iç yüzeyinde nitrik oksit üretimini destekleyerek damar esnekliğine katkıda bulunabilir."
            }
          ]
        },
        {
          "type": "h",
          "text": "Renk renk fitonutrient haritası"
        },
        {
          "type": "table",
          "head": [
            "Renk",
            "Örnek fitonutrientler",
            "Türk mutfağından örnekler"
          ],
          "rows": [
            [
              "Kırmızı",
              "Likopen, antosiyaninler",
              "Domates (pişmiş domateste likopen daha iyi emilir), kırmızı biber, karpuz, nar, kırmızı pancar"
            ],
            [
              "Turuncu-Sarı",
              "Beta-karoten, beta-kriptoksantin, kurkumin",
              "Havuç, balkabağı, kayısı, portakal, mandalina, zerdeçal"
            ],
            [
              "Yeşil",
              "Klorofil, lutein, glukozinolatlar (sülforafan), kateşinler",
              "Ispanak, pazı, brokoli, lahana, roka, semizotu, maydanoz, yeşil çay"
            ],
            [
              "Mavi-Mor-Siyah",
              "Antosiyaninler, resveratrol",
              "Siyah üzüm, kara dut, böğürtlen, mor lahana, patlıcan kabuğu, siyah zeytin"
            ],
            [
              "Beyaz-Krem-Kahverengi",
              "Allisin, kuersetin, lignanlar",
              "Sarımsak, soğan, pırasa, karnabahar, mantar, keten tohumu, ceviz, baklagiller"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Fitonutrientlerin bir kısmı yağda çözünür (likopen, beta-karoten, lutein). Bu yüzden domatesli bir salataya zeytinyağı eklemek ya da domatesi zeytinyağıyla pişirmek emilimi artırır. Geleneksel zeytinyağlı yemeklerimiz bu açıdan son derece akıllıca kurgulanmıştır."
        },
        {
          "type": "callout",
          "tone": "tip",
          "title": "Sarımsak ve brokoli için “bekletme” kuralı",
          "text": "Sarımsağı ezdikten veya doğradıktan sonra pişirmeden önce yaklaşık 10 dakika bekletmek, allisin oluşumunu sağlayan enzimin çalışmasına zaman tanır. Benzer şekilde brokoli ve lahanayı doğrayıp birkaç dakika bekletmek ve aşırı pişirmemek, sülforafan oluşumunu destekler. Bu küçük alışkanlıkların etkisi laboratuvarda gösterilmiştir; günlük yaşamdaki büyüklüğü kesin değildir ama zararı yoktur."
        },
        {
          "type": "scene",
          "scene": "microbiome",
          "state": "diverse",
          "caption": "Çeşitli bir bağırsak bakteri topluluğu. Farklı renk ve şekillerdeki bakteriler, farklı lif ve polifenolleri “yiyerek” farklı faydalı maddeler üretir. Bitki çeşitliliği arttıkça bu topluluk da zenginleşme eğilimindedir."
        },
        {
          "type": "h",
          "text": "Çeşitlilik neden önemli?"
        },
        {
          "type": "p",
          "text": "Tek bir “süper gıda” yoktur. Her bitki farklı bir fitonutrient karışımı içerir ve bu maddeler birbirleriyle etkileşerek çalışır. Bağırsak mikrobiyomu üzerine yapılan büyük bir gözlemsel çalışmada ([[American Gut Project]]), haftada 30 veya daha fazla farklı bitki türü tüketen kişilerin bağırsak bakterisi çeşitliliğinin, 10 veya daha azını tüketenlere göre daha yüksek olduğu bildirilmiştir. Bu bir neden-sonuç kanıtı değildir, ama pratik ve ulaşılabilir bir hedef sunar: Sebze, meyve, baklagil, tahıl, kuruyemiş, tohum, ot ve baharatların her biri sayılır."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Kanıt düzeyi: Bütün besin mi, takviye mi?",
          "text": "**Güçlü kanıt:** Sebze ve meyvesi bol beslenme düzenleri, kalp-damar hastalığı ve genel ölüm riskinde azalma ile tutarlı biçimde ilişkilidir. **Zayıf veya tartışmalı kanıt:** İzole fitonutrient veya antioksidan takviyeleri için aynı fayda gösterilememiştir. Hatta bazı büyük çalışmalarda yüksek doz beta-karoten takviyesi, sigara içenlerde akciğer kanseri riskini artırmıştır. Bu önemli bir derstir: Besinin içindeki madde, hap içindeki yüksek dozla aynı etkiyi göstermeyebilir."
        },
        {
          "type": "table",
          "head": [
            "Bileşik",
            "Besindeki tipik maruziyet",
            "Ekstre/takviye dozunda bilinen risk"
          ],
          "rows": [
            [
              "Yeşil çay kateşinleri (EGCG)",
              "Bir fincan çayda yaklaşık 50–100 mg",
              "EFSA: ≥800 mg/gün EGCG ile transaminaz yüksekliği; aç karnına ekstreyle hepatit vakaları"
            ],
            [
              "Kurkumin",
              "Yemekte baharat: düşük doz, zayıf emilim",
              "Piperinli/yüksek biyoyararlanımlı formlarla ilaç kaynaklı hepatit vakaları; varfarin ve antiplateletlerle kanama riski"
            ],
            [
              "Beta-karoten",
              "Havuç, balkabağı: güvenli",
              "20–30 mg/gün takviye sigara içenlerde akciğer kanserini artırdı (ATBC, CARET)"
            ],
            [
              "Soya izoflavonları",
              "Geleneksel soya tüketimi",
              "Yüksek doz ekstre levotiroksin emilimini azaltabilir; hormon duyarlı kanserde tartışmalı"
            ],
            [
              "Glukozinolatlar (turpgiller)",
              "Pişmiş lahana, brokoli: tiroide klinik etkisi yok",
              "Çok yüksek miktarda çiğ tüketim + iyot eksikliğinde teorik guatrojenik etki"
            ]
          ]
        },
        {
          "type": "priority",
          "title": "Fitonutrient önerisinde klinik sıra",
          "items": [
            {
              "title": "Bitki çeşitliliğini ölç",
              "why": "Haftalık farklı bitki sayısı hızlı ve tekrarlanabilir bir başlangıç ölçüsüdür; pratik hedef ≈30."
            },
            {
              "title": "Bütün besinle renk ve çeşit artır",
              "why": "Güçlü kanıt besin örüntüsü içindir; maliyetsiz ve etkileşimsizdir."
            },
            {
              "title": "Hazırlama tekniğini düzelt",
              "why": "Yağla pişirme (karotenoidler) ve doğra-beklet (allisin, sülforafan) biyoyararlanımı belirgin artırır."
            },
            {
              "title": "İlaç listesini etkileşim için tara",
              "why": "Varfarin, levotiroksin, kemoterapi ve immünsüpresif kullananlarda ekstreler gerçek risk taşır (Modül 7)."
            },
            {
              "title": "Ekstreyi yalnızca spesifik endikasyonda düşün",
              "why": "Kanıtı olan dar alanlar (ör. diz osteoartritinde kurkumin) dışında ekstre, besinin yerini tutmaz."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Sülforafanın vücuttaki etkisi en iyi hangi ifadeyle açıklanır?",
          "options": [
            "Doğrudan tüm toksinleri yakalayıp idrarla atar",
            "Nrf2 adlı hücre içi anahtarı açarak koruyucu enzim genlerinin çalışmasını artırır",
            "Hiçbir etkisi yoktur",
            "Yalnızca rengi nedeniyle faydalıdır"
          ],
          "answer": 1,
          "explain": "Sülforafan bir sinyal molekülü gibi davranır; Nrf2 yolunu aktive ederek glutatyon ve faz II enzimleri gibi koruyucu sistemlerin yapımını artırır. Bu, hormesis kavramının güzel bir örneğidir."
        },
        {
          "q": "Antioksidan takviyeleri konusunda kanıt ne söyler?",
          "options": [
            "Sebze-meyve yemekle aynı faydayı garanti eder",
            "Bazı büyük çalışmalarda fayda gösterilememiş, hatta yüksek doz beta-karoten sigara içenlerde akciğer kanseri riskini artırmıştır",
            "Ne kadar yüksek doz o kadar iyi",
            "Takviyeler her zaman bütün besinden üstündür"
          ],
          "answer": 1,
          "explain": "Bütün besinlerdeki fitonutrientler bir arada ve düşük dozlarda bulunur. İzole yüksek dozlar farklı, hatta ters etki gösterebilir."
        },
        {
          "q": "ALT 186 U/L ile gelen 44 yaşında bir kadın, kilo vermek için 3 aydır aç karnına yeşil çay ekstresi kapsülü kullanıyor. Alkol yok, viral belirteçler negatif. En doğru yaklaşım hangisidir?",
          "options": [
            "Basit yağlanmadır; ürüne devam edilir",
            "EGCG kaynaklı karaciğer hasarı olasıdır; ürün kesilir ve enzimler izlenir",
            "Demlenmiş çay da ömür boyu yasaklanmalıdır",
            "Karaciğer detoks kürü başlanmalıdır"
          ],
          "answer": 1,
          "explain": "Konsantre EGCG, özellikle aç karnına ve yüksek dozda, ilaç kaynaklı karaciğer hasarının bilinen nedenidir. Ürün kesilir, enzimler normale dönene kadar izlenir. Normal miktarda demlenmiş çay aynı riski taşımaz."
        },
        {
          "q": "Levotiroksin kullanan bir hasta her sabah ilacıyla birlikte yüksek doz soya izoflavon kapsülü almaya başlamış; TSH 1,8'den 6,4 mIU/L'ye çıkmış. En olası açıklama hangisidir?",
          "options": [
            "Hashimoto aniden ilerlemiştir",
            "İzoflavon ekstresi levotiroksin emilimini azaltmış olabilir; zamanlama ayrılmalı, ürün gözden geçirilmelidir",
            "Soya tiroid hormonu içerir",
            "Kesin laboratuvar hatasıdır"
          ],
          "answer": 1,
          "explain": "Soya ürünleri, kalsiyum, demir, kahve ve PPI levotiroksin emilimini azaltabilir. Doz artırmadan önce emilimi bozan etkenler sorgulanır; ilacın aç karnına ve diğerlerinden ayrı alınması çoğu zaman sorunu çözer."
        }
      ],
      "pearls": [
        "Besin dozunda koruyucu olan polifenol, ekstre dozunda ilaçtır: ≥800 mg/gün EGCG transaminazları yükseltir.",
        "Sigara içene beta-karoten takviyesi verilmez: ATBC ve CARET'te akciğer kanseri arttı.",
        "Yüksek doz antioksidan egzersiz adaptasyonunu köreltebilir; fayda sinyalden gelir, radikal süpürmekten değil.",
        "Haftada ≈30 farklı bitki mikrobiyom çeşitliliğiyle ilişkili pratik bir hedeftir; baharat ve otlar da sayılır.",
        "Domatesi zeytinyağıyla pişirin, sarımsağı ezip 10 dakika bekletin: maliyetsiz biyoyararlanım artışı.",
        "Transaminazı yüksek hastaya sorun: Yeşil çay ekstresi, zerdeçal kapsülü, ashwagandha veya zayıflama ürünü kullanıyor mu?"
      ]
    },
    {
      "id": "m03-l4",
      "title": "Akdeniz Diyeti ve Antiinflamatuvar Beslenme",
      "minutes": 30,
      "scene": "plate",
      "sceneState": "healthy",
      "sceneCaption": "Ne görüyorsunuz: Akdeniz tipi bir tabak. Zeytinyağının, sebzelerin, baklagillerin ve balığın merkezde olduğuna; kırmızı et ve şekerin ise kenarda kaldığına dikkat edin.",
      "blocks": [
        {
          "type": "p",
          "text": "Akdeniz diyeti, sert klinik sonlanım gösteren randomize kontrollü veriye sahip az sayıdaki beslenme örüntüsünden biridir. Türk mutfağının zeytinyağlı, baklagilli, yoğurtlu ve otlu geleneği bu örüntüyle büyük ölçüde örtüşür; hastaya “yeni bir diyet” değil, “anneannenin mutfağı” olarak sunulduğunda uyum artar."
        },
        {
          "type": "h",
          "text": "Akdeniz diyetinin bileşenleri"
        },
        {
          "type": "table",
          "head": [
            "Sıklık",
            "Besin grupları",
            "Türk mutfağı karşılığı"
          ],
          "rows": [
            [
              "Her gün, bol",
              "Sebze, meyve, tam tahıl, baklagil, zeytinyağı, kuruyemiş, otlar ve baharatlar",
              "Zeytinyağlı taze fasulye, enginar, bulgur pilavı, cacık, çoban salatası, ceviz"
            ],
            [
              "Haftada en az 2 kez",
              "Balık ve deniz ürünleri",
              "Hamsi, sardalya, istavrit, levrek, çipura"
            ],
            [
              "Ölçülü (günlük veya haftalık)",
              "Yoğurt, peynir, yumurta, kümes hayvanları",
              "Ev yoğurdu, beyaz peynir, menemen"
            ],
            [
              "Seyrek",
              "Kırmızı et, tatlılar, işlenmiş et",
              "Kırmızı et haftada birkaç kez veya daha az; sucuk, salam seyrek"
            ]
          ]
        },
        {
          "type": "h",
          "text": "Kanıtlar: PREDIMED ve diğer çalışmalar"
        },
        {
          "type": "p",
          "text": "**PREDIMED** İspanya'da, kalp hastalığı olmayan ama yüksek riskli (tip 2 diyabet veya ≥3 risk faktörü) yaklaşık 7.400 kişiyi üç kola ayırdı: (1) Akdeniz diyeti + sızma zeytinyağı (hane başına haftada ≈1 litre; kişi başı ≈4 yemek kaşığı/gün), (2) Akdeniz diyeti + günde 30 g karışık kuruyemiş (ceviz, fındık, badem), (3) düşük yağlı diyet önerisi. **Kalori kısıtlaması ve kilo verme hedefi yoktu.** Yaklaşık 5 yıllık izlemde miyokard enfarktüsü, inme ve kardiyovasküler ölümden oluşan birleşik sonlanım iki Akdeniz kolunda **göreceli olarak ≈%30 daha az** görüldü. Mutlak fark yaklaşık %1 civarındadır; yani bu düzeyde riskli yaklaşık 100 kişinin 5 yıl bu örüntüyle beslenmesi bir majör olayı önler. Hastaya hem göreceli hem mutlak etkiyi söylemek, beklentiyi gerçekçi tutar."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Dürüst not: PREDIMED'in geri çekilip yeniden yayımlanması",
          "text": "PREDIMED ilk olarak 2013'te yayımlandı. 2018'de, bazı merkezlerde randomizasyon (rastgele gruplara ayırma) usulüne tam uyulmadığı anlaşıldı; örneğin bazı aynı hanede yaşayan kişiler aynı gruba atanmıştı. Makale geri çekildi, bu sorunlu katılımcılar hesaba katılarak veriler yeniden analiz edildi ve yeniden yayımlandı. Sonuçlar benzer kaldı; ancak yazarlar bulguları artık daha temkinli bir dille sundular. Bu hikâye, bilimin kendini düzeltme sürecinin güzel bir örneğidir. Kanıt düzeyi: **Güçlü-orta**, diğer çalışmalarla birlikte değerlendirildiğinde tutarlı."
        },
        {
          "type": "list",
          "items": [
            "**Lyon Diyet Kalp Çalışması:** Kalp krizi geçirmiş kişilerde Akdeniz tipi beslenmenin yeni kalp olaylarını belirgin şekilde azalttığını gösterdi (küçük ama etkileyici bir çalışma).",
            "**CORDIOPREV:** İspanya'da koroner kalp hastalığı olan kişilerde Akdeniz diyeti ile düşük yağlı diyet karşılaştırıldı; Akdeniz diyeti grubunda yeni kalp-damar olayları daha az görüldü (özellikle erkeklerde belirgin).",
            "**Gözlemsel çalışmalar:** Akdeniz diyetine bağlılık; kalp-damar hastalığı, tip 2 diyabet, bazı kanserler ve bilişsel gerilemenin daha düşük riskiyle ilişkili bulunmuştur. Bunlar ilişki gösterir, kesin neden-sonuç değil.",
            "**Depresyon:** [[SMILES]] adlı küçük bir randomize çalışmada, Akdeniz tipi beslenme desteğinin majör depresyonu olan kişilerde belirtileri iyileştirdiği bildirilmiştir; daha büyük çalışmalarla doğrulanması gerekmektedir."
          ]
        },
        {
          "type": "h",
          "text": "Antiinflamatuvar beslenme: Ne demek?"
        },
        {
          "type": "p",
          "text": "İltihap (inflamasyon), vücudun yaralanmaya ve enfeksiyona verdiği doğal ve hayati bir yanıttır. Sorun, düşük düzeyde ama **yıllarca süren** iltihaptır (kronik düşük dereceli inflamasyon). Bu durum ateroskleroz, insülin direnci, bazı kanserler ve nörodejeneratif hastalıklarla ilişkilendirilmektedir. Beslenme bu yangını ya körükleyebilir ya da yatıştırabilir. Laboratuvarda yüksek duyarlıklı CRP (hs-CRP) gibi belirteçlerle izlenebilir; ancak bu testler tek başına teşhis koymaz."
        },
        {
          "type": "table",
          "head": [
            "İltihabı artırma eğiliminde olanlar",
            "İltihabı azaltma eğiliminde olanlar"
          ],
          "rows": [
            [
              "Eklenmiş şeker ve şekerli içecekler",
              "Sebze ve meyveler, özellikle renkli olanlar"
            ],
            [
              "Rafine un ürünleri (beyaz ekmek, simit, poğaça)",
              "Tam tahıllar ve baklagiller"
            ],
            [
              "Endüstriyel trans yağlar, sık kızartma",
              "Sızma zeytinyağı, ceviz, fındık, badem"
            ],
            [
              "İşlenmiş etler (sucuk, salam, sosis)",
              "Yağlı balık (omega-3)"
            ],
            [
              "Aşırı alkol",
              "Otlar ve baharatlar (zerdeçal, zencefil, kekik, sarımsak)"
            ],
            [
              "Ultra işlenmiş paketli ürünler",
              "Yoğurt, kefir gibi fermente gıdalar, yeşil çay"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Beslenmenin iltihap üzerindeki etkisi tek bir besinden değil, **toplam düzenden** gelir. Ayrıca kilo, uyku, stres, fiziksel aktivite ve sigara da iltihabı güçlü şekilde etkiler. Göbek çevresindeki yağ dokusu (viseral yağ) kendi başına iltihap yapıcı maddeler salgılayan aktif bir dokudur. Bu yüzden antiinflamatuvar yaşam, tabağın ötesine geçer."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Zerdeçal ve kurkumin: Dengeli bilgi",
          "text": "Kurkumin laboratuvarda güçlü antiinflamatuvar etki gösterir ama oral biyoyararlanımı çok düşüktür. Diz osteoartritinde ağrıda küçük-orta düzeyde fayda bildiren randomize çalışmalar vardır (orta düzey kanıt); diğer iddiaların çoğu zayıftır. Takviye formu varfarin ve antiplateletlerle kanama riskini artırabilir; piperinli ve “yüksek biyoyararlanımlı” formlarla ilaç kaynaklı hepatit vakaları bildirilmiştir. Yemekte baharat olarak kullanımı güvenlidir."
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "Ya alkol?",
          "text": "Geleneksel Akdeniz diyeti tanımlarında yemekle ölçülü şarap yer alır; PREDIMED'de de bu bileşen vardı. Ancak son yıllardaki büyük analizler, düşük düzeyde alkolün sağlık faydası olduğu görüşünü giderek daha fazla sorgulamaktadır; alkol kanıtlanmış bir kanserojendir. Alkol içmeyen birinin “sağlık için” içmeye başlaması önerilmez."
        },
        {
          "type": "h",
          "text": "Klinik uygulama: Değişiklikleri hangi sırayla yaptırmalı?"
        },
        {
          "type": "priority",
          "title": "Kardiyometabolik riskli hastada diyet değişikliği sırası",
          "items": [
            {
              "title": "Şekerli içecek ve meyve sularını kes",
              "why": "TG, glisemi ve kiloda en hızlı kazanç; tek davranışla en büyük kalori düşüşü."
            },
            {
              "title": "Ana yağı sızma zeytinyağına çevir, kızartmayı azalt",
              "why": "PREDIMED'in test ettiği müdahaledir: yaklaşık 4 yemek kaşığı/gün."
            },
            {
              "title": "Günde 30 g kuruyemiş ekle",
              "why": "PREDIMED'in ikinci kolu; ultra işlenmiş atıştırmalığın yerini alır."
            },
            {
              "title": "Baklagili haftada ≥3 öğüne, lifi ≥25–30 g/gün'e çıkar",
              "why": "LDL, glisemik yük ve mikrobiyom üzerinden etki eder; kademeli artış gazı azaltır."
            },
            {
              "title": "Haftada 2 yağlı balık; işlenmiş et seyrek",
              "why": "İşlenmiş et IARC Grup 1 kanserojendir; küçük balıklar cıva açısından güvenlidir."
            },
            {
              "title": "Takviyeleri en sona ve endikasyona bağla",
              "why": "Yüksek doz omega-3 yalnızca hipertrigliseridemi + yüksek KVH riski gibi dar endikasyonda."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "PREDIMED çalışmasının geri çekilip yeniden yayımlanması bize ne anlatır?",
          "options": [
            "Akdeniz diyetinin zararlı olduğu ortaya çıkmıştır",
            "Randomizasyon hataları fark edilmiş, düzeltilmiş analizde sonuçlar benzer kalmış; bilimin kendini düzeltme süreci işlemiştir",
            "Çalışma tamamen uydurmadır",
            "Zeytinyağının kalbe zararlı olduğu kanıtlanmıştır"
          ],
          "answer": 1,
          "explain": "Bilimsel süreçte hatalar fark edilip düzeltilebilir. Yeniden analizde etki benzer bulunmuş, ancak yorumlar daha temkinli yapılmıştır. Akdeniz diyeti lehine kanıt diğer çalışmalarla birlikte tutarlıdır."
        },
        {
          "q": "Tip 2 diyabetli, LDL 142 mg/dL, bel çevresi 108 cm olan 57 yaşında bir erkek “diyet yapamıyorum, verdiğim kiloyu hep geri alıyorum” diyor. PREDIMED'e dayanarak verilebilecek en doğru mesaj hangisidir?",
          "options": [
            "Kilo vermezse diyet değişikliğinin faydası yoktur",
            "Kalori saymadan, zeytinyağı ve kuruyemiş ağırlıklı Akdeniz örüntüsü kilo kaybından bağımsız olarak kardiyovasküler olayları azaltmıştır",
            "Yalnızca düşük yağlı diyet kanıtlıdır",
            "Omega-3 kapsülü diyetin yerini tutar"
          ],
          "answer": 1,
          "explain": "PREDIMED'de enerji kısıtlaması ve kilo hedefi yoktu; fayda kilo değişiminden büyük ölçüde bağımsızdı. Bu mesaj, kilo verme döngüsünden yorulmuş hastada uyum için güçlü bir kaldıraçtır. Kilo kaybı ek fayda sağlar ama ön koşul değildir."
        },
        {
          "q": "Kurkumin takviyesiyle ilgili hangisi doğrudur?",
          "options": [
            "Emilimi mükemmeldir ve hiçbir yan etkisi yoktur",
            "Emilimi düşüktür, bazı çalışmalarda diz artrozu ağrısında hafif fayda vardır, kan sulandırıcılarla etkileşebilir",
            "Kanseri tedavi ettiği kanıtlanmıştır",
            "Yemekte kullanmak tehlikelidir"
          ],
          "answer": 1,
          "explain": "Kurkumin konusunda abartılı iddialar yaygındır. Dengeli tablo: sınırlı emilim, bazı alanlarda orta düzey kanıt, etkileşim ve nadir karaciğer yan etkisi riski."
        },
        {
          "type": "order",
          "q": "Kardiyometabolik riskli bir hastada diyet değişikliklerini en yüksek getiriden başlayarak sıralayın.",
          "items": [
            "Şekerli içecekleri ve meyve sularını kes",
            "Ana yağı sızma zeytinyağına çevir",
            "Günde 30 g kuruyemiş ekle",
            "Baklagil ve lifi artır",
            "Takviyeyi endikasyona göre değerlendir"
          ],
          "explain": "Şekerli içecekler en büyük ve en kolay kaldırılabilen yüktür. Zeytinyağı ve kuruyemiş PREDIMED'in test ettiği müdahalelerdir. Baklagil ve lif kademeli artırılır. Takviye en sona ve dar endikasyona bırakılır."
        }
      ],
      "pearls": [
        "PREDIMED kalori kısıtlaması olmadan çalıştı: hasta kilo vermese de kardiyovasküler fayda bekleyebilirsiniz.",
        "PREDIMED dozu günde ≈4 yemek kaşığı sızma zeytinyağı veya 30 g kuruyemiştir; “bir tutam” değil.",
        "Göreceli %30 azalma, mutlak ≈%1: hastaya ikisini de söyleyin; motivasyon ve gerçekçilik birlikte gelir.",
        "Kurkumin kapsülü + varfarin veya antiplatelet kanama riski taşır; zerdeçallı yemek sorun değildir.",
        "Alkol içmeyen hastaya “kalp için kırmızı şarap” önerilmez; alkol Grup 1 kanserojendir.",
        "Kardiyometabolik hastada tek davranışla en hızlı kazanç: şekerli içecek ve meyve suyunu kesmek."
      ]
    },
    {
      "id": "m03-l5",
      "title": "Eliminasyon Diyeti: Adım Adım Tasarım ve Yeniden Ekleme",
      "minutes": 35,
      "scene": "microbiome",
      "sceneState": "dysbiosis",
      "sceneCaption": "Ne görüyorsunuz: Dengesi bozulmuş (disbiyotik) bir bakteri topluluğu. Bazı gıdalara verilen tepkiler bağırsaktaki bu dengeyle ilişkili olabilir. Eliminasyon diyeti, hangi besinin belirti yarattığını sistemli biçimde bulmaya yarayan bir araçtır.",
      "blocks": [
        {
          "type": "p",
          "text": "Eliminasyon ve yeniden ekleme, IgE dışı gıda reaksiyonlarında laboratuvar testlerinden daha güvenilir tek araçtır; ama bir **[[n-of-1]] deneyidir**, tedavi değildir. Kötü tasarlanırsa yanlış pozitif sonuç (nosebo), beslenme yetersizliği ve kısıtlayıcı yeme davranışı üretir. Bu ders deneyin nasıl kurulacağını ve hangi durumlarda hiç başlanmaması gerektiğini öğretir."
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "Kimler eliminasyon diyetini yalnız başına yapmamalıdır?",
          "text": "Yeme bozukluğu öyküsü olanlar (anoreksiya, bulimiya, tıkınırcasına yeme), çocuklar, gebe ve emziren kadınlar, düşük kilolu veya istemsiz kilo kaybı olan kişiler, diyabetli ve böbrek hastaları, birden fazla ilacı olan yaşlılar. Ayrıca gerçek bir **gıda alerjisi** (kurdeşen, dudak-dil şişmesi, nefes darlığı) öyküsü varsa, o gıda evde “denenerek” geri eklenmez; oral provokasyon yalnızca alerji uzmanınca, resüsitasyon imkânı olan ortamda yapılır. Hayatı tehdit eden anafilaksi riski vardır."
        },
        {
          "type": "h",
          "text": "Önemli bir ön koşul: Çölyak testini önce yaptırın"
        },
        {
          "type": "p",
          "text": "Çölyak serolojisi (**tTG-IgA + total IgA**; IgA eksikliğinde DGP-IgG veya tTG-IgG) hasta gluten yerken anlamlıdır. Glutensiz diyete geçmiş hastada seroloji ve biyopsi yanlış negatif olur; bu durumda ya **gluten yükleme** (çoğu kılavuzda günde ≈3–10 g gluten, yani yaklaşık 2–4 dilim ekmek, en az 2–6 hafta) yapılır ya da önce **HLA-DQ2/DQ8** bakılır: Negatifse çölyak pratikte dışlanır (negatif prediktif değer > %99); pozitifliği ise tanı koydurmaz, çünkü toplumun yaklaşık üçte birinde bulunur. Çölyak tanısı ömür boyu sıkı diyet, kemik yoğunluğu ve mikrobesin takibi ve birinci derece akraba taraması demektir; “gluten hassasiyeti” ile karıştırılmamalıdır."
        },
        {
          "type": "priority",
          "title": "Eliminasyon diyeti kararından önce sıra",
          "items": [
            {
              "title": "Kırmızı bayrakları dışla",
              "why": "Kilo kaybı, kanlı dışkı, gece ishali, anemi varsa diyet denemesi tanıyı geciktirir."
            },
            {
              "title": "IgE aracılı alerji öyküsünü sor",
              "why": "Dakikalar içinde ürtiker, anjiyoödem, hırıltı varsa o gıdanın evde yeniden eklenmesi kontrendikedir."
            },
            {
              "title": "Gluten kesilmeden çölyak serolojisi",
              "why": "Diyetten sonra test yanlış negatif çıkar ve haftalarca gluten yüklemesi gerekir."
            },
            {
              "title": "Yeme bozukluğu taraması (ör. SCOFF)",
              "why": "Kısıtlayıcı protokol anoreksiya, ortoreksiya ve ARFID'i tetikleyebilir ya da gizleyebilir."
            },
            {
              "title": "Hedefli ve kısa eliminasyon seç",
              "why": "1–2 şüpheli gıda, geniş protokolden daha az risk ve daha net sonuç verir."
            },
            {
              "title": "Bitiş tarihini ve yeniden ekleme planını baştan yaz",
              "why": "Planlanmamış eliminasyon kalıcı kısıtlamaya dönüşür."
            }
          ]
        },
        {
          "type": "h",
          "text": "Eliminasyon diyetinin aşamaları"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "1. Hazırlık (1–2 hafta)",
              "text": "Belirti günlüğü tutmaya başlayın: Ne yediniz, ne zaman, hangi belirti, şiddeti (0–10), uyku, stres, adet döngüsü. Hedef belirtileri net yazın (ör. şişkinlik, baş ağrısı, eklem ağrısı, cilt döküntüsü). Hekim, diyetisyen veya eğitimli bir sağlık profesyoneliyle planlayın. Menü ve alışveriş listesi hazırlayın; elimine edilen gıdaların yerine ne yenecek, baştan belli olsun."
            },
            {
              "title": "2. Eliminasyon fazı (genellikle 2–4 hafta)",
              "text": "Seçilen gıdalar tamamen çıkarılır. Yaygın bir yaklaşım en sık suçlananları çıkarmaktır: gluten içeren tahıllar, süt ürünleri, bazen yumurta, soya, mısır, alkol, eklenmiş şeker ve ultra işlenmiş ürünler. Daha hedefe yönelik bir yaklaşımda yalnızca 1–2 şüpheli gıda çıkarılır. Daha az kısıtlama, daha az risk demektir. Bu fazda yeterli protein, kalsiyum (süt çıkarıldıysa), lif ve enerji alınmasına özen gösterilir."
            },
            {
              "title": "3. Değerlendirme",
              "text": "Belirtiler belirgin şekilde düzeldi mi? Günlüğe bakarak karşılaştırın. Hiçbir değişiklik yoksa, büyük olasılıkla çıkarılan gıdalar sorunun nedeni değildir; kısıtlamayı uzatmak yerine başka nedenler araştırılmalıdır."
            },
            {
              "title": "4. Yeniden ekleme ([[reintroduction]]) fazı",
              "text": "Belirtiler düzeldiyse, gıdalar **tek tek** geri eklenir. Bir gıda için tipik protokol: 1. gün küçük bir porsiyon, aynı gün veya ertesi gün daha büyük bir porsiyon; ardından o gıdayı tekrar çıkarıp yaklaşık 2–3 gün (48–72 saat) belirti izlemesi. Belirti yoksa gıda “güvenli” listesine geçer ve bir sonraki gıdaya geçilir."
            },
            {
              "title": "5. Kişiselleştirme ve uzun dönem plan",
              "text": "Sonunda kişiye özel bir liste oluşur: rahatça yenebilenler, az miktarda tolere edilenler ve şimdilik kaçınılması gerekenler. Tepki veren gıdalar birkaç ay sonra yeniden denenebilir; tolerans zamanla değişebilir. Amaç, mümkün olan en **geniş ve çeşitli** beslenmeye ulaşmaktır."
            }
          ]
        },
        {
          "type": "table",
          "head": [
            "Yeniden ekleme günü",
            "Ne yapılır?",
            "Ne izlenir?"
          ],
          "rows": [
            [
              "1. gün",
              "Test gıdasından küçük porsiyon (ör. yarım su bardağı süt), birkaç saat sonra normal porsiyon",
              "Sindirim, cilt, baş ağrısı, eklem, enerji, ruh hali, uyku"
            ],
            [
              "2. gün",
              "Test gıdası yenmez, eliminasyon menüsüne dönülür",
              "Gecikmeli belirtiler"
            ],
            [
              "3. gün",
              "Test gıdası yenmez",
              "Gecikmeli belirtiler; belirti yoksa bir sonraki gıdaya geçilir"
            ],
            [
              "Belirti çıkarsa",
              "Gıda tekrar çıkarılır, belirtiler geçene kadar beklenir",
              "Sonra sıradaki gıdaya geçilir; şüpheli gıda ileride yeniden denenebilir"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "tip",
          "title": "Testin güvenilirliğini artırmak için",
          "text": "Saf gıdayla test edin: Süt ürünlerini denemek için pizza değil sade yoğurt veya süt; buğday için katkısız ekmek veya bulgur. Pizza aynı anda buğday, süt, maya ve domatesi test eder ve hangisinin sorun yarattığını bilemezsiniz. Ayrıca stresli bir haftaya, enfeksiyon dönemine veya adet öncesine denk gelen testleri yorumlarken temkinli olun."
        },
        {
          "type": "h",
          "text": "Riskler ve dikkat edilmesi gerekenler"
        },
        {
          "type": "list",
          "items": [
            "**Beslenme yetersizliği:** Süt ürünleri çıkarıldığında kalsiyum ve D vitamini, tahıllar çıkarıldığında lif ve B vitaminleri azalabilir. Uzun süreli ve çok kısıtlı eliminasyon özellikle yaşlılarda kas ve kemik kaybına katkı yapabilir.",
            "**Düzensiz yeme ve gıda korkusu:** Bazı kişilerde “her şey bana dokunuyor” düşüncesi ve aşırı kısıtlama gelişebilir. Eliminasyon diyeti ortoreksiya (sağlıklı yeme takıntısı) veya ARFID (kaçıngan/kısıtlayıcı gıda alımı bozukluğu) gibi durumları tetikleyebilir.",
            "**Yanlış sonuç (nosebo etkisi):** Bir gıdanın zararlı olduğuna inanmak, o gıdayı yiyince belirti yaşama olasılığını artırabilir. Mümkünse yeniden ekleme sırasında beklentiyi azaltmak faydalıdır.",
            "**Asıl hastalığı gözden kaçırmak:** Kalıcı ishal, kanlı dışkı, kilo kaybı, gece uyandıran ağrı gibi kırmızı bayraklar diyetle değil, doktor değerlendirmesiyle ele alınmalıdır.",
            "**Sosyal izolasyon:** Aile sofraları ve davetler zorlaşabilir; bu yüzden süreyi kısa ve planlı tutmak önemlidir."
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Kanıt düzeyi",
          "text": "**Güçlü kanıt:** Çölyakta glutensiz diyet; laktoz intoleransında laktozu azaltmak; irritabl bağırsak sendromunda (IBS) uzman rehberliğinde düşük-FODMAP diyeti (Modül 4); eozinofilik özofajitte uzman kontrolünde gıda eliminasyonu. **Orta veya zayıf kanıt:** Migren, eklem ağrısı, egzama veya yorgunluk gibi durumlarda geniş kapsamlı eliminasyon diyetleri; bazı kişilerde fayda bildirilse de kontrollü çalışmalar sınırlıdır. Bu nedenle eliminasyon, bireysel ve kısa süreli bir deney olarak düşünülmelidir."
        },
        {
          "type": "case",
          "title": "Kısa örnek: Yanlış yorumlanan süt testi (kurgusal)",
          "text": "Hatice Hanım üç hafta süt ürünlerini çıkardı, şişkinliği azaldı. Yeniden ekleme gününde bir büyük bardak süt içti ve şişkinlik geri geldi. Ertesi hafta sade yoğurt ve beyaz peyniri denedi, sorun olmadı. Sonuç: Muhtemelen laktoz intoleransı vardı; yoğurt ve peynirde laktoz daha azdır. Tüm süt ürünlerini hayatından çıkarması gerekmedi, böylece kalsiyum ve protein kaynaklarını korudu."
        }
      ],
      "quiz": [
        {
          "q": "Glutene karşı sorun yaşadığını düşünen bir kişi için ilk doğru adım hangisidir?",
          "options": [
            "Hemen gluteni ömür boyu kesmek",
            "Gluten yemeye devam ederken hekim aracılığıyla çölyak kan testi yaptırmak",
            "IgG gıda testi yaptırmak",
            "Bir hafta gluten kesip sonra test yaptırmak"
          ],
          "answer": 1,
          "explain": "Çölyak testleri kişi gluten tüketirken güvenilirdir. Önce gluteni kesmek yanlış negatif sonuçlara ve yanlış tanıya yol açabilir."
        },
        {
          "q": "Dört aydır kendi kararıyla glutensiz beslenen ve “çok iyiyim” diyen 29 yaşında bir kadında tTG-IgA negatif. Annesi çölyak. Doğru yorum hangisidir?",
          "options": [
            "Çölyak dışlanmıştır",
            "Glutensiz diyette seroloji yanlış negatif olabilir; HLA-DQ2/DQ8 bakılır, pozitifse gluten yüklemesi sonrası seroloji ve biyopsi planlanır",
            "IgG gıda testi istenmelidir",
            "Gluten hassasiyeti tanısı konur, ek işlem gerekmez"
          ],
          "answer": 1,
          "explain": "Seroloji gluten maruziyeti varken anlamlıdır. Birinci derece akrabada çölyak olasılığı ≈%10'a yaklaşır. HLA negatifliği çölyakı dışlar ve yüklemeyi gereksiz kılar; pozitiflik ise yükleme ve biyopsiyi gerektirir. Kesin tanı, ömür boyu diyet ve aile taraması açısından önemlidir."
        },
        {
          "q": "Üç haftalık eliminasyon diyetinde belirtilerde hiçbir değişiklik olmadıysa ne yapılmalıdır?",
          "options": [
            "Diyeti aylarca sürdürüp daha fazla gıda çıkarmak",
            "Çıkarılan gıdaların muhtemelen neden olmadığını kabul edip başka nedenleri hekimle araştırmak",
            "Yalnızca su içmek",
            "Hiçbir şey yememek"
          ],
          "answer": 1,
          "explain": "Kısıtlamayı uzatıp genişletmek risklerini artırır. Sonuç yoksa bu da değerli bir bilgidir: Sorun büyük olasılıkla başka yerdedir."
        },
        {
          "q": "Fıstık yedikten sonra dudakları şişen ve nefes darlığı yaşamış biri fıstığı nasıl yeniden denemelidir?",
          "options": [
            "Evde küçük bir porsiyonla",
            "Arkadaşının yanında",
            "Evde asla denememeli; alerji uzmanına başvurmalıdır",
            "Eliminasyon diyetinin standart yeniden ekleme protokolüyle"
          ],
          "answer": 2,
          "explain": "Bu belirtiler IgE aracılı gerçek bir alerjiyi ve anafilaksi riskini düşündürür. Böyle bir gıdayla yapılacak her test, acil müdahale imkânı olan bir ortamda uzman tarafından yapılmalıdır."
        },
        {
          "type": "order",
          "q": "Gıdalarla ilişkili şişkinlik ve yorgunluk tarif eden bir hastada eliminasyon diyetine geçmeden önceki adımları sıralayın.",
          "items": [
            "Kırmızı bayrakları dışla",
            "IgE aracılı alerji öyküsünü sorgula",
            "Gluten yerken çölyak serolojisi iste",
            "Yeme bozukluğu taraması yap",
            "Hedefli, süreli eliminasyon ve yeniden ekleme planla"
          ],
          "explain": "Önce ciddi organik hastalık ve hayatı tehdit eden alerji dışlanır; sonra diyetten önce yapılması gereken tek test (çölyak) yapılır; yeme bozukluğu kısıtlamayı kontrendike kılabilir; ancak bunlardan sonra deney tasarlanır."
        }
      ],
      "pearls": [
        "Glutensiz diyetteki hastada negatif çölyak serolojisi anlamsızdır; önce HLA-DQ2/DQ8, pozitifse gluten yüklemesi.",
        "HLA-DQ2/DQ8 negatifse çölyak pratikte dışlanır; pozitifliği tanı değildir, toplumun üçte birinde vardır.",
        "Eliminasyonda belirti değişmediyse diyeti genişletmeyin: sorun muhtemelen gıda değil, başka bir neden.",
        "Yeniden eklemede saf gıda kullanın: pizza dört değişkeni aynı anda test eder.",
        "IgE öyküsü olan gıda evde denenmez; oral provokasyon yalnızca resüsitasyon imkânı olan ortamda yapılır.",
        "Eliminasyon isteyen ergen ve genç kadında önce yeme bozukluğunu sorun: diyet, hastalığın kılığı olabilir."
      ]
    },
    {
      "id": "m03-l6",
      "title": "Alerji, İntolerans, Hassasiyet; Etiket Okuma ve Ultra İşlenmiş Gıdalar",
      "minutes": 35,
      "scene": "cell",
      "sceneState": "membrane",
      "sceneCaption": "Ne görüyorsunuz: Hücre zarı. Gıda alerjisinde bağışıklık hücrelerinin zarındaki IgE antikorları alerjenle karşılaşınca hücre histamin gibi maddeleri boşaltır. Zara ve yüzeydeki reseptörlere dikkat edin.",
      "blocks": [
        {
          "type": "p",
          "text": "“Bana dokunuyor” cümlesinin arkasında farklı mekanizmalar, riskler ve testler vardır. Klinik görev ikidir: hayatı tehdit eden IgE aracılı alerjiyi kaçırmamak ve kanıtsız testlere dayalı gereksiz kısıtlamayı önlemek."
        },
        {
          "type": "h",
          "text": "Üç farklı kavram"
        },
        {
          "type": "table",
          "head": [
            "Özellik",
            "Gıda alerjisi",
            "Gıda intoleransı",
            "Gıda hassasiyeti"
          ],
          "rows": [
            [
              "Mekanizma",
              "Bağışıklık sistemi (çoğunlukla IgE antikorları)",
              "Bağışıklık dışı: enzim eksikliği, farmakolojik etki",
              "Tam olarak bilinmiyor; bağışıklık dışı veya belirsiz"
            ],
            [
              "Örnek",
              "Fıstık, kabuklu deniz ürünü, yumurta, süt alerjisi",
              "Laktoz intoleransı (laktaz enzimi azlığı), histamin intoleransı",
              "Çölyak dışı gluten/buğday hassasiyeti"
            ],
            [
              "Belirtiler ve hız",
              "Dakikalar–2 saat; kurdeşen, şişme, kusma, nefes darlığı, anafilaksi",
              "Saatler içinde; şişkinlik, gaz, ishal, bazen baş ağrısı",
              "Saatler–günler; sindirim ve sindirim dışı belirtiler"
            ],
            [
              "Doza bağlılık",
              "Çok küçük miktar bile tehlikeli olabilir",
              "Genellikle doza bağlı; az miktar tolere edilebilir",
              "Genellikle doza bağlı"
            ],
            [
              "Tanı",
              "Öykü, deri [[prick]] testi, spesifik IgE, uzman kontrolünde oral provokasyon",
              "Öykü, eliminasyon-yeniden ekleme, laktozda nefes testi",
              "Önce çölyak ve buğday alerjisi dışlanır, sonra eliminasyon ve yeniden ekleme"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Laktoz intoleransı** dünyada ve Türkiye'de yetişkinlerde oldukça yaygındır; çünkü pek çok insanda süt şekeri laktozu sindiren laktaz enzimi sütten kesildikten sonra yavaş yavaş azalır. Bu bir alerji değildir ve tehlikeli değildir. Yoğurt, kefir ve olgun peynirlerde laktoz daha azdır; bu yüzden birçok kişi bunları rahatça tüketebilir."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Çölyak dışı gluten/buğday hassasiyeti ve histamin intoleransı: Kanıt nerede?",
          "text": "**NCGS:** Çölyak ve buğday alerjisi dışlandıktan sonra konan bir dışlama tanısıdır (Salerno ölçütleri). Çift kör, plasebo kontrollü provokasyonlarda kendini gluten hassası tanımlayanların yalnızca küçük bir kısmı glutene özgü yanıt verir; bir çalışmada (Skodje 2018) belirtileri gluten değil **fruktan** (bir FODMAP) tetikledi ve nosebo etkisi belirgindi. Bu nedenle “gluten hassasiyeti” tablosunun önemli kısmı IBS + fruktan duyarlılığıdır (Modül 4). **Histamin intoleransı:** Biyolojik olarak makul, ancak serum DAO ölçümü validasyonsuzdur; tanı düşük histaminli diyet denemesi ve yeniden provokasyonla klinik olarak konur (zayıf kanıt)."
        },
        {
          "type": "h",
          "text": "IgG gıda testleri hakkında dürüst gerçek"
        },
        {
          "type": "p",
          "text": "Piyasada “yüzlerce gıdaya karşı hassasiyetinizi ölçen” IgG gıda testleri sıkça pazarlanır. Bu testler kanda belirli gıdalara karşı IgG (özellikle IgG4) antikorlarını ölçer. Sorun şu: Bir gıdaya karşı IgG antikoru bulunması, çoğu zaman sadece o gıdayı **yediğinizi** ve bağışıklık sisteminizin onu **tanıyıp tolere ettiğini** gösterir. En çok yediğiniz gıdalar genellikle en yüksek çıkar. Hatta IgG4'ün, alerji tedavisinde tolerans gelişiminin bir işareti olduğu bilinmektedir."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Zayıf veya tartışmalı kanıt: IgG gıda testleri",
          "text": "Avrupa Alerji ve Klinik İmmünoloji Akademisi (EAACI), Amerikan Alerji, Astım ve İmmünoloji Akademisi (AAAAI) ve Kanada'daki uzman kuruluşlar, IgG gıda testlerinin gıda alerjisi veya intoleransı tanısında **kullanılmamasını** önermektedir. Bu testlere dayanarak yapılan geniş kısıtlamalar gereksiz diyetlere, beslenme yetersizliğine ve gerçek sorunun gözden kaçmasına yol açabilir. Fonksiyonel tıp çevrelerinde hâlâ kullanılsa da bu testler validasyon görmemiştir. Daha güvenilir yöntem, iyi tasarlanmış bir eliminasyon ve yeniden ekleme sürecidir."
        },
        {
          "type": "priority",
          "title": "Gıda reaksiyonu şikâyetinde ayırıcı tanı sırası",
          "items": [
            {
              "title": "Anafilaksi ve IgE öyküsü",
              "why": "Dakikalar–2 saat içinde cilt, solunum veya dolaşım bulgusu: adrenalin otoenjektörü ve alerji sevki önceliklidir."
            },
            {
              "title": "Organik GİS hastalığının alarm bulguları",
              "why": "Kilo kaybı, kanama, anemi, gece ishali varsa diyetle değil tanıyla başlanır."
            },
            {
              "title": "Çölyak (gluten yerken seroloji)",
              "why": "Toplumda ≈%1; atlanırsa osteoporoz, anemi, infertilite ve lenfoma riski."
            },
            {
              "title": "Laktoz/fruktoz malabsorpsiyonu ve IBS (FODMAP)",
              "why": "En sık açıklamadır; doza bağlı ve tehlikesizdir."
            },
            {
              "title": "NCGS ve histamin intoleransı",
              "why": "Ancak diğerleri dışlandıktan sonra, mümkünse kör yeniden provokasyonla düşünülür."
            }
          ]
        },
        {
          "type": "h",
          "text": "Etiket okumayı öğrenmek"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "1. İçindekiler listesine bakın",
              "text": "Bileşenler miktara göre çoktan aza sıralanır. İlk üç bileşen ürünün büyük kısmını oluşturur. Liste ne kadar kısaysa ve tanıdık mutfak malzemelerinden oluşuyorsa genellikle o kadar iyidir."
            },
            {
              "title": "2. Şekerin gizli adlarını tanıyın",
              "text": "Glikoz-fruktoz şurubu, mısır şurubu, invert şeker, dekstroz, maltodekstrin, fruktoz, bal, pekmez, konsantre meyve suyu. Birden fazla şeker türünün listede ayrı ayrı yazılması, toplam şekerin yüksek olduğunu gizleyebilir."
            },
            {
              "title": "3. Besin değerleri tablosunu okuyun",
              "text": "Değerler genellikle 100 g veya bir porsiyon için verilir; porsiyon büyüklüğünü kontrol edin. Şeker, doymuş yağ ve tuz (sodyum) miktarlarına bakın. Pratik bir kural olarak 100 gramda yaklaşık 22,5 g'ın üzerinde şeker veya 1,5 g'ın üzerinde tuz yüksek kabul edilir."
            },
            {
              "title": "4. Alerjen beyanını kontrol edin",
              "text": "Türkiye ve AB mevzuatında gluten içeren tahıllar, süt, yumurta, yer fıstığı, sert kabuklu yemişler, soya, balık, kabuklular, susam, hardal, kereviz gibi başlıca alerjenler etikette belirtilmek zorundadır; genellikle kalın veya farklı yazı tipiyle vurgulanır."
            },
            {
              "title": "5. Pazarlama ifadelerine şüpheyle yaklaşın",
              "text": "“Doğal”, “[[light]]”, “şeker ilavesiz”, “tam buğdaylı”, “glutensiz” gibi ifadeler ürünün sağlıklı olduğu anlamına gelmez. Örneğin “tam buğdaylı” bir bisküvi yine de çok şekerli olabilir; “şeker ilavesiz” meyve suyu yine de yüksek miktarda doğal şeker içerir."
            }
          ]
        },
        {
          "type": "h",
          "text": "NOVA sınıflaması ve ultra işlenmiş gıdalar"
        },
        {
          "type": "p",
          "text": "Brezilyalı araştırmacı Carlos Monteiro ve ekibinin geliştirdiği **NOVA** sistemi, gıdaları besin içeriğine göre değil, **işlenme derecesine** göre dört gruba ayırır. Bu yaklaşım, “sadece kaloriye ve makrolara bakmak” yerine gıdanın nasıl üretildiğine dikkat çeker."
        },
        {
          "type": "table",
          "head": [
            "NOVA grubu",
            "Tanım",
            "Örnekler"
          ],
          "rows": [
            [
              "1. İşlenmemiş / minimal işlenmiş",
              "Doğal hâli veya kurutma, dondurma, pastörizasyon, öğütme gibi basit işlemler",
              "Taze sebze-meyve, yumurta, süt, et, balık, kuru baklagil, bulgur, sade yoğurt"
            ],
            [
              "2. İşlenmiş mutfak malzemeleri",
              "Grup 1'den elde edilen ve yemek yapımında kullanılan maddeler",
              "Zeytinyağı, tereyağı, tuz, şeker, sirke"
            ],
            [
              "3. İşlenmiş gıdalar",
              "Grup 1 ürünlerine tuz, şeker, yağ eklenerek yapılan basit ürünler",
              "Peynir, salamura zeytin, turşu, konserve balık, fırın ekmeği, salça"
            ],
            [
              "4. Ultra işlenmiş gıdalar",
              "Çoğunlukla endüstriyel bileşenlerden (modifiye nişasta, hidrolize protein, aroma vericiler, emülgatörler, renklendiriciler) üretilen formülasyonlar",
              "Gazlı içecekler, paketli cips ve bisküvi, hazır çorbalar, [[nugget]], sosis-salam, çoğu kahvaltılık gevrek, enerji içecekleri"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Orta-güçlü kanıt: Ultra işlenmiş gıdalar",
          "text": "Çok sayıda büyük gözlemsel çalışma, ultra işlenmiş gıda tüketiminin obezite, tip 2 diyabet, kalp-damar hastalığı, depresyon ve erken ölüm riskiyle ilişkili olduğunu göstermiştir. ABD Ulusal Sağlık Enstitüleri'nde (NIH) [[Kevin Hall]] ve ekibinin yaptığı kontrollü bir çalışmada, katılımcılar ultra işlenmiş diyetle beslendiklerinde, kalori, şeker, yağ ve lif açısından eşleştirilmiş minimal işlenmiş diyete göre günde yaklaşık 500 kcal daha fazla yediler ve iki hafta içinde kilo aldılar. Bu, ultra işlenmiş gıdaların fazla yemeyi kolaylaştırdığını düşündürür. Ancak NOVA'nın sınıflandırma ölçütlerinin fazla geniş olduğu, tüm ultra işlenmiş ürünlerin eşit derecede zararlı olmadığı yönünde bilimsel eleştiriler de vardır."
        },
        {
          "type": "callout",
          "tone": "tip",
          "title": "Türk mutfağının avantajı",
          "text": "Geleneksel ev yemeklerimiz (sebze yemekleri, baklagiller, çorbalar, pilavlar, ev yoğurdu, tarhana) büyük ölçüde NOVA 1-3 gruplarındandır. Büyük bir kazanç, “ev yapımı” olanı korumak ve market raflarındaki paketli atıştırmalık, hazır sos ve şekerli içecekleri sınırlamaktır. Pratik test: Büyükanneniz bu ürünü gıda olarak tanır mıydı? İçindekiler listesinde mutfağınızda bulunmayan maddeler var mı?"
        }
      ],
      "quiz": [
        {
          "q": "Süt içtikten 2–3 saat sonra şişkinlik ve gaz yaşayan, ancak yoğurdu rahat tüketen biri için en olası durum hangisidir?",
          "options": [
            "Hayatı tehdit eden süt alerjisi",
            "Laktoz intoleransı",
            "Çölyak hastalığı",
            "IgG hassasiyeti"
          ],
          "answer": 1,
          "explain": "Saatler sonra ortaya çıkan, doza bağlı sindirim belirtileri ve yoğurdun (daha az laktozlu) tolere edilmesi laktoz intoleransını düşündürür. Kesin değerlendirme için hekime başvurulabilir; laktoz nefes testi yapılabilir."
        },
        {
          "q": "IgG gıda testinde en sık yediğiniz gıdaların “yüksek” çıkmasının en olası açıklaması nedir?",
          "options": [
            "Bu gıdalara karşı ciddi alerjiniz vardır",
            "IgG çoğunlukla gıdaya maruz kalındığını ve toleransı yansıtır",
            "Test her zaman doğrudur",
            "Bu gıdalar zehirlidir"
          ],
          "answer": 1,
          "explain": "IgG, özellikle IgG4, sık karşılaşılan gıdalara karşı normalde oluşabilir ve toleransla ilişkilidir. Bu nedenle uluslararası alerji kuruluşları bu testleri tanı amacıyla önermez."
        },
        {
          "q": "IBS-D tanılı 36 yaşında bir erkek ekmek ve makarna yediğinde şiştiğini söylüyor; gluten yerken tTG-IgA negatif, total IgA normal. En olası mekanizma ve yaklaşım hangisidir?",
          "options": [
            "Seronegatif çölyak; ömür boyu glutensiz diyet",
            "Buğdaydaki fruktanlara bağlı FODMAP duyarlılığı olası; düşük-FODMAP kısıtlama ve yeniden ekleme ile fruktan eşiği belirlenir",
            "IgE aracılı buğday alerjisi; adrenalin otoenjektörü",
            "IgG testine göre geniş kısıtlama"
          ],
          "answer": 1,
          "explain": "Normal IgA ile negatif tTG-IgA, gluten yiyen hastada çölyakı büyük ölçüde dışlar. IBS'li hastada buğday kaynaklı belirtilerin önemli kısmı fruktanlara bağlıdır. Yapılandırılmış düşük-FODMAP süreci hem tanısal hem tedavidir; IgG testleri validasyonsuzdur."
        },
        {
          "q": "Kevin Hall'un NIH'deki kontrollü çalışmasının temel bulgusu nedir?",
          "options": [
            "Ultra işlenmiş diyet kilo kaybettirdi",
            "Katılımcılar ultra işlenmiş diyetle günde yaklaşık 500 kcal daha fazla yedi ve kilo aldı",
            "İki diyet arasında hiçbir fark yoktu",
            "Çalışma yalnızca farelerde yapıldı"
          ],
          "answer": 1,
          "explain": "Besin değerleri eşleştirilmiş olmasına rağmen ultra işlenmiş diyet daha fazla kalori alımına yol açtı. Bu, ürünlerin yapısının (yumuşaklık, hızlı yeme, lezzet tasarımı) iştahı etkileyebileceğini düşündürür."
        }
      ],
      "pearls": [
        "IgG gıda paneli maruziyet ve toleransı gösterir; en çok yenen gıda en yüksek çıkar. EAACI ve AAAAI önermez.",
        "“Gluten hassasiyeti” diyen hastaların çoğu kör provokasyonda gluteni ayırt edemez; fruktan ve nosebo daha sık sorumludur.",
        "Süt içince şişen ama yoğurdu tolere eden hasta: alerji değil laktoz intoleransı; tüm süt ürünlerini kesmeyin.",
        "Serum DAO testi validasyonsuzdur; histamin intoleransı tanısı diyet denemesi ve yeniden provokasyonla konur.",
        "Ultra işlenmiş diyet, eşleştirilmiş makrolara rağmen günde ≈500 kcal fazla yedirdi ([[Hall]] 2019).",
        "Gıdayla dakikalar içinde ürtiker veya hırıltı: eliminasyon değil, adrenalin otoenjektörü ve alerji sevki."
      ]
    }
  ],
  "profiles": [
    {
      "id": "m03-p1",
      "title": "Vegan ve “B12'm normal”: parestezi ve unutkanlık",
      "who": "34 yaşında erkek, grafik tasarımcı, 6 yıldır vegan",
      "tags": [
        "erkek",
        "30'lar",
        "vegan",
        "nörolojik bulgu",
        "yanıltıcı lab"
      ],
      "system": "Asimilasyon",
      "level": 2,
      "complaint": "Dört aydır ayaklarda karıncalanma, karanlıkta dengesizlik ve konsantrasyon güçlüğü.",
      "history": "Altı yıldır katı vegan; B12'yi yalnızca zenginleştirilmiş badem sütünden aldığını düşünüyor, takviye kullanmıyor. Günde 3–4 bardak yeşil smoothie içiyor ve folik asit içeren bir “enerji” multivitamini alıyor. İyotlu tuz yerine kaya tuzu kullanıyor; balık ve deniz yosunu yemiyor. Aile hekimi serum B12'yi normal bulduğu için şikâyetler anksiyeteye bağlanmış. Alkol yok, uykusu düzenli.",
      "findings": [
        "Muayene: Ayak bileklerinde vibrasyon duyusu azalmış, Romberg pozitif",
        "Lab: Hb 13,4 g/dL, MCV 99 fL, serum B12 268 pg/mL (laboratuvar alt sınırı 197)",
        "Lab: MMA 0,71 µmol/L (yüksek), homosistein 26 µmol/L (yüksek), folat > 20 ng/mL",
        "Lab: TSH 5,9 mIU/L, sT4 normal, ferritin 41 ng/mL",
        "Omega-3 indeksi %3,1 (düşük)"
      ],
      "redFlags": [
        "Önce dışla: B12'ye bağlı subakut kombine dejenerasyon; ilerleyen propriosepsiyon kaybı tedavinin geciktirilemeyeceğini gösterir"
      ],
      "atm": {
        "a": [
          "Altı yıllık güvenilir B12 kaynağı olmayan vegan beslenme"
        ],
        "t": [
          "Yüksek folat alımının anemiyi maskeleyerek tanıyı geciktirmesi"
        ],
        "m": [
          "“Normal” serum B12'ye güvenilmesi, iyotsuz tuz, DHA kaynağının olmaması"
        ]
      },
      "priorities": [
        {
          "title": "Fonksiyonel B12 eksikliğini MMA ile doğrula ve hemen tedavi et",
          "why": "Nörolojik bulgu varken geçen her hafta kalıcı hasar riski taşır; parenteral yükleme veya yüksek doz oral başlanır."
        },
        {
          "title": "Nörolojik bulguları kaydet ve izle",
          "why": "Romberg pozitifliği dorsal kolon tutulumunu düşündürür; başlangıç bulgusu yanıtı değerlendirmek için gereklidir."
        },
        {
          "title": "Ömür boyu B12 kaynağı planla",
          "why": "Vegan hastada takviye kalıcıdır; zenginleştirilmiş gıdalar tek başına güvenilir değildir."
        },
        {
          "title": "İyot ve tiroidi ele al",
          "why": "TSH yüksekliği iyot eksikliğiyle ilişkili olabilir; iyotlu tuz ve 6–8 hafta sonra TSH tekrarı."
        },
        {
          "title": "DHA/EPA kaynağı ekle",
          "why": "ALA dönüşümü yetersizdir; mikroalg kaynaklı DHA mantıklı seçenektir."
        }
      ],
      "pearl": "Vegan ve yüksek folat alan hastada normal Hb ve “sınırda normal” B12, nörolojik B12 eksikliğini dışlamaz: MMA isteyin.",
      "pitfall": "Serum B12'yi alt sınırın üzerinde görüp parestezi ve unutkanlığı anksiyeteye bağlamak."
    },
    {
      "id": "m03-p2",
      "title": "Düşen, zayıflayan ve iştahı kesilen 81 yaşında hasta: protein mi, ilaç mı?",
      "who": "81 yaşında kadın, emekli terzi, eşini bir yıl önce kaybetmiş, yalnız yaşıyor",
      "tags": [
        "kadın",
        "80'ler",
        "sarkopeni",
        "polifarmasi",
        "KBH"
      ],
      "system": "Yapısal bütünlük",
      "level": 3,
      "complaint": "Son 6 ayda iki kez düşme, 4 kg istemsiz kilo kaybı ve halsizlik.",
      "history": "Tip 2 diyabet, hipertansiyon, kalp yetersizliği ve osteoporoz tanıları var. İlaçları: metformin 2×1000 mg, omeprazol 20 mg (8 yıldır, endikasyonu belirsiz), ramipril 5 mg, atorvastatin 20 mg, furosemid 40 mg, sertralin 50 mg (eşinin ölümünden sonra başlanmış), haftalık alendronat. Kahvaltıda çay ve simit, öğlen çorba, akşam az miktarda yemek yiyor; alt protezi oturmadığı için et yiyemiyor. Günde 3–4 bardak çay içiyor, su az. Markete yürüyerek gidemez olmuş, alışverişini komşusu yapıyor.",
      "findings": [
        "Ağırlık 49 kg (6 ay önce 53), BKİ 20,4 kg/m²; kavrama gücü 13 kg (kadın eşik < 16 kg); yürüme hızı 0,6 m/s",
        "Lab: Na 129 mmol/L, K 3,4 mmol/L, Mg 1,5 mg/dL",
        "Lab: eGFR 38 mL/dk/1,73 m², albümin 3,4 g/dL, HbA1c %6,1",
        "Lab: B12 205 pg/mL, 25(OH)D 11 ng/mL",
        "Ayağa kalkınca sistolik basınç 22 mmHg düşüyor",
        "MNA-SF 6/14: malnütrisyon"
      ],
      "redFlags": [
        "Önce dışla: SSRI + diüretiğe bağlı hiponatremi ve ortostatik hipotansiyonun neden olduğu düşmeler; malignite kaynaklı kilo kaybı (yaşa ve bulgulara uygun tarama)"
      ],
      "atm": {
        "a": [
          "İleri yaş, yalnız yaşama, yas süreci"
        ],
        "t": [
          "Eşin ölümü, sertralin başlanması, protez sorunu"
        ],
        "m": [
          "Polifarmasi (hiponatremi, ortostatizm, B12 ve Mg tükenmesi), düşük protein alımı, hareketsizlik, kırılgan hastada fazla sıkı glisemi hedefi"
        ]
      },
      "priorities": [
        {
          "title": "Hiponatremi ve ortostatizmi ilaç gözden geçirmesiyle ele al",
          "why": "Na 129 ve ortostatik düşüş, en hızlı düzeltilebilir düşme nedenleridir; sertralin ve furosemid tedavi eden hekimle yeniden değerlendirilir."
        },
        {
          "title": "Kilo kaybının organik nedenlerini dışla",
          "why": "Altı ayda %7,5 istemsiz kayıp; malignite, depresyon ve yutma sorunu ekarte edilmeden “yaşlılık” sayılmaz."
        },
        {
          "title": "Protez ve yemek erişimini çöz",
          "why": "Çiğneyemeyen hastaya protein önerisi kâğıtta kalır; yumurta, yoğurt, kıyma, mercimek çorbası gibi yumuşak kaynaklar planlanır."
        },
        {
          "title": "Proteini ≈0,8–1,0 g/kg'a çıkar ve öğünlere yay; nefrolojiyle koordine et",
          "why": "eGFR 38'de bile kırılgan yaşlıda malnütrisyon riski KBH ilerlemesinden ağır basabilir."
        },
        {
          "title": "Fizyoterapi eşliğinde direnç ve denge egzersizi",
          "why": "Protein ancak egzersizle kas gücüne dönüşür; düşme riskini en çok azaltan müdahaledir."
        },
        {
          "title": "B12, D ve Mg'u düzelt; PPI'ı azaltmayı ve glisemi hedefini gevşetmeyi değerlendir",
          "why": "Metformin + PPI tükenmesi belirgin; HbA1c %6,1 bu kırılgan hastada hipoglisemi riski taşır."
        }
      ],
      "pearl": "Yaşlıda düşme + kilo kaybı: önce ilaç listesini okuyun; SSRI + diüretik hiponatremisi sarkopeniden hızlı düzelir.",
      "pitfall": "Kırılgan yaşlıya yalnızca protein tozu önerip protezi, depresyonu, hiponatremiyi ve polifarmasiyi atlamak."
    },
    {
      "id": "m03-p3",
      "title": "“Temiz beslenen” ergen: gıda intoleransı mı, tıbbi instabilite mi?",
      "who": "16 yaşında kız, lise öğrencisi, sosyal medyada “clean eating” içerikleri takip ediyor",
      "tags": [
        "kadın",
        "10'lar",
        "ergen",
        "kısıtlayıcı yeme",
        "acil sevk"
      ],
      "system": "Asimilasyon",
      "level": 2,
      "complaint": "Annesi “glutene ve süte dokunuyor, eliminasyon diyeti istiyoruz” diye getiriyor; kızı şişkinlik ve kabızlık tarif ediyor.",
      "history": "Son 8 ayda gluten, süt ürünleri, şeker ve “işlenmiş” her şeyi çıkarmış; günlük alımı yaklaşık 900 kcal. Her gün 2 saat koşuyor. Dört aydır adet görmüyor. Aile sofrasına katılmıyor, yemeklerini kendisi hazırlıyor. Bir sağlık koçu IgG testine dayanarak 23 gıdayı daha yasaklamış. Okul başarısı yüksek, mükemmeliyetçi.",
      "findings": [
        "Boy 164 cm, ağırlık 43 kg, BKİ 16,0 kg/m² (8 ayda 9 kg kayıp)",
        "Nabız yatarken 44/dk, ayakta 72/dk; KB 86/52 mmHg",
        "Lab: K 3,1 mmol/L, fosfor 2,6 mg/dL, glukoz 61 mg/dL",
        "Muayene: lanugo, akrosiyanoz",
        "SCOFF 4/5"
      ],
      "redFlags": [
        "Hastaneye yatış ölçütleri mevcut: ergende gündüz nabız < 50/dk, KB < 90/45 mmHg, belirgin ortostatik değişiklik, hipokalemi, hipoglisemi",
        "Yeniden beslenme sendromu riski (düşük fosfor ve potasyum)"
      ],
      "atm": {
        "a": [
          "Mükemmeliyetçilik, ergenlik, sosyal medya maruziyeti"
        ],
        "t": [
          "“Temiz beslenme” ve IgG testine dayalı yasak listesi"
        ],
        "m": [
          "Aşırı egzersiz, kronik enerji açığı, ailenin tabloyu “gıda intoleransı” olarak çerçevelemesi"
        ]
      },
      "priorities": [
        {
          "title": "Aynı gün çocuk acil servisine veya yeme bozukluğu birimine sevk",
          "why": "Bradikardi, hipotansiyon, hipokalemi ve hipoglisemi tıbbi instabilite göstergesidir; aritmi ve ani ölüm riski vardır."
        },
        {
          "title": "EKG ve elektrolitler (K, Mg, fosfor)",
          "why": "QT uzaması riski; yeniden beslenmede fosfor daha da düşer."
        },
        {
          "title": "Her türlü eliminasyonu ve IgG listesini durdur",
          "why": "Kısıtlama hastalığın kendisidir; intolerans çerçevesi tanıyı geciktirir."
        },
        {
          "title": "Yeniden beslenmeyi tıbbi gözetimde başlat",
          "why": "Yeniden beslenme sendromu (hipofosfatemi, kalp yetersizliği) izlem gerektirir."
        },
        {
          "title": "Aile temelli tedavi ve multidisipliner ekip",
          "why": "Ergen anoreksiyasında kanıtı en güçlü yaklaşımdır; psikiyatri, pediatri ve diyetisyen birlikte çalışır."
        }
      ],
      "pearl": "Ergenden eliminasyon diyeti talebi gelince önce kilo eğrisi, nabız ve SCOFF; diyet hastalığın kılığı olabilir.",
      "pitfall": "Bradikardiyi “sporcu kalbi” sayıp eliminasyon diyetine başlamak."
    },
    {
      "id": "m03-p4",
      "title": "Gastrik bypass'tan 3 yıl sonra: saç dökülmesi, uyuşma ve “normal” kalsiyum",
      "who": "42 yaşında kadın, ofis çalışanı, 3 yıl önce Roux-en-Y gastrik bypass",
      "tags": [
        "kadın",
        "40'lar",
        "bariatrik cerrahi",
        "malabsorpsiyon",
        "uyumsuzluk"
      ],
      "system": "Asimilasyon",
      "level": 3,
      "complaint": "Yorgunluk, belirgin saç dökülmesi, el ve ayaklarda uyuşma, yürürken dengesizlik.",
      "history": "Ameliyat öncesi 128 kg, şimdi 74 kg. İlk yıl bariatrik multivitamin, kalsiyum ve B12 kullanmış; “iyiyim” diyerek 14 ay önce hepsini bırakmış ve kontrollere gitmemiş. Kırmızı eti tolere edemiyor, günlük proteini yaklaşık 40 g. Adetleri düzenli ama yoğun; ara sıra kusuyor. Saç dökülmesi için iki aydır kendi kararıyla günde 50 mg çinko içeren bir “saç vitamini” alıyor.",
      "findings": [
        "Lab: Hb 9,8 g/dL, MCV 79 fL, ferritin 5 ng/mL",
        "Lab: B12 172 pg/mL, bakır 52 µg/dL (düşük), seruloplazmin düşük, çinko yüksek-normal",
        "Lab: kalsiyum 9,1 mg/dL (normal), 25(OH)D 12 ng/mL, PTH 112 pg/mL (yüksek), ALP hafif yüksek",
        "Lab: albümin 3,3 g/dL",
        "Muayene: alt ekstremitede propriosepsiyon kaybı, başlangıç düzeyinde spastik yürüyüş"
      ],
      "redFlags": [
        "Önce dışla: Bakır eksikliği miyelopatisi ve B12'ye bağlı omurilik tutulumu; kusma varsa tiamin eksikliği (Wernicke) — glukozlu sıvıdan önce tiamin"
      ],
      "atm": {
        "a": [
          "Roux-en-Y bypass: duodenum ve proksimal jejunum devre dışı; asit ve intrinsik faktör azalmış"
        ],
        "t": [
          "Takviyeleri bırakma ve kontrollerden çıkma"
        ],
        "m": [
          "Yüksek doz çinkonun bakır emilimini baskılaması, düşük protein alımı, menoraji"
        ]
      },
      "priorities": [
        {
          "title": "Nörolojik tabloya göre B12, bakır ve tiamini hemen başlat",
          "why": "Bakır ve B12 miyelopatisi aylar içinde kalıcılaşabilir; kusma öyküsü tiamini öncelikli kılar."
        },
        {
          "title": "Çinko takviyesini kes",
          "why": "Yüksek doz çinko enterositte metalotiyonein indükleyerek bakırı bağlar ve eksikliği derinleştirir."
        },
        {
          "title": "IV demir planla",
          "why": "Bypass sonrası duodenal emilim yolu devre dışıdır; oral demirle ferritin 5'ten yükseltmek zordur."
        },
        {
          "title": "Kalsiyum sitrat + D vitamini; PTH ile izle",
          "why": "Normal serum kalsiyumu sekonder hiperparatiroidiyi ve kemik kaybını gizler; sitrat asitsiz ortamda daha iyi emilir."
        },
        {
          "title": "Proteini ≥60 g/gün'e çıkar; ömür boyu bariatrik takviye ve yıllık laboratuvar",
          "why": "Bu tablonun asıl nedeni uyumsuzluktur; sade, yazılı bir rejim ve hatırlatma sistemi gerekir."
        }
      ],
      "pearl": "Bariatrik hastada normal serum kalsiyumuyla rahatlamayın: PTH ve D vitamini kemiğin gerçek durumunu gösterir.",
      "pitfall": "Uyuşmayı yalnızca B12'ye bağlayıp bakır eksikliğini ve hastanın başladığı yüksek doz çinkoyu atlamak."
    },
    {
      "id": "m03-p5",
      "title": "Kinoa ve somon önerilen mevsimlik işçi: başarısız plan, yeniden kurgulanan tabak",
      "who": "52 yaşında erkek, mevsimlik tarım işçisi, beş kişilik ailenin tek geliri",
      "tags": [
        "erkek",
        "50'ler",
        "düşük gelir",
        "tip 2 diyabet",
        "metformin",
        "başarısız plan"
      ],
      "system": "Asimilasyon",
      "level": 2,
      "complaint": "Yeni tanı tip 2 diyabet; üç ay önce verilen diyet listesini “uygulayamadığını” söylüyor.",
      "history": "Üç ay önce HbA1c %9,2 ile tanı konmuş, metformin 2×1000 mg başlanmış; ishal yüzünden ilacı çoğu gün almamış. Verilen listede somon, avokado, kinoa, yulaf sütü ve günde 5 porsiyon taze meyve var; hiçbirini alamamış. Günde yaklaşık bir tam ekmek ve 10–12 bardak iki şekerli çay tüketiyor; öğlen tarlada ekmek arası helva ya da peynir yiyor. Akşam ailece bulgur pilavı ve patates yemeği; et ayda birkaç kez. Günde bir paket sigara içiyor.",
      "findings": [
        "Lab: HbA1c %8,9, açlık glukozu 196 mg/dL",
        "Lab: TG 412 mg/dL, HDL 31 mg/dL, non-HDL 196 mg/dL",
        "Bel çevresi 104 cm, KB 146/92 mmHg",
        "Lab: ALT 58 U/L, eGFR 92 mL/dk/1,73 m²",
        "Yalnızca çaydan gelen eklenmiş şeker ≈100 g/gün"
      ],
      "redFlags": [],
      "atm": {
        "a": [
          "Ailede diyabet, düşük gelir, ağır ama düzensiz fiziksel iş"
        ],
        "t": [
          "Tanı sonrası uygulanamaz diyet listesi, yönetilmeyen metformin yan etkisi"
        ],
        "m": [
          "Çay şekeri, ekmek ağırlıklı beslenme, sigara, ilaç uyumsuzluğu"
        ]
      },
      "priorities": [
        {
          "title": "Çaydaki şekeri kademeli azalt (2 → 1 → 0, iki haftada bir)",
          "why": "Günde ≈100 g eklenmiş şeker en büyük glisemik ve TG yüküdür; maliyeti sıfırdır."
        },
        {
          "title": "Metformin uyumunu düzelt",
          "why": "Yemekle alım, düşük dozdan titrasyon veya uzun salınımlı form GİS yan etkisini azaltır; alınmayan ilaç tedavi başarısızlığıdır."
        },
        {
          "title": "Ekmeğin bir kısmını baklagil ve bulgura kaydır",
          "why": "Mercimek, nohut, kuru fasulye ve bulgur ucuzdur; lif ve protein glisemik yükü düşürür."
        },
        {
          "title": "Ucuz protein kaynaklarını planla",
          "why": "Yumurta, yoğurt, lor, mercimek ve konserve sardalya somonun işlevini görür."
        },
        {
          "title": "Sigarayı bırakma ve ücretsiz kaynaklara bağla",
          "why": "ALO 171 ve aile sağlığı merkezindeki diyetisyen maliyetsiz, sürdürülebilir destek sağlar."
        }
      ],
      "pearl": "Uygulanamayan plan plan değildir: diyeti hastanın pazar sepetinden ve çay bardağından başlayarak kurun.",
      "pitfall": "Uyumsuzluğu hastanın isteksizliğine bağlamak; oysa önerilen diyet ekonomik olarak imkânsızdı ve metformin yan etkisi yönetilmemişti."
    },
    {
      "id": "m03-p6",
      "title": "Yarı maraton koşucusu: stres kırığı, düşük testosteron ve “böbrek yetmezliği” korkusu",
      "who": "23 yaşında erkek, amatör uzun mesafe koşucusu, spor salonunda eğitmen",
      "tags": [
        "erkek",
        "20'ler",
        "sporcu",
        "RED-S",
        "yanıltıcı lab",
        "takviye"
      ],
      "system": "Enerji",
      "level": 2,
      "complaint": "Tibia stres kırığı sonrası “neden sürekli sakatlanıyorum” sorusu; rutin tahlilde kreatinin yüksek çıkmış.",
      "history": "Haftada yaklaşık 80 km koşuyor; son 6 ayda “daha hızlı koşmak için” 6 kg vermiş. Akşamları karbonhidratı kesiyor; alımı ≈2200 kcal, harcaması ≈3300 kcal. Libidosu azalmış. Günde 5 g kreatin, 2 ölçek whey ve kendi kararıyla haftada 50.000 IU D vitamini kullanıyor. Her akşam ağrı için ibuprofen alıyor.",
      "findings": [
        "Lab: kreatinin 1,38 mg/dL, kreatinine dayalı eGFR 72; sistatin C 0,82 mg/L, sistatin C'ye dayalı eGFR > 100",
        "Lab: ferritin 19 ng/mL, Hb 13,9 g/dL",
        "Lab: sabah total testosteron 248 ng/dL, LH düşük-normal, T3 düşük-normal",
        "Lab: 25(OH)D 96 ng/mL, kalsiyum 10,3 mg/dL (üst sınır)",
        "DXA: lomber Z skoru −1,6"
      ],
      "redFlags": [
        "Önce dışla: D vitamini toksisitesine ilerleme (hiperkalsemi) ve her gün NSAİİ'ye bağlı gerçek böbrek hasarı (idrar albümini ve tekrar ölçüm)"
      ],
      "atm": {
        "a": [
          "Erkek sporcuda da görülen düşük enerji erişilebilirliği (RED-S) yatkınlığı"
        ],
        "t": [
          "Performans için kilo verme kararı"
        ],
        "m": [
          "Kronik enerji açığı, düşük ferritin, her gün NSAİİ, kontrolsüz takviyeler"
        ]
      },
      "priorities": [
        {
          "title": "Enerji erişilebilirliğini düzelt",
          "why": "Kırık, düşük testosteron ve düşük T3'ün ortak kökü enerji açığıdır; hedef ≥45 kcal/kg yağsız kütle/gün."
        },
        {
          "title": "Yüksek doz D vitaminini kes, kalsiyumu tekrar ölç",
          "why": "96 ng/mL ve üst sınırdaki kalsiyum toksisiteye ilerleyen bir trend olabilir."
        },
        {
          "title": "Kreatinini doğru yorumla",
          "why": "Kreatin takviyesi ve kas kütlesi kreatinini yükseltir; normal sistatin C böbrek fonksiyonunu doğrular."
        },
        {
          "title": "Her gün ibuprofeni bırak",
          "why": "NSAİİ böbrek, GİS kan kaybı ve kemik iyileşmesi üzerinde olumsuz etkilidir."
        },
        {
          "title": "Demiri düzelt, antrenman yükünü kademeli yeniden kur",
          "why": "Ferritin < 30 dayanıklılık sporcusunda performansı düşürür; kemik iyileşmesi ve yük yönetimi birlikte planlanır."
        }
      ],
      "pearl": "Kreatin kullanan, kaslı hastada yüksek kreatinin görünce “böbrek yetmezliği” demeden önce sistatin C ile eGFR hesaplayın.",
      "pitfall": "RED-S'i yalnızca kadın sporcu sorunu sanıp erkekte düşük testosteronu “aşırı antrenman” diye geçiştirmek."
    },
    {
      "id": "m03-p7",
      "title": "Hashimoto'lu gebe: bulantı, levotiroksin ve demir aynı sabah",
      "who": "29 yaşında kadın, banka çalışanı, 11 haftalık ilk gebelik",
      "tags": [
        "kadın",
        "20'ler",
        "gebelik",
        "levotiroksin",
        "ilaç-besin etkileşimi"
      ],
      "system": "İletişim (hormonal)",
      "level": 2,
      "complaint": "Bulantı, belirgin yorgunluk ve “tiroid ilacımı nasıl alacağımı karıştırdım”.",
      "history": "İki yıldır Hashimoto tanısıyla levotiroksin 75 µg kullanıyor. Gebelik 6. haftada saptanmış, doz değiştirilmemiş. Bulantı nedeniyle levotiroksini kahvaltıyla ve demir + kalsiyum içeren prenatal multivitaminle aynı anda alıyor. Günde 1–2 kez kusuyor, toplam kilo kaybı 1 kg. Cıva korkusuyla balığı tamamen bırakmış; çiğ sütten yapılmış köy peyniri seviyor. Folik asit 400 µg gebelikten 2 ay önce başlanmış.",
      "findings": [
        "Lab (10. hafta): TSH 4,6 mIU/L, sT4 alt sınırda",
        "Lab: Hb 11,4 g/dL, ferritin 22 ng/mL",
        "İdrarda keton negatif, KB 104/66 mmHg",
        "Ağırlık 61 kg (gebelik öncesi 62 kg)"
      ],
      "redFlags": [
        "Önce dışla: Hiperemezis gravidarum (≥%5 kilo kaybı, ketonüri, dehidratasyon, elektrolit bozukluğu) — bu tabloda yok"
      ],
      "atm": {
        "a": [
          "Otoimmün tiroidit"
        ],
        "t": [
          "Gebelikte tiroksin gereksiniminin artması"
        ],
        "m": [
          "Levotiroksinin demir ve kalsiyumla birlikte alınması, dozun ayarlanmaması, balıktan tam kaçınma"
        ]
      },
      "priorities": [
        {
          "title": "Levotiroksin doz artışı için endokrinoloji/kadın doğum ile hemen iletişim",
          "why": "Gebelikte gereksinim ≈%25–30 artar; ilk trimesterde yetersiz tedavi fetal nörogelişim açısından risklidir."
        },
        {
          "title": "Levotiroksini aç karnına ve demir/kalsiyumdan en az 4 saat ayrı al",
          "why": "Demir ve kalsiyum levotiroksini bağlar; doz artışının etkisini boşa çıkarır."
        },
        {
          "title": "Bulantıyı yönet",
          "why": "Küçük sık öğün, zencefil, B6; ilaç saati korunamıyorsa levotiroksin gece yatmadan alınabilir."
        },
        {
          "title": "Demir durumunu destekle",
          "why": "Ferritin 22 gebelik için yetersizdir; ikinci trimesterde gereksinim belirgin artar."
        },
        {
          "title": "Balığı geri ekle, gıda güvenliğini planla",
          "why": "Haftada 2–3 porsiyon düşük cıvalı balık DHA sağlar; çiğ süt peyniri Listeria riski taşır."
        }
      ],
      "pearl": "Levotiroksin kullanan kadın gebe kalınca doz artışı gecikmesin; demir ve kalsiyum en az 4 saat ayrı alınsın.",
      "pitfall": "TSH yüksekliğini Hashimoto'nun ilerlemesine bağlayıp ilacın prenatal vitaminle birlikte alındığını sormamak."
    },
    {
      "id": "m03-p8",
      "title": "Sülfonilüre kullanan diyabetli ve Ramazan orucu: ikindi hipoglisemisi",
      "who": "63 yaşında erkek, bakkal, her yıl Ramazan orucu tutuyor",
      "tags": [
        "erkek",
        "60'lar",
        "Ramazan orucu",
        "tip 2 diyabet",
        "sülfonilüre"
      ],
      "system": "Enerji",
      "level": 2,
      "complaint": "Geçen Ramazan iftara yakın titreme, terleme ve bir kez bilinç bulanıklığı; bu yıl da oruç tutmakta kararlı.",
      "history": "12 yıldır tip 2 diyabet; metformin 2×1000 mg, gliklazid MR 60 mg (sabah), amlodipin 10 mg ve atorvastatin 20 mg kullanıyor. Geçen yıl ilaç saatlerini değiştirmeden oruç tutmuş; sahuru gece 01'de yapıp yatmış. İftarda hızla pide, kızartma ve şerbetli tatlı yiyor. Yazın sıcak dükkânda çalışıyor, sıvı alımı yetersiz. Orucu bozma konusunda dini çekinceleri var.",
      "findings": [
        "Lab: HbA1c %7,4, eGFR 64 mL/dk/1,73 m²",
        "Geçen Ramazan parmak ucu ölçümleri: ikindi 52–64 mg/dL, iftardan 2 saat sonra 240–290 mg/dL",
        "KB 132/80 mmHg, ortostatik düşüş yok",
        "İdrar albümin/kreatinin oranı 45 mg/g"
      ],
      "redFlags": [
        "Bilinç bulanıklığıyla seyreden hipoglisemi öyküsü oruç riskini yüksek sınıfa taşır; oruç kararı bu bilgiyle, ortak kararla verilir"
      ],
      "atm": {
        "a": [
          "Uzun süreli diyabet, ileri yaş"
        ],
        "t": [
          "Sabah alınan sülfonilürenin oruç saatlerinde etkisini sürdürmesi"
        ],
        "m": [
          "Erken sahur, iftarda hızlı ve yüksek glisemik yük, sıcakta dehidratasyon"
        ]
      },
      "priorities": [
        {
          "title": "Ramazan'dan 6–8 hafta önce risk sınıflaması ve ortak karar",
          "why": "Önceki ağır hipoglisemi risk sınıfını belirler; gerekirse din görevlisiyle birlikte bilgilendirilmiş karar desteklenir."
        },
        {
          "title": "Gliklazidi iftara kaydır ve dozu azalt",
          "why": "Sülfonilüre oruç saatlerindeki hipogliseminin ana nedenidir; DPP-4 inhibitörü gibi daha güvenli seçenekler tartışılır."
        },
        {
          "title": "Metformini iftar ve sahura böl",
          "why": "Tek başına hipoglisemi riski düşüktür; zamanlama değişikliği yeterlidir."
        },
        {
          "title": "Sahuru imsaka yakın, protein ve lif ağırlıklı yap",
          "why": "Gece 01 sahuru açlık süresini uzatır; yavaş emilen öğün ikindi düşüşünü azaltır."
        },
        {
          "title": "Orucu bozma eşiğini yazılı ver: glukoz < 70 veya > 300 mg/dL",
          "why": "Parmak ucu ölçümü orucu bozmaz; net eşikler hipoglisemi ve hiperglisemik krizi önler."
        }
      ],
      "pearl": "Oruç tutan diyabetlide en riskli ilaçlar sülfonilüre ve insülindir: dozu azaltıp iftara kaydırın; ölçümün orucu bozmadığını söyleyin.",
      "pitfall": "Hastaya yalnızca “oruç tutmayın” demek; çoğu hasta yine tutar, bu kez plansız tutar."
    }
  ],
  "caseStudy": {
    "title": "Yorgun, şişkin ve “her şeyi denemiş” bir öğretmen",
    "patient": "58 yaşında kadın, emekli öğretmen (kurgusal vaka)",
    "story": "Nermin Hanım 58 yaşında, iki yıl önce emekli olmuş bir öğretmen. Son bir yıldır sürekli yorgun hissediyor, öğleden sonra uyuklayacak gibi oluyor. Akşamları karnı şişiyor, ara sıra kabızlık yaşıyor. Geceleri bacak krampları onu uyandırıyor. Saçlarının eskisine göre daha fazla döküldüğünü fark etmiş. Reflü nedeniyle yaklaşık beş yıldır her gün mide koruyucu (PPI) kullanıyor; ayrıca iki yıldır prediyabet nedeniyle metformin başlanmış.\n\nBeslenmesine bakıldığında kahvaltıda bol beyaz ekmek, bir dilim peynir, reçel ve iki-üç bardak demli çay içiyor. Öğlen genellikle bir kase çorba ve ekmek, ikindi bisküvi ve çay. Akşam aile ile ev yemeği yeniyor: Çoğunlukla etli sebze yemeği veya kuru fasulye, pilav ve salata. Haftada bir balık yiyor. Sebze ve meyve çeşitliliği düşük; kuruyemiş nadiren. Su yerine gün boyu çay içiyor.\n\nBir arkadaşının önerisiyle internetten bir IgG gıda testi yaptırmış; testte buğday, süt, yumurta, domates ve fındık dahil 24 gıda “yüksek” çıkmış. Bu gıdaların hepsini bırakmayı düşünüyor ama ne yiyeceğini bilmediği için kaygılı. Son kan tahlili bir yıldan eski; D vitamini, B12 ve ferritin bakılmamış.",
    "questions": [
      {
        "q": "Nermin Hanım'ın belirtilerine katkıda bulunuyor olabilecek mikrobesin eksiklikleri nelerdir ve neden?",
        "answer": "Birkaç olasılık öne çıkar ve hepsi hekim tarafından kan testleriyle değerlendirilmelidir. B12 eksikliği: Uzun süreli PPI (mide asidi azalır, B12 proteinden ayrılamaz) ve metformin kullanımı B12 emilimini azaltabilir; yorgunluk, unutkanlık, uyuşma ve saç sorunlarıyla ilişkili olabilir. Magnezyum düşüklüğü: Uzun süreli PPI kullanımıyla ilişkilidir; gece krampları, kabızlık ve uyku sorunlarına katkıda bulunabilir. Demir eksikliği: Yemekle demli çay içmek demir emilimini azaltır, PPI de demir emilimini azaltabilir; yorgunluk ve saç dökülmesi ile ilişkili olabilir. Menopoz sonrası dönemde demir eksikliği varsa gizli kanama mutlaka araştırılmalıdır. D vitamini düşüklüğü: Yaş, mevsim ve az balık tüketimi risk oluşturur. Ayrıca tiroit fonksiyonları gibi diğer yorgunluk nedenleri de hekimce değerlendirilmelidir."
      },
      {
        "q": "IgG test sonucuna göre 24 gıdayı bırakmak neden iyi bir fikir değildir? Bunun yerine ne önerilebilir?",
        "answer": "IgG testleri uluslararası alerji kuruluşları tarafından gıda alerjisi veya intoleransı tanısında önerilmez; sıkça yenen gıdaların yüksek çıkması genellikle maruziyet ve toleransı yansıtır. 24 gıdanın çıkarılması protein, kalsiyum, lif ve mikrobesin alımını azaltır, zaten olası eksiklikleri olan biri için riski artırır ve gıda kaygısını tetikleyebilir. Bunun yerine: Önce hekim değerlendirmesi ve temel kan testleri; gluten şüphesi varsa gluten yerken çölyak testi; şişkinlik ve kabızlık için belirti günlüğü; gerekiyorsa sınırlı, hedefe yönelik (ör. yalnızca laktoz veya yalnızca 1-2 şüpheli gıda) ve kısa süreli bir eliminasyon ile planlı yeniden ekleme. Bu süreç bir diyetisyen eşliğinde yapılabilir."
      },
      {
        "q": "Mevcut ilaçlarıyla ilgili Nermin Hanım ne yapmalı, ne yapmamalıdır?",
        "answer": "PPI ve metformini kendi başına bırakmamalı veya dozunu değiştirmemelidir. PPI'ların ani bırakılması asit geri tepmesine (rebound) yol açabilir; metformin prediyabet/diyabet yönetiminin parçasıdır. Yapabileceği şey, hekimiyle bir randevuda şu soruları konuşmaktır: PPI kullanımının hâlâ gerekli olup olmadığı ve gerekirse kontrollü azaltma planı; metformin kullanımına bağlı B12 takibinin yapılması; magnezyum, D vitamini ve ferritin ölçümleri. Bu konuşma için semptom ve ilaç listesini yazılı götürmesi faydalı olur."
      },
      {
        "q": "Nermin Hanım'ın beslenmesinde ilk dört hafta için hangi somut, gerçekçi değişiklikler önerilebilir?",
        "answer": "1) Çayı yemeklerden en az bir saat uzaklaştırmak ve günde birkaç bardağını suyla değiştirmek; 2) Kahvaltıya protein eklemek (yumurta, ek peynir veya yoğurt) ve beyaz ekmeği tam tahıllı ekmek veya daha az miktarla değiştirmek; 3) Her öğüne bir avuç yeşillik veya salata (maydanoz, roka, semizotu) ile limon eklemek; 4) Haftada iki balık (hamsi, sardalya) hedeflemek; 5) İkindi bisküvisini bir avuç çiğ badem/ceviz ve meyveyle değiştirmek; 6) Lifi ve suyu yavaş yavaş artırarak kabızlığı desteklemek; 7) Bitki sayacı tutarak çeşitliliği artırmak. Bu değişiklikler hem olası eksiklikleri desteklemeye hem de kan şekeri dengesine katkı yapabilir; ancak eksiklik tanısı ve takviye kararı hekime aittir."
      }
    ]
  },
  "glossary": [
    {
      "term": "Makrobesin (makronütrient)",
      "def": "Vücudun büyük miktarlarda ihtiyaç duyduğu ve enerji sağlayan besin öğeleri: protein, yağ, karbonhidrat."
    },
    {
      "term": "Mikrobesin (mikronütrient)",
      "def": "Vücudun çok küçük miktarlarda ihtiyaç duyduğu vitamin ve mineraller; enzimlerin çalışması için gereklidir."
    },
    {
      "term": "Esansiyel amino asit",
      "def": "Vücudun kendisinin üretemediği, besinle alınması zorunlu olan dokuz amino asit."
    },
    {
      "term": "Sarkopeni",
      "def": "Yaşla birlikte kas kütlesi ve gücünün azalması; düşme, kırık ve bağımlılık riskini artırır."
    },
    {
      "term": "Omega-3 yağ asitleri (EPA, DHA, ALA)",
      "def": "Esansiyel çoklu doymamış yağ asitleri; EPA ve DHA balıkta, ALA ceviz ve keten tohumu gibi bitkilerde bulunur."
    },
    {
      "term": "İntrinsik faktör",
      "def": "Mideden salgılanan ve B12 vitamininin ince bağırsakta emilmesi için gerekli olan protein."
    },
    {
      "term": "Ferritin",
      "def": "Vücudun demir deposunu yansıtan kan testi; iltihap sırasında yanıltıcı şekilde yükselebilir."
    },
    {
      "term": "Fitonutrient",
      "def": "Bitkilerin kendilerini korumak için ürettiği, vitamin veya mineral olmayan biyolojik aktif maddeler (polifenoller, karotenoidler, glukozinolatlar vb.)."
    },
    {
      "term": "Hormesis",
      "def": "Küçük dozdaki bir stresin organizmanın savunma sistemlerini güçlendirmesi ilkesi."
    },
    {
      "term": "Nrf2",
      "def": "Hücre içinde koruyucu ve detoksifikasyon genlerini açan ana düzenleyici protein; sülforafan gibi maddelerle uyarılır."
    },
    {
      "term": "PREDIMED",
      "def": "İspanya'da yüksek kalp-damar riski olan yaklaşık 7.400 kişide Akdeniz diyetini düşük yağlı diyet önerisiyle karşılaştıran randomize çalışma."
    },
    {
      "term": "Eliminasyon diyeti",
      "def": "Şüpheli gıdaların belirli bir süre çıkarılıp tek tek planlı şekilde geri eklenmesiyle bireysel gıda reaksiyonlarını saptama yöntemi."
    },
    {
      "term": "Gıda alerjisi",
      "def": "Bir gıdaya karşı bağışıklık sisteminin (çoğunlukla IgE) verdiği, ciddi ve hızlı gelişebilen tepki."
    },
    {
      "term": "Gıda intoleransı",
      "def": "Bağışıklık sistemi dışı mekanizmalarla (ör. laktaz enzimi azlığı) gelişen, genellikle doza bağlı tepki."
    },
    {
      "term": "NOVA sınıflaması",
      "def": "Gıdaları işlenme derecesine göre dört gruba ayıran sistem; Grup 4 ultra işlenmiş gıdalardır."
    }
  ]
});
