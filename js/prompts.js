// ====== قوالب الـ Prompts (للاستخدام لاحقاً مع API) ======
const PROMPTS = {
  brandIdea: v => `أنت مستشار علامات تجارية محترف. اكتب "فكرة العلامة" لعلامة في مجال ${v.industry} باسم ${v.brandName}، تستهدف ${v.audience} في ${v.country} بنبرة ${v.tone}. أخرج: الوصف (3 أسطر)، الرؤية (سطر)، الرسالة (سطر)، 4 قيم.`,
  audience: v => `أنت محلل سوق. حدّد 3 شخصيات مستهدفة لعلامة ${v.industry} باسم ${v.brandName} في ${v.country}. لكل شخصية: الاسم، العمر، الوصف، الاحتياج، السلوك الشرائي.`,
  competitors: v => `أنت محلل منافسة. حدّد 3 أنواع منافسين لعلامة ${v.industry} في ${v.country}. لكل منافس: القوة والضعف. ثم حدّد الفجوة والميزة التنافسية لـ ${v.brandName}.`,
  verbalIdentity: v => `أنت كاتب هوية لفظية. لعلامة ${v.brandName} في ${v.industry} بنبرة ${v.tone}: أخرج الشعار اللفظي، وصف النبرة (3 صفات)، 3 عبارات تسويقية.`,
  visualIdentity: v => `أنت مدير فني. لعلامة ${v.brandName} بنبرة ${v.tone}: أخرج 4 ألوان بأكواد HEX، خطين عربيين وخطين إنجليزيين، توجيه الشعار، والأسلوب البصري.`,
  launchStrategy: v => `أنت استراتيجي تسويق. لعلامة ${v.brandName} في ${v.country} بميزانية ${v.budget}: أخرج 3 مراحل (التمهيد/الإطلاق/الدفع) مع المدة والمهام، والقنوات، والرسائل الرئيسية.`,
  contentPlan: v => `أنت مخطط محتوى. أنشئ جدول محتوى 30 يوماً لعلامة ${v.brandName} في ${v.industry}. الأعمدة: اليوم، المنصة، النوع، الفكرة.`,
  posts: v => `أنت كاتب محتوى تسويقي. اكتب 10 منشورات جاهزة لعلامة ${v.brandName} بنبرة ${v.tone}. نوّع: إعلان، شهادة، تعليمي، تفاعلي، عرض.`,
  videos: v => `أنت منتج فيديو قصير. اقترح 6 أفكار Reels/TikTok لعلامة ${v.brandName} في ${v.industry}. لكل فكرة: العنوان، السيناريو، الأجواء.`,
  ads: v => `أنت مدير حملات. اقترح 3 حملات إعلانية لعلامة ${v.brandName} بميزانية ${v.budget}. لكل حملة: الهدف، الجمهور، الرسالة، المنصة.`,
  budget: v => `أنت مستشار مالي. وزّع ميزانية ${v.budget} لعلامة ${v.brandName} في ${v.industry} على 5 بنود بنسب مئوية.`,
  execution: v => `أنت مدير مشروع. أنشئ خطة تنفيذ لعلامة ${v.brandName} على 5 مراحل: التحضير، التمهيد، الإطلاق، الدفع، المراجعة.`
};

// ====== ألوان حسب النبرة ======
const TONE_COLORS = {
  'فاخرة': [
    { hex: '#1B2A4A', name: 'كحلي عميق' },
    { hex: '#C9A227', name: 'ذهبي' },
    { hex: '#F5F1E8', name: 'عاجي' },
    { hex: '#2E2E2E', name: 'فحمي' }
  ],
  'شبابية': [
    { hex: '#FF4D6D', name: 'وردي حيوي' },
    { hex: '#1D3557', name: 'أزرق داكن' },
    { hex: '#F1FAEE', name: 'أبيض مائل' },
    { hex: '#FFB703', name: 'أصفر' }
  ],
  'عملية': [
    { hex: '#003049', name: 'أزرق بترولي' },
    { hex: '#669BBC', name: 'أزرق فاتح' },
    { hex: '#FDF0D5', name: 'كريمي' },
    { hex: '#C1121F', name: 'أحمر' }
  ],
  'ودّية': [
    { hex: '#2A9D8F', name: 'تركواز' },
    { hex: '#E9C46A', name: 'أصفر دافئ' },
    { hex: '#F4F1DE', name: 'بيج' },
    { hex: '#E76F51', name: 'مرجاني' }
  ],
  'جريئة': [
    { hex: '#000000', name: 'أسود' },
    { hex: '#FF006E', name: 'وردي صارخ' },
    { hex: '#FB5607', name: 'برتقالي' },
    { hex: '#FFFFFF', name: 'أبيض' }
  ]
};

