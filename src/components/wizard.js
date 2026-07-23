export class PathfinderWizard {
  constructor(container, onComplete) {
    this.container = container;
    this.onComplete = onComplete;
    this.selectedSpecs = new Set(['fullstack']);
    this.selectedSkills = new Set(['ts', 'react', 'postgres', 'docker', 'microservices']);
    this.baseSalary = 120000;
  }

  init(specs, techStack, t, lang = 'ru') {
    this.specs = specs;
    this.techStack = techStack;
    this.t = t || {};
    this.lang = lang;
    this.render();
  }

  render() {
    const t = this.t;

    this.container.innerHTML = `
      <div class="space-y-8 max-w-4xl mx-auto">
        <!-- Progress Segment Header -->
        <div class="glass-card p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 border border-[#e2e8f0] bg-white">
          <div class="flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center font-bold text-sm">1</span>
            <div>
              <h3 class="text-sm font-bold text-[#0f172a]">${t.roadmapTitle || 'Карта навыков'}</h3>
              <p class="text-xs text-[#64748b]">${t.roadmapDesc || 'Отметьте интересующий стек и роли'}</p>
            </div>
          </div>
          <div class="flex items-center gap-4 w-full sm:w-auto">
            <div class="flex-1 sm:w-48 bg-slate-100 h-3 rounded-full overflow-hidden border border-[#e2e8f0]">
              <div id="seniority-progress-bar" class="bg-[#059669] h-full transition-all duration-500 shadow-md shadow-emerald-500/50" style="width: 75%;"></div>
            </div>
            <span id="seniority-badge" class="text-xs font-bold font-mono text-[#059669] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">Seniority: 98%</span>
          </div>
        </div>

        <!-- Step 1: Specializations Grid -->
        <div class="space-y-4">
          <div class="flex justify-between items-end">
            <h3 class="text-lg font-bold text-[#0f172a]">${t.rolesTitle || '1. Выберите ваши целевые роли'}</h3>
            <span class="text-xs text-[#64748b] font-medium">${t.rolesSubtitle || 'Можно выбрать несколько направлений сразу'}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="specs-grid">
            ${this.specs.map(spec => `
              <div data-spec="${spec.id}" class="spec-card glass-card-interactive p-4 rounded-xl space-y-2 ${this.selectedSpecs.has(spec.id) ? 'glass-card-selected' : ''}">
                <div class="flex justify-between items-center">
                  <div class="w-9 h-9 rounded-lg bg-emerald-50 text-[#059669] flex items-center justify-center text-base font-bold shadow-inner">
                    <i class="fa-solid ${spec.icon}"></i>
                  </div>
                  <span class="text-[10px] uppercase font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">High Demand</span>
                </div>
                <h4 class="font-bold text-sm text-[#0f172a]">${spec.name}</h4>
                <p class="text-xs text-[#64748b] leading-snug">${spec.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Step 2: Interactive Skill Checkboxes -->
        <div class="space-y-6 pt-4">
          <h3 class="text-lg font-bold text-[#0f172a]">${t.techTitle || '2. Отметьте технологии для изучения'}</h3>
          
          <!-- Languages -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#64748b] font-bold">${t.catLanguages || 'Языки программирования'}</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.languages.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- Frameworks -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#64748b] font-bold">${t.catFrameworks || 'Фреймворки и Библиотеки'}</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.frameworks.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- Infra & DB -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#64748b] font-bold">${t.catInfra || 'Инфраструктура и Базы данных'}</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.infrastructure.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- Architecture & Buzzwords -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#64748b] font-bold">${t.catBuzzwords || 'Архитектура & Buzzwords'}</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.buzzwords.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- IT Archaeology & Retro Tech -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#64748b] font-bold">${t.catArchaeology || '🏛️ IT-Археология & Ретро-стек'}</h4>
            <div class="flex flex-wrap gap-2.5">
              ${(this.techStack.archaeology || []).map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>
        </div>

        <!-- Dynamic Seniority & Salary Bar -->
        <div class="glass-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-6 border-t-4 border-t-[#059669] bg-white">
          <div class="space-y-1 text-center sm:text-left">
            <div class="text-xs text-[#64748b] font-medium">${t.calculatedSalaryLabel || 'Расчётный уровень и оклад после 60 минут:'}</div>
            <div class="text-2xl font-extrabold text-[#0f172a] flex items-center justify-center sm:justify-start gap-3">
              <span id="calculated-salary" class="text-amber-600">$195,000 ${t.perYr || '/ год'}</span>
              <span class="text-xs font-bold text-[#059669] bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">${t.boost || '+100% Boost'}</span>
            </div>
          </div>
          <button id="finish-wizard-btn" class="w-full sm:w-auto bg-[#059669] hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-extrabold text-base shimmer-btn shadow-lg shadow-emerald-600/25">
            ${t.continueBtn || 'Продолжить ➔'}
          </button>
        </div>
      </div>
    `;

    this.attachEvents();
    this.updateStats();
  }

  renderSkillPill(item) {
    const isSelected = this.selectedSkills.has(item.id);
    return `
      <label data-skill="${item.id}" class="skill-pill cursor-pointer select-none inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${isSelected ? 'bg-emerald-50 border-[#059669] text-[#0f172a] font-bold shadow-sm shadow-emerald-500/10' : 'bg-white border-[#cbd5e1] text-[#334155] hover:border-[#059669]'}">
        <input type="checkbox" class="hidden" value="${item.id}" ${isSelected ? 'checked' : ''}>
        <i class="fa-solid ${isSelected ? 'fa-square-check text-[#059669]' : 'fa-square text-slate-300'}"></i>
        <span>${item.name}</span>
      </label>
    `;
  }

  attachEvents() {
    this.container.querySelectorAll('.spec-card').forEach(card => {
      card.addEventListener('click', () => {
        const specId = card.dataset.spec;
        if (this.selectedSpecs.has(specId)) {
          if (this.selectedSpecs.size > 1) {
            this.selectedSpecs.delete(specId);
            card.classList.remove('glass-card-selected');
          }
        } else {
          this.selectedSpecs.add(specId);
          card.classList.add('glass-card-selected');
        }
        this.updateStats();
      });
    });

    this.container.querySelectorAll('.skill-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        const skillId = pill.dataset.skill;
        if (this.selectedSkills.has(skillId)) {
          this.selectedSkills.delete(skillId);
        } else {
          this.selectedSkills.add(skillId);
        }
        
        const isSelected = this.selectedSkills.has(skillId);
        pill.className = `skill-pill cursor-pointer select-none inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${isSelected ? 'bg-emerald-50 border-[#059669] text-[#0f172a] font-bold shadow-sm shadow-emerald-500/10' : 'bg-white border-[#cbd5e1] text-[#334155] hover:border-[#059669]'}`;
        pill.querySelector('i').className = `fa-solid ${isSelected ? 'fa-square-check text-[#059669]' : 'fa-square text-slate-300'}`;

        this.updateStats();
      });
    });

    const finishBtn = this.container.querySelector('#finish-wizard-btn');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        if (this.onComplete) {
          this.onComplete(this.getSelections());
        }
      });
    }
  }

  updateStats() {
    const count = this.selectedSkills.size + (this.selectedSpecs.size * 2);
    const calculatedSalary = this.baseSalary + (count * 15000);
    const seniority = Math.min(99, 70 + (count * 2.5));

    const salaryEl = this.container.querySelector('#calculated-salary');
    const barEl = this.container.querySelector('#seniority-progress-bar');
    const badgeEl = this.container.querySelector('#seniority-badge');

    const perYr = this.t?.perYr || '/ год';
    if (salaryEl) salaryEl.textContent = `$${calculatedSalary.toLocaleString()} ${perYr}`;
    if (barEl) barEl.style.width = `${seniority}%`;
    if (badgeEl) badgeEl.textContent = `Seniority: ${Math.floor(seniority)}%`;
  }

  getSelections() {
    const selectedSpecObjs = this.specs.filter(s => this.selectedSpecs.has(s.id));
    const specTitles = selectedSpecObjs.map(s => s.name);
    
    let combinedSpecTitle = 'Fullstack Architect';
    if (specTitles.length === 1) {
      combinedSpecTitle = specTitles[0];
    } else if (specTitles.length > 1) {
      combinedSpecTitle = specTitles.join(' & ');
    }

    const allSkillsList = [
      ...this.techStack.languages,
      ...this.techStack.frameworks,
      ...this.techStack.infrastructure,
      ...this.techStack.buzzwords,
      ...(this.techStack.archaeology || [])
    ];

    const skillNames = Array.from(this.selectedSkills).map(id => {
      const found = allSkillsList.find(item => item.id === id);
      return found ? found.name : id;
    });

    return {
      specIds: Array.from(this.selectedSpecs),
      specTitle: combinedSpecTitle,
      specTitlesList: specTitles.length > 0 ? specTitles : ['Fullstack Architect'],
      skills: skillNames,
      salary: this.baseSalary + (this.selectedSkills.size * 15000)
    };
  }
}
