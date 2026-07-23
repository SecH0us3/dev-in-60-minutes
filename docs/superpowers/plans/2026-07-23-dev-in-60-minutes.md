# Dev in 60 Minutes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a high-polish, responsive, satirical web application ("Dev in 60 Minutes") where users customize their tech stack via an interactive roadmap wizard, pick their AI Coding Assistant, and generate a downloadable, shareable 4K Canvas Certificate.

**Architecture:** A lightweight modern web application built with Vanilla JS (ES6 modules), HTML5, and Tailwind CSS. State management handles wizard step transitions and selected skills. A canvas rendering module draws high-resolution certificates directly in the browser with 1-click PNG export, clipboard copy, and social sharing links.

**Tech Stack:** HTML5, CSS3, JavaScript (ES6), Tailwind CSS (CDN), canvas-confetti, FontAwesome / Material Symbols, HTML5 Canvas API.

## Global Constraints
- Primary color: `#4edea3` (Success Emerald), Secondary: `#3b82f6` (Hyper Blue), Gold: `#ffb95f` (Attention Gold), Background: `#0e1511`.
- Clean semantic HTML structure with dark mode enabled by default.
- Certificate generator must render natively on HTML5 canvas at 2000x1400 px for ultra-sharp PNG export without backend or remote server dependency.
- All commands run with `rtk`.

---

### Task 1: Project Scaffolding & Core HTML Structure

**Files:**
- Create: `index.html`
- Create: `src/styles/main.css`
- Modify: `.gitignore`

**Interfaces:**
- Produces: Base HTML layout container `#app`, step containers `#step-landing`, `#step-wizard`, `#step-ai`, `#step-certificate`.

- [ ] **Step 1: Create .gitignore**

```text
node_modules/
dist/
.DS_Store
```

- [ ] **Step 2: Create src/styles/main.css with Stitch design tokens and custom animations**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

:root {
  --bg-surface: #0e1511;
  --color-primary: #4edea3;
  --color-primary-container: #10b981;
  --color-secondary: #3b82f6;
  --color-tertiary: #ffb95f;
  --color-text-on-surface: #dde4dd;
  --color-text-variant: #bbcabf;
  --border-color: rgba(60, 74, 66, 0.4);
}

body {
  font-family: 'Inter', sans-serif;
  background-color: var(--bg-surface);
  color: var(--color-text-on-surface);
  min-height: 100vh;
  margin: 0;
  overflow-x: hidden;
}

.glass-card {
  background: rgba(26, 33, 29, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border-color);
}

.hero-glow {
  position: absolute;
  width: 70vw;
  height: 70vw;
  max-width: 900px;
  max-height: 900px;
  background: radial-gradient(circle, rgba(78, 222, 163, 0.12) 0%, rgba(78, 222, 163, 0) 70%);
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 0;
  pointer-events: none;
}

.shimmer-btn {
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.shimmer-btn:hover {
  box-shadow: 0 0 25px rgba(78, 222, 163, 0.4);
  transform: translateY(-2px);
}

.shimmer-btn::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    60deg,
    transparent 30%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 70%
  );
  transform: rotate(30deg) translateX(-100%);
  transition: transform 0.8s ease-in-out;
}

