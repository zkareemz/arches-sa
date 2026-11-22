export interface PrivacyStandardBadge {
  name: string;
  description: string;
}

export interface PrivacySubsection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: PrivacySubsection[];
  callout?: {
    badge?: string;
    title: string;
    text: string;
    type?: "info" | "highlight" | "warning";
  };
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
}

export interface PrivacyContactBox {
  title: string;
  description: string;
  entityName: string;
  addressLabel: string;
  address: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  authorityLabel: string;
  authorityText: string;
  authorityUrl?: string;
}

export interface PrivacyContent {
  title: string;
  subtitle: string;
  eyebrow: string;
  lastUpdatedLabel: string;
  lastUpdated: string;
  intro: string;
  analytics: string;
  video: string;
  standardsNotice: string;
  standards: PrivacyStandardBadge[];
  tocTitle: string;
  sections: PrivacySection[];
  contactBox: PrivacyContactBox;
}

export const privacyAr: PrivacyContent = {
  title: "سياسة الخصوصية وملفات تعريف الارتباط",
  subtitle:
    "نلتزم بحماية بياناتك الشخصية وحقوقك الرقمية وفق نظام حماية البيانات الشخصية السعودي (سدايا) وأرقى المعايير الدولية المعمول بها.",
  eyebrow: "الشفافية وحماية البيانات",
  lastUpdatedLabel: "آخر تحديث",
  lastUpdated: "نوفمبر 2026",
  intro:
    "توضح هذه السياسة كيفية قيام شركة أقواس للاستشارات الهندسية بجمع ومعالجة وحماية بياناتك الشخصية عند استخدام موقعنا الإلكتروني، مع بيان سياسة ملفات تعريف الارتباط والأسس النظامية وحقوقك المكفولة نظاماً.",
  analytics:
    "قد يستخدم الموقع Plausible Analytics لقياس الزيارات والتفاعلات بصورة إجمالية دون استخدام ملفات تعريف ارتباط دائمة أو جمع بيانات شخصية محددة للهوية.",
  video:
    "تُخزّن صور معاينة الفيديو على هذا الموقع محلياً. لا يتصل المشغل بخدمات YouTube ولا تُحمّل أي ملفات تتبع إلا بعد اختيارك تشغيل الفيديو عمداً.",
  standardsNotice:
    "صُممت هذه السياسة لتتوافق بصورة تكاملية وشاملة مع الأنظمة السعودية والمعايير الدولية الرائدة في حماية الخصوصية ومكافحة التتبع غير المشروع:",
  standards: [
    {
      name: "نظام حماية البيانات الشخصية السعودي (PDPL)",
      description:
        "المرسوم الملكي م/19 وتعديلاته بالمرسوم م/148 ولوائح الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).",
    },
    {
      name: "اللائحة العامة لحماية البيانات (GDPR)",
      description:
        "المعايير الأوروبية المتقدمة لشفافية معالجة البيانات وضمان حقوق أصحاب البيانات الشخصية (EU 2016/679).",
    },
    {
      name: "المعايير الأمريكية (CCPA / CPRA / CalOPPA)",
      description:
        "قوانين خصوصية المستهلك في كاليفورنيا والولايات المتحدة، بما يشمل حظر بيع أو مشاركة البيانات الشخصية.",
    },
  ],
  tocTitle: "أقسام السياسة",
  sections: [
    {
      id: "overview",
      number: "01",
      title: "من نحن ونطاق السياسة",
      paragraphs: [
        "شركة أقواس للاستشارات الهندسية («أقواس»، «نحن»، «الشركة») هي شركة استشارات وتصميم معماري وإشراف هندسي رائدة ومسجلة في المملكة العربية السعودية ومقرها الرئيسي في مدينة الرياض.",
        "تُعد شركة أقواس هي «جهة التحكم» (Data Controller) المسؤولة نظاماً وقانوناً عن تحديد أغراض ووسائل معالجة أي بيانات شخصية يتم جمعها عبر هذا الموقع الإلكتروني (arches.sa).",
        "موقعنا الإلكتروني عبارة عن منصة تسويقية واستعراضية ثابتة (Static Website) تهدف إلى عرض سابقة أعمالنا في التصميم المعماري والتصميم الداخلي والإشراف الهندسي وإدارة المشاريع، وإتاحة قنوات اتصال مباشرة لمناقشة المشاريع الهندسية مع العملاء والشركاء المحتملين.",
        "تنطبق أحكام هذه السياسة على كل من يزور الموقع أو يتصفح محتواه أو يتواصل معنا من خلال النماذج أو الوسائل الإلكترونية المتاحة.",
      ],
    },
    {
      id: "legal-basis",
      number: "02",
      title: "الأسس النظامية والقانونية لمعالجة البيانات",
      paragraphs: [
        "لا نقوم بجمع أو معالجة أي بيانات شخصية إلا بموجب سند نظامي مشروع ومعترف به وفقاً لأحكام المادتين (5) و(6) من نظام حماية البيانات الشخصية السعودي والمادة (6) من اللائحة الأوروبية GDPR:",
      ],
      bullets: [
        "الموافقة الصريحة (Consent): عند قيامك بتعبئة نموذج التواصل الإلكتروني أو مراسلتنا طوعاً عبر البريد الإلكتروني أو واتساب، فإنك تمنحنا موافقتك الصريحة لمعالجة البيانات المزودة للتواصل معك والرد على استفسارك.",
        "الخطوات التعاقدية وما قبل التعاقد (Pre-contractual Steps): معالجة المعلومات الضرورية لإعداد مقترحات التصميم وعروض الأسعار والاستشارات الهندسية وجداول الكميات التي تطلبها بنفسك قبل إبرام الاتفاقيات.",
        "الالتزام بالأنظمة المرعية (Legal Obligations): الامتثال للالتزامات والمتطلبات النظامية والمهنية المقررة في الأنظمة السعودية (مثل متطلبات الهيئة السعودية للمهندسين، ولوائح وزارة التجارة، وهيئة الزكاة والضريبة والجمارك).",
        "المصالح المشروعة (Legitimate Interests): حماية أمن الموقع الإلكتروني، ومكافحة محاولات الاختراق وهجمات حجب الخدمة، وضمان استمرارية وكفاءة البنية التحتية للموقع بما لا يتعارض مع حقوقك ومصالحك الأساسية.",
      ],
    },
    {
      id: "data-collected",
      number: "03",
      title: "البيانات الشخصية التي نجمعها",
      paragraphs: [
        "نتبع نهج «الحد الأدنى من البيانات» (Data Minimization)، فلا نطلب أو نجمع إلا البيانات الضرورية واللازمة لأداء الغرض المطلوب بدقة واحترافية:",
      ],
      subsections: [
        {
          title: "أولاً: بيانات تقدمها أنت بمحض إرادتك",
          bullets: [
            "بيانات الهوية والتواصل: الاسم الكامل، اسم المنشأة أو الشركة (إن وجدت)، وعنوان البريد الإلكتروني، ورقم الهاتف أو الجوال.",
            "بيانات الاستفسار والمشروع: تفاصيل المشروع المعماري أو الإنشائي، موقع الأرض أو العقار التقريبي، المتطلبات التصميمية، والرسائل أو الملاحظات التي ترفقها في نموذج الاستفسار.",
            "سجلات المراسلات: سجل الاتصالات والرسائل المتبادلة في حال تواصلت معنا عبر البريد الإلكتروني أو الهاتف أو تطبيق واتساب.",
          ],
        },
        {
          title: "ثانياً: بيانات تقنية تُجمع تلقائياً عند التصفح",
          bullets: [
            "معلومات الخادم القياسية: عنوان بروتوكول الإنترنت (IP Address) بصيغة مختصرة ومشفرة عند الإمكان، ونوع المتصفح وإصداره، ونظام التشغيل، ونوع الجهاز المستخدم.",
            "بيانات التفاعل التشغيلية: تاريخ ووقت الزيارة، مدة التصفح، والصفحات المستعرضة، ورابط الإحالة (Referrer URL) لغايات تحليل الأداء والأمان فقط.",
            "التفضيلات المخزنة محلياً: نحفظ خيارك المفضل لمظهر الموقع (داكن أو فاتح أو حسب النظام) عبر التخزين المحلي (LocalStorage) على متصفحك دون ربطه بأي معرّف شخصي.",
          ],
        },
      ],
      callout: {
        badge: "حظر البيانات الحساسة",
        title: "لا نجمع بيانات شخصية حساسة إطلاقاً",
        text: "نؤكد أن موقعنا لا يطلب ولا يجمع ولا يعالج بأي شكل أي بيانات شخصية حساسة (مثل البيانات الصحية، أو الحيوية البيومترية، أو البيانات الائتمانية والبنكية، أو الآراء السياسية والدينية، أو السجلات الجنائية).",
        type: "highlight",
      },
    },
    {
      id: "purposes",
      number: "04",
      title: "أغراض معالجة البيانات واستخدامها",
      paragraphs: [
        "نستخدم البيانات الشخصية التي نجمعها حصراً للأغراض المشروعة والمحددة الآتية:",
      ],
      bullets: [
        "الرد على الاستفسارات الهندسية وطلبات عروض الأسعار وجدولة اللقاءات الاستشارية والميدانية.",
        "إعداد مقترحات التصميم المعماري والدراسات الهندسية وإدارة المشاريع للعملاء.",
        "التواصل المهني المستمر بشأن مراحل تطور المشاريع والمخرجات التصميمية والتعاقدية.",
        "صيانة وأمن الموقع الإلكتروني، واكتشاف الأخطاء الفنية، وحماية الموقع من الهجمات السيبرانية والبرمجيات الخبيثة.",
        "قياس كفاءة المنصة وسرعة استجابتها بصورة إحصائية مجردة لتحسين تجربة المستخدمين.",
        "الامتثال للمتطلبات الإجرائية والتنظيمية في المملكة العربية السعودية وإثبات التعاملات المهنية متى ما دعت الحاجة نظاماً.",
      ],
    },
    {
      id: "cookies",
      number: "05",
      title: "ملفات تعريف الارتباط وتقنيات التتبع (Cookies & Local Storage)",
      paragraphs: [
        "ملفات تعريف الارتباط (Cookies) وتقنيات التخزين المحلي (LocalStorage) هي عناصر بيانات رقمية صغيرة تُخزن في ذاكرة متصفح جهازك لتمكين الموقع من تذكر تفضيلاتك وتسهيل التصفح.",
        "موقعنا مصمم كمنصة ثابتة وخفيفة قائمة على احترام الخصوصية بصورة جذرية؛ لذلك لا نستخدم ملفات تعريف ارتباط تتبعية لأغراض الإعلانات الموجهة أو جمع بيانات الملفات الشخصية السلوكية.",
      ],
      subsections: [
        {
          title: "تصنيف التقنيات المستخدمة على موقع أقواس:",
          bullets: [
            "ملفات التخزين الضرورية والتقنية (Strictly Necessary): تتضمن مفتاح التخزين المحلي (theme) الذي يحفظ وضعية العرض المفضلة لديك (الوضع الليلي أو النهاري). هذه التقنية لا تحتوي على أي معلومات شخصية ولا تتصل بخوادم خارجية.",
            "التحليلات المراعية للخصوصية (Privacy-Friendly Analytics): قد يستخدم الموقع أداة Plausible Analytics لقياس عدد الزيارات ومصادرها بصورة إجمالية غير محددة للهوية ودون استخدام ملفات تعريف ارتباط (Cookie-less)، وبما يضمن عدم تعقب الزائر عبر المواقع الأخرى.",
            "خدمات ومحتوى الطرف الثالث (Third-Party Integrations):",
          ],
        },
      ],
      table: {
        caption: "جدول تقنيات التخزين وملفات تعريف الارتباط على موقع أقواس",
        headers: [
          "اسم التقنية / المفتاح",
          "المزود / النطاق",
          "الفئة والغرض",
          "مدة الصلاحية / البقاء",
        ],
        rows: [
          [
            "theme (LocalStorage)",
            "arches.sa (محلي)",
            "ضروري تقنياً — يحفظ تفضيل مظهر الموقع (داكن / فاتح)",
            "دائم على جهازك حتى تقوم بمسح بيانات التصفح",
          ],
          [
            "Web3Forms API",
            "api.web3forms.com",
            "ضروري تشغيلياً — يمرر رسالة نموذج الاتصال بأمان عبر بروتوكول TLS",
            "مؤقت أثناء عملية إرسال النموذج فقط (لا ملفات تتبع)",
          ],
          [
            "Plausible Analytics (اختياري)",
            "plausible.io (أو نطاقنا)",
            "تحليلات إجمالية — إحصاءات زيارات الموقع بدون ملفات تعريف ارتباط وبدون معرفات",
            "بدون كوكيز (Cookie-less) بالكامل",
          ],
          [
            "مشغل YouTube (المشاريع)",
            "youtube-nocookie.com / Google",
            "وسائط تفاعلية — يُحمّل فقط عندما تضغط عمداً على زر تشغيل فيديو المشروع",
            "جلسة أو فترات يحددها YouTube وفق سياسته بعد التشغيل",
          ],
          [
            "خريطة الموقع (Leaflet / OSM)",
            "openstreetmap.org",
            "عرض الموقع الجغرافي لمكتبنا بالرياض عند فتح تبويب الخريطة",
            "مؤقت في ذاكرة التخزين المؤقت للمتصفح",
          ],
        ],
      },
      callout: {
        badge: "كيفية التحكم في الكوكيز",
        title: "إدارة تفضيلات المتصفح وإلغاء الكوكيز",
        text: "يمكنك في أي وقت ضبط إعدادات متصفحك (Google Chrome, Apple Safari, Mozilla Firefox, Microsoft Edge) لحظر ملفات تعريف الارتباط أو مسح بيانات التخزين المحلي. ونظراً لطبيعة موقعنا الثابتة، فإن حظر هذه التقنيات لن يؤثر إطلاقاً على تصفحك للمشاريع والخدمات.",
        type: "info",
      },
    },
    {
      id: "sharing-disclosure",
      number: "06",
      title: "مشاركة البيانات والإفصاح للغير",
      paragraphs: [
        "نلتزم بأعلى معايير الأمانة والسرية المهنية، ونعلن بشكل واضح وقاطع الآتي:",
      ],
      bullets: [
        "حظر بيع ومقايضة البيانات (No Sale of Personal Information): شركة أقواس لا تبيع، ولا تؤجر، ولا تقايض، ولا تتربح تجارياً من بيع بياناتك الشخصية لأي جهة تحت أي ظرف كان (امتثالاً لنظام PDPL ولأحكام قانون CCPA/CPRA).",
        "حظر المشاركة للإعلانات السلوكية: لا نشارك بياناتك مع شبكات إعلانية أو وسطاء بيانات بغرض استهدافك بإعلانات سلوكية متقاطعة (Cross-Context Behavioral Advertising).",
        "معالجو البيانات المعتمدون (Data Processors): نتعامل فقط مع مزودي خدمات بنية تحتية تقنية موثوقين وملتزمين بأعلى معايير الأمان وحماية البيانات (مثل شركة Google Cloud / Firebase Hosting لاستضافة الموقع الثابت، وWeb3Forms لنقل رسائل النماذج بأمان إلى بريدنا الرسمي).",
        "الإفصاح الإلزامي نظاماً: لا نفصح عن بياناتك لأي جهة حكومية أو قضائية إلا استجابةً لأمر قضائي نافذ أو لطلب نظامي رسمي صادر عن جهة مختصة بموجب الأنظمة النافذة في المملكة العربية السعودية.",
      ],
    },
    {
      id: "cross-border",
      number: "07",
      title: "نقل البيانات خارج المملكة العربية السعودية",
      paragraphs: [
        "تتم إدارة وعمليات شركة أقواس داخل أراضي المملكة العربية السعودية، وتبقى البيانات التشغيلية الأساسية مرتبطة بمكتبنا في الرياض.",
        "امتثالاً لأحكام الفصل الخامس من نظام حماية البيانات الشخصية السعودي ولائحته التنفيذية المتعلقة بنقل البيانات الشخصية إلى خارج المملكة، وكذلك أحكام الفصل الخامس من اللائحة الأوروبية GDPR:",
      ],
      bullets: [
        "في حال تطلب تقديم الخدمات الرقمية (مثل شبكات توصيل المحتوى العالمية CDN أو استضافة السحابة الآمنة) نقل بيانات تقنية مجردة خارج المملكة، فإن ذلك يتم حصراً إلى دول أو أطراف توفر مستوى مناسباً من الحماية للبيانات يماثل المستوى المعمول به في المملكة.",
        "نعتمد البنود التعاقدية القياسية (Standard Contractual Clauses) والتعهدات الملزمة التي تفرض على مقدمي الخدمات حماية البيانات وضمان عدم استغلالها أو معالجتها لغير الأغراض المتفق عليها.",
        "تتم جميع عمليات النقل وفق الضوابط والتعليمات المعتمدة من الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).",
      ],
    },
    {
      id: "retention-security",
      number: "08",
      title: "الاحتفاظ بالبيانات وأمن المعلومات",
      paragraphs: [
        "نحتفظ بالبيانات الشخصية فقط للمدة الزمنية اللازمة لتحقيق الأغراض التي جُمعت من أجلها، أو للوفاء بالمدد الإلزامية التي تشترطها الأنظمة واللوائح السعودية (مثل حفظ سجلات المشاريع الهندسية والفواتير والتعاقدات وفقاً للأنظمة التجارية والضريبية).",
        "بمجرد انتهاء الغرض من حفظ البيانات أو انتهاء المدة النظامية المقررة، نقوم بإتلاف البيانات ومسحها نهائياً بطريقة آمنة تمنع استرجاعها أو التعرف على صاحبها.",
      ],
      subsections: [
        {
          title: "التدابير الفنية والتنظيمية لحماية البيانات:",
          bullets: [
            "تشفير كامل أثناء النقل باستخدام أحدث بروتوكولات الأمان (HTTPS / TLS 1.3) لضمان حماية المراسلات من التجسس أو الاعتراض.",
            "تطبيق سياسات صارمة للتحكم في الوصول تضمن قصر الاطلاع على البيانات على المهندسين والموظفين المخولين فقط بناءً على الحاجة الملحة للعمل.",
            "مراجعة وفحص دوري للبنية التحتية البرمجية للموقع لمنع أي ثغرات أو منافذ اختراق محتملة.",
          ],
        },
      ],
    },
    {
      id: "user-rights",
      number: "09",
      title: "حقوقك النظامية والقانونية وكيفية ممارستها",
      paragraphs: [
        "يضمن لك نظام حماية البيانات الشخصية السعودي (PDPL) والأنظمة الدولية حزمة من الحقوق الأساسية تجاه بياناتك الشخصية:",
      ],
      subsections: [
        {
          title:
            "أولاً: حقوقك بموجب نظام حماية البيانات الشخصية السعودي (PDPL)",
          bullets: [
            "حق العلم: معرفة المسوغ النظامي والغرض من جمع ومعالجة بياناتك الشخصية وجهة التحكم المسؤولة.",
            "حق الوصول والاطلاع: طلب الاطلاع على بياناتك الشخصية المخزنة لدينا والحصول على نسخة منها بصيغة إلكترونية مقروءة وواضحة، دون أي مقابل مالي.",
            "حق طلب التصحيح: طلب تصحيح أي بيانات غير دقيقة أو قديمة أو استكمال البيانات الناقصة.",
            "حق طلب الإتلاف: طلب مسح وإتلاف بياناتك الشخصية التي لم تعد هناك حاجة نظامية أو تعاقدية للاحتفاظ بها، أو في حال سحب الموافقة.",
            "حق العدول عن الموافقة: يحق لك سحب موافقتك على معالجة البيانات في أي وقت دون أن يؤثر ذلك على مشروعية المعالجة التي تمت قبل سحبها.",
            "حق تقديم شكوى لسدايا: يحق لك تقديم شكوى رسمية إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) بصفتها الجهة الإشرافية المختصة في المملكة.",
          ],
        },
        {
          title:
            "ثانياً: حقوق الزوار بموجب اللائحة الأوروبية العامة لحماية البيانات (GDPR)",
          bullets: [
            "للمستخدمين المقيمين في الاتحاد الأوروبي ممارسة حقوق المواد (15-22) من GDPR: حق الوصول، والتصحيح، والمحو (الحق في النسيان)، وتقييد المعالجة، ونقل البيانات (Portability)، والاعتراض على المعالجة، وحق التقدم بشكوى لسلطة حماية البيانات المحلية في دولتك.",
          ],
        },
        {
          title:
            "ثالثاً: حقوق المستهلكين في الولايات المتحدة (CCPA / CPRA / CalOPPA)",
          bullets: [
            "حق المعرفة والوصول إلى فئات البيانات المجمعة ومصادرها والأغراض التجارية لاستخدامها.",
            "حق طلب حذف البيانات الشخصية وتصحيحها.",
            "حق عدم التمييز: لن نمارس أي تمييز ضدك في جودة الخدمة أو المعاملة بسبب ممارستك لأي من حقوق الخصوصية.",
            "احترام إشارات عدم التتبع: نلتزم باحترام إشارات متصفحك (Do Not Track) وضوابط الخصوصية العالمية (Global Privacy Control).",
          ],
        },
      ],
      callout: {
        badge: "ممارسة حقوقك",
        title: "كيف تقدم طلباً لممارسة حقوقك؟",
        text: "يمكنك ممارسة أي من حقوقك عبر إرسال رسالة إلى بريدنا المخصص: info@arches.sa. سنقوم بمعالجة طلبك والتحقق من هويتك والرد عليك مجاناً خلال مدة لا تتجاوز 30 يوماً من تاريخ استلام الطلب وفقاً للأنظمة السعودية.",
        type: "highlight",
      },
    },
    {
      id: "children",
      number: "10",
      title: "حماية خصوصية الأطفال والقُصّر",
      paragraphs: [
        "خدماتنا وموقعنا الإلكتروني موجهان للبالغين وممثلي الشركات والمؤسسات الراغبين في الاستشارات الهندسية والتصميم المعماري.",
        "لا نقوم بجمع أو طلب أو معالجة أي بيانات شخصية تعود لأشخاص يقل عمرهم عن ثمانية عشر (18) عاماً وفق معايير النظام السعودي، أو ستة عشر (16) عاماً وفق الأنظمة الدولية.",
        "في حال تبيّن لنا جمع أي بيانات عن قاصر عن غير قصد وبدون موافقة صريحة من ولي أمره أو الوصي الشرعي عليه، سنقوم بحذف تلك البيانات من أنظمتنا فوراً.",
      ],
    },
    {
      id: "updates",
      number: "11",
      title: "التعديلات والتحديثات على السياسة",
      paragraphs: [
        "نحتفظ بالحق في مراجعة وتحديث هذه السياسة دورياً لضمان مواكبتها لأحدث التعديلات التشريعية الصادرة عن الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) أو التغيرات التقنية في خدماتنا.",
        "عند إجراء أي تعديلات جوهرية، سيتم نشر النسخة المحدثة على هذه الصفحة مع تحديث تاريخ «آخر تحديث» في أعلى الوثيقة. ويُعد استمرارك في تصفح الموقع بعد هذا التاريخ بمثابة اطلاع وموافقة على الشروط المحدثة.",
      ],
    },
    {
      id: "contact",
      number: "12",
      title: "بيانات التواصل والاستفسارات",
      paragraphs: [
        "إذا كانت لديك أية تساؤلات أو استفسارات حول سياسة الخصوصية وملفات تعريف الارتباط أو ممارسات معالجة البيانات، يسعدنا تواصلك مع المسؤول عن حماية البيانات عبر الوسائل المعتمدة الموضحة أدناه.",
      ],
    },
  ],
  contactBox: {
    title: "المسؤول عن حماية البيانات والاستفسارات",
    description:
      "فريق حماية البيانات لدى شركة أقواس للاستشارات الهندسية مستعد للإجابة على استفساراتك واستقبال طلبات ممارسة الحقوق النظامية.",
    entityName: "شركة أقواس للاستشارات الهندسية (جهة التحكم بالبيانات)",
    addressLabel: "المقر الرئيسي",
    address:
      "شارع الأمير سلمان بن محمد بن سعود، حي الصحافة، الرياض 13315، المملكة العربية السعودية",
    emailLabel: "البريد الإلكتروني للخصوصية",
    email: "info@arches.sa",
    phoneLabel: "الهاتف / واتساب",
    phone: "+966559995768",
    authorityLabel: "الجهة التنظيمية المشرفة",
    authorityText:
      "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) — البوابة الرسمية: sdaia.gov.sa",
    authorityUrl: "https://sdaia.gov.sa",
  },
};

