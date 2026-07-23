import { TESTIMONIALS, SPECIALIZATIONS, TECH_STACK, AI_ASSISTANTS } from './data/mockData.js';
import { PathfinderWizard } from './components/wizard.js';
import { AISelector } from './components/aiSelector.js';
import { CertificateGenerator } from './components/certificate.js';

class App {
  constructor() {
    this.currentStep = 'landing';
    this.userData = {
      specIds: ['fullstack'],
      specTitle: 'Fullstack Architect',
      skills: ['TypeScript', 'React', 'PostgreSQL', 'Docker', 'Microservices Architecture'],
      aiAssistant: AI_ASSISTANTS[0]
    };

    this.init();
  }

  init() {
    this.renderLandingTestimonials();
    this.attachLandingEvents();
    this.startGraduateCounter();

    // Initialize Sub-Components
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
      this.certGen.init(this.userData);
      this.showStep('certificate');
    });

    this.certGen = new CertificateGenerator(certContainer, () => {
      this.showStep('landing');
    });

    this.wizard.init(SPECIALIZATIONS, TECH_STACK);
    this.aiSelector.init(AI_ASSISTANTS);
  }

  renderLandingTestimonials() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;

    container.innerHTML = TESTIMONIALS.map(item => `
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
    const navBtn = document.getElementById('nav-cta-btn');
    const heroBtn = document.getElementById('start-course-btn');
    const demoBtn = document.getElementById('scroll-demo-btn');
    const videoCard = document.getElementById('video-preview-card');
    const logo = document.getElementById('brand-logo');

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
    const counterEl = document.getElementById('graduate-counter-text');
    if (!counterEl) return;

    const updateCounter = () => {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const minutesToday = Math.floor((now.getTime() - startOfDay) / 60000);

      // Base count (13,640 at midnight) + 1 graduate added for every minute elapsed today
      const count = 13640 + minutesToday;
      const formatted = count.toLocaleString('ru-RU');
      counterEl.textContent = `${formatted} Senior-разработчиков выпущено сегодня`;
    };

    updateCounter();
    setInterval(updateCounter, 1000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});
