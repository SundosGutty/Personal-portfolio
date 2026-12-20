const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu]');
const nav = document.querySelector('[data-nav]');
const tickerTrack = document.querySelector('.ticker-track');
const pageLoader = document.querySelector('[data-page-loader]');
const liveReactions = document.querySelector('[data-live-reactions]');
const languageMenu = null;
const languageTrigger = null;
const languageOptions = null;
const languageButtons = [];
const codeElement = document.querySelector('[data-type-code]');
const codeCursor = document.querySelector('.code-cursor');
const engagementCounters = document.querySelectorAll('[data-engagement]');
const instagramLikeButton = document.querySelector('[data-instagram-like]');
const instagramShareButton = document.querySelector('[data-instagram-share]');
const instagramSaveButton = document.querySelector('[data-instagram-save]');
const instagramStatus = document.querySelector('[data-instagram-status]');
const storyOpenButtons = document.querySelectorAll('[data-story-open]');
const storyAvatar = document.querySelector('.instagram-avatar');
const storyViewer = document.querySelector('[data-story-viewer]');
const storyImage = document.querySelector('[data-story-image]');
const storyPlace = document.querySelector('[data-story-place]');
const storyProgress = document.querySelectorAll('[data-story-progress]');
const storyCloseButton = document.querySelector('[data-story-close]');
const storyHint = document.querySelector('[data-story-hint]');
const briefButtons = Array.from(document.querySelectorAll('[data-brief]'));
const briefPanel = document.querySelector('[data-brief-panel]');
const briefNumber = document.querySelector('[data-brief-number]');
const briefPrompt = document.querySelector('[data-brief-prompt]');
const briefTitle = document.querySelector('[data-brief-title]');
const briefCopy = document.querySelector('[data-brief-copy]');
const briefProof = document.querySelector('[data-brief-proof]');
const caseStudy = document.querySelector('.case-study');
const caseScrollScene = document.querySelector('[data-case-scroll]');
const caseStage = document.querySelector('[data-case-stage]');
const caseTabs = Array.from(document.querySelectorAll('[data-case-tab]'));
const caseChapters = Array.from(document.querySelectorAll('[data-case-chapter]'));
const reelVideos = Array.from(document.querySelectorAll('.phone-screen video'));
const reelSoundButtons = Array.from(document.querySelectorAll('[data-video-sound]'));
const proofOpenButtons = Array.from(document.querySelectorAll('[data-proof-open]'));
const proofViewer = document.querySelector('[data-proof-viewer]');
const proofViewerImage = document.querySelector('[data-proof-viewer-image]');
const proofViewerClose = document.querySelector('[data-proof-close]');
let tickerResizeTimer;
let typingTimer;
let terminalActivated = false;
const currentLanguage = 'en';
let currentBrief = 'audience';
let briefSwapTimer;
let storyIndex = 0;
let storyTimer;
let storyHintTimer;
let storyOpenedBy;
const seenStories = new Set();
let activeCaseChapter = 'content';
let caseInView = false;
let caseScrollFrame;
let loaderDismissed = false;
let activeReelIndex = 0;

const stories = [
  {
    src: 'assets/instagram-dashboard-26201.jpeg',
    position: '50% 50%',
    place: { en: '2h', ar: '2h', he: '2h', fr: '2h' },
    alt: { en: 'Instagram professional dashboard showing 26,201 followers and 98,916 views', ar: 'لوحة معلومات إنستغرام الاحترافية تُظهر 26,201 متابعاً و98,916 مشاهدة', he: 'לוח הבקרה המקצועי של אינסטגרם המציג 26,201 עוקבים ו־98,916 צפיות', fr: 'Tableau de bord professionnel Instagram affichant 26 201 abonnés et 98 916 vues' }
  },
  {
    src: 'assets/instagram-performance-98916.jpeg',
    position: '50% 50%',
    place: { en: '2h', ar: '2h', he: '2h', fr: '2h' },
    alt: { en: 'Instagram Insights showing 98,916 views and views by content type', ar: 'إحصاءات إنستغرام تُظهر 98,916 مشاهدة والمشاهدات حسب نوع المحتوى', he: 'נתוני אינסטגרם המציגים 98,916 צפיות ופילוח לפי סוג תוכן', fr: 'Statistiques Instagram affichant 98 916 vues et leur répartition par type de contenu' }
  }
];

const proofItems = [
  {
    src: 'assets/instagram-profile-1857.jpeg',
    alt: {
      en: 'Archived Instagram profile showing 1,857 followers',
      ar: 'لقطة مؤرشفة لملف إنستغرام تُظهر 1,857 متابعاً',
      he: 'צילום ארכיון של פרופיל אינסטגרם עם 1,857 עוקבים',
      fr: 'Profil Instagram archivé affichant 1 857 abonnés'
    }
  },
  {
    src: 'assets/instagram-dashboard-26201.jpeg',
    alt: {
      en: 'Instagram professional dashboard showing 26,201 followers and 98,916 views',
      ar: 'لوحة معلومات إنستغرام الاحترافية تُظهر 26,201 متابعاً و98,916 مشاهدة',
      he: 'לוח הבקרה המקצועי של אינסטגרם המציג 26,201 עוקבים ו־98,916 צפיות',
      fr: 'Tableau de bord professionnel Instagram affichant 26 201 abonnés et 98 916 vues'
    }
  },
  {
    src: 'assets/instagram-performance-98916.jpeg',
    alt: {
      en: 'Instagram Insights showing 98,916 views and views by content type',
      ar: 'إحصاءات إنستغرام تُظهر 98,916 مشاهدة والمشاهدات حسب نوع المحتوى',
      he: 'נתוני אינסטגרם המציגים 98,916 צפיות ופילוח לפי סוג תוכן',
      fr: 'Statistiques Instagram affichant 98 916 vues et leur répartition par type de contenu'
    }
  }
];

const briefContent = {
  audience: {
    number: '01 / 04',
    en: {
      prompt: 'The brief / Build the right audience',
      title: 'Start with the reason someone would save it.',
      copy: 'I’d pull repeat questions from comments, search and competitor gaps. Turn them into formats. Then track saves, shares and return visits, not reach alone.',
      proof: 'My own platform · 1.2K → 26.2K'
    },
    ar: {
      prompt: 'المهمة / بناء الجمهور المناسب',
      title: 'أولاً، ابحث عن السبب الذي يجعل الناس يحفظون المحتوى.',
      copy: 'سأرصد أسئلة الجمهور المتكررة، وأختبر صيغاً مفيدة، وأتابع الحفظ والمشاركة والعودة بدلاً من مطاردة الوصول وحده.',
      proof: 'منصة مملوكة · من 1.2K إلى 26.2K'
    },
    he: {
      prompt: 'הבריף / לבנות את הקהל הנכון',
      title: 'קודם כול, למצוא את הסיבה שבגללה אנשים ישמרו את התוכן.',
      copy: 'אמפה את השאלות החוזרות של הקהל, אבדוק פורמטים שימושיים ואעקוב אחר שמירות, שיתופים וחזרה ולא רק אחר חשיפה.',
      proof: 'פלטפורמה בבעלותי · מ־1.2K ל־26.2K'
    },
    fr: {
      prompt: 'Le brief / Construire la bonne audience',
      title: 'D’abord, trouver la raison pour laquelle quelqu’un voudrait l’enregistrer.',
      copy: 'J’identifierais les questions récurrentes de l’audience, testerais des formats utiles et suivrais les enregistrements, les partages et le retour plutôt que la portée seule.',
      proof: 'Plateforme personnelle · 1,2 K → 26,2 K'
    }
  },
  system: {
    number: '02 / 04',
    en: {
      prompt: 'The brief / Build a content system',
      title: 'Turn scattered ideas into a rhythm the team can sustain.',
      copy: 'I’d define the audience problem, three or four content pillars and formats that repeat. Set a rhythm the team can keep. Review results weekly.',
      proof: 'TravelMa3Sundos · Strategy, production and publishing'
    },
    ar: {
      prompt: 'المهمة / بناء نظام محتوى',
      title: 'أولاً، حوّل الأفكار المتفرقة إلى قرارات قابلة للتكرار.',
      copy: 'سأحدد توترات الجمهور ومحاور المحتوى والصيغ المتكررة وإيقاع نشر واقعي وحلقة مراجعة بسيطة واحدة.',
      proof: 'مشروع عميل حالي · موثّق منذ اليوم الأول'
    },
    he: {
      prompt: 'הבריף / לבנות מערכת תוכן',
      title: 'קודם כול, להפוך רעיונות מפוזרים להחלטות שאפשר לחזור עליהן.',
      copy: 'אגדיר מתחים אצל הקהל, עמודי תוכן, פורמטים חוזרים, קצב פרסום מציאותי ולולאת בדיקה פשוטה אחת.',
      proof: 'פרויקט לקוח נוכחי · מתועד מהיום הראשון'
    },
    fr: {
      prompt: 'Le brief / Construire un système de contenu',
      title: 'D’abord, transformer des idées dispersées en décisions reproductibles.',
      copy: 'Je définirais les tensions de l’audience, les piliers éditoriaux, les formats récurrents, un rythme de publication réaliste et une boucle d’analyse simple.',
      proof: 'Projet client en cours · Documenté dès le premier jour'
    }
  },
  search: {
    number: '03 / 04',
    en: {
      prompt: 'The brief / Improve organic discovery',
      title: 'Match real search intent with a useful answer.',
      copy: 'I’d group the questions people already ask by intent. Fix the page structure. Write answers that are easy to find and actually help.',
      proof: 'SEO internship · Asael Digital'
    },
    ar: {
      prompt: 'المهمة / تحسين الاكتشاف العضوي',
      title: 'أولاً، اربط نية البحث بمحتوى مفيد فعلاً.',
      copy: 'سأجمع الأسئلة الحقيقية بحسب النية، وأحسّن بنية الصفحة، وأصنع إجابات يستطيع الناس العثور عليها وفهمها والعمل بها.',
      proof: 'تدريب SEO · Asael Digital'
    },
    he: {
      prompt: 'הבריף / לשפר גילוי אורגני',
      title: 'קודם כול, לחבר בין כוונת החיפוש לתוכן שבאמת עוזר.',
      copy: 'אקבץ שאלות אמיתיות לפי כוונה, אשפר את מבנה העמוד ואיצור תשובות שאפשר למצוא, להבין וליישם.',
      proof: 'התמחות SEO · Asael Digital'
    },
    fr: {
      prompt: 'Le brief / Améliorer la découverte organique',
      title: 'D’abord, relier l’intention de recherche à un contenu réellement utile.',
      copy: 'Je regrouperais les vraies questions par intention, améliorerais la structure des pages et créerais des réponses faciles à trouver, comprendre et appliquer.',
      proof: 'Stage SEO · Asael Digital'
    }
  },
  ai: {
    number: '04 / 04',
    en: {
      prompt: 'The brief / Prototype with AI',
      title: 'Give AI one clear job, not the whole strategy.',
      copy: 'I’d use AI to speed up research, variations and prototypes. Then apply judgment and test with real people.',
      proof: 'FeedForward · my AI content insights tool'
    },
    ar: {
      prompt: 'المهمة / بناء نموذج أولي بالذكاء الاصطناعي',
      title: 'أولاً، امنح التقنية مشكلة إنسانية حقيقية.',
      copy: 'سأستخدم الذكاء الاصطناعي لتسريع البحث والرسائل والنماذج الأولية، ثم أختبر التجربة مع الناس بدلاً من اعتبار الأداة هي الاستراتيجية.',
      proof: 'أربع سنوات في تطوير الواجهات الأمامية'
    },
    he: {
      prompt: 'הבריף / לבנות אבטיפוס עם AI',
      title: 'קודם כול, לתת לטכנולוגיה בעיה אנושית אמיתית.',
      copy: 'אשתמש ב־AI כדי להאיץ מחקר, מסרים ואבטיפוס, ואז אבדוק את החוויה עם אנשים במקום לקרוא לכלי עצמו אסטרטגיה.',
      proof: 'ארבע שנות פיתוח Frontend'
    },
    fr: {
      prompt: 'Le brief / Prototyper avec l’IA',
      title: 'D’abord, donner à la technologie un vrai problème humain.',
      copy: 'J’utiliserais l’IA pour accélérer la recherche, le message et le prototypage, puis je testerais l’expérience avec de vraies personnes au lieu de prendre l’outil pour la stratégie.',
      proof: 'Quatre ans de développement frontend'
    }
  }
};

