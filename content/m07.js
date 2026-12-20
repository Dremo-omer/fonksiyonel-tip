window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  "id": "m07",
  "no": 7,
  "title": "Biyotransformasyon ve Atılım (Detoksifikasyon)",
  "subtitle": "Karaciğerin kimya laboratuvarı, atılım yolları ve “detoks” efsaneleri",
  "scene": "liver",
  "objectives": [
    "Faz I, Faz II ve Faz III biyotransformasyonu klinik ilaç metabolizması üzerinden açıklayabilmek",
    "Klinikte önemli CYP450 ve P-gp inhibitör/indüktörlerini tanıyıp dar terapötik indeksli ilaçlarda etkileşim riskini sıralayabilmek",
    "Konjugasyon yollarını, Gilbert ve NAT2 gibi farmakogenetik örnekleri ve homosistein yüksekliğinin değerlendirme sırasını bilmek",
    "Atılım yollarını; böbrek fonksiyonuna göre doz ayarını ve karaciğer enzim yüksekliğinin iş akışını uygulayabilmek",
    "Mesleki ve çevresel maruziyet öyküsünü yapılandırılmış biçimde alıp validasyonlu biyobelirteçleri seçebilmek",
    "Greyfurt, sarı kantaron ve diğer önemli bitki-ilaç etkileşimlerini yönetebilmek",
    "Ticari detoks kürlerini, provoke idrar testini ve gereksiz şelasyonu bilimsel olarak eleştirebilmek; şelasyonun gerçek endikasyonlarını bilmek"
  ],
  "lessons": [
    {
      "id": "m07-l1",
      "title": "Biyotransformasyona Giriş ve Faz I: CYP450 Enzimleri",
      "minutes": 35,
      "scene": "liver",
      "sceneState": "balanced",
      "sceneCaption": "Ne görüyorsunuz: Karaciğerdeki biyotransformasyon “üretim bandı”. Soldan giren bir madde önce Faz I'de değiştiriliyor, sonra Faz II'de bir “etiket” takılıyor ve en sonunda atılıma gönderiliyor. Bantların dengeli hızda aktığına dikkat edin.",
      "blocks": [
        {
          "type": "p",
          "text": "“Detoks” kelimesi bugün daha çok meyve suyu kürleri ve pahalı paketlerle anılıyor. Oysa vücudumuzun gerçek ve son derece gelişmiş bir “detoksifikasyon” sistemi vardır ve bu sistem saniye saniye, biz farkında olmadan çalışır. Bilimsel olarak bu sürece **biyotransformasyon** denir: Vücudun, kendi ürettiği (hormonlar, bilirubin gibi) ve dışarıdan aldığı (ilaçlar, alkol, besin katkıları, çevresel kimyasallar) maddeleri kimyasal olarak dönüştürerek atılabilir hâle getirmesi."
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "Neden “dönüştürmek” gerekiyor?",
          "text": "Vücuda giren yabancı maddelerin (ksenobiyotikler) çoğu **yağda çözünür**. Yağda çözünen maddeler hücre zarlarından kolayca geçer ve yağ dokusunda birikebilir; idrarla atılamazlar çünkü böbrekte geri emilirler. Biyotransformasyonun temel amacı, bu maddeleri **suda çözünür** hâle getirmektir. Böylece idrar veya safra yoluyla atılabilirler. Bir benzetme: Yağlı bir tencereyi yalnızca suyla yıkayamazsınız; önce deterjanla yağı “suyla karışabilir” hâle getirmeniz gerekir."
        },
        {
          "type": "h",
          "text": "Biyotransformasyonun genel akışı"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "Faz I: Fonksiyonelleştirme",
              "text": "Maddeye reaktif bir “kulp” eklenir veya açığa çıkarılır (oksidasyon, redüksiyon, hidroliz). Çoğunlukla CYP450 enzimleri çalışır. Ürün bazen daha az, bazen de **daha zararlı** olabilir."
            },
            {
              "title": "Faz II: Konjugasyon",
              "text": "Bu kulpa büyük, suda çözünür bir molekül (glukuronik asit, sülfat, glutatyon, glisin, metil veya asetil grubu) bağlanır. Ürün genellikle daha az zararlı ve daha kolay atılabilir hâle gelir."
            },
            {
              "title": "Faz III: Taşıma ve atılım",
              "text": "Taşıyıcı proteinler bu dönüştürülmüş maddeleri hücreden dışarı, safraya veya kana (sonra böbreğe) pompalar. Son durak idrar veya dışkıdır."
            }
          ]
        },
        {
          "type": "p",
          "text": "Bu süreçlerin çoğu **karaciğerde** gerçekleşir; ancak bağırsak duvarı, böbrekler, akciğerler ve cilt de biyotransformasyon enzimleri taşır. Özellikle ince bağırsak duvarındaki enzimler, ağızdan alınan ilaçların ve besin maddelerinin önemli bir kısmını daha karaciğere ulaşmadan dönüştürür. Bu ilk geçişte gerçekleşen dönüşüme **ilk geçiş metabolizması** denir."
        },
        {
          "type": "h",
          "text": "Faz I'in yıldızları: Sitokrom P450 (CYP450) enzimleri"
        },
        {
          "type": "p",
          "text": "Sitokrom P450'ler, demir içeren bir enzim ailesidir. İnsanda 50'den fazla CYP geni tanımlanmıştır; ancak ilaç metabolizmasının büyük kısmını bir avuç enzim yapar. Bu enzimlerin adları bir “aile-alt aile-üye” sistemine göre verilir: Örneğin CYP3A4'te 3 aileyi, A alt aileyi, 4 ise üyeyi belirtir."
        },
        {
          "type": "table",
          "head": [
            "Enzim",
            "Örnek görevleri",
            "Etkileyen bazı faktörler"
          ],
          "rows": [
            [
              "CYP3A4",
              "Kullanılan ilaçların yaklaşık yarısının metabolizmasında rol alır (bazı statinler, kalsiyum kanal blokerleri, bazı immünsüpresifler, doğum kontrol hapları); steroid hormonlar",
              "Greyfurt (inhibe eder, özellikle bağırsakta), sarı kantaron (indükler, yani hızlandırır), bazı antibiyotik ve mantar ilaçları"
            ],
            [
              "CYP1A2",
              "Kafein, bazı psikiyatri ilaçları, teofilin; bazı çevresel kanserojenlerin aktivasyonu",
              "Sigara dumanı ve közlenmiş/kömürde pişmiş et (indükler), brokoli-lahana grubu sebzeler (indükleyebilir), bazı ilaçlar (inhibe eder)"
            ],
            [
              "CYP2D6",
              "Bazı antidepresanlar, beta blokerler, kodein (morfine dönüşür), tamoksifen",
              "Genetik farklılıklar çok belirgindir: bazı kişiler “yavaş”, bazıları “ultra hızlı” metabolizördür"
            ],
            [
              "CYP2C9 / CYP2C19",
              "Varfarin, bazı ağrı kesiciler (2C9); klopidogrel, bazı mide koruyucular (2C19)",
              "Genetik farklılıklar; ilaç etkileşimleri"
            ],
            [
              "CYP2E1",
              "Alkol, parasetamol (asetaminofen) metabolizmasının bir kısmı, bazı çözücüler",
              "Kronik alkol kullanımı (indükler); oksidatif stres üretimi yüksektir"
            ]
          ]
        },
        {
          "type": "h",
          "text": "Faz I'in karanlık yüzü: Reaktif ara ürünler"
        },
        {
          "type": "p",
          "text": "Faz I bazen zararsız bir maddeyi **daha reaktif** bir ara ürüne çevirir. Bu ara ürün hemen Faz II tarafından etkisizleştirilmezse hücre proteinlerine ve DNA'ya zarar verebilir. Bu nedenle Faz I ile Faz II arasındaki **denge** çok önemlidir. Fonksiyonel tıpta bu durum şöyle anlatılır: Faz I hızlı, Faz II yavaş çalışırsa “bant üzerinde reaktif ara ürünler birikir”."
        },
        {
          "type": "case",
          "title": "Klasik örnek: Parasetamol (asetaminofen)",
          "text": "Normal dozda parasetamolün büyük kısmı doğrudan Faz II (glukuronidasyon ve sülfasyon) ile güvenle atılır. Küçük bir kısmı ise CYP2E1 ve diğer CYP enzimleriyle NAPQI adlı çok reaktif bir ara ürüne dönüşür. NAPQI normalde hemen **glutatyon** ile bağlanıp zararsız hâle getirilir. Aşırı dozda veya glutatyon depoları tükenmişken (uzun açlık, ağır kronik alkol kullanımı, ciddi yetersiz beslenme) NAPQI birikir ve karaciğer hücrelerini öldürür. Acil serviste kullanılan panzehir **N-asetilsistein (NAC)**, glutatyon yapımı için gerekli sisteini sağlayarak işe yarar. Bu örnek, Faz I-Faz II dengesinin ve glutatyonun önemini tıbbın en net biçimde gösterdiği durumlardan biridir. Parasetamol dozları mutlaka prospektüse ve hekim önerisine uygun kullanılmalıdır."
        },
        {
          "type": "scene",
          "scene": "liver",
          "state": "overload",
          "caption": "Şimdi aşırı yüklenmiş bandı görüyorsunuz: Faz I'den çıkan reaktif ara ürünler Faz II'nin kapasitesini aşınca bant üzerinde birikiyor. Bu, aşırı alkol, bazı ilaç dozları veya yoğun kimyasal maruziyet gibi durumlarda olabilecekleri temsil eder."
        },
        {
          "type": "h",
          "text": "İndüksiyon ve inhibisyon: Enzimlerin “gaz ve fren” pedalları"
        },
        {
          "type": "list",
          "items": [
            "**İndüksiyon (indükleme):** Bazı maddeler CYP enzimlerinin miktarını artırır. Sonuç: O enzimle yıkılan ilaçlar daha hızlı temizlenir ve etkisi azalabilir. Örnek: Sigara CYP1A2'yi indükler; sigarayı bırakan bir kişide bu enzimle yıkılan bazı ilaçların (ör. klozapin) kan düzeyi yükselebilir. Klozapin veya olanzapin kullanan hastada sigara bırakımı doz ayarı ve düzey izlemi gerektirir; nikotin replasmanı CYP1A2'yi indüklemez.",
            "**İnhibisyon (baskılama):** Bazı maddeler enzimi yavaşlatır. Sonuç: İlaç vücutta birikir, yan etki ve toksisite riski artar. Örnek: Greyfurt, bağırsaktaki CYP3A4'ü baskılar.",
            "**Genetik farklılıklar (polimorfizmler):** Aynı ilaç, aynı dozda, farklı kişilerde çok farklı kan düzeyleri oluşturabilir. Farmakogenetik testler bazı ilaçlarda (ör. bazı onkoloji ilaçları, klopidogrel, kodein) klinik olarak kullanılmaktadır; ancak ticari “detoks gen paneli” sonuçlarıyla beslenme ve takviye reçetelemek kanıta dayalı değildir."
          ]
        },
        {
          "type": "table",
          "head": [
            "Mekanizma",
            "Klinikte önemli örnekler",
            "Tipik sonuç"
          ],
          "rows": [
            [
              "Güçlü CYP3A4 inhibitörü",
              "Klaritromisin, itrakonazol/ketokonazol, ritonavir; greyfurt (bağırsak düzeyinde)",
              "Simvastatin/atorvastatin ile rabdomiyoliz, kalsiyum kanal blokeriyle hipotansiyon, takrolimus toksisitesi"
            ],
            [
              "Orta CYP3A4 inhibitörü",
              "Diltiazem, verapamil, flukonazol, eritromisin",
              "Simvastatin dozu sınırlanır"
            ],
            [
              "Güçlü indüktör (CYP3A4 + P-gp)",
              "Rifampisin, karbamazepin, fenitoin, sarı kantaron",
              "OKS, DOAK, takrolimus, bazı antiretroviral ve onkoloji ilaçlarında etki kaybı"
            ],
            [
              "Güçlü CYP2D6 inhibitörü",
              "Fluoksetin, paroksetin, bupropion",
              "Tamoksifenden endoksifen oluşumu azalır; kodein ve tramadol analjezisi zayıflar"
            ],
            [
              "CYP1A2 inhibitörü / indüktörü",
              "Fluvoksamin, siprofloksasin (inhibitör); sigara dumanı (indüktör)",
              "Klozapin, olanzapin, teofilin, kafein düzeylerinde büyük değişim"
            ],
            [
              "CYP2C9 / 2C19",
              "Flukonazol, amiodaron, metronidazol (varfarin ↑); omeprazol (klopidogrel aktivasyonu ↓)",
              "INR artışı ve kanama; antiplatelet etki kaybı"
            ]
          ]
        },
        {
          "type": "priority",
          "title": "Yeni ilaç veya takviye eklerken etkileşim değerlendirme sırası",
          "items": [
            {
              "title": "Dar terapötik indeksli ilaç var mı?",
              "why": "Varfarin, digoksin, lityum, takrolimus/siklosporin, klozapin, antiepileptikler, levotiroksin: küçük düzey değişimi büyük klinik sonuç doğurur."
            },
            {
              "title": "Tam liste: reçetesiz ilaç, bitkisel ürün, çay, greyfurt, alkol, sigara",
              "why": "Hastalar bitkisel ürünleri çoğu zaman kendiliğinden söylemez; açıkça sorulmalıdır."
            },
            {
              "title": "Mekanizmayı eşleştir",
              "why": "Substrat mı, inhibitör mü, indüktör mü? İnhibisyon günler, indüksiyon 1–2 hafta içinde ortaya çıkar ve aynı sürede söner."
            },
            {
              "title": "Klinik önemini güvenilir bir etkileşim kaynağından doğrula",
              "why": "Teorik etkileşimlerin çoğu klinik değildir; önemli olanları ayırmak gereksiz alarmı önler."
            },
            {
              "title": "Alternatif seç, dozu ayarla veya düzey izle",
              "why": "Ör. klaritromisin yerine azitromisin; simvastatin yerine pravastatin; INR veya ilaç düzeyi takibi."
            },
            {
              "title": "Hastaya ve eczacıya yazılı bilgi ver",
              "why": "Tek eczane ve güncel ilaç listesi etkileşimlerin en etkili güvenlik ağıdır."
            }
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Kanıt düzeyi",
          "text": "**Güçlü kanıt:** CYP450 enzimlerinin ilaç metabolizmasındaki rolü, indüksiyon ve inhibisyon etkileşimleri, parasetamol-glutatyon ilişkisi. **Orta düzey kanıt:** Brokoli-lahana grubu sebzelerin ve közlenmiş etin insanlarda CYP1A2 aktivitesini değiştirebildiği. **Zayıf veya tartışmalı kanıt:** Sağlıklı kişilerde belirli besin veya takviyelerle Faz I ve Faz II'nin “dengelenerek” belirtilerin düzeltileceği iddiaları; bu alandaki çoğu fonksiyonel tıp protokolü insanda kontrollü çalışmalarla test edilmemiştir."
        }
      ],
      "quiz": [
        {
          "q": "Faz I için hangisi doğrudur?",
          "options": [
            "Ürünü her zaman zararsız hâle getirir",
            "Bazen daha reaktif ve zararlı ara ürünler oluşturabilir; bu yüzden Faz II ile dengede olmalıdır",
            "Yalnızca böbrekte gerçekleşir",
            "Glutatyon bağlanması Faz I'dir"
          ],
          "answer": 1,
          "explain": "Faz I, maddeye reaktif bir kulp ekler. Faz II bu ara ürünü hızla bağlayamazsa hücre hasarı oluşabilir; NAPQI bunun klasik örneğidir."
        },
        {
          "q": "Uzun yıllar sigara içen ve düzenli ilaç kullanan bir kişi sigarayı bırakmaya karar verdi. Neden hekimini bilgilendirmelidir?",
          "options": [
            "Sigarayı bırakmak ilaçları etkilemez",
            "Sigara CYP1A2'yi indüklediği için bırakınca bu enzimle yıkılan bazı ilaçların kan düzeyi yükselebilir",
            "Sigarayı bırakınca tüm ilaçlar kesilmelidir",
            "Yalnızca vitamin ihtiyacı değişir"
          ],
          "answer": 1,
          "explain": "İndüksiyon ortadan kalktığında enzim aktivitesi azalır; bazı ilaçların dozunun yeniden ayarlanması gerekebilir. Sigarayı bırakmak elbette çok değerlidir; yalnızca ilaç takibi gerekir."
        },
        {
          "q": "Parasetamol zehirlenmesinde N-asetilsisteinin (NAC) işe yaramasının nedeni nedir?",
          "options": [
            "Parasetamolü mideden boşaltır",
            "Glutatyon yapımı için sistein sağlayarak reaktif NAPQI'nin etkisizleştirilmesine yardım eder",
            "CYP enzimlerini indükler",
            "Böbrekleri hızlandırır"
          ],
          "answer": 1,
          "explain": "Glutatyon üç amino asitten yapılır ve sistein çoğu zaman sınırlayıcı olandır. NAC, glutatyon depolarını yenileyerek NAPQI'nin bağlanmasını sağlar."
        },
        {
          "q": "Tamoksifen kullanan 46 yaşında bir kadına sıcak basmaları için paroksetin başlanması planlanıyor. En doğru yorum hangisidir?",
          "options": [
            "Uygun seçimdir, etkileşim yoktur",
            "Paroksetin güçlü CYP2D6 inhibitörüdür ve tamoksifenin aktif metaboliti endoksifeni azaltabilir; venlafaksin veya gabapentin gibi alternatifler tercih edilir",
            "Tamoksifen dozu iki katına çıkarılmalıdır",
            "Paroksetin yalnızca greyfurtla etkileşir"
          ],
          "answer": 1,
          "explain": "Tamoksifen bir ön ilaçtır; CYP2D6 ile endoksifene dönüşür. Güçlü 2D6 inhibitörleri (paroksetin, fluoksetin, bupropion) bu dönüşümü azaltır. Sıcak basmasında zayıf 2D6 etkili alternatifler onkoloji ile birlikte seçilir."
        },
        {
          "type": "order",
          "q": "Yeni bir ilaç veya takviye eklerken etkileşim değerlendirmesini sıralayın.",
          "items": [
            "Dar terapötik indeksli ilaç var mı kontrol et",
            "Reçetesiz ve bitkisel ürünler dahil tam listeyi al",
            "Substrat-inhibitör-indüktör mekanizmasını eşleştir",
            "Klinik önemini güvenilir kaynakla doğrula",
            "Alternatif seç, dozu ayarla veya izlem planla"
          ],
          "explain": "Risk en çok dar terapötik indeksli ilaçlarda yoğunlaşır; eksik liste en sık hata kaynağıdır; mekanizma ve klinik önem doğrulandıktan sonra somut bir yönetim kararı verilir."
        }
      ],
      "pearls": [
        "Sigarayı bırakan klozapin hastası: CYP1A2 indüksiyonu yaklaşık bir haftada kalkar, düzey yükselir; nikotin bandı indüklemez.",
        "Simvastatin + klaritromisin = rabdomiyoliz riski; kısa antibiyotik kürü için bile statine ara verin veya azitromisin seçin.",
        "Tamoksifen kullanan kadında sıcak basmasına paroksetin veya fluoksetin değil; güçlü CYP2D6 inhibitörleri endoksifeni azaltır.",
        "İnhibisyon günler içinde başlar; indüksiyon 1–2 haftada kurulur ve kesildikten sonra 1–2 hafta sürer.",
        "Parasetamol toksisitesinde NAC gerçek bir panzehirdir: glutatyonu yenileyerek NAPQI'yi bağlar.",
        "CYP2D6 ultra hızlı metabolizörde kodein morfine fazla dönüşür; çocukta ve emziren annede ölümcül olabilir."
      ]
    },
    {
      "id": "m07-l2",
      "title": "Faz II Konjugasyon Yolları ve Faz III Taşıyıcılar",
      "minutes": 40,
      "scene": "liver",
      "sceneState": "balanced",
      "sceneCaption": "Ne görüyorsunuz: Faz II istasyonuna odaklanın. Faz I'den gelen her moleküle farklı “etiketler” takılıyor. Her etiket ayrı bir konjugasyon yolunu temsil eder; etiketlenen moleküller suda çözünür hâle gelip Faz III taşıyıcılarına gönderilir.",
      "blocks": [
        {
          "type": "p",
          "text": "Faz II'ye **konjugasyon** (bağlama) fazı denir. Burada Faz I'de “kulp” kazanmış moleküle ya da doğrudan uygun bir kulpu olan maddeye, vücudun ürettiği küçük ve suda çözünür bir molekül bağlanır. Bunu bir kargo şirketine benzetebilirsiniz: Faz I paketi hazırlar, Faz II pakete doğru adres etiketini yapıştırır, Faz III ise paketi kamyona yükleyip gönderir. Her etiketin yapımı için hammaddeye ihtiyaç vardır; bu hammaddeler büyük ölçüde **beslenmeden** gelir."
        },
        {
          "type": "h",
          "text": "Altı ana Faz II yolu"
        },
        {
          "type": "table",
          "head": [
            "Yol",
            "Ne bağlanır?",
            "Örnek maddeler",
            "Beslenme bağlantısı"
          ],
          "rows": [
            [
              "Glukuronidasyon",
              "Glukuronik asit (UGT enzimleri)",
              "Bilirubin, östrojenler, tiroit hormonları, parasetamol, birçok ilaç ve çevresel kimyasal",
              "Glukozdan türetilir; enerji yeterliliği; turpgiller bazı UGT'leri indükleyebilir"
            ],
            [
              "Sülfasyon",
              "Sülfat grubu (SULT enzimleri, PAPS)",
              "Steroid hormonlar, tiroit hormonları, nörotransmitterler, parasetamol, bazı fenoller",
              "Kükürtlü amino asitler (sistein, metiyonin) için yeterli protein; soğan, sarımsak, yumurta, turpgiller"
            ],
            [
              "Metilasyon",
              "Metil grubu (SAMe, COMT gibi enzimler)",
              "Katekol östrojenler, adrenalin, dopamin, histamin, bazı ağır metaller (arsenik)",
              "Folat, B12, B6, kolin, betain, metiyonin: yeşil yapraklılar, baklagiller, yumurta, balık"
            ],
            [
              "Glutatyon konjugasyonu",
              "Glutatyon (GST enzimleri)",
              "Reaktif ara ürünler (NAPQI), bazı pestisitler, ağır metaller, oksidatif stres ürünleri",
              "Sistein, glisin, glutamat (protein); selenyum; turpgillerdeki sülforafan GST'yi destekler"
            ],
            [
              "Asetilasyon",
              "Asetil grubu (NAT enzimleri)",
              "Bazı ilaçlar (izoniazid, sülfonamidler), aromatik aminler (sigara dumanı, kömürde pişmiş et)",
              "Asetil-KoA; B5 vitamini (pantotenik asit). Genetik olarak “hızlı” ve “yavaş” asetilleyiciler vardır"
            ],
            [
              "Amino asit konjugasyonu",
              "Glisin, taurin, glutamin",
              "Safra asitleri (glisin ve taurinle bağlanır), benzoat (glisinle hippürik aside dönüşür)",
              "Yeterli protein; glisinden zengin kaynaklar (et suyu, kolajenli dokular, baklagiller)"
            ]
          ]
        },
        {
          "type": "h",
          "text": "Yolları tek tek tanıyalım"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "1. Glukuronidasyon: En büyük kapasiteli yol",
              "text": "Vücudun en yüksek kapasiteli konjugasyon yoludur. Bilirubinin (eski kırmızı kan hücrelerinin yıkım ürünü) atılması da bu yolla olur. **Gilbert sendromu**, toplumda yaklaşık her 20 kişiden birini etkileyebilen, UGT1A1 enziminin genetik olarak biraz daha yavaş çalıştığı zararsız bir durumdur; açlık ve stresle bilirubin hafifçe yükselir, göz akında hafif sararma olabilir. Önemli bir nokta: Glukuronidasyonla bağlanıp safraya atılan maddeler (ör. östrojen) bağırsakta bazı bakterilerin beta-glukuronidaz enzimi tarafından **çözülüp** yeniden emilebilir (Ders 3)."
            },
            {
              "title": "2. Sülfasyon: Yüksek afinite, düşük kapasite",
              "text": "Sülfasyon düşük dozlarda çok etkilidir ama kapasitesi sınırlıdır ve kolay doyar. Parasetamolde yüksek dozlarda sülfasyon doyduğunda daha fazla madde CYP yoluna kayar ve NAPQI artar. Sülfat havuzu, kükürtlü amino asitlerden beslenir; bu yüzden yeterli protein alımı önemlidir."
            },
            {
              "title": "3. Metilasyon: Vücudun evrensel etiketleme sistemi",
              "text": "Metilasyon, bir metil grubunun (bir karbon, üç hidrojen) bir moleküle eklenmesidir. Yalnızca detoksifikasyonda değil; DNA'nın hangi genlerinin açık-kapalı olacağını belirlemede (epigenetik), nörotransmitter yapımında ve homosistein döngüsünde de görev alır. Ana metil vericisi **SAMe**'dir (S-adenozilmetiyonin). SAMe'nin yenilenmesi folat, B12, B6, kolin ve betaine bağlıdır. COMT enzimi, östrojenin katekol formlarını ve adrenalin/dopamini metilleyerek etkisizleştirir."
            },
            {
              "title": "4. Glutatyon konjugasyonu: Reaktif maddelerin süpürgesi",
              "text": "Glutatyon, hücrelerin ana antioksidanı ve en güçlü bağlayıcısıdır. Glutatyon S-transferaz (GST) enzimleri, reaktif ara ürünleri glutatyona bağlar. GSTM1 gibi bazı GST genlerinin tamamen eksik olduğu ([[null]]) varyantlar toplumda yaygındır; bu kişilerde turpgillerden gelen izotiyosiyanatların vücutta daha uzun kaldığı gösterilmiştir. Glutatyon üretimi için protein ve selenyum gereklidir."
            },
            {
              "title": "5. Asetilasyon: Hızlı ve yavaş insanlar",
              "text": "NAT2 enzimindeki genetik farklılıklar nedeniyle insanlar “hızlı” veya “yavaş asetilleyici” olabilir. Yavaş asetilleyicilerde tüberküloz ilacı izoniazid gibi bazı ilaçların yan etkileri daha sık görülür. Bu, farmakogenetiğin tıpta ilk tanımlanan örneklerinden biridir."
            },
            {
              "title": "6. Amino asit konjugasyonu",
              "text": "Safra asitleri karaciğerde glisin veya taurin ile bağlanarak safraya verilir. Gıda koruyucusu olarak kullanılan sodyum benzoat da glisinle bağlanıp hippürik asit olarak idrarla atılır. Protein yetersizliğinde bu yolun kapasitesi azalabilir."
            }
          ]
        },
        {
          "type": "scene",
          "scene": "dna",
          "state": "methylation",
          "caption": "DNA sarmalı üzerindeki küçük metil gruplarına bakın. Aynı metilasyon kimyası hem detoksifikasyonda maddeleri etiketlemek hem de genleri “susturmak” için kullanılır. Folat, B12 ve kolin bu sistemin hammaddeleridir."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Metilasyon ve MTHFR: Dengeli bakış",
          "text": "**Güçlü kanıt:** Folat, B12 ve B6 eksiklikleri homosisteini yükseltir ve metilasyonu bozar; bu eksiklikler tedavi edilmelidir. **Zayıf veya tartışmalı kanıt:** MTHFR gen varyantlarına göre herkesin “metillenmiş folat” kullanması gerektiği veya bu varyantların çok sayıda hastalığın nedeni olduğu iddiaları. Ana akım kılavuzlar rutin MTHFR testini önermez. Yüksek doz metil donörü takviyeleri herkes için zararsız değildir."
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Homosistein: Belirteç mi, hedef mi?",
          "text": "**Güçlü kanıt:** Yüksek homosistein kardiyovasküler olay ve demansla ilişkilidir; B12 ve folat eksikliğinin duyarlı göstergesidir. **Önemli negatif kanıt:** Büyük randomize çalışmalar (HOPE-2, NORVIT ve diğerleri) B vitaminleriyle homosisteini düşürmenin miyokard enfarktüsünü azaltmadığını gösterdi; inmede küçük bir azalma sinyali vardır. Bu yüzden homosistein, “düşürülecek bir sayı” olmaktan çok **nedeni aranacak bir bulgudur**."
        },
        {
          "type": "priority",
          "title": "Homosistein yüksekliğinde değerlendirme sırası",
          "items": [
            {
              "title": "B12 ve folat durumu (gerekirse MMA)",
              "why": "En sık ve tedavi edilebilir nedendir; MMA yüksekliği B12 eksikliğini ayırır."
            },
            {
              "title": "Böbrek fonksiyonu",
              "why": "eGFR düştükçe homosistein yükselir; KBH'de yorum farklıdır."
            },
            {
              "title": "Hipotiroidi ve ilaçlar",
              "why": "Metformin, PPI, metotreksat, levodopa, antiepileptikler ve nitröz oksit homosisteini yükseltir."
            },
            {
              "title": "Diyet ve yaşam tarzı",
              "why": "Vegan beslenme, alkol, sigara ve yüksek kahve tüketimi katkıda bulunur."
            },
            {
              "title": "Eksikliği gider: önce B12",
              "why": "B12 eksikliğinde yalnız folat vermek nörolojik hasarı maskeler."
            },
            {
              "title": "MTHFR genotipi en son ve nadiren",
              "why": "Çoğu hastada yönetimi değiştirmez; folat durumu yeterliyse etkisi küçüktür."
            }
          ]
        },
        {
          "type": "h",
          "text": "Faz III: Taşıyıcılar ve son kapı"
        },
        {
          "type": "p",
          "text": "Faz II'den çıkan suda çözünür moleküller hücreden kendiliğinden çıkamaz; zar üzerindeki **taşıyıcı pompalar** tarafından dışarı atılırlar. Bu pompaların en bilinenleri **P-glikoprotein (P-gp, MDR1)** ve **MRP** (çoklu ilaç direnci ile ilişkili proteinler) ailesidir. Bu taşıyıcılar karaciğerde maddeleri safraya, böbrekte idrara, bağırsakta ise bağırsak boşluğuna geri pompalar. Bağırsak duvarındaki P-gp, ağızdan alınan bazı ilaçların emilimini sınırlayan bir “kapı bekçisi” gibi çalışır. Sarı kantaron P-gp'yi de indükler; bu yüzden digoksin gibi bazı ilaçların kan düzeyini düşürebilir."
        },
        {
          "type": "callout",
          "tone": "tip",
          "title": "Faz III'ün pratik anlamı: Atılım yolu açık olmalı",
          "text": "Karaciğer ne kadar iyi çalışırsa çalışsın, safra akışı ve bağırsak düzeni bozuksa veya böbrekler yeterli sıvı alamıyorsa atılım aksar. Fonksiyonel tıpta bu yüzden “önce kanalları aç” denir: düzenli bağırsak hareketi (yeterli lif ve su), yeterli sıvı alımı ve hareket. Bunlar hiçbir “detoks paketinin” sağlayamayacağı temel destektir."
        }
      ],
      "quiz": [
        {
          "q": "Hafif bilirubin yüksekliği olan, açlıkta göz akı hafif sararan ama karaciğer testleri normal olan genç bir kişide en olası zararsız neden hangisidir?",
          "options": [
            "Karaciğer kanseri",
            "Gilbert sendromu",
            "Sarı kantaron kullanımı",
            "Asetilasyon fazlalığı"
          ],
          "answer": 1,
          "explain": "Gilbert sendromunda UGT1A1 enzimi biraz yavaş çalışır; açlık ve stresle bilirubin hafifçe yükselir. Tanıyı hekim koyar; genellikle tedavi gerekmez."
        },
        {
          "q": "Metilasyon döngüsünün ana metil vericisi ve onu yenileyen besinler hangisidir?",
          "options": [
            "Glutatyon; C vitamini",
            "SAMe; folat, B12, B6, kolin ve betain",
            "Glisin; demir",
            "Sülfat; kalsiyum"
          ],
          "answer": 1,
          "explain": "SAMe metil gruplarını verir; döngünün devamı için folat, B12, B6, kolin ve betain gibi besinler gerekir."
        },
        {
          "q": "Sülfasyonun özelliği hangisidir?",
          "options": [
            "Kapasitesi sınırsızdır",
            "Düşük dozda çok etkilidir ama kolay doyar; kükürtlü amino asitlerden beslenir",
            "Yalnızca bitkilerde bulunur",
            "Safra asitlerini bağlayan tek yoldur"
          ],
          "answer": 1,
          "explain": "Sülfasyon yüksek afiniteli ama düşük kapasitelidir. Yeterli protein ve kükürtlü besinler sülfat havuzunu destekler."
        },
        {
          "q": "P-glikoprotein (P-gp) hakkında hangisi doğrudur?",
          "options": [
            "Bir Faz I enzimidir",
            "Maddeleri hücreden dışarı pompalayan Faz III taşıyıcısıdır; bağırsakta bazı ilaçların emilimini sınırlar",
            "Yalnızca kaslarda bulunur",
            "Glutatyon üretir"
          ],
          "answer": 1,
          "explain": "P-gp bir dışa atım pompasıdır. İndüklendiğinde (örneğin sarı kantaron ile) bazı ilaçların kan düzeyi düşebilir."
        },
        {
          "type": "order",
          "q": "Homosisteini 24 µmol/L bulunan 66 yaşında bir hastada değerlendirmeyi sıralayın.",
          "items": [
            "B12 ve folat durumunu (gerekirse MMA ile) değerlendir",
            "Böbrek fonksiyonuna bak",
            "Hipotiroidi ve ilaç nedenlerini sorgula",
            "Diyet ve yaşam tarzı katkısını değerlendir",
            "Saptanan eksikliği B12 öncelikli olarak gider"
          ],
          "explain": "Eksiklikler en sık ve tedavi edilebilir nedendir; böbrek fonksiyonu yorumu değiştirir; ilaçlar ve tiroid sık atlanır; tedavide B12, folattan önce düzeltilir. MTHFR testi bu sıralamada nadiren karar değiştirir."
        }
      ],
      "pearls": [
        "Gilbert'li hastada irinotekan toksisitesi artar: UGT1A1*28 klinikte kullanılan gerçek bir farmakogenetik testtir.",
        "Açlıkta artan izole indirekt bilirubin, normal enzimler ve normal hemogram: Gilbert; ileri tetkik gerekmez.",
        "Homosisteini B vitaminiyle düşürmek miyokard enfarktüsünü azaltmadı; homosistein nedeni aranacak bulgudur.",
        "Homosistein yüksekse folattan önce B12: tek başına folat nörolojik B12 hasarını maskeler.",
        "Parasetamolde sülfasyon kolay doyar; açlık, alkol ve düşük protein NAPQI yükünü artırır.",
        "Yavaş asetilleyicide izoniazid nöropatisi ve hepatotoksisitesi daha sıktır; B6 profilaksisi standarttır."
      ]
    },
    {
      "id": "m07-l3",
      "title": "Atılım Yolları: Safra, Enterohepatik Dolaşım, Böbrekler, Akciğerler ve Cilt",
      "minutes": 30,
      "scene": "body",
      "sceneState": "liver",
      "sceneCaption": "Ne görüyorsunuz: Karaciğer vurgulanmış insan figürü. Karaciğerin hemen altında safra kesesine ve oradan bağırsağa uzanan yola; ayrıca böbreklere, akciğerlere ve vücudu saran cilde dikkat edin. Bunların hepsi atılım istasyonlarıdır.",
      "blocks": [
        {
          "type": "p",
          "text": "Biyotransformasyon maddeleri atılmaya hazır hâle getirir; ancak işin tamamlanması için onların vücuttan gerçekten **çıkması** gerekir. Vücudun başlıca atılım yolları şunlardır: **safra ve dışkı** (daha büyük moleküller, yağda çözünen maddelerin dönüştürülmüş hâlleri), **idrar** (küçük, suda çözünen moleküller), **akciğerler** (uçucu maddeler, karbondioksit) ve az miktarda **ter**. Her yolun kendine özgü güçlü ve zayıf yanları vardır."
        },
        {
          "type": "h",
          "text": "Safra ve enterohepatik dolaşım"
        },
        {
          "type": "p",
          "text": "Karaciğer her gün safra üretir. Safra, yağların sindirimine yardım etmenin yanı sıra bir **atılım sıvısıdır**: Bilirubin, kolesterol, bazı hormonların konjuge formları, ağır metallerin bir kısmı ve pek çok ilaç safrayla bağırsağa verilir. Burada önemli bir “geri dönüşüm” sistemi devreye girer."
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "1. Karaciğer → safra",
              "text": "Karaciğer, safra asitlerini ve konjuge edilmiş maddeleri safraya verir. Safra, safra kesesinde depolanır ve yemekle (özellikle yağlı yemekle) bağırsağa boşaltılır."
            },
            {
              "title": "2. Bağırsakta görev",
              "text": "Safra asitleri yağları emülsifiye eder. Konjuge maddeler dışkıyla atılmak üzere bağırsak boyunca ilerler."
            },
            {
              "title": "3. Geri emilim (enterohepatik dolaşım)",
              "text": "Safra asitlerinin büyük kısmı (yaklaşık yüzde 95) ileumda geri emilip portal ven yoluyla karaciğere döner ve yeniden kullanılır. Bu döngü günde birkaç kez tekrarlanır."
            },
            {
              "title": "4. Bakterilerin müdahalesi",
              "text": "Bazı bağırsak bakterileri **beta-glukuronidaz** enzimi üretir. Bu enzim, glukuronik asitle bağlanmış maddeleri (ör. östrojen) çözerek onları yeniden aktif ve emilebilir hâle getirir. Bu maddeler tekrar kana karışabilir. Östrojen metabolizmasını etkileyen bu bakteri genlerinin bütününe **estrobolom** denir."
            },
            {
              "title": "5. Lifin rolü",
              "text": "Lif, safra asitlerini ve bazı maddeleri bağlayarak dışkıyla atılmalarını kolaylaştırır; bağırsak geçiş süresini kısaltır ve mikrobiyomu dengeleyerek beta-glukuronidaz aktivitesini etkileyebilir. Kabızlık ise maddelerin bağırsakta daha uzun kalmasına ve geri emilim fırsatının artmasına yol açar."
            }
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Kanıt düzeyi: Estrobolom ve lif",
          "text": "**Güçlü kanıt:** Enterohepatik dolaşım ve safra asidi geri emilimi iyi bilinen fizyolojidir; kolesterol düşürücü bazı ilaçlar (safra asidi bağlayıcı reçineler) bu mekanizmayla çalışır. **Orta düzey kanıt:** Lifli beslenmenin dolaşımdaki östrojen düzeylerini bir miktar azaltabildiği. **Zayıf veya tartışmalı kanıt:** Kalsiyum D-glukarat gibi takviyelerin beta-glukuronidazı baskılayarak hormonla ilişkili hastalıkları önlediği iddiası; insan çalışmaları yetersizdir."
        },
        {
          "type": "h",
          "text": "Böbrekler: Kanın süzgeci"
        },
        {
          "type": "p",
          "text": "Böbrekler her gün yaklaşık 180 litre kanı süzer; bunun büyük kısmını geri emer ve yaklaşık 1–2 litre idrar oluşturur. Suda çözünen, küçük moleküllü maddeler (Faz II ürünlerinin çoğu, üre, ürik asit, birçok ilaç) idrarla atılır. Böbrek fonksiyonu yaşla azalır ve **eGFR** (tahmini glomerüler filtrasyon hızı) ile değerlendirilir. Böbrek fonksiyonu azalmış kişilerde pek çok ilacın ve takviyenin (magnezyum, potasyum, bazı bitkisel ürünler) dozu ayarlanmalı veya kullanılmamalıdır."
        },
        {
          "type": "list",
          "items": [
            "**Yeterli sıvı:** İdrar rengi açık saman sarısı olacak şekilde sıvı alımı, genel bir pratik göstergedir. Kalp yetersizliği ve ileri KBH'de sıvı kısıtlaması gerekebilir.",
            "**Böbreği zorlayanlar:** Düzenli NSAİİ kullanımı, kontrolsüz tansiyon ve diyabet, bazı bitkisel ürünler (ör. aristolokik asit içeren bitkiler ciddi böbrek hasarı ve kanserle ilişkilidir), aşırı yüksek doz C vitamini ve oksalattan zengin “yeşil [[smoothie]]” kürleri (yatkın kişilerde böbrek taşı ve oksalat nefropatisi).",
            "**Uyarı:** “Böbrek temizleme” kürlerinin bilimsel bir dayanağı yoktur; sağlıklı böbrekler zaten sürekli temizlik yapar."
          ]
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "Böbrek fonksiyonuna göre doz: Hangi formül?",
          "text": "Laboratuvarların verdiği eGFR (CKD-EPI) vücut yüzeyine göre standardizedir; birçok ilaç prospektüsü ise [[Cockcroft-Gault]] ile hesaplanan kreatinin klirensine göre doz verir. Düşük kilolu yaşlıda bu iki değer belirgin farklı olabilir; DOAK'lar ve aminoglikozitler gibi ilaçlarda prospektüsteki yönteme uyulur. Örnekler: Metformin eGFR < 30'da kontrendikedir, 30–45 arasında başlanmaz ve doz azaltılır; magnezyum takviyesi ve nitrofurantoin ileri KBH'de sorunludur. Kas kütlesi çok yüksek ya da çok düşük hastada sistatin C daha güvenilir eGFR verir."
        },
        {
          "type": "priority",
          "title": "Biyotransformasyon şikâyetiyle gelen hastada atılım yollarını değerlendirme sırası",
          "items": [
            {
              "title": "Böbrek fonksiyonu ve ilaç dozlarının uygunluğu",
              "why": "eGFR ve idrar albümini; düşük eGFR'de birikebilen ilaç ve takviyeler gözden geçirilir."
            },
            {
              "title": "Karaciğer testleri ve MASLD riski",
              "why": "ALT, AST, GGT, ALP, bilirubin; yağlanma ve alkol en sık nedenlerdir."
            },
            {
              "title": "Bağırsak düzeni ve kabızlığın nedeni",
              "why": "Hipotiroidi, opioid, kalsiyum kanal blokeri, demir ve antikolinerjikler sık atlanan nedenlerdir."
            },
            {
              "title": "Sıvı alımı",
              "why": "Kalp ve böbrek durumu izin veriyorsa idrar rengine göre ayarlanır."
            },
            {
              "title": "Lif ve mikrobiyom",
              "why": "Safra asidi ve konjuge maddelerin dışkıyla atılımını destekler."
            }
          ]
        },
        {
          "type": "h",
          "text": "Akciğerler ve cilt"
        },
        {
          "type": "p",
          "text": "**Akciğerler**, karbondioksit ve alkol gibi uçucu maddelerin bir kısmını atar (alkol testi bu yüzden nefesten yapılabilir). Aynı zamanda akciğerler, havadaki kirleticiler için bir **giriş kapısıdır**; bu nedenle iç ve dış hava kalitesi biyotransformasyon yükünü doğrudan etkiler (Ders 5)."
        },
        {
          "type": "p",
          "text": "**Cilt** terle su, tuz ve çok az miktarda başka maddeler atar. Bazı çalışmalarda terde ağır metaller ve bazı kimyasallar saptanmıştır; ancak terle atılan miktarlar, böbrek ve safra yoluyla atılanlara göre genellikle küçüktür. Sauna ve terlemenin kalp-damar sağlığı ve rahatlama üzerine bazı faydaları gözlemsel çalışmalarda bildirilmiştir; ancak “toksinleri terle atmak” amacıyla önerilmesinin kanıtı zayıftır. Yaşlıda, stabil olmayan kalp hastalığında, alkolle birlikte ve diüretik/antihipertansif kullananlarda sauna hipotansiyon ve senkop riski taşır."
        },
        {
          "type": "table",
          "head": [
            "Atılım yolu",
            "Başlıca atılan maddeler",
            "Destekleyen temel alışkanlık"
          ],
          "rows": [
            [
              "Safra ve dışkı",
              "Bilirubin, kolesterol, konjuge hormonlar, bazı metaller, büyük moleküllü ilaç metabolitleri",
              "Yeterli lif, su, düzenli bağırsak hareketi, sağlıklı mikrobiyom"
            ],
            [
              "İdrar",
              "Küçük, suda çözünür metabolitler, üre, ürik asit, birçok ilaç",
              "Yeterli sıvı, tansiyon ve şeker kontrolü, gereksiz NSAİİ'den kaçınma"
            ],
            [
              "Akciğerler",
              "Karbondioksit, alkol ve diğer uçucu maddeler",
              "Sigarasız yaşam, temiz iç hava, düzenli egzersiz"
            ],
            [
              "Cilt (ter)",
              "Su, tuz, az miktarda diğer maddeler",
              "Düzenli hareket; sauna yalnızca güvenli koşullarda"
            ]
          ]
        }
      ],
      "quiz": [
        {
          "q": "Beta-glukuronidaz enziminin önemi nedir?",
          "options": [
            "Safra üretir",
            "Glukuronik asitle bağlanmış maddeleri (ör. östrojen) çözerek yeniden emilebilir hâle getirebilir",
            "Böbrek taşlarını eritir",
            "Glutatyon üretir"
          ],
          "answer": 1,
          "explain": "Bu enzim bazı bağırsak bakterileri tarafından üretilir ve Faz II'de yapılan “etiketlemeyi” geri alabilir. Estrobolom kavramı bu mekanizmaya dayanır."
        },
        {
          "q": "Kronik kabızlık atılım açısından neden önemlidir?",
          "options": [
            "Hiçbir etkisi yoktur",
            "Maddelerin bağırsakta daha uzun kalmasına ve geri emilim fırsatının artmasına yol açabilir",
            "Böbrek fonksiyonunu artırır",
            "Safra üretimini durdurur"
          ],
          "answer": 1,
          "explain": "Bağırsak geçiş süresi uzadıkça konjuge maddelerin bakteriler tarafından çözülüp geri emilme olasılığı artar. Lif, sıvı ve hareket bu yüzden temel desteklerdir."
        },
        {
          "q": "Hangisi böbrekleri zorlayabilecek bir uygulamadır?",
          "options": [
            "Yeterli su içmek",
            "Oksalattan çok zengin yeşil smoothie kürleri ve düzenli NSAİİ kullanımı",
            "Tansiyonu kontrol altında tutmak",
            "Kan şekerini dengelemek"
          ],
          "answer": 1,
          "explain": "Yüksek oksalat yükü yatkın kişilerde taş ve oksalat nefropatisine yol açabilir; NSAİİ'ler böbrek kan akımını azaltabilir."
        },
        {
          "q": "Sauna ile “toksinleri terle atma” iddiası için en doğru değerlendirme hangisidir?",
          "options": [
            "Ana atılım yolu terdir",
            "Terle bazı maddeler atılsa da miktarları genellikle küçüktür; bu amaçla önerilmesinin kanıtı zayıftır",
            "Sauna herkes için risksizdir",
            "Ter böbreklerin yerini alabilir"
          ],
          "answer": 1,
          "explain": "Ana atılım yolları idrar ve safra-dışkıdır. Saunanın başka olası faydaları vardır, ancak yaşlılar ve kalp hastaları sıvı kaybı ve tansiyon düşüşü açısından dikkatli olmalıdır."
        },
        {
          "q": "Metformin 2×1000 mg kullanan 79 yaşında, 52 kg bir kadında eGFR 28 mL/dk/1,73 m² bulunuyor. En doğru yaklaşım hangisidir?",
          "options": [
            "Doz değişmez",
            "eGFR < 30'da metformin kontrendikedir; kesilir ve alternatif tedavi planlanır, böbrekle atılan diğer ilaçlar da gözden geçirilir",
            "Doz iki katına çıkarılır",
            "Yalnızca sıvı alımı artırılır"
          ],
          "answer": 1,
          "explain": "eGFR < 30'da laktik asidoz riski nedeniyle metformin kullanılmaz. Düşük kilolu yaşlıda Cockcroft-Gault klirensi daha da düşük olabilir; böbrekle atılan tüm ilaçlar aynı oturumda gözden geçirilir."
        }
      ],
      "pearls": [
        "Düşük kilolu yaşlıda eGFR ile [[Cockcroft-Gault]] klirensi farklı olabilir; DOAK dozunda prospektüsteki formülü kullanın.",
        "Metformin eGFR < 30'da kontrendike; 30–45'te başlanmaz ve doz azaltılır.",
        "Kabızlık enterohepatik geri emilimi artırır: östrojen ve safra asidi döngüsünde ilk düzeltilecek şey bağırsak düzenidir.",
        "Yeşil [[smoothie]] kürü + yüksek doz C vitamini: oksalat nefropatisi ve akut böbrek hasarı bildirilmiştir.",
        "Aristolokik asit içeren bitkiler böbrek yetmezliği ve üroteliyal kansere yol açar; “bitkisel” etiketli karışımları sorgulayın.",
        "Terle atılan toksin miktarı böbrek ve safraya kıyasla küçüktür; sauna detoks aracı değildir."
      ]
    },
    {
      "id": "m07-l4",
      "title": "Biyotransformasyonu Destekleyen Beslenme",
      "minutes": 30,
      "scene": "plate",
      "sceneState": "healthy",
      "sceneCaption": "Ne görüyorsunuz: Biyotransformasyonu destekleyen bir tabak. Brokoli-lahana grubu sebzeler, yeterli protein, renkli bitkiler ve lif kaynaklarının bir arada olduğuna dikkat edin. Bu tabak, Faz I, Faz II ve atılım yollarının hammaddelerini birlikte sağlar.",
      "blocks": [
        {
          "type": "p",
          "text": "Biyotransformasyon enzimleri ve konjugasyon molekülleri havadan oluşmaz: Proteinden, vitaminlerden, minerallerden ve bitkisel bileşiklerden yapılır. Bu derste karaciğerin “kimya laboratuvarına” hangi malzemeleri göndermemiz gerektiğini öğreneceğiz. İyi haber şu ki, bunun için özel ve pahalı ürünler değil, iyi kurgulanmış gündelik bir beslenme yeterlidir."
        },
        {
          "type": "h",
          "text": "Temel destekler"
        },
        {
          "type": "table",
          "head": [
            "Besin grubu",
            "Biyotransformasyondaki rolü",
            "Türk mutfağından örnekler"
          ],
          "rows": [
            [
              "Yeterli protein",
              "Glutatyon (sistein, glisin, glutamat), amino asit konjugasyonu (glisin, taurin), sülfasyon (kükürtlü amino asitler) ve enzimlerin kendisi için hammadde",
              "Yumurta, balık, tavuk, yoğurt, peynir, mercimek, nohut, kuru fasulye"
            ],
            [
              "Brokoli-lahana grubu (turpgiller)",
              "Glukozinolatlar → sülforafan ve indoller; Nrf2 yolunu açarak Faz II enzimlerini ve glutatyon yapımını destekler",
              "Brokoli, karnabahar, beyaz ve mor lahana, kara lahana, Brüksel lahanası, roka, tere, turp, şalgam"
            ],
            [
              "Allium grubu",
              "Kükürtlü bileşikler; glutatyon ve sülfasyon desteği",
              "Soğan, sarımsak, pırasa, yeşil soğan"
            ],
            [
              "Folat, B12, B6, kolin",
              "Metilasyon döngüsü",
              "Yeşil yapraklılar, baklagiller, yumurta, balık, ciğer (ölçülü)"
            ],
            [
              "Selenyum ve çinko",
              "Glutatyon peroksidaz (selenyum), birçok enzim ve metalotiyonein (çinko)",
              "Balık, yumurta, ayçiçeği ve kabak çekirdeği, baklagiller; Brezilya cevizi çok yüksek selenyum içerir, fazlası zararlıdır"
            ],
            [
              "Lif",
              "Safrayla atılan maddeleri bağlama, düzenli bağırsak, mikrobiyom desteği",
              "Bulgur, yulaf, baklagiller, sebze ve meyveler"
            ],
            [
              "Polifenoller",
              "Antioksidan savunma ve sinyal yollarının düzenlenmesi",
              "Zeytinyağı, yeşil çay, nar, kara dut, otlar ve baharatlar"
            ]
          ]
        },
        {
          "type": "h",
          "text": "Sülforafanın hikâyesi: Doğrama ve bekletme"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "1. Öncü madde",
              "text": "Brokolide sülforafan hazır bulunmaz; öncüsü olan **glukorafanin** bulunur."
            },
            {
              "title": "2. Enzim",
              "text": "Bitki hücresi parçalandığında (doğrama, çiğneme) **mirozinaz** enzimi glukorafanin ile buluşur ve sülforafan oluşur."
            },
            {
              "title": "3. Isı sorunu",
              "text": "Mirozinaz ısıya duyarlıdır. Brokoli uzun süre haşlanırsa enzim bozulur ve sülforafan oluşumu belirgin şekilde azalır."
            },
            {
              "title": "4. Pratik çözüm",
              "text": "Brokoliyi doğrayıp yaklaşık 30-40 dakika bekletmek, ardından kısa süre buharda pişirmek; ya da pişmiş brokolinin yanına az miktarda çiğ mirozinaz kaynağı (roka, tere, hardal tohumu tozu, çiğ turp) eklemek. Bağırsak bakterileri de bir miktar dönüşüm yapabilir."
            },
            {
              "title": "5. Brokoli filizi",
              "text": "Brokoli filizleri olgun brokoliye göre çok daha yüksek glukorafanin içerir. Evde filizlendirme yapılırken hijyen kurallarına dikkat edilmelidir; filizler bakteri üremesine elverişlidir."
            }
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Kanıt düzeyi: Sülforafan",
          "text": "**Orta düzey kanıt:** Çin'in Qidong bölgesinde, hava kirliliğine yoğun maruz kalan kişilerde yapılan randomize bir çalışmada (Egner ve ark., 2014), brokoli filizi içeceği içen grubun idrarla benzen ve akrolein gibi hava kirleticilerinin atılımının arttığı gösterilmiştir. Bu, besinle Faz II desteğinin insanda ölçülebilir olduğuna dair güzel bir örnektir. **Zayıf kanıt:** Sülforafan takviyelerinin hastalıkları önlediği veya tedavi ettiği iddiaları; uzun dönem klinik sonuç çalışmaları yoktur."
        },
        {
          "type": "h",
          "text": "Dikkat edilmesi gereken noktalar"
        },
        {
          "type": "list",
          "items": [
            "**Tiroit ve turpgiller:** Çok yüksek miktarda çiğ turpgil, iyot eksikliği olan kişilerde teorik olarak tiroit üzerinde etki gösterebilir. Normal miktarlarda ve pişmiş olarak yenmesi, iyot alımı yeterli olan kişiler için sorun oluşturmaz.",
            "**Varfarin kullananlar:** Yeşil yapraklı sebzeler K vitamini açısından zengindir. Varfarin kullananlar bu sebzeleri bırakmamalı, ama **her gün benzer miktarda** tüketmeli; büyük diyet değişikliklerinde INR yakın izlenir.",
            "**Alkol:** Glutatyonu tüketir, CYP2E1'i indükler ve karaciğer yağlanmasına katkıda bulunur. Biyotransformasyonu desteklemenin en etkili adımlarından biri alkolü azaltmaktır.",
            "**Közlenmiş ve kömürde pişmiş et:** Yüksek ısıda pişen etlerde heterosiklik aminler ve polisiklik aromatik hidrokarbonlar oluşur. Mangalı tamamen bırakmak gerekmez; eti marine etmek, yanmış kısımları yememek, ateşe çok yaklaştırmamak ve yanına bol sebze koymak pratik çözümlerdir.",
            "**Glutatyon takviyesi:** Ağızdan alınan glutatyonun büyük kısmı sindirilir; emilimi ve etkisi tartışmalıdır. Glutatyonun kendisini almak yerine yapımı için gerekli malzemeleri (protein, kükürtlü sebzeler, selenyum) sağlamak daha mantıklıdır. NAC'nin parasetamol zehirlenmesi dışındaki endikasyonlarda kanıtı sınırlıdır."
          ]
        },
        {
          "type": "priority",
          "title": "Hafif transaminaz yüksekliğinde (ALT normalin < 5 katı) sıra",
          "items": [
            {
              "title": "Alkol, ilaç, bitkisel ürün ve takviye öyküsü",
              "why": "AUDIT-C; yeşil çay ekstresi, kurkumin, ashwagandha, anabolik steroid ve yüksek doz niasin sık atlanan nedenlerdir."
            },
            {
              "title": "MASLD risk değerlendirmesi ve FIB-4",
              "why": "Bel çevresi, TG, glukoz; FIB-4 < 1,3 düşük, > 2,67 yüksek fibrozis riski."
            },
            {
              "title": "Viral hepatit",
              "why": "HBsAg ve anti-HCV; Türkiye'de hepatit B prevalansı göz ardı edilemez."
            },
            {
              "title": "Diğer nedenler",
              "why": "Hemokromatoz (ferritin + TSAT), otoimmün hepatit, 40 yaş altında Wilson, çölyak, tiroid, kas kaynaklı yükseklik (CK)."
            },
            {
              "title": "Nedene yönelik yaşam tarzı müdahalesi",
              "why": "MASLD'de %7–10 kilo kaybı, alkolün kesilmesi; detoks kürü değil."
            },
            {
              "title": "3–6 ayda tekrar; FIB-4 ara veya yüksekse elastografi",
              "why": "Fibrozis evresi prognozu belirleyen asıl parametredir."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Brokoliden en fazla sülforafan elde etmek için hangisi en uygundur?",
          "options": [
            "Brokoliyi 30 dakika kaynatmak",
            "Doğrayıp bir süre bekletmek ve kısa süre buharda pişirmek ya da yanına çiğ roka/tere eklemek",
            "Yalnızca sapını yemek",
            "Brokoliyi dondurup çözmeden atmak"
          ],
          "answer": 1,
          "explain": "Mirozinaz enzimi ısıya duyarlıdır. Doğrama enzimi glukorafaninle buluşturur; bekletme dönüşüme zaman tanır. Çiğ turpgiller eklemek enzim kaynağı sağlar."
        },
        {
          "q": "Varfarin kullanan bir kişi yeşil yapraklı sebzelerle ilgili ne yapmalıdır?",
          "options": [
            "Tamamen bırakmalıdır",
            "Bırakmamalı; her gün benzer miktarda tüketmeli; büyük diyet değişikliklerinde INR yakın izlenir",
            "Bir gün çok, bir gün hiç yemelidir",
            "İlacını kendi başına artırmalıdır"
          ],
          "answer": 1,
          "explain": "Varfarin K vitaminiyle etkileşir; önemli olan tutarlılıktır. Ani ve büyük değişiklikler INR değerini etkileyebilir."
        },
        {
          "q": "Ağızdan glutatyon takviyesi hakkında en dengeli ifade hangisidir?",
          "options": [
            "Emilimi mükemmeldir",
            "Büyük kısmı sindirilebilir, etkisi tartışmalıdır; yapı taşlarını beslenmeyle sağlamak daha mantıklıdır",
            "Glutatyonun vücutta hiçbir görevi yoktur",
            "Herkes yüksek dozda kullanmalıdır"
          ],
          "answer": 1,
          "explain": "Glutatyon bir peptittir ve sindirim sırasında parçalanabilir. Protein, kükürtlü sebzeler ve selenyum, vücudun kendi glutatyonunu üretmesini destekler."
        },
        {
          "q": "Qidong çalışmasının önemi nedir?",
          "options": [
            "Sülforafanın kanseri tedavi ettiğini kanıtlamıştır",
            "Brokoli filizi içeceğinin insanlarda bazı hava kirleticilerinin idrarla atılımını artırdığını göstermiştir",
            "Brokolinin zararlı olduğunu göstermiştir",
            "Yalnızca hayvanlarda yapılmıştır"
          ],
          "answer": 1,
          "explain": "Randomize bir insan çalışmasında ölçülebilir bir biyotransformasyon etkisi gösterilmiştir. Ancak uzun dönem hastalık sonuçları üzerine kanıt değildir."
        },
        {
          "type": "order",
          "q": "ALT 96 U/L (normalin ≈2 katı) bulunan, şikâyeti olmayan 47 yaşında bir erkekte değerlendirmeyi sıralayın.",
          "items": [
            "Alkol, ilaç, bitkisel ürün ve takviye öyküsünü al",
            "MASLD risk faktörlerini ve FIB-4'ü değerlendir",
            "Viral hepatit belirteçlerini iste",
            "Hemokromatoz, otoimmün ve diğer nedenleri tara",
            "Nedene yönelik müdahale ve 3–6 ayda tekrar"
          ],
          "explain": "En sık ve en kolay düzeltilebilir nedenler alkol, ilaç ve takviyelerdir; MASLD en yaygın tablodur ve fibrozis riski FIB-4 ile sınıflanır; viral hepatit atlanmamalıdır; daha nadir nedenler sonra taranır."
        }
      ],
      "pearls": [
        "Transaminazı yüksek hastaya ilk soru: Hangi bitkisel ürünü, takviyeyi veya “detoks çayını” kullanıyorsunuz?",
        "FIB-4 < 1,3 ise ileri fibrozis olasılığı düşüktür; > 2,67 ise elastografi ve hepatoloji.",
        "Kronik alkol kullanıcısında parasetamol günde 2 g ile sınırlanır; CYP2E1 indüksiyonu ve düşük glutatyon NAPQI riskini artırır.",
        "Oral glutatyonun büyük kısmı sindirilir; yapı taşları (protein, sistein, glisin, selenyum) daha mantıklıdır.",
        "Brokoliyi doğrayıp 30–40 dakika bekletin veya pişmişine çiğ roka ekleyin: mirozinaz sülforafanı oluşturur.",
        "Varfarin kullanan hastada yeşil yapraklıyı yasaklamayın; tüketimi sabitleyin, değişiklikte INR'ye bakın."
      ]
    },
    {
      "id": "m07-l5",
      "title": "Çevresel Maruziyetler ve Evde Maruziyeti Azaltmak",
      "minutes": 35,
      "scene": "liver",
      "sceneState": "overload",
      "sceneCaption": "Ne görüyorsunuz: Aşırı yüklenmiş bir biyotransformasyon bandı. Bandın başına giren madde miktarı arttıkça sistem zorlanıyor. Bu derste yaptığımız şey, bandı hızlandırmaya çalışmaktan önce bandın başına giren yükü azaltmaktır.",
      "blocks": [
        {
          "type": "p",
          "text": "Fonksiyonel tıbbın en pratik ve en kanıta dayalı detoks ilkesi şudur: **En iyi detoks, gereksiz maruziyeti azaltmaktır.** Vücuda giren maddeleri azaltmak, onları sonradan uzaklaştırmaya çalışmaktan hem daha kolay hem daha etkilidir. Bu derste günlük yaşamda karşılaştığımız başlıca çevresel maruziyetleri ve bunları evde nasıl azaltabileceğimizi öğreneceğiz. Amaç korku değil, **orantılı ve akılcı** önlemlerdir."
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "Doz zehri yapar",
          "text": "16. yüzyılda yaşamış hekim Paracelsus'a atfedilen bu ilke hâlâ geçerlidir: Bir maddenin zararı, miktarına, maruziyet süresine, yoluna ve kişinin duyarlılığına bağlıdır. Ancak bazı maddeler (ör. hormon benzeri etki gösteren endokrin bozucular) için düşük dozlarda ve kritik dönemlerde (gebelik, erken çocukluk) de etkiler olabileceği tartışılmaktadır. Bu nedenle gebeler ve küçük çocuklar için önlemler özellikle önemlidir."
        },
        {
          "type": "h",
          "text": "Başlıca maruziyet kaynakları"
        },
        {
          "type": "table",
          "head": [
            "Madde",
            "Nerede bulunur?",
            "Bilinen veya olası etkiler"
          ],
          "rows": [
            [
              "Bisfenol A (BPA) ve benzerleri",
              "Polikarbonat plastikler, bazı konserve kutularının iç kaplaması, termal yazarkasa fişleri",
              "Östrojen benzeri etki (endokrin bozucu); AB son yıllarda gıda temaslı malzemelerde BPA kullanımını kısıtlama yoluna gitmiştir"
            ],
            [
              "Ftalatlar",
              "Yumuşak PVC, parfüm ve “koku” ([[fragrance]]) içeren kozmetik ve temizlik ürünleri, bazı gıda ambalajları",
              "Endokrin bozucu; erkek üreme sistemi gelişimi üzerine etkiler hayvan ve bazı insan çalışmalarında bildirilmiştir"
            ],
            [
              "Pestisit kalıntıları",
              "Konvansiyonel tarım ürünleri, ev içi böcek ilaçları",
              "Yüksek maruziyette nörolojik ve diğer etkiler; gıdadaki kalıntılar yasal limitlerle denetlenir"
            ],
            [
              "Ağır metaller",
              "Kurşun: eski boyalar, bazı kalitesiz seramik sırları, kalaysız bakır kaplar; cıva: kılıç balığı, köpek balığı gibi büyük yırtıcı balıklar; arsenik: pirinç, bazı kuyu suları; kadmiyum: sigara dumanı",
              "Sinir sistemi, böbrek, kemik ve kalp-damar sistemi üzerine etkiler; çocuklar özellikle duyarlıdır"
            ],
            [
              "Mikotoksinler ve küf",
              "Aflatoksin: uygun koşullarda saklanmamış fındık, fıstık, pul biber, kuru incir; nemli binalarda küf",
              "Aflatoksin güçlü bir karaciğer kanserojenidir; küf solunum yollarını ve astımı etkiler"
            ],
            [
              "Hava kirliliği",
              "Trafik, sanayi, kömür ve odun sobası, sigara dumanı, yemek pişirme dumanı",
              "Kalp-damar ve solunum hastalıkları, akciğer kanseri; ince partikül madde (PM2.5) en çok çalışılan bileşendir"
            ],
            [
              "PFAS (“kalıcı kimyasallar”)",
              "Bazı yapışmaz kaplamalar, su ve leke itici tekstiller, bazı gıda ambalajları",
              "Vücutta çok uzun süre kalır; bazı bağışıklık, metabolik ve kanser etkileri araştırılmaktadır"
            ]
          ]
        },
        {
          "type": "h",
          "text": "Maruziyet öyküsü: Yapılandırılmış sorgu"
        },
        {
          "type": "table",
          "head": [
            "Alan (CH2OPD2)",
            "Sorulacaklar",
            "Örnek ipucu"
          ],
          "rows": [
            [
              "[[Community]] (çevre)",
              "Sanayi, maden, yoğun tarım, trafik yakınlığı",
              "Fabrika yakınında yaşayan çocukta kurşun"
            ],
            [
              "[[Home]] (ev)",
              "Binanın yaşı, nem/küf, ısınma tipi (soba), su kaynağı (kuyu)",
              "Kuyu suyunda arsenik, sobada karbonmonoksit"
            ],
            [
              "[[Hobby]] (hobi)",
              "Seramik sırı, lehim, mobilya cilası, atış sporu",
              "Atış poligonunda kurşun"
            ],
            [
              "[[Occupation]] (meslek)",
              "Tam iş öyküsü, kişisel koruyucu, iş arkadaşlarında benzer şikâyet",
              "Kuaförde formaldehit ve persülfat astımı"
            ],
            [
              "[[Personal habits]]",
              "Sigara, alkol, nargile, kozmetik",
              "Sigarada kadmiyum"
            ],
            [
              "[[Diet]]",
              "Büyük yırtıcı balık, pirinç, küflü kuruyemiş, ithal bitkisel ürünler",
              "Bazı geleneksel karışımlarda kurşun/cıva"
            ],
            [
              "[[Drugs]]",
              "Reçeteli, reçetesiz ve bitkisel ürünler",
              "Aristolokik asitli bitkiler"
            ]
          ]
        },
        {
          "type": "priority",
          "title": "Çevresel/mesleki maruziyet şüphesinde sıra",
          "items": [
            {
              "title": "Akut toksisite var mı?",
              "why": "Karbonmonoksit, organofosfat veya korozif maruziyette 112 ve UZEM 114; detoks değil acil tedavi."
            },
            {
              "title": "Yapılandırılmış maruziyet öyküsü",
              "why": "Zaman ilişkisi (işte kötü, tatilde iyi), aynı ortamdaki diğer kişiler ve kaynak belirlenir."
            },
            {
              "title": "Kaynağı kes veya azalt",
              "why": "En etkili ve en kanıtlı müdahaledir; vücuttan uzaklaştırmaya çalışmaktan daha önemlidir."
            },
            {
              "title": "Validasyonlu biyobelirteç",
              "why": "Kan kurşunu, eritrosit kolinesterazı, spesiasyonlu idrar arseniği (2–3 gün deniz ürünü yemeden); saç analizi ve provoke idrar testi değil."
            },
            {
              "title": "Hedef organ değerlendirmesi",
              "why": "Solunum fonksiyon testi, böbrek, karaciğer, nörolojik muayene maruziyete göre seçilir."
            },
            {
              "title": "İş sağlığı ve bildirim",
              "why": "Meslek hastalığı tanısı iş yerindeki diğer çalışanları da korur."
            }
          ]
        },
        {
          "type": "h",
          "text": "Evde adım adım maruziyet azaltma"
        },
        {
          "type": "steps",
          "items": [
            {
              "title": "1. Mutfak",
              "text": "Sıcak yiyecekleri plastik kaplarda ısıtmayın ve saklamayın; cam, porselen veya paslanmaz çelik tercih edin. Plastik su şişelerini güneşte veya arabada bekletmeyin. Çizilmiş yapışmaz tavaları değiştirin; dökme demir, paslanmaz çelik veya emaye seçenekler kullanın. Kalaysız bakır kaplarda asitli yiyecek pişirmeyin, bakır kapları düzenli kalaylatın."
            },
            {
              "title": "2. Gıda seçimi ve hazırlık",
              "text": "Sebze ve meyveyi akan su altında ovarak yıkayın. Büyük yırtıcı balıklar (kılıç, köpek balığı, büyük ton) yerine hamsi, sardalya, istavrit gibi küçük balıkları tercih edin; bunlar daha az cıva ve daha çok omega-3 içerir. Pirinci bol suda yıkayıp makarna gibi bol suda pişirip suyunu süzmek arsenik miktarını azaltır. Küflü, acı tadı olan veya rengi bozulmuş fındık, fıstık ve baharatları atın; kuruyemiş ve pul biberi güvenilir kaynaklardan alıp serin ve kuru yerde saklayın."
            },
            {
              "title": "3. İç hava kalitesi",
              "text": "Evde sigara içilmesin. Yemek pişirirken aspiratör çalıştırın veya pencereyi açın. Her gün birkaç kez kısa süreli havalandırma yapın (dış hava kirliliğinin yüksek olduğu saatlerden kaçınarak). Soba kullanılıyorsa bacanın düzenli temizlenmesi ve karbonmonoksit dedektörü hayati önemdedir. Tozları nemli bezle alın; ayakkabıları kapıda çıkarın. Hava kirliliğinin yüksek olduğu bölgelerde HEPA filtreli hava temizleyiciler iç ortam partiküllerini azaltabilir."
            },
            {
              "title": "4. Nem ve küf",
              "text": "Banyo ve mutfakta nemi azaltın, su kaçaklarını hızla onarın, küflü alanları uygun şekilde temizleyin. Geniş küf alanlarında profesyonel destek alın. Astım ve alerji hastaları için bu özellikle önemlidir."
            },
            {
              "title": "5. Kişisel bakım ve temizlik ürünleri",
              "text": "Daha az sayıda ve daha sade ürün kullanın. “Parfüm/[[fragrance]]” içeren ürünleri azaltın. Temizlikte çoğu zaman su, sabun, karbonat ve sirke yeterlidir; çamaşır suyu ile sirke veya amonyaklı ürünleri **asla karıştırmayın**, zehirli gaz oluşur."
            },
            {
              "title": "6. Su",
              "text": "Şebeke suyu yasal olarak denetlenir; eski binalarda kurşun boru varsa veya su kalitesinden şüpheleniliyorsa belediyeden analiz istenebilir. Filtre kullanılıyorsa düzenli bakımı yapılmalıdır; bakımsız filtreler bakteri üremesine yol açabilir."
            }
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Kanıt düzeyi ve orantılılık",
          "text": "**Güçlü kanıt:** Sigara dumanı, hava kirliliği (PM2.5), kurşun, aflatoksin ve yüksek cıva maruziyetinin zararları. **Orta düzey kanıt:** BPA ve ftalatların endokrin etkileri ve plastiklerin ısıtılmasından kaçınmanın maruziyeti azaltması (idrar düzeylerinin düştüğü müdahale çalışmaları vardır). **Zayıf veya tartışmalı kanıt:** Gıdalardaki yasal limitlerin altındaki pestisit kalıntılarının bireysel sağlık sonuçları; organik beslenmenin uzun dönem hastalık riskini azalttığı iddiası. Önemli not: Sebze-meyve tüketmemek, kalıntı riskinden çok daha zararlıdır."
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "Zehirlenme şüphesinde",
          "text": "Türkiye'de Ulusal Zehir Danışma Merkezi'ne (UZEM) 114 numaralı telefondan 7/24 ulaşılabilir. Karbonmonoksit zehirlenmesi belirtileri (baş ağrısı, baş dönmesi, bulantı, aynı evde birden fazla kişide benzer şikâyet) acil durumdur: Ortamı hemen terk edin ve 112'yi arayın. Ağır metal maruziyeti şüphesinde tanı uygun biyobelirteçle (kan kurşunu, spesiasyonlu idrar arseniği gibi) konur; saç mineral analizi bu amaçla güvenilir değildir."
        }
      ],
      "quiz": [
        {
          "q": "Cıva maruziyetini azaltırken omega-3 almaya devam etmek için hangi balıklar tercih edilmelidir?",
          "options": [
            "Kılıç balığı ve köpek balığı",
            "Hamsi, sardalya, istavrit gibi küçük balıklar",
            "Hiç balık yememek",
            "Yalnızca büyük ton balığı"
          ],
          "answer": 1,
          "explain": "Cıva besin zincirinde yukarı doğru birikir. Küçük ve kısa ömürlü balıklar daha az cıva, bol omega-3 içerir."
        },
        {
          "q": "Acı tadı olan, renk değiştirmiş fındık neden atılmalıdır?",
          "options": [
            "Vitamin içeriği azaldığı için",
            "Güçlü bir karaciğer kanserojeni olan aflatoksin içerebileceği için",
            "Kalorisi arttığı için",
            "Fındıkta asla zararlı madde olmaz"
          ],
          "answer": 1,
          "explain": "Aflatoksin uygun olmayan koşullarda küflenen fındık, fıstık, pul biber ve kuru incirde oluşabilir. Pişirme ile yok edilmez."
        },
        {
          "q": "Aynı evde yaşayan iki kişi soba yanarken baş ağrısı, baş dönmesi ve bulantı yaşıyor. Ne yapılmalıdır?",
          "options": [
            "Bir ağrı kesici alıp yatmak",
            "Ortamı hemen terk edip 112'yi aramak; karbonmonoksit zehirlenmesi düşünülmelidir",
            "Detoks çayı içmek",
            "Sobayı daha çok yakmak"
          ],
          "answer": 1,
          "explain": "Karbonmonoksit renksiz ve kokusuzdur; aynı ortamdaki birden çok kişide benzer belirtiler acil bir uyarıdır."
        },
        {
          "q": "Bağ ilaçlamasından 3 saat sonra terleme, salivasyon, bulantı ve bulanık görme ile gelen 50 yaşında bir çiftçide göz bebekleri miyotik, nabız 50/dk. En doğru yaklaşım hangisidir?",
          "options": [
            "Detoks çayı ve bol su",
            "Organofosfat zehirlenmesi düşünülerek acil sevk (112), kontaminasyonu giderme ve atropin/oksim tedavisi; UZEM 114 ile iletişim",
            "Bir hafta sonra kolinesteraz testi",
            "Saç analizi"
          ],
          "answer": 1,
          "explain": "Muskarinik bulgular (terleme, salivasyon, miyozis, bradikardi) asetilkolinesteraz inhibisyonunu gösterir. Solunum yetmezliği riski nedeniyle acil tedavi gerekir; giysiler çıkarılır, cilt yıkanır."
        },
        {
          "q": "Küflü bir evde yaşayan ve “beyin sisi” tarif eden bir hastanın getirdiği ticari idrar mikotoksin testi “yüksek okratoksin” gösteriyor ve aylarca bağlayıcı ile katı diyet önerilmiş. En doğru yorum hangisidir?",
          "options": [
            "Test tanı koydurur, öneri uygundur",
            "İdrar mikotoksin testleri bu amaçla validasyonsuzdur; kaynak (nem, küf) düzeltilir, astım/alerji değerlendirilir ve beyin sisinin diğer nedenleri (uyku, depresyon, tiroid, anemi) araştırılır",
            "Şelasyon başlanmalıdır",
            "Hiçbir şey yapılmamalıdır"
          ],
          "answer": 1,
          "explain": "Nemli bina maruziyeti astım ve alerjik rinit için gerçek bir risktir. Ancak sağlıklı kişilerde de gıda kaynaklı mikotoksin saptanır ve testlerin klinik yorumu kanıtlanmamıştır. Kaynağı düzeltmek ve kanıtlı değerlendirme yapmak, aylarca süren kısıtlayıcı protokollerden daha etkili ve güvenlidir."
        }
      ],
      "pearls": [
        "Maruziyet öyküsü için CH2OPD2: çevre, ev, hobi, meslek, kişisel alışkanlık, diyet, ilaçlar.",
        "“İşte kötüleşiyor, tatilde düzeliyor” cümlesi mesleki astım veya dermatitin en değerli ipucudur.",
        "İdrar arseniği deniz ürünü yedikten sonra yükselir (zararsız arsenobetain); spesiasyon isteyin veya 2–3 gün bekleyin.",
        "Organofosfat maruziyetinde eritrosit asetilkolinesterazı tercih edilir; plazma kolinesterazı karaciğer hastalığında da düşer.",
        "Ticari idrar mikotoksin testleri validasyonsuzdur; küflü evde asıl iş kaynağı düzeltmek ve astımı değerlendirmektir.",
        "Aynı evde birden fazla kişide baş ağrısı ve bulantı: karbonmonoksiti düşünün, ortamı hemen boşaltın."
      ]
    },
    {
      "id": "m07-l6",
      "title": "İlaç-Besin Etkileşimleri, Detoks Kürlerinin Gerçeği ve Şelasyon",
      "minutes": 35,
      "scene": "liver",
      "sceneState": "overload",
      "sceneCaption": "Ne görüyorsunuz: Zorlanan bir biyotransformasyon bandı. Greyfurt bandın bir istasyonunu yavaşlatır, sarı kantaron ise hızlandırır; iki durumda da ilaç düzeyleri beklenmedik şekilde değişebilir. Bu derste bu dengeyi bozan etkileşimleri ve “detoks” vaatlerini inceleyeceğiz.",
      "blocks": [
        {
          "type": "p",
          "text": "Biyotransformasyon bilgisinin en somut ve hayati uygulaması, **ilaç-besin ve ilaç-bitki etkileşimleridir**. “Doğal” olan her şey güvenli değildir ve bazı besinler ya da bitkiler, ilaçların kan düzeyini tehlikeli biçimde değiştirebilir. Bu derste ayrıca ticari “detoks” ürünlerini bilimsel bir gözle değerlendirecek ve şelasyon tedavisinin gerçek tıbbi kullanımını, istismar edildiği alanlardan ayıracağız."
        },
        {
          "type": "h",
          "text": "Önemli etkileşimler"
        },
        {
          "type": "table",
          "head": [
            "Besin / bitki",
            "Mekanizma",
            "Etkilenebilen ilaç örnekleri ve sonuç"
          ],
          "rows": [
            [
              "Greyfurt ve greyfurt suyu (ayrıca turunç)",
              "Furanokumarinler bağırsak duvarındaki CYP3A4'ü kalıcı olarak baskılar; etki bir bardaktan sonra bile 24 saatten uzun sürebilir",
              "Simvastatin, atorvastatin gibi bazı statinler (kas hasarı riski), felodipin gibi bazı tansiyon ilaçları (aşırı tansiyon düşmesi), bazı immünsüpresifler ve kalp ritmi ilaçları: kan düzeyi yükselir"
            ],
            [
              "Sarı kantaron ([[St John's wort]], Hypericum)",
              "CYP3A4 ve P-gp'yi indükler; serotonin üzerine de etki eder",
              "Doğum kontrol hapları (etkisizleşme, istenmeyen gebelik), varfarin, siklosporin, digoksin, bazı HIV ve kanser ilaçları: kan düzeyi düşer. Antidepresanlarla birlikte serotonin sendromu riski"
            ],
            [
              "K vitamininden zengin yeşil yapraklılar",
              "Varfarinin etkisine karşı koyar",
              "Ani ve büyük tüketim değişiklikleri INR'yi değiştirir; tutarlılık önemlidir"
            ],
            [
              "Meyan kökü",
              "Mineralokortikoid benzeri etki",
              "Tansiyon yükselmesi, potasyum düşmesi; tansiyon ve kalp ilaçlarıyla sorun"
            ],
            [
              "Ginkgo, yüksek doz balık yağı, zerdeçal takviyesi, sarımsak takviyesi",
              "Kanama eğilimini artırabilir",
              "Kan sulandırıcılar ve ameliyat öncesi dönemde risk; elektif cerrahiden 1–2 hafta önce kesilir"
            ],
            [
              "Süt ürünleri, kalsiyum, demir, magnezyum takviyeleri",
              "Bağırsakta ilaçla bağlanma (şelat oluşumu)",
              "Bazı antibiyotikler (tetrasiklin, kinolonlar) ve tiroit hormonu (levotiroksin) emilimi azalır; zamanlama hekim/eczacıyla ayarlanır"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Sarı kantaron: Neden en tehlikeli bitkisel ürünlerden biri?",
          "text": "Hafif-orta depresyonda plaseboya üstünlüğünü gösteren çalışmalar vardır (orta düzey kanıt). Ancak hiperforin, PXR reseptörü üzerinden CYP3A4, CYP2C9 ve P-gp'yi güçlü biçimde indükler. Belgelenmiş sonuçlar: kombine oral kontraseptif kullananlarda ara kanama ve istenmeyen gebelik, transplant hastalarında siklosporin düzeyi düşmesiyle rejeksiyon, varfarin etkisinde azalma, DOAK ve bazı antiretroviral/onkoloji ilaçlarında etki kaybı. SSRI, SNRI ve triptanlarla serotonin sendromu bildirilmiştir. İndüksiyon ürün kesildikten sonra yaklaşık 2 hafta sürer; kontrasepsiyon kılavuzları enzim indükleyici kesildikten sonra **28 gün ek koruma** önerir. Düşük hiperforinli ekstreler daha az etkileşim gösterir ama piyasadaki ürünlerin içeriği standart değildir."
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "Bitkisel ürünler ilaç listesinin parçasıdır",
          "text": "Hastaların büyük kısmı bitkisel ürün ve takviyeleri kendiliğinden söylemez; “Doğal” bulduğu için ilaç saymaz. Her ilaç gözden geçirmesinde açık uçlu sorun: “Çay karışımı, kapsül, toz, yağ ya da internetten aldığınız bir ürün kullanıyor musunuz?” Kan sulandırıcı kullananlarda ve elektif cerrahi öncesinde kanama riskini artıran ürünler (ginkgo, yüksek doz balık yağı, kurkumin, sarımsak ekstresi) 1–2 hafta önce kesilir."
        },
        {
          "type": "h",
          "text": "Ticari detoks kürleri: Bilim ne diyor?"
        },
        {
          "type": "p",
          "text": "Piyasada detoks çayları, meyve suyu kürleri, “karaciğer temizliği” paketleri, ayak bantları, iyonik ayak banyoları ve kolon temizliği gibi pek çok ürün ve hizmet bulunur. 2015'te yayımlanan sistematik bir derleme (Klein ve Kiat), ticari detoks diyetlerinin toksin atılımını artırdığına veya kilo yönetiminde uzun dönem fayda sağladığına dair **titiz bir kanıt bulunmadığı** sonucuna varmıştır. Bu ürünlerin çoğu, hangi toksinin, ne kadar ve nasıl atıldığını ölçmez bile."
        },
        {
          "type": "list",
          "items": [
            "**Meyve ve sebze suyu oruçları:** Kısa sürede su ve glikojen kaybıyla tartıda düşüş görülür; bu yağ kaybı değildir ve hızla geri gelir. Protein yetersizliği, kan şekeri dalgalanmaları, diyabetlilerde hipoglisemi ve ilaç etkileşimi riskleri vardır. Çok yüksek oksalatlı yeşil sebze sularıyla yapılan kürlerden sonra **akut oksalat nefropatisi** (böbrek hasarı) vakaları bildirilmiştir.",
            "**Detoks çayları:** Çoğu, senna gibi müshil (laksatif) bitkiler veya idrar söktürücüler içerir. Sıvı ve elektrolit kaybına, uzun süreli kullanımda bağırsak tembelliğine yol açabilir; doğum kontrol haplarının emilimini etkileyebilir.",
            "**Ayak bantları ve iyonik ayak banyoları:** Bantlardaki kahverengi renk, ayak terinin ve nemin banttaki maddelerle tepkimesinden kaynaklanır; aynı renk saf su damlatılınca da oluşur. İyonik ayak banyolarındaki renk ise suya konan tuz ve metal elektrotların korozyonundan gelir; ayak suya konmasa da renk değişir. Bu yöntemlerin toksin attığına dair güvenilir kanıt yoktur.",
            "**Kolon hidroterapisi ve lavmanlar:** Kanıtlanmış bir “detoks” faydası yoktur; bağırsak delinmesi, enfeksiyon ve elektrolit bozukluğu gibi ciddi komplikasyonlar bildirilmiştir.",
            "**“Karaciğer/safra kesesi temizliği” (zeytinyağı ve limon suyu):** Dışkıda görülen yeşil “taşlar”ın büyük kısmı, yağ ve limon suyunun bağırsakta sabunlaşmasıyla oluşan yumuşak kütlelerdir; gerçek safra taşı değildir. Gerçek safra taşı olan kişilerde safra yolu tıkanıklığı riski oluşturabilir."
          ]
        },
        {
          "type": "callout",
          "tone": "evidence",
          "title": "Zayıf veya tartışmalı kanıt: Ticari detoks",
          "text": "Ticari detoks ürünlerinin vaatleri bilimsel olarak desteklenmemektedir ve bazıları zarar verebilir. Kişilerin bu kürlerden sonra kendilerini iyi hissetmesi çoğu zaman alkol, şeker ve ultra işlenmiş gıdaları bırakmalarından, daha fazla su ve sebze tüketmelerinden kaynaklanır. Bu iyi alışkanlıkları kalıcı hâle getirmek, kısa süreli bir kürden çok daha değerlidir. **Güçlü kanıt:** Alkolü bırakmak, sigarayı bırakmak, maruziyeti azaltmak, sebze-lif-protein yeterliliği, uyku ve hareket."
        },
        {
          "type": "h",
          "text": "Şelasyon: Gerçek tıp ile tehlikeli uygulama arasındaki çizgi"
        },
        {
          "type": "p",
          "text": "**Şelasyon tedavisi**, kandaki ve dokulardaki metallere bağlanarak (Yunanca “khele”, yengeç kıskacı) onların idrar veya dışkıyla atılmasını sağlayan ilaçlarla yapılan bir tedavidir. Doğru endikasyonda **hayat kurtarıcıdır**; yanlış kullanıldığında ise **ölümcül** olabilir."
        },
        {
          "type": "table",
          "head": [
            "Gerçek tıbbi kullanım",
            "Kanıtsız veya tehlikeli kullanım"
          ],
          "rows": [
            [
              "Kan testiyle doğrulanmış ciddi kurşun zehirlenmesi (özellikle yüksek kan kurşun düzeyi olan çocuklar ve yetişkinler)",
              "Otizm “tedavisi”; bu amaçla yapılan şelasyonda ölüm vakaları bildirilmiştir"
            ],
            [
              "Akut arsenik veya cıva zehirlenmesi",
              "“Provoke idrar testi” ile konulan metal yükü tanısı: Şelasyon ilacı verilince idrardaki metal artar ve bu, sağlıklı kişilerde de olur; Amerikan Tıbbi Toksikoloji Koleji bu testi geçersiz kabul eder"
            ],
            [
              "Talasemi gibi hastalıklarda demir birikimi (deferoksamin, deferasiroks)",
              "Genel “detoks”, yorgunluk veya kronik hastalıklar için rutin şelasyon"
            ],
            [
              "Wilson hastalığında bakır birikimi",
              "Kalp hastalığında EDTA şelasyonu: TACT çalışmasında diyabetli bir alt grupta sınırlı bir sinyal görülmüş, ancak doğrulama amaçlı TACT2 çalışmasında anlamlı fayda gösterilememiştir"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "Şelasyonun riskleri",
          "text": "Şelasyon ilaçları yalnızca zararlı metalleri değil, kalsiyum, çinko, bakır ve magnezyum gibi hayati mineralleri de bağlayabilir. Yanlış ilaç veya yanlış hızla verilen EDTA'ya bağlı ciddi kalsiyum düşmesi ve ölümler bildirilmiştir. Diğer riskler arasında böbrek hasarı, kemik iliği baskılanması ve alerjik reaksiyonlar sayılabilir. Şelasyon yalnızca doğrulanmış zehirlenme tanısıyla, toksikoloji deneyimi olan hekimler tarafından ve hastane koşullarında yapılmalıdır. Zehirlenme şüphesinde UZEM 114 aranabilir."
        },
        {
          "type": "priority",
          "title": "Detoks kürü veya şelasyon talebiyle gelen hastada sıra",
          "items": [
            {
              "title": "Tehlikeli etkileşimi ve zararı hemen tara",
              "why": "OKS, varfarin, antiepileptik, immünsüpresif; kür sırasında hipokalsemi, akut böbrek hasarı, karaciğer hasarı belirtileri."
            },
            {
              "title": "Asıl şikâyetin ayırıcı tanısını yap",
              "why": "“Toksin” diye anlatılan yorgunluk çoğu zaman anemi, hipotiroidi, uyku apnesi, depresyon veya alkoldür."
            },
            {
              "title": "Gerçek bir maruziyet var mı?",
              "why": "Yapılandırılmış maruziyet öyküsü olmadan biyobelirteç istemek yanlış pozitif üretir."
            },
            {
              "title": "Provoke test sonucunu yeniden yorumla",
              "why": "Şelatör sonrası idrar metali sağlıklı kişide de artar; gerekiyorsa provoke edilmemiş kan kurşunu bakılır."
            },
            {
              "title": "Kanıtlı alternatifi sun",
              "why": "Alkolü azaltma, lif, uyku, maruziyet kaynağını kesme: kürün “iyi hissettiren” kısmı zaten bunlardır."
            },
            {
              "title": "Zarar oluştuysa tedavi et ve kayda geçir",
              "why": "Hipokalsemi, böbrek veya karaciğer hasarı tedavi edilir; advers olay farmakovijilans sistemine bildirilir."
            }
          ]
        },
        {
          "type": "case",
          "title": "Kısa örnek: Detoks paketi ve doğum kontrol hapı (kurgusal)",
          "text": "32 yaşındaki Zeynep Hanım, internetten “21 günlük detoks paketi” satın aldı. Paketteki çaylarda senna, kapsüllerde ise sarı kantaron vardı. Aynı zamanda doğum kontrol hapı kullanıyordu. İshal nedeniyle hapların emilimi azalabilir, sarı kantaron ise CYP3A4'ü indükleyerek hormon düzeylerini düşürebilirdi. Eczacısı etkileşimi fark etti; ürünler bırakıldı ve indüksiyonun sönmesi için en az 28 gün ek kontrasepsiyon önerildi. Bu örnek, “doğal” ürünlerin ciddi ilaç etkileşimlerine yol açabileceğini gösterir."
        }
      ],
      "quiz": [
        {
          "q": "Simvastatin kullanan bir kişi her sabah büyük bir bardak greyfurt suyu içmeye başlıyor. Olası sorun nedir?",
          "options": [
            "Statin etkisizleşir",
            "Bağırsaktaki CYP3A4 baskılandığı için simvastatin düzeyi yükselebilir ve kas hasarı riski artabilir",
            "Hiçbir etkileşim yoktur",
            "Greyfurt kolesterolü sıfırlar"
          ],
          "answer": 1,
          "explain": "Furanokumarinler bağırsak duvarındaki CYP3A4'ü kalıcı olarak baskılar. Statin daha fazla emilir ve kanda birikebilir. Atorvastatin de etkilenir; pravastatin ve rosuvastatin CYP3A4'e bağımlı değildir."
        },
        {
          "q": "Doğum kontrol hapı kullanan biri sarı kantaron içeren bir ürüne başlamak istiyor. En doğru bilgi hangisidir?",
          "options": [
            "Sarı kantaron doğaldır, etkileşim olmaz",
            "Sarı kantaron CYP3A4'ü indükleyerek hormon düzeylerini düşürebilir ve korunmayı azaltabilir",
            "Sarı kantaron doğum kontrol etkisini artırır",
            "Yalnızca aç karnına alınırsa sorun olmaz"
          ],
          "answer": 1,
          "explain": "Sarı kantaron en iyi bilinen bitki-ilaç etkileşimlerinden birine sahiptir. İstenmeyen gebelik vakaları bildirilmiştir; ürün kesildikten sonra da indüksiyon yaklaşık 2 hafta sürer."
        },
        {
          "q": "Detoks ayak bandında sabah görülen kahverengi rengin en olası açıklaması nedir?",
          "options": [
            "Ayaktan çekilen toksinler",
            "Ter ve nemin banttaki maddelerle tepkimeye girmesi",
            "Karaciğerin temizlenmesi",
            "Kan dolaşımındaki ağır metaller"
          ],
          "answer": 1,
          "explain": "Aynı renk değişimi banda saf su damlatıldığında da görülür. Bu ürünlerin toksin attığına dair güvenilir kanıt yoktur."
        },
        {
          "q": "Hangisi şelasyon tedavisinin gerçek ve kanıta dayalı bir kullanımıdır?",
          "options": [
            "Otizm tedavisi",
            "Provoke idrar testinde metal saptanan sağlıklı kişiler",
            "Kan testiyle doğrulanmış ciddi kurşun zehirlenmesi",
            "Genel yorgunluk"
          ],
          "answer": 2,
          "explain": "Şelasyon, doğrulanmış metal zehirlenmesinde hayat kurtarıcıdır. Provoke testler sağlıklı kişilerde de idrar metal düzeyini artırdığı için geçersizdir; otizmde şelasyon ölümcül sonuçlara yol açmıştır."
        },
        {
          "q": "Detoks kürü sonrası “kendini çok iyi hissetme” durumunun en olası açıklaması nedir?",
          "options": [
            "Kürdeki özel maddelerin toksinleri sökmesi",
            "Bu süreçte alkol, şeker ve ultra işlenmiş gıdaların bırakılması, daha fazla su ve sebze tüketilmesi",
            "Karaciğerin ilk kez çalışmaya başlaması",
            "Ayak bantlarının etkisi"
          ],
          "answer": 1,
          "explain": "Yararlı olan, kürle birlikte gelen yaşam tarzı değişiklikleridir. Bunları kalıcı hâle getirmek, kısa süreli pahalı kürlerden çok daha değerlidir."
        },
        {
          "type": "order",
          "q": "Bir “detoks paketi” ve şelasyon önerisiyle gelen hastada yaklaşımı sıralayın.",
          "items": [
            "İlaç listesini tehlikeli etkileşimler açısından tara",
            "Asıl şikâyetin ayırıcı tanısını yap",
            "Gerçek bir maruziyet olup olmadığını öyküyle belirle",
            "Provoke test sonucunu yeniden yorumla, gerekirse provoke edilmemiş test iste",
            "Kanıtlı yaşam tarzı ve maruziyet azaltma planı sun"
          ],
          "explain": "Önce somut zarar riski (OKS, varfarin gibi etkileşimler) ayıklanır; sonra şikâyetin gerçek nedeni aranır; maruziyet öyküsü test seçimini belirler; geçersiz test düzeltilir; son olarak kürün yerini kanıtlı ve sürdürülebilir bir plan alır."
        }
      ],
      "pearls": [
        "Sarı kantaron kesildikten sonra indüksiyon ≈2 hafta sürer; OKS kullananda 28 gün ek kontrasepsiyon önerilir.",
        "Sarı kantaron + SSRI: serotonin sendromu. Antidepresana geçişte ürünün kesildiğinden emin olun.",
        "Provoke idrar testi geçersizdir: şelatör sağlıklı kişide de idrar metalini artırır.",
        "EDTA'nın yanlış tuzu veya hızlı infüzyonu ölümcül hipokalsemi yapmıştır; şelasyon sonrası parestezi ve kramp acildir.",
        "Detoks çaylarındaki senna OKS emilimini ishal yoluyla azaltabilir; sulu ishalde ek kontrasepsiyon gerekir.",
        "“Karaciğer temizliği” sonrası dışkıdaki yeşil “taşlar” sabunlaşmış zeytinyağıdır; gerçek taşı olanda kolanjit riski."
      ]
    }
  ],
  "profiles": [
    {
      "id": "m07-p1",
      "title": "Bağ ilaçlamasından sonra terleme ve bulanık görme: detoks değil acil",
      "who": "47 yaşında erkek, Manisa'da üzüm üreticisi, ilaçlamayı kendisi yapıyor",
      "tags": [
        "erkek",
        "40'lar",
        "kırsal",
        "çiftçi",
        "pestisit",
        "acil sevk"
      ],
      "system": "Biyotransformasyon",
      "level": 2,
      "complaint": "Sabah ilaçlama yaptıktan 3 saat sonra terleme, salya artışı, bulantı, karın krampı ve bulanık görme.",
      "history": "Her sezon organofosfatlı tarım ilacını sırt pompasıyla, maske ve eldiven kullanmadan uyguluyor; iş kıyafetini evde ailenin çamaşırıyla yıkıyor. Son iki yıldır ilaçlama günlerinde “baş ağrısı ve halsizlik” oluyormuş; bunun için bir aktardan “detoks çayı” almış. Bugünkü tablo öncekilerden ağır. Evde 6 ve 9 yaşında iki çocuğu var. Günde 1 paket sigara içiyor.",
      "findings": [
        "Nabız 48/dk, KB 100/60 mmHg, SpO₂ %93, solunumda hafif hırıltı",
        "Muayene: miyozis, yoğun terleme, salivasyon, kol kaslarında fasikülasyon",
        "Giysilerde belirgin kimyasal koku",
        "Önceki yıldan bakılmış plazma kolinesterazı alt sınırda (o zaman değerlendirilmemiş)"
      ],
      "redFlags": [
        "Akut organofosfat zehirlenmesi: bradikardi, bronkore, fasikülasyon solunum yetmezliğine ilerleyebilir; derhal 112 ve UZEM 114"
      ],
      "atm": {
        "a": [
          "Kişisel koruyucu ekipman kullanmama alışkanlığı"
        ],
        "t": [
          "Kapalı, rüzgârsız havada yoğun organofosfat uygulaması"
        ],
        "m": [
          "Tekrarlayan düşük düzey maruziyet, kontamine giysinin evde yıkanması, sigara"
        ]
      },
      "priorities": [
        {
          "title": "Acil sevk: 112, havayolu ve atropin, gerekirse oksim",
          "why": "Muskarinik ve nikotinik bulgular birlikte; solunum yetmezliği en sık ölüm nedenidir."
        },
        {
          "title": "Kontaminasyonu gider",
          "why": "Giysiler çıkarılır ve ayrı torbalanır, cilt bol suyla yıkanır; sağlık personeli de korunur."
        },
        {
          "title": "Eritrosit asetilkolinesterazı ile doğrula ve izle",
          "why": "Akut tanı klinik konur; laboratuvar şiddeti ve iyileşmeyi izlemek içindir."
        },
        {
          "title": "Ev halkını koru",
          "why": "İş kıyafeti ayrı yıkanır, çocuklar ilaçlanan alandan ve ekipmandan uzak tutulur."
        },
        {
          "title": "İş sağlığı ve kişisel koruyucu eğitimi",
          "why": "Tekrarlayan maruziyet kronik nöropsikiyatrik etkiler ve geç nöropati riski taşır; tarım il müdürlüğü eğitimleri ve uygun maske/eldiven."
        }
      ],
      "pearl": "Pestisit maruziyeti sonrası miyozis + bradikardi + terleme: bu bir “toksin yükü” değil, acil kolinerjik krizdir.",
      "pitfall": "Yıllardır süren ilaçlama günü baş ağrılarını “detoks çayı” ile geçiştirip maruziyeti kesmemek."
    },
    {
      "id": "m07-p2",
      "title": "Kuaförde tatilde düzelen hırıltı: mesleki astım mı, “toksin” mi?",
      "who": "26 yaşında kadın, kuaför, keratin bakımı ve saç açma işlemleri yapıyor",
      "tags": [
        "kadın",
        "20'ler",
        "kuaför",
        "mesleki maruziyet",
        "astım"
      ],
      "system": "Savunma / Biyotransformasyon",
      "level": 2,
      "complaint": "Sekiz aydır öksürük, göğüste sıkışma ve hırıltı; ellerde çatlayan, kaşıntılı egzama.",
      "history": "Dört yıldır kuaförlük yapıyor; son 1 yıldır salonda “Brezilya fönü” keratin uygulamaları ve persülfatlı saç açıcılarla yoğun çalışıyor. Salon küçük, havalandırması yetersiz. Belirtileri hafta içi akşamları en kötü, 10 günlük yaz tatilinde belirgin azalmış. Eldiven nadiren kullanıyor, kullandığında lateks. Bir “detoks” sayfasında gördüğü için klorofil ve aktif kömür kapsülü alıyor.",
      "findings": [
        "Spirometri: FEV1/FVC 0,68, bronkodilatör sonrası FEV1'de %14 artış",
        "İş günü ve izin günü seri PEF ölçümleri: iş günlerinde %25'e varan düşüş",
        "Lab: eozinofil 520/µL, total IgE hafif yüksek",
        "Muayene: el sırtında likenifiye egzama, parmak aralarında fissürler",
        "Bazı keratin ürünlerinin etiketinde formaldehit salan madde (ör. metilen glikol) var"
      ],
      "redFlags": [],
      "atm": {
        "a": [
          "Atopi yatkınlığı"
        ],
        "t": [
          "Formaldehit ve persülfat maruziyetinin artması"
        ],
        "m": [
          "Kötü havalandırma, korumasız temas, sürekli ıslak çalışma"
        ]
      },
      "priorities": [
        {
          "title": "Mesleki astımı objektif olarak belgele",
          "why": "Seri PEF ve spirometri tanıyı destekler; erken tanı maruziyet sürdükçe kötüleşen kalıcı astımı önler."
        },
        {
          "title": "Astım tedavisini başlat",
          "why": "Kontrolsüz astım tedavisi detoks ürünleriyle ertelenmez."
        },
        {
          "title": "Maruziyeti azalt veya kes",
          "why": "Formaldehit salan ürünleri bırakmak, lokal emiş havalandırma ve toz yerine krem/granül açıcı; sürmezse iş değişikliği."
        },
        {
          "title": "El dermatitini koru",
          "why": "Lateks yerine nitril eldiven, ıslak işten sonra nemlendirici; gerekirse PPD yama testi."
        },
        {
          "title": "İş sağlığı ve meslek hastalığı bildirimi",
          "why": "Tanı hem hastanın haklarını hem salondaki diğer çalışanları korur."
        }
      ],
      "pearl": "“İşte kötü, tatilde iyi” örüntüsü: seri PEF ile mesleki astımı belgeleyin; erken maruziyet kesilmesi kalıcılığı önler.",
      "pitfall": "İş kaynaklı astımı “toksin birikimi” sanıp kapsül önermek ve maruziyeti sürdürmek."
    },
    {
      "id": "m07-p3",
      "title": "Küflü bodrum katı, “yüksek okratoksin” ve başarısız bağlayıcı protokolü",
      "who": "35 yaşında kadın, iki çocuklu, nemli bir bodrum katında kiracı",
      "tags": [
        "kadın",
        "30'lar",
        "küflü ev",
        "yanıltıcı test",
        "başarısız plan"
      ],
      "system": "Savunma",
      "level": 2,
      "complaint": "Burun tıkanıklığı, gece öksürüğü, halsizlik ve “beyin sisi”; çocuklarında da sık bronşit.",
      "history": "Bir yıl önce banyo duvarında ve yatak odası köşelerinde görünür küf olan bodrum katına taşınmış. Bir çevrim içi danışman ücretli idrar mikotoksin testi istemiş; “yüksek okratoksin” sonucu üzerine 4 aydır kolestiramin, aktif kömür, bentonit kili ve tahılsız-şekersiz katı diyet uyguluyor. Ciddi kabızlık gelişmiş, 6 kg vermiş, belirtileri düzelmemiş. Ev sahibi tadilattan kaçınıyor. Uykusu bölünüyor, sık ağlıyor.",
      "findings": [
        "Spirometri: hafif obstrüksiyon, bronkodilatörle anlamlı yanıt; FeNO 42 ppb",
        "Lab: eozinofil 610/µL, total IgE yüksek, Aspergillus spesifik IgE hafif pozitif",
        "Lab: Hb 11,6 g/dL, ferritin 11 ng/mL, TSH normal",
        "PHQ-9: 14",
        "İdrar mikotoksin raporu: okratoksin A “referans üstü” (validasyonsuz test)"
      ],
      "redFlags": [
        "Önce dışla: Astımda alerjik bronkopulmoner aspergilloz (total IgE, Aspergillus IgE/IgG, göğüs görüntülemesi); çocuklarda kontrolsüz astım"
      ],
      "atm": {
        "a": [
          "Atopi"
        ],
        "t": [
          "Nemli ve küflü binaya taşınma"
        ],
        "m": [
          "Süren maruziyet, uyku bozukluğu, depresif belirtiler, kısıtlayıcı diyet ve bağlayıcılara bağlı kabızlık, demir eksikliği"
        ]
      },
      "priorities": [
        {
          "title": "Astımı tanıla ve tedavi et; ABPA'yı dışla",
          "why": "Nemli bina maruziyetinin kanıtlı sonucu solunum yolundadır; tedavi edilmemiş astım “beyin sisi” ve uykusuzluğu artırır."
        },
        {
          "title": "Bağlayıcı protokolü ve katı diyeti durdur",
          "why": "Kanıtsız, kabızlık ve kilo kaybı yapmış; kolestiramin diğer ilaç ve vitaminlerin emilimini de azaltır."
        },
        {
          "title": "Kaynağı düzelt",
          "why": "Nem ve sızıntının giderilmesi asıl müdahaledir; yazılı belge, belediye veya hukuki destek, mümkünse taşınma."
        },
        {
          "title": "Demir eksikliği ve depresif belirtileri ele al",
          "why": "Beyin sisinin ölçülebilir ve tedavi edilebilir nedenleridir."
        },
        {
          "title": "Çocukların solunum değerlendirmesi",
          "why": "Aynı maruziyet çocuklarda astım gelişimiyle ilişkilidir."
        }
      ],
      "pearl": "Küflü evde gerçek risk astım ve alerjidir; idrar mikotoksin testi tanı koymaz, kaynağı düzeltmek tedavidir.",
      "pitfall": "Validasyonsuz bir test sonucuna dayanarak aylarca bağlayıcı ve kısıtlayıcı diyet uygulayıp astımı tedavisiz bırakmak."
    },
    {
      "id": "m07-p4",
      "title": "Sigarayı bırakan klozapin hastası: uyuklama ve salya artışı",
      "who": "58 yaşında erkek, şizofreni tanılı, ailesiyle yaşıyor, 40 paket-yıl sigara öyküsü",
      "tags": [
        "erkek",
        "50'ler",
        "ağır sigara içicisi",
        "klozapin",
        "CYP1A2"
      ],
      "system": "Biyotransformasyon / İletişim",
      "level": 3,
      "complaint": "Sigarayı 10 gün önce bırakmış; son günlerde aşırı uyuklama, salya artışı, sendeleme ve bir kez kas seğirmesi.",
      "history": "Yirmi yıldır şizofreni tanısıyla klozapin 400 mg/gün kullanıyor, yıllardır stabil. Kardeşinin baskısıyla bir anda sigarayı bırakmış; nikotin bandı kullanıyor. Sigarayı bırakınca kahve tüketimini günde 2'den 7 fincana çıkarmış. Kronik öksürük ve eforla nefes darlığı var; hiç akciğer taraması yapılmamış. Psikiyatristi sigarayı bıraktığından haberdar değil.",
      "findings": [
        "Klozapin düzeyi: 1.150 ng/mL (sigara içerken bilinen değeri ≈450 ng/mL)",
        "Muayene: sedasyon, sialore, ataksik yürüyüş, nabız 104/dk",
        "Ortostatik hipotansiyon",
        "Spirometri: FEV1/FVC 0,64 (KOAH ile uyumlu)",
        "Lab: tam kan sayımı ve nötrofil normal"
      ],
      "redFlags": [
        "Klozapin toksisitesi: nöbet, aspirasyon pnömonisi, ağır sedasyon ve ileus riski; aynı gün psikiyatri ile doz azaltımı, gerekirse acil değerlendirme"
      ],
      "atm": {
        "a": [
          "Kronik psikotik bozukluk, ağır sigara içiciliği"
        ],
        "t": [
          "Sigaranın ani bırakılması (CYP1A2 indüksiyonunun kalkması)"
        ],
        "m": [
          "Kafein artışı (CYP1A2'de yarışma), psikiyatrist ile iletişimsizlik"
        ]
      },
      "priorities": [
        {
          "title": "Aynı gün psikiyatri ile klozapin dozunu azalt ve düzeyi izle",
          "why": "İndüksiyon yaklaşık 1 haftada kalkar; düzey 1,5–2 katına çıkabilir, nöbet riski doza bağlıdır."
        },
        {
          "title": "Sigara bırakmayı destekle, geri dönüşü önle",
          "why": "Nikotin replasmanı CYP1A2'yi indüklemez; tekrar sigaraya başlamak da düzeyi düşürerek nüks riskine yol açar."
        },
        {
          "title": "Kafeini azalt",
          "why": "Kafein de CYP1A2 substratıdır ve klozapin düzeyini ayrıca artırabilir."
        },
        {
          "title": "KOAH tanısını tamamla ve akciğer kanseri taramasına uygunluğu değerlendir",
          "why": "50–80 yaş ve ≥20 paket-yıl düşük doz BT tarama ölçütlerini karşılıyor."
        },
        {
          "title": "Sigara bırakma planını tüm hekimlerle paylaş",
          "why": "Sigaradaki değişiklik klozapin, olanzapin, teofilin ve varfarin gibi ilaçların düzeyini değiştirir."
        }
      ],
      "pearl": "Sigarayı bırakan hastada polisiklik hidrokarbon kaynaklı CYP1A2 indüksiyonu kalkar: klozapin düzeyi yükselir; nikotin bandı bunu önlemez.",
      "pitfall": "Sigarayı bırakmayı yalnızca övmek, ilaç listesine bakmadan psikiyatristi bilgilendirmemek."
    },
    {
      "id": "m07-p5",
      "title": "Alkol, günde 4 gram parasetamol ve “karaciğer detoksu”",
      "who": "52 yaşında erkek, satış müdürü, masa başı çalışıyor, iş yemekleri sık",
      "tags": [
        "erkek",
        "50'ler",
        "alkol",
        "parasetamol",
        "başarısız plan"
      ],
      "system": "Biyotransformasyon",
      "level": 3,
      "complaint": "Sabah baş ağrısı, halsizlik ve karaciğer testlerinin yüksek çıkması; “karaciğerimi temizletmek istiyorum”.",
      "history": "Hafta içi her akşam 3–4 duble rakı veya viski, hafta sonu daha fazla içiyor. Sabah baş ağrıları için günde 6–8 tablet 500 mg parasetamol alıyor. Daha önce iki kez “bir ay içmeyeceğim” deyip ikinci haftada bırakmış; bir keresinde bıraktığının ikinci günü titreme ve terleme olmuş. Şimdi 10 günlük süt dikeni + enginar + “karaciğer detoks” çayı kürü planlıyor. İnternette yorgunluğu için de B kompleks alıyor.",
      "findings": [
        "AUDIT-C: 10/12",
        "Lab: AST 98 U/L, ALT 64 U/L (AST/ALT > 1,5), GGT 186 U/L, MCV 103 fL",
        "Lab: TG 320 mg/dL, trombosit 138.000/µL, albümin 3,8 g/dL",
        "FIB-4: 2,9",
        "Bel çevresi 109 cm, KB 152/96 mmHg"
      ],
      "redFlags": [
        "Önceki kesilmede titreme ve terleme: alkol yoksunluğu riski (nöbet, deliryum); ani bırakma ayaktan planlanmaz",
        "Alkol + günde 3–4 g parasetamol: hepatotoksisite riski"
      ],
      "atm": {
        "a": [
          "Çalışma kültüründe yerleşik alkol kullanımı"
        ],
        "t": [
          "İş stresi, sosyal içme"
        ],
        "m": [
          "Sabah baş ağrısını parasetamolle tedavi etme döngüsü, uyku bozukluğu, metabolik sendrom"
        ]
      },
      "priorities": [
        {
          "title": "Parasetamolü günde ≤2 g ile sınırla",
          "why": "Kronik alkolde CYP2E1 indüksiyonu ve düşük glutatyon NAPQI hasarını artırır; sabah baş ağrısı yoksunluğun bir belirtisi olabilir."
        },
        {
          "title": "Yoksunluk riskini değerlendir ve güvenli bırakma planı yap",
          "why": "Önceki yoksunluk bulguları tıbbi gözetimli detoksifikasyonu gerektirir; bu, gerçek ve kanıtlı “detoks”tur."
        },
        {
          "title": "Tiamin ver; glukozdan önce",
          "why": "Wernicke ensefalopatisinin önlenmesi; ayrıca folat, magnezyum durumu."
        },
        {
          "title": "Fibrozis değerlendirmesi",
          "why": "FIB-4 2,9 ileri fibrozis açısından yüksek risk: elastografi ve hepatoloji."
        },
        {
          "title": "Kanıtlı alkol tedavisi",
          "why": "Motivasyonel görüşme ve gerekirse naltrekson veya akamprosat; bitkisel kür değil."
        },
        {
          "title": "Metabolik risk ve tansiyon",
          "why": "Alkol azaltılınca TG ve kan basıncı belirgin düşer; birlikte izlenir."
        }
      ],
      "pearl": "Alkol kullanıcısının sabah baş ağrısı yoksunluk olabilir; parasetamolü 2 g/gün ile sınırlayın, tiamini unutmayın.",
      "pitfall": "Alkol kullanım bozukluğunu ele almadan 10 günlük bitkisel karaciğer kürünü “ilk adım” kabul etmek."
    },
    {
      "id": "m07-p6",
      "title": "Üç hekim, bir greyfurt, bir antibiyotik: polifarmaside rabdomiyoliz",
      "who": "78 yaşında kadın, eşini kaybetmiş, yalnız yaşıyor, üç farklı hekimden reçete alıyor",
      "tags": [
        "kadın",
        "70'ler",
        "polifarmasi",
        "CYP3A4",
        "varfarin",
        "acil sevk"
      ],
      "system": "Biyotransformasyon",
      "level": 3,
      "complaint": "Üç gündür yaygın kas ağrısı, halsizlik ve koyu renkli idrar; diş etinde kanama.",
      "history": "Atriyal fibrilasyon için varfarin, hipertansiyon için amlodipin 10 mg, hiperlipidemi için simvastatin 40 mg, uykusuzluk için zolpidem kullanıyor. Her sabah taze sıkılmış büyük bir bardak greyfurt suyu içiyor. Beş gün önce başka bir hekim bronşit için klaritromisin 2×500 mg başlamış. İlaçlarını iki farklı eczaneden alıyor; ilaç listesini taşımıyor.",
      "findings": [
        "Lab: CK 8.400 U/L, kreatinin 1,9 mg/dL (bazal 0,9), K 5,4 mmol/L",
        "Lab: INR 6,8",
        "İdrar: dipstikte kan pozitif, mikroskopide eritrosit yok (miyoglobinüri)",
        "Muayene: proksimal kaslarda hassasiyet, diş etinde sızıntı tarzında kanama",
        "KB 102/58 mmHg"
      ],
      "redFlags": [
        "Rabdomiyoliz + akut böbrek hasarı + hiperkalemi + INR 6,8: aynı gün acil servis"
      ],
      "atm": {
        "a": [
          "İleri yaş, böbrek rezervinde azalma"
        ],
        "t": [
          "Güçlü CYP3A4 inhibitörü klaritromisinin eklenmesi"
        ],
        "m": [
          "Greyfurt suyu, simvastatin + amlodipin kombinasyonu, çoklu reçete yazan ve eczane, ilaç listesi yokluğu"
        ]
      },
      "priorities": [
        {
          "title": "Acil sevk: sıvı, potasyum ve INR yönetimi",
          "why": "Rabdomiyolize bağlı akut böbrek hasarı ve hiperkalemi hayatı tehdit eder; kanama riski yüksektir."
        },
        {
          "title": "Klaritromisin ve simvastatini kes",
          "why": "CYP3A4 inhibisyonu hem simvastatin düzeyini hem de varfarin etkisini artırmıştır."
        },
        {
          "title": "Greyfurt suyunu bırak",
          "why": "Bağırsak CYP3A4 inhibisyonu bir bardaktan sonra bile 24 saatten uzun sürer."
        },
        {
          "title": "İyileşme sonrası statini yeniden seç",
          "why": "Amlodipin ile simvastatin günde 20 mg'ı aşmamalıdır; pravastatin veya rosuvastatin CYP3A4'e bağımlı değildir."
        },
        {
          "title": "Yapılandırılmış ilaç gözden geçirmesi ve tek eczane",
          "why": "STOPP/START ölçütleri; zolpidem düşme riski; tek güncel liste tüm hekimlerle paylaşılır."
        }
      ],
      "pearl": "Statin kullanan yaşlıya makrolid gerekiyorsa azitromisin seçin; klaritromisin + simvastatin rabdomiyoliz yapabilir.",
      "pitfall": "Kas ağrısını “bronşite bağlı halsizlik” sanıp CK ve INR'ye bakmamak."
    },
    {
      "id": "m07-p7",
      "title": "Sarı kantaronla kendini tedavi eden genç kadın: ara kanama ve SSRI planı",
      "who": "24 yaşında kadın, çağrı merkezi çalışanı, kombine oral kontraseptif kullanıyor",
      "tags": [
        "kadın",
        "20'ler",
        "sarı kantaron",
        "OKS",
        "depresyon"
      ],
      "system": "Biyotransformasyon / İletişim",
      "level": 2,
      "complaint": "İki aydır ara kanamalar; psikiyatristin önerdiği sertraline başlamadan önce “bitkisel ilacımı bırakmam gerekir mi?” sorusu.",
      "history": "Altı aydır çökkün duygudurum, uykusuzluk ve isteksizlik nedeniyle internetten aldığı sarı kantaron kapsülünü günde 3 kez kullanıyor; kimseye söylememiş. İki yıldır düzenli kombine OKS kullanıyor, son iki ayda ara kanamalar başlamış. Son ilişkisi 5 gün önce, başka korunma yöntemi kullanmamış. Gece vardiyalarında çalışıyor. Psikiyatrist bir hafta önce sertralin reçete etmiş; henüz başlamamış.",
      "findings": [
        "PHQ-9: 17, 9. madde (ölüm/kendine zarar düşünceleri) 1 puan",
        "İdrar gebelik testi: negatif",
        "KB ve vital bulgular normal",
        "Kapsül etiketinde hiperforin içeriği belirtilmemiş"
      ],
      "redFlags": [
        "Önce değerlendir: intihar riski (PHQ-9 9. madde pozitif); gerekirse aynı gün psikiyatri",
        "Sarı kantaron + SSRI birlikte kullanımında serotonin sendromu riski"
      ],
      "atm": {
        "a": [
          "Depresyon yatkınlığı"
        ],
        "t": [
          "Gece vardiyası, sosyal izolasyon"
        ],
        "m": [
          "Tedavinin gizli ve kendi başına yürütülmesi, sarı kantaron kaynaklı OKS etkisizliği"
        ]
      },
      "priorities": [
        {
          "title": "İntihar riskini değerlendir ve güvenlik planı yap",
          "why": "9. madde pozitifliği en öncelikli bulgudur; diğer her şey bundan sonra gelir."
        },
        {
          "title": "Gebelik riskini yönet",
          "why": "İndüksiyon altında OKS güvenilmezdir; 5 gün önceki korunmasız ilişki için acil kontrasepsiyon seçeneği değerlendirilir (indüktör kullananlarda bakır RİA en etkilisidir)."
        },
        {
          "title": "Sarı kantaronu kes ve 28 gün ek kontrasepsiyon",
          "why": "İndüksiyon kesildikten sonra yaklaşık 2 hafta sürer; kılavuzlar 28 gün ek koruma önerir."
        },
        {
          "title": "Sertralini sarı kantaron kesildikten sonra başlat",
          "why": "Birlikte kullanım serotonin sendromu riski taşır; geçiş psikiyatrist ile planlanır."
        },
        {
          "title": "Kanıtlı depresyon tedavisi ve vardiya uyumu",
          "why": "Psikoterapi, uyku düzeni ve izlem; bitkisel ürünlerin de ilaç olduğu açıkça konuşulur."
        }
      ],
      "pearl": "OKS kullanan kadında yeni ara kanama: ilk soru “bitkisel ürün, özellikle sarı kantaron kullanıyor musunuz?” olmalı.",
      "pitfall": "Sarı kantaronu “doğal ve zararsız” sayıp kesme sonrası 28 günlük ek korunmayı ve serotonin sendromu riskini atlamak."
    },
    {
      "id": "m07-p8",
      "title": "Meme kanseri sonrası şelasyon kliniği: provoke test, EDTA ve hipokalsemi",
      "who": "41 yaşında kadın, öğretmen, 2 yıl önce meme kanseri tedavisi almış, tamoksifen kullanıyor",
      "tags": [
        "kadın",
        "40'lar",
        "kanser sonrası",
        "şelasyon",
        "yanıltıcı lab",
        "acil sevk"
      ],
      "system": "Biyotransformasyon",
      "level": 3,
      "complaint": "Bugünkü IV “detoks” seansından sonra ağız çevresinde ve parmaklarda karıncalanma, el kaslarında kramp.",
      "history": "Kanser tedavisinden sonra nüks korkusu ve yorgunluk nedeniyle özel bir klinikte provoke idrar testi yaptırmış; “yüksek kurşun ve cıva yükü” denerek 10 seanslık IV EDTA şelasyonu başlanmış, bugün 6. seans. Ayrıca klinik yüksek doz C vitamini, “bağışıklık” karışımı ve sıcak basmaları için başka bir hekimin yazdığı paroksetini kullanıyor. Seanslar için şimdiye kadar yaklaşık 60.000 TL ödemiş.",
      "findings": [
        "Lab: düzeltilmiş kalsiyum 7,4 mg/dL, Mg 1,4 mg/dL, kreatinin 1,4 mg/dL (bazal 0,8)",
        "EKG: QTc 498 ms",
        "Muayene: Chvostek ve Trousseau pozitif",
        "Provoke edilmemiş kan kurşunu: 1,6 µg/dL (düşük, normal)",
        "Provoke idrar testi raporu: “kurşun ve cıva referans üstü” (şelatör sonrası, kreatinine göre)"
      ],
      "redFlags": [
        "Semptomatik hipokalsemi + QT uzaması: aritmi ve nöbet riski, aynı gün acil (IV kalsiyum, EKG izlemi)",
        "Akut böbrek hasarı"
      ],
      "atm": {
        "a": [
          "Kanser sonrası belirsizlik ve korku"
        ],
        "t": [
          "Provoke testle konan geçersiz “metal yükü” tanısı"
        ],
        "m": [
          "Süren IV EDTA seansları, yüksek maliyetin bırakmayı zorlaştırması, tamoksifen + paroksetin etkileşimi"
        ]
      },
      "priorities": [
        {
          "title": "Acil: IV kalsiyum, magnezyum ve EKG izlemi",
          "why": "Semptomatik hipokalsemi ve uzamış QT ölümcül aritmiye ilerleyebilir; EDTA ile ölüm vakaları bildirilmiştir."
        },
        {
          "title": "Şelasyonu sonlandır; provoke testin geçersizliğini açıkla",
          "why": "Şelatör sağlıklı kişide de idrar metalini artırır; provoke edilmemiş kan kurşunu normaldir."
        },
        {
          "title": "Böbrek fonksiyonunu izle, nefrotoksik etkenleri kaldır",
          "why": "Yüksek doz IV C vitamini ve EDTA böbrek hasarına katkıda bulunabilir."
        },
        {
          "title": "Paroksetini onkoloji ile gözden geçir",
          "why": "Güçlü CYP2D6 inhibisyonu tamoksifenin aktif metaboliti endoksifeni azaltır; venlafaksin veya gabapentin alternatiftir."
        },
        {
          "title": "Kanser sonrası yorgunluk ve korku için kanıtlı destek; advers olayı bildir",
          "why": "Düzenli egzersiz, psiko-onkoloji desteği ve uyku; zarar farmakovijilans ve ilgili mercilere bildirilir."
        }
      ],
      "pearl": "Provoke idrar testi tanı koymaz; şelasyon sonrası parestezi ve kramp, aksi kanıtlanana kadar ölümcül olabilen hipokalsemidir.",
      "pitfall": "Kanser sonrası hastanın “detoks” arayışını yalnızca etik bir sorun sayıp tamoksifen ile paroksetin etkileşimini gözden kaçırmak."
    }
  ],
  "caseStudy": {
    "title": "“Toksinlerimi atmak istiyorum”: Yorgunluk, ilaçlar ve detoks paketi",
    "patient": "55 yaşında kadın, emekli hemşire (kurgusal vaka)",
    "story": "Gülsüm Hanım 55 yaşında, emekli bir hemşire. Son bir yıldır kendini yorgun, şişkin ve “ağır” hissediyor. Bir sosyal medya fenomeninin önerisiyle 10 günlük bir “karaciğer detoks paketi” almayı düşünüyor: Paket; detoks çayı (senna içerikli), yeşil sebze suyu kürü, sarı kantaron ve meyan kökü içeren kapsüller ile ayak bantlarından oluşuyor. Ayrıca bir arkadaşı ona “ağır metal yükünü görmek için” provoke idrar testi ve ardından şelasyon önermiş.\n\nGülsüm Hanım yüksek kolesterol için simvastatin, hipertansiyon için bir kalsiyum kanal blokeri ve hipotiroidi için levotiroksin kullanıyor. Kahvaltıda sık sık greyfurt suyu içiyor ve levotiroksini kahvaltıyla birlikte, sütlü kahveyle alıyor. Haftada birkaç akşam iki kadeh şarap içiyor; eşi evde sigara içiyor. Mutfakta yemekleri plastik saklama kaplarında mikrodalgada ısıtıyor.\n\nSon kan tahlillerinde hafif karaciğer enzim yüksekliği ve ultrasonda karaciğer yağlanması saptanmış. Bel çevresi artmış, hareketi az. Bağırsakları haftada iki kez çalışıyor.",
    "questions": [
      {
        "q": "Planladığı detoks paketi Gülsüm Hanım'ın kullandığı ilaçlar açısından hangi riskleri taşıyor?",
        "answer": "Sarı kantaron CYP3A4 ve P-gp'yi indükleyerek simvastatin ve kalsiyum kanal blokerinin kan düzeyini düşürebilir; kolesterol ve tansiyon kontrolü bozulabilir. Meyan kökü tansiyonu yükseltebilir ve potasyumu düşürebilir; bu da tansiyon tedavisine karşı çalışır. Senna içerikli çay ishal ve elektrolit kaybı yapabilir, levotiroksin dahil ilaçların emilimini etkileyebilir. Yüksek oksalatlı yeşil sebze suyu kürü böbrek riski taşır. Ayak bantlarının ise etkisi yoktur. Ayrıca sabah içtiği greyfurt suyu, bağırsaktaki CYP3A4'ü baskılayarak simvastatin ve kalsiyum kanal blokeri düzeylerini artırabilir; bu da kas hasarı ve aşırı tansiyon düşmesi riski demektir. Bu nedenle paket kullanılmamalı, greyfurt konusu ve ilaç listesi hekim ve eczacıyla konuşulmalı, hiçbir ilaç kendi başına bırakılmamalı veya değiştirilmemelidir."
      },
      {
        "q": "Provoke idrar testi ve şelasyon önerisini nasıl değerlendirirsiniz?",
        "answer": "Provoke idrar testi, şelasyon ilacı verildikten sonra idrardaki metali ölçer; şelasyon ilacı sağlıklı kişilerde de idrar metal atılımını artırdığı için bu test ağır metal yükünü göstermez ve toksikoloji kuruluşlarınca geçersiz kabul edilir. Şelasyon yalnızca kan testiyle doğrulanmış zehirlenmede, toksikoloji deneyimli hekimlerce yapılmalıdır; gereksiz şelasyon hayati mineralleri de bağlayabilir, ciddi kalsiyum düşmesi ve böbrek hasarı gibi ölümcül sonuçlara yol açabilir. Gülsüm Hanım'ın tablosunda metal zehirlenmesini düşündüren bir bulgu yoktur. Somut bir maruziyet şüphesi olursa hekim uygun kan testlerini ister."
      },
      {
        "q": "Karaciğer yağlanması ve biyotransformasyon yükü açısından gerçekten etkili olabilecek adımlar nelerdir?",
        "answer": "Kanıtı güçlü adımlar: Alkolü belirgin şekilde azaltmak veya bırakmak (glutatyonu tüketir, CYP2E1'i indükler, yağlanmayı artırır); kademeli kilo ve bel çevresi azalması (yüzde 5-10 kilo kaybı karaciğer yağlanmasında belirgin iyileşme sağlayabilir, takip hekimle); düzenli fiziksel aktivite; şekerli içecekler ve ultra işlenmiş gıdaların azaltılması; Akdeniz tipi beslenme. Destekleyici beslenme: Her öğünde yeterli protein, haftada birkaç kez turpgiller (doğra-beklet yöntemiyle), soğan-sarımsak, yeşil yapraklılar, lif ve su artışıyla bağırsak düzeninin sağlanması (kabızlık enterohepatik geri emilimi artırır). Karaciğer enzimlerinin takibi ve olası diğer nedenlerin araştırılması hekim tarafından yapılmalıdır."
      },
      {
        "q": "Evde maruziyeti azaltmak ve ilaç kullanımını iyileştirmek için hangi pratik değişiklikleri önerirsiniz?",
        "answer": "Evde sigara içilmemesi (eşiyle konuşma, sigara bırakma desteği); yemekleri cam veya porselen kaplarda ısıtıp saklama; yemek pişirirken havalandırma; küçük balıkların tercih edilmesi. İlaç kullanımında: Levotiroksin genellikle aç karnına, kahvaltıdan yaklaşık 30-60 dakika önce ve yalnızca suyla alınır; süt, kahve, kalsiyum ve demir emilimini azaltabilir. Bu zamanlama hekim ve eczacıyla netleştirilmelidir. Greyfurt suyu yerine portakal veya başka bir meyve tercih edilebilir; ancak bu değişiklik de hekim bilgisiyle yapılmalıdır, çünkü mevcut ilaç dozları greyfurt varlığında ayarlanmış olabilir. Tüm bitkisel ürünler ilaç listesine eklenmelidir."
      }
    ]
  },
  "glossary": [
    {
      "term": "Biyotransformasyon",
      "def": "Vücudun kendi ürettiği ve dışarıdan aldığı maddeleri kimyasal olarak dönüştürerek atılabilir hâle getirmesi; halk arasında “detoksifikasyon”."
    },
    {
      "term": "Ksenobiyotik",
      "def": "Vücuda yabancı olan ve dışarıdan giren maddeler: ilaçlar, çevresel kimyasallar, gıda katkıları."
    },
    {
      "term": "Sitokrom P450 (CYP450)",
      "def": "Faz I reaksiyonlarının çoğunu yürüten, demir içeren enzim ailesi; CYP3A4, CYP1A2, CYP2D6 en bilinenleridir."
    },
    {
      "term": "İndüksiyon / inhibisyon",
      "def": "Bir maddenin enzim aktivitesini artırması (indüksiyon) veya azaltması (inhibisyon); ilaç düzeylerini değiştirir."
    },
    {
      "term": "Konjugasyon",
      "def": "Faz II'de bir moleküle glukuronik asit, sülfat, glutatyon, metil, asetil grubu veya amino asit bağlanarak suda çözünür hâle getirilmesi."
    },
    {
      "term": "Glutatyon",
      "def": "Sistein, glisin ve glutamattan oluşan, hücrelerin ana antioksidanı ve reaktif maddeleri bağlayan molekül."
    },
    {
      "term": "SAMe (S-adenozilmetiyonin)",
      "def": "Vücudun ana metil vericisi; metilasyon döngüsü folat, B12, B6 ve kolin gerektirir."
    },
    {
      "term": "NAPQI",
      "def": "Parasetamolün Faz I'de oluşan reaktif ve karaciğere zararlı ara ürünü; glutatyonla etkisizleştirilir."
    },
    {
      "term": "P-glikoprotein (P-gp)",
      "def": "Maddeleri hücreden dışarı pompalayan Faz III taşıyıcısı; ilaç emilimini ve atılımını etkiler."
    },
    {
      "term": "Enterohepatik dolaşım",
      "def": "Safrayla bağırsağa verilen safra asitleri ve bazı maddelerin bağırsaktan geri emilerek karaciğere dönmesi."
    },
    {
      "term": "Beta-glukuronidaz",
      "def": "Bazı bağırsak bakterilerinin ürettiği, glukuronik asitle bağlanmış maddeleri çözerek yeniden emilebilir hâle getiren enzim."
    },
    {
      "term": "Estrobolom",
      "def": "Östrojen metabolizmasını etkileyebilen bağırsak bakteri genlerinin bütünü."
    },
    {
      "term": "Sülforafan",
      "def": "Brokoli ve diğer turpgillerde glukorafaninin mirozinaz enzimiyle dönüşmesiyle oluşan, Nrf2 yolunu aktive eden bileşik."
    },
    {
      "term": "Endokrin bozucu",
      "def": "Hormon sistemini taklit eden veya engelleyen kimyasallar; BPA ve ftalatlar örnektir."
    },
    {
      "term": "Şelasyon",
      "def": "Metallere bağlanarak atılmalarını sağlayan ilaçlarla yapılan tedavi; doğrulanmış zehirlenmede hayat kurtarıcı, gereksiz kullanımda tehlikelidir."
    }
  ]
});
