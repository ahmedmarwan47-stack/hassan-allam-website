// Arabic for the content added after HAP's review (HAP website fixes.pptx):
// the neighborhood pages (copy from hap.com.eg), the unit types and
// amenities from HAP Unit Types.xlsx, am:pm Verde, careers and the shared
// labels these pages use. Keyed by the exact English text.
const ar: Record<string, string> = {
  // ── Shared labels ──────────────────────────────────────────────────────
  "Layouts": "التصميمات",
  "Model": "النموذج",
  "Building": "المبنى",
  "Built-up area (m²)": "المساحة المبنية (م²)",
  "Garden (m²)": "الحديقة (م²)",
  "Roof terrace (m²)": "تراس الروف (م²)",
  "Land (m²)": "الأرض (م²)",
  "Maid's room": "غرفة الخادمة",
  "Floor": "الدور",
  "Yes": "نعم",
  "Show all {n} layouts": "اعرض كل التصميمات ({n})",
  "Show fewer layouts": "اعرض تصميمات أقل",
  "One layout of {area} m².": "تصميم واحد بمساحة {area} م².",
  "{n} layouts of {area} m².": "عدد التصميمات: {n}، بمساحة {area} م².",
  "{n} layouts, from {from} to {to} m².": "عدد التصميمات: {n}، من {from} إلى {to} م².",
  "{area} m²": "{area} م²",
  "Find your space at {name}": "اختر مساحتك في {name}",
  "Open positions": "الوظائف المتاحة",
  "See every open role at Hassan Allam Properties and apply on our careers portal.":
    "اطّلع على كل الوظائف المتاحة في حسن علام العقارية وقدّم عبر بوابة التوظيف.",
  "View open positions": "اعرض الوظائف المتاحة",
  "Location": "الموقع",
  "{n} min": "{n} دقيقة",
  "Developments": "مشروعات",
  "{n} MB": "{n} ميجابايت",
  "The Great Lawn · Building 1": "ذا جريت لون · المبنى 1",
  "The Great Lawn · Building 2": "ذا جريت لون · المبنى 2",
  "The Great Lawn · Building 3": "ذا جريت لون · المبنى 3",
  "Cluster 01 · R01 & R02": "المجموعة 01 · R01 وR02",
  "Cluster 03 · R03": "المجموعة 03 · R03",
  "Cluster 04 · B04": "المجموعة 04 · B04",
  "R11 & R12": "R11 وR12",
  "Cluster 01": "المجموعة 01",
  "Cluster 02": "المجموعة 02",
  "Cluster 03": "المجموعة 03",
  "Cluster 04": "المجموعة 04",
  "Cluster 05": "المجموعة 05",
  "Cluster 06": "المجموعة 06",
  "Cluster 07": "المجموعة 07",
  "Cluster 08": "المجموعة 08",
  "Cluster 09": "المجموعة 09",
  "Cluster 10": "المجموعة 10",
  "Cluster 11": "المجموعة 11",
  "Cluster 12": "المجموعة 12",
  "The Phoenix Views · Cluster 13": "ذا فينيكس فيوز · المجموعة 13",
  "Park 226": "Park 226",
  "Parkview & Seasons": "بارك فيو وسيزونز",

  // Contact form: hap.com.eg's Occupation, Budget and home-type fields, and
  // its Career tab.
  Career: "الوظائف",
  Occupation: "المهنة",
  Budget: "الميزانية",
  "Type of interest": "نوع الوحدة",
  "15M EGP to 25M EGP": "من 15 إلى 25 مليون جنيه",
  "25M EGP to 35M EGP": "من 25 إلى 35 مليون جنيه",
  "35M EGP to 45M EGP": "من 35 إلى 45 مليون جنيه",
  "45M EGP and above": "45 مليون جنيه فأكثر",
  "Single family homes": "منازل لعائلة واحدة",
  "Multi-family homes": "مبانٍ سكنية متعددة العائلات",
  "To join our team, send your CV to": "للانضمام إلى فريقنا، أرسل سيرتك الذاتية إلى",

  // Unit pages: the brochures' floor plans, and SwanLake North Coast Phase 4.
  // Brochures popup (several brochures).
  Brochures: "الكتيبات",
  "Pick one to open it in a new tab.": "اختر كتيبًا لفتحه في علامة تبويب جديدة.",
  "Floor plans": "المساقط الأفقية",
  "Floor plan": "المسقط الأفقي",
  "View plan": "عرض المسقط",
  Layout: "التصميم",
  "Open full size": "فتح بالحجم الكامل",
  "Open floor plan {n} of {model} full size": "فتح المسقط {n} لـ {model} بالحجم الكامل",
  "Terrace (m²)": "التراس (م²)",
  "Phase 4": "المرحلة الرابعة",
  "Monos One Story Villa": "فيلا Monos بطابق واحد",
  "Monos One Story Twin Villa": "توين فيلا Monos بطابق واحد",
  "Solos Senior": "Solos Senior",
  "Solos Junior": "Solos Junior",
  "Solos Senior, ground floor": "Solos Senior، الطابق الأرضي",
  "Solos Senior, upper floor": "Solos Senior، الطابق العلوي",
  "Solos Junior, ground floor": "Solos Junior، الطابق الأرضي",
  "Solos Junior, upper floor": "Solos Junior، الطابق العلوي",
  "Ground, roof": "الأرضي، الروف",
  "First, roof": "الأول، الروف",
  "Ground floor": "الطابق الأرضي",

  // ── Unit types and neighborhoods (HAP Unit Types.xlsx) ─────────────────
  "Twin Villa": "توين فيلا",
  "Duplex Apartment": "شقة دوبلكس",
  "One-Story Villa": "فيلا من طابق واحد",
  "Single-Story Villa": "فيلا من طابق واحد",
  "Serviced Apartment": "شقة فندقية",
  "Signature Villa": "فيلا سيجنتشر",
  "SOLOS Villa": "فيلا SOLOS",
  "MONOS Apartment": "شقة MONOS",
  "Penthouse Apartment with Roof": "شقة بنتهاوس مع روف",
  "The Great Lawn": "ذا جريت لون",
  "The Signatures": "ذا سيجنتشرز",
  "The Shimmers": "ذا شيمرز",
  "The Solos": "ذا سولوس",
  "Encore": "إنكور",
  "The Selina": "ذا سيلينا",
  "The Giselle": "ذا جيزيل",
  "The Scarlet": "ذا سكارليت",
  "The Amaia": "ذا أمايا",
  "The Phoenix": "ذا فينيكس",
  "The Iris": "ذا أيريس",

  // ── Neighborhood pages (hap.com.eg) ────────────────────────────────────
  // The Selina
  "As the fourth exclusively gated neighborhood within SwanLake Residences New Cairo, The Selina spans 141,984 sqm and comprises 180 land plots dedicated to select stand-alone and twin villas. With 57% of the land allocated to residences and 43% to roads and open breathing spaces, the community is defined by privacy, openness, and harmony with nature.":
    "بصفته رابع حي مسوّر حصري داخل سوان ليك ريزيدنسز القاهرة الجديدة، يمتد ذا سيلينا على مساحة 141,984 م² ويضم 180 قطعة أرض مخصّصة لنخبة من الفيلات المستقلة والتوين فيلا. ومع تخصيص 57% من الأرض للمساكن و43% للطرق والمساحات المفتوحة، يتميّز المجتمع بالخصوصية والانفتاح والانسجام مع الطبيعة.",
  "Bold in character yet serene in spirit, The Selina offers a lifestyle that reconnects residents with inner calm, balance, and the simple pleasures of refined living.":
    "جريء في طابعه وهادئ في روحه، يقدّم ذا سيلينا أسلوب حياة يعيد السكان إلى السكينة الداخلية والتوازن ومتع الحياة الراقية البسيطة.",
  "Built and designed to elude an exclusive sense of serenity and calm, The Selina stands out in SwanLake Residences as a contemporary and crisp architectural manifestation, lucidly in harmony with its natural surroundings.":
    "صُمّم ذا سيلينا وشُيّد ليمنح إحساسًا حصريًا بالسكينة والهدوء، فيبرز في سوان ليك ريزيدنسز تعبيرًا معماريًا معاصرًا وواضحًا ينسجم بصفاء مع محيطه الطبيعي.",
  "Combining and integrating function and form to provide pragmatic luxury, The Selina is perfect for those who appreciate the finer things in life whilst being realistic and staying true to practicality.":
    "بجمعه بين الوظيفة والشكل لتقديم رفاهية عملية، يناسب ذا سيلينا من يقدّرون أرقى ما في الحياة مع الحفاظ على الواقعية والعملية.",
  "Mindfully created to invite an expansive feeling of homeliness and uninterrupted harmony, The Selina invites you to partake in a journey of self-awareness and celebration of living in the moment.":
    "صُمّم ذا سيلينا بعناية ليمنح شعورًا رحبًا بالألفة وانسجامًا لا ينقطع، ويدعوك إلى رحلة من الوعي بالذات والاحتفاء بعيش اللحظة.",
  "Kids areas": "مناطق للأطفال",
  "Gathering areas": "مناطق للتجمّع",
  "Lawn areas": "مسطحات خضراء",
  "Gated entrance with guardhouse": "مدخل مسوّر مع غرفة حراسة",

  // The Giselle
  "At The Giselle, each residence is designed to evoke a deep sense of comfort through distinctive architectural forms and meticulously planned living spaces. Designed by CallisonRTKL and Mimar, the community offers a diverse collection of villas with built-up areas ranging from 250 to 650 sqm and land plots from 190 to 1,072 sqm.":
    "في ذا جيزيل، صُمّم كل منزل ليمنح إحساسًا عميقًا بالراحة عبر أشكال معمارية مميزة ومساحات معيشة مخططة بدقة. صمّمته CallisonRTKL وMimar، ويضم مجموعة متنوعة من الفيلات بمساحات مبنية من 250 إلى 650 م² وقطع أراضٍ من 190 إلى 1,072 م².",
  "Home to 135 exclusive residences, each villa enjoys its own private breathing space, framed by expansive greenery and uninterrupted 360-degree views across 27,852 sqm of rolling horizons.":
    "يضم 135 منزلًا حصريًا، تتمتع كل فيلا فيها بمساحتها الخاصة، تحيط بها مساحات خضراء واسعة وإطلالات كاملة بزاوية 360 درجة على 27,852 م² من الآفاق الممتدة.",
  "Beyond its refined architecture, The Giselle offers residents unparalleled convenience through nearby facilities and services, including home maintenance, recreational spaces, business hubs, and premium retail offerings.":
    "إلى جانب عمارته الراقية، يوفّر ذا جيزيل لسكانه راحة لا مثيل لها عبر مرافق وخدمات قريبة، منها صيانة المنازل والمساحات الترفيهية ومراكز الأعمال ومنافذ التسوق المتميزة.",
  "Master-planned by CallisonRTKL and spread across 90,502 sqm of lush landscapes, the community reflects a harmonious blend of architectural symmetry, thoughtful planning, and timeless elegance creating a graceful living environment tailored for modern families.":
    "بمخطط عام من CallisonRTKL وعلى مساحة 90,502 م² من المناظر الطبيعية الخضراء، يعكس المجتمع مزيجًا متناغمًا من التماثل المعماري والتخطيط المدروس والأناقة الخالدة، ليصنع بيئة معيشة راقية مصمّمة للعائلات العصرية.",
  "House maintenance services": "خدمات صيانة المنازل",

  // The Scarlet
  "Nestled in one of New Cairo’s most prestigious locations, The Scarlet is the pioneer project of SwanLake Residences, spanning 193.3K sqm and home to 169 signature villas.":
    "في واحد من أرقى مواقع القاهرة الجديدة، يأتي ذا سكارليت أول مشروعات سوان ليك ريزيدنسز، على مساحة 193.3 ألف م² ويضم 169 فيلا مميزة.",
  "Taking its name from the rare Scarlet Tanager, a bird admired for its striking red contrast and melodic songs, Scarlet reflects the same sense of distinction, beauty, and exclusivity in its design and identity.":
    "يستمد اسمه من طائر Scarlet Tanager النادر، المعروف بلونه الأحمر اللافت وتغريده العذب، ويعكس ذا سكارليت الإحساس نفسه بالتميّز والجمال والحصرية في تصميمه وهويته.",
  "The community is defined by artistically designed outdoor landscapes that blend seamlessly with the refined architecture of its villas and twin houses. Lush greenery, open horizons, and carefully curated surroundings create an atmosphere of elevated luxury, positioning Scarlet as a truly distinctive and iconic neighborhood within SwanLake Residences New Cairo.":
    "يتميّز المجتمع بمساحات خارجية مصمّمة بلمسة فنية تنسجم بسلاسة مع العمارة الراقية لفيلاته ومنازل التوين هاوس. وتصنع المساحات الخضراء والآفاق المفتوحة والمحيط المختار بعناية أجواء من الرفاهية الراقية، ليصبح ذا سكارليت حيًا مميزًا وأيقونيًا حقًا داخل سوان ليك ريزيدنسز القاهرة الجديدة.",
  "Kids area": "منطقة للأطفال",
  "Reading areas": "مناطق للقراءة",
  "Outdoor fitness areas": "مناطق رياضية مفتوحة",
  "Outdoor seating areas": "جلسات خارجية",

  // The Amaia
  "Perched gracefully over 20.5 feddans, AMAIA redefines luxury living with a select collection of 110 units that elevate residents’ lifestyles above the ordinary. As the final parcel of SwanLake Residences, New Cairo, it offers a singular vision where innovative architecture, bespoke unit types, and expansive scenic views come together.":
    "على مساحة 20.5 فدان، يعيد ذا أمايا تعريف الحياة الفاخرة بمجموعة مختارة من 110 وحدات ترتقي بأسلوب حياة سكانها فوق المألوف. وبصفته القطعة الأخيرة في سوان ليك ريزيدنسز القاهرة الجديدة، يقدّم رؤية فريدة تجتمع فيها العمارة المبتكرة وأنواع الوحدات المصمّمة خصيصًا والإطلالات الواسعة.",
  "Spanning a 25-meter-wide, 400-meter-long valley with verdant jogging tracks, AMAIA seamlessly integrates nature with modern exclusivity.":
    "بوادٍ عرضه 25 مترًا وطوله 400 متر تتخلله مسارات خضراء للجري، يدمج ذا أمايا الطبيعة بالحصرية العصرية بسلاسة.",
  "Featuring three distinctive home types, The Signature Villas, The SOLOS, and The MONOS, AMAIA’s elevated layout ensures uninterrupted views for every residence, with an 8-meter elevation difference enhancing the landscape experience. Light-filled interiors, intricate luxury details, and a harmonious connection to the surrounding greenery create a lifestyle where inspired architecture meets the serenity of nature, offering residents an unmatched sense of privilege and tranquillity.":
    "بثلاثة أنواع مميزة من المنازل، فيلات سيجنتشر وThe SOLOS وThe MONOS، يضمن التصميم المرتفع لذا أمايا إطلالات مفتوحة لكل منزل، مع فارق ارتفاع 8 أمتار يعزّز تجربة المناظر الطبيعية. وتصنع المساحات الداخلية المضيئة والتفاصيل الفاخرة الدقيقة والاتصال المتناغم بالخضرة المحيطة أسلوب حياة تلتقي فيه العمارة الملهمة بسكينة الطبيعة، ليمنح السكان إحساسًا لا مثيل له بالتميّز والهدوء.",
  "Valley with pocket parks and water features": "وادٍ مع حدائق صغيرة ومسطحات مائية",
  "25 m wide and 400 m long": "عرضه 25 م وطوله 400 م",
  "Jogging tracks": "مسارات للجري",
  "Private pools": "حمامات سباحة خاصة",
  "For the Signature villas and the ground-floor SOLOS": "لفيلات سيجنتشر ووحدات SOLOS في الدور الأرضي",

  // The Phoenix
  "The Phoenix embodies fresh starts, resilience, and growth, symbolizing rebirth and new beginnings. Designed for the bold, dynamic, and fearless, it caters to trailblazers, trendsetters, and those who strive for excellence.":
    "يجسّد ذا فينيكس البدايات الجديدة والصمود والنمو، رمزًا للتجدد والانطلاق من جديد. صُمّم للجريئين والديناميكيين ومن لا يعرفون الخوف، ويناسب الروّاد وصنّاع التوجهات وكل من يسعى إلى التميّز.",
  "Representing Hassan Allam Properties’ fifth exclusively gated sub-project in SwanLake Residences New Cairo, The Phoenix is master-planned by PROFILERZ and landscaped by Cracknell, offering a fully finished, integrated luxury living experience that marks a new chapter in sophisticated apartment living.":
    "بصفته خامس مشروع فرعي مسوّر حصري لحسن علام العقارية في سوان ليك ريزيدنسز القاهرة الجديدة، يأتي ذا فينيكس بمخطط عام من PROFILERZ وتنسيق مواقع من Cracknell، ليقدّم تجربة معيشة فاخرة متكاملة كاملة التشطيب تفتح فصلًا جديدًا في حياة الشقق الراقية.",
  "The Phoenix features thoughtfully designed apartment buildings with double-height lobbies, elevators, fire escapes, garbage chute systems, underground and surface parking, and scenic communal parks. Offering curated deluxe one-bedroom, two-bedroom, and three-bedroom apartments, the community combines practicality, accessibility, and luxury. With a carefully considered price point, The Phoenix delivers a modern, refined lifestyle within a vibrant, inclusive ecosystem.":
    "يضم ذا فينيكس مباني سكنية مصمّمة بعناية بمداخل مزدوجة الارتفاع ومصاعد ومخارج طوارئ وأنظمة لتجميع القمامة وجراجات تحت الأرض وسطحية وحدائق مشتركة خلابة. ومع مجموعة مختارة من الشقق الفاخرة بغرفة نوم واحدة وغرفتين وثلاث غرف، يجمع المجتمع بين العملية وسهولة الوصول والرفاهية. وبسعر مدروس بعناية، يقدّم ذا فينيكس أسلوب حياة عصريًا راقيًا داخل منظومة نابضة بالحياة تتسع للجميع.",
  "Communal parks": "حدائق مشتركة",
  "Underground and surface parking": "جراجات تحت الأرض وسطحية",
  "Elevators and double-height entrance lobbies": "مصاعد ومداخل مزدوجة الارتفاع",
  "Fire escapes and garbage chutes": "مخارج طوارئ وأنظمة لتجميع القمامة",

  // The Iris
  "The Iris draws its name from the vibrant garden flower, reflecting the lush green landscapes that surround the neighborhood. Symbolizing valour and wisdom, The Iris offers premium apartment living defined by privacy, tranquillity, and refined luxury.":
    "يستمد ذا أيريس اسمه من زهرة السوسن الزاهية، في انعكاس للمساحات الخضراء الوارفة التي تحيط بالحي. ورمزًا للشجاعة والحكمة، يقدّم ذا أيريس حياة شقق متميزة تقوم على الخصوصية والهدوء والرفاهية الراقية.",
  "Master-planned by CallisonRTKL and landscaped by Cracknell, the development spans 93,487 sqm, featuring 765 homes set within expansive greenery, including a central park of 18,849 sqm that forms the heart of the community.":
    "بمخطط عام من CallisonRTKL وتنسيق مواقع من Cracknell، يمتد المشروع على مساحة 93,487 م² ويضم 765 منزلًا وسط مساحات خضراء واسعة، منها حديقة مركزية بمساحة 18,849 م² تشكّل قلب المجتمع.",
  "Comprising ten elegant buildings, The Iris is the first luxury apartment community in SwanLake Residences New Cairo to deliver an elevated residential experience. Grand entrances, stately lobbies, and sophisticated interior details create an impressive sense of arrival, while spacious contemporary layouts overlook verdant landscapes and a vibrant commercial boulevard. Designed to blend chic elegance with lasting comfort, The Iris offers families a timeless sense of exclusivity and exceptional apartment living.":
    "بعشرة مبانٍ أنيقة، يأتي ذا أيريس أول مجتمع شقق فاخرة في سوان ليك ريزيدنسز القاهرة الجديدة يقدّم تجربة سكنية راقية. وتصنع المداخل الفخمة والردهات المهيبة والتفاصيل الداخلية الراقية إحساسًا مبهرًا بالوصول، بينما تطل التصميمات العصرية الواسعة على مناظر خضراء وبوليفارد تجاري نابض بالحياة. صُمّم ليجمع بين الأناقة العصرية والراحة الدائمة، فيمنح ذا أيريس العائلات إحساسًا خالدًا بالحصرية وحياة شقق استثنائية.",

  // am:pm (SwanLake Residences New Cairo)
  "Located in the heart of SwanLake Residences New Cairo, am:pm is the ultimate destination for fashion, entertainment, fine dining, and curated art.":
    "في قلب سوان ليك ريزيدنسز القاهرة الجديدة، يقع am:pm، الوجهة الأمثل للأزياء والترفيه والمطاعم الراقية والفنون المختارة بعناية.",
  "This premium hub seamlessly blends form and function to cater to modern lifestyles, offering a vibrant space where moments flow effortlessly from morning to night.":
    "يمزج هذا المركز الراقي بسلاسة بين الشكل والوظيفة ليلبّي أساليب الحياة العصرية، ويقدّم مساحة نابضة بالحياة تنساب فيها اللحظات بسهولة من الصباح حتى المساء.",
  "From sunrise to sunset, am:pm is alive with activity, whether for work, leisure, dining, or nightlife. It is a dynamic address where every hour is filled with energy, experiences, and style, creating a place where no time is ever simply enough.":
    "من شروق الشمس حتى غروبها، ينبض am:pm بالحركة، للعمل أو الترفيه أو تناول الطعام أو السهر. إنه عنوان حيوي تمتلئ فيه كل ساعة بالطاقة والتجارب والأناقة، ليصبح مكانًا لا يكفي فيه الوقت أبدًا.",
  "Retail - Offices - Dining - Hospitality": "متاجر - مكاتب - مطاعم - ضيافة",

  // KODE
  "Artfully crafted to harmonize wellbeing and lifestyle, KODE is a world-class sports hub at SwanLake Residences New Cairo, spanning over 68,000 sqm of premium fitness facilities.":
    "صُمّم KODE بإتقان ليوازن بين الصحة وأسلوب الحياة، وهو مركز رياضي عالمي المستوى في سوان ليك ريزيدنسز القاهرة الجديدة، يمتد على أكثر من 68,000 م² من المرافق الرياضية المتميزة.",
  "The club offers residents exclusive access to expansive green spaces, renowned sports academies, and expert coaches and nutritionists, creating an environment that inspires active, healthy living for all ages.":
    "يمنح النادي السكان وصولًا حصريًا إلى مساحات خضراء واسعة وأكاديميات رياضية معروفة ومدربين وأخصائيي تغذية خبراء، ليصنع بيئة تلهم حياة نشطة وصحية لكل الأعمار.",
  "Designed for children, adults, and seniors alike, KODE encourages residents to engage in dynamic activities that nurture the body, mind, and soul. With its comprehensive offerings and exceptional facilities, SwanLake Residences’ sports club provides a daily invitation to achieve personal excellence and embrace a lifestyle of vitality, truly an experience to LIVE BY the KODE.":
    "صُمّم KODE للأطفال والكبار وكبار السن على حد سواء، ويشجّع السكان على أنشطة حيوية تغذّي الجسد والعقل والروح. وبخدماته الشاملة ومرافقه الاستثنائية، يقدّم نادي سوان ليك ريزيدنسز الرياضي دعوة يومية لتحقيق التميّز الشخصي وتبنّي أسلوب حياة مليء بالحيوية، تجربة حقيقية لتعيش وفق KODE.",

  // ── Amenities from the workbook ────────────────────────────────────────
  "Lagoon": "بحيرة",
  "15,000 m²": "15,000 م²",
  "Sandy beach": "شاطئ رملي",
  "Food and drink": "مطاعم ومشروبات",
  "Private entrance for each home": "مدخل خاص لكل منزل",
  "Close to El Gouna marina and golf club": "بالقرب من مارينا الجونة ونادي الجولف",
  "Spa": "سبا",
  "Beach bar": "بار على الشاطئ",
  "Gym": "صالة رياضية",
  "Community centers": "مراكز خدمات",
  "Inside Seasons and Parkview, within walking distance, with groceries and a 24/7 pharmacy":
    "داخل سيزونز وبارك فيو، على مسافة سير قصيرة، مع متاجر بقالة وصيدلية تعمل على مدار الساعة",
  "Walking and cycling paths": "مسارات للمشي وركوب الدراجات",
  "7.5 km": "7.5 كم",
  "Open spaces": "مساحات مفتوحة",
  "130,000 m²": "130,000 م²",
  "Linear park with outdoor workout area": "حديقة طولية مع منطقة رياضية مفتوحة",
  "Shaded structures along the park": "مظلات على امتداد الحديقة",
  "Bus stops and club carts": "محطات أتوبيس وعربات جولف",
  "For moving around inside the town": "للتنقل داخل المدينة",
  "Concierge": "كونسيرج",
  "Valet parking": "خدمة صف السيارات",
  "Laundry": "مغسلة",
  "Security": "أمن",
  "Smart entry and lighting": "دخول وإضاءة ذكية",
  "Intercom, access card, Face ID and light sensors": "إنتركم وبطاقة دخول وبصمة وجه وحساسات إضاءة",
  "Jaz Hotel": "فندق Jaz",
  "Boutique hotel": "فندق بوتيك",
  "Pool": "حمام سباحة",
  "Kids play areas": "مناطق ألعاب للأطفال",
  "Wellness facilities": "مرافق للصحة",
  "Gardens and water features": "حدائق ومسطحات مائية",
  "Restaurants and fine dining": "مطاعم ومطاعم راقية",
  "Central park": "حديقة مركزية",
  "More than 129,500 m² for recreation and walking": "أكثر من 129,500 م² للترفيه والمشي",
  "Promenade": "ممشى",
  "Shops, restaurants and cafes": "متاجر ومطاعم ومقاهٍ",
  "Business park": "مجمع أعمال",
  "Healthcare and fitness facilities": "مرافق للرعاية الصحية واللياقة البدنية",
  "4 km": "4 كم",
  "Pocket parks and water features": "حدائق صغيرة ومسطحات مائية",
  "Outdoor courts": "ملاعب مفتوحة",
  "Outdoor workout stations": "محطات رياضية مفتوحة",
  "Restaurants and recreation venues": "مطاعم وأماكن ترفيه",
  "Quiet zones for meditation": "مناطق هادئة للتأمل",
  "Physio area": "منطقة للعلاج الطبيعي",
  "Co-working": "مساحات عمل مشتركة",
  "Green spaces and water features": "مساحات خضراء ومسطحات مائية",
  "Lounge": "لاونج",
  "Gardens and tree-lined paths": "حدائق وممرات تحفّها الأشجار",
  "85% of the project is green space": "85% من المشروع مساحات خضراء",
  "Swimming pool": "حمام سباحة",
  "Swimmable lagoons with beach access": "بحيرات صالحة للسباحة مع شاطئ",
  "Spa and clubhouse": "سبا ونادٍ اجتماعي",
  "Fine dining": "مطاعم راقية",
  "Water features and walking paths": "مسطحات مائية ومسارات للمشي",
  "Soccer academy": "أكاديمية كرة قدم",
  "Private beach": "شاطئ خاص",
  "511 m beachfront": "واجهة شاطئية بطول 511 م",
  "Lagoons": "بحيرات",
  "Food, shops and convenience stores": "مطاعم ومحلات ومتاجر احتياجات يومية",
  "Medical facility": "منشأة طبية",
  "Fitness studio": "استوديو لياقة",
  "Lakes and water features": "بحيرات ومسطحات مائية",
  "Tennis academy": "أكاديمية تنس",
  "Main valley park": "حديقة الوادي الرئيسية",
  "20 feddans, with 9 water features, 14 seating areas and 18 lawn areas":
    "20 فدانًا، بها 9 مسطحات مائية و14 منطقة جلوس و18 مسطحًا أخضر",
  "Jogging track": "مسار للجري",
  "3,000 m": "3,000 م",
  "Outdoor fitness zones": "مناطق رياضية مفتوحة",
  "5 zones": "5 مناطق",
  "6 areas": "6 مناطق",
  "Cafe in the valley": "مقهى في الوادي",
  "Cycling lanes and walkways": "مسارات للدراجات وممرات للمشي",
  "Along the 31 m wide boulevard": "على امتداد البوليفارد بعرض 31 م",
  "5 private gates with security": "5 بوابات خاصة مؤمّنة",
  "Valley Park": "حديقة الوادي",
  "Padel courts, football pitch, outdoor gym, kids play area, water garden, plaza and seating":
    "ملاعب بادل وملعب كرة قدم وصالة رياضية مفتوحة ومنطقة ألعاب للأطفال وحديقة مائية وساحة وجلسات",
  "Swimmable lagoon with sandy beach": "بحيرة صالحة للسباحة مع شاطئ رملي",
  "Shopping and leisure hub": "مركز للتسوق والترفيه",
  "Parks and promenades": "حدائق وممشيات",
  "For jogging, walking and gathering": "للجري والمشي والتجمّع",
  "Vertical and hanging gardens": "حدائق رأسية ومعلّقة",
  "Boulevard": "بوليفارد",
  "Runs through the community": "يمتد عبر المجتمع",
  "Outdoor zone 01": "المنطقة المفتوحة 01",
  "Outdoor zone 02": "المنطقة المفتوحة 02",
  "Outdoor zone 03, for health and wellness": "المنطقة المفتوحة 03، للصحة",
  "Outdoor zone 05, for pets": "المنطقة المفتوحة 05، للحيوانات الأليفة",
  "Outdoor zone 06": "المنطقة المفتوحة 06",
  "Outdoor zone 07": "المنطقة المفتوحة 07",
  "Outdoor zone 08": "المنطقة المفتوحة 08",
  "Outdoor zone 09": "المنطقة المفتوحة 09",
  "Outdoor zone 10, for fitness": "المنطقة المفتوحة 10، للياقة البدنية",
  "Community gardens": "حدائق مجتمعية",
  "Walking track and coffee kiosks": "مسار للمشي وأكشاك قهوة",
  "Parks, promenades and water features": "حدائق وممشيات ومسطحات مائية",
  "Haptown sports club nearby": "نادي تاون الرياضي بالقرب منك",
  "Fields, courts and arenas, a short drive away inside Haptown": "ملاعب وساحات على بُعد دقائق بالسيارة داخل تاون",
  "Shops": "محلات",
  "Restaurants": "مطاعم",
  "Clinics": "عيادات",
  "Wellness": "الصحة",
  "Sunken piazza": "ساحة منخفضة",
  "The whole project is 30,000 m²": "مساحة المشروع بالكامل 30,000 م²",

  // ── am:pm Verde (brochure; slides 31–33) ───────────────────────────────
  "A commercial park at the heart of business": "حديقة تجارية في قلب عالم الأعمال",
  "Spanning approximately 86,000 sqm in New Cairo, am:pm Verde brings administrative offices, vibrant retail, and a central green park together in one integrated destination.":
    "على مساحة تقارب 86,000 م² في القاهرة الجديدة، يجمع am:pm Verde المكاتب الإدارية ومنافذ التسوق النابضة بالحياة وحديقة خضراء مركزية في وجهة واحدة متكاملة.",
  "Here, the park is more than a green escape. It shapes the architecture, connects the buildings, and creates space for business and everyday experiences to coexist.":
    "هنا، الحديقة أكثر من مجرد ملاذ أخضر؛ فهي تشكّل العمارة وتربط المباني وتصنع مساحة يلتقي فيها العمل بتجارب الحياة اليومية.",
  "am:pm Verde stands for a new approach to commercial destinations, bringing together business, retail, and everyday experiences under one distinctive identity. With am:pm SLR establishing the brand, am:pm Verde marks its next chapter: a destination with a distinct character and a defining feature of its own.":
    "يمثّل am:pm Verde نهجًا جديدًا للوجهات التجارية، يجمع الأعمال والتسوق وتجارب الحياة اليومية تحت هوية واحدة مميزة. وبعد أن أرسى am:pm SLR العلامة، يأتي am:pm Verde فصلها التالي: وجهة بطابع خاص وسمة مميزة تنفرد بها.",
  "Where the grass is greener": "حيث العشب أكثر اخضرارًا",
  "The dynamic pace of business meets the calm of nature, making room for a more inspired way to work. A vibrant green heart brings every element together, creating a seamless flow between spaces, where nature, movement, and everyday experiences come to life. The architecture frames views and opens onto internal plazas, while smaller crossing paths create a connected journey through the park.":
    "يلتقي إيقاع الأعمال الديناميكي بهدوء الطبيعة، ليفسح المجال لطريقة عمل أكثر إلهامًا. قلب أخضر نابض يجمع كل العناصر معًا، ويصنع انسيابية سلسة بين المساحات تنبض فيها الطبيعة والحركة وتجارب الحياة اليومية. تؤطّر العمارة الإطلالات وتنفتح على ساحات داخلية، بينما تصنع الممرات المتقاطعة الأصغر رحلة متصلة عبر الحديقة.",
  "Exceptional Amenities": "مرافق استثنائية",
  "for a Unique Experience": "لتجربة فريدة",
  "Offices": "مكاتب",
  "Flexible, contemporary workspaces designed to inspire productivity and grow with evolving business needs.":
    "مساحات عمل مرنة وعصرية مصمّمة لتحفيز الإنتاجية والنمو مع احتياجات الأعمال المتطورة.",
  "Vibrant retail experiences that attract visitors, activate the ground floor, and keep the destination moving.":
    "تجارب تسوق نابضة بالحياة تجذب الزوار وتُنشّط الدور الأرضي وتُبقي الوجهة في حركة دائمة.",
  "Dining": "مطاعم",
  "A curated mix of dining experiences made for gathering, connecting, and lingering a little longer.":
    "مزيج مختار من تجارب المطاعم صُمّم للقاء والتواصل والبقاء لوقت أطول قليلًا.",
  "Park": "الحديقة",
  "Vibrant greenery and leisurely strolls along a central green spine, offering a refreshing outdoor escape for employees, shoppers, and visitors.":
    "خضرة نابضة بالحياة ونزهات هادئة على امتداد محور أخضر مركزي، توفّر ملاذًا خارجيًا منعشًا للموظفين والمتسوقين والزوار.",
  "Sunken Plaza": "الساحة المنخفضة",
  "A central sunken plaza anchors the experience, with two main pedestrian pathways connecting the buildings.":
    "ساحة مركزية منخفضة تشكّل محور التجربة، مع ممرين رئيسيين للمشاة يربطان المباني.",
  "Rooted in the heart of Golden Square": "في قلب المربع الذهبي",
  "Positioned between North and South 90 Street, am:pm Verde sits at the center of New Cairo’s thriving commercial district. Its strategic location connects key business destinations with surrounding residential communities, bringing work, retail, and lifestyle within easy reach.":
    "بين شارع التسعين الشمالي والجنوبي، يقع am:pm Verde في قلب الحي التجاري المزدهر في القاهرة الجديدة. ويربط موقعه الاستراتيجي أهم وجهات الأعمال بالمجتمعات السكنية المحيطة، ليجعل العمل والتسوق وأسلوب الحياة في متناول اليد.",
  "Golden Gate": "جولدن جيت",
  "Waterway The View": "ووتر واي ذا فيو",
  "AUC": "الجامعة الأمريكية بالقاهرة",
  "Waterway Two": "ووتر واي 2",
  "Platinum Club": "بلاتينيوم كلوب",
  "Mivida": "ميفيدا",
};
export default ar;