const translations = {
  ar: {
    'Skip to work': 'انتقل إلى الأعمال',
    'About': 'عني',
    'Work': 'الأعمال',
    'How I think': 'كيف أفكر',
    'Contact': 'تواصل',
    'Email me': 'راسلوني',
    'Menu': 'القائمة',
    'Proof': 'الدليل',
    'Thinking': 'التفكير',
    'Pick a brief.': 'اختر المهمة.',
    'I’ll show you where I’d start.': 'وسأريك من أين أبدأ.',
    'Choose a challenge. I’ll show you the first move I’d test.': 'اختر تحدياً وسأريك أول خطوة سأختبرها.',
    'Grow an audience': 'نمِّ جمهوراً',
    'Build a content system': 'ابنِ نظام محتوى',
    'Improve organic discovery': 'حسّن الاكتشاف العضوي',
    'Prototype with AI': 'ابنِ نموذجاً بالذكاء الاصطناعي',
    'MY FIRST MOVE': 'خطوتي الأولى',
    'Relevant proof': 'دليل مرتبط',
    'likes': 'إعجابات',
    'comments': 'تعليقات',
    'shares': 'مشاركات',
    'Anywhere & everywhere': 'في أي مكان وكل مكان',
    'Click either side to move': 'اضغط على أحد الجانبين للتنقل',
    'I create': 'أصنع',
    'content': 'محتوى',
    'people choose to': 'يختار الناس',
    'follow.': 'متابعته.',
    'I’m a Content & Organic Growth Marketer with a technical brain: four years in software development, hands-on SEO and an audience-first approach to content.': 'أنا مسوّقة محتوى ونمو عضوي بعقلية تقنية: أربع سنوات في تطوير البرمجيات، وخبرة عملية في SEO، ونهج يضع الجمهور أولاً في صناعة المحتوى.',
    '+2,083%': '+2,083٪',
    'organic growth': 'نمو عضوي',
    'starting point': 'نقطة البداية',
    'followers today': 'متابع اليوم',
    'CONTENT STRATEGY': 'استراتيجية المحتوى',
    'ORGANIC GROWTH': 'النمو العضوي',
    'AUDIENCE ANALYTICS': 'تحليل الجمهور',
    'SEO': 'تحسين محركات البحث',
    'AI-ASSISTED WORKFLOWS': 'سير عمل مدعوم بالذكاء الاصطناعي',
    'I don’t fit in one neat marketing box.': 'لا أندرج في قالب تسويقي واحد مرتب.',
    'That’s the point.': 'وهذه هي الفكرة.',
    'I started in hospitality and social, spent four years building fintech products as a frontend developer, and eventually followed the work I kept returning to: understanding audiences and creating content that moves them.': 'بدأت في الضيافة ووسائل التواصل، وأمضيت أربع سنوات في بناء منتجات التكنولوجيا المالية كمطوّرة واجهات أمامية، ثم اتبعت العمل الذي كنت أعود إليه دائماً: فهم الجمهور وصناعة محتوى يحرّكه.',
    'Now I bring those worlds together: strategy, creative thinking, data and the digital experience that makes an idea work.': 'اليوم أجمع بين تلك العوالم: الاستراتيجية والتفكير الإبداعي والبيانات والتجربة الرقمية التي تجعل الفكرة تعمل.',
    'clear strategy': 'استراتيجية واضحة',
    'human taste': 'ذائقة إنسانية',
    'technical execution': 'تنفيذ تقني',
    'Hospitality + social': 'الضيافة + التواصل',
    'Created content, built community and shaped the guest experience at Mendeli Street Hotel.': 'صنعت المحتوى وبنيت المجتمع وساهمت في تشكيل تجربة الضيوف في فندق Mendeli Street.',
    'Fintech development': 'تطوير التكنولوجيا المالية',
    'Built responsive fintech products and learned how product, UX and cross-functional teams turn ideas into real experiences.': 'بنيت منتجات تقنية مالية متجاوبة وتعلمت كيف تحوّل فرق المنتج وتجربة المستخدم والفرق متعددة التخصصات الأفكار إلى تجارب حقيقية.',
    'SEO foundation': 'أساس تحسين محركات البحث',
    'Worked hands-on with keyword research, on-page SEO and content optimization at Asael Digital.': 'عملت عملياً على بحث الكلمات المفتاحية وSEO داخل الصفحات وتحسين المحتوى في Asael Digital.',
    'NOW': 'الآن',
    'Organic growth': 'النمو العضوي',
    'Now I use audience insight to build content systems and grow real projects organically.': 'أستخدم فهم الجمهور لبناء أنظمة محتوى وتنمية مشاريع حقيقية بشكل عضوي.',
    'Work that makes the strategy': 'أعمال تجعل الاستراتيجية',
    'visible.': 'مرئية.',
    'Owned platform · Arabic travel content': 'منصة مملوكة · محتوى سفر بالعربية',
    'followers, grown organically': 'متابع، بنمو عضوي',
    'The assignment I gave myself': 'المهمة التي وضعتها لنفسي',
    'Build a useful Arabic travel platform that helps people get more from every trip. Along the way, learn what makes them stop, save, share and come back.': 'بناء منصة سفر عربية مفيدة تساعد الناس على الاستفادة أكثر من كل رحلة، والتعلّم خلال ذلك مما يجعلهم يتوقفون ويحفظون ويشاركون ويعودون.',
    'My role': 'دوري',
    'Audience and competitor research': 'بحث الجمهور والمنافسين',
    'Content strategy and format testing': 'استراتيجية المحتوى واختبار الصيغ',
    'Photography, filming and editing': 'التصوير وتصوير الفيديو والمونتاج',
    'Publishing and community management': 'النشر وإدارة المجتمع',
    'Performance analysis and iteration': 'تحليل الأداء والتحسين المستمر',
    'Brand outreach and partnership development': 'التواصل مع العلامات وتطوير الشراكات',
    'Useful travel tips became my strongest content.': 'أصبحت نصائح السفر المفيدة أقوى محتواي.',
    'Money-saving tips performed best because people wanted to save and share them. That taught me something simple: creativity gets attention, but usefulness earns a place in someone’s plans.': 'كان أداء نصائح توفير المال هو الأفضل لأن الناس أرادوا حفظها ومشاركتها. علّمني ذلك شيئاً بسيطاً: الإبداع يجذب الانتباه، لكن الفائدة تجد لها مكاناً في خطط الناس.',
    'ARCHIVED PROFILE': 'ملف مؤرشف',
    '1,857 followers': '1,857 متابعاً',
    'A saved snapshot from the early growth stage': 'لقطة محفوظة من مرحلة النمو المبكرة',
    'CURRENT DASHBOARD': 'لوحة المعلومات الحالية',
    '26,201 followers': '26,201 متابعاً',
    'The audience today, plus selected-period views': 'الجمهور اليوم، مع مشاهدات الفترة المحددة',
    'CONTENT PERFORMANCE': 'أداء المحتوى',
    '98,916 views': '98,916 مشاهدة',
    'Views by format for the selected period': 'المشاهدات حسب الصيغة في الفترة المحددة',
    'Source: Instagram professional dashboard screenshots, November 2026. Instagram Insights were not available for the 1,857-follower snapshot.': 'المصدر: لقطات من لوحة معلومات إنستغرام الاحترافية، نوفمبر 2026. لم تكن إحصاءات إنستغرام متاحة للقطة 1,857 متابعاً.',
    'Baseline': 'نقطة البداية', 'Direction': 'الاتجاه', 'Content': 'المحتوى', 'Results': 'النتائج',
    'Scroll-stopping is nice.': 'إيقاف التمرير جميل.',
    'Worth remembering is better.': 'لكن أن يبقى المحتوى في الذاكرة أفضل.',
    'Start with the human tension': 'ابدأ بالتوتر الإنساني',
    'What does the audience want, avoid, misunderstand or ask again and again?': 'ماذا يريد الجمهور أو يتجنب أو يسيء فهمه أو يسأل عنه مراراً؟',
    'Make the value clear': 'اجعل القيمة واضحة',
    'A hook earns the pause. A useful idea earns the save.': 'الافتتاحية تكسب التوقف، والفكرة المفيدة تكسب الحفظ.',
    'Ship with taste': 'نفّذ بذائقة',
    'Strategy still needs a format, voice and visual world people want to spend time in.': 'ما زالت الاستراتيجية بحاجة إلى صيغة وصوت وعالم بصري يريد الناس قضاء الوقت فيه.',
    'Learn from the response': 'تعلّم من الاستجابة',
    'Reach, watch time, saves, shares and comments show me what to test next.': 'الوصول ووقت المشاهدة والحفظ والمشاركة والتعليقات تخبرني بما أختبره بعد ذلك.',
    'Technical enough to speak product. Human enough to speak audience.': 'تقنية بما يكفي لفهم المنتج، وإنسانية بما يكفي لفهم الجمهور.',
    'Four years in development taught me how to work with product teams, prototype quickly and measure clearly. I use AI to move ideas faster, not to replace the thinking.': 'علّمتني أربع سنوات في التطوير كيف أعمل مع فرق المنتج، وأبني نماذج أولية بسرعة، وأقيس بوضوح. أستخدم الذكاء الاصطناعي لتسريع الأفكار، لا لاستبدال التفكير.',
    'A marketer, yes.': 'مسوّقة، نعم.',
    'A person first.': 'لكن إنسانة أولاً.',
    'My very normal watchlist': 'قائمة مشاهدة طبيعية جداً',
    'I love documentaries about serial killers. I promise my psychologist says it’s fine.': 'أحب الأفلام الوثائقية عن القتلة المتسلسلين. أعدكم أن أخصائيتي النفسية تقول إن الأمر طبيعي.',
    'One rule when I travel': 'قاعدتي الوحيدة في السفر',
    'I’m never the person saying, “I don’t eat that.” Fermented shark that smells like ammonia? Pass me the fork. I’ll decide after the first bite.': 'لست أبداً من يقول: «أنا لا آكل هذا». قرش مخمّر برائحة الأمونيا؟ ناولوني الشوكة. سأقرر بعد اللقمة الأولى.',
    'My camera roll': 'ألبوم هاتفي',
    'My camera roll is basically a memory archive: places, plates, people and all the little details I don’t want to forget.': 'ألبوم صوري هو أرشيف للذكريات: أماكن وأطباق وأشخاص وكل التفاصيل الصغيرة التي لا أريد نسيانها.',
    'Let’s make something people': 'لنصنع شيئاً يريد الناس',
    'want': 'فعلاً',
    'to follow.': 'متابعته.',
    'If you need a marketer who thinks strategically, creates with taste and understands product teams, let’s talk.': 'إذا كنتم تحتاجون إلى مسوّقة تفكر استراتيجياً، وتبدع بذائقة، وتفهم فرق المنتج، فلنتحدث.',
    'Find me here': 'تجدونني هنا',
    'Download résumé': 'تحميل السيرة الذاتية',
    'Strategy with receipts.': 'استراتيجية مدعومة بالدليل.',
    'Back to top': 'العودة للأعلى'
  },
  he: {
    'Skip to work': 'דלגו לעבודות',
    'About': 'אודותיי',
    'Work': 'עבודות',
    'How I think': 'איך אני חושבת',
    'Contact': 'יצירת קשר',
    'Email me': 'שלחו לי מייל',
    'Menu': 'תפריט',
    'Proof': 'הוכחה',
    'Thinking': 'חשיבה',
    'Pick a brief.': 'בחרו בריף.',
    'I’ll show you where I’d start.': 'ואראה לכם מאיפה הייתי מתחילה.',
    'Choose a challenge. I’ll show you the first move I’d test.': 'בחרו אתגר, ואראה לכם את הצעד הראשון שהייתי בודקת.',
    'Grow an audience': 'להצמיח קהל',
    'Build a content system': 'לבנות מערכת תוכן',
    'Improve organic discovery': 'לשפר גילוי אורגני',
    'Prototype with AI': 'לבנות אבטיפוס עם AI',
    'MY FIRST MOVE': 'הצעד הראשון שלי',
    'Relevant proof': 'הוכחה רלוונטית',
    'likes': 'לייקים',
    'comments': 'תגובות',
    'shares': 'שיתופים',
    'Anywhere & everywhere': 'בכל מקום ובכל יעד',
    'Click either side to move': 'לחצו על אחד הצדדים כדי לעבור',
    'I create': 'אני יוצרת',
    'content': 'תוכן',
    'people choose to': 'שאנשים בוחרים',
    'follow.': 'לעקוב אחריו.',
    'I’m a Content & Organic Growth Marketer with a technical brain: four years in software development, hands-on SEO and an audience-first approach to content.': 'אני אשת שיווק תוכן וצמיחה אורגנית עם חשיבה טכנית: ארבע שנות פיתוח תוכנה, ניסיון מעשי ב־SEO וגישה לתוכן שמתחילה בקהל.',
    '+2,083%': '‎+2,083%',
    'organic growth': 'צמיחה אורגנית',
    'starting point': 'נקודת התחלה',
    'followers today': 'עוקבים היום',
    'CONTENT STRATEGY': 'אסטרטגיית תוכן',
    'ORGANIC GROWTH': 'צמיחה אורגנית',
    'AUDIENCE ANALYTICS': 'ניתוח קהל',
    'SEO': 'SEO',
    'AI-ASSISTED WORKFLOWS': 'תהליכי עבודה בסיוע AI',
    'I don’t fit in one neat marketing box.': 'אני לא נכנסת לקופסת שיווק אחת מסודרת.',
    'That’s the point.': 'וזו בדיוק הנקודה.',
    'I started in hospitality and social, spent four years building fintech products as a frontend developer, and eventually followed the work I kept returning to: understanding audiences and creating content that moves them.': 'התחלתי באירוח ובסושיאל, ביליתי ארבע שנים בבניית מוצרי פינטק כמפתחת Frontend, ובסוף הלכתי אחרי העבודה שתמיד חזרתי אליה: להבין קהלים וליצור תוכן שמניע אותם.',
    'Now I bring those worlds together: strategy, creative thinking, data and the digital experience that makes an idea work.': 'היום אני מחברת בין העולמות האלה: אסטרטגיה, חשיבה יצירתית, דאטה והחוויה הדיגיטלית שגורמת לרעיון לעבוד.',
    'clear strategy': 'אסטרטגיה ברורה', 'human taste': 'טעם אנושי', 'technical execution': 'ביצוע טכני',
    'Hospitality + social': 'אירוח + סושיאל',
    'Created content, built community and shaped the guest experience at Mendeli Street Hotel.': 'יצרתי תוכן, בניתי קהילה ועיצבתי את חוויית האורחים במלון Mendeli Street.',
    'Fintech development': 'פיתוח פינטק',
    'Built responsive fintech products and learned how product, UX and cross-functional teams turn ideas into real experiences.': 'בניתי מוצרי פינטק רספונסיביים ולמדתי איך צוותי מוצר, UX וצוותים רב־תחומיים הופכים רעיונות לחוויות אמיתיות.',
    'SEO foundation': 'בסיס ב-SEO',
    'Worked hands-on with keyword research, on-page SEO and content optimization at Asael Digital.': 'עבדתי באופן מעשי על מחקר מילות מפתח, On-page SEO ואופטימיזציית תוכן ב־Asael Digital.',
    'NOW': 'עכשיו',
    'Organic growth': 'צמיחה אורגנית',
    'Now I use audience insight to build content systems and grow real projects organically.': 'היום אני משתמשת בתובנות קהל כדי לבנות מערכות תוכן ולהצמיח פרויקטים אמיתיים באופן אורגני.',
    'Work that makes the strategy': 'עבודה שהופכת את האסטרטגיה',
    'visible.': 'לגלויה.',
    'Owned platform · Arabic travel content': 'פלטפורמה בבעלותי · תוכן תיירות בערבית',
    'followers, grown organically': 'עוקבים, בצמיחה אורגנית',
    'The assignment I gave myself': 'המשימה שנתתי לעצמי',
    'Build a useful Arabic travel platform that helps people get more from every trip. Along the way, learn what makes them stop, save, share and come back.': 'לבנות פלטפורמת תיירות שימושית בערבית שעוזרת לאנשים להפיק יותר מכל טיול. בדרך, ללמוד מה גורם להם לעצור, לשמור, לשתף ולחזור.',
    'My role': 'התפקיד שלי',
    'Audience and competitor research': 'מחקר קהל ומתחרים',
    'Content strategy and format testing': 'אסטרטגיית תוכן ובדיקת פורמטים',
    'Photography, filming and editing': 'צילום, וידאו ועריכה',
    'Publishing and community management': 'פרסום וניהול קהילה',
    'Performance analysis and iteration': 'ניתוח ביצועים ושיפור מתמשך',
    'Brand outreach and partnership development': 'פנייה למותגים ופיתוח שיתופי פעולה',
    'Useful travel tips became my strongest content.': 'טיפים שימושיים לטיולים הפכו לתוכן החזק ביותר שלי.',
    'Money-saving tips performed best because people wanted to save and share them. That taught me something simple: creativity gets attention, but usefulness earns a place in someone’s plans.': 'טיפים לחיסכון הצליחו הכי טוב כי אנשים רצו לשמור ולשתף אותם. זה לימד אותי משהו פשוט: קריאייטיב מושך תשומת לב, אבל שימושיות נכנסת לתוכניות של אנשים.',
    'ARCHIVED PROFILE': 'פרופיל ארכיוני',
    '1,857 followers': '1,857 עוקבים',
    'A saved snapshot from the early growth stage': 'צילום מסך שמור משלב הצמיחה המוקדם',
    'CURRENT DASHBOARD': 'לוח הבקרה הנוכחי',
    '26,201 followers': '26,201 עוקבים',
    'The audience today, plus selected-period views': 'הקהל היום, לצד צפיות בתקופה שנבחרה',
    'CONTENT PERFORMANCE': 'ביצועי תוכן',
    '98,916 views': '98,916 צפיות',
    'Views by format for the selected period': 'צפיות לפי פורמט בתקופה שנבחרה',
    'Source: Instagram professional dashboard screenshots, November 2026. Instagram Insights were not available for the 1,857-follower snapshot.': 'מקור: צילומי מסך מלוח הבקרה המקצועי של אינסטגרם, נובמבר 2026. נתוני Instagram Insights לא היו זמינים לצילום המסך של 1,857 עוקבים.',
    'Baseline': 'מצב פתיחה', 'Direction': 'כיוון', 'Content': 'תוכן', 'Results': 'תוצאות',
    'Scroll-stopping is nice.': 'לעצור את הגלילה זה נחמד.',
    'Worth remembering is better.': 'להיות ראוי לזיכרון זה טוב יותר.',
    'Start with the human tension': 'להתחיל מהמתח האנושי',
    'What does the audience want, avoid, misunderstand or ask again and again?': 'מה הקהל רוצה, ממה הוא נמנע, מה הוא לא מבין ועל מה הוא שואל שוב ושוב?',
    'Make the value clear': 'להפוך את הערך לברור',
    'A hook earns the pause. A useful idea earns the save.': 'Hook מרוויח את העצירה. רעיון שימושי מרוויח שמירה.',
    'Ship with taste': 'לבצע עם טעם',
    'Strategy still needs a format, voice and visual world people want to spend time in.': 'אסטרטגיה עדיין צריכה פורמט, קול ועולם חזותי שאנשים רוצים לבלות בו.',
    'Learn from the response': 'ללמוד מהתגובה',
    'Reach, watch time, saves, shares and comments show me what to test next.': 'חשיפה, זמן צפייה, שמירות, שיתופים ותגובות מראים לי מה לבדוק הלאה.',
    'Technical enough to speak product. Human enough to speak audience.': 'טכנית מספיק כדי לדבר מוצר. אנושית מספיק כדי לדבר קהל.',
    'Four years in development taught me how to work with product teams, prototype quickly and measure clearly. I use AI to move ideas faster, not to replace the thinking.': 'ארבע שנים בפיתוח לימדו אותי לעבוד עם צוותי מוצר, לבנות אבטיפוס במהירות ולמדוד בצורה ברורה. אני משתמשת ב־AI כדי לקדם רעיונות מהר יותר, לא כדי להחליף את החשיבה.',
    'A marketer, yes.': 'אשת שיווק, כן.',
    'A person first.': 'קודם כל בן אדם.',
    'My very normal watchlist': 'רשימת צפייה נורמלית לגמרי',
    'I love documentaries about serial killers. I promise my psychologist says it’s fine.': 'אני אוהבת סרטים תיעודיים על רוצחים סדרתיים. מבטיחה שהפסיכולוגית שלי אומרת שזה בסדר.',
    'One rule when I travel': 'כלל אחד כשאני מטיילת',
    'I’m never the person saying, “I don’t eat that.” Fermented shark that smells like ammonia? Pass me the fork. I’ll decide after the first bite.': 'אני אף פעם לא זו שאומרת ״אני לא אוכלת את זה״. כריש מותסס שמריח כמו אמוניה? תנו לי מזלג. אחליט אחרי הביס הראשון.',
    'My camera roll': 'גלריית התמונות שלי',
    'My camera roll is basically a memory archive: places, plates, people and all the little details I don’t want to forget.': 'גלריית התמונות שלי היא בעצם ארכיון זיכרונות: מקומות, צלחות, אנשים וכל הפרטים הקטנים שאני לא רוצה לשכוח.',
    'Let’s make something people': 'בואו ניצור משהו שאנשים', 'want': 'ירצו', 'to follow.': 'לעקוב אחריו.',
    'If you need a marketer who thinks strategically, creates with taste and understands product teams, let’s talk.': 'אם אתם צריכים אשת שיווק שחושבת אסטרטגית, יוצרת עם טעם ומבינה צוותי מוצר, בואו נדבר.',
    'Find me here': 'אפשר למצוא אותי כאן',
    'Download résumé': 'הורדת קורות חיים',
    'Strategy with receipts.': 'אסטרטגיה עם הוכחות.',
    'Back to top': 'חזרה למעלה'
  },
  fr: {
    'Skip to work': 'Aller aux projets',
    'About': 'À propos',
    'Work': 'Projets',
    'How I think': 'Ma méthode',
    'Contact': 'Contact',
    'Menu': 'Menu',
    'Pick a brief.': 'Choisissez un brief.',
    'I’ll show you where I’d start.': 'Je vous montre par où je commencerais.',
    'Choose a challenge. I’ll show you the first move I’d test.': 'Choisissez un défi. Je vous montrerai la première action que je testerais.',
    'Grow an audience': 'Développer une audience',
    'Build a content system': 'Construire un système de contenu',
    'Improve organic discovery': 'Améliorer la découverte organique',
    'Prototype with AI': 'Prototyper avec l’IA',
    'MY FIRST MOVE': 'MA PREMIÈRE ACTION',
    'Relevant proof': 'Preuve pertinente',
    'likes': 'J’aime',
    'comments': 'Commentaires',
    'shares': 'Partages',
    'Anywhere & everywhere': 'Partout, sans frontières',
    'Click either side to move': 'Cliquez sur un côté pour avancer',
    'I create': 'Je crée',
    'content': 'du contenu',
    'people choose to': 'que les gens choisissent de',
    'follow.': 'suivre.',
    'I’m a Content & Organic Growth Marketer with a technical brain: four years in software development, hands-on SEO and an audience-first approach to content.': 'Je suis spécialiste du contenu et de la croissance organique, avec un regard technique : quatre ans de développement logiciel, une pratique concrète du SEO et une approche du contenu centrée sur l’audience.',
    '+2,083%': '+2 083 %',
    'organic growth': 'croissance organique',
    '1.2K': '1,2 K',
    'starting point': 'point de départ',
    '26.2K': '26,2 K',
    'followers today': 'abonnés aujourd’hui',
    'Email me': 'M’écrire',
    'CONTENT STRATEGY': 'STRATÉGIE DE CONTENU',
    'ORGANIC GROWTH': 'CROISSANCE ORGANIQUE',
    'AUDIENCE ANALYTICS': 'ANALYSE D’AUDIENCE',
    'SEO': 'SEO',
    'AI-ASSISTED WORKFLOWS': 'PROCESSUS ASSISTÉS PAR L’IA',
    'I don’t fit in one neat marketing box.': 'Je ne rentre pas dans une seule case marketing.',
    'That’s the point.': 'C’est justement l’idée.',
    'I started in hospitality and social, spent four years building fintech products as a frontend developer, and eventually followed the work I kept returning to: understanding audiences and creating content that moves them.': 'J’ai commencé dans l’hôtellerie et les réseaux sociaux, puis j’ai passé quatre ans à construire des produits fintech comme développeuse frontend avant de suivre le travail vers lequel je revenais toujours : comprendre les audiences et créer du contenu qui les fait agir.',
    'Now I bring those worlds together: strategy, creative thinking, data and the digital experience that makes an idea work.': 'Aujourd’hui, je réunis ces univers : la stratégie, la réflexion créative, les données et l’expérience numérique qui fait fonctionner une idée.',
    'clear strategy': 'stratégie claire',
    'human taste': 'sensibilité humaine',
    'technical execution': 'exécution technique',
    'Hospitality + social': 'Hôtellerie + social',
    'Created content, built community and shaped the guest experience at Mendeli Street Hotel.': 'J’ai créé du contenu, développé la communauté et façonné l’expérience client au Mendeli Street Hotel.',
    'Fintech development': 'Développement fintech',
    'Built responsive fintech products and learned how product, UX and cross-functional teams turn ideas into real experiences.': 'J’ai construit des produits fintech responsifs et appris comment les équipes produit, UX et pluridisciplinaires transforment les idées en expériences réelles.',
    'SEO foundation': 'Fondations SEO',
    'Worked hands-on with keyword research, on-page SEO and content optimization at Asael Digital.': 'J’ai travaillé concrètement sur la recherche de mots-clés, le SEO on-page et l’optimisation de contenu chez Asael Digital.',
    'NOW': 'AUJOURD’HUI',
    'Organic growth': 'Croissance organique',
    'Now I use audience insight to build content systems and grow real projects organically.': 'Aujourd’hui, j’utilise les insights d’audience pour construire des systèmes de contenu et faire grandir de vrais projets de façon organique.',
    'Work that makes the strategy': 'Des projets qui rendent la stratégie',
    'visible.': 'visible.',
    'Owned platform · Arabic travel content': 'Plateforme personnelle · contenu voyage en arabe',
    'followers, grown organically': 'abonnés, acquis organiquement',
    'The assignment I gave myself': 'Le défi que je me suis donné',
    'Build a useful Arabic travel platform that helps people get more from every trip. Along the way, learn what makes them stop, save, share and come back.': 'Construire une plateforme de voyage utile en arabe qui aide les gens à mieux profiter de chaque voyage. En chemin, comprendre ce qui les pousse à s’arrêter, enregistrer, partager et revenir.',
    'My role': 'Mon rôle',
    'Audience and competitor research': 'Recherche audience et concurrence',
    'Content strategy and format testing': 'Stratégie de contenu et tests de formats',
    'Photography, filming and editing': 'Photographie, tournage et montage',
    'Publishing and community management': 'Publication et gestion de communauté',
    'Performance analysis and iteration': 'Analyse des performances et itération',
    'Brand outreach and partnership development': 'Prospection de marques et développement de partenariats',
    'Useful travel tips became my strongest content.': 'Les conseils de voyage utiles sont devenus mon contenu le plus fort.',
    'Money-saving tips performed best because people wanted to save and share them. That taught me something simple: creativity gets attention, but usefulness earns a place in someone’s plans.': 'Les conseils pour économiser ont le mieux fonctionné parce que les gens voulaient les enregistrer et les partager. Cela m’a appris une chose simple : la créativité attire l’attention, mais l’utilité trouve sa place dans les projets des gens.',
    'ARCHIVED PROFILE': 'PROFIL ARCHIVÉ',
    '1,857 followers': '1 857 abonnés',
    'A saved snapshot from the early growth stage': 'Une capture conservée du début de la croissance',
    'CURRENT DASHBOARD': 'TABLEAU DE BORD ACTUEL',
    '26,201 followers': '26 201 abonnés',
    'The audience today, plus selected-period views': 'L’audience actuelle et les vues de la période sélectionnée',
    'CONTENT PERFORMANCE': 'PERFORMANCE DU CONTENU',
    '98,916 views': '98 916 vues',
    'Views by format for the selected period': 'Vues par format sur la période sélectionnée',
    'Source: Instagram professional dashboard screenshots, November 2026. Instagram Insights were not available for the 1,857-follower snapshot.': 'Source : captures du tableau de bord professionnel Instagram, novembre 2026. Les Insights Instagram n’étaient pas disponibles pour la capture à 1 857 abonnés.',
    'Baseline': 'État initial', 'Direction': 'Direction', 'Content': 'Contenu', 'Results': 'Résultats',
    'Scroll-stopping is nice.': 'Arrêter le scroll, c’est bien.',
    'Worth remembering is better.': 'Être mémorable, c’est mieux.',
    'Start with the human tension': 'Commencer par la tension humaine',
    'What does the audience want, avoid, misunderstand or ask again and again?': 'Que veut l’audience ? Qu’évite-t-elle, comprend-elle mal ou demande-t-elle encore et encore ?',
    'Make the value clear': 'Rendre la valeur claire',
    'A hook earns the pause. A useful idea earns the save.': 'Une accroche gagne la pause. Une idée utile gagne l’enregistrement.',
    'Ship with taste': 'Exécuter avec goût',
    'Strategy still needs a format, voice and visual world people want to spend time in.': 'Une stratégie a toujours besoin d’un format, d’une voix et d’un univers visuel dans lequel on a envie de rester.',
    'Learn from the response': 'Apprendre de la réponse',
    'Reach, watch time, saves, shares and comments show me what to test next.': 'La portée, le temps de visionnage, les enregistrements, les partages et les commentaires me montrent quoi tester ensuite.',
    'Technical enough to speak product. Human enough to speak audience.': 'Assez technique pour parler produit. Assez humaine pour parler audience.',
    'Four years in development taught me how to work with product teams, prototype quickly and measure clearly. I use AI to move ideas faster, not to replace the thinking.': 'Quatre ans dans le développement m’ont appris à travailler avec les équipes produit, prototyper vite et mesurer clairement. J’utilise l’IA pour faire avancer les idées plus vite, pas pour remplacer la réflexion.',
    'A marketer, yes.': 'Une marketeuse, oui.',
    'A person first.': 'Une personne avant tout.',
    'My very normal watchlist': 'Ma liste de films tout à fait normale',
    'I love documentaries about serial killers. I promise my psychologist says it’s fine.': 'J’adore les documentaires sur les tueurs en série. Je promets que ma psychologue dit que tout va bien.',
    'One rule when I travel': 'Ma seule règle en voyage',
    'I’m never the person saying, “I don’t eat that.” Fermented shark that smells like ammonia? Pass me the fork. I’ll decide after the first bite.': 'Je ne suis jamais la personne qui dit « je ne mange pas ça ». Du requin fermenté qui sent l’ammoniaque ? Passez-moi la fourchette. Je déciderai après la première bouchée.',
    'My camera roll': 'Ma pellicule photo',
    'My camera roll is basically a memory archive: places, plates, people and all the little details I don’t want to forget.': 'Ma galerie photo est une archive de souvenirs : les lieux, les plats, les gens et tous les petits détails que je ne veux pas oublier.',
    'Let’s make something people': 'Créons quelque chose que les gens',
    'want': 'auront envie',
    'to follow.': 'de suivre.',
    'If you need a marketer who thinks strategically, creates with taste and understands product teams, let’s talk.': 'Si vous cherchez une marketeuse qui pense stratégie, crée avec goût et comprend les équipes produit, discutons.',
    'Find me here': 'Me retrouver ici',
    'Download résumé': 'Télécharger le CV',
    'Strategy with receipts.': 'La stratégie, preuves à l’appui.',
    'Back to top': 'Retour en haut'
  }
};

