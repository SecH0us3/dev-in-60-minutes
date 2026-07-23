# Dev in 60 Minutes - Design Specification

## Overview
"Dev in 60 Minutes" is a satirical, high-polish web application parodying ultra-fast programming bootcamps. The landing page promises that anyone can become a "Senior Everything Engineer" (Backend, Frontend, iOS, Android, DevOps, Databases, AI, Quantum, etc.) in literally 60 minutes for 100% free. 

The core user flow guides the user through an interactive roadmap/checklist wizard (inspired by roadmap.sh) where they select their desired roles, programming languages, frameworks, databases, and architectural concepts. At the climax of the wizard, the joke is revealed: instead of taking a 60-minute course, the user selects their primary **AI Coding Assistant** (Google Antigravity, Cursor, GitHub Copilot, Claude Code, Windsurf, ChatGPT, etc.). 

Upon selecting their AI assistant, the application dynamically generates a downloadable, high-resolution canvas certificate ("Senior Staff Lead Everything Engineer") listing all selected technologies and their AI co-pilot, complete with social sharing options (LinkedIn, X/Twitter, Telegram, Download PNG, Copy to Clipboard).

---

## Visual Identity & Design Tokens (Stitch Inspired)

### Palette
- **Background (`surface`):** `#0e1511` (Deep dark slate green)
- **Primary / Success (`primary`):** `#4edea3` / `#10b981` (Neon Emerald Green)
- **Secondary (`secondary`):** `#3b82f6` / `#adc6ff` (Hyper Blue)
- **Tertiary / Gold (`tertiary`):** `#ffb95f` / `#ffddb8` (Attention Gold)
- **Surface Containers:** `#1a211d` (Base card), `#242c27` (High card), `#2f3632` (Highest card)
- **Borders & Outlines:** `#3c4a42` (1px subtle border), `#86948a` (Secondary outline)
- **Typography:** `Inter`, sans-serif. Heavy tracking, high-contrast text `#dde4dd`.

### Aesthetics & Effects
- Glassmorphism (`backdrop-filter: blur(12px)` + `rgba(26, 33, 29, 0.6)`)
- Radial background hero glow (`radial-gradient(circle, rgba(78, 222, 163, 0.15), transparent)`)
- Shimmer buttons with smooth hover lift (`translateY(-2px)`) and glowing box-shadows.

---

## User Flow & Features

### 1. Landing Page (Ultra-Hype Boot Camp)
- **Sticky Navbar:** Logo "Dev in 60 Minutes", badge "14,892 Senior Devs Created Today", action button "Start Free".
- **Hero Section:** High-impact headline ("Become a Senior Developer in 60 Minutes. Free. Forever."), live timer countdown badge ("60:00"), animated CTA button ("Start Your Hour").
- **Live Metrics Bar:**
  - Average post-course salary: $180,000 / yr
  - Employment Rate: 100% in BigTech
  - Course Length: 59 min 59 sec
- **Hilarious Alumni Testimonials:** Satirical quotes from ex-students who became Principal Engineers in 45 minutes.

### 2. Pathfinder Wizard (Interactive Skill Map)
- **Step 1: Specialization Selector:** Multi-choice pills (Backend, Frontend, Fullstack, iOS, Android, DevOps, DB Architect, AI Engineer, CyberSec, Quantum).
- **Step 2: Technology & Framework Cards:** 
  - Languages: Python, TypeScript, Go, Rust, C++, Java, Swift, Kotlin, SQL, Brainfuck.
  - Frameworks: React, Vue, Next.js, Django, FastAPI, Spring Boot, Flutter, SwiftUI, PyTorch.
  - Databases: PostgreSQL, MongoDB, Redis, ClickHouse, Neo4j, SQLite.
  - DevOps & Infra: Docker, Kubernetes, Terraform, AWS, Nginx, CI/CD.
  - Architecture Buzzwords: Microservices, Event-Driven, DDD, CQRS, SOLID, WebSockets.
- **Seniority Level & Salary Meter:** Dynamic gauge bar that updates in real time with every checked box (+15% Salary, +10% Seniority).

### 3. The Climax (AI Coding Engine Selection)
- Satirical twist step: *"Final Exam: Select your AI Co-Pilot Engine"*.
- Selectable cards for:
  - **Google Antigravity** ("Autonomous multi-agent writing code while you sleep")
  - **Cursor** ("AI-Native IDE building projects from single prompts")
  - **GitHub Copilot** ("The enterprise standard autocomplete engine")
  - **Claude Code / Cline** ("Terminal agent for deep architectural refactoring")
  - **Windsurf** ("Cascade agent for complex code iteration")
  - **ChatGPT / OpenAI** ("Prompt master & instant snippet generator")
  - **Custom / Local LLM** ("Home-brewed Ollama running on battery power")

### 4. Dynamic Certificate Generator & Social Sharing
- **Confetti Explosion:** Celebratory animation using `canvas-confetti`.
- **HTML5 Canvas Certificate:**
  - High-definition rendering (2000x1400 px resolution).
  - Premium dark luxury border with Emerald, Hyper Blue, and Gold accents.
  - Gold seal: *"Verified 60-Minute Senior Engineer"*.
  - Editable Graduate Name.
  - Title: *"Senior Staff Lead [Specialization] Architect"*.
  - Skill pills displaying all checked technologies.
  - AI Co-Pilot credit badge.
  - Verification Code & Date stamp.
- **Action Toolbar:**
  - 📥 **Download PNG:** One-click download of the generated high-res PNG.
  - 📋 **Copy to Clipboard:** Copy certificate image directly for pasting.
  - 🔗 **Share on LinkedIn:** Pre-filled share dialog with funny brag text.
  - 🐤 **Share on Twitter/X:** One-click tweet with customized text.
  - ✈️ **Share on Telegram:** Direct telegram share link.

---

## Technical Stack & Architecture

- **Core:** HTML5, Modern CSS3 (Vanilla + Tailwind CSS CDN with custom design tokens matching Stitch specification), Modern Vanilla JavaScript (ES6+).
- **Libraries:**
  - `canvas-confetti` (for celebration animations)
  - `font-awesome` / `material-symbols-outlined` (for crisp icons)
  - Pure HTML5 Canvas API (for 100% reliable, zero-dependency, high-res certificate generation)
- **Deployment / Execution:** Standard static site runnable locally via standard HTTP server or Vite.

---

## Implementation Verification Plan
1. Validate responsive layout across Desktop (1280px+) and Mobile (375px+).
2. Verify interactive state updates in the Pathfinder wizard (checkboxes, seniority meter).
3. Test canvas drawing and high-res PNG generation.
4. Verify social share link triggers and copy-to-clipboard functionality.