export const privacyEn: PrivacyContent = {
  title: "Privacy & Cookie Policy",
  subtitle:
    "We are committed to protecting your personal data and upholding the highest standards of digital transparency under the Saudi Personal Data Protection Law (PDPL), EU GDPR, and US privacy regulations.",
  eyebrow: "Transparency & Data Protection",
  lastUpdatedLabel: "Last Updated",
  lastUpdated: "November 2026",
  intro:
    "This policy outlines how Arches Architectural Consultants collects, processes, and safeguards personal data through our website, alongside our cookie policy, legal bases, and your statutory data protection rights.",
  analytics:
    "The site may use Plausible Analytics to measure visits and interactions in aggregate without persistent tracking cookies or collecting personally identifiable information.",
  video:
    "Video preview images are hosted locally on this site. The player connects to YouTube servers and loads external resources only after you deliberately choose to play a video.",
  standardsNotice:
    "This policy has been designed to strictly comply with the leading regional and international personal data protection frameworks:",
  standards: [
    {
      name: "Saudi Personal Data Protection Law (PDPL)",
      description:
        "Royal Decree No. M/19, as amended by Royal Decree No. M/148, and the SDAIA Executive Regulations.",
    },
    {
      name: "General Data Protection Regulation (EU GDPR)",
      description:
        "European Union benchmarks for transparent processing and enforceable data subject rights (Regulation EU 2016/679).",
    },
    {
      name: "US Standards (CCPA / CPRA / CalOPPA)",
      description:
        "California and US consumer privacy statutes, including disclosures and our strict 'No Sale or Sharing' commitment.",
    },
  ],
  tocTitle: "Table of Contents",
  sections: [
    {
      id: "overview",
      number: "01",
      title: "About Us & Scope of This Policy",
      paragraphs: [
        "Arches Architectural Consultants ('Arches', 'we', 'us', or 'our') is a distinguished architectural design, engineering supervision, interior design, and project management firm registered in the Kingdom of Saudi Arabia, headquartered in Riyadh.",
        "Arches acts as the 'Data Controller' responsible for determining the purposes and means of processing any personal data collected through this website (arches.sa).",
        "Our website is a static, informational portfolio website designed to showcase our architecture and engineering projects, introduce our design methodology, and provide communication channels for prospective clients to discuss potential projects.",
        "This Privacy & Cookie Policy applies to all visitors, clients, and partners who access our website or communicate with us through our digital touchpoints.",
      ],
    },
    {
      id: "legal-basis",
      number: "02",
      title: "Legal Bases for Processing Personal Data",
      paragraphs: [
        "In compliance with Articles (5) and (6) of the Saudi Personal Data Protection Law (PDPL) and Article (6) of the European GDPR, we only process personal data when supported by a valid legal basis:",
      ],
      bullets: [
        "Explicit Consent: When you submit an inquiry form or voluntarily initiate contact with us via email or WhatsApp, you grant us consent to process the submitted information to respond to your request.",
        "Pre-contractual & Contractual Steps: Processing details necessary to prepare architectural proposals, project scopes of work, fee quotes, or feasibility discussions requested by you prior to entering into a formal agreement.",
        "Legal & Regulatory Obligations: Fulfilling mandatory statutory duties under the laws of Saudi Arabia, including regulations of the Saudi Council of Engineers, the Ministry of Commerce, and Zakat, Tax and Customs Authority (ZATCA).",
        "Legitimate Interests: Maintaining network security, preventing cyber threats or DDoS abuse, and verifying the technical stability and performance of our static website, in a manner that does not override your fundamental rights.",
      ],
    },
    {
      id: "data-collected",
      number: "03",
      title: "Personal Data We Collect",
      paragraphs: [
        "We follow the principle of 'Data Minimization', collecting only the minimal information strictly required to deliver professional engineering consultations:",
      ],
      subsections: [
        {
          title: "1. Information You Voluntarily Provide",
          bullets: [
            "Identity & Contact Details: Full name, company or organization name (if applicable), email address, and phone/mobile number.",
            "Project & Consultation Inquiries: Architectural project type, location hints, design scope, square footage, budget considerations, and message notes included in the enquiry form.",
            "Communication Records: Records and notes from correspondence initiated by email, telephone, or WhatsApp.",
          ],
        },
        {
          title: "2. Technical & Browsing Data Collected Automatically",
          bullets: [
            "Standard Server Log Details: Anonymized IP address, web browser type and version, operating system, device category, referring URL, and timestamps.",
            "Operational Interface Preferences: Your selected color theme preference ('light', 'dark', or 'system') stored locally in your browser's LocalStorage without identifying you personally.",
          ],
        },
      ],
      callout: {
        badge: "Zero Sensitive Data",
        title: "No Sensitive Data Collected",
        text: "Arches does not request, collect, or process any sensitive personal information through this website (such as biometric data, health records, banking card details, religious beliefs, or criminal records).",
        type: "highlight",
      },
    },
    {
      id: "purposes",
      number: "04",
      title: "Purposes of Data Processing",
      paragraphs: [
        "We use collected personal data exclusively for specified, legitimate business purposes:",
      ],
      bullets: [
        "Responding to engineering, architectural, and interior design enquiries and preparing fee proposals.",
        "Scheduling design consultations, discovery workshops, and site inspection visits.",
        "Managing client communications throughout project development and execution stages.",
        "Protecting website security, detecting technical errors, and defending against unauthorized access or spam.",
        "Analyzing aggregated, non-identifiable site metrics to optimize performance and usability.",
        "Complying with statutory reporting and legal obligations applicable to licensed engineering practices in Saudi Arabia.",
      ],
    },
    {
      id: "cookies",
      number: "05",
      title: "Cookies & Tracking Technologies Policy",
      paragraphs: [
        "Cookies and client-side storage (such as LocalStorage) are compact data elements placed on your device to remember preferences and enable essential website capabilities.",
        "Our website is engineered as a static, lightweight architecture showcase focused on digital privacy. We do not use third-party advertising cookies, cross-site trackers, or behavioral profiling mechanisms.",
      ],
      subsections: [
        {
          title: "Categories of Technologies Used on Arches.sa:",
          bullets: [
            "Strictly Necessary & Technical Storage: We use LocalStorage ('theme') solely to preserve your preferred dark/light viewing mode. This key contains no personally identifying information and never leaves your browser.",
            "Privacy-Centric Analytics (Plausible Analytics): The website may employ Plausible Analytics to measure aggregate visits without cookies and without tracking individuals across domains.",
            "Third-Party Embeds & Integrations:",
          ],
        },
      ],
      table: {
        caption: "Summary of Storage & Tracking Technologies on Arches.sa",
        headers: [
          "Technology / Key",
          "Provider / Domain",
          "Category & Purpose",
          "Lifespan / Retention",
        ],
        rows: [
          [
            "theme (LocalStorage)",
            "arches.sa (First-party)",
            "Strictly Necessary — Saves chosen color mode (dark/light)",
            "Persistent in local browser until cleared by user",
          ],
          [
            "Web3Forms API",
            "api.web3forms.com",
            "Strictly Necessary — Transmits contact inquiries over encrypted TLS endpoint",
            "Transient during form transmission only (no tracking cookies)",
          ],
          [
            "Plausible Analytics (Optional)",
            "plausible.io (or proxy)",
            "Aggregated Analytics — Measures visitor counts without cookies or PII",
            "Fully Cookie-less",
          ],
          [
            "YouTube Player (Projects)",
            "youtube-nocookie.com / Google",
            "Interactive Media — Connected only when you explicitly press play on project films",
            "Session or policy-determined by Google/YouTube upon activation",
          ],
          [
            "Interactive Map (Leaflet / OSM)",
            "openstreetmap.org",
            "Displays our Riyadh studio coordinates upon map tab interaction",
            "Transient browser cache",
          ],
        ],
      },
      callout: {
        badge: "Cookie Management",
        title: "Managing & Disabling Cookies",
        text: "You can modify your browser settings (Chrome, Safari, Firefox, Edge) to block cookies or delete stored data at any time. Because this is a static website, disabling cookies will not degrade your ability to explore our portfolio or reach our team.",
        type: "info",
      },
    },
    {
      id: "sharing-disclosure",
      number: "06",
      title: "Information Sharing & Disclosure",
      paragraphs: [
        "We uphold stringent professional confidentiality and operate with absolute transparency regarding data disclosures:",
      ],
      bullets: [
        "Strict No-Sale Commitment: Arches does not sell, rent, lease, or monetize personal information to any third party for any commercial purpose (satisfying Saudi PDPL and California CCPA/CPRA requirements).",
        "No Cross-Context Behavioral Advertising: We do not share personal data with external ad networks for targeted or behavioral marketing.",
        "Vetted Technical Processors: We only partner with verified cloud infrastructure providers bound by rigorous data processing agreements (such as Google Cloud / Firebase Hosting for static delivery and Web3Forms for encrypted enquiry dispatch).",
        "Mandatory Legal Disclosure: We do not disclose personal information to governmental authorities unless legally mandated by an enforceable court order, subpoena, or statutory requirement under Saudi law.",
      ],
    },
    {
      id: "cross-border",
      number: "07",
      title: "Cross-Border Data Transfers",
      paragraphs: [
        "Arches conducts all business operations and primary data handling from our headquarters in Riyadh, Kingdom of Saudi Arabia.",
        "In accordance with Chapter 5 of the Saudi Personal Data Protection Law (PDPL), its Executive Regulations on Transferring Personal Data Outside the Kingdom, and Chapter V of the EU GDPR:",
      ],
      bullets: [
        "Where international cloud infrastructure (such as global CDN edge nodes) is utilized to ensure rapid worldwide site delivery, data transfers occur exclusively to jurisdictions or service providers ensuring an adequate standard of protection.",
        "We implement Standard Contractual Clauses (SCCs) and binding compliance agreements with cloud providers to protect data integrity and restrict processing exclusively to agreed technical parameters.",
        "All cross-border data transfers adhere strictly to SDAIA regulatory frameworks and guidance.",
      ],
    },
    {
      id: "retention-security",
      number: "08",
      title: "Data Retention & Information Security",
      paragraphs: [
        "We retain personal data only for the time necessary to achieve the specific purposes for which it was gathered (such as addressing your project consultation or managing contracts), or to satisfy legal retention mandates under Saudi commercial and tax legislation.",
        "When personal data is no longer required, it is securely destroyed or irreversibly anonymized in a manner preventing recovery.",
      ],
      subsections: [
        {
          title: "Technical & Organizational Security Safeguards:",
          bullets: [
            "Full transmission encryption utilizing modern TLS 1.3 / HTTPS protocols to safeguard data in transit against interception.",
            "Strict role-based access management ensuring only authorized engineering and administrative personnel access project communications.",
            "Continuous technical architecture reviews and static asset verification to eliminate security vulnerabilities.",
          ],
        },
      ],
    },
    {
      id: "user-rights",
      number: "09",
      title: "Your Legal Rights & How to Exercise Them",
      paragraphs: [
        "The Saudi Personal Data Protection Law (PDPL) and international privacy frameworks confer substantive, enforceable rights regarding your personal information:",
      ],
      subsections: [
        {
          title: "1. Rights Under the Saudi PDPL",
          bullets: [
            "Right to Be Informed: The right to understand the legal justification, purpose, and controller details for processing your data.",
            "Right of Access: The right to request access to and receive a readable copy of your personal data held by us, free of charge.",
            "Right to Rectification: The right to request correction, updating, or completion of any inaccurate or outdated information.",
            "Right to Destruction: The right to request the erasure or destruction of your personal data when the purpose has ended or consent is withdrawn.",
            "Right to Withdraw Consent: The right to revoke previously given consent at any time without affecting prior lawful processing.",
            "Right to Lodge a Complaint: The right to submit a complaint to the Saudi Data and AI Authority (SDAIA) if you believe your rights have been infringed.",
          ],
        },
        {
          title: "2. Rights Under European GDPR (EU Residents)",
          bullets: [
            "European residents may exercise rights under Articles (15-22) of GDPR: rights of access, rectification, erasure ('right to be forgotten'), restriction of processing, data portability, objection, and the right to lodge a complaint with an EU supervisory authority.",
          ],
        },
        {
          title: "3. Rights Under US State Laws (CCPA / CPRA / CalOPPA)",
          bullets: [
            "Right to Know & Access: Categories of information collected, sources, and commercial purposes.",
            "Right to Delete & Correct: Requesting erasure or correction of personal records.",
            "Right to Opt-Out: We do not sell or share personal data, rendering opt-out unnecessary.",
            "Right to Non-Discrimination: You will never receive discriminatory treatment for exercising statutory privacy rights.",
            "Browser Signals: We respect Do Not Track (DNT) and Global Privacy Control (GPC) signals.",
          ],
        },
      ],
      callout: {
        badge: "Exercising Your Rights",
        title: "Submitting a Request",
        text: "To exercise any statutory right, email info@arches.sa. We will verify your request and provide a comprehensive response free of charge within thirty (30) days, in accordance with Saudi PDPL requirements.",
        type: "highlight",
      },
    },
    {
      id: "children",
      number: "10",
      title: "Children's & Minors' Privacy",
      paragraphs: [
        "Our services and website are intended for adults, commercial entities, and individuals seeking professional architectural and engineering services.",
        "We do not knowingly solicit, collect, or process personal data from children under eighteen (18) years of age under Saudi law, or under sixteen (16) under international standards.",
        "If we learn that personal data of a minor has been submitted without verified parental or legal guardian consent, we will promptly delete such records from our systems.",
      ],
    },
    {
      id: "updates",
      number: "11",
      title: "Amendments to This Policy",
      paragraphs: [
        "We may periodically revise this policy to reflect updates in Saudi regulations, SDAIA directives, or technological enhancements in our digital platform.",
        "Substantive revisions will be published directly on this page with an updated 'Last Updated' indicator. Continued use of the website following published updates signifies your acknowledgment of the amended policy.",
      ],
    },
    {
      id: "contact",
      number: "12",
      title: "Contact & Regulatory Information",
      paragraphs: [
        "If you have inquiries, feedback, or requests regarding this Privacy & Cookie Policy or our data governance practices, please reach out via the official channels below.",
      ],
    },
  ],
  contactBox: {
    title: "Data Protection & Inquiries Desk",
    description:
      "Our data protection team is ready to address your inquiries and process statutory privacy requests.",
    entityName: "Arches Architectural Consultants (Data Controller)",
    addressLabel: "Headquarters",
    address:
      "Prince Salman bin Mohammed bin Saud Street, Al Sahafa, Riyadh 13315, Kingdom of Saudi Arabia",
    emailLabel: "Privacy Email",
    email: "info@arches.sa",
    phoneLabel: "Phone / WhatsApp",
    phone: "+966559995768",
    authorityLabel: "Supervisory Authority",
    authorityText:
      "Saudi Data and AI Authority (SDAIA) — Official Portal: sdaia.gov.sa",
    authorityUrl: "https://sdaia.gov.sa",
  },
};