.shimmer-btn:hover::after {
  transform: rotate(30deg) translateX(100%);
}
```

- [ ] **Step 3: Create index.html with full section markup**

```html
<!DOCTYPE html>
<html lang="ru" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dev in 60 Minutes — Своя IT-карьера за 1 час</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="./src/styles/main.css">
</head>
<body class="bg-[#0e1511] text-[#dde4dd] antialiased selection:bg-[#4edea3] selection:text-[#003824]">
  <div class="hero-glow"></div>
  <div id="app" class="relative z-10 min-h-screen flex flex-col">
    <!-- Navbar -->
    <header class="sticky top-0 z-50 bg-[#0e1511]/80 backdrop-blur-xl border-b border-[#3c4a42]/40 px-6 py-4 flex justify-between items-center max-w-7xl w-full mx-auto">
      <div class="flex items-center gap-3 cursor-pointer" onclick="location.reload()">
        <span class="text-2xl">⚡</span>
        <span class="text-xl font-extrabold tracking-tight text-white">Dev <span class="text-[#4edea3]">in 60 Mins</span></span>
      </div>
      <div class="flex items-center gap-4">
        <span class="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10b981]/10 text-[#4edea3] border border-[#10b981]/20 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
          14,892 Senior-разработчиков выпущено сегодня
        </span>
        <button id="nav-cta-btn" class="bg-[#4edea3] text-[#003824] px-5 py-2 rounded-full font-bold text-sm shimmer-btn">
          Начать курс
        </button>
      </div>
    </header>

    <!-- Main Container -->
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-8 flex flex-col justify-center">
      <!-- Section 0: Landing -->
      <section id="step-landing" class="block">
        <!-- Content added in Task 2 -->
      </section>

      <!-- Section 1: Pathfinder Wizard -->
      <section id="step-wizard" class="hidden">
        <!-- Content added in Task 3 -->
      </section>

      <!-- Section 2: AI Assistant Selection -->
      <section id="step-ai" class="hidden">
        <!-- Content added in Task 4 -->
      </section>

      <!-- Section 3: Certificate Output -->
      <section id="step-certificate" class="hidden">
        <!-- Content added in Task 5 -->
      </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-[#3c4a42]/30 py-6 text-center text-xs text-[#bbcabf]">
      <p>© 2026 Dev in 60 Minutes International Academy. 100% Satirical & Parody Project.</p>
    </footer>
  </div>
  <script type="module" src="./src/app.js"></script>
</body>
</html>
```

- [ ] **Step 4: Commit baseline setup**

```bash
rtk git add .gitignore index.html src/styles/main.css
rtk git commit -m "feat: setup basic layout structure and styling"
```

---

### Task 2: Ultra-Hype Landing Page Component

**Files:**
- Modify: `index.html` (populate `#step-landing`)
- Create: `src/data/mockData.js`

**Interfaces:**
- Consumes: `#step-landing` DOM container
- Produces: Interactive "Start Hour" button triggering navigation to `#step-wizard`.

- [ ] **Step 1: Create mockData.js with roles, technologies, AI tools, and satirical testimonials**

```javascript
export const TESTIMONIALS = [
  {
    quote: "Вчера я был курьером на самокате, сегодня — Principal DevOps Architect в Google. Курс занял всего 48 минут!",
    name: "Алексей Смышлёный",
    role: "ex-Senior Everything Engineer",
    avatar: "👨‍💻"
  },
  {
    quote: "Раньше думала, что база данных — это табличка в Excel. Теперь я Senior Data Architect. Спасибо за эти вдохновляющие 60 минут!",
    name: "Мария Кодерова",
    role: "Lead Database Guru",
    avatar: "👩‍💻"
  },
  {
    quote: "Я выучил Rust, C++ и Квантовые вычисления за 12 минут. Мой рекрутер плакал от счастья в LinkedIn.",
    name: "Дмитрий Быстрокодов",
    role: "Fullstack Quantum Hacker",
    avatar: "🚀"
  }
];

export const SPECIALIZATIONS = [
  { id: "backend", name: "Backend Engineer", icon: "fa-server", desc: "Микросервисы, базы данных и высокие нагрузки" },
  { id: "frontend", name: "Frontend Developer", icon: "fa-code", desc: "Интерфейсы, анимации и реактивный state" },
  { id: "fullstack", name: "Fullstack Architect", icon: "fa-layer-group", desc: "Управление всем проектом от DB до UI" },
  { id: "devops", name: "DevOps & Cloud Master", icon: "fa-cloud", desc: "Kubernetes, Docker, CI/CD pipelines" },
  { id: "mobile", name: "Mobile Engineer (iOS/Android)", icon: "fa-mobile-screen", desc: "Swift, Kotlin, Flutter" },
  { id: "database", name: "Database & Data Architect", icon: "fa-database", desc: "PostgreSQL, Redis, ClickHouse" },
  { id: "ai", name: "AI & ML Specialist", icon: "fa-brain", desc: "LLM, PyTorch, Neural Networks" },
  { id: "cybersec", name: "CyberSecurity & Ethical Hacker", icon: "fa-shield-halved", desc: "Zero-Trust, Pentesting, Crypto" }
];

export const TECH_STACK = {
  languages: [
    { id: "ts", name: "TypeScript / JS" },
    { id: "py", name: "Python" },
    { id: "go", name: "Go (Golang)" },
    { id: "rust", name: "Rust" },
    { id: "cpp", name: "C++" },
    { id: "swift", name: "Swift" },
    { id: "kotlin", name: "Kotlin" },
    { id: "sql", name: "SQL" }
  ],
  frameworks: [
    { id: "react", name: "React / Next.js" },
    { id: "vue", name: "Vue.js" },
    { id: "fastapi", name: "FastAPI" },
    { id: "django", name: "Django" },
    { id: "gin", name: "Gin / Go" },
    { id: "spring", name: "Spring Boot" },
    { id: "flutter", name: "Flutter" },
    { id: "pytorch", name: "PyTorch" }
  ],
  infrastructure: [
    { id: "docker", name: "Docker & Compose" },
    { id: "k8s", name: "Kubernetes" },
    { id: "postgres", name: "PostgreSQL" },
    { id: "redis", name: "Redis" },
    { id: "clickhouse", name: "ClickHouse" },
    { id: "aws", name: "AWS Cloud" },
    { id: "cicd", name: "GitHub Actions / CI" },
    { id: "linux", name: "Linux Bash Expert" }
  ],
  buzzwords: [
    { id: "microservices", name: "Microservices Architecture" },
    { id: "eventdriven", name: "Event-Driven Architecture" },
    { id: "cqrs", name: "CQRS & Event Sourcing" },
    { id: "solid", name: "SOLID & Clean Architecture" },
    { id: "websockets", name: "High-load WebSockets" },
    { id: "zero-trust", name: "Zero-Trust Security" }
  ]
};

export const AI_ASSISTANTS = [
  {
    id: "antigravity",
    name: "Google Antigravity",
    desc: "Автономная мульти-агентная платформа, пишущая код и тесты во сне",
    badge: "AGY SDK 2026",
    icon: "fa-rocket",
    color: "from-emerald-500 to-teal-700"
  },
  {
    id: "cursor",
    name: "Cursor AI",
    desc: "AI-Native IDE, генерирующий архитектуру по одной кнопке",
    badge: "Most Popular",
    icon: "fa-wand-magic-sparkles",
    color: "from-blue-500 to-indigo-700"
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    desc: "Корпоративный стандарт автодополнения кода и рефакторинга",
    badge: "Enterprise Standard",
    icon: "fa-robot",
    color: "from-purple-500 to-violet-800"
  },
  {
    id: "claude",
    name: "Claude Code / Cline",
    desc: "Терминальный агент для глубокой архитектуры и сложных алгоритмов",
    badge: "Deep Reasoning",
    icon: "fa-terminal",
    color: "from-amber-500 to-orange-700"
  },
  {
    id: "windsurf",
    name: "Windsurf Cascade",
    desc: "Каскадный агент для быстрых мульти-файловых правок и тестов",
    badge: "Agentic IDE",
    icon: "fa-water",
    color: "from-cyan-500 to-blue-700"
  },
  {
    id: "chatgpt",
    name: "ChatGPT / OpenAI",
    desc: "Классический промпт-мастер и генератор код-сниппетов",
    badge: "Universal AI",
    icon: "fa-comments",
    color: "from-green-500 to-emerald-700"
  }
];
```

- [ ] **Step 2: Render Hero and Landing Content in index.html**

Update `#step-landing` inside `index.html` with:
- Catchy H1 ("Стань Senior-разработчиком за 60 минут. Бесплатно.")
- Big CTA button (`id="start-course-btn"`)
- Stats Grid (Salary, Employment, Duration)
- Alumni Testimonials Slider / Grid

- [ ] **Step 3: Test Landing Page in browser / static preview**

Run local HTTP preview with `rtk` or node static server to verify rendering.

- [ ] **Step 4: Commit Landing Component**

```bash
rtk git add index.html src/data/mockData.js
rtk git commit -m "feat: add landing section and mock data"
```

---

### Task 3: Interactive Pathfinder Wizard Component

**Files:**
- Create: `src/components/wizard.js`
- Modify: `index.html` (populate `#step-wizard`)

**Interfaces:**
- Consumes: `SPECIALIZATIONS`, `TECH_STACK` from `mockData.js`.
- Produces: Selected user choices object:
  ```javascript
  {
    specialization: string,
    skills: string[],
    senioritySalaryBonus: number
  }
  ```

- [ ] **Step 1: Create wizard.js logic**

```javascript
export class PathfinderWizard {
  constructor(container, onComplete) {
    this.container = container;
    this.onComplete = onComplete;
    this.selectedSpec = 'fullstack';
    this.selectedSkills = new Set(['ts', 'react', 'postgres', 'docker', 'microservices']);
    this.baseSalary = 120000;
  }

  render(specs, techStack) {
    // Render step 1 (Spec selection) & step 2 (Interactive skills checkboxes)
    // Update live Seniority Gauge Meter based on checked skills count
  }

  getSelections() {
    return {
      specialization: this.selectedSpec,
      skills: Array.from(this.selectedSkills),
      salary: this.baseSalary + (this.selectedSkills.size * 15000)
    };
  }
}
```

- [ ] **Step 2: Add Wizard UI markup in index.html**

Add progress indicator, role cards grid, skill checkboxes grid, and dynamic "Seniority Meter" widget at the bottom of `#step-wizard`.

- [ ] **Step 3: Wire up checkbox events to dynamically calculate salary and seniority level**

- [ ] **Step 4: Commit Wizard Component**

```bash
rtk git add src/components/wizard.js index.html
rtk git commit -m "feat: implement interactive pathfinder wizard component"
```

---

### Task 4: AI Coding Assistant Selector Component

**Files:**
- Create: `src/components/aiSelector.js`
- Modify: `index.html` (populate `#step-ai`)

**Interfaces:**
- Consumes: User selections from Task 3, `AI_ASSISTANTS` list.
- Produces: Complete user profile object:
  ```javascript
  {
    name: string,
    specialization: string,
    skills: string[],
    aiAssistant: object
  }
  ```

- [ ] **Step 1: Create aiSelector.js**

```javascript
export class AISelector {
  constructor(container, onSelect) {
    this.container = container;
    this.onSelect = onSelect;
  }

  render(assistants) {
    // Render satirical AI Assistant cards with glow effects
    // On click, trigger callback with chosen assistant
  }
}
```

- [ ] **Step 2: Add AI Assistant Section markup in index.html**

Add heading: *"Финальный экзамен: Выбери своего главного ИИ-соавтора (AI Engine)"* with interactive grid of cards.

- [ ] **Step 3: Commit AI Selector Component**

```bash
rtk git add src/components/aiSelector.js index.html
rtk git commit -m "feat: implement AI assistant selector screen"
```

---

### Task 5: Dynamic High-Resolution Canvas Certificate Generator & Social Toolbar

**Files:**
- Create: `src/components/certificate.js`
- Modify: `index.html` (populate `#step-certificate`)

**Interfaces:**
- Consumes: Final user profile object (Name, Specialization, Skills list, AI Assistant).
- Produces: High-definition (2000x1400 px) Canvas element, downloadable PNG, copy-to-clipboard, social share links (LinkedIn, Twitter/X, Telegram).

- [ ] **Step 1: Create certificate.js Canvas rendering module**

```javascript
export class CertificateGenerator {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.width = 2000;
    this.height = 1400;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  draw(data) {
    const { name, specTitle, skillsList, aiName } = data;
    const ctx = this.ctx;

    // 1. Dark Luxurious Background
    ctx.fillStyle = '#0e1511';
    ctx.fillRect(0, 0, this.width, this.height);

    // 2. Elegant Double Gradient Border
    const grad = ctx.createLinearGradient(0, 0, this.width, this.height);
    grad.addColorStop(0, '#4edea3');
    grad.addColorStop(0.5, '#3b82f6');
    grad.addColorStop(1, '#ffb95f');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 16;
    ctx.strokeRect(30, 30, this.width - 60, this.height - 60);

    ctx.strokeStyle = 'rgba(78, 222, 163, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(45, 45, this.width - 90, this.height - 90);

    // 3. Header Title & Seal
    ctx.fillStyle = '#4edea3';
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DEV IN 60 MINUTES INTERNATIONAL ACADEMY', this.width / 2, 140);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 64px Inter, sans-serif';
    ctx.fillText('CERTIFICATE OF SENIORITY', this.width / 2, 230);

    ctx.fillStyle = '#bbcabf';
    ctx.font = '400 28px Inter, sans-serif';
    ctx.fillText('THIS IS TO OFFICIALLY CERTIFY THAT', this.width / 2, 330);

    // 4. Student Name
    ctx.fillStyle = '#ffb95f';
    ctx.font = '900 72px Inter, sans-serif';
    ctx.fillText(name.toUpperCase(), this.width / 2, 440);

    // 5. Seniority Title
    ctx.fillStyle = '#dde4dd';
    ctx.font = '600 36px Inter, sans-serif';
    ctx.fillText(`HAS SUCCESSFULLY BECOME A SENIOR STAFF LEAD`, this.width / 2, 540);

    ctx.fillStyle = '#4edea3';
    ctx.font = '900 48px Inter, sans-serif';
    ctx.fillText(`${specTitle.toUpperCase()} ARCHITECT`, this.width / 2, 620);

    ctx.fillStyle = '#bbcabf';
    ctx.font = '400 26px Inter, sans-serif';
    ctx.fillText('IN LITERALLY 60 MINUTES OF INTENSIVE DEV WORK', this.width / 2, 680);

    // 6. Mastered Skills Badge Grid
    ctx.fillStyle = '#1a211d';
    ctx.fillRect(200, 740, this.width - 400, 260);
    ctx.strokeStyle = 'rgba(60, 74, 66, 0.8)';
    ctx.strokeRect(200, 740, this.width - 400, 260);

    ctx.fillStyle = '#4edea3';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('VERIFIED MASTERED TECH STACK & ARCHITECTURE:', this.width / 2, 785);

    ctx.fillStyle = '#dde4dd';
    ctx.font = '500 24px Inter, sans-serif';
    const skillsText = skillsList.slice(0, 12).join('  •  ');
    ctx.fillText(skillsText, this.width / 2, 850);

    // 7. AI Co-Pilot Credit
    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 28px Inter, sans-serif';
    ctx.fillText(`POWERED BY AI CO-PILOT: ${aiName.toUpperCase()}`, this.width / 2, 940);

    // 8. Footer & Stamp
    const certId = `CERT-60MIN-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleDateString('ru-RU');

    ctx.fillStyle = '#bbcabf';
    ctx.font = '22px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`ID: ${certId}`, 100, 1280);
    ctx.fillText(`DATE: ${dateStr}`, 100, 1315);

    ctx.textAlign = 'right';
    ctx.fillText('VERIFIED BY: DEV IN 60 MINS BOARD', this.width - 100, 1280);
    ctx.fillText('STATUS: 100% FAANG READY', this.width - 100, 1315);
  }

  download() {
    const link = document.createElement('a');
    link.download = `Senior_Developer_Certificate_${Date.now()}.png`;
    link.href = this.canvas.toDataURL('image/png');
    link.click();
  }

  async copyToClipboard() {
    this.canvas.toBlob(async (blob) => {
      if (blob) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      }
    });
  }
}
```

- [ ] **Step 2: Wire up Confetti and Share Actions**

In `#step-certificate`, add:
- Canvas element (`<canvas id="cert-canvas"></canvas>`)
- Editable Name Input box (`<input id="user-name-input">`)
- Action Buttons: Download PNG, Copy to Clipboard, Share LinkedIn, Share Twitter, Share Telegram.
- Confetti explosion trigger on arrival to screen (`confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } })`).