const codeTemplates = {
  en: `const marketer = {
  languages: ["Arabic", "Hebrew", "English", "French"],
  channels: ["Instagram", "TikTok", "SEO"],
  focus: ["audience insight", "content systems", "organic growth"],
  edge: ["AI workflows", "analytics", "frontend"],
  approach: "Strategy first. Test often. Keep what works."
};`,
  ar: `const marketer = {
  languages: ["العربية", "العبرية", "الإنجليزية", "الفرنسية"],
  channels: ["Instagram", "TikTok", "SEO"],
  focus: ["فهم الجمهور", "أنظمة المحتوى", "النمو العضوي"],
  edge: ["أدوات الذكاء الاصطناعي", "التحليلات", "تطوير الواجهات"],
  approach: "الاستراتيجية أولاً. اختبر باستمرار. احتفظ بما ينجح."
};`,
  he: `const marketer = {
  languages: ["ערבית", "עברית", "אנגלית", "צרפתית"],
  channels: ["Instagram", "TikTok", "SEO"],
  focus: ["תובנות קהל", "מערכות תוכן", "צמיחה אורגנית"],
  edge: ["תהליכי AI", "אנליטיקה", "Frontend"],
  approach: "אסטרטגיה קודם. בודקים לעיתים קרובות. שומרים מה שעובד."
};`,
  fr: `const marketer = {
  languages: ["arabe", "hébreu", "anglais", "français"],
  channels: ["Instagram", "TikTok", "SEO"],
  focus: ["audience", "systèmes de contenu", "croissance organique"],
  edge: ["workflows IA", "analytics", "frontend"],
  approach: "La stratégie d’abord. Tester souvent. Garder ce qui marche."
};`
};

