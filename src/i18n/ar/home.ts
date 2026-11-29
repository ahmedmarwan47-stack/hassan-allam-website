// Arabic translations — keyed by the exact English text.
// Homepage sections (src/components/sections/*.tsx) and the Projects page.
const ar: Record<string, string> = {
  // Hero
  "The Luxury": "رفاهية",
  "of Certainty.": "اليقين.",
  "See the Showreel": "شاهد الفيلم التعريفي",
  Showreel: "الفيلم التعريفي",
  "Close showreel": "إغلاق الفيلم التعريفي",

  // Asset classes
  "Asset Classes, Tailored for the Way You Live.": "فئات أصول مصممة على مقاس أسلوب حياتك.",
  "Asset Classes,": "فئات أصول",
  "Tailored for": "مصممة على مقاس",
  "the Way You Live.": "أسلوب حياتك.",
  Residential: "سكني",
  "Office Spaces": "مساحات مكتبية",
  "Hospitality & Leisure": "الضيافة والترفيه",
  "Sports & Wellness": "الرياضة والعافية",
  Retail: "تجاري",
  "asset class": "فئات الأصول",
  "Previous asset classes": "فئات الأصول السابقة",
  "Next asset classes": "فئات الأصول التالية",

  // Portfolio statement / intro
  "25 Strategic Mixed Use Developments with a Nationwide Footprint.":
    "25 مشروعًا متعدد الاستخدامات في مواقع استراتيجية بانتشار على مستوى الجمهورية.",
  "With 25 developments and sub-developments across Egypt, Hassan Allam Properties leaves a thoughtful mark, spanning vibrant cities and coastal escapes, each shaped by vision, design integrity, and long-term value.":
    "بـ25 مشروعًا ومشروعًا فرعيًا في أنحاء مصر، تترك حسن علام العقارية بصمة مدروسة تمتد من المدن النابضة بالحياة إلى الملاذات الساحلية، يشكّل كلًّا منها الرؤية وأصالة التصميم والقيمة طويلة الأمد.",
  "Who we are": "من نحن",
  "Nationwide portfolio of developments": "مجموعة مشروعات على مستوى الجمهورية",
  "From the New Administrative Capital to the North Coast, Hassan Allam Properties builds integrated communities that bring residential, commercial and leisure living together — engineered to endure and designed to feel like home.":
    "من العاصمة الإدارية الجديدة إلى الساحل الشمالي، تبني حسن علام العقارية مجتمعات متكاملة تجمع بين السكن والأعمال والترفيه — مشيّدة لتدوم ومصممة لتشعر فيها بأنك في بيتك.",
  Founded: "سنة التأسيس",
  "Active developments": "مشروعات قائمة",
  Governorates: "محافظات",

  // Project gallery
  "All Projects": "جميع المشروعات",
  "In The City": "في المدينة",
  "By The Sea": "على البحر",
  "Explore our {group} projects": "اكتشف مشروعاتنا {group}",
  "Previous projects": "المشروعات السابقة",
  "Next projects": "المشروعات التالية",

  // Discover projects map / Projects hero
  "Discover a portfolio that moves with the nation.": "اكتشف مجموعة مشروعات تتحرك مع الوطن.",
  "Navigate our portfolio with ease. Filter by “In the City” or “By the Sea” to find developments that reflect your way of living.":
    "تصفّح مجموعة مشروعاتنا بسهولة. اختر «في المدينة» أو «على البحر» لتجد المشروعات التي تعكس أسلوب حياتك.",
  Filters: "التصفية",
  "In the City": "في المدينة",
  "By the Sea": "على البحر",
  "All projects ({count})": "جميع المشروعات ({count})",

  // All projects (Projects page)
  "All projects": "جميع المشروعات",
  "At Hassan Allam Properties, we go beyond developments, we craft destinations. Our mixed-use communities blend homes, workspaces, retail, hospitality, sports, and leisure into vibrant hubs designed for modern living. With a legacy of excellence and a future-driven vision, we offer uncompromised exclusivity rooted in quality, crafted with purpose, and built to last.":
    "في حسن علام العقارية، نتجاوز تطوير المشروعات إلى صناعة الوجهات. تجمع مجتمعاتنا متعددة الاستخدامات بين المساكن ومساحات العمل والتجزئة والضيافة والرياضة والترفيه في مراكز نابضة بالحياة مصممة للحياة العصرية. وبإرث من التميّز ورؤية تتطلع إلى المستقبل، نقدّم خصوصية لا مساومة فيها، قوامها الجودة، مصممة بهدف ومبنية لتدوم.",
  "At Hassan Allam Properties, we craft more than homes, we build communities where families thrive. Blending timeless design with green open spaces, our developments offer privacy, security, and a true sense of belonging. From prime suburban locations to serene coastal escapes, every home reflects our commitment to comfort, connection, and lasting value.":
    "في حسن علام العقارية، نصنع أكثر من مجرد منازل؛ نبني مجتمعات تزدهر فيها العائلات. تجمع مشروعاتنا بين التصميم الخالد والمساحات الخضراء المفتوحة لتوفر الخصوصية والأمان وإحساسًا حقيقيًا بالانتماء. ومن المواقع المتميزة في الضواحي إلى الملاذات الساحلية الهادئة، يعكس كل منزل التزامنا بالراحة والتواصل والقيمة الدائمة.",
  "Our hospitality and leisure destinations go beyond accommodation, delivering immersive experiences that celebrate refined living. From luxury boutique hotels and resort-style escapes to distinguished fine dining and vibrant social venues, every space is thoughtfully designed to inspire relaxation, connection, and cultural discovery, redefining modern hospitality with elegance, authenticity, and exceptional service.":
    "تتجاوز وجهاتنا للضيافة والترفيه فكرة الإقامة لتقدّم تجارب متكاملة تحتفي بالحياة الراقية. من الفنادق البوتيك الفاخرة والمنتجعات إلى المطاعم الراقية والأماكن الاجتماعية النابضة بالحياة، صُمّمت كل مساحة بعناية لتُلهم الاسترخاء والتواصل واكتشاف الثقافات، وتعيد تعريف الضيافة العصرية بالأناقة والأصالة والخدمة الاستثنائية.",
  "Our retail and dining spaces are more than amenities, they’re destinations. Thoughtfully curated with a handpicked mix of premium brands, signature restaurants, fine diners and local favorites, they offer convenience wrapped in experience. Designed to bring life, flavor, and style together, these vibrant hubs elevate everyday living and foster meaningful connections within our communities.":
    "مساحاتنا للتسوق والمطاعم أكثر من مجرد مرافق؛ إنها وجهات. مختارة بعناية بمزيج منتقى من العلامات المميزة والمطاعم الشهيرة والمطاعم الراقية والمفضّلة محليًا، تقدّم السهولة في إطار من التجربة. صُمّمت لتجمع الحياة والمذاق والأناقة معًا، فترتقي بالحياة اليومية وتعزز الروابط داخل مجتمعاتنا.",
  "At Hassan Allam Properties, wellbeing is not an add-on, it’s at the heart of our communities. Through world-class sports clubs, wellness amenities, and expansive green spaces, we create environments designed to enrich body, mind, and soul. Every detail is thoughtfully curated to inspire movement, connection, and a lifestyle rooted in vitality and balance.":
    "في حسن علام العقارية، العافية ليست إضافة، بل هي في قلب مجتمعاتنا. من خلال أندية رياضية عالمية المستوى ومرافق للعافية ومساحات خضراء واسعة، نصنع بيئات تثري الجسد والعقل والروح. كل تفصيل مختار بعناية ليُلهم الحركة والتواصل وأسلوب حياة قوامه الحيوية والتوازن.",
  "Hassan Allam Properties delivers dynamic, professional environments that empower productivity and inspire success. From corporate headquarters to creative campuses and flexible workspaces, our office destinations are designed with accessibility, sustainability, and innovation in mind. We provide the infrastructure businesses need to grow and lead with confidence in today’s fast-paced, ever-evolving economic landscape.":
    "تقدّم حسن علام العقارية بيئات عمل احترافية وديناميكية تعزز الإنتاجية وتُلهم النجاح. من المقرات الرئيسية للشركات إلى المجمعات الإبداعية ومساحات العمل المرنة، صُمّمت وجهاتنا المكتبية مع مراعاة سهولة الوصول والاستدامة والابتكار. نوفّر البنية التي تحتاجها الشركات لتنمو وتقود بثقة في مشهد اقتصادي سريع ومتغيّر.",
  "Our Communities": "مجتمعاتنا",
  Grid: "متعدد",
  List: "قائمة",
  "Grid view": "عرض متعدد",
  "List view": "عرض القائمة",

  // Facts & figures / story teaser
  "“There is no greater pleasure than crafting {a} communities where harmony and {b} translate into everyday life.”":
    "«ليس هناك متعة أعظم من صناعة مجتمعات {a} يتحوّل فيها الانسجام و{b} إلى أسلوب حياة يومي.»",
  "family-centric": "محورها العائلة",
  exclusivity: "الخصوصية",
  "Mohamed Allam — CEO & Vice Chairman": "محمد علام — الرئيس التنفيذي ونائب رئيس مجلس الإدارة",
  "The Story": "القصة",
  "Since the 1990s, Hassan Allam Properties has shaped a distinguished presence in Egypt’s real estate landscape, known for crafting intimate, high-quality communities where families come first.":
    "منذ تسعينيات القرن الماضي، رسّخت حسن علام العقارية حضورًا مميزًا في السوق العقارية المصرية، وعُرفت بتطوير مجتمعات حميمة عالية الجودة تأتي فيها العائلة أولًا.",
  "Discover the story": "اكتشف القصة",
  "Hands joining together": "أيادٍ متشابكة",
  "Facts and Figures": "حقائق وأرقام",

  // Media center teaser
  "Media Center": "المركز الإعلامي",
  "Stay Updated": "ابقَ على اطلاع",
  stories: "الأخبار",
  "Read more": "اقرأ المزيد",

  // App CTA
  "Stay connected with HAP Family App.": "ابقَ على تواصل مع تطبيق HAP Family.",
  "HAP Family App": "تطبيق HAP Family",
  "Manage your property seamlessly, anytime, from your phone.": "أدر عقارك بسلاسة، في أي وقت، من هاتفك.",
  "Download app": "حمّل التطبيق",
  "Key Benefits": "المزايا الرئيسية",
  "Explore Your Community": "استكشف مجتمعك",
  "Request Home Services Instantly": "اطلب خدمات المنزل فورًا",
  "Pay Bills with Ease": "ادفع فواتيرك بسهولة",
  "Download on the App Store": "حمّله من App Store",
  "Get it on Google Play": "احصل عليه من Google Play",
  "Download on the": "حمّله من",
  "Get it on": "احصل عليه من",
  "Hand holding phone with the HAP Family App": "يد تمسك هاتفًا يعرض تطبيق HAP Family",
  "Hand holding phone with HAP Family App": "يد تمسك هاتفًا يعرض تطبيق HAP Family",
  "Scan to download the HAP Family App": "امسح الرمز لتحميل تطبيق HAP Family",
  "Scan to download": "امسح للتحميل",
};
export default ar;
