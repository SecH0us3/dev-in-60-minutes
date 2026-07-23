export const TESTIMONIALS = [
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

export const SPECIALIZATIONS = [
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
    { id: "html", name: "HTML5 (Да, это язык!)" },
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
    { id: "cobol", name: "COBOL (Мейнфрейм 1959 года)" },
    { id: "ada", name: "Язык Ада (Ada 83)" },
    { id: "perl", name: "Perl 5 (Скрипты из 90-х)" },
    { id: "punchcards", name: "80-колоночные Перфокарты IBM" },
    { id: "fortran", name: "Fortran 77" },
    { id: "pascal", name: "Turbo Pascal 7.0 / Delphi" },
    { id: "basic", name: "QBasic 1.1 / GW-BASIC" },
    { id: "floppy", name: "5.25-дюймовые Дискеты" },
    { id: "foxpro", name: "Visual FoxPro 6.0" }
  ]
};

export const AI_ASSISTANTS = [
  {
    id: "antigravity",
    name: "Google Antigravity",
    desc: "Автономный мульти-агент, пишущий весь код и тесты во время вашего сна",
    badge: "AGY Engine",
    icon: "fa-rocket",
    color: "border-[#4edea3] hover:shadow-[0_0_25px_rgba(78,222,163,0.3)]"
  },
  {
    id: "cursor",
    name: "Cursor AI",
    desc: "AI-Native IDE, создающая всю архитектуру приложения по нажатию Cmd+K",
    badge: "Most Popular",
    icon: "fa-wand-magic-sparkles",
    color: "border-[#3b82f6] hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]"
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    desc: "Продвинутый движок кодогенерации и вызова функций напрямую из нейросети",
    badge: "OpenAI Engine",
    icon: "fa-code",
    color: "border-green-500 hover:shadow-[0_0_25px_rgba(34,197,94,0.3)]"
  },
  {
    id: "grok",
    name: "xAI Grok Code",
    desc: "Сверхскоростной ИИ-ассистент с максимальным юмором и без фильтров",
    badge: "xAI Speed",
    icon: "fa-bolt",
    color: "border-[#ffb95f] hover:shadow-[0_0_25px_rgba(255,185,95,0.3)]"
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    desc: "Корпоративный стандарт автодополнения кода и рефакторинга",
    badge: "Enterprise",
    icon: "fa-robot",
    color: "border-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]"
  },
  {
    id: "claude",
    name: "Claude Code / Cline",
    desc: "Терминальный агент для глубокой архитектуры и сложных алгоритмов",
    badge: "Deep Reasoning",
    icon: "fa-terminal",
    color: "border-amber-500 hover:shadow-[0_0_25px_rgba(245,158,11,0.3)]"
  },
  {
    id: "windsurf",
    name: "Windsurf Cascade",
    desc: "Каскадный агент для быстрой мульти-файловой генерации кода",
    badge: "Agentic IDE",
    icon: "fa-water",
    color: "border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
  },
  {
    id: "deepseek",
    name: "DeepSeek Coder",
    desc: "Открытый супер-мозг для мгновенного математического и системного кода",
    badge: "Open Weights",
    icon: "fa-brain",
    color: "border-blue-400 hover:shadow-[0_0_25px_rgba(96,165,250,0.3)]"
  },
  {
    id: "chatgpt",
    name: "ChatGPT / OpenAI",
    desc: "Классический промпт-мастер и генератор готовых сниппетов",
    badge: "Universal AI",
    icon: "fa-comments",
    color: "border-emerald-500 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)]"
  }
];