const closeMenu = () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  nav?.classList.remove('open');
  document.body.classList.remove('menu-open');
  setLanguageMenuOpen(false);
};

menuButton?.addEventListener('click', () => {
  const nextState = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(nextState));
  nav.classList.toggle('open', nextState);
  document.body.classList.toggle('menu-open', nextState);
  if (nextState) nav.querySelector('a')?.focus();
});

window.matchMedia('(min-width: 721px)').addEventListener?.('change', (event) => { if (event.matches) closeMenu(); });

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    closeMenu();
    menuButton?.focus();
  }
  if (event.key === 'Tab' && nav?.classList.contains('open') && menuButton?.offsetParent) {
    const stops = [...nav.querySelectorAll('a'), menuButton];
    const first = stops[0];
    const last = stops[stops.length - 1];
    const inside = stops.includes(document.activeElement);
    if (event.shiftKey && (document.activeElement === first || !inside)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !inside)) { event.preventDefault(); first.focus(); }
  }
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

const captureOriginalText = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (node.nodeValue.trim()) originalText.set(node, node.nodeValue);
    node = walker.nextNode();
  }
};

const clearTickerClones = () => tickerTrack?.querySelectorAll('.ticker-group[data-clone]').forEach((group) => group.remove());

const buildContinuousTicker = () => {
  if (!tickerTrack) return;
  clearTickerClones();
  const sourceGroup = tickerTrack.querySelector('.ticker-group');
  if (!sourceGroup) return;
  const groupWidth = sourceGroup.getBoundingClientRect().width;
  if (!groupWidth) return;
  const groupsNeeded = Math.max(2, Math.ceil((window.innerWidth * 2.5) / groupWidth));
  for (let index = 1; index < groupsNeeded; index += 1) {
    const clone = sourceGroup.cloneNode(true);
    clone.dataset.clone = 'true';
    clone.setAttribute('aria-hidden', 'true');
    tickerTrack.appendChild(clone);
  }
  tickerTrack.style.setProperty('--ticker-shift', `${groupWidth}px`);
};