- [ ] **Step 3: Commit Certificate Component**

```bash
rtk git add src/components/certificate.js index.html
rtk git commit -m "feat: implement 4K canvas certificate renderer and social share toolbar"
```

---

### Task 6: Main App State Controller & End-to-End Integration

**Files:**
- Create: `src/app.js`
- Modify: `index.html`

**Interfaces:**
- Integrates all components and manages step navigation: `Landing -> Wizard -> AI Selector -> Certificate`.

- [ ] **Step 1: Write src/app.js state controller**

```javascript
import { TESTIMONIALS, SPECIALIZATIONS, TECH_STACK, AI_ASSISTANTS } from './data/mockData.js';
import { PathfinderWizard } from './components/wizard.js';
import { AISelector } from './components/aiSelector.js';
import { CertificateGenerator } from './components/certificate.js';

class App {
  constructor() {
    this.currentStep = 'landing';
    this.userData = {
      name: 'Senior Developer',
      specialization: 'Fullstack Architect',
      skills: [],
      aiAssistant: null
    };
    this.init();
  }

  init() {
    // Setup event listeners for step switching and component rendering
  }

  showStep(stepId) {
    const steps = ['landing', 'wizard', 'ai', 'certificate'];
    steps.forEach(id => {
      const el = document.getElementById(`step-${id}`);
      if (el) el.classList.toggle('hidden', id !== stepId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});
```

- [ ] **Step 2: Verify full user flow end-to-end**

Run local HTTP server and execute a manual walkthrough:
1. Click "Начать курс" on Landing page.
2. Select specialization and check several tech stack items in Wizard.
3. Click "Перейти к выбору ИИ".
4. Pick an AI assistant card.
5. Verify certificate appears with confetti, correctly displaying chosen skills, title, and AI name.
6. Test "Download PNG" button.

- [ ] **Step 3: Commit main app controller**

```bash
rtk git add src/app.js
rtk git commit -m "feat: complete application state flow and end-to-end integration"
```
