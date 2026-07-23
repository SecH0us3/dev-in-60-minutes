import { getTestimonials, getSpecializations, TECH_STACK, getAIAssistants } from './data/mockData.js';
import { translations } from './i18n/translations.js';
import { PathfinderWizard } from './components/wizard.js';
import { AISelector } from './components/aiSelector.js';
import { CertificateGenerator } from './components/certificate.js';

class App {
  constructor() {
    this.currentStep = 'landing';
    this.currentLang = this.detectInitialLanguage();

    const initialAI = getAIAssistants(this.currentLang)[0];
    this.userData = {
      specIds: ['fullstack'],
      specTitle: 'Fullstack Architect',
      skills: ['TypeScript', 'React', 'PostgreSQL', 'Docker', 'Microservices Architecture'],
      aiAssistant: initialAI
    };

    this.init();
  }

  getSupportedLang(code) {
    if (!code || typeof code !== 'string') return null;
    const clean = code.toLowerCase().trim().replace('#', '').replace('lang=', '');
    const shortCode = clean.split('-')[0].split('_')[0];
    const supported = ['ru', 'en', 'zh', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'ur', 'tt', 'cu'];
    return supported.includes(shortCode) ? shortCode : null;
  }

  detectInitialLanguage() {
    // 1. Check URL Hash (highest priority for explicit deep-links, e.g. #lang=en or #en)
    const hash = window.location.hash;
    const validHashLang = this.getSupportedLang(hash);
    if (validHashLang) return validHashLang;

    // 2. Check Browser Settings (navigator.languages or navigator.language, e.g. en-US -> en)
    const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];

    for (const bLang of browserLangs) {
      const validBrowser = this.getSupportedLang(bLang);
      if (validBrowser) return validBrowser;
    }

    // 3. Check localStorage saved choice
    const saved = localStorage.getItem('dev_course_lang');
    const validSaved = this.getSupportedLang(saved);
    if (validSaved) return validSaved;

