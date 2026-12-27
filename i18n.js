// Arabic version. The page is written in English; when Arabic is chosen, every text the visitor sees is swapped
// for its Arabic version from the dictionary below (also text the page builds later), and the layout flips to RTL.
// Brand names, numbers, the files inside the viewer and the values the request form sends stay in English.
(function () {
  var KEY = 'kmLang';
  var q = /[?&]lang=(ar|en)\b/.exec(location.search);
  var lang = q ? q[1] : (function () { try { return localStorage.getItem(KEY) || 'en'; } catch (e) { return 'en'; } })();
  if (q) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  window.KM_LANG = lang;

  // the switch button (shows the other language)
  function setupButton() {
    var b = document.getElementById('langBtn'); if (!b) return;
    b.textContent = lang === 'ar' ? 'English' : 'عربي';
    b.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
    b.setAttribute('aria-label', lang === 'ar' ? 'View the site in English' : 'اعرض الموقع بالعربية');
    b.addEventListener('click', function () { var nl = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem(KEY, nl); } catch (e) {} location.href = location.pathname + '?lang=' + nl + location.hash; });
  }
  setupButton();
  if (lang !== 'ar') return;

  var root = document.documentElement;
  root.lang = 'ar'; root.dir = 'rtl'; root.classList.add('ar');
  var f = document.createElement('link'); f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap'; document.head.appendChild(f);
  document.title = 'كيرلس مجدي · مصمم عروض تقديمية ووسائط متعددة';

  var D = {
    // navigation and player
    'Presentation & Multimedia Designer': 'مصمم عروض تقديمية ووسائط متعددة', 'Home': 'الرئيسية', 'About': 'نبذة عني', 'Made with AI': 'صُنع بالذكاء الاصطناعي',
    'Work': 'أعمالي', 'See all my work': 'شاهد كل أعمالي', 'Previous page': 'الصفحة السابقة', 'Next page': 'الصفحة التالية', 'Services': 'الخدمات', 'Clients': 'العملاء', 'Contact': 'تواصل', 'Your Library': 'مكتبتك', 'Download CV': 'تحميل السيرة الذاتية',
    'Wrapped 2026': 'حصاد 2026', 'Case studies': 'دراسات حالة', 'Playlists': 'قوائم التشغيل', 'Let’s talk': 'لنتحدث', 'CV': 'السيرة الذاتية',
    'Navigation': 'التنقل', 'Now viewing': 'المعروض الآن', 'Previous section': 'القسم السابق', 'Next section': 'القسم التالي',
    // hero
    'Now playing': 'يُعرض الآن', 'Kerollos': 'كيرلس', 'Magdy': 'مجدي', 'Kerollos Magdy': 'كيرلس مجدي', 'Senior': 'مصمم', 'Presentation': 'عروض تقديمية', 'Multimedia': 'وسائط متعددة',
    'eLearning': 'تعليم إلكتروني', 'Medical': 'طبي', 'Designer · Licensed Pharmacist': 'أول · صيدلي مرخّص',
    'I turn clinical data, guidelines and business content into clear presentations, detail aids, eLearning modules and campaign visuals for pharmaceutical companies across Saudi Arabia, the UAE and Egypt. Six years in medical communications, with generative AI built into my daily workflow.':
      'أحوّل البيانات السريرية والإرشادات العلاجية والمحتوى التجاري إلى عروض تقديمية واضحة، ومواد ترويجية للمندوبين، ووحدات تعليم إلكتروني، وتصاميم حملات لشركات الأدوية في السعودية والإمارات ومصر. ست سنوات في الاتصالات الطبية، والذكاء الاصطناعي التوليدي جزء من عملي اليومي.',
    'Play my work': 'شاهد أعمالي', 'Get in touch': 'تواصل معي', 'NEW': 'جديد', 'See how I work with AI: I direct, Claude builds, I review →': 'كيف أعمل مع الذكاء الاصطناعي: أنا أوجّه، وClaude ينفّذ، وأنا أراجع ←',
    'years in medcomms': 'سنوات في الاتصالات الطبية', 'presentations designed': 'عرض تقديمي صمّمته', 'SCORM modules': 'وحدة SCORM', 'pharma brands': 'علامة دوائية',
    'Verified Designer': 'مصمم موثّق', 'Licensed Pharmacist': 'صيدلي مرخّص', '24 pharma brands · KSA · UAE · Egypt': '24 علامة دوائية · السعودية · الإمارات · مصر',
    // about
    'Designer by craft, pharmacist by training': 'مصمم بالمهنة، صيدلي بالدراسة', 'I make complex medical content': 'أجعل المحتوى الطبي المعقّد', 'clear, accurate': 'واضحًا ودقيقًا', 'and easy to act on.': 'وسهل التطبيق.',
    'I’m a Senior Presentation & Multimedia Designer and a licensed pharmacist with six years in medical communications. I design slide kits, proposals, detail aids, SCORM courses and campaign visuals for pharmaceutical companies across Saudi Arabia, the UAE and Egypt.':
      'أنا مصمم أول للعروض التقديمية والوسائط المتعددة وصيدلي مرخّص، ولدي ست سنوات من الخبرة في الاتصالات الطبية. أصمّم الشرائح العلمية والعروض التجارية والمواد الترويجية للمندوبين ودورات SCORM وتصاميم الحملات لشركات الأدوية في السعودية والإمارات ومصر.',
    'Teams work with me because I read the science, not just the slides. I build from clinical studies, guidelines and SmPCs, keep every number on-brand and on-reference, and turn around medical-review comments quickly.':
      'تعمل معي الفرق لأنني أقرأ العلم، لا الشرائح فقط. أبني التصميم من الدراسات السريرية والإرشادات العلاجية ونشرات المنتج، وألتزم بكل رقم وفق الهوية والمراجع، وأنفّذ ملاحظات المراجعة الطبية بسرعة.',
    'Scientific fluency': 'فهم علمي عميق', 'Licensed pharmacist: I understand mechanisms, endpoints and data before I design them.': 'صيدلي مرخّص: أفهم آليات العمل ونتائج الدراسات والبيانات قبل أن أصمّمها.',
    'Built for review': 'جاهز للمراجعة', 'Brand guidelines, references, codes and medical-review rounds are part of my process.': 'دليل الهوية والمراجع والأكواد وجولات المراجعة الطبية جزء من طريقة عملي.',
    'Fast with AI': 'سرعة بالذكاء الاصطناعي', 'Generative AI for 3D icons, packshots, renders and video, so high volume stays high quality.': 'ذكاء اصطناعي توليدي للأيقونات ثلاثية الأبعاد وصور العبوات والمشاهد والفيديو، ليبقى حجم العمل الكبير بجودة عالية.',
    'What I do': 'ماذا أقدّم', 'Presentations': 'العروض التقديمية', 'PowerPoint / Google Slides. Medical slide kits, proposals, pitch decks, company profiles, data visualization': 'PowerPoint / Google Slides. شرائح علمية، عروض تجارية، عروض للمستثمرين، ملفات تعريفية للشركات، تمثيل بصري للبيانات',
    'Detail aids & print': 'المواد الترويجية والمطبوعات', 'Detail aids, e-detailers, dropcards, brochures, booklets, POS materials': 'مواد المندوبين المطبوعة والتفاعلية، بطاقات، بروشورات، كتيّبات، مواد نقاط البيع',
    'SCORM courses in Articulate Storyline: layouts, interactions, quizzes, voice-over': 'دورات SCORM على Articulate Storyline: تصميم وتفاعلات واختبارات وتعليق صوتي',
    'Motion & AI visuals': 'موشن جرافيك ومرئيات الذكاء الاصطناعي', 'Product animations, reels, logo reveals, AI video, 3D icon systems': 'أنيميشن للمنتجات، ريلز، تحريك الشعارات، فيديو بالذكاء الاصطناعي، أنظمة أيقونات ثلاثية الأبعاد',
    'Experience': 'الخبرة', 'Senior Multimedia Designer': 'مصمم وسائط متعددة أول', '02/2026 – Present · Sole designer': '02/2026 – حتى الآن · المصمم الوحيد',
    'Senior Multimedia Designer (Part-time)': 'مصمم وسائط متعددة أول (دوام جزئي)', '05/2026 – Present': '05/2026 – حتى الآن', 'Multimedia Designer': 'مصمم وسائط متعددة',
    '06/2021 – 01/2026 · freelance since 02/2026': '06/2021 – 01/2026 · عمل حر منذ 02/2026', 'Freelance Presentation & Multimedia Designer': 'مصمم عروض تقديمية ووسائط متعددة مستقل',
    'Agencies & companies in KSA, UAE, Jordan, Egypt': 'وكالات وشركات في السعودية والإمارات والأردن ومصر', '01/2025 – Present': '01/2025 – حتى الآن', 'Bachelor of Pharmacy': 'بكالوريوس الصيدلة',
    'Deraya University': 'جامعة دراية', '2018 – 2023 · Licensed Pharmacist': '2018 – 2023 · صيدلي مرخّص', 'Toolkit': 'الأدوات', 'Design & print': 'التصميم والطباعة', 'eLearning & motion': 'التعليم الإلكتروني والموشن',
    'Generative AI': 'الذكاء الاصطناعي التوليدي', 'Markets': 'الأسواق', 'KSA · UAE · Egypt · Jordan': 'السعودية · الإمارات · مصر · الأردن', 'Languages': 'اللغات', 'Arabic · English': 'العربية · الإنجليزية',
    // made with AI
    'Recent pharma and healthcare work, made with my AI workflow. Click any piece to open the full file.': 'أحدث أعمالي للأدوية والرعاية الصحية، منفّذة بأسلوب عملي مع الذكاء الاصطناعي. اضغط على أي عمل لفتح الملف كاملًا.',
    'From AI tools to an AI team.': 'من أدوات ذكاء اصطناعي إلى فريق ذكاء اصطناعي.', 'I direct, Claude builds, I review.': 'أنا أوجّه، وClaude ينفّذ، وأنا أراجع.',
    'First': 'في البداية', 'Then': 'بعد ذلك', 'Now': 'الآن',
    'I generated ideas, key visuals and product scenes in ChatGPT and Magnific, then built the final designs in Adobe.': 'كنت أولّد الأفكار والصور الرئيسية ومشاهد المنتجات على ChatGPT وMagnific، ثم أنفّذ التصاميم النهائية على Adobe.',
    'Claude joined the workflow, structuring the content and building charts and layouts with me.': 'انضم Claude إلى العمل، فصار ينظّم المحتوى ويبني الرسوم البيانية والتخطيطات معي.',
    'I work as the creative director of an AI production line. I set the concept, the direction and the comments; Claude builds and finishes the work, from layouts and charts to code and video; I review every piece and make sure there are no mistakes.':
      'أعمل اليوم مديرًا إبداعيًا لخط إنتاج بالذكاء الاصطناعي. أضع الفكرة والاتجاه والملاحظات، وClaude ينفّذ العمل ويُنهيه، من التخطيطات والرسوم البيانية إلى الكود والفيديو، ثم أراجع كل قطعة وأتأكد من خلوّها من الأخطاء.',
    'As a pharmacist, I check the science myself, so the work is ready for medical and brand review.': 'وبصفتي صيدليًا، أراجع المحتوى العلمي بنفسي، فيصل العمل جاهزًا للمراجعة الطبية ومراجعة الهوية.',
    'My AI workflow': 'خطوات عملي مع الذكاء الاصطناعي', 'pieces made with AI so far': 'عملًا منفّذًا بالذكاء الاصطناعي حتى الآن', 'brands and clients': 'علامة وعميلًا',
    'Idea and visual': 'الفكرة والصورة', 'Concepts, key visuals, people and product scenes.': 'الأفكار، والصور الرئيسية، والأشخاص، ومشاهد المنتجات.', 'Content and data': 'المحتوى والبيانات',
    'Claude structures the science and builds the charts from the references.': 'ينظّم Claude المحتوى العلمي ويبني الرسوم البيانية من المراجع.', 'Build and finish': 'التنفيذ والإنهاء',
    'Claude builds and finishes the layouts, the HTML, the emailers and the video code.': 'ينفّذ Claude التخطيطات وصفحات HTML والرسائل البريدية وكود الفيديو ويُنهيها.',
    'My direction and review': 'توجيهي ومراجعتي', 'I set the concept and the comments, and review every piece for accuracy as a pharmacist.': 'أضع الفكرة والملاحظات، وأراجع كل عمل بدقة بصفتي صيدليًا.', 'Every project': 'في كل مشروع',
    'Workflow steps': 'خطوات العمل', 'How AI was used': 'كيف استُخدم الذكاء الاصطناعي',
    // wrapped
    'My year in design, the Spotify way.': 'سنتي في التصميم، على طريقة سبوتيفاي.', 'In 2026 I worked on': 'في 2026 عملت على', 'projects': 'مشروع',
    'Slide kits, detail aids, SCORM courses, print and video for pharma brands across KSA, UAE and Egypt': 'شرائح علمية، ومواد للمندوبين، ودورات SCORM، ومطبوعات وفيديو لعلامات دوائية في السعودية والإمارات ومصر',
    'Top genre': 'النوع الأكثر', 'Print': 'المطبوعات', 'Print & brochures': 'المطبوعات والبروشورات', 'E-detailers': 'المواد التفاعلية للمندوبين', 'Top client': 'العميل الأكثر',
    'Most played AI tool': 'أداة الذكاء الاصطناعي الأكثر استخدامًا', 'New in my band': 'جديد في فرقتي', '2 new teams': 'فريقان جديدان',
    'Anchor Global Medical Affairs (Feb) and MedX (May), plus Claude as my AI production team.': 'Anchor Global Medical Affairs (فبراير) وMedX (مايو)، إضافة إلى Claude فريقي للإنتاج بالذكاء الاصطناعي.',
    // case studies
    'The story behind three projects: the brief, my role, the decisions and the result.': 'القصة وراء ثلاثة مشاريع: المطلوب، ودوري، والقرارات، والنتيجة.',
    'Track 01 · Campaign': 'المقطع 01 · حملة', 'Track 02 · eLearning': 'المقطع 02 · تعليم إلكتروني', 'Track 03 · E-detailer': 'المقطع 03 · مادة تفاعلية للمندوب',
    'Monzeva launch: one look across a whole campaign': 'Monzeva: هوية واحدة لحملة كاملة', 'SPC · empagliflozin · via MedX': 'SPC · إمباغليفلوزين · عبر MedX',
    '38-slide slide kit with a clickable menu · interactive e-detailer · banner': 'عرض علمي من 38 شريحة بقائمة تفاعلية · مادة تفاعلية للمندوب · بانر',
    'The brief': 'المطلوب', 'My role': 'دوري', 'Key decisions and result': 'أهم القرارات والنتيجة', 'Result.': 'النتيجة.',
    'A slide kit, an e-detailer and a roll-up for Monzeva, all with one look and built from trial data.': 'عرض علمي ومادة تفاعلية للمندوب ورول أب لـ Monzeva، بهوية واحدة ومبنية على بيانات الدراسات.',
    'Concept, key visual, design of all three pieces, and a pharmacist’s review of every slide. Claude structured the trial data into charts and applied review comments under my direction.':
      'الفكرة والصورة الرئيسية وتصميم القطع الثلاث، ومراجعة صيدلي لكل شريحة. نظّم Claude بيانات الدراسة في رسوم بيانية ونفّذ ملاحظات المراجعة تحت توجيهي.',
    'One key visual, a patient protected by a shield, carried across all three pieces, so the rep, the slides and the banner tell one story.': 'صورة رئيسية واحدة لمريض يحميه درع، تتكرر في القطع الثلاث، ليحكي المندوب والشرائح والبانر قصة واحدة.',
    'Trial results built as real charts from the study data, not screenshots, so every number can be checked against the references.': 'نتائج الدراسات مبنية كرسوم بيانية حقيقية من البيانات لا كصور، ليمكن مطابقة كل رقم مع المراجع.',
    'A clickable menu in the slide kit, so the presenter can move to any section.': 'قائمة تفاعلية في العرض، لينتقل المقدّم إلى أي قسم.',
    'The work went through many rounds of comments, each turned around within days, with one look kept across all three pieces.': 'مرّ العمل بجولات كثيرة من الملاحظات، نُفّذت كل منها خلال أيام، مع الحفاظ على هوية واحدة في القطع الثلاث.',
    'Pantogar CME series: 8 lectures, one course': 'سلسلة Pantogar للتعليم الطبي المستمر: 8 محاضرات في دورة واحدة', 'Merz · Marcyrl · via Anchor': 'Merz · Marcyrl · عبر Anchor',
    '8 interactive SCORM lectures in Storyline 360 · 9:16 promo video': '8 محاضرات SCORM تفاعلية على Storyline 360 · فيديو ترويجي 9:16',
    'Turn 8 recorded speaker lectures on hair health into an interactive CME course for doctors.': 'تحويل 8 محاضرات مسجّلة عن صحة الشعر إلى دورة تعليم طبي مستمر تفاعلية للأطباء.',
    'Course structure, the Storyline build, interactions and navigation, and the promo video. Claude wrote the code that builds and animates the promo.': 'هيكل الدورة، والتنفيذ على Storyline، والتفاعلات والتنقل، والفيديو الترويجي. كتب Claude الكود الذي يبني الفيديو الترويجي ويحرّكه.',
    'The same player, menu and layout across all 8 lectures, so doctors learn the navigation once.': 'المشغّل والقائمة والتخطيط نفسها في المحاضرات الثماني، ليتعلّم الطبيب التنقل مرة واحدة.',
    'A vertical 9:16 promo cut from the lectures.': 'فيديو ترويجي عمودي 9:16 مقتطع من المحاضرات.', '8 SCORM lectures with one consistent player, plus a promo video for the series.': '8 محاضرات SCORM بمشغّل موحّد، إضافة إلى فيديو ترويجي للسلسلة.',
    'Evatoc: one key, many possibilities': 'Evatoc: مفتاح واحد وإمكانات كثيرة', 'Evatoc · everolimus · via Marvel': 'Evatoc · إيفيروليموس · عبر Marvel',
    'Interactive e-detailer · 53 slides with a menu, tabs and pop-up references': 'مادة تفاعلية للمندوب · 53 شريحة بقائمة وتبويبات ومراجع منبثقة',
    'An interactive e-detailer for Evatoc (everolimus) that presents its different indications in one clear visit.': 'مادة تفاعلية للمندوب لـ Evatoc (إيفيروليموس) تعرض دواعي استعماله المختلفة في زيارة واحدة واضحة.',
    'The concept, the key visual and the design of every slide, with working navigation.': 'الفكرة والصورة الرئيسية وتصميم كل شريحة، مع تنقّل يعمل.',
    'One idea for the whole piece: one key that opens many doors, the way one medicine serves several indications.': 'فكرة واحدة للعمل كله: مفتاح واحد يفتح أبوابًا كثيرة، كما يخدم دواء واحد عدة دواعٍ.',
    'A menu bar and tabs on every slide, so the rep can jump straight to the section the doctor asks about.': 'شريط قائمة وتبويبات في كل شريحة، لينتقل المندوب مباشرة إلى القسم الذي يسأل عنه الطبيب.',
    'References and safety notes in pop-ups, so the slides stay clean and the sources are one tap away.': 'المراجع وملاحظات السلامة في نوافذ منبثقة، لتبقى الشرائح نظيفة والمصادر على بُعد لمسة.',
    'A 53-slide e-detailer that works like the original: the buttons, menu and pop-ups all work here.': 'مادة تفاعلية من 53 شريحة تعمل كالأصل: الأزرار والقائمة والنوافذ المنبثقة كلها تعمل هنا.',
    // playlists
    'Selected work, grouped like albums. Click any card to open it.': 'أعمال مختارة مجمّعة كالألبومات. اضغط على أي بطاقة لفتحها.', 'What do you want to see? A brand, a drug, a client or a type': 'ماذا تريد أن ترى؟ علامة أو دواء أو عميل أو نوع عمل',
    'Clear search': 'مسح البحث', 'Search a brand, drug, client or type': 'ابحث عن علامة أو دواء أو عميل',  'All': 'الكل', 'Featured': 'مختارات', 'eLearning (SCORM)': 'التعليم الإلكتروني (SCORM)', 'Motion & Video': 'الموشن والفيديو', 'Social Media': 'السوشيال ميديا', 'Emailers': 'الرسائل البريدية',
    "Brochures & Booklets": "البروشورات والكتيبات", "brochures & booklets": "البروشورات والكتيبات", "Flyers & Drop Cards": "الفلايرات وبطاقات المنتج", "flyers & drop cards": "الفلايرات وبطاقات المنتج", "Roll-ups": "الرول أب", "roll-ups": "الرول أب", "Banners & Pop-ups": "البانرات والبوب أب", "banners & pop-ups": "البانرات والبوب أب", "Invitations": "الدعوات", "invitations": "الدعوات", "Software used": "البرامج المستخدمة", "Generative AI": "الذكاء الاصطناعي التوليدي", "Hikma · via Anchor · consensus meeting": "Hikma · عبر Anchor · اجتماع إجماع علمي", "European Pharma · via Marvel · asthma and COPD": "European Pharma · عبر Marvel · الربو والانسداد الرئوي", "Zambon · via Marvel · Parkinson’s": "Zambon · عبر Marvel · باركنسون", "Marvel Group · A5 · dark and light versions": "Marvel Group · A5 · نسخة داكنة ونسخة فاتحة", "MedX · “Stay curious” · 12 months": "MedX · “Stay curious” · 12 شهرًا", "Areep · MAHER · MedVi · CodeLab · via Marvel": "Areep · MAHER · MedVi · CodeLab · عبر Marvel", "STADA · kids’ vitamins · via Marvel": "STADA · فيتامينات أطفال · عبر Marvel", 
    'Later pages are marked confidential.': 'الصفحات الأخيرة معلّمة بأنها سرية.',
    'presentations': 'العروض التقديمية', 'elearning (scorm)': 'التعليم الإلكتروني (SCORM)', 'e-detailers': 'المواد التفاعلية للمندوبين', 'motion & video': 'الموشن والفيديو', 'social media': 'السوشيال ميديا', 'emailers': 'الرسائل البريدية', 'print': 'المطبوعات',
    'Scroll left': 'تمرير لليسار', 'Scroll right': 'تمرير لليمين', 'Video': 'فيديو', 'Interactive': 'تفاعلي', 'Interactive course': 'دورة تفاعلية', 'Up next': 'التالي',
    'No results': 'لا توجد نتائج', 'Try a brand like Hikma or Ozempic, a client like Jamjoom, or a type like SCORM, brochure or video.': 'جرّب علامة مثل Hikma أو Ozempic، أو عميلًا مثل Jamjoom، أو نوعًا مثل SCORM أو بروشور أو فيديو.',
    '8 lectures': '8 محاضرات', '2 modules': 'وحدتان', 'Concept': 'فكرة',
    // card lines
    'MedX · pelargonium · head-to-head': 'MedX · بيلارجونيوم · مقارنة مباشرة', 'SPC · empagliflozin · clickable menu': 'SPC · إمباغليفلوزين · قائمة تفاعلية', 'SUN Pharma · via Anchor': 'SUN Pharma · عبر Anchor',
    'MedX · animated lecture deck': 'MedX · محاضرة متحركة', 'Kenzal · via MedX · Arabic': 'Kenzal · عبر MedX · بالعربية', 'Promanova · via MedX · Arabic': 'Promanova · عبر MedX · بالعربية',
    'Merz · Marcyrl · via Anchor · 8 interactive lectures': 'Merz · Marcyrl · عبر Anchor · 8 محاضرات تفاعلية', 'AstraZeneca · via Dr. Noura': 'AstraZeneca · عبر د. نورا',
    'Jamjoom Pharma · interactive course': 'Jamjoom Pharma · دورة تفاعلية', 'Novo Nordisk · via Dr. Noura · interactive': 'Novo Nordisk · عبر د. نورا · تفاعلي', 'Everolimus · via Marvel · interactive': 'إيفيروليموس · عبر Marvel · تفاعلي',
    'PPI · via MedX · interactive': 'PPI · عبر MedX · تفاعلي', 'Jamjoom Pharma · via Marvel · interactive': 'Jamjoom Pharma · عبر Marvel · تفاعلي', 'Hikma · via Anchor · interactive': 'Hikma · عبر Anchor · تفاعلي',
    'SPC · via MedX · interactive': 'SPC · عبر MedX · تفاعلي', 'Johnson & Johnson · via Dr. Noura · interactive': 'Johnson & Johnson · عبر د. نورا · تفاعلي',
    'Hikma · social media message sent to doctors on WhatsApp': 'Hikma · رسالة سوشيال ميديا أُرسلت للأطباء على واتساب', 'Menarini · via Marvel · 2 emailers × 2 designs': 'Menarini · عبر Marvel · رسالتان × تصميمان',
    'Joriver · via Marvel': 'Joriver · عبر Marvel', 'SAJA · via Marvel': 'SAJA · عبر Marvel', 'PPI · via MedX': 'PPI · عبر MedX', 'DentX · via MedX': 'DentX · عبر MedX',
    'Aesthetics conference · via Marvel': 'مؤتمر التجميل · عبر Marvel', 'SPC · via MedX': 'SPC · عبر MedX', 'MedX · aesthetics': 'MedX · تجميل', 'Macro · via Anchor': 'Macro · عبر Anchor',
    'Saudi government entity · via Experts Unit': 'جهة حكومية سعودية · عبر Experts Unit', 'Consulting company · Arabic & English': 'شركة استشارات · عربي وإنجليزي', 'Business proposal deck · KSA': 'عرض تجاري · السعودية',
    'Cardiology medical slide kit': 'عرض علمي لأمراض القلب', 'Oncology medical presentation': 'عرض طبي للأورام', 'Healthcare proposal deck · KSA': 'عرض تجاري للرعاية الصحية · السعودية', 'Consulting-style concept deck': 'عرض فكرة بأسلوب الاستشارات',
    'Jamjoom Pharma · SCORM course': 'Jamjoom Pharma · دورة SCORM', 'Tebzone · CME module': 'Tebzone · وحدة تعليم طبي مستمر', 'SPIMACO · eLearning module': 'SPIMACO · وحدة تعليم إلكتروني',
    'Jamjoom Pharma · Vitamin D module': 'Jamjoom Pharma · وحدة فيتامين د', 'Jamjoom Pharma · eLearning module': 'Jamjoom Pharma · وحدة تعليم إلكتروني', 'Aesthetic Pioneers · interactive': 'Aesthetic Pioneers · تفاعلي',
    'Interactive detail aid': 'مادة تفاعلية للمندوب', 'STADA · product video': 'STADA · فيديو منتج', 'Jamjoom Pharma · social video': 'Jamjoom Pharma · فيديو سوشيال', 'AIT · social video': 'AIT · فيديو سوشيال',
    'SAJA · campaign video': 'SAJA · فيديو حملة', 'Health-awareness social campaign': 'حملة توعية صحية على السوشيال', 'SPC · apixaban': 'SPC · أبيكسابان', 'Zambon · Parkinson’s': 'Zambon · باركنسون',
    'Pharco · dental pain': 'Pharco · ألم الأسنان', 'Detail card': 'بطاقة ترويجية', 'STADA · AR & EN': 'STADA · عربي وإنجليزي', 'Aesthetic product brochure': 'بروشور منتج تجميلي', 'Aesthetics dropcard': 'بطاقة منتج تجميلي',
    'Antifungal · medical flyer': 'مضاد فطريات · فلاير طبي', 'Women’s health flyer': 'فلاير صحة المرأة', 'Oncology · KSA': 'أورام · السعودية',
    // AI pieces
    'Detail aid': 'مادة ترويجية للمندوب', 'PPI · prostate cancer': 'PPI · سرطان البروستاتا', 'Drop card A5': 'بطاقة A5', 'Multi-specialty DA · freelance': 'مادة متعددة التخصصات · عمل حر',
    'Conference invitation': 'دعوة مؤتمر', 'Egyptian Center for Medical Sciences · Family Doctors’ Association': 'المركز المصري للعلوم الطبية · جمعية أطباء الأسرة', 'HTML emailers': 'رسائل بريدية HTML',
    'Menarini · two emailers, two directions': 'Menarini · رسالتان واتجاهان', 'Training deck': 'عرض تدريبي', 'Hikma · major depressive disorder': 'Hikma · الاكتئاب الجسيم', 'Slide kit': 'عرض علمي',
    'Herbal cough syrup': 'شراب سعال عشبي', 'Conference booklet': 'كتيّب مؤتمر', 'Dental conference · Upper Egypt': 'مؤتمر أسنان · صعيد مصر', 'Roll-up 120 × 200 cm': 'رول أب 120 × 200 سم',
    'PPI · anaesthesia': 'PPI · التخدير', 'Snapchat growth plan': 'خطة نمو على سناب شات', 'Save the date': 'احفظ الموعد', 'Hikma · Alexandria': 'Hikma · الإسكندرية', 'SCORM eLearning': 'تعليم إلكتروني SCORM',
    'SPC · empagliflozin': 'SPC · إمباغليفلوزين', 'Consensus statements deck': 'عرض بيانات الإجماع', 'Advisory board deck': 'عرض مجلس استشاري', 'L\'Oréal Dermatological Beauty · via Anchor': 'L\'Oréal Dermatological Beauty · عبر Anchor',
    'Brochure': 'بروشور', 'Aesthetic Pioneers · hair care': 'Aesthetic Pioneers · العناية بالشعر', 'PPI · tofacitinib': 'PPI · توفاسيتينيب', 'Flyer': 'فلاير', 'Marketing deck': 'عرض تسويقي',
    'Concept animation': 'أنيميشن فكرة', 'Product video': 'فيديو منتج', 'Ramadan reels': 'ريلز رمضان', 'SAJA · Ramadan campaign': 'SAJA · حملة رمضان', 'Social reels': 'ريلز سوشيال', 'Promo video': 'فيديو ترويجي',
    'Generated the patient characters with AI and upscaled them with Magnific.': 'ولّدت شخصيات المرضى بالذكاء الاصطناعي ورفعت جودتها بـ Magnific.',
    'The cover concept and the detail aid are my own design.': 'فكرة الغلاف وتصميم المادة كلها من عملي.',
    'Claude structured the content and built the charts from the trial data.': 'نظّم Claude المحتوى وبنى الرسوم البيانية من بيانات الدراسة.', 'I directed the design and reviewed every slide.': 'وجّهت التصميم وراجعت كل شريحة.',
    'Generated the product setting, background and hero scene with ChatGPT.': 'ولّدت بيئة المنتج والخلفية والمشهد الرئيسي على ChatGPT.', 'Upscaled the key visuals with Magnific for print.': 'رفعت جودة الصور الرئيسية بـ Magnific للطباعة.',
    'Designed the full detail aid around the clinical content.': 'صمّمت المادة كاملة حول المحتوى السريري.', 'Generated the hero scene and product setting with ChatGPT.': 'ولّدت المشهد الرئيسي وبيئة المنتج على ChatGPT.',
    'Upscaled the key visual with Magnific for print.': 'رفعت جودة الصورة الرئيسية بـ Magnific للطباعة.', 'Designed the two-sided A5 drop card for print.': 'صمّمت البطاقة A5 بوجهين للطباعة.',
    'Generated the patient and HCP characters with ChatGPT to match the brand’s warm look.': 'ولّدت شخصيات المرضى والأطباء على ChatGPT لتناسب الطابع الدافئ للعلامة.',
    'Designed the full interactive detail aid. Its buttons work here: click them to move between sections.': 'صمّمت المادة التفاعلية كاملة. أزرارها تعمل هنا: اضغط عليها للتنقل بين الأقسام.',
    'Labelled every AI image on the slides, as pharma review requires.': 'وسمت كل صورة مولّدة بالذكاء الاصطناعي على الشرائح كما تتطلب المراجعة الدوائية.',
    'Generated the key visual and backgrounds with AI.': 'ولّدت الصورة الرئيسية والخلفيات بالذكاء الاصطناعي.', 'Claude built the invitation in HTML and laid out the speaker pages.': 'بنى Claude الدعوة بـ HTML ونسّق صفحات المتحدثين.',
    'Exported as print-ready PDFs in English and Arabic.': 'صُدّرت كملفات PDF جاهزة للطباعة بالإنجليزية والعربية.', 'Claude coded the emailers and built the charts from the data.': 'كتب Claude كود الرسائل البريدية وبنى الرسوم البيانية من البيانات.',
    'Generated the product visuals and backgrounds with AI.': 'ولّدت صور المنتج والخلفيات بالذكاء الاصطناعي.', 'Delivered two design directions for each emailer.': 'سلّمت اتجاهين تصميميين لكل رسالة.',
    'Claude organised the training flow and built the charts and infographics.': 'نظّم Claude تسلسل التدريب وبنى الرسوم البيانية والإنفوجرافيك.', 'Generated the people, product and background visuals with ChatGPT.': 'ولّدت صور الأشخاص والمنتج والخلفيات على ChatGPT.',
    'I directed the look in the Hikma brand and reviewed every slide.': 'وجّهت الشكل وفق هوية Hikma وراجعت كل شريحة.', 'Generated the product scenes and botanical elements with ChatGPT.': 'ولّدت مشاهد المنتج والعناصر النباتية على ChatGPT.',
    'Composited the real packshots into the scenes and matched light and colour.': 'دمجت صور العبوات الحقيقية في المشاهد وطابقت الإضاءة والألوان.', 'Built the comparison slides in PowerPoint.': 'بنيت شرائح المقارنة على PowerPoint.',
    'Generated the backgrounds and visual elements with AI.': 'ولّدت الخلفيات والعناصر البصرية بالذكاء الاصطناعي.', 'Designed the booklet, speaker pages and sponsor pages.': 'صمّمت الكتيّب وصفحات المتحدثين والرعاة.',
    'Generated the patient scene with AI.': 'ولّدت مشهد المريض بالذكاء الاصطناعي.', 'Claude structured the content and the dosing chart.': 'نظّم Claude المحتوى وجدول الجرعات.', 'Prepared the large-format print file.': 'جهّزت ملف الطباعة بالمقاس الكبير.',
    'Generated the product hero visual with ChatGPT.': 'ولّدت الصورة الرئيسية للمنتج على ChatGPT.', 'Claude structured the plan and built the charts and KPI layouts.': 'نظّم Claude الخطة وبنى الرسوم البيانية ولوحات المؤشرات.',
    'Delivered in Arabic for the client’s team.': 'سُلّم بالعربية لفريق العميل.', 'Generated the key visual with AI.': 'ولّدت الصورة الرئيسية بالذكاء الاصطناعي.',
    'Claude built the design in HTML and exported it for print and messaging.': 'بنى Claude التصميم بـ HTML وصدّره للطباعة والرسائل.',
    'Claude built the course inside Articulate Storyline 360 through an MCP connection, from my storyboard and content.': 'بنى Claude الدورة داخل Articulate Storyline 360 عبر اتصال MCP، من السيناريو والمحتوى الذي أعددته.',
    'Claude structured the science into sections and built the charts from the study data.': 'نظّم Claude المحتوى العلمي في أقسام وبنى الرسوم البيانية من بيانات الدراسة.',
    'Plays here as published: the buttons, menu, animations and navigation all work.': 'تعمل هنا كما نُشرت: الأزرار والقائمة والحركة والتنقل كلها تعمل.',
    'Generated the key visual of the patient and the protective shield with ChatGPT, upscaled with Magnific.': 'ولّدت الصورة الرئيسية للمريض والدرع الواقي على ChatGPT ورفعت جودتها بـ Magnific.',
    'Claude applied the medical review comments and edits under my direction.': 'نفّذ Claude ملاحظات المراجعة الطبية والتعديلات تحت توجيهي.', 'I designed the detail aid and reviewed every slide.': 'صمّمت المادة وراجعت كل شريحة.',
    'Generated the visuals with ChatGPT and upscaled them with Magnific.': 'ولّدت الصور على ChatGPT ورفعت جودتها بـ Magnific.', 'Claude structured the trial data into charts and tables.': 'نظّم Claude بيانات الدراسة في رسوم بيانية وجداول.',
    'Claude built and finished the slides under my direction. Its buttons work here.': 'بنى Claude الشرائح وأنهاها تحت توجيهي. أزرارها تعمل هنا.', 'Generated the visuals with ChatGPT.': 'ولّدت الصور على ChatGPT.',
    'Claude structured the consensus statements into clear sections.': 'نظّم Claude بيانات الإجماع في أقسام واضحة.', 'Claude built and finished the slides under my direction.': 'بنى Claude الشرائح وأنهاها تحت توجيهي.',
    'Generated the key visual with ChatGPT and upscaled it with Magnific.': 'ولّدت الصورة الرئيسية على ChatGPT ورفعت جودتها بـ Magnific.', 'Claude structured the advisory board questions and agenda.': 'نظّم Claude أسئلة المجلس الاستشاري وجدول أعماله.',
    'Claude built and finished the Q&A slides under my direction.': 'بنى Claude شرائح الأسئلة والأجوبة وأنهاها تحت توجيهي.', 'Generated the model and product scenes with ChatGPT.': 'ولّدت مشاهد العارضة والمنتج على ChatGPT.',
    'Upscaled the visuals with Magnific for print.': 'رفعت جودة الصور بـ Magnific للطباعة.', 'Designed the brochure around the science of the formula.': 'صمّمت البروشور حول علم التركيبة.',
    'Designed the brochure around the hair-loss science.': 'صمّمت البروشور حول علم تساقط الشعر.', 'Generated the patient key visual with ChatGPT and upscaled it with Magnific.': 'ولّدت الصورة الرئيسية للمريض على ChatGPT ورفعت جودتها بـ Magnific.',
    'Designed the interactive detail aid. Its buttons work here.': 'صمّمت المادة التفاعلية. أزرارها تعمل هنا.', 'Designed the two-sided flyer.': 'صمّمت الفلاير بوجهين.',
    'Generated the people and product visuals with ChatGPT.': 'ولّدت صور الأشخاص والمنتج على ChatGPT.', 'Claude structured the bundles and pricing tables.': 'نظّم Claude الباقات وجداول الأسعار.',
    'Claude built and finished the deck in Arabic under my direction.': 'بنى Claude العرض بالعربية وأنهاه تحت توجيهي.', 'Generated the concept scenes and the family shots with AI image and video tools.': 'ولّدت مشاهد الفكرة ولقطات العائلة بأدوات الصور والفيديو بالذكاء الاصطناعي.',
    'Edited the AI footage into the final concept film.': 'حرّرت اللقطات المولّدة في فيلم الفكرة النهائي.', 'Generated the concept scenes with AI image and video tools.': 'ولّدت مشاهد الفكرة بأدوات الصور والفيديو بالذكاء الاصطناعي.',
    'Generated the scenes with AI image and video tools.': 'ولّدت المشاهد بأدوات الصور والفيديو بالذكاء الاصطناعي.', 'Edited them into the product film.': 'حرّرتها في فيلم المنتج.',
    'Generated the stills with Magnific and animated them into video with Veo 3.': 'ولّدت الصور الثابتة على Magnific وحرّكتها إلى فيديو بـ Veo 3.', 'Edited three Ramadan reels for social media.': 'حرّرت ثلاث ريلز رمضانية للسوشيال ميديا.',
    'Generated the scenes and characters with AI.': 'ولّدت المشاهد والشخصيات بالذكاء الاصطناعي.', 'Edited them into a series of reels for social media.': 'حرّرتها في سلسلة ريلز للسوشيال ميديا.',
    'Claude wrote the code that builds and animates the 9:16 promo video.': 'كتب Claude الكود الذي يبني الفيديو الترويجي 9:16 ويحرّكه.', 'Cut the speaker lectures into one course promo.': 'قطّعت محاضرات المتحدثين في فيديو ترويجي واحد للدورة.',
    // viewer
    'File version': 'نسخة الملف',
    'Project viewer': 'عارض المشاريع', 'Close': 'إغلاق', 'Previous page': 'الصفحة السابقة', 'Next page': 'الصفحة التالية', 'Previous image': 'الصورة السابقة', 'Next image': 'الصورة التالية', 'Project preview': 'معاينة المشروع',
    'Click the buttons inside the file: they work like the original. Later pages are marked confidential.': 'اضغط على الأزرار داخل الملف: تعمل كالأصل. الصفحات اللاحقة مُعلَّمة بأنها سرية.',
    'Interactive course: click, play and navigate as a learner would.': 'دورة تفاعلية: اضغط وشغّل وتنقّل كما يفعل المتعلّم.',
    'Interactive course: click, play and navigate as a learner would. The preview stops after the first 15 slides; the rest is the client’s confidential content.': 'دورة تفاعلية: اضغط وشغّل وتنقّل كما يفعل المتعلّم. تتوقف المعاينة بعد أول 15 شريحة، والباقي محتوى سري للعميل.',
    'Loading the full file…': 'جارٍ تحميل الملف كاملًا…', 'The file could not load here.': 'تعذّر تحميل الملف هنا.', 'Open it in a new tab': 'افتحه في تبويب جديد', 'The rest of this file is not public.': 'باقي هذا الملف غير متاح للعامة.',
    'CONFIDENTIAL': 'سري', 'Playable course': 'دورة قابلة للتشغيل', 'View full project ↗': 'عرض المشروع كاملًا ↗',
    // services
    'Social media design for medical and healthcare brands.': 'تصميم سوشيال ميديا للعلامات الطبية والصحية.', 'AI design system · proposal': 'نظام تصميم بالذكاء الاصطناعي · عرض', 'In beta': 'نسخة تجريبية',
    'Every post, designed three ways. Send your content file. Within 24 hours you get three finished design directions for every post, ready to choose from.': 'كل منشور بثلاثة تصاميم. أرسل ملف المحتوى، وخلال 24 ساعة تستلم ثلاثة اتجاهات تصميم جاهزة لكل منشور لتختار منها.',
    'See the service': 'تعرّف على الخدمة', 'Concept designs · not client work': 'تصاميم فكرة · ليست أعمالًا لعملاء', 'Back to Services': 'العودة إلى الخدمات', 'AI DESIGN SYSTEM · PROPOSAL': 'نظام تصميم بالذكاء الاصطناعي · عرض',
    'Every post, designed three ways.': 'كل منشور بثلاثة تصاميم.', 'Send your content file. Within 24 hours you get three finished design directions for every post, ready to choose from.': 'أرسل ملف المحتوى، وخلال 24 ساعة تستلم ثلاثة اتجاهات تصميم جاهزة لكل منشور لتختار منها.',
    'HOW IT WORKS': 'كيف تعمل الخدمة', 'FROM YOUR CONTENT FILE': 'من ملف المحتوى', 'TO POSTS YOU CAN PUBLISH': 'إلى منشورات جاهزة للنشر', 'You send': 'ترسل',
    'the final text of your posts, your logo, your brand name and the sizes you need (feed 4:5, story 9:16 or square).': 'النص النهائي لمنشوراتك وشعارك واسم علامتك والمقاسات المطلوبة (منشور 4:5 أو ستوري 9:16 أو مربع).',
    'We design every post three ways': 'نصمّم كل منشور بثلاث طرق', 'Continue, Proven and Fresh.': 'الامتداد، والمُجرَّب، والجديد.', 'A creative director checks every design': 'مدير إبداعي يراجع كل تصميم',
    'Arabic and English type, spelling, logo and layout.': 'الخطوط العربية والإنجليزية والإملاء والشعار والتخطيط.', 'You choose one direction per post': 'تختار اتجاهًا واحدًا لكل منشور', 'and we deliver it ready to publish.': 'ونسلّمه جاهزًا للنشر.',
    'The system draws on a library of leading Saudi and Gulf health brands.': 'يعتمد النظام على مكتبة من أبرز العلامات الصحية في السعودية والخليج.', 'Saudi and Gulf brand accounts': 'حساب لعلامات سعودية وخليجية', 'posts studied': 'منشور مدروس', 'tested styles': 'أسلوب مُجرَّب',
    'THE THREE DIRECTIONS': 'الاتجاهات الثلاثة', 'ONE POST,': 'منشور واحد،', 'THREE DIRECTIONS': 'ثلاثة اتجاهات', 'Continue': 'الامتداد', 'Proven': 'المُجرَّب', 'Fresh': 'الجديد',
    'Your brand’s own look, refined. Your colours, type and the way your feed already speaks, in a new composition.': 'شكل علامتك نفسه بصورة أرقى: ألوانك وخطوطك وأسلوب حسابك، في تكوين جديد.',
    'What works best for this kind of post in your field, learned from the strongest brands in your sector.': 'ما ينجح أكثر لهذا النوع من المنشورات في مجالك، مستخلص من أقوى العلامات في قطاعك.',
    'A strong style from outside your field, new to your audience, so the post stands out in the feed.': 'أسلوب قوي من خارج مجالك، جديد على جمهورك، ليبرز المنشور.', 'Your words, logo and colours stay the same in all three.': 'كلماتك وشعارك وألوانك ثابتة في الاتجاهات الثلاثة.',
    'EVA Pharma · World Diabetes Day · concept design': 'EVA Pharma · اليوم العالمي للسكري · تصميم فكرة', 'CAMPAIGNS': 'الحملات', 'ONE CAMPAIGN,': 'حملة واحدة،', 'ONE LOOK': 'هوية واحدة',
    'Each direction runs through the whole campaign. The same palette, type and light on every post, with a new composition each time.': 'كل اتجاه يمتد عبر الحملة كلها: الألوان والخطوط والإضاءة نفسها في كل منشور، بتكوين جديد في كل مرة.',
    'EVA Pharma · World Diabetes Day · Proven direction': 'EVA Pharma · اليوم العالمي للسكري · الاتجاه المُجرَّب', 'PRICE AND DELIVERY': 'السعر والتسليم', 'SIMPLE PRICING,': 'سعر بسيط،', 'FAST DELIVERY': 'تسليم سريع',
    'per post': 'للمنشور', 'Every post comes in three directions. You pick one. A campaign of 10 posts is $50.': 'كل منشور بثلاثة اتجاهات تختار منها واحدًا. حملة من 10 منشورات بـ 50 دولارًا.',
    'per page for carousels': 'للصفحة في منشورات الكاروسيل', 'Carousels of 3 pages or more are $4 a page instead of $5.': 'منشورات الكاروسيل من 3 صفحات أو أكثر بـ 4 دولارات للصفحة بدلًا من 5.',
    'for every 10 posts': 'لكل 10 منشورات', 'Your designs arrive within 24 hours of your content file, for every 10 posts.': 'تصلك التصاميم خلال 24 ساعة من استلام ملف المحتوى، لكل 10 منشورات.',
    'What you receive for each chosen design': 'ما تستلمه لكل تصميم تختاره', 'A high-quality file, ready to publish at the platform’s size.': 'ملف عالي الجودة جاهز للنشر بمقاس المنصة.',
    'A simple layered PSD, so you can edit the text or swap the logo yourself.': 'ملف PSD بطبقات بسيطة لتعدّل النص أو تغيّر الشعار بنفسك.', 'One revision per design': 'تعديل واحد لكل تصميم',
    'One round of comments on style: change the look, or change one element (for example, a man instead of a woman).': 'جولة ملاحظات واحدة على الأسلوب: تغيير الشكل، أو تغيير عنصر واحد (مثل رجل بدلًا من امرأة).',
    'The idea of the post stays as sent. Changing the idea counts as a new design at $5.': 'تبقى فكرة المنشور كما أُرسلت، وتغيير الفكرة يُحسب تصميمًا جديدًا بـ 5 دولارات.',
    'Beta prices': 'أسعار النسخة التجريبية', 'These prices hold until 31 December 2026, while Gulf Social Studio is in beta.': 'تسري هذه الأسعار حتى 31 ديسمبر 2026 خلال الفترة التجريبية لـ Gulf Social Studio.',
    'All examples are concept designs made with the system for well-known Gulf brands. They were not commissioned by these brands.': 'كل الأمثلة تصاميم فكرة نُفّذت بالنظام لعلامات خليجية معروفة، ولم تطلبها هذه العلامات.',
    'Ready when you are': 'جاهز متى كنت جاهزًا', 'Send me your brand and your posts': 'أرسل لي علامتك ومنشوراتك',
    'One short form: the brand, the posts and their words, your logo and pack photos. I reply on WhatsApp or by email.': 'نموذج قصير واحد: العلامة والمنشورات ونصوصها وشعارك وصور العبوات. أرد عليك عبر واتساب أو البريد.',
    'Use this service': 'اطلب الخدمة', 'Or email': 'أو راسلني على', '· WhatsApp': '· واتساب', '· Prefer a file?': '· تفضّل ملفًا؟', 'Download the PDF (1.5 MB)': 'حمّل ملف PDF (1.5 ميجابايت)', 'Back to the proposal': 'العودة إلى العرض',
    'Tell me about the brand and the posts. Fields marked * are needed; the rest helps. Your files go only to my own Google Drive.': 'أخبرني عن العلامة والمنشورات. الحقول المعلَّمة بـ * مطلوبة، والباقي يساعد. ملفاتك تُحفظ في Google Drive الخاص بي فقط.',
    'Leave this empty': 'اترك هذا الحقل فارغًا', 'You': 'بياناتك', 'Name': 'الاسم', 'WhatsApp number': 'رقم واتساب', 'Country code': 'رمز الدولة', 'The brand': 'العلامة', 'Brand name': 'اسم العلامة',
    'Product name': 'اسم المنتج', 'if the posts are about one product': 'إذا كانت المنشورات عن منتج واحد', 'Instagram link': 'رابط إنستجرام', 'Website link': 'رابط الموقع', 'The campaign': 'الحملة',
    'Campaign type (tick all that apply)': 'نوع الحملة (اختر كل ما ينطبق)', 'Awareness': 'توعية', 'Product launch': 'إطلاق منتج', 'Offer': 'عرض', 'Event or webinar': 'فعالية أو ندوة إلكترونية', 'Occasion': 'مناسبة', 'Other': 'أخرى',
    'Which other type?': 'ما النوع الآخر؟', 'Number of posts': 'عدد المنشورات', 'Deadline': 'الموعد النهائي', 'Language': 'اللغة', 'Choose…': 'اختر…', 'Arabic': 'العربية', 'English': 'الإنجليزية', 'Arabic and English': 'العربية والإنجليزية',
    'Sizes': 'المقاسات', 'Feed 4:5': 'منشور 4:5', 'Story 9:16': 'ستوري 9:16', 'Square 1:1': 'مربع 1:1', 'The content': 'المحتوى', 'The posts and their words, in one Excel file': 'المنشورات ونصوصها في ملف Excel واحد',
    '(one row per post)': '(صف لكل منشور)', 'Download the template (.xlsx)': 'حمّل القالب (.xlsx)', 'See a filled one': 'شاهد نموذجًا مكتملًا', 'Notes': 'ملاحظات',
    'anything that helps: the idea, what to avoid, links to posts you like': 'أي شيء يساعد: الفكرة، وما يجب تجنّبه، وروابط منشورات تعجبك', 'Or record a voice note': 'أو سجّل رسالة صوتية', '● Record': '● تسجيل', '■ Stop': '■ إيقاف', 'Delete': 'حذف',
    'Files': 'الملفات', 'Logo': 'الشعار', 'Pack photos': 'صور العبوات', 'Other files': 'ملفات أخرى', 'Up to 25 MB a file.': 'حتى 25 ميجابايت للملف.', 'Send request': 'إرسال الطلب', 'Received': 'تم الاستلام',
    'Thank you. Your request is with me.': 'شكرًا لك. وصلني طلبك.', 'I’ll reply on WhatsApp or by email, usually within a day. If anything is missing, I’ll ask there.': 'سأرد عبر واتساب أو البريد، غالبًا خلال يوم. وإذا نقص شيء فسأسألك هناك.',
    'Please fill the fields marked *.': 'يرجى تعبئة الحقول المعلَّمة بـ *.', 'Please check the email address.': 'يرجى التحقق من البريد الإلكتروني.', 'Sending…': 'جارٍ الإرسال…', 'Sending files…': 'جارٍ إرسال الملفات…',
    'Something went wrong.': 'حدث خطأ ما.', 'The microphone was not allowed. You can type your notes instead.': 'لم يُسمح باستخدام الميكروفون. يمكنك كتابة ملاحظاتك بدلًا من ذلك.',
    'Voice notes are not available in this browser; please type your notes.': 'الرسائل الصوتية غير متاحة في هذا المتصفح، يرجى كتابة ملاحظاتك.',
    'Example designs': 'أمثلة على التصاميم',
    'Full file': 'الملف كاملًا', 'Menu': 'القائمة', 'Gulf Social Studio · Medical': 'Gulf Social Studio‏ · طبي', 'LinkedIn': 'لينكدإن', 'Behance': 'بيهانس', 'Workflow steps used': 'خطوات العمل المستخدمة', 'E-detailer': 'مادة تفاعلية', 'Reel': 'ريلز', 'Slides': 'شرائح', 'Promo': 'ترويجي', 'Egyptian Center for Medical Sciences': 'المركز المصري للعلوم الطبية',
    // presentations service
    "Social media and presentation design for medical and healthcare brands.": "تصميم سوشيال ميديا وعروض تقديمية للعلامات الطبية والصحية.", "Gulf Deck Studio · Medical": "Gulf Deck Studio‏ · طبي", "PowerPoint decks · Gulf Deck Studio, every deck designed slide by slide.": "عروض PowerPoint من Gulf Deck Studio، كل عرض يُصمَّم شريحة بشريحة.", "See the proposal": "شاهد العرض", "Medical decks, designed slide by slide.": "عروض طبية تُصمَّم شريحة بشريحة.", "Send your content file. Within 24 hours you get your first slides in two styles. Pick one, and the whole deck follows within another 24 hours.": "أرسل ملف المحتوى، وخلال 24 ساعة تستلم أول الشرائح بأسلوبين. اختر واحدًا، ويصلك العرض كاملًا خلال 24 ساعة أخرى.", "TO A DECK YOU CAN PRESENT": "إلى عرض جاهز للتقديم", "your deck, Word file or PDF, your logo, and the number of slides. Add your company template or a deck whose style you like, if you have one.": "عرضك أو ملف Word أو PDF، وشعارك، وعدد الشرائح. وأضف قالب شركتك أو عرضًا يعجبك أسلوبه إن وُجد.", "Your sample in 24 hours": "العيّنة خلال 24 ساعة", "the first 6 slides of your deck, designed in 2 styles. If you sent your own style, we design in it.": "أول 6 شرائح من عرضك مصمَّمة بأسلوبين. وإذا أرسلت أسلوبك الخاص فسنصمّم به.", "You pick one style": "تختار أسلوبًا واحدًا", "and leave a note if you like.": "وتترك ملاحظة إن أحببت.", "Your full deck in another 24 hours": "العرض كاملًا خلال 24 ساعة أخرى", "every slide designed in the style you picked, ready to present.": "كل شريحة مصمَّمة بالأسلوب الذي اخترته، جاهزة للتقديم.", "Every word, figure and reference stays exactly as you send it. We never cut, rephrase or reorder your text; we only split it across slides.": "كل كلمة ورقم ومرجع يبقى كما أرسلته تمامًا. لا نحذف نصك ولا نعيد صياغته ولا نغيّر ترتيبه، بل نوزّعه على الشرائح فقط.", "Arabic or English": "بالعربية أو الإنجليزية", "Editable PowerPoint": "ملف PowerPoint قابل للتعديل", "YOUR SAMPLE": "العيّنة", "ONE DECK,": "عرض واحد،", "TWO STYLES": "بأسلوبين", "Your first 6 slides arrive in two styles from our library, chosen for your content. You pick one, and the rest of the deck follows in it.": "تصلك أول 6 شرائح بأسلوبين من مكتبتنا نختارهما بما يناسب محتواك. تختار واحدًا، ويكتمل باقي العرض به.", "Style 6 · Cosmetics showcase": "الأسلوب 6 · عرض مستحضرات التجميل", "Style 10 · Mashrabiya night": "الأسلوب 10 · ليل المشربية", "Previous slide": "الشريحة السابقة", "Next slide": "الشريحة التالية", "Slide, full size": "الشريحة بالحجم الكامل", "Have your own template, or a deck whose style you like? We design in that instead.": "لديك قالب خاص أو عرض يعجبك أسلوبه؟ نصمّم به بدلًا من ذلك.", "La Roche-Posay · Anthelios pharmacist training · concept design": "La Roche-Posay · تدريب الصيادلة على Anthelios · تصميم فكرة", "RANGE": "التنوّع", "MADE FOR": "مصمَّمة", "EVERY AUDIENCE": "لكل جمهور", "Doctors, pharmacists and the public. Training, product and awareness decks, in English or Arabic.": "للأطباء والصيادلة والجمهور: عروض تدريب ومنتجات وتوعية، بالإنجليزية أو العربية.", "Doctors": "الأطباء", "Pharmacists": "الصيادلة", "The public": "الجمهور", "GSK · Adult asthma in primary care": "GSK · الربو لدى البالغين في الرعاية الأولية", "La Roche-Posay · Anthelios training": "La Roche-Posay · تدريب Anthelios", "Miqyas · Hypertension awareness campaign, Arabic": "مقياس · حملة توعية بارتفاع ضغط الدم، بالعربية", "BEFORE AND AFTER": "قبل وبعد", "FROM YOUR FILE": "من ملفك", "TO YOUR DECK": "إلى عرضك", "Left: the slide as it came in the content file. Right: the same words and figures, designed.": "على اليسار: الشريحة كما وصلت في ملف المحتوى. على اليمين: الكلمات والأرقام نفسها بعد التصميم.", "Why sun protection matters · La Roche-Posay": "أهمية الحماية من الشمس · La Roche-Posay", "SYGMA 1 results · GSK": "نتائج دراسة SYGMA 1‏ · GSK", "Campaign model · Miqyas": "نموذج الحملة · مقياس", "Before · Content file": "قبل · ملف المحتوى", "After": "بعد", "Drag to compare before and after": "اسحب للمقارنة بين قبل وبعد", "Open both full size": "افتح الشريحتين بالحجم الكامل", "WHY GULF DECK STUDIO": "لماذا GULF DECK STUDIO", "A DESIGNER’S WORK,": "عمل مصمم،", "MADE WITH AI": "بمساعدة الذكاء الاصطناعي", "Professional slide design, planned the way a real designer works. AI only makes it faster and more affordable.": "تصميم شرائح احترافي مخطَّط كما يعمل المصمم الحقيقي، والذكاء الاصطناعي يجعله أسرع وأقل تكلفة فقط.", "Not an AI slide.": "ليست شريحة من الذكاء الاصطناعي.", "Every slide follows the basics of good design, in a style made for your brand, and is checked by a creative director. You get an editable PowerPoint, not pictures of slides.": "كل شريحة تتبع أسس التصميم الجيد بأسلوب يناسب علامتك، ويراجعها مدير إبداعي. تستلم ملف PowerPoint قابلًا للتعديل، لا صورًا للشرائح.", "Your content, exactly as sent.": "محتواك كما أرسلته تمامًا.", "Your words and figures stay as you sent them, in Arabic or English.": "كلماتك وأرقامك تبقى كما أرسلتها، بالعربية أو الإنجليزية.", "Fast and affordable.": "سريع وبتكلفة مناسبة.", "Your first slides in 24 hours, the full deck 24 hours after you choose a style. Use it for big presentations and save; use it for routine ones and the cost stays small.": "أول الشرائح خلال 24 ساعة، والعرض كاملًا بعد 24 ساعة من اختيارك للأسلوب. استخدمه للعروض الكبيرة فتوفّر، وللعروض اليومية فتبقى التكلفة صغيرة.", "Every deck, not just the big pitch.": "كل العروض، لا العرض الكبير وحده.", "Usually only the most important presentations get a designer, and the rest go out plain. At $3 a slide, even routine decks look strong and on-brand.": "عادةً لا يحصل على مصمم إلا أهم العروض، ويخرج الباقي بلا تصميم. بـ 3 دولارات للشريحة تظهر حتى العروض اليومية قوية ومتوافقة مع هويتك.", "per slide": "للشريحة", "24 h": "24 ساعة", "A deck of 20 slides is $60.": "عرض من 20 شريحة بـ 60 دولارًا.", "your sample": "العيّنة", "The first 6 slides of your deck, in 2 styles.": "أول 6 شرائح من عرضك بأسلوبين.", "the rest": "باقي العرض", "The rest of the deck, within 24 hours of your pick.": "باقي العرض خلال 24 ساعة من اختيارك.", "Style": "الأسلوب", "Your template or deck, or 2 styles from our library.": "قالبك أو عرضك، أو أسلوبان من مكتبتنا.", "You receive": "ما تستلمه", "Editable PowerPoint (PPTX)": "ملف PowerPoint قابل للتعديل (PPTX)", "PDF of the deck": "نسخة PDF من العرض", "Changes": "التعديلات", "1 round of comments on the whole deck": "جولة ملاحظات واحدة على العرض كله", "New or fully redesigned slide: $3": "شريحة جديدة أو إعادة تصميم كاملة: 3 دولارات", "These prices hold until 31 December 2026, while Gulf Deck Studio is in beta.": "تسري هذه الأسعار حتى 31 ديسمبر 2026 خلال الفترة التجريبية لـ Gulf Deck Studio.", "All examples are concept designs made with the system. They were not commissioned by the brands shown.": "كل الأمثلة تصاميم فكرة نُفّذت بالنظام، ولم تطلبها العلامات الظاهرة.", "Send me your content and your logo": "أرسل لي المحتوى والشعار", "One short form: your content file, your logo, the number of slides, and your template if you have one. I reply on WhatsApp or by email.": "نموذج قصير واحد: ملف المحتوى وشعارك وعدد الشرائح وقالبك إن وُجد. أرد عليك عبر واتساب أو البريد.", "Choose the service, then tell me what you need. Fields marked * are needed; the rest helps. Your files go only to my own Google Drive.": "اختر الخدمة ثم أخبرني بما تحتاجه. الحقول المعلَّمة بـ * مطلوبة، والباقي يساعد. ملفاتك تُحفظ في Google Drive الخاص بي فقط.", "The service": "الخدمة", "Social media posts": "منشورات سوشيال ميديا", "Presentations (PowerPoint)": "عروض تقديمية (PowerPoint)", "if the deck is about one product": "إذا كان العرض عن منتج واحد", "The deck": "العرض", "Number of slides": "عدد الشرائح", "2 styles from your library": "أسلوبان من مكتبتك", "My template or a deck I like": "قالبي أو عرض يعجبني", "Your content": "المحتوى", "your deck, Word file or PDF": "عرضك أو ملف Word أو PDF", "Your template, or a deck whose style you like": "قالبك أو عرض يعجبك أسلوبه", "optional: only if you want its style": "اختياري: فقط إذا أردت أسلوبه", "anything that helps: who the deck is for, what to avoid, links to decks you like": "أي شيء يساعد: لمن العرض، وما يجب تجنّبه، وروابط عروض تعجبك", "if your products are in the deck": "إذا كانت منتجاتك في العرض",
    // clients, contact, footer
    'Companies I’ve designed for': 'شركات صمّمت لها', 'Previous clients': 'العملاء السابقون', 'Next clients': 'العملاء التاليون', 'Filter by client': 'تصفية حسب العميل',
    'Open to full-time remote roles, freelance projects and relocation': 'متاح لوظائف بدوام كامل عن بُعد، ومشاريع حرة، والانتقال للعمل في بلد آخر', 'Email': 'البريد الإلكتروني', 'WhatsApp': 'واتساب',
    'Kerollos Magdy Megalaa · Designed & built in the Spotify spirit': 'Kerollos Magdy Megalaa · صُمّم وبُني بروح سبوتيفاي'
  };

  var lc = {}; Object.keys(D).forEach(function (k) { lc[k] = D[k]; });
  function cnt(n, one, two, few, many) { n = +n; return n === 1 ? one : n === 2 ? two : n <= 10 ? n + ' ' + few : n + ' ' + many; }
  function plural(n, one, few, many) { n = +n; return n === 2 ? null : (n >= 3 && n <= 10 ? few : (n === 1 ? one : many)); }
  var R = [
    [/^Download the PDF \(([\d.]+) MB\)$/, function (m, s) { return 'حمّل ملف PDF (' + s + ' ميجابايت)'; }],
    [/^(\d+) slides$/, function (m, n) { return cnt(n, 'شريحة', 'شريحتان', 'شرائح', 'شريحة'); }],
    [/^(\d+) pages$/, function (m, n) { return cnt(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'); }],
    [/^(\d+) videos$/, function (m, n) { return cnt(n, 'فيديو واحد', 'مقطعا فيديو', 'مقاطع فيديو', 'مقطع فيديو'); }],
    [/^(\d+) results? for “(.*)”$/, function (m, n, t) { return cnt(n, 'نتيجة واحدة', 'نتيجتان', 'نتائج', 'نتيجة') + ' لـ «' + t + '»'; }],
    [/^(\d+) projects$/, function (m, n) { return cnt(n, 'مشروع واحد', 'مشروعان', 'مشاريع', 'مشروعًا'); }],
    [/^(.*) · Confidential$/, function (m, a) { return a + ' · سري'; }],
    [/^(.*) · details$/, function (m, a) { return a + ' · تفاصيل'; }],
    [/^Show all \((\d+)\)$/, function (m, n) { return 'عرض الكل (' + n + ')'; }],
    [/^All (.+)$/, function (m, c) { return D[c] || lc[c.toLowerCase()] ? 'كل ' + (D[c] || lc[c.toLowerCase()]) : null; }],
    [/^Open (.+)$/, function (m, t) { return 'افتح ' + (D[t] || t); }],
    [/^(.+) website$/, function (m, t) { return 'موقع ' + t; }],
    [/^(Lecture|Module) (\d+)(.*)$/, function (m, w, n, rest) { return (w === 'Lecture' ? 'المحاضرة ' : 'الوحدة ') + n + rest; }]
  ];
  function T(s) {
    if (!s) return null; var k = s.replace(/\s+/g, ' ').trim(); if (!k || !/[A-Za-z]/.test(k)) return null;
    if (D.hasOwnProperty(k)) return D[k];
    for (var i = 0; i < R.length; i++) { var m = R[i][0].exec(k); if (m) { var r = R[i][1].apply(null, m); if (r) return r; } }
    return null;
  }
  window.KM_T = function (s) { return T(s) || s; };

  var SKIP = 'SCRIPT,STYLE,SVG,TEXTAREA,INPUT,SELECT,OPTION,CODE';
  function inSkip(n) { var e = n.nodeType === 1 ? n : n.parentElement; return !e || e.closest('script,style,svg,canvas,iframe,video,.np-eq,[data-noi18n]'); }
  function doText(t) {
    if (inSkip(t)) return; var v = t.nodeValue, r = T(v);
    if (/^\s*\+?\d[\d\s()-]{6,}\s*$/.test(v) && t.parentElement) t.parentElement.classList.add('ltrnum');
    if (r !== null) { var lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0]; t.nodeValue = lead + r + tail; }
  }
  var ATTR = ['placeholder', 'aria-label', 'title', 'alt'];
  function doEl(e) { ATTR.forEach(function (a) { var v = e.getAttribute && e.getAttribute(a); if (v) { var r = T(v); if (r !== null) e.setAttribute(a, r); } }); }
  function walk(rootNode) {
    if (rootNode.nodeType === 3) { doText(rootNode); return; }
    if (rootNode.nodeType !== 1 || inSkip(rootNode)) return;
    doEl(rootNode);
    var w = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doEl(n); }
  }
  var TT = { 'Request · Kerollos Magdy': 'طلب خدمة · كيرلس مجدي' };
  function fixTitle() { var t = document.title; if (TT[t]) document.title = TT[t]; else if (/^Presentations · Medical/.test(t)) document.title = 'تصميم عروض تقديمية · طبي · كيرلس مجدي'; else if (/^Social media · Medical/.test(t)) document.title = 'تصميم سوشيال ميديا · طبي · كيرلس مجدي'; else if (/Kerollos Magdy · (Presentation|Portfolio)/.test(t)) document.title = 'كيرلس مجدي · مصمم عروض تقديمية ووسائط متعددة'; }
  var tEl = document.querySelector('title'); if (tEl) new MutationObserver(fixTitle).observe(tEl, { childList: true, characterData: true, subtree: true });
  walk(document.body);
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doEl(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
})();
