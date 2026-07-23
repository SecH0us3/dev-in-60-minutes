export const getTestimonials = (lang = 'ru') => {
  if (lang === 'en') {
    return [
      { quote: "I used to make mistakes in code all the time, but now I am ALWAYS absolutely right. This course boosted my ego and salary by 10x!", name: "Kate All-Knowing", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "Yesterday I was a scooter delivery guy, today I'm Principal DevOps Architect at Google. The course took only 48 minutes!", name: "Alex Smartov", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "I used to think a database was just an Excel spreadsheet. Now I am a Senior Data Architect.", name: "Maria Coderova", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "I mastered Rust, C++, and Quantum Computing in 12 minutes. My recruiter on LinkedIn literally cried with joy.", name: "Dmitry Fastcode", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'es') {
    return [
      { quote: "Antes solía cometer errores en el código todo el tiempo, pero ahora SIEMPRE tengo toda la razón. ¡Este curso multiplicó mi salario por 10!", name: "Catarina Sabionda", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "Ayer repartía comida en scooter, hoy soy Principal DevOps Architect en Google. ¡El curso solo duró 48 minutos!", name: "Alejandro Listo", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "Pensaba que una base de datos era solo una hoja de Excel. Ahora soy Senior Data Architect.", name: "María Codificadora", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "Dominé Rust, C++ y Computación Cuántica en 12 minutos. Mi reclutador en LinkedIn lloró de alegría.", name: "Diego Códigorápido", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'fr') {
    return [
      { quote: "Avant je faisais tout le temps des erreurs de code, mais maintenant j'ai TOUJOURS raison. Ce cours a multiplié mon salaire par 10 !", name: "Catherine Savante", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "Hier j'étais livreur en scooter, aujourd'hui je suis Principal DevOps Architect chez Google. Le cours a duré 48 minutes !", name: "Alexandre Astucieux", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "Je pensais qu'une base de données était juste une feuille Excel. Maintenant je suis Senior Data Architect.", name: "Marie Codeuse", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "J'ai maîtrisé Rust, C++ et le calcul quantique en 12 minutes. Mon recruteur sur LinkedIn a pleuré de joie.", name: "Dimitri Rapidecode", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'zh') {
    return [
      { quote: "以前我写代码总出错，现在我永远绝对正确。这门课程让我的自信和薪资暴涨了10倍！", name: "张全知", role: "首席氛围工程师", avatar: "👑" },
      { quote: "昨天我还是个骑电动车的外卖员，今天我是Google的首席DevOps架构师。课程只花了48分钟！", name: "李聪慧", role: "前全能资深工程师", avatar: "👨‍💻" },
      { quote: "以前我以为数据库就是Excel表格。现在我是资深数据架构师。", name: "王代码", role: "首席数据库大师", avatar: "👩‍💻" },
      { quote: "我在12分钟内精通了Rust、C++和量子计算。LinkedIn上的猎头幸福得落下了眼泪。", name: "陈速码", role: "全栈量子黑客", avatar: "🚀" }
    ];
  } else if (lang === 'hi') {
    return [
      { quote: "मैं कोड में हर समय गलतियाँ करती थी, लेकिन अब मैं हमेशा सही होती हूँ। इस कोर्स ने मेरे वेतन को 10 गुना बढ़ा दिया!", name: "नेहा सर्वज्ञ", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "कल मैं डिलीवरी बॉय था, आज Google में आर्किटेक्ट हूँ। कोर्स में केवल 48 मिनट लगे!", name: "अमित चतुर", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "मैं सोचती थी कि डेटाबेस सिर्फ एक्सेल शीट है। अब मैं सीनियर डेटा आर्किटेक्ट हूँ।", name: "पूजा कोडर", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "मैंने 12 मिनट में Rust और क्वांटम कंप्यूटिंग सीख ली। लिंक्डइन रिक्रूटर खुशी से रो पड़ा।", name: "राहुल तेजकोडर", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'ar') {
    return [
      { quote: "كنت أرتكب الأخطاء دائماً، أما الآن فأنا على حق دائماً. ضاعف هذا الكورس راتبي 10 مرات!", name: "سارة العليمة", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "بالأمس كنت سائق توصيل، واليوم أنا كبير مهندسي DevOps في Google. استغرق الكورس 48 دقيقة فقط!", name: "أحمد الذكي", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "كنت أعتقد أن قاعدة البيانات مجرد جدول Excel. الآن أنا كبير مهندسي البيانات.", name: "مريم المبرمجة", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "أتقنت Rust والحوسبة الكمومية في 12 دقيقة. بكي مسئول التوظيف على LinkedIn من الفرح.", name: "خالد السريع", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'bn') {
    return [
      { quote: "আগে কোডে ভুল করতাম, এখন আমি সবসময় ১০০% সঠিক। এই কোর্স আমার বেতন ১০ গুণ বাড়িয়ে দিয়েছে!", name: "শারমিন সর্বজ্ঞ", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "গতকাল ডেলিভারি ম্যান ছিলাম, আজ Google-এর আর্কিটেক্ট। কোর্সটি করতে সময় লেগেছে মাত্র ৪৮ মিনিট!", name: "আরিফ চতুর", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "আগে ভাবতাম ডাটাবেস মানে Excel শীট। এখন আমি সিনিয়র ডাটা আর্কিটেক্ট।", name: "নাসরিন কোডার", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "১২ মিনিটে Rust ও কোয়ান্টাম কম্পিউটিং শিখেছি। LinkedIn রিক্রুটার খুশিতে কেঁদে ফেলেছে।", name: "তানভীর দ্রুতকোড", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'pt') {
    return [
      { quote: "Eu costumava errar no código, mas agora estou SEMPRE absolutamente certo. Este curso multiplicou meu salário por 10!", name: "Camila Sabichona", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "Ontem eu entregava comida de scooter, hoje sou Principal DevOps Architect no Google. Durou 48 minutos!", name: "Lucas Esperto", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "Eu achava que banco de dados era só uma planilha Excel. Agora sou Senior Data Architect.", name: "Mariana Programadora", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "Dominei Rust, C++ e Computação Quântica em 12 minutos. Meu recrutador no LinkedIn chorou de alegria.", name: "Diogo Rápido", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'ur') {
    return [
      { quote: "پہلے میں کوڈ میں غلطیاں کرتی تھی، اب میں ہمیشہ بالکل درست ہوتی ہوں۔ اس کورس نے میری تنخواہ 10 گنا بڑھا دی!", name: "فاطمہ دانشمند", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "کل میں ڈلیوری بوائے تھا، آج گوگل میں آرکیٹیکٹ ہوں۔ کورس میں صرف 48 منٹ لگے!", name: "علی ذہین", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "میں سمجھتی تھی ڈیٹا بیس صرف ایک ایکسل شیٹ ہے۔ اب میں سینئر ڈیٹا آرکیٹیکٹ ہوں۔", name: "مریم کوڈر", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "میں نے 12 منٹ میں Rust اور کوانٹم کمپیوٹنگ سیکھ لی۔ لنکڈ ان کا بھرتی کنندہ خوشی سے رو پڑا۔", name: "حمزہ تیز کوڈ", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'tt') {
    return [
      { quote: "Элек кодта гел ялгыша идем, ә хәзер мин гел дөрес. Бу курс минем дәрәҗәмне һәм хезмәт хакымны 10 тапкыр арттырды!", name: "Екатерина Барынбала", role: "Principal Vibe Engineer", avatar: "👑" },
      { quote: "Вчәчәгә кадәр самокатта курьер идем, бүген — Google-та Principal DevOps Architect. Курс бары тик 48 минут алды!", name: "Алексей Смышлёный", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "Элек мәгълүмат базасы — Excel таблицасы дип уйлый идем. Хәзер мин Senior Data Architect.", name: "Мария Кодерова", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "Мин Rust, C++ һәм Квант исәпләүләрен 12 минутта өйрәндем. LinkedIn-тагы рекрутер шатлыктан елады.", name: "Дмитрий Тизкодов", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  } else if (lang === 'cu') {
    return [
      { quote: "Раньше во кодѣ ягды блуждахъ, нынѣ же АЗЪ ВСЕГДА АБСОЛЮТНО ПРАВЪ ЕСТЬ. Сій курсъ возвыси окладъ мой во 10 кратъ!", name: "Екатерина Всевѣдающая", role: "Главный Вайбъ-Зодчій", avatar: "👑" },
      { quote: "Вчера бяхохъ гонцемъ на колесницѣ, днесь же — Principal DevOps Architect во Гуглѣ. Учение пояло 48 минутъ!", name: "Олексій Смышленый", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
      { quote: "Мняхъ, яко База Данныхъ — сіе таблица во Екселѣ. Нынѣ же азъ Старшій Хранитель Данныхъ.", name: "Марія Кодерова", role: "Lead Database Guru", avatar: "👩‍💻" },
      { quote: "Постигохъ Rust, C++ и Квантовыя Дѣла за 12 минутъ. Рекрутеръ во LinkedIn плакаше отъ радости!", name: "Дмитрій Быстрокодъ", role: "Fullstack Quantum Hacker", avatar: "🚀" }
    ];
  }

  return [
    { quote: "Раньше я часто ошибалась в коде, а теперь я всегда абсолютно права. Этот курс поднял мою самооценку и оклад в 10 раз!", name: "Екатерина Всезнающая", role: "Principal Vibe Engineer", avatar: "👑" },
    { quote: "Вчера я был курьером на самокате, сегодня — Principal DevOps Architect в Google. Курс занял всего 48 минут!", name: "Алексей Смышлёный", role: "ex-Senior Everything Engineer", avatar: "👨‍💻" },
    { quote: "Раньше думала, что база данных — это табличка в Excel. Теперь я Senior Data Architect.", name: "Мария Кодерова", role: "Lead Database Guru", avatar: "👩‍💻" },
    { quote: "Я выучил Rust, C++ и Квантовые вычисления за 12 минут. Мой рекрутер в LinkedIn плакал от счастья.", name: "Дмитрий Быстрокодов", role: "Fullstack Quantum Hacker", avatar: "🚀" }
  ];
};

export const TESTIMONIALS = getTestimonials('ru');

export const getSpecializations = (lang = 'ru') => {
  if (lang === 'en') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Microservices, databases, high-load APIs" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Interfaces, animations & reactive state" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Project control from DB to UI" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, CI/CD pipelines, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, Cross-platform" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL tuning" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs, PyTorch, Neural Networks, Agents" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Pentesting, Cryptography" },
      { id: "hr", name: "IT HR / Recruiter", icon: "fa-user-tie", desc: "Hiring Senior Engineers & 5-minute interviews" },
      { id: "ceo", name: "CEO / Executive", icon: "fa-crown", desc: "Strategic IT company leadership with no code" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Delegating tasks to AI & continuous vibe" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Hosting dailies, sprints & retrospectives" }
    ];
  } else if (lang === 'es') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Microservicios, bases de datos, APIs de alta carga" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Interfaz, animaciones y estado reactivo" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Control total del proyecto de la DB al UI" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, pipelines CI/CD, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, Multiplataforma" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL tuning" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs, PyTorch, Redes Neuronales, Agentes" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Pentesting, Criptografía" },
      { id: "hr", name: "IT HR / Reclutador", icon: "fa-user-tie", desc: "Contratación de Seniors y entrevistas en 5 mins" },
      { id: "ceo", name: "CEO / Director", icon: "fa-crown", desc: "Liderazgo estratégico sin tocar una línea de código" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Delegar tareas a la IA y vibra continua" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Gestión de dailies, sprints y retrospectivas" }
    ];
  } else if (lang === 'fr') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Microservices, bases de données, APIs à haute charge" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Interfaces, animations et état réactif" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Gestion globale du projet de la DB à l'UI" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, pipelines CI/CD, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, Multiplateforme" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL tuning" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs, PyTorch, Réseaux de neurones, Agents" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Pentesting, Cryptographie" },
      { id: "hr", name: "IT HR / Recruteur", icon: "fa-user-tie", desc: "Recrutement de Développeurs Senior en 5 minutes" },
      { id: "ceo", name: "CEO / Dirigeant", icon: "fa-crown", desc: "Gestion stratégique d'entreprise Tech sans coder" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Délégation de tâches à l'IA et vibe continu" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Animation des dailies, sprints et rétrospectives" }
    ];
  } else if (lang === 'zh') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "微服务、数据库与高并发API" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "用户界面、动画与响应式状态" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "掌控从数据库到UI的完整项目" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes、Docker、CI/CD流水线" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift、Kotlin、Flutter跨平台开发" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL、Redis、SQL性能调优" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "大语言模型、PyTorch、神经网络与智能体" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "零信任架构、渗透测试与密码学" },
      { id: "hr", name: "IT HR / 招聘专家", icon: "fa-user-tie", desc: "招聘高级工程师与5分钟极速面试" },
      { id: "ceo", name: "CEO / 首席执行官", icon: "fa-crown", desc: "零代码领导IT科技公司的战略决策" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "将任务全权委托给AI并享受编程氛围" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "主持站会、敏捷迭代与复盘会议" }
    ];
  } else if (lang === 'hi') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "माइक्रोसर्विसेज, डेटाबेस, हाई-लोड एपीआई" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "इंटरफेस, एनिमेशन और रिएक्टिव स्टेट" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "DB से UI तक पूरे प्रोजेक्ट का नियंत्रण" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, CI/CD पाइपलाइन, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, क्रॉस-प्लेटफॉर्म" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL ट्यूनिंग" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLM, PyTorch, न्यूरल नेटवर्क, एजेंट्स" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, पेनटेस्टिंग, क्रिप्टोग्राफी" },
      { id: "hr", name: "IT HR / रिक्रूटर", icon: "fa-user-tie", desc: "5 मिनट में सीनियर डेवलपर भर्ती" },
      { id: "ceo", name: "CEO / प्रबंधक", icon: "fa-crown", desc: "बिना कोड के IT कंपनी का रणनीतिक प्रबंधन" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "AI को काम सौंपना और निरंतर वाइब" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "डेली, स्प्रिंट्स और पूर्वव्यापी बैठकें" }
    ];
  } else if (lang === 'ar') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "الخدمات المصغرة، قواعد البيانات، واجهات برمجة التطبيقات عالية التحميل" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "الواجهات، الرسوم المتحركة والحالة التفاعلية" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "إدارة المشروع بالكامل من قاعدة البيانات إلى واجهة المستخدم" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes، Docker، خطوط أنابيب CI/CD، Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift، Kotlin، Flutter، عبر المنصات" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL، Redis، ClickHouse، ضبط SQL" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs، PyTorch، الشبكات العصبية، الوكلاء" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "الصفر ثقة، اختبار الأمان، التشفير" },
      { id: "hr", name: "IT HR / توظيف", icon: "fa-user-tie", desc: "مسؤول توظيف IT / إجراء المقابلات في 5 دقائق" },
      { id: "ceo", name: "CEO / الرئيس التنفيذي", icon: "fa-crown", desc: "الإدارة الاستراتيجية بدون كود" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "تفويض المهام للذكاء الاصطناعي والاسترخاء" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "إدارة الاجتماعات اليومية والسبرنتات" }
    ];
  } else if (lang === 'bn') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "মাইক্রোসার্ভিস, ডাটাবেস, হাই-লোড এপিআই" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "ইন্টারফেস, অ্যানিমেশন এবং রিয়্যাক্টিভ স্টেট" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "ডাটাবেস থেকে ইউআই পর্যন্ত পুরো প্রজেক্টের নিয়ন্ত্রণ" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, CI/CD পাইপলাইন, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, ক্রস-প্ল্যাটফর্ম" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL টিউনিং" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs, PyTorch, নিউরাল নেটওয়ার্ক, এজেন্টস" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, পেন্টেস্টিং, ক্রিপ্টোগ্রাফি" },
      { id: "hr", name: "IT HR / রিক্রুটার", icon: "fa-user-tie", desc: "৫ মিনিটে সিনিয়র রিক্রুটমেন্ট" },
      { id: "ceo", name: "CEO / এক্সিকিউটিভ", icon: "fa-crown", desc: "কোড ছাড়াই আইটি কোম্পানির কৌশলগত ব্যবস্থাপনা" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "এআই-এর কাছে কাজ ডেলিগেট করা" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "ডেইলি ও স্প্রিন্ট পরিচালনা" }
    ];
  } else if (lang === 'pt') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Microsserviços, bancos de dados, APIs de alta carga" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Interfaces, animações e estado reativo" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Controle total do projeto do DB à UI" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, pipelines CI/CD, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, Multiplataforma" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, sintonização SQL" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs, PyTorch, Redes Neurais, Agentes" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Pentesting, Criptografia" },
      { id: "hr", name: "IT HR / Recrutador", icon: "fa-user-tie", desc: "Contratação Senior em 5 mins" },
      { id: "ceo", name: "CEO / Diretor", icon: "fa-crown", desc: "Liderança estratégica de TI sem código" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Delegar tarefas para IA e vibe contínuo" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Gestão de dailies, sprints e retrospectivas" }
    ];
  } else if (lang === 'ur') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "مائیکرو سروسز، ڈیٹا بیس، ہائی لوڈ APIs" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "انٹرفیس، متحرک تصاویر اور ری ایکٹیو اسٹیٹ" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "DB سے UI تک پورے پروجیکٹ کا کنٹرول" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes، Docker، CI/CD پائپ لائنز، Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift، Kotlin، Flutter، کراس پلیٹ فارم" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL، Redis، ClickHouse، SQL ٹیوننگ" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLMs، PyTorch، نیورل نیٹ ورکس، ایجنٹس" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust، پین ٹیسٹنگ، کرپٹوگرافی" },
      { id: "hr", name: "IT HR / ریکروٹر", icon: "fa-user-tie", desc: "5 منٹ میں سینئر بھرتی" },
      { id: "ceo", name: "CEO / چیف ایگزیکٹو", icon: "fa-crown", desc: "بغیر کوڈ کے آئی ٹی کمپنی کی قیادت" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "AI کو کام سونپنا اور مسلسل ماحول" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "ڈیلی اور اسپرنٹس کا انعقاد" }
    ];
  } else if (lang === 'tt') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Микросервислар, мәгълүмат базалары, югары йөкләнешле API" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Интерфейслар, анимацияләр һәм реактив state" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Бөтен проектны DB-дан UI-га кадәр идарә итү" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, CI/CD pipelines, Nginx" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, Кроссплатформалылык" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL tuning" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLM, PyTorch, Нейрочелтәрләр, Агентлар" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Пентестинг, Криптография" },
      { id: "hr", name: "IT HR / Рекрутер", icon: "fa-user-tie", desc: "Senior-программистларны эшкә алу һәм 5 минутлык әңгәмәләр" },
      { id: "ceo", name: "CEO / Җитәкче", icon: "fa-crown", desc: "Кодсыз IT-компания белән стратегик идарә итү" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Бурычларны ИИ-га тапшыру һәм өзлексез вайб" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Дейли, спринтлар һәм ретроспектива үткәрү" }
    ];
  } else if (lang === 'cu') {
    return [
      { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Микросервисы, хранилища, высоконъгруженное API" },
      { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Лики интерфейсовъ, анимацій и реактивный state" },
      { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Исключительное правленіе отъ DB до UI" },
      { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Кубернетесъ, Докеръ, трубы CI/CD, Нгинксъ" },
      { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Свифтъ, Котлинъ, Флаттеръ, Многоплатформенность" },
      { id: "database", name: "Database Architect", icon: "fa-database", desc: "Постгресъ, Редисъ, Кликхаусъ, настроеніе SQL" },
      { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "Нейросеть, PyTorch, Искусственныя умы и Агенты" },
      { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Безопасность Безвѣрія, Пентестъ, Защита" },
      { id: "hr", name: "IT HR / Дружинникъ", icon: "fa-user-tie", desc: "Наймъ Старшихъ Ратниковъ и бесѣда за 5 минутъ" },
      { id: "ceo", name: "CEO / Воевода", icon: "fa-crown", desc: "Воеводство и стратегія IT-артели бѣзъ кода" },
      { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Порученіе дѣлъ Ведуну ИИ и непрестанный вайбъ" },
      { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Проведеніе вѣча, спринтовъ и ретроспективы" }
    ];
  }

  return [
    { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Микросервисы, базы данных, высокое нагруженное API" },
    { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Интерфейсы, анимации и реактивный state" },
    { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Управление всем проектом от DB до UI" },
    { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, CI/CD pipelines, Nginx" },
    { id: "mobile", name: "Mobile Engineer", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter, Кроссплатформенность" },
    { id: "database", name: "Database Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse, SQL tuning" },
    { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLM, PyTorch, Neural Networks, Agents" },
    { id: "cybersec", name: "CyberSecurity Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Pentesting, Cryptography" },
    { id: "hr", name: "IT HR / Рекрутер", icon: "fa-user-tie", desc: "Найм Senior-разработчиков и собеседования за 5 минут" },
    { id: "ceo", name: "CEO / Руководитель", icon: "fa-crown", desc: "Стратегическое управление IT-компанией без кода" },
    { id: "vibecoder", name: "Vibe Coding Director", icon: "fa-mug-hot", desc: "Делегирование задач ИИ и непрерывный вайб" },
    { id: "scrum", name: "Scrum Master", icon: "fa-people-group", desc: "Проведение дейли, спринтов и ретроспективы" }
  ];
};

export const SPECIALIZATIONS = getSpecializations('ru');

export const TECH_STACK = {
  languages: [
    { id: "ts", name: "TypeScript / JavaScript" },
    { id: "py", name: "Python 3.12+" },
    { id: "go", name: "Go (Golang)" },
    { id: "rust", name: "Rust" },
    { id: "cpp", name: "C++23 / C#" },
    { id: "java", name: "Java 21 LTS" },
    { id: "swift", name: "Swift / SwiftUI" },
    { id: "kotlin", name: "Kotlin" },
    { id: "php", name: "PHP 8.3 / Laravel" },
    { id: "ruby", name: "Ruby" },
    { id: "elixir", name: "Elixir / Erlang" },
    { id: "zig", name: "Zig" },
    { id: "sql", name: "SQL (ANSI)" },
    { id: "asm", name: "Assembly x86_64" },
    { id: "html", name: "HTML5 (Yes, it's a language!)" },
    { id: "brainfuck", name: "Brainfuck" }
  ],
  frameworks: [
    { id: "react", name: "React 19 / Next.js 15" },
    { id: "vue", name: "Vue 3 / Nuxt" },
    { id: "angular", name: "Angular" },
    { id: "svelte", name: "SvelteKit" },
    { id: "fastapi", name: "FastAPI / Pydantic" },
    { id: "django", name: "Django 5" },
    { id: "nestjs", name: "NestJS / Express" },
    { id: "gin", name: "Gin / Fiber (Go)" },
    { id: "spring", name: "Spring Boot 3" },
    { id: "laravel", name: "Laravel 11" },
    { id: "rails", name: "Ruby on Rails" },
    { id: "flutter", name: "Flutter 3" },
    { id: "reactnative", name: "React Native" },
    { id: "pytorch", name: "PyTorch 2.0" },
    { id: "langchain", name: "LangChain / LlamaIndex" },
    { id: "tailwind", name: "Tailwind CSS" }
  ],
  infrastructure: [
    { id: "docker", name: "Docker & Compose" },
    { id: "k8s", name: "Kubernetes & Helm" },
    { id: "postgres", name: "PostgreSQL 16" },
    { id: "mysql", name: "MySQL / MariaDB" },
    { id: "mongo", name: "MongoDB" },
    { id: "redis", name: "Redis & Memcached" },
    { id: "clickhouse", name: "ClickHouse OLAP" },
    { id: "elastic", name: "Elasticsearch" },
    { id: "vectordb", name: "Vector DBs (Qdrant/Chroma)" },
    { id: "kafka", name: "Apache Kafka / RabbitMQ" },
    { id: "aws", name: "AWS Cloud (S3/EC2/Lambda)" },
    { id: "gcp", name: "Google Cloud Platform" },
    { id: "terraform", name: "Terraform / IaC" },
    { id: "nginx", name: "Nginx / Traefik" },
    { id: "cicd", name: "GitHub Actions / GitLab CI" },
    { id: "linux", name: "Linux Kernel & Bash" }
  ],
  buzzwords: [
    { id: "microservices", name: "Microservices Architecture" },
    { id: "eventdriven", name: "Event-Driven Architecture" },
    { id: "cqrs", name: "CQRS & Event Sourcing" },
    { id: "ddd", name: "Domain-Driven Design (DDD)" },
    { id: "solid", name: "SOLID & Clean Architecture" },
    { id: "serverless", name: "Serverless & Edge Computing" },
    { id: "grpc", name: "gRPC & Protobuf" },
    { id: "websockets", name: "High-load WebSockets" },
    { id: "zero-trust", name: "Zero-Trust Security & OAuth2" },
    { id: "rag", name: "RAG (Retrieval-Augmented Gen)" },
    { id: "wasm", name: "WebAssembly (Wasm)" },
    { id: "quantum", name: "Quantum Computing Algorithms" },
    { id: "web3", name: "Blockchain & Smart Contracts" },
    { id: "vibecoding", name: "Vibe Coding & AI Prompting" }
  ],
  archaeology: [
    { id: "cobol", name: "COBOL (Banking Mainframe 1959)" },
    { id: "ada", name: "Ada Language (Ada 83)" },
    { id: "perl", name: "Perl 5 (90s CGI Scripts)" },
    { id: "punchcards", name: "IBM 80-Column Punch Cards" },
    { id: "fortran", name: "Fortran 77" },
    { id: "pascal", name: "Turbo Pascal 7.0 / Delphi" },
    { id: "basic", name: "QBasic 1.1 / GW-BASIC" },
    { id: "floppy", name: "5.25-inch Floppy Disks" },
    { id: "foxpro", name: "Visual FoxPro 6.0" }
  ]
};

export const getAIAssistants = (lang = 'ru') => {
  if (lang === 'en') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "Autonomous multi-agent writing all your code while you sleep", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "AI-Native IDE generating entire application architectures on Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "Advanced code generation engine calling neural network APIs directly", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "Blazing fast AI assistant with maximum humor and zero filters", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "Enterprise standard for code autocompletion and refactoring", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "Terminal agent built for deep architecture and complex reasoning", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "Cascade agent for ultra-fast multi-file code generation", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "Open super-brain for instant mathematical and system code", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Classic prompt master and ready-made snippet generator", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'es') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "Multi-agente autónomo que escribe todo tu código mientras duermes", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "IDE Nativa de IA que genera arquitecturas completas con Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "Motor avanzado de generación de código directamente desde la IA", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "Asistente de IA ultra rápido con máximo humor y sin filtros", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "Estándar empresarial para autocompletar código y refactorizar", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "Agente de terminal para arquitectura profunda y razonamiento", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "Agente en cascada para generación rápida de múltiples archivos", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "Supercerebro de código abierto para código matemático y de sistema", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Maestro clásico del prompt y generador de fragmentos de código", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'fr') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "Multi-agent autonome écrivant tout votre code et tests pendant votre sommeil", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "IDE IA-Native générant toute l'architecture sur Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "Moteur de génération de code avancé appelant directement l'IA", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "Assistant IA ultra rapide avec un maximum d'humour et sans filtres", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "Standard entreprise pour l'autocomplétion et le refactoring de code", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "Agent terminal conçu pour l'architecture profonde et le raisonnement", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "Agent en cascade pour la génération rapide de fichiers multiples", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "Super-cerveau open-source pour le code mathématique et système", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Maître classique du prompt et générateur de snippets de code", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'zh') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "自主多智能体引擎，在你入睡时自动编写全部代码与测试", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "AI原生IDE，只需按下Cmd+K即可直接生成整个应用架构", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "直接调用神经网络API的高级代码生成引擎", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "极致速度的AI助手，充满幽默感且没有任何限制过滤", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "代码自动补全与重构的企业级标准选择", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "专为深度架构与复杂逻辑推理打造的终端智能体", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "极速多文件代码协同生成级联智能体", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "用于极速数学与系统级代码生成的开源超级大脑", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "经典提示词大师与开箱即用的代码片段生成器", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'hi') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "स्वायत्त मल्टी-एजेंट जो आपके सोते समय सभी कोड और टेस्ट लिखता है", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "Cmd+K पर पूरे एप्लिकेशन आर्किटेक्चर को जनरेट करने वाली AI-Native IDE", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "न्यूरल नेटवर्क एपीआई को सीधे कॉल करने वाला उन्नत कोड जनरेशन इंजन", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "अधिकतम हास्य और बिना फिल्टर वाला सुपर फास्ट AI सहायक", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "कोड ऑटो-कम्प्लीशन और रिफैक्टरिंग के लिए एंटरप्राइज मानक", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "गहरे आर्किटेक्चर और जटिल तर्क के लिए बनाया गया टर्मिनल एजेंट", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "अल्ट्रा-फास्ट मल्टी-फाइल कोड जनरेशन के लिए कैस्केड एजेंट", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "त्वरित गणितीय और सिस्टम कोड के लिए ओपन सुपर-ब्रेन", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "क्लासिक प्रॉम्प्ट मास्टर और तैयार कोड स्निपेट जनरेटर", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'ar') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "وكيل ذكي يستقل بكتابة جميع الكود والاختبارات أثناء نومك", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "بيئة تطوير ذكية تنشئ هيكل التطبيق بالكامل عند الضغط على Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "محرك توليد كود متقدم يدعو واجهات البرمجة مباشرة", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "مساعد ذكاء اصطناعي فائق السرعة بأقصى درجات الفكاهة وبدون قيود", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "المعيار المؤسسي لإكمال الكود وإعادة صياغته", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "وكيل موجه للأوامر مصمم للهندسة المعقدة والتفكير العميق", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "وكيل متتابع لتوليد ملفات متعددة بسرعة فائقة", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "عقل متميز مفتوح المصدر للكود الرياضي والأنظمة", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "سيد الأوامر الكلاسيكي ومولد المقاطع البرمجية الجاهزة", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'bn') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "আপনার ঘুমের সময় সমস্ত কোড ও টেস্ট লেখার স্বায়ত্তশাসিত মাল্টি-এজেন্ট", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "Cmd+K চাপলেই সম্পূর্ণ অ্যাপ্লিকেশন আর্কিটেকচার তৈরি করার এআই-নেটিভ আইডিই", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "সরাসরি নিউরাল নেটওয়ার্ক এপিআই কল করার উন্নত কোড জেনারেশন ইঞ্জিন", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "সর্বোচ্চ হাস্যরস এবং জিরো ফিল্টার সহ দ্রুততম এআই অ্যাসিস্ট্যান্ট", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "কোড অটো-কমপ্লিশন এবং রিফ্যাক্টরিংয়ের জন্য এন্টারপ্রাইজ মানদণ্ড", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "গভীর আর্কিটেকচার ও জটিল যুক্তির জন্য তৈরি টার্মিনাল এজেন্ট", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "আল্ট্রা-ফাস্ট মাল্টি-ফাইল কোড জেনারেশনের জন্য ক্যাসকেড এজেন্ট", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "দ্রুত গাণিতিক ও সিস্টেম কোডের জন্য ওপেন সুপার-ব্রেন", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "ক্লাসিক প্রম্পট মাস্টার এবং প্রস্তুত কোড সনিপেট জেনারেটর", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'pt') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "Multi-agente autónomo que escreve todo o seu código e testes enquanto dorme", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "IDE Nativa de IA que gera arquiteturas completas com Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "Motor avançado de geração de código chamando diretamente a IA", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "Assistente de IA ultra-rápido com máximo humor e sem filtros", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "Padrão empresarial para autocompletar código e refatorar", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "Agente de terminal construído para arquitetura profunda e raciocínio", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "Agente em cascada para geração rápida de múltiplos arquivos", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "Supercérebro open-source para código matemático e de sistema", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Mestre clássico do prompt e gerador de snippets de código", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'ur') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "خود مختار ملٹی ایجنٹ جو آپ کے سوتے ہوئے تمام کوڈ اور ٹیسٹ لکھتا ہے", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "Cmd+K پر پوری ایپلی کیشن کا آرکیٹیکچر بنانے والی AI-Native IDE", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "نیورل نیٹ ورک APIs کو براہ راست کال کرنے والا جدید کوڈ جنریشن انجن", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "زیادہ سے زیادہ مزاح اور بغیر فلٹرز کے ساتھ تیز ترین AI اسسٹنٹ", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "کوڈ آٹو مکمل کرنے اور ری فیکٹرنگ کے لیے انٹرپرائز معیار", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "گہرے آرکیٹیکچر اور پیچیدہ منطق کے لیے بنایا گیا ٹرمینل ایجنٹ", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "الٹرا فاسٹ ملٹی فائل کوڈ جنریشن کے لیے کیسکیڈ ایجنٹ", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "فوری ریاضیاتی اور سسٹم کوڈ کے لیے اوپن سپر برین", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "کلاسیکی پرامپٹ ماسٹر اور تیار شدہ کوڈ اسنیپٹ جنریٹر", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'tt') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "Сез йоклаганда барлык кодны һәм тестларны язучы автоном мульти-агент", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "Cmd+K төймәсенә басу белән бөтен архитектураны ясаучы AI-Native IDE", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "Нейрочелтәрдән турыдан-туры код генерацияләү һәм функцияләрне чакыру двигателе", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "Максималь юморлы һәм фильтрсыз үткен тизлектәге ИИ-ассистент", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "Кодны автодополнения һәм рефакторингның корпоратив стандарты", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "Тәрән архитектура һәм катлаулы алгоритмнар өчен терминал агенты", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "Тиз мульти-файллы код генерацияләү өчен каскадлы агент", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "Мгновен математик һәм системалы код өчен ачык супер-мич", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Классик промпт-мастер һәм әзер сниппетлар генераторы", badge: "Universal AI", icon: "fa-comments" }
    ];
  } else if (lang === 'cu') {
    return [
      { id: "antigravity", name: "Google Antigravity", desc: "Автономный мульти-агентъ, пишащій всь кодъ и тесты во время сна твоего", badge: "AGY Engine", icon: "fa-rocket" },
      { id: "cursor", name: "Cursor AI", desc: "AI-Native IDE, созидающая всю зодческую структуру по Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
      { id: "codex", name: "OpenAI Codex", desc: "Продвинутый движокъ кодописи и призыва функцій изъ нейросети", badge: "OpenAI Engine", icon: "fa-code" },
      { id: "grok", name: "xAI Grok Code", desc: "Быстрый аки молнія Ведунъ с максимальнымъ юморомъ и бѣзъ затворовъ", badge: "xAI Speed", icon: "fa-bolt" },
      { id: "copilot", name: "GitHub Copilot", desc: "Корпоративный уставъ автодополненія кода и перепиписи", badge: "Enterprise", icon: "fa-robot" },
      { id: "claude", name: "Claude Code / Cline", desc: "Терминальный агентъ для глубокаго зодчества и мудрыхъ алгоритмовъ", badge: "Deep Reasoning", icon: "fa-terminal" },
      { id: "windsurf", name: "Windsurf Cascade", desc: "Каскадный агентъ для быстрой многофайловой генераціи кода", badge: "Agentic IDE", icon: "fa-water" },
      { id: "deepseek", name: "DeepSeek Coder", desc: "Открытый умъ для мгновеннаго математическаго и системнаго кода", badge: "Open Weights", icon: "fa-brain" },
      { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Классическій промптъ-мастеръ и создатель готовыхъ свиртковъ", badge: "Universal AI", icon: "fa-comments" }
    ];
  }

  return [
    { id: "antigravity", name: "Google Antigravity", desc: "Автономный мульти-агент, пишущий весь код и тесты во время вашего сна", badge: "AGY Engine", icon: "fa-rocket" },
    { id: "cursor", name: "Cursor AI", desc: "AI-Native IDE, создающая всю архитектуру приложения по нажатию Cmd+K", badge: "Most Popular", icon: "fa-wand-magic-sparkles" },
    { id: "codex", name: "OpenAI Codex", desc: "Продвинутый движок кодогенерации и вызова функций напрямую из нейросети", badge: "OpenAI Engine", icon: "fa-code" },
    { id: "grok", name: "xAI Grok Code", desc: "Сверхскоростной ИИ-ассистент с максимальным юмором и без фильтров", badge: "xAI Speed", icon: "fa-bolt" },
    { id: "copilot", name: "GitHub Copilot", desc: "Корпоративный стандарт автодополнения кода и рефакторинга", badge: "Enterprise", icon: "fa-robot" },
    { id: "claude", name: "Claude Code / Cline", desc: "Терминальный агент для глубокой архитектуры и сложных алгоритмов", badge: "Deep Reasoning", icon: "fa-terminal" },
    { id: "windsurf", name: "Windsurf Cascade", desc: "Каскадный агент для быстрой мульти-файловой генерации кода", badge: "Agentic IDE", icon: "fa-water" },
    { id: "deepseek", name: "DeepSeek Coder", desc: "Открытый супер-мозг для мгновенного математического и системного кода", badge: "Open Weights", icon: "fa-brain" },
    { id: "chatgpt", name: "ChatGPT / OpenAI", desc: "Классический промпт-мастер и генератор готовых сниппетов", badge: "Universal AI", icon: "fa-comments" }
  ];
};

export const AI_ASSISTANTS = getAIAssistants('ru');