    // 4. Default Fallback
    return 'ru';
  }

  init() {
    const wizardContainer = document.getElementById('step-wizard');
    const aiContainer = document.getElementById('step-ai');
    const certContainer = document.getElementById('step-certificate');

    this.wizard = new PathfinderWizard(wizardContainer, (wizardData) => {
      this.userData.specIds = wizardData.specIds;
      this.userData.specTitle = wizardData.specTitle;
      this.userData.skills = wizardData.skills;
      this.showStep('ai');
    });

    this.aiSelector = new AISelector(aiContainer, (chosenAI) => {
      this.userData.aiAssistant = chosenAI;
      const t = translations[this.currentLang];
      this.certGen.init(this.userData, t.certUI);
      this.showStep('certificate');
    });

    this.certGen = new CertificateGenerator(certContainer, () => {
      this.showStep('landing');
    });

    this.attachLandingEvents();
    this.startGraduateCounter();

    // Listen for hash changes in URL
    window.addEventListener('hashchange', () => {
      const newHashLang = this.getSupportedLang(window.location.hash);
      if (newHashLang && newHashLang !== this.currentLang) {
        this.setLanguage(newHashLang, false);
      }
    });

    // Apply language and ensure URL hash reflects current choice
    this.setLanguage(this.currentLang, true);
  }

  getLangFlag(lang) {
    switch (lang) {
      case 'ru': return '🇷🇺';
      case 'en': return '🇬🇧';
      case 'zh': return '🇨🇳';
      case 'hi': return '🇮🇳';
      case 'es': return '🇪🇸';
      case 'fr': return '🇫🇷';
      case 'ar': return '🇸🇦';
      case 'bn': return '🇧🇩';
      case 'pt': return '🇵🇹';
      case 'ur': return '🇵🇰';
      case 'tt': return '🟢';
      case 'cu': return '📜';
      default: return '🌐';
    }
  }

  applyLanguage() {
    const t = translations[this.currentLang] || translations.ru;

    // Update Lang Switcher Badge & Flag
    const langFlagEl = document.getElementById('current-lang-flag');
    const langTextEl = document.getElementById('current-lang-text');
    if (langFlagEl) langFlagEl.textContent = this.getLangFlag(this.currentLang);
    if (langTextEl) langTextEl.textContent = this.currentLang.toUpperCase();

    // Update Navbar & Hero
    const navCtaBtn = document.getElementById('nav-cta-btn');
    if (navCtaBtn) navCtaBtn.textContent = t.nav.startBtn;

    const heroBadge = document.getElementById('hero-badge');
    if (heroBadge) heroBadge.innerHTML = `<i class="fa-solid fa-bolt"></i> ${t.hero.badge}`;

    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
      heroTitle.innerHTML = `${t.hero.titleStart} <span class="text-[#059669]">${t.hero.titleHighlight}</span>.<br class="hidden sm:inline"/> ${t.hero.titleEnd}`;
    }

    const heroSubtitle = document.getElementById('hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = t.hero.subtitle;

    const startCourseBtn = document.getElementById('start-course-btn');
    if (startCourseBtn) startCourseBtn.textContent = t.hero.startBtn;

    const scrollDemoBtn = document.getElementById('scroll-demo-btn');
    if (scrollDemoBtn) scrollDemoBtn.textContent = t.hero.demoBtn;

    // Update Metrics
    const salaryVal = document.getElementById('metric-salary-val');
    const salaryLbl = document.getElementById('metric-salary-lbl');
    if (salaryVal) salaryVal.textContent = t.metrics.salary;
    if (salaryLbl) salaryLbl.textContent = t.metrics.salaryLabel;

    const faangVal = document.getElementById('metric-faang-val');
    const faangLbl = document.getElementById('metric-faang-lbl');
    if (faangVal) faangVal.textContent = t.metrics.faang;
    if (faangLbl) faangLbl.textContent = t.metrics.faangLabel;

    const timeVal = document.getElementById('metric-time-val');
    const timeLbl = document.getElementById('metric-time-lbl');
    if (timeVal) timeVal.textContent = t.metrics.time;
    if (timeLbl) timeLbl.textContent = t.metrics.timeLabel;

    // Update Video Workshop Card
    const videoLiveBadge = document.getElementById('video-live-badge');
    const videoTimeLeft = document.getElementById('video-time-left');
    const videoPlayText = document.getElementById('video-play-text');
    const videoModuleInfo = document.getElementById('video-module-info');
    const videoCompletion = document.getElementById('video-completion');

    if (videoLiveBadge) videoLiveBadge.textContent = t.videoCard.liveBadge;
    if (videoTimeLeft) videoTimeLeft.textContent = t.videoCard.timeLeft;
    if (videoPlayText) videoPlayText.textContent = t.videoCard.playText;
    if (videoModuleInfo) videoModuleInfo.textContent = t.videoCard.moduleInfo;
    if (videoCompletion) videoCompletion.textContent = t.videoCard.completion;

    // Update Testimonials Heading
    const testTitle = document.getElementById('testimonials-title');
    const testSubtitle = document.getElementById('testimonials-subtitle');
    if (testTitle) testTitle.textContent = t.testimonials.title;
    if (testSubtitle) testSubtitle.textContent = t.testimonials.subtitle;

    // Update Footer
    const footerRights = document.getElementById('footer-rights-text');
    if (footerRights) footerRights.textContent = t.footer.rights;

    // Re-render Testimonials Grid
    this.renderLandingTestimonials();

    // Re-initialize Sub-Components with localized data
    const specs = getSpecializations(this.currentLang);
    const aiTools = getAIAssistants(this.currentLang);

    if (this.userData.aiAssistant) {
      const currentId = this.userData.aiAssistant.id;
      const updatedAI = aiTools.find(a => a.id === currentId) || aiTools[0];
      this.userData.aiAssistant = updatedAI;
    }

    this.wizard.init(specs, TECH_STACK, t.wizard, this.currentLang);
    this.aiSelector.init(aiTools, t.ai, this.currentLang);
    this.certGen.init(this.userData, t.certUI);

    this.updateGraduateCounterText();
  }

  setLanguage(lang, updateHash = true) {
    const validLang = this.getSupportedLang(lang) || 'ru';
    this.currentLang = validLang;
    localStorage.setItem('dev_course_lang', validLang);

    if (updateHash) {
      history.replaceState(null, '', `#lang=${validLang}`);
    }

    this.applyLanguage();
  }

  toggleLanguage() {
    const langOrder = ['ru', 'en', 'zh', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'ur', 'tt', 'cu'];
    const nextIdx = (langOrder.indexOf(this.currentLang) + 1) % langOrder.length;
    this.setLanguage(langOrder[nextIdx], true);
  }

  renderLandingTestimonials() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;

    const testimonialsList = getTestimonials(this.currentLang);

    container.innerHTML = testimonialsList.map(item => `
      <div class="glass-card p-6 rounded-2xl space-y-4 flex flex-col justify-between border border-[#e2e8f0] hover:border-[#10b981] transition-all bg-white shadow-sm">
        <p class="text-xs text-[#475569] italic leading-relaxed">"${item.quote}"</p>
        <div class="flex items-center gap-3 pt-3 border-t border-[#e2e8f0]">
          <div class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-lg shadow-inner">${item.avatar}</div>
          <div>
            <h4 class="text-xs font-bold text-[#0f172a]">${item.name}</h4>
            <span class="text-[10px] text-[#059669] font-bold">${item.role}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  attachLandingEvents() {
    const dropdownBtn = document.getElementById('lang-dropdown-btn');
    const dropdownMenu = document.getElementById('lang-dropdown-menu');
    const chevron = document.getElementById('lang-chevron');
    const navBtn = document.getElementById('nav-cta-btn');
    const heroBtn = document.getElementById('start-course-btn');
    const demoBtn = document.getElementById('scroll-demo-btn');
    const videoCard = document.getElementById('video-preview-card');
    const logo = document.getElementById('brand-logo');

    if (dropdownBtn && dropdownMenu) {
      dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dropdownMenu.classList.contains('hidden');
        if (isHidden) {
          dropdownMenu.classList.remove('hidden');
          if (chevron) chevron.classList.add('rotate-180');
        } else {
          dropdownMenu.classList.add('hidden');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });

      document.querySelectorAll('.lang-option-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetLang = btn.dataset.lang;
          if (targetLang) {
            this.setLanguage(targetLang, true);
          }
          dropdownMenu.classList.add('hidden');
          if (chevron) chevron.classList.remove('rotate-180');
        });
      });

      document.addEventListener('click', () => {
        if (dropdownMenu && !dropdownMenu.classList.contains('hidden')) {
          dropdownMenu.classList.add('hidden');
          if (chevron) chevron.classList.remove('rotate-180');
        }
      });
    }

    if (navBtn) navBtn.addEventListener('click', () => this.showStep('wizard'));
    if (heroBtn) heroBtn.addEventListener('click', () => this.showStep('wizard'));
    if (videoCard) videoCard.addEventListener('click', () => this.showStep('wizard'));
    if (logo) logo.addEventListener('click', () => this.showStep('landing'));

    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        const preview = document.getElementById('video-preview-card');
        if (preview) preview.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  showStep(stepId) {
    this.currentStep = stepId;
    const steps = ['landing', 'wizard', 'ai', 'certificate'];
    steps.forEach(id => {
      const el = document.getElementById(`step-${id}`);
      if (el) {
        if (id === stepId) {
          el.classList.remove('hidden');
          el.classList.add('block');
        } else {
          el.classList.remove('block');
          el.classList.add('hidden');
        }
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  startGraduateCounter() {
    this.updateGraduateCounterText();
    setInterval(() => this.updateGraduateCounterText(), 1000);
  }

  updateGraduateCounterText() {
    const counterEl = document.getElementById('graduate-counter-text');
    if (!counterEl) return;

    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const minutesToday = Math.floor((now.getTime() - startOfDay) / 60000);

    const count = 13640 + minutesToday;
    const localeMap = {
      ru: 'ru-RU',
      en: 'en-US',
      zh: 'zh-CN',
      hi: 'hi-IN',
      es: 'es-ES',
      fr: 'fr-FR',
      ar: 'ar-SA',
      bn: 'bn-BD',
      pt: 'pt-PT',
      ur: 'ur-PK',
      tt: 'tt-RU',
      cu: 'ru-RU'
    };
    const locale = localeMap[this.currentLang] || 'en-US';

    const formatted = count.toLocaleString(locale);
    const suffix = translations[this.currentLang]?.nav?.graduatesSuffix || 'Senior-разработчиков выпущено сегодня';
    
    counterEl.textContent = `${formatted} ${suffix}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});