const translateTextNodes = (language) => {
  clearTickerClones();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const source = originalText.get(node);
    if (source) {
      const key = source.trim();
      const leading = source.match(/^\s*/)?.[0] || '';
      const trailing = source.match(/\s*$/)?.[0] || '';
      node.nodeValue = language === 'en' ? source : `${leading}${translations[language]?.[key] || key}${trailing}`;
    }
    node = walker.nextNode();
  }
};

const renderBrief = (briefKey = currentBrief, animate = true) => {
  const brief = briefContent[briefKey];
  if (!brief || !briefPanel) return;
  currentBrief = briefKey;

  briefButtons.forEach((button) => {
    const isActive = button.dataset.brief === briefKey;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-selected', String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });

  const applyContent = () => {
    const content = brief[currentLanguage] || brief.en;
    if (briefNumber) briefNumber.textContent = brief.number;
    if (briefPrompt) briefPrompt.textContent = content.prompt;
    if (briefTitle) briefTitle.textContent = content.title;
    if (briefCopy) briefCopy.textContent = content.copy;
    if (briefProof) briefProof.textContent = content.proof;
    briefPanel.dataset.activeBrief = briefKey;
    briefPanel.classList.remove('is-changing');
  };

  window.clearTimeout(briefSwapTimer);
  if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyContent();
    return;
  }

  briefPanel.classList.add('is-changing');
  briefSwapTimer = window.setTimeout(applyContent, 150);
};

briefButtons.forEach((button, index) => {
  button.addEventListener('click', () => renderBrief(button.dataset.brief));
  button.addEventListener('keydown', (event) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = briefButtons.length - 1;
    else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % briefButtons.length;
    else nextIndex = (index - 1 + briefButtons.length) % briefButtons.length;
    briefButtons[nextIndex].focus();
    renderBrief(briefButtons[nextIndex].dataset.brief);
  });
});

const reelSoundLabel = (isMuted) => {
  const labels = {
    en: isMuted ? 'Turn sound on' : 'Mute video',
    ar: isMuted ? 'تشغيل صوت الفيديو' : 'كتم صوت الفيديو',
    he: isMuted ? 'הפעלת צליל' : 'השתקת הסרטון',
    fr: isMuted ? 'Activer le son' : 'Couper le son'
  };
  return labels[currentLanguage] || labels.en;
};

const updateReelSoundButtons = () => {
  reelSoundButtons.forEach((button, index) => {
    const isAudible = button.dataset.audible === 'true';
    button.setAttribute('aria-pressed', String(isAudible));
    const reelName = button.closest('.phone-screen')?.querySelector('video')?.getAttribute('aria-label');
    button.setAttribute('aria-label', reelName ? `Sound for ${reelName}` : 'Sound');
  });
};

