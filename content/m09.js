window.FM_MODULES = window.FM_MODULES || [];
window.FM_MODULES.push({
  id: "m09",
  no: 9,
  title: "Stres, HPA Ekseni ve Uyku",
  subtitle: "Beynin alarm sistemi, kortizolün ritmi ve onarıcı uykunun biyolojisi",
  scene: "hpa",
  objectives: [
    "Stres yanıtını hipotalamustan böbreküstü bezine kadar adım adım (CRH → ACTH → kortizol ve sempatik sinir sistemi → adrenalin) anlatabilmek",
    "Allostaz ve allostatik yük kavramlarını, kortizolün günlük ritmini ve uyanış kortizol yanıtını (CAR) açıklayabilmek",
    "Kronik stresin kan şekeri, bağışıklık, bağırsak, tiroid ve cinsiyet hormonları üzerindeki etkilerini mekanizmalarıyla tanımlayabilmek",
    "“Adrenal yorgunluk” iddiasının neden geçerli bir tanı olmadığını; Addison, Cushing ve HPA ekseni düzensizliği arasındaki farkı ayırt edebilmek",
    "Uyku mimarisini, sirkadiyen ritmi, melatonini ve ışığın rolünü açıklayabilmek",
    "Uykusuzlukta ilk basamak tedavinin neden BDT-İ (uykusuzluk için bilişsel davranışçı terapi) olduğunu ve uyku apnesinin kırmızı bayraklarını bilmek",
    "Adaptojenler ve stres yönetimi araçlarını kanıt düzeyleri ve güvenlik uyarılarıyla değerlendirebilmek"
  ],
  lessons: [
    {
      id: "m09-l1",
      title: "Stres Yanıtı Adım Adım: Beynin Alarm Sistemi",
      minutes: 25,
      scene: "hpa",
      sceneState: "normal",
      sceneCaption: "Ne görüyorsunuz: En üstte hipotalamus, ortada hipofiz, aşağıda böbreküstü bezleri var. Sinyalin yukarıdan aşağı aktığını ve kortizolün geri dönüp üstteki merkezleri “yeter” diye frenlediğini (negatif geri bildirim) izleyin.",
      blocks: [
        { type: "p", text: "Bu ders stres fizyolojisini klinik karar için gereken ayrıntıda özetler: iki efektör kol, kortizolün taşınması ve dokuda aktivasyonu, dışarıdan verilen glukokortikoidin ekseni nasıl baskıladığı. Temel nokta: Beyin gerçek ve **algılanan** tehdidi aynı yolaklarla işler; ruminasyon ve beklenti kaygısı da ekseni çalıştırır. Sorun yanıtın varlığı değil, **sıklığı, süresi ve kapanamamasıdır** (Ders 2)." },
        { type: "h", text: "İki kol: Hızlı sistem ve yavaş sistem" },
        { type: "p", text: "Stres yanıtının iki kolu vardır: saniyeler içinde çalışan **sempatik–adrenomedüller (SAM) eksen** ve dakikalar içinde devreye girip saatlerce gen ifadesini değiştiren **HPA ekseni**. Klinikte ayrım işe yarar: çarpıntı, titreme, terleme, solukluk SAM'ın imzasıdır; hiperglisemi, nötrofili-lenfopeni, sıvı tutulumu ve uyku bölünmesi daha çok kortizolün." },
        { type: "table", head: ["Özellik", "SAM ekseni (sempatik)", "HPA ekseni (hormonal)"], rows: [["Başlama süresi", "Saniyeler", "Dakikalar (kortizol tepe noktası yaklaşık 15–30 dk)"], ["Ana haberci", "Noradrenalin ve adrenalin", "CRH → ACTH → kortizol"], ["Etkinin süresi", "Kısa (dakikalar)", "Uzun (saatler; gen ifadesini etkiler)"], ["Temel amaç", "Anında hareket: kalp, kas, dikkat", "Enerjiyi yeniden dağıtmak, iltihabı dengelemek, yanıtı sonlandırmak"]] },
        { type: "h", text: "Hızlı kol: Sempatik sistem ve adrenalin" },
        { type: "steps", items: [{ title: "1. Tehdidin algılanması", text: "Duyular bilgiyi beyne iletir. Beynin derinindeki badem şeklindeki **amigdala**, “tehlike” değerlendirmesini çok hızlı yapar; çoğu zaman bilinçli düşünceden önce. Ön beyin bölgesi (prefrontal korteks) daha yavaş ama daha akılcı bir değerlendirme yapar ve normalde amigdalayı frenler." }, { title: "2. Beyin sapı ve omurilik", text: "Amigdala, hipotalamus ve beyin sapındaki merkezleri (özellikle noradrenalin üreten **locus coeruleus**) uyarır. Sinyal omurilik boyunca sempatik sinirlere iner." }, { title: "3. Organlara noradrenalin", text: "Sempatik sinir uçları doğrudan kalp, damarlar, akciğerler, karaciğer ve bağırsaklara **noradrenalin** salar: kalp hızlanır, bronşlar genişler, kan kaslara yönlendirilir, sindirim yavaşlar." }, { title: "4. Böbreküstü bezinin iç kısmı (medulla)", text: "Sempatik sinirler böbreküstü bezinin iç kısmını uyarır; buradan kana **adrenalin** (epinefrin) ve bir miktar noradrenalin karışır. Bu sayede alarm tüm vücuda yayılır: karaciğer şeker salar, yağ dokusu yağ asidi bırakır." }, { title: "5. Toparlanma", text: "Tehdit geçince parasempatik sistem (özellikle **vagus siniri**) devreye girer: kalp yavaşlar, sindirim yeniden başlar. Bu “fren” sisteminin güçlü olması sağlığın önemli bir göstergesidir." }] },
        { type: "h", text: "Yavaş kol: HPA ekseni adım adım" },
        { type: "steps", items: [{ title: "1. Hipotalamus: CRH", text: "Hipotalamusun paraventriküler çekirdeğindeki sinir hücreleri **CRH** (kortikotropin salgılatıcı hormon) ve bir yardımcı olarak **vazopresin** salgılar. Bunlar hipotalamus ile hipofiz arasındaki minik bir damar ağından hipofize ulaşır." }, { title: "2. Hipofiz: ACTH", text: "Hipofiz bezinin ön lobu CRH'yi algılayınca **ACTH** (adrenokortikotropik hormon) üretir ve kana verir. ACTH, böbreküstü bezlerine giden bir “haberci mektup” gibidir." }, { title: "3. Böbreküstü kabuğu: Kortizol", text: "ACTH, böbreküstü bezinin dış kabuğunun (korteks) orta tabakasındaki (zona fasikülata) hücrelere bağlanır. Bu hücreler kolesterolü bir dizi enzimle **kortizole** dönüştürür. Kortizol depolanmaz; ihtiyaç anında üretilir." }, { title: "4. Kortizolün işleri", text: "Kortizol hemen hemen her hücredeki **glukokortikoid reseptörüne** bağlanır ve gen ifadesini değiştirir: karaciğerde şeker üretimini artırır, iltihabı baskılar, kan basıncını destekler, uyanıklığı ve belleği (kısa vadede) güçlendirir, büyüme, üreme ve sindirim gibi “şimdi acil olmayan” işleri erteler." }, { title: "5. Negatif geri bildirim: Kapatma düğmesi", text: "Kanda yükselen kortizol, hipotalamus, hipofiz ve beynin bellek merkezi **hipokampus** üzerindeki reseptörlere bağlanır ve CRH ile ACTH üretimini azaltır. Termostat gibi: Oda ısınınca kalorifer kendini kapatır. Sağlıklı bir HPA ekseninin en önemli özelliği yalnızca açılabilmesi değil, **kapanabilmesidir**." }] },
        { type: "callout", tone: "info", title: "Böbreküstü bezinin iki farklı “fabrikası”", text: "Böbreküstü bezi aslında iki ayrı organ gibidir. **İç kısım (medulla)** sinir sistemine bağlıdır ve adrenalin üretir. **Dış kabuk (korteks)** üç tabakadan oluşur: en dışta tuz ve sıvı dengesini düzenleyen aldosteron, ortada kortizol, en içte DHEA gibi zayıf androjenler üretilir. Bu ayrım ilerideki derslerde Addison hastalığını ve “adrenal yorgunluk” tartışmasını anlamak için önemlidir." },
        { type: "scene", scene: "body", state: "adrenal", caption: "Böbreküstü bezlerinin yerine bakın: Her iki böbreğin üstünde şapka gibi otururlar. Küçüktürler (her biri birkaç gram) ama vücudun tüm stres kimyasını yönetirler." },
        { type: "h", text: "Hormesis: Doz ve toparlanma" },
        { type: "p", text: "Kısa, kontrol edilebilir ve ardından toparlanma gelen stres (egzersiz, soğuk maruziyeti, başarılabilir zorluk) uyum kapasitesini artırır (**hormesis**). Klinik çeviri: Hedef stresi sıfırlamak değil, **yük–toparlanma oranını** düzeltmektir. Toparlanmasız yük (aşırı antrenman, art arda gece vardiyası) hormetik etkiyi zarara çevirir." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Güçlü kanıt", text: "SAM ve HPA eksenlerinin anatomisi, hormon sırası (CRH → ACTH → kortizol) ve negatif geri bildirim mekanizması endokrinolojinin en iyi bilinen konularındandır. Burada tartışma yoktur; tartışma, bu sistemin kronik stres altında nasıl değiştiği ve bunun nasıl ölçüleceği konusundadır." },
        { type: "h", text: "Klinikte işe yarayan ayrıntılar" },
        { type: "table", head: ["Konu", "Mekanizma", "Klinik sonuç"], rows: [["Kortizol bağlayıcı globulin (CBG)", "Kandaki kortizolün yaklaşık %90'ı CBG ve albümine bağlıdır; östrojen CBG'yi artırır", "Kombine OKS, oral östrojen ve gebelik total kortizolü yükseltir; 1 mg deksametazon testinde yanlış pozitiflik yapar"], ["11β-HSD2 (böbrek)", "Kortizolü kortizona çevirerek mineralokortikoid reseptörünü korur", "Meyan kökü (glisirizin) enzimi inhibe eder: hipertansiyon + hipokalemi, baskılı renin ve aldosteron. “Adrenal destek” çaylarını sorgulayın"], ["11β-HSD1 (karaciğer, viseral yağ)", "Kortizonu dokuda kortizole çevirir", "Viseral obezitede doku kortizolü serum düzeyinden bağımsız artabilir"], ["Dışarıdan glukokortikoid", "Negatif geri bildirimle CRH/ACTH baskılanır, adrenal korteks atrofiye olur", "≥5 mg/gün prednizolon eşdeğeri ≥4 hafta kullanımda HPA baskılanması varsayılır. Yüksek doz inhaler, eklem içi ve güçlü topikal steroidler de baskılayabilir"], ["Eşdeğer dozlar", "Hidrokortizon 20 mg ≈ prednizolon 5 mg ≈ metilprednizolon 4 mg ≈ deksametazon 0,75 mg", "Azaltma planı ve hastalık günü dozu hesaplarının temeli"]] },
        { type: "priority", title: "Çarpıntı, terleme ve kaygı ataklarıyla gelen hastada sıralama (“stres” demeden önce)", items: [{ title: "EKG ve hemodinamik değerlendirme", why: "Aritmi (AF, SVT) ve yapısal kalp hastalığı ilk dışlanacak olandır; senkop veya göğüs ağrısı varsa acil." }, { title: "Kafein, ilaç ve madde sorgusu", why: "Enerji içeceği, psödoefedrin, salbutamol, levotiroksin fazlası, stimülanlar, alkol veya benzodiazepin yoksunluğu en sık ve en kolay düzeltilen nedenlerdir." }, { title: "TSH ve kan şekeri", why: "Hipertiroidi ve hipoglisemi (sülfonilüre/insülin kullananlarda) panik atağını taklit eder." }, { title: "Feokromositoma şüphesinde plazma serbest metanefrinler", why: "Paroksismal baş ağrısı–terleme–çarpıntı ve paroksismal hipertansiyon: nadir ama kaçırılırsa ölümcül." }, { title: "Panik bozukluğu ve yaygın anksiyete taraması", why: "Organik nedenler dışlanınca GAD-7/PHQ-9; stres fizyolojisine yönelik müdahaleler burada devreye girer." }] }
      ],
      pearls: [
        "Kortizolün yaklaşık %90'ı CBG'ye bağlıdır: OKS veya gebelikte total kortizol yüksek çıkar, serbest kortizol değişmeyebilir.",
        "≥5 mg/gün prednizolon eşdeğeri ≥4 hafta = HPA baskılanması varsay; azaltmadan kesme, hastalık günü dozunu öğret.",
        "Hipertansiyon + hipokalemi + “adrenal çayı”: meyan kökü ile 11β-HSD2 inhibisyonunu düşün.",
        "Paroksismal baş ağrısı, terleme, çarpıntı üçlüsünde panik demeden önce plazma metanefrinleri.",
        "Hidrokortizon 20 ≈ prednizolon 5 ≈ metilprednizolon 4 ≈ deksametazon 0,75 mg.",
        "Sağlıklı HPA ekseninin ölçütü açılması değil kapanabilmesidir; ruminasyon kapanmayı engeller."
      ],
      quiz: [
        { q: "34 yaşında kadın, kombine OKS kullanıyor. Kilo artışı nedeniyle yapılan 1 mg deksametazon baskılama testinde sabah kortizolü 3,1 µg/dL. En olası açıklama?", options: ["Kesin Cushing sendromu", "Östrojenin CBG'yi artırmasına bağlı yanlış pozitiflik olasılığı", "Adrenal yetmezlik", "Laboratuvar hatası; tekrar gerekmez"], answer: 1, explain: "Östrojen CBG'yi artırarak total kortizolü yükseltir. Östrojen yaklaşık 6 hafta kesildikten sonra tekrar veya CBG'den etkilenmeyen testler (gece tükürük kortizolü, 24 saatlik idrar serbest kortizol) tercih edilir. Karbamazepin, fenitoin, rifampisin gibi enzim indükleyiciler de deksametazonu hızla yıkarak yanlış pozitiflik yapar." },
        { q: "52 yaşında erkek: dirençli hipertansiyon, K 3,2 mmol/L, renin ve aldosteron baskılı. 3 aydır “adrenal destek” için günde 4–5 fincan meyan kökü çayı içiyor. Mekanizma?", options: ["Aldosteron üreten adenom", "11β-HSD2 inhibisyonuyla kortizolün mineralokortikoid reseptörünü uyarması", "Kortizol eksikliği", "Hipotiroidi"], answer: 1, explain: "Glisirizin böbrekte kortizolü kortizona çeviren 11β-HSD2'yi inhibe eder; kortizol mineralokortikoid reseptörünü uyarır (psödohiperaldosteronizm). Aldosteronun baskılı olması primer aldosteronizmden ayırır; çay bırakılınca haftalar içinde düzelir." },
        { q: "Astım nedeniyle 6 haftadır 20 mg/gün prednizolon kullanan hasta ilacı bir günde bırakmak istiyor. Doğru bilgi hangisi?", options: ["6 hafta kısa bir süredir, risk yoktur", "HPA ekseni baskılanmış olabilir; fizyolojik doza kadar azaltma, ardından klinik izlem veya sabah kortizolüyle kesme planlanır", "Prednizolon yerine adaptojen başlanabilir", "Doz iki katına çıkarılıp sonra kesilmelidir"], answer: 1, explain: "≥5 mg/gün prednizolon eşdeğeri ≥4 hafta kullanım baskılanma riski taşır. Ani kesme adrenal yetmezlik ve krize yol açabilir; azaltma sırasında hastalık günü kuralları öğretilir." },
        { q: "Ağır pnömoni nedeniyle yatırılan hastada ikinci gün nötrofili, lenfopeni ve hiperglisemi var. Bu bulgular stres yanıtının hangi koluna daha çok bağlıdır?", options: ["Saniyeler içinde etkili sempatik kol", "Saatler içinde gen ifadesini değiştiren kortizol (HPA) kolu", "Parasempatik sistem", "Tiroid ekseni"], answer: 1, explain: "Nötrofil demarjinasyonu, lenfosit redistribüsyonu ve glukoneogenez kortizolün saatler içinde ortaya çıkan etkileridir; taşikardi ve terleme ise SAM kolunun anlık imzasıdır." },
        { type: "order", q: "Uzun süreli prednizolon kullanan ve endikasyonu sona eren hastada güvenli kesme sırasını kurun.", items: ["Endikasyonun sona erdiğini doğrula ve hastalık günü kurallarını öğret", "Fizyolojik doza (yaklaşık 5 mg prednizolon) kadar azalt", "Fizyolojik dozun altında yavaş azalt ve yetmezlik belirtilerini izle", "Gerekirse son dozdan ≥24 saat sonra sabah kortizolüyle HPA toparlanmasını değerlendir", "Yeterli toparlanma görülünce kes; stres dozu uyarısını bir süre daha sürdür"], explain: "Önce güvenlik eğitimi, sonra fizyolojik doza iniş; bu dozun altındaki her basamak eksenin toparlanmasına bağlıdır. Prednizolon kortizol ölçümüne çapraz reaksiyon verdiğinden test son dozdan en az 24 saat sonra yapılır." }
      ]
    },
    {
      id: "m09-l2",
      title: "Allostaz, Allostatik Yük ve Kortizolün Günlük Ritmi",
      minutes: 25,
      scene: "circadian",
      sceneState: "day",
      sceneCaption: "Ne görüyorsunuz: 24 saatlik bir saat. Kortizol eğrisinin sabah uyanıştan kısa süre sonra zirve yaptığını, gün boyunca azaldığını ve gece yarısı civarında en düşük düzeye indiğini izleyin. Melatoninin bunun tam tersi bir seyir izlediğine dikkat edin.",
      blocks: [
        { type: "h", text: "Homeostazdan allostaza" },
        { type: "p", text: "**Allostaz** ([[Sterling]] ve [[Eyer]], 1988): ayar noktalarının beklenen talebe göre öngörülü değiştirilmesi; uyanmadan önce kortizolün, merdivende tansiyonun yükselmesi gibi. **Allostatik yük** ([[McEwen]]): bu uyum sistemlerinin sık, uzun veya verimsiz çalışmasının biriken bedeli. Klinik değeri, tek bir organ hastalığı olmadan çok sistemli yakınmaları (tansiyon, bel çevresi, HbA1c, CRP, uyku) tek çerçevede görmeyi sağlamasıdır." },
        { type: "steps", items: [{ title: "Tip 1: Tekrarlayan darbeler", text: "Stres yanıtı sık sık tetiklenir; her seferinde düzgün çalışır ama toparlanmaya fırsat kalmaz. Örnek: Her gün birkaç kez öfke patlaması veya sürekli bildirim kontrol etmek." }, { title: "Tip 2: Alışamama", text: "Aynı stresöre tekrar tekrar maruz kalındığında normalde yanıt azalır (alışma). Bazı kişilerde bu azalma olmaz; örneğin her toplu konuşmada ilk seferki kadar yüksek kortizol yanıtı." }, { title: "Tip 3: Kapanamama", text: "Stres bittiği halde yanıt sönmez: tansiyon ve kortizol uzun süre yüksek kalır. Olayı zihinde tekrar tekrar yaşamak (ruminasyon) bunun en sık nedenidir." }, { title: "Tip 4: Yetersiz yanıt", text: "Bir sistem yeterince yanıt vermez ve diğer sistemler bunu telafi etmek için aşırı çalışır. Örneğin kortizol yanıtı yetersiz kalırsa, normalde kortizolün frenlediği iltihap kontrolsüz artabilir." }] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Orta düzey kanıt", text: "Allostatik yük, araştırmalarda tansiyon, bel çevresi, HbA1c, HDL kolesterol, CRP, gece idrar kortizolü gibi birçok göstergenin birleştirilmesiyle ölçülür. Yüksek allostatik yük skorlarının kalp-damar hastalığı, bilişsel gerileme ve ölüm riskiyle ilişkili olduğu büyük gözlemsel çalışmalarda gösterilmiştir. Ancak bu skorun standart bir hesaplama yöntemi yoktur ve günlük klinik pratikte bir “test” olarak kullanılmaz; bir **kavramsal çerçeve** olarak çok değerlidir." },
        { type: "h", text: "Kortizolün 24 saatlik ritmi" },
        { type: "p", text: "Kortizol gün boyunca sabit değildir; çok belirgin bir **sirkadiyen ritim** gösterir. Bu ritmi beynin ana saati olan **suprakiazmatik çekirdek** (SCN) yönetir. SCN, gözlerden gelen ışık bilgisiyle ayarlanır ve hipotalamus aracılığıyla HPA eksenine “saat kaçta ne kadar kortizol” bilgisini iletir." },
        { type: "table", head: ["Zaman dilimi", "Kortizol durumu", "Biyolojik anlamı"], rows: [["Gece yarısı – sabah 02:00–03:00", "En düşük düzey", "Onarım, bağışıklık hafızası, derin uyku; melatonin yüksek"], ["Sabah uyanmadan önceki saatler", "Yükselmeye başlar", "Vücudu güne hazırlar; kan şekeri ve tansiyon ayarlanır"], ["Uyanıştan sonraki 30–45 dakika", "Zirve: uyanış kortizol yanıtı (CAR)", "Enerji, uyanıklık, günün beklenen taleplerine hazırlık"], ["Öğleden sonra ve akşam", "Kademeli düşüş", "Akşama doğru vücut dinlenmeye hazırlanır"], ["Akşam ve gece", "Düşük", "Melatonin yükselir; uykuya geçiş kolaylaşır"]] },
        { type: "h", text: "Uyanış kortizol yanıtı (CAR)" },
        { type: "p", text: "Uyandıktan sonraki ilk 30–45 dakikada kortizol, uyanış anındaki düzeyine göre belirgin biçimde, çoğu sağlıklı kişide yaklaşık yarısı kadar artar. Buna **uyanış kortizol yanıtı** ([[cortisol awakening response]], CAR) denir. CAR, uyku sırasında değil, uyanma eylemine bağlı olarak ortaya çıkar ve beynin güne ne kadar “hazırlıklı” olduğunu yansıttığı düşünülür. Araştırmalarda CAR'ın hem aşırı yüksek hem de körelmiş olması farklı durumlarla (iş stresi, depresyon, tükenmişlik, uyku bozukluğu) ilişkilendirilmiştir; ancak bulgular çalışmadan çalışmaya tutarsızdır." },
        { type: "callout", tone: "warn", title: "CAR ölçmek neden zordur?", text: "CAR'ı doğru ölçmek için tükürük örneklerinin uyanış anında ve tam 30 ile 45. dakikalarda alınması gerekir. Birkaç dakikalık gecikme bile sonucu ciddi biçimde değiştirir. Araştırmalarda katılımcıların önemli bir kısmının örnekleme saatine uymadığı, elektronik izleme ile gösterilmiştir. Bu nedenle evde yapılan tek günlük ölçümler güvenilir değildir; CAR şimdilik bir **araştırma aracıdır**, rutin tanı testi değildir." },
        { type: "h", text: "Düzleşmiş kortizol eğrisi" },
        { type: "p", text: "Kronik stres, vardiyalı çalışma, gece ışığı ve düzensiz uykuda eğri **düzleşir**: sabah düşük, akşam görece yüksek kortizol. Gözlemsel çalışmalarda düz gün içi eğim daha kötü kardiyometabolik sonuçlar ve mortaliteyle ilişkili bulunmuştur. Klinik çıkarım: Sorun çoğu zaman kortizolün “bitmesi” değil **zamanlamanın bozulmasıdır**; tedavi bezi desteklemek değil ritmi yeniden kurmaktır. Eğriyi ticari tükürük paneliyle belgelemek kararı değiştirmez (Ders 4). Gece geç saat kortizolü ise tekrarlı yüksekse ritim değil Cushing düşünülür." },
        { type: "priority", title: "Sirkadiyen uyumsuzlukta müdahale sırası (vardiyalı çalışan)", items: [{ title: "Uyku bozukluğu ve duygu durumu taraması", why: "Vardiya işi uyku bozukluğu, OUA ve depresyon birbirini taklit eder; [[Epworth]], STOP-BANG, PHQ-9 ile başla." }, { title: "Sabit bir “çapa” uyku bloğu", why: "Her gün aynı saatlere düşen en az 4 saatlik uyku, rotasyonda bile ritmi kısmen sabitler." }, { title: "Işığı zamanla", why: "Vardiya başında parlak ışık, eve dönüşte güneş gözlüğü ve karartılmış yatak odası faz kaymasının en güçlü aracıdır." }, { title: "Öğün zamanlaması", why: "Gece 00–06 arasında ağır öğünden kaçınmak gece bozulan glukoz toleransını sınırlar." }, { title: "Gerekirse düşük doz melatonin ve kafein stratejisi", why: "Gündüz uykusundan önce 0,5–3 mg melatonin; kafein vardiyanın ilk yarısıyla sınırlı. Hipnotikler son seçenektir." }] }
      ],
      pearls: [
        "CAR: uyanıştan 30–45 dk sonra yaklaşık %50 artış; birkaç dakikalık örnekleme gecikmesi sonucu geçersiz kılar.",
        "Kortizolün nadiri gece yarısıdır: Tekrarlı yüksek gece tükürük kortizolü ritim sorunu değil, Cushing taramasıdır.",
        "Düz eğri = zamanlama sorunu; tedavisi takviye değil ışık, sabit uyanış ve öğün zamanlamasıdır.",
        "Allostatik yükün dört tipi: tekrar, alışamama, kapanamama, yetersiz yanıt; ruminasyon “kapanamama”nın motorudur.",
        "Vardiyalıda gece 00–06 arası ağır öğün, aynı kaloride bile glukoz toleransını bozar; önce öğün saatini düzelt."
      ],
      quiz: [
        { q: "41 yaşında gece vardiyalı güvenlik görevlisi; 4 noktalı tükürük paneli “sabah düşük, gece yüksek kortizol” göstermiş ve “adrenal destek” önerilmiş. En uygun yorum?", options: ["Adrenal yorgunluk evre 2 tanısı konur", "Bulgu sirkadiyen uyumsuzlukla uyumludur; ışık, çapa uyku ve öğün zamanlaması hedeflenir; Cushing şüphesi varsa standart testler yapılır", "Hidrokortizon başlanmalıdır", "Test normaldir, öneri gerekmez"], answer: 1, explain: "Vardiyalı çalışanda kortizol ritmi uyku-uyanma döngüsüyle kayar; panel hastalığı değil vardiyayı ölçer. Ticari evreleme sistemi doğrulanmamıştır." },
        { q: "Bir toplantı bittiği halde saatlerce olayı zihninde tekrar eden ve tansiyonu yüksek seyreden kişi, allostatik yükün hangi tipine örnektir?", options: ["Tekrarlayan darbeler", "Alışamama", "Kapanamama", "Yetersiz yanıt"], answer: 2, explain: "Stres bittiği halde yanıtın sönmemesi “kapanamama”dır. Ruminasyon en sık nedenidir; bilişsel teknikler bu yüzden fizyolojik bir müdahaledir." },
        { q: "Gece geç saat tükürük kortizolü iki ayrı gecede yüksek bulunan, gündüz çalışan 45 yaşında kadın. En doğru sonraki adım?", options: ["Sabah ışığı önerip 3 ay beklemek", "İkinci bir tarama testi (24 saatlik idrar serbest kortizol veya 1 mg DST) ve endokrinoloji yönlendirmesi", "Melatonin başlamak", "Adaptojen önermek"], answer: 1, explain: "Gece kortizolünün nadir noktasının kaybolması Cushing'in erken bulgusudur. Vardiyalı çalışma, ağır depresyon ve alkol yanlış pozitiflik yapabilir; ancak gündüz çalışanda bu bulgu ritim önerisiyle geçiştirilmez." },
        { q: "Bir klinik, tükenmişlik tanısı için tek günlük evde CAR ölçümü öneriyor. Ana sorun nedir?", options: ["Tükürükte kortizol bulunmaması", "Örnekleme zamanına aşırı duyarlılık ve günden güne değişkenlik; doğrulanmış klinik eşik yok", "CAR'ın yalnızca kanda ölçülebilmesi", "CAR'ın yalnızca çocuklarda olması"], answer: 1, explain: "Araştırmalar bile birden çok gün ve elektronik zaman takibi gerektirir; katılımcıların önemli kısmı örnekleme saatine uymaz. CAR bir araştırma ölçütüdür." },
        { type: "order", q: "Sağlıklı bir günde kortizolün seyrini sıralayın.", items: ["Gece yarısı–03:00 arası en düşük düzey", "Sabaha karşı yükseliş", "Uyanıştan 30–45 dk sonra zirve (CAR)", "Öğleden sonra kademeli düşüş", "Akşam düşük düzey ve melatonin yükselişi"], explain: "Bu eğriyi bilmek iki klinik kararı belirler: kortizol yetmezliği sabah, Cushing gece ölçülür." }
      ]
    },
    {
      id: "m09-l3",
      title: "Kronik Stresin Vücuttaki İzleri: Şeker, Bağışıklık, Bağırsak ve Hormonlar",
      minutes: 25,
      scene: "hpa",
      sceneState: "chronic",
      sceneCaption: "Ne görüyorsunuz: Kronik stres durumunda eksen sürekli uyarılıyor ve geri bildirim oklarının zayıfladığını görüyorsunuz. Fren sistemi hassasiyetini kaybettiğinde alarm kapanamaz hale gelir.",
      blocks: [
        { type: "h", text: "Önce kilit kavram: Glukokortikoid direnci" },
        { type: "p", text: "Kortizolün en önemli işlerinden biri iltihabı (inflamasyon) frenlemektir. Ancak hücreler uzun süre yüksek kortizole maruz kalınca, tıpkı insülin direncinde olduğu gibi, glukokortikoid reseptörleri **daha az duyarlı** hale gelebilir. Buna **glukokortikoid reseptör direnci** denir. Sonuç paradoksal görünür: Kortizol düzeyi normal veya yüksek olduğu halde iltihap kontrol edilemez. Bu, kronik stres ile kronik iltihap arasındaki önemli köprülerden biridir." },
        { type: "h", text: "1. Kan şekeri ve metabolizma" },
        { type: "steps", items: [{ title: "Şeker üretimi artar", text: "Kortizol karaciğerde amino asitlerden ve gliserolden yeni şeker yapımını (glukoneogenez) artırır. Adrenalin ise depolanmış şekeri (glikojen) hızla serbest bırakır." }, { title: "İnsülin etkisi azalır", text: "Kortizol kas ve yağ hücrelerinin insüline yanıtını azaltır. Kısa vadede bu mantıklıdır: şeker beyin için saklanır. Uzun vadede insülin direncine katkı yapar." }, { title: "Karın içi yağlanma", text: "Karın içi (viseral) yağ dokusu daha fazla glukokortikoid reseptörü ve kortizolü aktif hale getiren enzim (11β-HSD1) içerir. Kronik kortizol fazlalığı yağın bel bölgesine birikmesini kolaylaştırır." }, { title: "İştah ve tercih", text: "Stres altında birçok kişi yüksek şekerli ve yağlı yiyeceklere yönelir; bu kısa süreli bir rahatlama sağlar ama döngüyü besler. Uykusuzluk ise açlık hormonu grelini artırıp tokluk hormonu leptinin etkisini azaltabilir." }] },
        { type: "callout", tone: "tip", title: "Glukokortikoid hiperglisemisi", text: "Sabah tek doz prednizolonda glukoz öğleden sonra ve akşam pik yapar; açlık glukozu normal kalabilir. Tarama için öğle yemeğinden 1–2 saat sonra veya akşam yemeği öncesi ölçün; HbA1c kısa kürlerde geç kalır. Kronik stresin hafif hiperkortizolemisi ile endojen Cushing ayrımı Ders 4'tedir." },
        { type: "h", text: "2. Bağışıklık sistemi" },
        { type: "p", text: "Akut stres bağışıklığı **hazırlar**, kronik stres **dengesizleştirir**: antiviral yanıt ve aşı yanıtı zayıflarken düşük dereceli inflamasyon artar. Demanslı yakınına bakanlarda yara iyileşmesinin yavaşladığı ve aşı yanıtının zayıfladığı gösterilmiştir; etkiler küçük ama tutarlıdır. İnflamasyon biyolojisi için Modül 6'ya bakın." },
        { type: "h", text: "3. Bağırsak ve beyin–bağırsak ekseni" },
        { type: "p", text: "Kronik stres motiliteyi bozar, visseral duyarlılığı artırır; CRH'nin mukozal mast hücrelerini uyarması bariyer geçirgenliğini artırabilir ve mikrobiyom bileşimi değişebilir. İBS'nin stresle iç içe olmasının mekanizması budur; değerlendirme ve 5R çerçevesi Modül 4'tedir. Beyin–bağırsak iletişiminin ana kablosu **vagus siniri**dir; lifleri çoğunlukla bağırsaktan beyne bilgi taşır." },
        { type: "scene", scene: "neuron", state: "stressed", caption: "Stresli durumda sinir sinyallerinin yoğunlaştığını ve vagus hattındaki dengenin bozulduğunu görün. Beyin ile bağırsak sürekli konuşur; stres bu konuşmayı “alarm” moduna sokar." },
        { type: "h", text: "4. Tiroid" },
        { type: "list", items: ["**TSH baskılanması ve T4→T3 dönüşümünde azalma:** Ağır stres, ciddi hastalık ve açlıkta aktif T3 düşer, rT3 artabilir (non-tiroidal hastalık). Bu uyumdur; T3 tedavisi gerektirmez, iyileşme sonrası test tekrarlanır.", "**Ayrıntı:** Tiroid değerlendirmesi ve “optimal TSH” tartışması Modül 10'dadır."] },
        { type: "h", text: "5. Cinsiyet hormonları ve “pregnenolon çalınması” tartışması" },
        { type: "p", text: "Hipotalamustaki CRH ve yüksek kortizol, üreme eksenini yöneten GnRH (gonadotropin salgılatıcı hormon) salınımını baskılar. Bu nedenle yoğun stres, aşırı egzersiz ve yetersiz beslenme bir arada olduğunda kadınlarda adet düzensizliği ve hatta adetin kesilmesi (**fonksiyonel hipotalamik amenore**) görülebilir. Erkeklerde testosteron azalabilir. Perimenopozdaki kadınlarda stres ve uyku bozukluğu sıcak basmalarını ve duygu durum değişikliklerini kötüleştirebilir." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – “Pregnenolon çalınması”", text: "Bazı fonksiyonel tıp kaynaklarında, stres altında vücudun kortizol üretmek için pregnenolonu “çaldığı” ve bu yüzden cinsiyet hormonlarının azaldığı anlatılır. Bu model **aşırı basitleştirilmiştir**. Steroid hormonlar farklı bezlerde ve aynı bezin farklı bölümlerinde, ayrı ayrı düzenlenen enzimlerle üretilir; kanda serbestçe dolaşan ortak bir pregnenolon havuzundan paylaşılmazlar. Stresin cinsiyet hormonlarını azaltması gerçektir, ama asıl mekanizma beyindeki GnRH baskılanmasıdır. Bu farkı bilmek, “pregnenolon takviyesi” gibi gereksiz önerileri sorgulamanızı sağlar." },
        { type: "h", text: "Beyin: Bellek, duygu ve karar verme" },
        { type: "p", text: "Hipokampus (bellek merkezi) kortizol reseptörleri açısından zengindir. Hayvan çalışmalarında ve bazı insan görüntüleme çalışmalarında uzun süreli yüksek glukokortikoid maruziyetinin hipokampusta küçülme ile ilişkili olduğu gösterilmiştir; buna karşılık amigdala daha aktif hale gelebilir. Sonuç: daha kolay alarm, daha zor sakinleşme ve unutkanlık hissi. İyi haber şu ki beyin **plastiktir**: Egzersiz, uyku ve stres yönetimiyle bu değişiklikler kısmen geri dönebilir." },
        { type: "priority", title: "Kronik stres altında çok sistemli yakınmalar: değerlendirme sırası", items: [{ title: "İntihar düşüncesi ve ağır depresyon", why: "PHQ-9'un 9. maddesi pozitifse diğer her şey bekler; aynı gün ruh sağlığı değerlendirmesi." }, { title: "Uyku: OUA ve kronik uykusuzluk", why: "Uyku düzelmeden ritim, iştah ve glukoz düzelmez; OUA atlanırsa hiçbir stres programı işe yaramaz." }, { title: "Madde ve ilaç", why: "Alkol, yüksek kafein, benzodiazepin, sistemik steroid ve dekonjestanlar stres fizyolojisini doğrudan bozar." }, { title: "Kardiyometabolik tarama", why: "Tansiyon, bel çevresi, HbA1c, lipidler: allostatik yükün ölçülebilir ve tedavi edilebilir yüzü." }, { title: "Organa özgü yakınmalar", why: "İBS benzeri yakınmalar, adet düzensizliği veya tiroid bulguları ilgili modülün çerçevesiyle (Modül 4, 10) ele alınır." }] }
      ],
      pearls: [
        "Sabah prednizolonu alan hastada hiperglisemi öğleden sonra pik yapar; açlık glukozu ve HbA1c normal kalabilir.",
        "Glukokortikoid direnci: Kortizol normal/yüksekken inflamasyon sürer; stres ile kronik inflamasyonun köprüsü budur.",
        "Stres amenoresi = GnRH baskılanması; “pregnenolon çalınması” mekanizma değildir, pregnenolon takviyesi gereksizdir.",
        "Ağır hastalık ve açlıkta düşük T3/yüksek rT3 bir uyumdur; T3 verilmez, iyileşince tekrar ölçülür.",
        "Bakım verenlerde aşı yanıtı ve yara iyileşmesi zayıflar: kronik stres, bağışıklık öyküsünün parçasıdır."
      ],
      quiz: [
        { q: "Glukokortikoid reseptör direnci neden kronik inflamasyona katkı yapar?", options: ["Kortizol tamamen tükendiği için", "Hücreler kortizolün inflamasyonu frenleyen sinyaline daha az yanıt verdiği için", "Adrenalin kortizole dönüştüğü için", "Tiroid hormonu arttığı için"], answer: 1, explain: "İnsülin direncine benzer: Hormon vardır ama hücre yanıtsızdır. Kortizol normal veya yüksekken inflamasyon frenlenemez." },
        { q: "KOAH alevlenmesi için sabah 40 mg prednizolon başlanan 68 yaşında hastada açlık glukozu 104 mg/dL. Hiperglisemi taraması için en uygun yaklaşım?", options: ["Açlık glukozu normal, tarama gereksiz", "Öğle yemeğinden 1–2 saat sonra veya akşam yemeği öncesi kapiller glukoz ölçmek", "3 gün sonra HbA1c", "Gece 03:00 ölçümü"], answer: 1, explain: "Prednizolonun etkisi öğleden sonra ve akşam zirve yapar; açlık değeri hiperglisemiyi gizler. HbA1c birkaç günlük değişimi yansıtmaz." },
        { q: "22 yaşında, haftada 6 gün koşan, kalori kısıtlayan ve sınav döneminde olan kadında 5 aydır adet yok; gebelik testi negatif, LH ve estradiol düşük. Ana mekanizma?", options: ["Pregnenolonun kortizole çalınması", "Enerji yetersizliği ve stresle hipotalamik GnRH baskılanması", "Tiroid bezinin büyümesi", "Erken yumurtalık yetmezliği"], answer: 1, explain: "Fonksiyonel hipotalamik amenore: düşük LH/E2, normal veya düşük FSH. Kemik kaybı riski nedeniyle enerji dengesi ve DEXA gündeme gelir; prolaktin ve TSH dışlanır." },
        { q: "Yoğun bakımda sepsis tedavisi gören hastada TSH 0,3 mIU/L, sT4 düşük-normal, sT3 düşük. Doğru yaklaşım?", options: ["Levotiroksin + T3 başlamak", "Non-tiroidal hastalık olarak yorumlayıp iyileşmeden sonra testleri tekrarlamak", "Selenyum yüklemek", "Hashimoto tanısı koymak"], answer: 1, explain: "Ağır hastalıkta deiyodinaz değişiklikleri ve TSH baskılanması beklenir; tiroid hormonu tedavisinin yararı gösterilmemiştir. Steroid ve dopamin de TSH'yi baskılar." },
        { type: "order", q: "Kronik stres altında çok sistemli yakınmaları olan hastada değerlendirme sırasını kurun.", items: ["İntihar düşüncesi ve ağır depresyon taraması", "Uyku: OUA ve kronik uykusuzluk", "Madde ve ilaç gözden geçirme", "Kardiyometabolik tarama", "Organa özgü yakınmalar"], explain: "Önce hayatı tehdit eden, sonra diğer her şeyi bozan (uyku, madde), sonra ölçülebilir risk ve en son organa özgü sorunlar." }
      ]
    },
    {
      id: "m09-l4",
      title: "“Adrenal Yorgunluk” Efsanesine Dürüst Bakış: Gerçek Hastalıklar ve Testler",
      minutes: 30,
      scene: "body",
      sceneState: "adrenal",
      sceneCaption: "Ne görüyorsunuz: Böbreküstü bezleri vurgulanmış. Bu küçük bezlerin gerçek hastalıkları vardır (Addison, Cushing) ve bunlar kesin testlerle tanınır. Bu derste efsane ile gerçeği ayıracağız.",
      blocks: [
        { type: "p", text: "“Adrenal yorgunluk” iddiası: kronik stres bezleri “tüketir”, kortizol yetersizleşir. Bu dersin amacı iki yönlüdür: etiketi kanıtla reddetmek ve gerçek adrenal hastalıkları (yetmezlik ve Cushing) kaçırmamak için klinik eşikleri vermek." },
        { type: "h", text: "Bilim ne diyor?" },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Zayıf veya tartışmalı – “Adrenal yorgunluk” tanınmış bir tanı değildir", text: "Uluslararası endokrinoloji derneği [[Endocrine Society]] ve hormon hastalıklarıyla ilgilenen diğer bilimsel kuruluşlar “adrenal yorgunluk”un bilimsel olarak kanıtlanmış bir hastalık olmadığını açıkça belirtmiştir. 2016'da yayımlanan ve konuyla ilgili çalışmaları tarayan bir sistematik derleme, adrenal yorgunluğun var olduğunu gösteren tutarlı bir kanıt bulamamış ve kavramın bir “efsane” olarak kaldığı sonucuna varmıştır. Stres altındaki sağlıklı böbreküstü bezlerinin “tükendiğini” gösteren bir veri yoktur; aksine bezler uzun süreli strese çoğunlukla büyüyerek ve daha fazla üreterek uyum sağlar." },
        { type: "p", text: "Yakınma gerçektir; mekanizma yanlıştır. Yanlış etiketin asıl zararı, depresyon, anemi, tiroid hastalığı, uyku apnesi, perimenopoz ve ilaç yan etkisi gibi tedavi edilebilir nedenleri gözden kaçırmaktır." },
        { type: "h", text: "Gerçek böbreküstü hastalıkları" },
        { type: "table", head: ["Durum", "Ne zaman düşünülür", "İlk test ve eşik (yaklaşık; yönteme göre değişir)"], rows: [["Addison (birincil adrenal yetmezlik)", "Yorgunluk + kilo kaybı + hipotansiyon/postüral düşüş, tuz isteği, cilt-mukoza hiperpigmentasyonu; Na düşük, K yüksek; eşlik eden otoimmünite (tip 1 DM, Hashimoto, vitiligo)", "Sabah 08–09 kortizol + eşzamanlı ACTH. Kortizol <5 µg/dL (~140 nmol/L) ve yüksek ACTH yetmezliği düşündürür; >~14 µg/dL (yeni yöntemlerle) büyük ölçüde dışlar. Arada: 250 µg ACTH uyarı testi"], ["İkincil / glukokortikoid kaynaklı yetmezlik", "Uzun steroid kullanımı sonrası kesme veya azaltma, uzun süreli opioid, hipofiz hastalığı; hiperpigmentasyon yok, K genellikle normal", "Sabah kortizolü son glukokortikoid dozundan ≥24 saat sonra; prednizolon [[immunoassay]]'de çapraz reaksiyon verir, deksametazon ölçülmez"], ["Cushing sendromu", "Yaşa göre olağandışı bulgular: genç yaşta osteoporoz/hipertansiyon, >1 cm mor stria, proksimal güçsüzlük, kolay morarma, yüz ve supraklaviküler dolgunluk; ilerleyici çoklu bulgu; adrenal insidentaloma", "Önce dışarıdan steroidi sorgula. Sonra: 1 mg DST (sabah kortizol <1,8 µg/dL ≈ 50 nmol/L normal), gece geç tükürük kortizolü (2 gece) veya 24 saatlik idrar serbest kortizol (2 kez)"]] },
        { type: "callout", tone: "info", title: "Psödo-Cushing ve yanlış pozitifler", text: "Alkol kullanım bozukluğu, majör depresyon, ağır obezite, kötü kontrollü diyabet ve vardiyalı çalışma HPA aktivitesini gerçekten artırıp hafif pozitiflik yapabilir. OKS/oral östrojen DST'yi CBG artışıyla, CYP3A4 indükleyicileri (karbamazepin, fenitoin, rifampisin, sarı kantaron) deksametazonu hızla yıkarak bozar. Hafif pozitiflikte tekrar ve endokrinoloji; belirgin pozitiflik + klinik bulguda hızlı yönlendirme." },
        { type: "callout", tone: "warn", title: "Kırmızı bayrak: Adrenal kriz", text: "Hipotansiyon/şok, kusma, karın ağrısı, bilinç bulanıklığı, hiponatremi/hiperkalemi ve hipoglisemi bir aradaysa tanı testini beklemeden kan alınır, **hidrokortizon 100 mg IV/IM** yapılır ve acile sevk edilir; gecikme ölümcüldür. Glukokortikoid kullanan veya yetmezliği bilinen hastaya hastalık günü kuralları öğretilir: ateşli hastalıkta günlük dozu iki katına çıkarmak, kusmada enjeksiyon ve acil başvuru, steroid uyarı kartı." },
        { type: "h", text: "Peki doğru kavram ne? HPA ekseni düzensizliği" },
        { type: "p", text: "Araştırmalar kronik stres, depresyon, tükenmişlik, travma sonrası stres bozukluğu, kronik yorgunluk sendromu ve fibromiyalji gibi durumlarda HPA ekseninin **düzenlenmesinde** değişiklikler olduğunu gösteriyor: kortizol ritminin düzleşmesi, geri bildirim hassasiyetinin değişmesi, bazı durumlarda kortizolün biraz yüksek, bazılarında biraz düşük seyretmesi. Bu değişiklikler beynin bezleri **nasıl yönettiği** ile ilgilidir; bezlerin “tükendiği” ile değil. Bu yüzden doğru terim **HPA ekseni düzensizliği** (HPA [[axis dysregulation]]) veya sirkadiyen ritim bozukluğudur. Ancak bu da kendi başına bir tanı değil, bir **fizyolojik tanımlamadır**; bireysel düzeyde bunu güvenilir biçimde ölçen standart bir test henüz yoktur." },
        { type: "h", text: "Tükürük kortizol testleri: Ne işe yarar, ne işe yaramaz?" },
        { type: "list", items: ["**Geçerli kullanım:** Gece geç saat tükürük kortizolü Cushing taramasında kılavuz testidir (en az 2 gece).", "**Doğrulanmamış kullanım:** Gün içi 4 noktalı ticari paneller ve “adrenal yorgunluk evreleri”.", "**Değişkenlik:** Uyanış saati, örnekleme zamanı, kafein, sigara, dişeti kanaması (kan kontaminasyonu), egzersiz ve o günkü olaylar; tek gün ölçümü genel durumu yansıtmaz.", "**Kontaminasyon ve ilaçlar:** Hidrokortizon kremler örneği kirletebilir; inhaler, eklem içi ve topikal steroidler ekseni baskılar.", "**Karar testi:** Sonuç ne çıkarsa çıksın öneri (uyku, ışık, hareket, stres yönetimi) değişmiyorsa test gereksizdir (Modül 11'deki beş soru)."] },
        { type: "priority", title: "“Sürekli yorgunum” diyen hastada sıralama", items: [{ title: "Kırmızı bayraklar", why: "Kilo kaybı, ateş, gece terlemesi, nefes darlığı, lenfadenopati, ortostatik hipotansiyon, yeni nörolojik bulgu: önce bunlar." }, { title: "Depresyon ve uyku bozukluğu taraması", why: "Yorgunluğun en sık nedenleri; PHQ-9, ISI, STOP-BANG ile hızlı tarama." }, { title: "Temel laboratuvar ve ilaç gözden geçirme", why: "Hemogram, ferritin (CRP ile), TSH, glukoz/HbA1c, böbrek-karaciğer testleri, gerekirse B12; beta bloker, antihistaminik, opioid, benzodiazepin." }, { title: "Klinik ipucu varsa hedefli adrenal test", why: "Sabah kortizol + ACTH veya Cushing taraması; ticari tükürük paneli değil." }, { title: "Ritim ve yaşam tarzı müdahalesi", why: "Nedenler ele alındıktan sonra uyku, ışık, hareket ve stres yönetimi; 6–8 haftada yeniden değerlendirme." }] },
        { type: "callout", tone: "tip", title: "Hastaya nasıl anlatılır?", text: "“Yorgunluğunuz gerçek. Bezlerinizin tükendiğini gösteren bir veri yok; ama stres ve düzensiz uyku beynin bu bezleri yönetme ritmini bozuyor. Önce tedavi edilebilir nedenleri dışlayalım, sonra ritmi birlikte kuralım.” Etiketi reddedip yakınmayı kabul etmek, hastanın doğrulanmamış kaynaklara kaymasını önler." }
      ],
      pearls: [
        "“Adrenal yorgunluk” yok, adrenal yetmezlik var: Biri tükürük paneliyle, diğeri sabah kortizol + ACTH ve uyarı testiyle konuşulur.",
        "Hiperpigmentasyon + hiponatremi + hiperkalemi = birincil yetmezlik; ikincil yetmezlikte pigment ve potasyum normaldir.",
        "Adrenal kriz şüphesinde test beklenmez: kan al, hidrokortizon 100 mg IV/IM, sevk et.",
        "1 mg DST sonrası sabah kortizol <1,8 µg/dL Cushing'i büyük ölçüde dışlar; OKS ve enzim indükleyiciler yanlış pozitiflik yapar.",
        "Cushing'i stresten ayıran bulgular: >1 cm mor stria, proksimal güçsüzlük, kolay morarma, yaşına uymayan osteoporoz veya hipertansiyon.",
        "Prednizolon kortizol [[immunoassay]]'ine çapraz reaksiyon verir: HPA testi son dozdan ≥24 saat sonra."
      ],
      quiz: [
        { q: "45 yaşında kadın: 6 ayda 7 kg kayıp, tuz isteği, postüral baş dönmesi, dişetinde koyulaşma; Na 128, K 5,6 mmol/L. Hipotiroidi nedeniyle levotiroksin kullanıyor. En olası tanı?", options: ["Cushing sendromu", "Addison hastalığı (otoimmün birincil adrenal yetmezlik)", "Hipertiroidi", "Adrenal yorgunluk"], answer: 1, explain: "Birincil yetmezlikte hem kortizol hem aldosteron azalır; yüksek ACTH pigmentasyon yapar. Otoimmün tiroid hastalığıyla birliktelik sıktır. Sabah kortizol + ACTH ve uyarı testiyle doğrulanır; yetmezlik varken yalnız levotiroksin artırmak krizi tetikleyebilir." },
        { q: "Hangi tükürük kortizolü kullanımı kılavuzlarda geçerli bir tanı aracıdır?", options: ["Gün içi 4 noktalı ölçümle adrenal yorgunluk evrelemesi", "Gece geç saat tükürük kortizolü ile Cushing taraması", "Tükürük kortizolüyle tiroid hastalığı tanısı", "Tükürük kortizolüyle gıda intoleransı tespiti"], answer: 1, explain: "Sağlıklı kişide gece kortizolü çok düşüktür; Cushing'de bu nadir nokta kaybolur. Tükürük serbest kortizolü ölçtüğü için OKS'den de etkilenmez." },
        { q: "Romatoid artrit için 1 yıldır 7,5 mg prednizolon kullanan 60 yaşında kadın gastroenterit nedeniyle 2 gündür ilacını kusuyor; TA 85/50, Na 129, glukoz 62 mg/dL. İlk adım?", options: ["Oral rehidratasyon ve ertesi gün kontrol", "Kan örneği alıp beklemeden hidrokortizon 100 mg IV/IM ve acil sevk", "ACTH uyarı testi planlamak", "Prednizolonu tamamen kesmek"], answer: 1, explain: "Glukokortikoid bağımlı hastada kusma = alınamayan doz; adrenal kriz tablosu. Tedavi tanı testinden önce gelir." },
        { q: "Kombine OKS kullanan 28 yaşında kadında Cushing taraması gerekiyor. Hangi test OKS'den en az etkilenir?", options: ["1 mg DST", "Sabah serum total kortizolü", "Gece geç saat tükürük kortizolü", "Rastgele serum kortizolü"], answer: 2, explain: "Tükürük ve idrar serbest kortizolü CBG'den bağımsızdır; serum total kortizol ve DST östrojenle yanıltıcı yükselir." },
        { type: "order", q: "“Sürekli yorgunum” diyen hastada değerlendirme sırasını kurun.", items: ["Kırmızı bayrakları sorgula", "Depresyon ve uyku bozukluğu taraması", "Temel laboratuvar ve ilaç gözden geçirme", "Klinik ipucu varsa hedefli adrenal test", "Ritim ve yaşam tarzı müdahalesi, 6–8 haftada yeniden değerlendirme"], explain: "Ticari adrenal paneli bu sıralamada hiçbir basamakta yer almaz; adrenal test ancak klinik ipucu varsa ve standart yöntemlerle yapılır." }
      ]
    },
    {
      id: "m09-l5",
      title: "Uykunun Biyolojisi: Uyku Mimarisi, Sirkadiyen Ritim, Melatonin ve Işık",
      minutes: 25,
      scene: "circadian",
      sceneState: "night",
      sceneCaption: "Ne görüyorsunuz: Gece modunda saat. Karanlık başladıktan sonra melatoninin yükseldiğini, kortizolün en düşük düzeyde olduğunu izleyin. Bu, vücudun onarım ve bellek düzenleme vardiyasıdır.",
      blocks: [
        { type: "h", text: "Uykuyu düzenleyen iki süreç" },
        { type: "p", text: "Uyku bilimcileri uykunun zamanlamasını iki sürecin etkileşimiyle açıklar (iki süreç modeli). **Süreç S (uyku baskısı):** Uyanık kaldığımız her saat beyinde **adenozin** adlı bir madde birikir ve uyku ihtiyacını artırır; uyku sırasında temizlenir. Kafein, adenozin reseptörlerini bloke ederek bu sinyali geçici olarak maskeler. **Süreç C (sirkadiyen saat):** Beynin ana saati yaklaşık 24 saatlik bir ritimle uyanıklık sinyali gönderir; bu sinyal akşam saatlerinde azalır. Akşam, adenozin yüksek ve uyanıklık sinyali düşük olduğunda uyku kapısı açılır." },
        { type: "h", text: "Uyku mimarisi: Bir gecenin haritası" },
        { type: "table", head: ["Evre", "Özellik", "Görevi"], rows: [["N1 (hafif uyku)", "Uyanıklıktan geçiş; birkaç dakika", "Uykuya giriş; kolayca uyanılır"], ["N2", "Uykunun yaklaşık yarısı; uyku iğcikleri ve K kompleksleri", "Bellek pekiştirme, dış uyaranlardan korunma"], ["N3 (derin uyku, yavaş dalga uykusu)", "Yavaş beyin dalgaları; uyanmak zor; gecenin ilk yarısında yoğun", "Fiziksel onarım, büyüme hormonu salınımı, bağışıklık, beyin atık temizliği"], ["REM (hızlı göz hareketi) uykusu", "Canlı rüyalar, kaslar gevşek; gecenin ikinci yarısında yoğun", "Duygusal düzenleme, öğrenme, yaratıcılık"]] },
        { type: "p", text: "Evreler yaklaşık **90 dakikalık döngüler** halinde 4–6 kez tekrarlanır: derin uyku gecenin ilk, REM son üçte birinde yoğundur. Erken alarm REM'i, geç yatma derin uykuyu keser. Yaşla derin uyku azalır, gece uyanmaları artar; perimenopozda vazomotor belirtiler uykuyu bölmenin başlıca nedenidir. Yetişkinlerde önerilen süre yaklaşık 7–9 saattir; birçok ilaç mimariyi değiştirir (aşağıdaki tablo)." },
        { type: "h", text: "Sirkadiyen sistem: Vücudun saatleri" },
        { type: "steps", items: [{ title: "1. Işık gözden girer", text: "Retinada görmeye değil, ışık miktarını ölçmeye özel hücreler vardır (melanopsin içeren ganglion hücreleri). Bunlar özellikle mavi-camgöbeği dalga boyundaki ışığa duyarlıdır; gün ışığı bu dalga boyundan çok zengindir." }, { title: "2. Ana saat ayarlanır", text: "Bu hücreler sinyali doğrudan hipotalamustaki suprakiazmatik çekirdeğe (SCN) iletir. Ana saat ortalama 24 saatten biraz uzun çalışır; her sabah ışıkla “sıfırlanır”." }, { title: "3. Melatonin kontrolü", text: "SCN, akşam karanlığı başladığında beyindeki **epifiz (pineal) bezine** melatonin üretme izni verir. Işık, özellikle parlak ışık, bu üretimi baskılar. Melatonin bir uyku hapı değil, “gece başladı” sinyalidir." }, { title: "4. Çevresel saatler", text: "Karaciğer, bağırsak, yağ dokusu, kaslar gibi organların da kendi saatleri vardır. Bunlar ana saate ek olarak yemek saatleri ve hareketle ayarlanır. Gece geç yemek, karaciğer saatini ana saatten koparabilir." }, { title: "5. Kortizol ve vücut ısısı", text: "Ana saat sabah kortizolünü yükseltir; vücut ısısı akşam düşmeye başlar. Uykuya geçişte vücut ısısının hafif düşmesi önemlidir; serin bir yatak odası bu yüzden uykuyu kolaylaştırır." }] },
        { type: "h", text: "Işık: En güçlü saat ayarlayıcı" },
        { type: "list", items: ["**Sabah ışığı:** Güneşli dış mekân 10.000–100.000 lüks, bulutlu gün bile birkaç bin lüks; ofis ışığı genellikle 300–500 lüks. Uyanıştan sonraki ilk saatte 10–30 dakika dış ışık fazı öne çeker.", "**Gün içi ışık:** Gündüz parlak ışık alan kişide akşam ışığının melatonin baskılayıcı etkisi azalır.", "**Akşam ışığı:** Yatmadan 1–2 saat önce loş, sıcak renkli ışık; uyarıcı içerik çoğu zaman ışığın kendisinden daha önemlidir.", "**Gece:** Karanlık, serin (yaklaşık 18–20 °C), sessiz oda; uykuya geçiş iç ısının düşmesine bağlıdır."] },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Güçlü kanıt (fizyoloji) / Orta düzey kanıt (uygulamalar)", text: "Işığın sirkadiyen saati ayarladığı ve melatonini baskıladığı çok iyi gösterilmiştir. Ekranların uyku üzerindeki etkisinin büyüklüğü ise tartışmalıdır: Laboratuvarda belirgin, gerçek hayatta çoğu zaman küçük bir etki bulunmuştur. Ekranlarda uyarıcı içerik (iş e-postası, haberler, sosyal medya) çoğu zaman ışıktan daha önemli olabilir." },
        { type: "h", text: "Melatonin takviyesi hakkında" },
        { type: "p", text: "Melatonin bir hipnotik değil **kronobiyotiktir**: En güçlü endikasyonları [[jet lag]], gecikmiş uyku fazı, vardiya çalışması ve körlerde serbest akış ritmidir. Genel uykusuzlukta uykuya dalmayı ortalama yalnızca birkaç dakika kısaltır. Faz kaydırmak için düşük doz (0,5–1 mg) hedef yatıştan 3–5 saat önce, hipnotik etki için 1–5 mg yatmadan 30–60 dakika önce kullanılır; yüksek doz ertesi gün sersemlik yapar ve fazı kaydırmada daha etkili değildir. Ürün içerikleri etiketten belirgin sapabilir. Etkileşimler: **fluvoksamin** (CYP1A2 inhibisyonu ile melatonin düzeyini çok katına çıkarır), varfarin, sedatifler." },
        { type: "h", text: "Uykuyu bozan ilaçlar ve maddeler" },
        { type: "table", head: ["İlaç / madde", "Uykuya etkisi", "Pratik not"], rows: [["Beta blokerler (propranolol, metoprolol)", "Gece melatonin salgısını azaltır; uykusuzluk, kâbus", "Hidrofilik ajan veya doz zamanlaması değişikliği düşünülebilir"], ["SSRI / SNRI", "REM baskılanması, canlı rüya, bruksizm, huzursuz bacak ve periyodik bacak hareketlerinde artış", "Sabah dozlama; huzursuz bacakta ferritini kontrol et"], ["Sistemik kortikosteroidler", "Uykusuzluk, özellikle akşam dozunda", "Tek doz sabah"], ["Diüretikler", "Noktüri", "Akşam dozundan kaçın"], ["Alkol", "Uykuya dalmayı hızlandırır; gecenin ikinci yarısında bölünme, REM azalması, OUA'yı derinleştirir", "“Uyku için içki” sorgulanmalı"], ["Antihistaminikler (difenhidramin, doksilamin)", "Sedasyon, hızla tolerans; antikolinerjik yük", "Yaşlıda deliryum ve düşme; kaçınılacak ilaçlar listesinde"], ["Kafein", "Yarı ömür ~5 saat; OKS ve gebelikte belirgin uzar, sigarada kısalır", "Öğleden sonra kesme"]] },
        { type: "priority", title: "Gecikmiş uyku fazı (“gece kuşu”) için düzeltme sırası", items: [{ title: "Uykusuzluk mu faz gecikmesi mi ayır", why: "Serbest günlerde geç yatıp normal süre ve kalitede uyuyorsa sorun zamanlamadır; uyku kısıtlaması burada yanlış araçtır." }, { title: "Sabit kalkış saati (hafta sonu dahil)", why: "Faz kaymasının çapası; hafta sonu “sosyal [[jet lag]]” kazanımı siler." }, { title: "Uyanışta parlak ışık", why: "Sabah ışığı fazı öne çeker; dış ışık iç mekânın 10–100 katıdır." }, { title: "Akşam ışık ve ekran sınırı", why: "Yatmadan 2 saat önce loş ışık; oyun ve sosyal medya ışıktan da güçlü uyarandır." }, { title: "Düşük doz melatonin, erken saatte", why: "0,5–1 mg, hedef yatıştan 3–5 saat önce; yatarken yüksek doz fazı kaydırmaz." }] }
      ],
      pearls: [
        "Melatonin hipnotik değil kronobiyotiktir: Faz kaydırma için 0,5–1 mg, hedef yatıştan 3–5 saat önce.",
        "Fluvoksamin + melatonin: CYP1A2 inhibisyonuyla melatonin düzeyi çok katına çıkar, aşırı sedasyon.",
        "Beta bloker sonrası yeni uykusuzluk veya kâbus: gece melatonin baskılanmasını düşün.",
        "SSRI alan hastada yeni huzursuz bacak veya bruksizm: ilaç kaynaklı olabilir; ferritini de kontrol et.",
        "Kafein yarı ömrü ~5 saat; OKS ve gebelikte uzar: 15:00 kahvesi gece yarısı hâlâ etkilidir.",
        "Derin uyku gecenin ilk, REM son üçte birindedir: erken alarm REM'i, geç yatma derin uykuyu keser."
      ],
      quiz: [
        { q: "OKS kullanan 24 yaşında kadın 16:00'da içtiği kahve nedeniyle uykuya dalamıyor; OKS'den önce sorun yaşamamış. En olası mekanizma?", options: ["Kafeinin melatonini artırması", "OKS'nin kafein yıkımını (CYP1A2) yavaşlatarak yarı ömrü uzatması", "Kafeinin derin uykuyu uzatması", "OKS'nin adenozini artırması"], answer: 1, explain: "Östrojenli kontraseptifler kafein klirensini belirgin azaltır; gebelikte de benzer. Sigara ise CYP1A2'yi indükleyerek kısaltır; sigarayı bırakan hastada kafein etkisi artar." },
        { q: "Tremor için propranolol başlanan 50 yaşında hastada yeni uykuya dalma güçlüğü ve kâbuslar. En olası açıklama?", options: ["Gece melatonin salgısının baskılanması", "Adenozin birikimi", "Hipoglisemi", "REM artışı"], answer: 0, explain: "Pineal melatonin sentezi β1-adrenerjik uyarıya bağlıdır; lipofilik beta blokerler hem melatonini baskılar hem merkezi yan etki yapar." },
        { q: "İstanbul'dan Tokyo'ya (6 saat doğu) uçan hastaya en kanıtlı öneri?", options: ["Varışta yatarken 10 mg melatonin ve öğle uykusu", "Varış yerinde hedef yatış saatine yakın melatonin; sabah ışığı, akşam ışıktan kaçınma", "Uçuşta uyanık kalıp varışta öğlen uyumak", "Benzodiazepin"], answer: 1, explain: "Doğuya uçuşta faz öne çekilmelidir; sabah ışığı ve yerel akşamda melatonin bunu sağlar. Melatoninin en güçlü kanıtı jet lag ve faz bozukluklarındadır." },
        { q: "Her gün alarmla 05:00'te kalkan, gece 23:00'te yatan hastada hangi uyku evresi en çok kısalmıştır?", options: ["N3 derin uyku", "REM uykusu", "N1", "Hiçbiri"], answer: 1, explain: "REM gecenin son üçte birinde yoğunlaşır; erken uyanış öncelikle REM'i keser. Geç yatma ise derin uyku fırsatını azaltır." },
        { type: "order", q: "Gecikmiş uyku fazı olan gençte düzeltme sırasını kurun.", items: ["Uykusuzluk ile faz gecikmesini ayırt et", "Hafta sonu dahil sabit kalkış saati", "Uyanışta parlak ışık", "Akşam ışık ve ekran sınırı", "Hedef yatıştan 3–5 saat önce düşük doz melatonin"], explain: "Önce doğru tanı, sonra çapa (kalkış saati), sonra en güçlü zamanlayıcı (ışık); melatonin yardımcıdır ve doğru saatte verilmezse etkisizdir." }
      ]
    },
    {
      id: "m09-l6",
      title: "Uyku ve Stresi Yönetmek: BDT-İ, Uyku Apnesi, Adaptojenler ve Kanıtlı Teknikler",
      minutes: 35,
      scene: "neuron",
      sceneState: "normal",
      sceneCaption: "Ne görüyorsunuz: Dengeli durumda sinir sistemi. Vagus hattının sakin ve düzenli çalıştığına dikkat edin. Bu derste öğreneceğiniz nefes, hareket ve uyku teknikleri bu dengeyi desteklemeyi amaçlar.",
      blocks: [
        { type: "h", text: "Uykusuzluk ([[insomnia]]) nedir?" },
        { type: "p", text: "Kronik uykusuzluk (ICSD-3): yeterli uyku fırsatına rağmen uykuya dalma/sürdürme güçlüğü veya erken uyanma, **haftada ≥3 gece, ≥3 ay**, gündüz işlev bozukluğuyla. Şiddet için **Uykusuzluk Şiddet İndeksi (ISI)**: 8–14 eşik altı, 15–21 orta, 22–28 ağır. Spielman 3P modeli (yatkınlık, tetikleyici, **sürdürücü**) Modül 2'deki ATM çerçevesiyle örtüşür: tetikleyici geçse de yatakta uzun kalma, şekerleme, kaygı ve alkol döngüyü sürdürür; tedavi sürdürücüleri hedefler." },
        { type: "callout", tone: "evidence", title: "Kanıt düzeyi: Güçlü kanıt – BDT-İ ilk basamak tedavidir", text: "Amerikan Hekimler Koleji (ACP), Amerikan Uyku Tıbbı Akademisi ve Avrupa Uyku Araştırmaları Derneği gibi kuruluşların kılavuzları, kronik uykusuzlukta **ilk basamak tedavi olarak uykusuzluk için bilişsel davranışçı terapiyi (BDT-İ, CBT-I)** önerir. BDT-İ'nin etkisi uyku ilaçlarıyla kısa vadede benzer, uzun vadede ise daha kalıcıdır ve bağımlılık riski yoktur. Yüz yüze, grup halinde veya dijital programlar aracılığıyla uygulanabilir." },
        { type: "h", text: "BDT-İ'nin bileşenleri" },
        { type: "steps", items: [{ title: "Uyku günlüğü", text: "1–2 hafta; yatakta geçen süre (TIB), toplam uyku süresi (TST) ve **uyku verimi = TST/TIB × 100** hesaplanır." }, { title: "Uyku kısıtlama", text: "Başlangıç penceresi = ortalama TST (5 saatin altına inmez). Haftalık: verim ≥%85–90 ise pencere 15–20 dk genişler, <%80–85 ise daralır. Dikkat: bipolar bozukluk (mani tetikleyebilir), epilepsi, tedavisiz OUA, ağır uykululukta araç ve makine kullanımı." }, { title: "Uyaran kontrolü", text: "Yalnızca uykuluyken yat; ~20 dakikada uyunamazsa kalk, loş ışıkta sakin etkinlik; sabit kalkış saati; şekerleme yok veya <30 dk ve 15:00'ten önce." }, { title: "Bilişsel yeniden yapılandırma", text: "“Uyumazsam yarın mahvolurum” gibi felaketleştirmeleri ve uyku çabasını hedefler; çaba uyarılmışlığı artırır." }, { title: "Gevşeme ve planlı endişe zamanı", text: "Akşam erken saatte 15 dakikalık endişe yazımı, kademeli kas gevşetme, yavaş nefes." }, { title: "Uyku hijyeni", text: "Tek başına etkisizdir; tamamlayıcıdır: kafein, alkol, ışık, oda ısısı, akşam ağır yemek." }] },
        { type: "h", text: "İlaç tedavisi: yeri ve tuzakları" },
        { type: "table", head: ["Grup", "Yeri", "Dikkat"], rows: [["Benzodiazepinler ve Z-ilaçları (zolpidem, zopiklon)", "Kısa süreli (≤2–4 hafta)", "Tolerans, bağımlılık, yaşlıda düşme-kırık ve kognitif bozulma, kompleks uyku davranışları; opioid ve alkolle solunum depresyonu"], ["Düşük doz doksepin (3–6 mg)", "Uyku sürdürme güçlüğü, özellikle yaşlıda", "Bu dozda antikolinerjik etki düşük; MAOİ ile kullanılmaz"], ["Oreksin reseptör antagonistleri (suvoreksant, lemboreksant, daridoreksant)", "Uykuya dalma ve sürdürme; bağımlılık potansiyeli düşük", "Narkolepside kontrendike; erişim ülkeye göre sınırlı olabilir"], ["Sedatif antidepresanlar (trazodon, mirtazapin)", "Eşlik eden depresyonda", "Uykusuzlukta tek başına kanıtı sınırlı; mirtazapin kilo artışı, trazodon ortostatik hipotansiyon"], ["Antihistaminikler", "Önerilmez", "Tolerans, antikolinerjik yük, yaşlıda deliryum"]] },
        { type: "callout", tone: "warn", title: "Benzodiazepin azaltma", text: "Uzun süreli kullanımda ani kesme [[rebound]] uykusuzluk, anksiyete ve nadiren nöbet yapar. Kabul gören yaklaşım: 2–4 haftada bir dozun yaklaşık %10–25'i kadar azaltma, son basamaklarda daha yavaş; BDT-İ ile birlikte başarı belirgin artar. İlacın kaynağını (reçetesiz, yakın çevreden temin) mutlaka sorun." },
        { type: "h", text: "Uyku apnesi: Kaçırılmaması gereken tablo" },
        { type: "p", text: "Obstrüktif uyku apnesi (OUA): uykuda tekrarlayan üst hava yolu kollapsı → intermitan hipoksi, mikro-uyanmalar, sempatik aktivasyon. **AHİ** (saatteki apne + hipopne): 5–14 hafif, 15–29 orta, ≥30 ağır. Sonuçlar: dirençli hipertansiyon, AF ve ablasyon sonrası nüks, insülin direnci, depresyon, trafik kazası. Kadınlarda ve menopoz sonrası tablo daha “sessizdir”: uykusuzluk, yorgunluk, sabah baş ağrısı." },
        { type: "table", head: ["Araç", "İçerik", "Eşik"], rows: [["STOP-BANG", "Horlama, yorgunluk, gözlenen apne, hipertansiyon; VKİ >35, yaş >50, boyun >40 cm, erkek", "≥3 orta-yüksek risk; ≥5 yüksek risk"], ["[[Epworth]] Uykululuk Ölçeği", "8 durumda uyuklama olasılığı (0–24)", ">10 aşırı gündüz uykululuğu"], ["Klinik ipuçları", "Dirençli HT, AF, noktüri, sabah baş ağrısı, kalın boyun, retrognati", "Bir aradaysa skordan bağımsız test"]] },
        { type: "p", text: "Tanı: polisomnografi veya komorbiditesi olmayan, orta-yüksek olasılıklı hastada evde uyku testi. Orta-ağır OUA'da birinci basamak **CPAP**; etkinlik için gecede ≥4 saat kullanım hedeflenir. Alternatifler: mandibular ilerletme apareyi (hafif-orta), pozisyonel tedavi, kilo kaybı (inkretin bazlı ilaçlar dahil), seçilmiş hastada cerrahi veya hipoglossal sinir stimülasyonu. **Gündüz uyuklayan profesyonel sürücü** tanı ve tedaviye kadar araç kullanmaması konusunda uyarılır; bu bir kamu güvenliği konusudur. OUA'da benzodiazepin, opioid ve alkol apneleri derinleştirir." },
        { type: "h", text: "Stres yönetimi: Kanıtı olan araçlar" },
        { type: "list", items: ["**Düzenli fiziksel aktivite:** Haftada en az yaklaşık 150 dakika orta yoğunlukta egzersiz, kaygı ve depresif belirtileri azaltır, uyku kalitesini artırır. (Güçlü kanıt)", "**Bilinçli farkındalık ([[mindfulness]]) programları:** 8 haftalık MBSR gibi yapılandırılmış programlar algılanan stresi, kaygıyı ve depresif belirtileri orta düzeyde azaltır. (Orta düzey kanıt)", "**Yavaş nefes:** Dakikada yaklaşık 6 nefes civarında, uzun nefes verişli soluma vagus aktivitesini ve kalp hızı değişkenliğini artırabilir; kısa vadede sakinleşmeye yardımcı olur. (Orta düzey kanıt)", "**Sosyal bağlantı:** Güçlü sosyal ilişkiler stres yanıtını yumuşatır; yalnızlık ise ölüm riskiyle ilişkili bağımsız bir risk etkenidir. (Güçlü gözlemsel kanıt)", "**Doğada zaman geçirmek, yoga, tai chi:** Stres ve uyku üzerinde olumlu etkiler gösterilmiştir; çalışmaların kalitesi değişkendir. (Orta düzey kanıt)", "**Psikoterapi:** Kaygı bozuklukları ve depresyonda bilişsel davranışçı terapi gibi yöntemler güçlü kanıta sahiptir. Ağır belirtilerde ruh sağlığı uzmanına yönlendirme gerekir."] },
        { type: "h", text: "Adaptojenler: Dürüst bir değerlendirme" },
        { type: "p", text: "“Adaptojen” farmakolojik bir sınıf değil, pazarlama kökenli bir kavramdır. Aşağıdaki tablo literatürdeki kullanımları özetler; etkileşim ve hepatotoksisite sorgusu her öneride zorunludur." },
        { type: "table", head: ["Bitki", "Kanıt özeti", "Güvenlik notları"], rows: [["Ashwagandha (Withania somnifera)", "Küçük ve kısa süreli randomize çalışmalarda algılanan streste ve bazı çalışmalarda kortizolde ılımlı azalma; uyku üzerinde küçük olumlu etki. Çalışmaların çoğu küçük, bir kısmı üretici destekli. Orta düzey ile zayıf arası kanıt", "Karaciğer hasarı (ilaçla ilişkili karaciğer hasarı) olgu bildirimleri mevcut; tiroid hormonlarını artırabilir; gebelikte kullanılmamalı; sedatif, tiroid, bağışıklık baskılayıcı, şeker ve tansiyon ilaçlarıyla etkileşebilir. Bazı ülkeler (örneğin Danimarka) gıda takviyelerinde kullanımını kısıtlamıştır; Türkiye'deki güncel durumu resmî mevzuattan kontrol etmek gerekir"], ["Rhodiola rosea", "Zihinsel yorgunluk ve stres üzerine bazı olumlu ama heterojen çalışmalar. Zayıf ile orta arası kanıt", "Genellikle iyi tolere edilir; uyarıcı etkisi nedeniyle akşam kullanımı uykuyu bozabilir; bipolar bozuklukta dikkat"], ["Kutsal fesleğen (Tulsi)", "Az sayıda küçük çalışma. Zayıf kanıt", "Gebelikte ve kan sulandırıcılarla dikkat"], ["Magnezyum", "Eksikliği olanlarda uyku ve stres üzerinde fayda olası; genel popülasyonda kanıt zayıf", "Böbrek yetmezliğinde dikkat; bazı formları ishal yapar"], ["L-teanin (çaydan elde edilen amino asit)", "Küçük çalışmalarda gevşeme ve uyku kalitesi üzerinde olumlu etki. Zayıf ile orta arası kanıt", "Genellikle güvenli; tansiyon ilaçlarıyla dikkat"], ["Kediotu ([[valerian]])", "Uyku üzerindeki çalışmalar tutarsız. Zayıf kanıt", "Nadiren karaciğer sorunları bildirilmiştir; sedatiflerle ve alkolle birlikte dikkat"]] },
        { type: "callout", tone: "warn", title: "Takviye güvenliği: kontrol listesi", text: "Karaciğer enzimi yüksekliği, tiroid hastalığı (ashwagandha T4'ü artırabilir; levotiroksin alanlarda TSH kontrolü), gebelik-emzirme, sedatiflerle birlikte kullanım, immünsüpresyon ve bipolar bozukluk. Ürün kalitesi değişkendir; etikette olmayan madde ve ağır metal saptanan analizler vardır. Hiçbir adaptojen OUA, majör depresyon veya BDT-İ'nin yerini tutmaz." },
        { type: "priority", title: "Uykusuzluk ve gerginlik için takviye isteyen hastada sıralama", items: [{ title: "OUA, huzursuz bacak, depresyon/anksiyete ve bipolariteyi dışla", why: "Bunlar varken BDT-İ ve takviyeler ya yetersiz ya zararlıdır (uyku kısıtlaması maniyi tetikleyebilir)." }, { title: "İlaç ve madde gözden geçirme", why: "Kafein, alkol, beta bloker, SSRI, steroid, dekonjestan (Ders 5'teki tablo)." }, { title: "Uyku günlüğü ve ISI ile başlangıç ölçümü", why: "Sonucu izlemek için nesnel başlangıç; uyku verimi hesaplanır." }, { title: "BDT-İ (yüz yüze, grup veya dijital)", why: "Kalıcı etkili ilk basamak; ilaç azaltmayı da kolaylaştırır." }, { title: "Işık, hareket ve stres yönetimi", why: "BDT-İ'nin etkisini güçlendirir." }, { title: "Seçilmiş hastada takviye veya ilaç", why: "Etkileşim, karaciğer ve tiroid kontrolüyle; süre ve bitiş planı baştan belirlenir." }] }
      ],
      pearls: [
        "Uyku verimi ≥%85–90 → pencereyi 15–20 dk aç; <%80–85 → daralt. Başlangıç penceresi 5 saatin altına inmez.",
        "Bipolar bozuklukta uyku kısıtlaması maniyi tetikleyebilir; epilepsi ve tedavisiz OUA'da da dikkat.",
        "Dirençli HT + horlama + gündüz uyuklama: dördüncü ilaçtan önce uyku testi; sürücüye araç kullanmama uyarısı.",
        "Benzodiazepini 2–4 haftada bir %10–25 azalt; BDT-İ ile birlikte bırakma başarısı belirgin artar.",
        "CPAP etkinliği için gecede ≥4 saat kullanım; maske uyumsuzluğu bırakmanın en sık nedenidir.",
        "Ashwagandha + levotiroksin: TSH düşebilir; nadir ama ciddi hepatotoksisite nedeniyle ALT ile izle."
      ],
      quiz: [
        { q: "Uyku günlüğünde ortalama yatakta kalma 8,5 saat, toplam uyku 5,5 saat. BDT-İ'de başlangıç uyku penceresi nedir?", options: ["8,5 saat", "Yaklaşık 5,5 saat", "4 saat", "10 saat"], answer: 1, explain: "Uyku verimi %65'tir. Pencere ortalama uyku süresine eşitlenir (5 saatin altına inmeden); verim %85–90'ı geçtikçe haftalık 15–20 dk genişletilir." },
        { q: "Bipolar I bozukluğu olan 35 yaşındaki hastada uykusuzluk için hangi BDT-İ bileşeni en dikkatli kullanılmalıdır?", options: ["Uyku hijyeni", "Uyku kısıtlama", "Bilişsel yeniden yapılandırma", "Gevşeme"], answer: 1, explain: "Uyku yoksunluğu bipolar bozuklukta manik/hipomanik atağı tetikleyebilir; kısıtlama ya uyarlanır ya da psikiyatriyle birlikte uygulanır." },
        { q: "62 yaşında kadın, menopoz sonrası; uykusuzluk, sabah baş ağrısı, noktüri, VKİ 33, horlama “pek yok”. Zolpidem istiyor. En doğru adım?", options: ["Zolpidem başlamak", "Uyku apnesi açısından değerlendirme (STOP-BANG, uyku testi) ve sedatiflerden kaçınma", "Yalnızca uyku hijyeni broşürü", "10 mg melatonin"], answer: 1, explain: "Menopoz sonrası kadında OUA sık ve sessizdir; sabah baş ağrısı ve noktüri önemli ipuçlarıdır. Sedatif hipnotikler tedavisiz OUA'yı kötüleştirebilir." },
        { q: "78 yaşında kadın 10 yıldır her gece alprazolam 1 mg kullanıyor; geçen ay gece düştü. Doğru yaklaşım?", options: ["Hemen kesmek", "BDT-İ eşliğinde 2–4 haftada bir yaklaşık %10–25 azaltma planı", "Doz artırmak", "Difenhidramine geçmek"], answer: 1, explain: "Yaşlıda benzodiazepinler düşme, kırık ve kognitif bozulmayla ilişkilidir; ani kesme yoksunluk riski taşır. Antihistaminiğe geçmek antikolinerjik yük ekler." },
        { q: "Hipotiroidi nedeniyle levotiroksin kullanan hasta stres için ashwagandha başlamak istiyor. En doğru bilgi?", options: ["Tamamen risksizdir", "T4'ü artırarak TSH'yi düşürebilir ve nadir hepatotoksisite bildirilmiştir; başlanırsa TSH ve ALT izlenir", "Levotiroksinin yerine geçer", "Yalnızca çocuklarda yan etki yapar"], answer: 1, explain: "Küçük çalışmalarda ashwagandha tiroid hormonlarını artırmıştır; ilaçla ilişkili karaciğer hasarı olguları vardır ve bazı ülkeler takviyelerde kullanımını kısıtlamıştır." },
        { type: "order", q: "Uykusuzluk ve gerginlik için takviye isteyen hastada sıralamayı kurun.", items: ["OUA, huzursuz bacak, depresyon ve bipolariteyi dışla", "İlaç ve madde gözden geçirme", "Uyku günlüğü ve ISI ile başlangıç ölçümü", "BDT-İ", "Işık, hareket ve stres yönetimi", "Seçilmiş hastada takviye veya ilaç"], explain: "Takviye en sona kalır: önce tehlikeli ve sürdürücü nedenler, sonra kanıtı en güçlü davranışsal tedavi." }
      ]
    }
  ],
  caseStudy: {
    title: "“Hep yorgunum ama gece uyuyamıyorum”",
    patient: "51 yaşında kadın, muhasebeci (kurgusal vaka)",
    story: "Ayşe Hanım 51 yaşında, iki çocuk annesi bir muhasebeci. Son bir yıldır yıl sonu kapanışları, yaşlı annesinin bakımı ve kızının üniversite sınavı nedeniyle yoğun bir dönemden geçiyor. Sabahları alarmla zorlukla kalkıyor, öğleden sonra 15:00 civarında enerjisi “çöküyor” ve tatlı krizi yaşıyor; akşam 22:00'de “yorgun ama zihni açık” hissediyor. Gece genellikle 03:00–04:00'te uyanıyor ve bir saat kadar uyuyamıyor.\n\nSon 8 aydır adetleri düzensiz, geceleri zaman zaman terleme ile uyanıyor. Eşi horlamasının arttığını söylüyor. Bel çevresi 92 cm. Günde 4–5 fincan kahve, son kahve 17:00 civarı; akşamları bir kadeh şarap ve yatakta telefonla haber. Egzersiz yok; sabah karanlıkta evden çıkıp otoparktan doğrudan ofise geçiyor.\n\nBir arkadaşının önerisiyle yaptırdığı 4 noktalı tükürük paneli “evre 2 adrenal yorgunluk” demiş ve bir “adrenal destek” karışımı (ashwagandha, meyan kökü, bovin adrenal ekstresi) önerilmiş. Düzenli kullandığı tek ilaç 5 yıldır aldığı levotiroksin 75 µg; son TSH 14 ay önce.",
    questions: [
      { q: "Ayşe Hanım'ın yakınmalarını bu modülün kavramlarıyla nasıl açıklarsınız?", answer: "Tablo kronik stresle artan allostatik yük ve sirkadiyen uyumsuzlukla uyumludur: sabah kalkamama ve akşam “yorgun ama uyanık” olma düzleşmiş ritme benzer. Sabah ışığı yokluğu, akşam ekran ve haber, 17:00 kahvesi ve şarap ritmi bozar; alkol gecenin ikinci yarısında uykuyu böler ve 03:00 uyanmalarına katkı yapar. Öğleden sonra çöküşü uyku borcu ve glisemik dalgalanmayla ilişkili olabilir. Ancak bu bir çerçevedir: adet düzensizliği ve gece terlemesi perimenopozu, artan horlama ve bel çevresi OUA'yı düşündürür; 14 aydır kontrol edilmemiş levotiroksin dozu da tabloyu açıklayabilir." },
      { q: "Hangi kırmızı bayraklar ve tıbbi durumlar önce ele alınmalıdır?", answer: "Menopoz geçişinde artan OUA riski (STOP-BANG, gerekirse uyku testi); perimenopoz vazomotor belirtileri ve düzensiz kanamanın değerlendirilmesi (45 yaş üstü anormal kanamada endometrium değerlendirmesi gerekebilir); TSH ve sT4 kontrolü (aşırı veya yetersiz doz uykusuzluk ve yorgunluk yapar); hemogram, ferritin, HbA1c, lipidler; PHQ-9 ile depresyon taraması ve bakım veren yükü." },
      { q: "Tükürük paneli ve “adrenal destek” karışımına nasıl yanıt verirsiniz?", answer: "Adrenal yorgunluğun tanınmış bir tanı olmadığını, çok noktalı ticari panellerin evrelemesinin doğrulanmadığını ve sonucun öneriyi değiştirmeyeceğini açıklarsınız; yorgunluğun gerçekliğini kabul edersiniz. Karışımın üç bileşeni özel risk taşır: ashwagandha T4'ü artırıp levotiroksin alan hastada TSH'yi baskılayabilir ve hepatotoksisite bildirilmiştir; meyan kökü hipertansiyon ve hipokalemi yapar; bovin adrenal ekstreleri değişken miktarda hormon içerebilir. Bu nedenle kullanılmaması önerilir." },
      { q: "Müdahaleleri hangi sırayla planlarsınız ve neden?", answer: "Önce güvenlik ve dışlama: OUA taraması, TSH/sT4, temel laboratuvar, PHQ-9, kadın doğum değerlendirmesi. Sonra sürdürücüleri kaldırma: kafeini öğlene çekip azaltma, alkolü bırakma veya azaltma, yatakta ekran yok. Ardından ritim çapaları: sabit kalkış saati, işe giderken 15–20 dk dış ışık. Uyku günlüğü ve BDT-İ ilkeleri (gece uyanmasında uyaran kontrolü), gerekirse dijital BDT-İ. Hareket: tempolu yürüyüşle başlayıp haftada 2 gün direnç egzersizi. Bakım yükü için aile içi iş bölümü ve destek kaynakları. Perimenopoz belirtileri belirginse MHT veya hormon dışı seçenekler (Modül 10). Mantık: önce gözden kaçması tehlikeli olanlar, sonra ucuz ve hızlı etkili sürdürücüler, en son uzun soluklu alışkanlıklar." }
    ]
  },
  glossary: [
    { term: "HPA ekseni", def: "Hipotalamus–hipofiz–adrenal ekseni. CRH → ACTH → kortizol zinciriyle çalışan, stres yanıtının hormonal kolu." },
    { term: "CRH", def: "Kortikotropin salgılatıcı hormon. Hipotalamustan salgılanır ve hipofizden ACTH salınımını uyarır." },
    { term: "ACTH", def: "Adrenokortikotropik hormon. Hipofizden salgılanır ve böbreküstü kabuğunda kortizol üretimini başlatır." },
    { term: "Kortizol", def: "Böbreküstü kabuğunda kolesterolden üretilen ana stres hormonu; şekeri yükseltir, iltihabı baskılar, günlük ritim gösterir." },
    { term: "SAM ekseni", def: "Sempatik sinir sistemi – adrenal medulla ekseni. Saniyeler içinde adrenalin ve noradrenalin salgılatan hızlı stres kolu." },
    { term: "Negatif geri bildirim", def: "Kortizolün hipotalamus, hipofiz ve hipokampusu frenleyerek kendi üretimini azaltması; sistemin kapanma düğmesi." },
    { term: "Allostaz", def: "Değişim yoluyla denge: Vücudun ayar noktalarını ihtiyaca göre öngörerek değiştirmesi." },
    { term: "Allostatik yük", def: "Uyum sistemlerinin sık, uzun veya verimsiz çalışmasıyla vücutta biriken aşınma ve yıpranma." },
    { term: "Uyanış kortizol yanıtı (CAR)", def: "Uyandıktan sonraki 30–45 dakikada kortizolün belirgin biçimde yükselmesi; şimdilik bir araştırma ölçütüdür." },
    { term: "Glukokortikoid reseptör direnci", def: "Uzun süreli yüksek kortizol sonrası hücrelerin kortizole daha az yanıt vermesi; iltihabın kontrolünü zorlaştırır." },
    { term: "Addison hastalığı", def: "Böbreküstü kabuğunun çoğunlukla otoimmün hasarıyla kortizol ve aldosteronun yetersiz kaldığı gerçek, ciddi hastalık." },
    { term: "Cushing sendromu", def: "Kortizolün uzun süre gerçekten aşırı yüksek olduğu durum; en sık nedeni dışarıdan alınan kortizon ilaçlarıdır." },
    { term: "Sirkadiyen ritim", def: "Beynin ana saati (suprakiazmatik çekirdek) tarafından yönetilen, ışıkla ayarlanan yaklaşık 24 saatlik biyolojik döngü." },
    { term: "Melatonin", def: "Karanlıkta epifiz bezinden salgılanan, vücuda “gece başladı” sinyali veren hormon." },
    { term: "BDT-İ (CBT-I)", def: "Uykusuzluk için bilişsel davranışçı terapi; kronik uykusuzlukta ilk basamak tedavi." },
    { term: "Obstrüktif uyku apnesi", def: "Uykuda üst solunum yolunun tekrar tekrar kapanmasıyla nefesin kesildiği, tansiyon ve kalp riskini artıran hastalık." },
    { term: "Uyku verimi", def: "Toplam uyku süresinin yatakta geçen süreye oranı (%); BDT-İ'de uyku penceresini ayarlamak için kullanılır." },
    { term: "AHİ", def: "Apne-hipopne indeksi: uykuda saat başına düşen apne ve hipopne sayısı; 5–14 hafif, 15–29 orta, ≥30 ağır OUA." },
    { term: "CBG", def: "Kortizol bağlayıcı globulin; kortizolün çoğunu taşır, östrojen ve gebelikte artar." }
  ],
  profiles: [
    {
      id: "m09-p1",
      title: "Yoğun bakım hemşiresinde tükenmişlik ve “evre 3 adrenal yorgunluk” raporu",
      who: "34 yaşında kadın, yoğun bakım hemşiresi, 12 saatlik dönüşümlü gece vardiyası",
      tags: ["kadın", "30'lar", "vardiyalı çalışan", "sertralin", "yanıltıcı test"],
      system: "İletişim (HPA ve sirkadiyen ritim)",
      level: 2,
      complaint: "“Bitkinim; işe gitmeyi düşünmek bile midemi bulandırıyor, dinlenince de geçmiyor.”",
      history: "8 yıldır yoğun bakımda, son 2 yıldır ayda 7–8 gece vardiyası; pandemide iki meslektaşını kaybetmiş. 1 yıldır sertralin 50 mg kullanıyor; son 3 ayda bir meslektaşından aldığı zolpidem 10 mg'ı haftada 3–4 gece içiyor. Vardiya sonrası sabah 09:00'da eve dönüp ışık alan odada 4–5 saat uyuyor; gece vardiyasında 5–6 kahve ve enerji içeceği. İnternetten yaptırdığı 4 noktalı tükürük kortizol paneli “evre 3 adrenal yorgunluk” demiş ve üç ürünlük takviye paketi önerilmiş. Hastalarına karşı duygusal uzaklaşma ve sinizm tarif ediyor.",
      findings: [
        "Muayene: TA 118/76 mmHg, VKİ 24 kg/m², özellik yok",
        "PHQ-9: 13 (orta), 9. madde 0; tükenmişlik ölçeğinde duygusal tükenme yüksek",
        "ISI: 17; Epworth: 9",
        "Lab: Hb 12,9 g/dL, ferritin 22 ng/mL, CRP 0,8 mg/L, TSH 1,9 mIU/L, HbA1c %5,2",
        "Tükürük paneli: sabah “düşük”, gece “yüksek” kortizol; örnekler vardiya sonrası farklı saatlerde alınmış"
      ],
      redFlags: [
        "Önce dışla: intihar düşüncesi (sağlık çalışanlarında risk yüksek; açıkça sorulmalı)",
        "Vardiya çıkışı araç kullanırken uyuklama ve zolpidemin ertesi gün etkisi"
      ],
      atm: {
        a: ["Mükemmeliyetçilik ve yüksek sorumluluk algısı", "Önceki depresif dönem"],
        t: ["Pandemide yas ve ahlaki yaralanma", "Gece vardiyası sıklığının artması"],
        m: [
          "Sirkadiyen uyumsuzluk ve gündüz uykusunda ışık",
          "Kafein–zolpidem döngüsü",
          "Sınırda demir deposu",
          "Testin yarattığı “bezlerim tükendi” inancı"
        ]
      },
      priorities: [
        { title: "Güvenlik: intihar riski ve ilaç kaynağı", why: "Reçetesiz zolpidem + SSRI ertesi gün sedasyon ve kompleks uyku davranışı riski taşır." },
        { title: "Depresyon tedavisini psikiyatriyle optimize et", why: "1 yıllık sertralin 50 mg ile PHQ-9 13: doz/yanıt değerlendirmesi ve psikoterapi; tükenmişlik ve depresyon üst üste binmiş." },
        { title: "Vardiya uyku planı: çapa uyku, karartma, eve dönüşte güneş gözlüğü", why: "Zolpidemi azaltmanın ön koşulu düzenli bir uyku fırsatıdır." },
        { title: "Kafeini vardiyanın ilk yarısına sınırla, zolpidemi plana bağlayıp azalt", why: "Uyarıcı–hipnotik döngüsü kırılmadan uyku düzelmez." },
        { title: "Ferritini yerine koy, 3 ayda kontrol et", why: "Ferritin <30 ng/mL ve yorgunluk: gün aşırı oral demir emilimi artırır ve daha iyi tolere edilir." },
        { title: "Kurumsal düzeyde rotasyon ve iş yükü görüşmesi", why: "Tükenmişlik iş ortamı sendromudur; vardiya sıklığını azaltmak en güçlü müdahale olabilir." }
      ],
      pearl: "Vardiyalıda “sabah düşük, gece yüksek kortizol” hastalık değil saat farkıdır; panel vardiyayı ölçer.",
      pitfall: "Panele göre “adrenal destek” başlayıp depresyonu, reçetesiz hipnotiği ve demir eksikliğini atlamak."
    },
    {
      id: "m09-p2",
      title: "Uykusuzlukla gelen 81 yaşında erkek: ilaç listesi tanıdır",
      who: "81 yaşında erkek, emekli memur, eşiyle yaşıyor",
      tags: ["erkek", "80'ler", "emekli", "polifarmasi", "düşme"],
      system: "İletişim / Yapısal bütünlük (uyku ve ilaç yükü)",
      level: 3,
      complaint: "“Gece 4–5 kez kalkıyorum, sabaha kadar gözümü kırpmıyorum; daha güçlü bir uyku ilacı istiyorum.”",
      history: "Hipertansiyon, BPH, koroner arter hastalığı ve reflü nedeniyle 9 ilaç: metoprolol 50 mg (akşam), furosemid 40 mg (öğleden sonra), tamsulosin, atorvastatin, omeprazol 40 mg (8 yıldır), aspirin, alprazolam (6 yıldır; son yıl 1 mg), eczaneden aldığı difenhidraminli “gece ağrı kesicisi” ve 2 aydır oksibutinin. 20:30'da yatıp 05:00'te uyanıyor, gün içinde iki kez uyukluyor. Son 6 ayda gece tuvalete giderken 2 kez düşmüş. Eşi son aylarda unutkanlığın ve gece konfüzyonunun arttığını söylüyor.",
      findings: [
        "Ortostatik TA düşüşü 24/10 mmHg, nabız 54/dk",
        "MMSE 23/30 (1 yıl önce 27)",
        "Lab: Na 132 mmol/L, eGFR 48 mL/dk/1,73 m², B12 198 pg/mL, Mg 1,6 mg/dL",
        "Uyku günlüğü: yatakta 8,5 saat, uyku ~5 saat; noktüri 3–4/gece",
        "Antikolinerjik yük yüksek (difenhidramin + oksibutinin)"
      ],
      redFlags: [
        "Önce dışla: ilaç kaynaklı deliryum ve hızlanan bilişsel düşüş",
        "Düşmeye bağlı kafa travması (aspirin kullanıyor) ve ortostatik hipotansiyon",
        "Diüretiğe bağlı hiponatremi"
      ],
      atm: {
        a: ["İleri yaş, hafif kognitif bozulma zemini"],
        t: ["Oksibutinin eklenmesi, alprazolam doz artışı"],
        m: [
          "Antikolinerjik + benzodiazepin yükü",
          "Erken yatma ve gündüz şekerlemeleriyle genişleyen yatak süresi",
          "Öğleden sonra diüretik ve BPH kaynaklı noktüri",
          "Metoprolol ile melatonin baskılanması",
          "PPI'ya bağlı B12 ve magnezyum düşüklüğü"
        ]
      },
      priorities: [
        { title: "Deliryum ve düşme değerlendirmesi", why: "Bilişsel düşüş + gece konfüzyonu + düşmeler: ilaç kaynaklı deliryum ve kafa travması önce dışlanır." },
        { title: "Antikolinerjikleri kes (difenhidramin; oksibutinin yerine alternatif)", why: "Yaşlıda kaçınılacak ilaçların başındadır; en hızlı geri dönen zarar budur." },
        { title: "Diüretiği sabaha al, Na'yı izle; noktüriyi ürolojiyle ele al", why: "Noktüri uykuyu bölen ana mekanik nedendir." },
        { title: "Alprazolam için yavaş azaltma planı", why: "Ani kesme yoksunluk ve nöbet riski; 2–4 haftada bir küçük basamaklar." },
        { title: "Yaşlıya uyarlanmış BDT-İ: yatışı geciktir, şekerlemeyi sınırla, sabah ışığı", why: "8,5 saatlik yatak süresi 5 saatlik uyku için fazladır; pencereyi daraltmak hipnotikten etkilidir." },
        { title: "PPI endikasyonunu gözden geçir; B12 ve Mg'yi yerine koy", why: "B12 eksikliği kognitif tabloya katkı yapabilir (Modül 11)." }
      ],
      pearl: "Yaşlıda uykusuzluk yakınmasında ilk reçete, ilaç listesinden bir şey çıkarmaktır.",
      pitfall: "Daha güçlü hipnotik eklemek: düşme, kalça kırığı ve deliryum zincirini hızlandırır."
    },
    {
      id: "m09-p3",
      title: "Sınav öncesi 17 yaşında genç: uykusuzluk mu, gecikmiş uyku fazı mı?",
      who: "17 yaşında erkek, lise son sınıf, üniversite sınavına hazırlanıyor",
      tags: ["erkek", "10'lar", "öğrenci", "enerji içeceği", "sınav kaygısı"],
      system: "İletişim (sirkadiyen ritim) / Enerji",
      level: 1,
      complaint: "“Gece 3'ten önce uyuyamıyorum, sabah derste uyukluyorum; denemelerde netlerim düşüyor.”",
      history: "Okul sonrası dershane, ardından 01:00'e kadar ders ve telefonda oyun. Günde 2–3 enerji içeceği (her biri ~80 mg kafein), sonuncusu genellikle 22:00'de. Hafta içi 07:00'de kalkıyor, hafta sonu 13:00'e kadar uyuyor; serbest günlerde uykuya dalması kolay ve uykusu dinlendirici. Annesinin aldığı 10 mg melatonini yatarken içiyor, fayda görmemiş. Sınav kaygısı yüksek, son iki ayda iştahı azalmış.",
      findings: [
        "Muayene normal; VKİ 20 kg/m²",
        "Uyku günlüğü: hafta içi uyku başlangıcı ~03:00, süre ~4 saat; hafta sonu 03:00–13:00",
        "Epworth: 15",
        "GAD-7: 11 (orta); PHQ-A: 8",
        "Laboratuvar gerekmedi: öykü ve günlük tanıyı koyuyor"
      ],
      redFlags: [
        "İştahsızlık ve kilo kaybı derinleşirse yeme bozukluğu ve depresyon yönünden yeniden değerlendirme",
        "Uyku yoksunluğuyla motosiklet veya araç kullanımı"
      ],
      atm: {
        a: ["Ergenlikte fizyolojik faz gecikmesi"],
        t: ["Sınav dönemi ve gece çalışma programı"],
        m: [
          "Gece ekran ışığı ve uyarıcı içerik",
          "Akşam kafeini",
          "Hafta sonu “sosyal jet lag”",
          "Yanlış zamanlanmış yüksek doz melatonin"
        ]
      },
      priorities: [
        { title: "Tanıyı netleştir: faz gecikmesi", why: "Serbest günde iyi uyku = zamanlama sorunu; uyku kısıtlaması yanlış araçtır." },
        { title: "Sabit kalkış saati (hafta sonu en fazla 1 saat sapma)", why: "13:00 kalkışı her pazartesi fazı yeniden geciktirir." },
        { title: "Kafeini 14:00'te kes, enerji içeceklerini azalt", why: "Ergende ~240 mg/gün kafein + akşam dozu faz gecikmesini derinleştirir." },
        { title: "Sabah ışığı ve gece ekran sınırı", why: "Okul yolunda 20–30 dk dış ışık; 23:00 sonrası oyun yok." },
        { title: "Melatonini doğru kullan: 0,5–1 mg, hedef yatıştan 3–5 saat önce", why: "Yatarken 10 mg fazı kaydırmaz, sabah sersemliği yapar." },
        { title: "Sınav kaygısı için kısa BDT veya rehberlik desteği", why: "Ruminasyon uykuya geçişi geciktirir." }
      ],
      pearl: "Gencin “uykusuzluğu” serbest günde kayboluyorsa sorun uyku değil saattir.",
      pitfall: "Hipnotik veya yüksek doz melatoninle “uyutmaya” çalışıp ışık, kafein ve kalkış saatini düzeltmemek."
    },
    {
      id: "m09-p4",
      title: "Demanslı annesine bakan kadın: çöken plan ve yeniden kurulması",
      who: "52 yaşında kadın, Alzheimer hastası annesinin tek bakım vereni",
      tags: ["kadın", "50'ler", "bakım veren", "perimenopoz", "uyum sorunu"],
      system: "İletişim / Savunma / Asimilasyon",
      level: 3,
      complaint: "“Annem gece 3–4 kez kalkıyor, ben hiç uyuyamıyorum; sürekli ağlamaklıyım, midem de bozuldu.”",
      history: "3 yıldır annesine bakıyor; kardeşleri başka şehirde. Annesi geceleri dolaşıyor, kapıyı açmaya çalışıyor. Son 6 ayda adetleri düzensiz, gece terlemeleri var; kabızlık–ishal nöbetleri, şişkinlik ve 6 kg kilo artışı. İlk planda BDT-İ (uyku kısıtlaması dahil), sabah yürüyüşü ve akşam meditasyonu önerilmişti: 4 haftada hiçbirini uygulayamadı, uyku günlüğünü 3 gün tuttu ve “bunu da beceremedim” diye suçluluk geliştirdi. Bu arada bir komşunun önerisiyle annesinin ketiapininden kendisi de içmeye başlamış.",
      findings: [
        "PHQ-9: 16 (orta-ağır), 9. madde 0; bakım veren yükü ölçeği yüksek",
        "TA 142/90 mmHg (önceden normal), bel çevresi 94 cm",
        "Lab: HbA1c %5,9, TG 210 mg/dL, HDL 41 mg/dL, hs-CRP 4,2 mg/L, TSH 2,1 mIU/L, ferritin 41 ng/mL",
        "Annenin gece dolaşmasının nedeni hiç araştırılmamış (ağrı, idrar yolu enfeksiyonu, kabızlık, ilaç?)"
      ],
      redFlags: [
        "Önce dışla: bakım verenin intihar düşüncesi ve bakılan kişinin ihmal/istismar riski",
        "Reçetesiz ketiapin kullanımı (sedasyon, metabolik etki, düşme)"
      ],
      atm: {
        a: ["Perimenopoz, önceki depresif dönemler"],
        t: ["Annenin hastalığının ilerlemesi ve gece davranışları"],
        m: [
          "Uyku fırsatının olmaması (uykusuzluk değil, uyku yoksunluğu)",
          "Sosyal izolasyon, destek yokluğu",
          "Stresle yeme ve hareketsizlik",
          "Gece terlemeleri"
        ]
      },
      priorities: [
        { title: "Güvenlik: intihar düşüncesi, ketiapin ve annenin güvenliği", why: "Tükenmiş bakım verende kendine ve bakılan kişiye zarar riski artar; reçetesiz antipsikotik bırakılır." },
        { title: "Plan değişikliği: önce bakım yükünü azalt", why: "Uyku fırsatı olmayana uyku kısıtlaması uygulanmaz; ilk plan bu yüzden çöktü." },
        { title: "Annenin gece davranışını nedeniyle ele al (geriatri/nöroloji)", why: "Ağrı, enfeksiyon, kabızlık, ilaç ve gün ışığı eksikliği düzelince bakım verenin uykusu da düzelir." },
        { title: "Depresyon tedavisi; evde bakım, gündüz bakım ve destek grubu", why: "PHQ-9 16 aktif tedavi gerektirir; belediye ve sosyal hizmet kaynakları araştırılır." },
        { title: "Vazomotor belirtilerin değerlendirilmesi", why: "Gece terlemeleri kalan uyku fırsatını da bölüyor (Modül 10)." },
        { title: "Tek, küçük, ölçülebilir alışkanlık: günde 10 dk sabah ışığında yürüyüş", why: "Başarı deneyimi uyumu artırır; çok bileşenli plan yerine kademeli ekleme." }
      ],
      pearl: "Uyku fırsatı yoksa sorun uykusuzluk değil uyku yoksunluğudur: önce yükü azalt, sonra BDT-İ.",
      pitfall: "Uygulanamayan çok bileşenli planı hastanın “uyumsuzluğu” saymak; planın gerçekçi olmamasını hastaya yüklemek."
    },
    {
      id: "m09-p5",
      title: "“İş stresinden kilo aldım” diyen yönetici: Cushing kırmızı bayrağı",
      who: "38 yaşında erkek, kamu kurumunda birim yöneticisi",
      tags: ["erkek", "30'lar", "yönetici", "hipokalemi", "acil yönlendirme"],
      system: "İletişim (endokrin)",
      level: 2,
      complaint: "“Son aylarda iş stresiyle çok kilo aldım, uyuyamıyorum; stres yönetimi ve adaptojen önerisi istiyorum.”",
      history: "6 ayda 11 kg almış, çoğu karın ve yüzde. Yeni başlayan hipertansiyon için 2 ay önce amlodipin başlanmış, TA kontrol altına girmemiş. Merdiven çıkarken ve çömelmeden kalkarken bacaklarında güçsüzlük, kolay morarma ve son haftalarda ayak bileklerinde ödem. Uykusuzluk ve irritabilite. Steroid tablet, krem, inhaler, eklem enjeksiyonu veya “bitkisel kas yapıcı” kullanımı yok.",
      findings: [
        "Muayene: TA 168/102 mmHg, yüz dolgunluğu, supraklaviküler yağ, karında 1,5 cm genişliğinde mor stria, belirgin proksimal güçsüzlük",
        "Lab: K 2,8 mmol/L, HCO₃ 31 mmol/L, rastgele glukoz 186 mg/dL, HbA1c %6,8",
        "Lökosit 13.200/µL, lenfosit %9",
        "Daha önceki ticari tükürük paneli: “yüksek kortizol – stres evresi 1”"
      ],
      redFlags: [
        "Önce dışla: endojen Cushing sendromu; hızlı ilerleyiş + belirgin hipokalemi ektopik ACTH kaynağını da düşündürür",
        "Hipokalemiye bağlı aritmi",
        "Hiperkortizolizmde tromboz ve ağır enfeksiyon riski"
      ],
      atm: {
        a: ["Belirgin yatkınlık yok; iş stresi yanlışlıkla açıklayıcı görülmüş"],
        t: ["Olası ACTH salgılayan veya adrenal kaynaklı tümör"],
        m: ["Tedavisiz hiperkortizolizm: hiperglisemi, hipertansiyon, kas yıkımı, uykusuzluk"]
      },
      priorities: [
        { title: "Aynı gün potasyum ve EKG", why: "K 2,8 mmol/L aritmi riski taşır; replasman gerekebilir." },
        { title: "Hızlı yol endokrinoloji yönlendirmesi", why: "Hızlı ilerleyen tablo ve hipokalemide gecikme metabolik, trombotik ve enfeksiyöz komplikasyonları artırır." },
        { title: "Gizli dış kaynaklı steroidi ayrıntılı dışla", why: "“Bitkisel” ürünler, kremler, enjeksiyonlar en sık nedendir." },
        { title: "Tarama ve ayırım testleri: 1 mg DST, gece tükürük kortizolü, idrar serbest kortizol; ardından ACTH", why: "ACTH bağımlı/bağımsız ayrımı lokalizasyonu belirler." },
        { title: "Tanı sürecinde glukoz ve TA kontrolü", why: "Hiperglisemi ve hipertansiyon tanı beklenirken tedavisiz bırakılmaz." },
        { title: "Stres ve uyku desteği tanı sonrasına", why: "Asıl tedavi cerrahi veya onkolojik olabilir; fonksiyonel müdahaleler destekleyicidir." }
      ],
      pearl: "Stres karın yağı yapar; geniş mor stria, proksimal güçsüzlük ve hipokalemi yapmaz.",
      pitfall: "Panelde “yüksek kortizol”ü stres evresi sayıp adaptojen önermek ve haftalar kaybetmek."
    },
    {
      id: "m09-p6",
      title: "Kortizonu bırakan KOAH'lı çiftçi: halsizlik, kusma ve hipotansiyon",
      who: "66 yaşında erkek, kırsalda çiftçi, KOAH hastası",
      tags: ["erkek", "60'lar", "kırsal/çiftçi", "kortikosteroid", "acil"],
      system: "İletişim (endokrin) / Savunma",
      level: 2,
      complaint: "“İki haftadır halsizim, iştahım yok, bugün kustum; ayağa kalkınca başım dönüyor.”",
      history: "KOAH için yüksek doz inhaler flutikazon/salmeterol kullanıyor; son 4 ayda 3 alevlenme için toplam ~10 hafta 32 mg metilprednizolon almış, son kürü 3 hafta önce kendiliğinden kesmiş. Komşusunun önerisiyle “kortizonu vücuttan atmak” için meyan kökü ve “adrenal destek” karışımı içiyor. Bahçede koruyucu ekipmansız organofosfat pestisit kullanıyor. Son günlerde kas krampları ve ishal var; 45 paket-yıl sigarayı 2 yıl önce bırakmış.",
      findings: [
        "TA yatarken 96/60, ayakta 78/50 mmHg; nabız 108/dk; mukozalar kuru; hiperpigmentasyon yok; pupiller normal",
        "Lab: Na 129 mmol/L, K 4,6 mmol/L, glukoz 64 mg/dL, kreatinin 1,4 mg/dL (bazal 0,9)",
        "Sabah kortizolü: 2,1 µg/dL (son metilprednizolondan 3 hafta sonra)",
        "Eozinofil %7"
      ],
      redFlags: [
        "Önce dışla: adrenal kriz eşiğinde glukokortikoid kaynaklı adrenal yetmezlik; acil tedavi",
        "Organofosfat zehirlenmesi (miyozis, bradikardi, salivasyon varsa; kolinesteraz)",
        "Krizi tetikleyen enfeksiyon veya KOAH alevlenmesi"
      ],
      atm: {
        a: ["Tekrarlayan sistemik ve yüksek doz inhaler steroid maruziyeti"],
        t: ["Steroidin aniden bırakılması ve gastroenterit"],
        m: [
          "Baskılanmış HPA ekseni",
          "Hastalık günü kurallarının bilinmemesi",
          "“Kortizonu atmak” gibi yanlış sağlık inançları"
        ]
      },
      priorities: [
        { title: "Acil: kan örneği sonrası hidrokortizon 100 mg IV/IM, sıvı, hastaneye sevk", why: "Hipotansiyon + hiponatremi + hipoglisemi = adrenal kriz eşiği; test beklenmez." },
        { title: "Tetikleyiciyi tedavi et", why: "Gastroenterit, enfeksiyon veya KOAH alevlenmesi krizi başlatır." },
        { title: "Organofosfat maruziyetini sorgula, gerekirse kolinesteraz", why: "Kırsal hastada ishal, kramp ve halsizlik bu tabloyu taklit edebilir." },
        { title: "Taburculukta fizyolojik glukokortikoid replasmanı ve endokrin takip", why: "HPA toparlanması aylar sürebilir; sabah kortizolüyle izlenir." },
        { title: "Hastalık günü kuralları, steroid kartı ve acil enjeksiyon eğitimi", why: "Bir sonraki alevlenmede krizi önleyen tek yöntemdir." },
        { title: "Meyan kökü ve karışımı bırak; inhaler kortikosteroid dozunu gözden geçir", why: "Yüksek doz inhaler steroid de eksen baskılanmasına ve pnömoni riskine katkı yapar." }
      ],
      pearl: "Son bir yılda ≥3–4 hafta sistemik steroid alan herkes, kesildikten sonra aylarca adrenal yetmezlik riskli kabul edilir.",
      pitfall: "Halsizlik ve kusmayı basit gastroenterit sayıp oral sıvıyla eve göndermek."
    },
    {
      id: "m09-p7",
      title: "Tır şoförünün dirençli hipertansiyonu ve “stres yorgunluğu”",
      who: "49 yaşında erkek, uzun yol tır şoförü",
      tags: ["erkek", "40'lar", "tır şoförü", "antihipertansif", "uyku apnesi"],
      system: "Enerji / Taşıma (kardiyometabolik)",
      level: 2,
      complaint: "“Yolda gözlerim kapanıyor, enerji içeceğiyle idare ediyorum; tansiyonum da bir türlü düşmüyor.”",
      history: "Haftada 5 gün, geceler dahil uzun yol. Amlodipin 10 mg, ramipril 10 mg ve hidroklorotiyazid 25 mg kullanıyor; TA hâlâ 150/95 civarı. Günde 3–4 enerji içeceği, 1 paket sigara, molalarda gece ağır yemek. Eşi horlamasının çok yüksek olduğunu ve uykuda nefesinin durduğunu söylüyor. Bir ay önce “dalmışım” diye bariyere sürtmüş. Daha önce “stres ve yorgunluk” denilerek vitamin ve magnezyum önerilmiş.",
      findings: [
        "VKİ 34 kg/m², boyun çevresi 45 cm, TA 154/96 mmHg, Mallampati IV",
        "STOP-BANG: 7/8; Epworth: 17",
        "Lab: HbA1c %6,2, TG 260 mg/dL, HDL 34 mg/dL, ALT 58 U/L, Hct %51",
        "TSH 1,8 mIU/L, B12 ve D vitamini normal (önceki “yorgunluk paneli” normal)",
        "EKG: sinüs ritmi, ara ara ventriküler ekstrasistol"
      ],
      redFlags: [
        "Önce dışla: yüksek olasılıklı orta-ağır OUA ile ticari araç kullanımı; tanı ve tedaviye kadar uzun yol sürmemesi önerilir ve belgelenir",
        "Sekonder polisitemi (sigara + gece hipoksisi)",
        "Dirençli HT'de primer aldosteronizm"
      ],
      atm: {
        a: ["Erkek cinsiyet, kalın boyun, obezite"],
        t: ["Uzun yol işine geçiş ve kilo artışı"],
        m: [
          "Gece hipoksisi ve sempatik aktivasyon",
          "Kafein–uyku borcu döngüsü",
          "Sigara",
          "Gece yoğunlaşan yeme"
        ]
      },
      priorities: [
        { title: "Güvenlik: araç kullanma uyarısı ve hızlandırılmış uyku testi", why: "Uyuklamaya bağlı yakın zamanlı kaza: kamu güvenliği sorunudur." },
        { title: "Polisomnografi veya ev uyku testi ve CPAP", why: "Orta-ağır OUA'da CPAP gündüz uykululuğunu ve TA'yı düşürür." },
        { title: "Dirençli HT protokolü: aldosteron/renin oranı, ilaç uyumu, NSAİİ ve dekonjestan sorgusu", why: "OUA ve primer aldosteronizm sık birlikte görülür." },
        { title: "Kilo kaybı ve sigara bırakma programı (farmakolojik destek dahil)", why: "OUA şiddeti, TA, glukoz ve Hct birlikte düzelir." },
        { title: "Kafein ve öğün zamanlaması", why: "Gece ağır yemekten kaçınma reflü ve uyanmaları azaltır, CPAP uyumunu kolaylaştırır." },
        { title: "3 ayda yeniden değerlendirme: CPAP kullanım verisi, TA, HbA1c, Hct", why: "Gecede ≥4 saat kullanım yoksa maske ve uyum sorunları çözülür." }
      ],
      pearl: "Dirençli hipertansiyon + horlama + gündüz uyuklama: dördüncü ilaçtan önce uyku testi.",
      pitfall: "Normal “yorgunluk paneli”yle hastayı rahatlatmak; OUA laboratuvarda görünmez."
    },
    {
      id: "m09-p8",
      title: "Savaştan kaçmış genç kadın: kâbuslar, uykusuzluk ve yaygın ağrı",
      who: "31 yaşında kadın, 8 yıl önce Suriye'den göç etmiş, iki çocuk annesi, tekstil atölyesinde çalışıyor",
      tags: ["kadın", "30'lar", "göç etmiş", "travma sonrası stres", "dil engeli"],
      system: "İletişim (limbik-HPA) / Yapısal bütünlük",
      level: 3,
      complaint: "“Gece kâbuslarla uyanıyorum, kalbim çarpıyor; sabah her yerim ağrıyor. Uyku ilacı istiyorum.”",
      history: "Halep'te bombalanmaya ve bir yakınının ölümüne tanık olmuş; Türkiye'de 2 yıl kampta kalmış. Haftada 4–5 gece kâbus, en küçük seste irkilme, kalabalıktan kaçınma, çocuklarına karşı tahammülsüzlük ve suçluluk. Türkçesi sınırlı; görüşmeye 12 yaşındaki kızı çevirmen olarak gelmiş. Yaygın ağrı ve baş ağrısı için ayda 15–20 gün reçetesiz ağrı kesici kullanıyor. Günde 6–8 bardak koyu çay; et tüketimi azalmış, kapalı giyiniyor ve güneşe az çıkıyor.",
      findings: [
        "PCL-5: 52 (yüksek TSSB olasılığı); PHQ-9: 15",
        "Muayene: yaygın kas-iskelet hassasiyeti, nörolojik muayene normal",
        "Lab: Hb 10,8 g/dL, MCV 74 fL, ferritin 6 ng/mL, 25(OH)D 8 ng/mL, TSH 2,4 mIU/L",
        "Kalsiyum alt sınırda, ALP 148 U/L (hafif yüksek), PTH istenmemiş"
      ],
      redFlags: [
        "Önce dışla: intihar düşüncesi ve aile içi şiddet (profesyonel çevirmenle, çocuksuz ve güvenli ortamda sorulmalı)",
        "Derin D vitamini eksikliği + yüksek ALP: osteomalazi",
        "Demir eksikliğinin nedeni (beslenme mi, menoraji mi?)"
      ],
      atm: {
        a: ["Savaş travması, kayıp, zorunlu göç"],
        t: ["Belirsiz yasal statü, iş güvencesizliği"],
        m: [
          "Kâbuslarla bölünen uyku ve aşırı uyarılmışlık",
          "Sosyal izolasyon ve dil engeli",
          "Demir ve D vitamini eksikliği, çayın demir emilimini azaltması",
          "İlaç aşırı kullanım baş ağrısı"
        ]
      },
      priorities: [
        { title: "Profesyonel çevirmen ve güvenlik taraması", why: "Çocuğun çevirmenlik yapması bilgiyi bozar ve çocuğa zarar verir; intihar ve şiddet soruları ancak güvenli ortamda sorulur." },
        { title: "Travma odaklı psikoterapiye yönlendirme (TF-BDT, EMDR); gerekirse SSRI", why: "TSSB'de birinci basamak; göçmenlere yönelik ücretsiz ruh sağlığı hizmetleri araştırılır." },
        { title: "Osteomalazi ve demir eksikliği tedavisi (PTH ve Ca ile)", why: "25(OH)D 8 ng/mL + ALP yüksekliği yaygın ağrının ve yorgunluğun bir kısmını açıklar." },
        { title: "Ağrı kesici azaltma planı", why: "Ayda ≥15 gün basit analjezik ilaç aşırı kullanım baş ağrısını sürdürür." },
        { title: "Kâbuslar için hedefli yaklaşım (imgelem prova terapisi; seçilmiş hastada prazosin)", why: "Kâbuslar uykuyu bozan ana mekanizmadır; prazosin kanıtı tutarsızdır, hipotansiyon riski vardır." },
        { title: "Topluluk ve sosyal destek bağlantıları", why: "Dil kursu ve kadın destek grupları izolasyonu kırar; izolasyon TSSB'yi sürdürür." }
      ],
      pearl: "Göçmen kadında yaygın ağrı + çok düşük D vitamini + yüksek ALP: fibromiyalji demeden önce osteomalazi.",
      pitfall: "Yalnızca hipnotik reçete etmek: TSSB'yi tedavi etmez, kâbusları ve bağımlılık riskini bırakır."
    }
  ]
});