function getColors(tone) {
  return TONE_COLORS[tone] || TONE_COLORS['فاخرة'];
}

// ====== وصف مخصص لكل مجال ======
const INDUSTRY_DESCRIPTIONS = {
  'عطور': 'تركيبات عطرية فاخرة تمزج الأصالة الشرقية بالنفحات العصرية',
  'أزياء': 'تصاميم عصرية تجمع بين الأناقة والراحة لتناسب ذوق الجمهور',
  'تجميل': 'منتجات عناية وجمال بمعايير عالية ومكونات آمنة',
  'طعام': 'تجربة طعام مميزة بمذاق فريد وجودة عالية',
  'إكسسوارات': 'قطع إكسسوار أنيقة تضيف لمسة مميزة لإطلالتك',
  'خدمات': 'حلول وخدمات متكاملة تلبي احتياجات العملاء بكفاءة واحترافية'
};

// ====== نبرة الوصف ======
const TONE_PHRASES = {
  'فاخرة': 'فخامة تليق بك',
  'شبابية': 'أسلوبك… أسلوبنا',
  'عملية': 'ببساطة… بإتقان',
  'ودّية': 'معك… بكل ود',
  'جريئة': 'جرّب… الفرق'
};

// ====== مولّد البيانات التجريبية (Mock) ======
function generateMockData(v) {
  const colors = getColors(v.tone);
  const brandName = (v.brandName || '').trim() || 'علامتك';
  const industry = v.industry || 'خدمات';
  const country = v.country || 'السعودية';
  const audience = v.audience || 'جمهور واسع';
  const tone = v.tone || 'فاخرة';
  const budget = v.budget || '1000–5000$';
  const industryDesc = INDUSTRY_DESCRIPTIONS[industry] || INDUSTRY_DESCRIPTIONS['خدمات'];
  const tonePhrase = TONE_PHRASES[tone] || 'تجربة مميزة';

  // 1. فكرة العلامة
  const brandIdea = {
    description: `${brandName} علامة متخصصة في مجال ${industry}، تقدّم ${industryDesc}. تستهدف ${audience} في ${country} بنبرة ${tone} تعكس ذوقهم وتطلعاتهم.`,
    vision: `أن تكون ${brandName} الخيار الأول في مجال ${industry} لدى ${audience} في ${country}.`,
    mission: `نلتزم في ${brandName} بتقديم أفضل ما في ${industry} من خلال الجودة والابتكار وخدمة العملاء بشغف.`,
    values: ['الأصالة', 'الجودة', 'الابتكار', 'رضا العميل']
  };

  // 2. الجمهور المستهدف (بدون تكرار "شخصية 1")
  const audienceData = [
    {
      name: 'الباحث عن الجودة',
      age: '25–35',
      desc: `محترف/ة في ${country} يهتم بالتفاصيل والجودة العالية`,
      need: `منتج ${industry} موثوق يدوم طويلاً`,
      behavior: 'يقرأ التقييمات ويشتري أونلاين'
    },
    {
      name: 'العميل العصري',
      age: '18–25',
      desc: 'شاب/ة نشط/ة على السوشيال ميديا يتابع الترندات',
      need: 'تجربة عصرية وسعر مناسب',
      behavior: 'يتفاعل مع الفيديوهات والقصص'
    },
    {
      name: 'صاحب المناسبات',
      age: '30–45',
      desc: 'يبحث عن هدايا أو منتجات للمناسبات الخاصة',
      need: 'تغليف أنيق وخدمة سريعة',
      behavior: 'يفضل الشراء عبر واتساب أو المتجر'
    }
  ];

  // 3. تحليل المنافسين
  const competitors = [
    { type: 'منافس عالمي', strengths: 'اسم قوي، جودة عالية', weaknesses: 'أسعار مرتفعة، غياب الطابع المحلي' },
    { type: 'منافس محلي', strengths: 'قريب من الجمهور، أسعار متنوعة', weaknesses: 'تسويق رقمي ضعيف، هوية بصرية غير متسقة' },
    { type: 'منافس ناشئ', strengths: 'حضور قوي على السوشيال', weaknesses: 'جودة غير ثابتة، خبرة محدودة' }
  ];
  const gap = `فجوة في السوق: ${industry} بروح محلية وتجربة ${tone} وتسويق رقمي احترافي.`;
  const advantage = `ميزة ${brandName}: الجمع بين الجودة والطابع المحلي والتسويق الرقمي المتقن.`;

  // 4. الهوية اللفظية
  const verbal = {
    tagline: `${brandName}… ${tonePhrase}`,
    toneDesc: `${tone}، واثقة، مختصرة`,
    phrases: [
      `${brandName} — الاختيار الأذكى.`,
      `تجربة ${industry} مختلفة… مع ${brandName}.`,
      `لكل لحظة… ${brandName}.`
    ]
  };

  // 5. الهوية البصرية
  const visual = {
    colors: colors,
    fontsAr: ['Cairo', 'Tajawal'],
    fontsEn: ['Playfair Display', 'Montserrat'],
    logoDirection: `مونوغرام حرفي مشتق من اسم ${brandName} داخل إطار رفيع، مع اسم العلامة بخط عربي أنيق.`,
    style: `${tone}، مساحات بيضاء، تفاصيل دقيقة، تصوير بإضاءة مدروسة.`
  };

  // 6. استراتيجية الإطلاق
  const launch = [
    { phase: 'التمهيد', duration: 'أسبوعان', tasks: 'إنشاء الحسابات + محتوى تشويقي + تعتيم الهوية' },
    { phase: 'الإطلاق', duration: 'أسبوع', tasks: 'إعلان العلامة + عرض افتتاحي + حملة إعلانية' },
    { phase: 'الدفع', duration: '3 أسابيع', tasks: 'محتوى مستمر + تعاون مؤثرين + عروض محدودة' }
  ];
  const channels = ['إنستغرام', 'تيك توك', 'المتجر الإلكتروني', 'واتساب بيزنس'];
  const keyMessages = [`فخامة ${brandName}`, 'الأصالة', 'الحصرية'];

  // 7. خطة المحتوى (30 يوماً)
  const contentPlan = [];
  const platforms = ['إنستغرام', 'تيك توك', 'ستوري'];
  const types = ['صورة', 'Carousel', 'Reel', 'ستوري'];
  const ideas = [
    'إعلان الهوية الجديدة',
    'كواليس التحضير',
    'مكونات المنتج',
    'استطلاع رأي',
    'شهادة عميل',
    'Unboxing',
    '5 نصائح سريعة',
    'عدّ تنازلي للإطلاق',
    'العرض الافتتاحي',
    'مقارنة منتجين',
    'قصة العلامة',
    'سؤال وجواب',
    'تعاون مع مؤثر',
    'تحدي تفاعلي',
    'هدايا المناسبات',
    'معلومة سريعة',
    'أفضل المبيعات',
    'عرض محدود',
    'خلف الكواليس',
    'تجربة عميل'
  ];
  for (let day = 1; day <= 30; day++) {
    contentPlan.push({
      day: day,
      platform: platforms[day % platforms.length],
      type: types[day % types.length],
      idea: ideas[(day - 1) % ideas.length]
    });
  }

  // 8. المنشورات الجاهزة
  const posts = [
    `✨ ${brandName}… ${verbal.tagline}\nاكتشف تجربة ${industry} مختلفة.\n#${brandName}`,
    `🤍 شهادة عميلة: «تجربة رائعة! ${brandName} أصبحت خياري الأول.»`,
    `📌 3 نصائح لاختيار ${industry} المناسب:\n1️⃣ الجودة أولاً\n2️⃣ اقرأ التقييمات\n3️⃣ اختر ما يناسب ذوقك\nاحفظ المنشور للرجوع إليه.`,
    `🎁 هدية مثالية من ${brandName} لمن تحب.\nاطلب الآن — الكمية محدودة.`,
    `🔥 عرض خاص: خصم 20% لأول 100 عميل.\n${brandName} — ${verbal.tagline}`,
    `💬 سؤال: ما الذي يهمك أكثر في ${industry}؟\nشاركنا في التعليقات.`,
    `🌟 ${brandName}… لأن التفاصيل تصنع الفرق.`,
    `📦 تغليف أنيق… تجربة ${tone} من أول لحظة.`,
    `⏰ لا تفوّت العرض: ينتهي خلال 48 ساعة.\n${brandName} — ${verbal.tagline}`,
    `👥 انضم إلى مجتمع ${brandName} واحصل على عروض حصرية.`
  ];

  // 9. أفكار الفيديو
  const videos = [
    { title: 'Unboxing', scenario: 'فتح الصندوق ببطء + موسيقى هادئة + لقطة للتفاصيل', mood: `هادئ، ${tone}` },
    { title: 'كواليس التحضير', scenario: 'لقطات سريعة لعملية التحضير + تعليق صوتي', mood: 'شفاف، قريب' },
    { title: 'مقارنة منتجين', scenario: 'عرض منتجين جنباً إلى جنب + نصيحة', mood: 'تعليمي' },
    { title: '5 أخطاء شائعة', scenario: 'قائمة سريعة + CTA في النهاية', mood: 'سريع، مفيد' },
    { title: 'تحدي تفاعلي', scenario: 'دعوة الجمهور للمشاركة + هاشتاغ', mood: 'مرح، تفاعلي' },
    { title: 'قصة العلامة', scenario: `سرد قصير عن ${brandName} + لقطات`, mood: 'ملهم' }
  ];

  // 10. الحملات الإعلانية
  const ads = [
    { goal: 'وعي', audience: audience, message: `${brandName} — ${verbal.tagline}`, platform: 'إنستغرام + تيك توك' },
    { goal: 'تحويل', audience: 'زوار الموقع + شبيه الجمهور', message: 'عرض الافتتاح — خصم 20%', platform: 'إنستغرام + فيسبوك' },
    { goal: 'تفاعل', audience: 'المتابعون الحاليون', message: 'شاركنا رأيك', platform: 'ستوري + تيك توك' }
  ];

  // 11. الميزانية
  const budgetData = [
    { item: 'الإعلانات المدفوعة', percent: '45%', note: 'إنستغرام + تيك توك' },
    { item: 'التصوير والمحتوى', percent: '25%', note: 'جلسات + Reels' },
    { item: 'المؤثرون والتعاون', percent: '15%', note: '2–3 مؤثرين' },
    { item: 'التغليف والشحن', percent: '10%', note: 'عينات + تغليف' },
    { item: 'احتياطي', percent: '5%', note: 'طوارئ' }
  ];

  // 12. خطة التنفيذ
  const execution = [
    { phase: 'التحضير', duration: 'أسبوعان', outputs: 'الهوية، المتجر، التغليف، التصوير' },
    { phase: 'التمهيد', duration: 'أسبوعان', outputs: 'حسابات + محتوى تشويقي' },
    { phase: 'الإطلاق', duration: 'أسبوع', outputs: 'حملة + عرض افتتاحي' },
    { phase: 'الدفع', duration: '3 أسابيع', outputs: 'محتوى + مؤثرون + عروض' },
    { phase: 'المراجعة', duration: 'أسبوع', outputs: 'تحليل النتائج + تحسين' }
  ];

  return {
    meta: { brandName, industry, country, audience, tone, budget },
    brandIdea,
    audienceData,
    competitors,
    gap,
    advantage,
    verbal,
    visual,
    launch,
    channels,
    keyMessages,
    contentPlan,
    posts,
    videos,
    ads,
    budgetData,
    execution
  };
}

// تصدير للاستخدام العام
window.PROMPTS = PROMPTS;
window.generateMockData = generateMockData;