const visibleReels = new Set();
const syncReelPlayback = () => {
  reelVideos.forEach((video) => {
    if (!document.hidden && visibleReels.has(video)) {
      if (video.paused) video.play().catch(() => {});
    } else if (!video.paused) video.pause();
  });
};
if ('IntersectionObserver' in window) {
  const reelObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleReels.add(entry.target);
      else visibleReels.delete(entry.target);
    });
    syncReelPlayback();
  }, { threshold: .35 });
  reelVideos.forEach((video) => reelObserver.observe(video));
} else {
  reelVideos.forEach((video) => visibleReels.add(video));
}

const activateCaseChapter = (chapterKey, moveFocus = false) => {
  if (!caseStudy) return;
  activeCaseChapter = chapterKey;
  caseTabs.forEach((button) => {
    const isActive = button.dataset.caseTab === chapterKey;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-selected', String(isActive));
    button.tabIndex = isActive ? 0 : -1;
    if (isActive && moveFocus) button.focus();
  });
  caseChapters.forEach((chapter) => {
    const isActive = chapter.dataset.caseChapter === chapterKey;
    chapter.hidden = !isActive;
    chapter.classList.toggle('is-active', isActive);
    chapter.classList.remove('is-entering');
    if (isActive && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void chapter.offsetWidth;
      chapter.classList.add('is-entering');
    }
  });
  if (chapterKey !== 'content') {
    reelVideos.forEach((video) => { video.muted = true; });
    reelSoundButtons.forEach((button) => { button.dataset.audible = 'false'; });
    updateReelSoundButtons();
  }
  syncReelPlayback();
};

caseStudy?.classList.add('is-enhanced');
const caseDepthQuery = window.matchMedia('(min-width: 981px) and (min-height: 44rem)');
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const caseChapterKeys = caseTabs.map((button) => button.dataset.caseTab);
let caseChapterStep = 180;

const updateCaseDepthGeometry = () => {
  if (!caseScrollScene || !caseStage) return;
  const depthEnabled = caseDepthQuery.matches;
  caseStage.classList.toggle('is-scroll-depth', depthEnabled);
  if (!depthEnabled) {
    caseScrollScene.style.removeProperty('--case-scene-height');
    caseStage.style.removeProperty('--case-scroll');
    return;
  }
  const stickyTop = Number.parseFloat(getComputedStyle(caseStage).top) || 0;
  caseChapterStep = Math.round(Math.max(160, Math.min(220, window.innerHeight * .18)));
  const travel = caseChapterStep * Math.max(0, caseChapterKeys.length - 1);
  const sceneHeight = Math.ceil(caseStage.offsetHeight + stickyTop + travel);
  caseScrollScene.style.setProperty('--case-scene-height', `${sceneHeight}px`);
};

const caseScrollMetrics = () => {
  if (!caseScrollScene || !caseStage) return null;
  const sceneTop = caseScrollScene.getBoundingClientRect().top + window.scrollY;
  const stickyTop = Number.parseFloat(getComputedStyle(caseStage).top) || 0;
  const travel = caseChapterStep * Math.max(0, caseChapterKeys.length - 1);
  return { sceneTop, stickyTop, travel, step: caseChapterStep };
};

const scrollToCaseChapter = (chapterKey) => {
  const index = caseChapterKeys.indexOf(chapterKey);
  if (index < 0 || !caseDepthQuery.matches) {
    activateCaseChapter(chapterKey);
    return;
  }
  const metrics = caseScrollMetrics();
  if (!metrics) return;
  window.scrollTo({
    top: metrics.sceneTop - metrics.stickyTop + metrics.step * index,
    behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
  });
};

const renderCaseDepth = () => {
  caseScrollFrame = undefined;
  if (!caseScrollScene || !caseStage) return;
  const depthEnabled = caseDepthQuery.matches;
  if (!depthEnabled) {
    caseStage.style.removeProperty('--case-scroll');
    return;
  }
  const metrics = caseScrollMetrics();
  if (!metrics) return;
  const offset = Math.max(0, Math.min(metrics.travel, window.scrollY - (metrics.sceneTop - metrics.stickyTop)));
  const progress = metrics.travel > 0 ? offset / metrics.travel : 0;
  caseStage.style.setProperty('--case-scroll', progress.toFixed(4));
  const index = Math.min(caseChapterKeys.length - 1, Math.round(offset / metrics.step));
  const nextChapter = caseChapterKeys[index];
  if (nextChapter && nextChapter !== activeCaseChapter) activateCaseChapter(nextChapter);
};

const requestCaseDepthRender = () => {
  if (caseScrollFrame) return;
  caseScrollFrame = window.requestAnimationFrame(renderCaseDepth);
};

caseTabs.forEach((button, index) => {
  button.addEventListener('click', () => scrollToCaseChapter(button.dataset.caseTab));
  button.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = caseTabs.length - 1;
    else if (event.key === 'ArrowRight') nextIndex = (index + 1) % caseTabs.length;
    else nextIndex = (index - 1 + caseTabs.length) % caseTabs.length;
    const nextButton = caseTabs[nextIndex];
    nextButton.focus();
    scrollToCaseChapter(nextButton.dataset.caseTab);
  });
});

const refreshCaseDepth = () => {
  updateCaseDepthGeometry();
  requestCaseDepthRender();
};

window.addEventListener('scroll', requestCaseDepthRender, { passive: true });
window.addEventListener('resize', refreshCaseDepth);
caseDepthQuery.addEventListener?.('change', refreshCaseDepth);
reducedMotionQuery.addEventListener?.('change', requestCaseDepthRender);
refreshCaseDepth();
document.fonts?.ready.then(refreshCaseDepth);

reelVideos.forEach((video) => { video.muted = true; });
reelSoundButtons.forEach((button) => { button.dataset.audible = 'false'; });
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('[data-video-sound]');
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const index = reelSoundButtons.indexOf(button);
  const video = reelVideos[index];
  if (!video) return;
  activeReelIndex = index;
  const shouldUnmute = button.dataset.audible !== 'true';
  reelVideos.forEach((item) => {
    item.muted = true;
    item.defaultMuted = true;
  });
  reelSoundButtons.forEach((item) => { item.dataset.audible = 'false'; });
  if (shouldUnmute) {
    video.muted = false;
    video.defaultMuted = false;
    video.removeAttribute('muted');
    button.dataset.audible = 'true';
  } else {
    video.setAttribute('muted', '');
  }
  updateReelSoundButtons();
  syncReelPlayback();
});
updateReelSoundButtons();

if (caseStudy) {
  const caseObserver = new IntersectionObserver((entries) => {
    caseInView = entries.some((entry) => entry.isIntersecting);
    syncReelPlayback();
  }, { threshold: .18 });
  caseObserver.observe(document.querySelector('.phone-stack') || caseStudy);
}
document.addEventListener('visibilitychange', syncReelPlayback);

const engagementDuration = { likes: 3400, comments: 2200, shares: 2800 };

const formatEngagementNumber = (value) => {
  const locale = currentLanguage === 'ar' ? 'ar' : currentLanguage === 'he' ? 'he' : currentLanguage === 'fr' ? 'fr-FR' : 'en';
  return new Intl.NumberFormat(locale).format(value);
};

const renderEngagementNumbers = () => {
  engagementCounters.forEach((counter) => {
    const value = Number(counter.dataset.current || 0);
    counter.textContent = formatEngagementNumber(value);
  });
};

const animateEngagementCounters = () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = Array.from(engagementCounters, (counter) => ({
    counter,
    target: Number(counter.dataset.target || 0),
    duration: engagementDuration[counter.dataset.engagement] || engagementDuration.shares
  }));
  counters.forEach(({ counter, target }) => { counter.dataset.current = String(reduceMotion ? target : 0); });
  renderEngagementNumbers();
  if (reduceMotion || !counters.length) return;

  const startedAt = performance.now();
  const tick = (now) => {
    let isRunning = false;
    counters.forEach(({ counter, target, duration }) => {
      if (counter.dataset.interacted === 'true') return;
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.dataset.current = String(Math.round(target * eased));
      counter.textContent = formatEngagementNumber(Number(counter.dataset.current));
      if (progress < 1) isRunning = true;
    });
    if (isRunning) window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);
};

const announceInstagramAction = (message) => {
  if (instagramStatus) instagramStatus.textContent = message;
};

const setCounterValue = (name, value) => {
  const counter = document.querySelector(`[data-engagement="${name}"]`);
  if (!counter) return;
  counter.dataset.interacted = 'true';
  counter.dataset.current = String(value);
  counter.textContent = formatEngagementNumber(value);
};

instagramLikeButton?.addEventListener('click', () => {
  const liked = instagramLikeButton.getAttribute('aria-pressed') !== 'true';
  const counter = document.querySelector('[data-engagement="likes"]');
  const baseValue = Number(counter?.dataset.target || 0);
  instagramLikeButton.setAttribute('aria-pressed', String(liked));
  instagramLikeButton.setAttribute('aria-label', liked ? 'Unlike this post' : 'Like this post');
  setCounterValue('likes', baseValue + (liked ? 1 : 0));
  announceInstagramAction(liked ? 'Post liked.' : 'Like removed.');
});

instagramShareButton?.addEventListener('click', async () => {
  const shareData = {
    title: document.title,
    text: 'Take a look at Sundos Gutty’s content and organic growth portfolio.',
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      announceInstagramAction('Share options opened.');
    } else {
      await navigator.clipboard.writeText(window.location.href);
      announceInstagramAction('Portfolio link copied to your clipboard.');
    }
    const counter = document.querySelector('[data-engagement="shares"]');
    setCounterValue('shares', Number(counter?.dataset.target || 0) + 1);
  } catch (error) {
    if (error?.name !== 'AbortError') announceInstagramAction('Sharing is not available in this browser.');
  }
});

const savedPortfolio = localStorage.getItem('sundos-portfolio-saved') === 'true';
instagramSaveButton?.setAttribute('aria-pressed', String(savedPortfolio));
instagramSaveButton?.classList.toggle('is-saved', savedPortfolio);
instagramSaveButton?.setAttribute('aria-label', savedPortfolio ? 'Remove saved portfolio' : 'Save this portfolio');
instagramSaveButton?.addEventListener('click', () => {
  const saved = instagramSaveButton.getAttribute('aria-pressed') !== 'true';
  instagramSaveButton.setAttribute('aria-pressed', String(saved));
  instagramSaveButton.classList.toggle('is-saved', saved);
  instagramSaveButton.setAttribute('aria-label', saved ? 'Remove saved portfolio' : 'Save this portfolio');
  localStorage.setItem('sundos-portfolio-saved', String(saved));
  announceInstagramAction(saved ? 'Portfolio saved in this browser.' : 'Saved portfolio removed.');
});

