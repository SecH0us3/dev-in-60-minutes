export const getTestimonials = (lang = 'ru') => {
  if (lang === 'en') {
    return [
      {
        quote: "I used to make mistakes in code all the time, but now I am ALWAYS absolutely right. This course boosted my ego and salary by 10x!",
        name: "Kate All-Knowing",
        role: "Principal Vibe Engineer",
        avatar: "👑"
      },
      {
        quote: "Yesterday I was a scooter delivery guy, today I'm Principal DevOps Architect at Google. The course took only 48 minutes!",
        name: "Alex Smartov",
        role: "ex-Senior Everything Engineer",
        avatar: "👨‍💻"
      },
      {
        quote: "I used to think a database was just an Excel spreadsheet. Now I am a Senior Data Architect.",
        name: "Maria Coderova",
        role: "Lead Database Guru",
        avatar: "👩‍💻"
      },
      {
        quote: "I mastered Rust, C++, and Quantum Computing in 12 minutes. My recruiter on LinkedIn literally cried with joy.",
        name: "Dmitry Fastcode",
        role: "Fullstack Quantum Hacker",
        avatar: "🚀"
      }
    ];
  } else if (lang === 'es') {
    return [
      {
        quote: "Antes solía cometer errores en el código todo el tiempo, pero ahora SIEMPRE tengo toda la razón. ¡Este curso multiplicó mi salario por 10!",
        name: "Catarina Sabionda",
        role: "Principal Vibe Engineer",
        avatar: "👑"
      },
      {
        quote: "Ayer repartía comida en scooter, hoy soy Principal DevOps Architect en Google. ¡El curso solo duró 48 minutos!",
        name: "Alejandro Listo",
        role: "ex-Senior Everything Engineer",
        avatar: "👨‍💻"
      },
      {
        quote: "Pensaba que una base de datos era solo una hoja de Excel. Ahora soy Senior Data Architect.",
        name: "María Codificadora",
        role: "Lead Database Guru",
        avatar: "👩‍💻"
      },
      {
        quote: "Dominé Rust, C++ y Computación Cuántica en 12 minutos. Mi reclutador en LinkedIn lloró de alegría.",
        name: "Diego Códigorápido",
        role: "Fullstack Quantum Hacker",
        avatar: "🚀"
      }
    ];
  } else if (lang === 'zh') {
    return [
      {
        quote: "以前我写代码总出错，现在我永远绝对正确。这门课程让我的自信和薪资暴涨了10倍！",
        name: "张全知",
        role: "首席氛围工程师 (Principal Vibe Engineer)",
        avatar: "👑"
      },
      {
        quote: "昨天我还是个骑电动车的外卖员，今天我是Google的首席DevOps架构师。课程只花了48分钟！",
        name: "李聪慧",
        role: "前全能资深工程师",
        avatar: "👨‍💻"
      },
      {
        quote: "以前我以为数据库就是Excel表格。现在我是资深数据架构师。",
        name: "王代码",
        role: "首席数据库大师",
        avatar: "👩‍💻"
      },
      {
        quote: "我在12分钟内精通了Rust、C++和量子计算。LinkedIn上的猎头幸福得落下了眼泪。",
        name: "陈速码",
        role: "全栈量子黑客",
        avatar: "🚀"
      }
    ];
  } else if (lang === 'tt') {
    return [
      {
        quote: "Элек кодта гел ялгыша идем, ә хәзер мин гел дөрес. Бу курс минем дәрәҗәмне һәм хезмәт хакымны 10 тапкыр арттырды!",
        name: "Екатерина Барынбала",
        role: "Principal Vibe Engineer",
        avatar: "👑"
      },
      {
        quote: "Вчәчәгә кадәр самокатта курьер идем, бүген — Google-та Principal DevOps Architect. Курс бары тик 48 минут алды!",
        name: "Алексей Смышлёный",
        role: "ex-Senior Everything Engineer",
        avatar: "👨‍💻"
      },
      {
        quote: "Элек мәгълүмат базасы — Excel таблицасы дип уйлый идем. Хәзер мин Senior Data Architect.",
        name: "Мария Кодерова",
        role: "Lead Database Guru",
        avatar: "👩‍💻"
      },
      {
        quote: "Мин Rust, C++ һәм Квант исәпләүләрен 12 минутта өйрәндем. LinkedIn-тагы рекрутер шатлыктан елады.",
        name: "Дмитрий Тизкодов",
        role: "Fullstack Quantum Hacker",
        avatar: "🚀"
      }
    ];
  }

  return [
    {
      quote: "Раньше я часто ошибалась в коде, а теперь я всегда абсолютно права. Этот курс поднял мою самооценку и оклад в 10 раз!",
      name: "Екатерина Всезнающая",
      role: "Principal Vibe Engineer",
      avatar: "👑"
    },
    {
      quote: "Вчера я был курьером на самокате, сегодня — Principal DevOps Architect в Google. Курс занял всего 48 минут!",
      name: "Алексей Смышлёный",
      role: "ex-Senior Everything Engineer",
      avatar: "👨‍💻"
    },
    {
      quote: "Раньше думала, что база данных — это табличка в Excel. Теперь я Senior Data Architect.",
      name: "Мария Кодерова",
      role: "Lead Database Guru",
      avatar: "👩‍💻"
    },
    {
      quote: "Я выучил Rust, C++ и Квантовые вычисления за 12 минут. Мой рекрутер в LinkedIn плакал от счастья.",
      name: "Дмитрий Быстрокодов",
      role: "Fullstack Quantum Hacker",
      avatar: "🚀"
    }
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