const renderStory = (nextIndex) => {
  if (!storyViewer || !storyImage || !storyPlace) return;
  storyIndex = Math.max(0, Math.min(stories.length - 1, nextIndex));
  const story = stories[storyIndex];
  storyImage.src = story.src;
  storyImage.alt = story.alt[currentLanguage] || story.alt.en;
  storyImage.style.objectPosition = story.position;
  storyPlace.textContent = story.place[currentLanguage] || story.place.en;
  seenStories.add(storyIndex);
  if (seenStories.size === stories.length) markStoryViewed();

  storyProgress.forEach((bar, index) => {
    bar.classList.remove('is-complete', 'is-running');
    if (index < storyIndex) bar.classList.add('is-complete');
  });

  const activeProgress = storyProgress[storyIndex];
  if (activeProgress) {
    void activeProgress.offsetWidth;
    activeProgress.classList.add('is-running');
  }

  window.clearTimeout(storyTimer);
  storyTimer = window.setTimeout(() => {
    if (storyIndex < stories.length - 1) renderStory(storyIndex + 1);
    else closeStory();
  }, 5000);
};

const openStory = () => {
  if (!storyViewer) return;
  storyOpenedBy = document.activeElement;
  storyViewer.hidden = false;
  document.body.classList.add('story-open');
  renderStory(0);
  window.clearTimeout(storyHintTimer);
  storyHint?.classList.remove('is-hidden');
  storyHintTimer = window.setTimeout(() => storyHint?.classList.add('is-hidden'), 3200);
  storyCloseButton?.focus();
};

const markStoryViewed = () => {
  storyAvatar?.classList.add('is-viewed');
};

const closeStory = () => {
  if (!storyViewer) return;
  window.clearTimeout(storyTimer);
  window.clearTimeout(storyHintTimer);
  storyViewer.hidden = true;
  document.body.classList.remove('story-open');
  storyOpenedBy?.focus?.();
};

const hideStoryHint = () => {
  window.clearTimeout(storyHintTimer);
  storyHint?.classList.add('is-hidden');
};

storyOpenButtons.forEach((button) => button.addEventListener('click', openStory));
storyCloseButton?.addEventListener('click', closeStory);
document.querySelector('[data-story-prev]')?.addEventListener('click', () => {
  hideStoryHint();
  renderStory((storyIndex - 1 + stories.length) % stories.length);
});
document.querySelector('[data-story-next]')?.addEventListener('click', () => {
  hideStoryHint();
  renderStory((storyIndex + 1) % stories.length);
});
storyViewer?.addEventListener('click', (event) => {
  if (event.target === storyViewer) closeStory();
});
document.addEventListener('keydown', (event) => {
  if (storyViewer?.hidden) return;
  if (event.key === 'Escape') closeStory();
  if (event.key === 'ArrowLeft') {
    hideStoryHint();
    renderStory((storyIndex - 1 + stories.length) % stories.length);
  }
  if (event.key === 'ArrowRight') {
    hideStoryHint();
    renderStory((storyIndex + 1) % stories.length);
  }
});

const openProofViewer = (button) => {
  if (!proofViewer || !proofViewerImage) return;
  const image = button.querySelector('img');
  if (!image) return;
  proofViewerImage.src = image.currentSrc || image.src;
  proofViewerImage.alt = image.alt;
  proofViewerImage.classList.remove('is-zoomed');
  proofViewer.showModal();
};

proofOpenButtons.forEach((button) => button.addEventListener('click', () => openProofViewer(button)));
proofViewerClose?.addEventListener('click', () => proofViewer?.close());
const toggleProofZoom = () => {
  proofViewerImage.classList.toggle('is-zoomed');
  proofViewerImage.scrollIntoView({ block: 'start', behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
};
proofViewerImage?.addEventListener('click', toggleProofZoom);
proofViewerImage?.addEventListener('keydown', (event) => {
  if (!['Enter', ' '].includes(event.key)) return;
  event.preventDefault();
  toggleProofZoom();
});
proofViewer?.addEventListener('click', (event) => {
  if (event.target !== proofViewer) return;
  const bounds = proofViewer.getBoundingClientRect();
  const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  if (!inside) proofViewer.close();
});
proofViewer?.addEventListener('close', () => {
  proofViewerImage?.classList.remove('is-zoomed');
});

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const highlightCode = (value) => escapeHtml(value).replace(/^const/, '<span class="code-dim">const</span>').replace(/(&quot;.*?&quot;)/g, '<span>$1</span>');

const typeCode = (language) => {
  if (!codeElement) return;
  window.clearTimeout(typingTimer);
  const value = codeTemplates[language] || codeTemplates.en;
  codeCursor?.removeAttribute('hidden');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    codeElement.innerHTML = highlightCode(value);
    codeCursor?.setAttribute('hidden', '');
    return;
  }
  codeElement.textContent = '';
  let index = 0;
  const tick = () => {
    codeElement.textContent = value.slice(0, index);
    index += 1;
    if (index <= value.length) typingTimer = window.setTimeout(tick, 14);
    else {
      codeElement.innerHTML = highlightCode(value);
      codeCursor?.setAttribute('hidden', '');
    }
  };
  tick();
};

const setLanguage = (language, persist = true) => {
  const nextLanguage = ['en', 'ar', 'he', 'fr'].includes(language) ? language : 'en';
  const languageNames = { en: 'English', ar: 'العربية', he: 'עברית', fr: 'Français' };
  currentLanguage = nextLanguage;
  document.documentElement.lang = nextLanguage;
  document.documentElement.dir = ['ar', 'he'].includes(nextLanguage) ? 'rtl' : 'ltr';
  languageButtons.forEach((button) => button.setAttribute('aria-checked', String(button.dataset.language === nextLanguage)));
  languageTrigger?.setAttribute('aria-label', `Choose language. Current language: ${languageNames[nextLanguage]}`);
  translateTextNodes(nextLanguage);
  nav?.setAttribute('aria-label', nextLanguage === 'ar' ? 'التنقل الرئيسي' : nextLanguage === 'he' ? 'ניווט ראשי' : nextLanguage === 'fr' ? 'Navigation principale' : 'Primary navigation');
  languageOptions?.setAttribute('aria-label', nextLanguage === 'ar' ? 'لغة الموقع' : nextLanguage === 'he' ? 'שפת האתר' : nextLanguage === 'fr' ? 'Langue du site' : 'Website language');
  document.querySelector('.brief-tabs')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'اختر مهمة تسويقية' : nextLanguage === 'he' ? 'בחירת בריף שיווקי' : nextLanguage === 'fr' ? 'Choisir un brief marketing' : 'Choose a marketing brief');
  const heroPortrait = document.querySelector('.instagram-media img');
  const humanPortrait = document.querySelector('.human-portrait img');
  if (heroPortrait) heroPortrait.alt = nextLanguage === 'ar' ? 'سندس غطي تجلس في الخارج قرب الماء' : nextLanguage === 'he' ? 'סונדוס גוטי יושבת בחוץ ליד המים' : nextLanguage === 'fr' ? 'Sundos Gutty assise dehors près de l’eau' : 'Sundos Gutty seated outdoors by the water';
  if (humanPortrait) humanPortrait.alt = nextLanguage === 'ar' ? 'سندس غطي، مسوّقة محتوى ونمو عضوي' : nextLanguage === 'he' ? 'סונדוס גוטי, אשת שיווק תוכן וצמיחה אורגנית' : nextLanguage === 'fr' ? 'Sundos Gutty, spécialiste du contenu et de la croissance organique' : 'Sundos Gutty, content and organic growth marketer';
  document.querySelector('.growth-proof')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'نمو جمهور إنستغرام من 1.2K إلى 26.2K متابع، بزيادة قدرها 2,083 بالمئة' : nextLanguage === 'he' ? 'צמיחת קהל האינסטגרם מ־1.2K ל־26.2K עוקבים, עלייה של 2,083 אחוזים' : nextLanguage === 'fr' ? 'Croissance de l’audience Instagram de 1,2 K à 26,2 K abonnés, soit une hausse de 2 083 pour cent' : 'Instagram audience growth from 1.2K to 26.2K followers, a 2,083 percent increase');
  document.querySelector('.hero-collage')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'منشور بصورة بأسلوب إنستغرام' : nextLanguage === 'he' ? 'פוסט תמונה בסגנון אינסטגרם' : nextLanguage === 'fr' ? 'Publication photo au style Instagram' : 'Instagram-style portrait post');
  document.querySelector('.instagram-actions')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'عدادات تفاعل متحركة للزينة' : nextLanguage === 'he' ? 'מונה מעורבות מונפש ודקורטיבי' : nextLanguage === 'fr' ? 'Compteurs d’engagement animés et décoratifs' : 'Decorative animated engagement counters');
  document.querySelector('.instagram-save')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'حفظ' : nextLanguage === 'he' ? 'שמירה' : nextLanguage === 'fr' ? 'Enregistrer' : 'Save');
  storyOpenButtons.forEach((button) => button.setAttribute('aria-label', nextLanguage === 'ar' ? 'فتح قصة سندس غطي' : nextLanguage === 'he' ? 'פתיחת הסטורי של סונדוס גוטי' : nextLanguage === 'fr' ? 'Ouvrir la story de Sundos Gutty' : 'Open Sundos Gutty’s story'));
  document.querySelector('.story-shell')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'قصة سندس غطي على إنستغرام' : nextLanguage === 'he' ? 'הסטורי של סונדוס גוטי באינסטגרם' : nextLanguage === 'fr' ? 'Story Instagram de Sundos Gutty' : 'Sundos Gutty’s Instagram story');
  storyCloseButton?.setAttribute('aria-label', nextLanguage === 'ar' ? 'إغلاق القصة' : nextLanguage === 'he' ? 'סגירת הסטורי' : nextLanguage === 'fr' ? 'Fermer la story' : 'Close story');
  document.querySelector('[data-story-prev]')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'القصة السابقة' : nextLanguage === 'he' ? 'הסטורי הקודם' : nextLanguage === 'fr' ? 'Story précédente' : 'Previous story');
  document.querySelector('[data-story-next]')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'القصة التالية' : nextLanguage === 'he' ? 'הסטורי הבא' : nextLanguage === 'fr' ? 'Story suivante' : 'Next story');
  document.querySelector('.proof-gallery')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'أدلة نمو وأداء إنستغرام' : nextLanguage === 'he' ? 'הוכחות לצמיחה ולביצועים באינסטגרם' : nextLanguage === 'fr' ? 'Preuves de croissance et de performance Instagram' : 'Instagram growth and performance evidence');
  document.querySelector('.case-explorer')?.setAttribute('aria-label', nextLanguage === 'ar' ? 'استكشف دراسة حالة TravelMa3Sundos' : nextLanguage === 'he' ? 'בחינת מקרה TravelMa3Sundos' : nextLanguage === 'fr' ? 'Explorer l’étude de cas TravelMa3Sundos' : 'Explore the TravelMa3Sundos case study');
  proofCards.forEach((card, index) => {
    const item = proofItems[index];
    const cardImage = card.querySelector('img');
    if (cardImage && item) cardImage.alt = item.alt[nextLanguage] || item.alt.en;
  });
  document.title = nextLanguage === 'ar' ? 'تسويق المحتوى والنمو العضوي | سندس غطي' : nextLanguage === 'he' ? 'שיווק תוכן וצמיחה אורגנית | סונדוס גוטי' : nextLanguage === 'fr' ? 'Contenu et croissance organique | Sundos Gutty' : 'Content & Organic Growth Marketer | Sundos Gutty';
  document.querySelector('meta[name="description"]')?.setAttribute('content', nextLanguage === 'ar' ? 'سندس غطي مسوّقة محتوى ونمو عضوي تجمع بين فهم الجمهور والاستراتيجية الاجتماعية وSEO وأربع سنوات في تطوير البرمجيات.' : nextLanguage === 'he' ? 'סונדוס גוטי היא אשת שיווק תוכן וצמיחה אורגנית שמשלבת הבנת קהל, אסטרטגיית סושיאל, SEO וארבע שנות פיתוח תוכנה.' : nextLanguage === 'fr' ? 'Sundos Gutty est spécialiste du contenu et de la croissance organique, avec une approche mêlant audience, stratégie sociale, SEO et quatre ans de développement logiciel.' : 'Content and organic growth marketer Sundos Gutty combines social strategy, SEO, audience insight and four years of software development to build useful content.');
  renderEngagementNumbers();
  updateReelSoundButtons();
  if (storyViewer && !storyViewer.hidden) renderStory(storyIndex);
  buildContinuousTicker();
  renderBrief(currentBrief, false);
  if (terminalActivated) typeCode(nextLanguage);
  if (persist) localStorage.setItem('sundos-language', nextLanguage);
};

const setLanguageMenuOpen = (isOpen) => {
  if (!languageMenu || !languageTrigger) return;
  languageMenu.classList.toggle('is-open', isOpen);
  languageTrigger.setAttribute('aria-expanded', String(isOpen));
};

languageTrigger?.addEventListener('click', (event) => {
  event.stopPropagation();
  setLanguageMenuOpen(!languageMenu?.classList.contains('is-open'));
});

languageButtons.forEach((button) => button.addEventListener('click', () => {
  setLanguage(button.dataset.language);
  setLanguageMenuOpen(false);
  languageTrigger?.focus();
}));

languageMenu?.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  setLanguageMenuOpen(false);
  languageTrigger?.focus();
});

document.addEventListener('click', (event) => {
  if (!languageMenu?.contains(event.target)) setLanguageMenuOpen(false);
});

const enableLiveReactions = () => {
  if (!liveReactions) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reactionTypes = ['heart', 'heart', 'heart', 'comment', 'share', 'save'];
  const reactionIcons = {
    heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>',
    comment: '<svg viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M5 3h14v18l-7-4-7 4Z"/></svg>'
  };
  let spawnTimer;
  let isVisible = false;

  const clearReactions = () => {
    window.clearTimeout(spawnTimer);
    liveReactions.replaceChildren();
  };

  const spawnReaction = () => {
    if (!isVisible || document.hidden || reducedMotion.matches) return;
    if (liveReactions.childElementCount < 8) {
      const bounds = liveReactions.getBoundingClientRect();
      const type = reactionTypes[Math.floor(Math.random() * reactionTypes.length)];
      const reaction = document.createElement('span');
      const size = Math.max(16, Math.min(27, bounds.width * (.045 + Math.random() * .018)));
      reaction.className = `live-reaction live-reaction-${type}`;
      reaction.innerHTML = reactionIcons[type];
      reaction.style.setProperty('--reaction-x', `${54 + Math.random() * 36}%`);
      reaction.style.setProperty('--reaction-size', `${size.toFixed(1)}px`);
      reaction.style.setProperty('--reaction-duration', `${(2.25 + Math.random() * 1.55).toFixed(2)}s`);
      reaction.style.setProperty('--reaction-travel', `${Math.max(145, bounds.height * (.78 + Math.random() * .14)).toFixed(1)}px`);
      reaction.style.setProperty('--reaction-drift', `${(-30 + Math.random() * 60).toFixed(1)}px`);
      reaction.style.setProperty('--reaction-rotate', `${(-9 + Math.random() * 18).toFixed(1)}deg`);
      reaction.style.setProperty('--reaction-spin', `${(-11 + Math.random() * 22).toFixed(1)}deg`);
      reaction.addEventListener('animationend', () => reaction.remove(), { once: true });
      liveReactions.appendChild(reaction);
    }
    spawnTimer = window.setTimeout(spawnReaction, 300 + Math.random() * 400);
  };

  const syncReactions = () => {
    window.clearTimeout(spawnTimer);
    if (!isVisible || document.hidden || reducedMotion.matches) {
      clearReactions();
      return;
    }
    spawnTimer = window.setTimeout(spawnReaction, 120);
  };

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = Boolean(entry?.isIntersecting);
    syncReactions();
  }, { threshold: .15 });
  observer.observe(liveReactions);
  document.addEventListener('visibilitychange', syncReactions);
  reducedMotion.addEventListener?.('change', syncReactions);
};

const loaderStartedAt = performance.now();
const dismissPageLoader = () => {
  if (loaderDismissed) return;
  loaderDismissed = true;
  const minimumDisplay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : 520;
  const delay = Math.max(0, minimumDisplay - (performance.now() - loaderStartedAt));
  window.setTimeout(() => {
    document.documentElement.classList.add('is-ready');
    window.setTimeout(() => {
      document.documentElement.classList.remove('is-loading', 'is-ready');
      if (pageLoader) pageLoader.hidden = true;
    }, 460);
  }, delay);
};

if (document.readyState === 'complete') dismissPageLoader();
else window.addEventListener('load', dismissPageLoader, { once: true });
window.setTimeout(dismissPageLoader, 3500);

document.documentElement.lang = 'en';
document.documentElement.dir = 'ltr';
localStorage.removeItem('sundos-language');
renderBrief(currentBrief, false);
animateEngagementCounters();
enableLiveReactions();
document.fonts?.ready.then(buildContinuousTicker);
window.addEventListener('resize', () => {
  window.clearTimeout(tickerResizeTimer);
  tickerResizeTimer = window.setTimeout(buildContinuousTicker, 120);
});

const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const terminal = document.querySelector('.terminal');
if (terminal) {
  const terminalObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      terminalActivated = true;
      typeCode('en');
      terminalObserver.disconnect();
    }
  }, { threshold: 0.45 });
  terminalObserver.observe(terminal);
}

document.querySelector('[data-year]').textContent = new Date().getFullYear();


/* Depth on scroll: parallax layers, staggered screenshots, timeline progress, project scroll-spy */
{
  const depthMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const depthItems = Array.from(document.querySelectorAll('[data-depth]'));
  const depthGroups = Array.from(document.querySelectorAll('[data-depth-group]'));
  const timelineEl = document.querySelector('[data-timeline]');
  const indexLinks = Array.from(document.querySelectorAll('.work-index a'));
  const projects = indexLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let depthFrame = 0;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const updateDepth = () => {
    depthFrame = 0;
    const vh = window.innerHeight || 1;
    if (depthMotion.matches) {
      depthItems.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        const p = clamp(((r.top + r.height / 2) - vh / 2) / vh, -1, 1);
        el.style.setProperty('--depth', p.toFixed(3));
      });
      depthGroups.forEach((group) => {
        const r = group.getBoundingClientRect();
        const enter = clamp((vh - r.top) / (vh * .7), 0, 1);
        group.style.setProperty('--enter', enter.toFixed(3));
      });
    }
    if (timelineEl) {
      const r = timelineEl.getBoundingClientRect();
      const fill = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1);
      timelineEl.style.setProperty('--fill', fill.toFixed(3));
    }
    if (projects.length) {
      let active = -1;
      projects.forEach((project, i) => { const r = project.getBoundingClientRect(); if (r.top < vh * .45 && r.bottom > vh * .45) active = i; });
      indexLinks.forEach((link, i) => {
        link.classList.toggle('is-current', i === active);
        if (i === active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }
  };
  const requestDepth = () => { if (!depthFrame) depthFrame = requestAnimationFrame(updateDepth); };
  window.addEventListener('scroll', requestDepth, { passive: true });
  window.addEventListener('resize', requestDepth);
  depthMotion.addEventListener?.('change', () => {
    if (!depthMotion.matches) {
      depthItems.forEach((el) => el.style.removeProperty('--depth'));
      depthGroups.forEach((el) => el.style.removeProperty('--enter'));
    }
    requestDepth();
  });
  document.documentElement.classList.add('has-depth');
  updateDepth();
}

/* Carousel */
document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('[data-carousel-track]');
  const slides = Array.from(track.children);
  const count = carousel.querySelector('[data-carousel-count]');
  const prev = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');
  const current = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = (i) => {
    const index = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: index * track.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const update = () => {
    const i = current();
    if (count) count.textContent = `${i + 1} / ${slides.length}`;
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i >= slides.length - 1;
  };
  prev?.addEventListener('click', () => go(current() - 1));
  next?.addEventListener('click', () => go(current() + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
  });
  let t;
  track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
  update();
});
