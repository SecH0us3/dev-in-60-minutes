export class PathfinderWizard {
  constructor(container, onComplete) {
    this.container = container;
    this.onComplete = onComplete;
    this.selectedSpecs = new Set(['fullstack']);
    this.selectedSkills = new Set(['ts', 'react', 'postgres', 'docker', 'microservices']);
    this.baseSalary = 120000;
  }

  init(specs, techStack) {
    this.specs = specs;
    this.techStack = techStack;
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="space-y-8 max-w-4xl mx-auto">
        <!-- Progress Segment Header -->
        <div class="glass-card p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 border border-[#3c4a42]/60">
          <div class="flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-[#10b981]/20 text-[#4edea3] flex items-center justify-center font-bold text-sm">1</span>
            <div>
              <h3 class="text-sm font-bold text-white">Карта навыков (Roadmap.sh Style)</h3>
              <p class="text-xs text-[#bbcabf]">Отметьте интересующий стек и роли</p>
            </div>
          </div>
          <div class="flex items-center gap-4 w-full sm:w-auto">
            <div class="flex-1 sm:w-48 bg-[#161d19] h-2.5 rounded-full overflow-hidden border border-[#3c4a42]/40">
              <div id="seniority-progress-bar" class="bg-[#4edea3] h-full transition-all duration-500 shadow-[0_0_10px_#4edea3]" style="width: 75%;"></div>
            </div>
            <span id="seniority-badge" class="text-xs font-bold font-mono text-[#4edea3] bg-[#10b981]/10 px-2.5 py-1 rounded-full border border-[#10b981]/30">Seniority: 98%</span>
          </div>
        </div>

        <!-- Step 1: Specializations Grid -->
        <div class="space-y-4">
          <div class="flex justify-between items-end">
            <h3 class="text-lg font-bold text-white">1. Выберите ваши целевые роли</h3>
            <span class="text-xs text-[#bbcabf]">Можно выбрать несколько направлений сразу</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="specs-grid">
            ${this.specs.map(spec => `
              <div data-spec="${spec.id}" class="spec-card glass-card-interactive p-4 rounded-xl space-y-2 ${this.selectedSpecs.has(spec.id) ? 'glass-card-selected' : ''}">
                <div class="flex justify-between items-center">
                  <div class="w-9 h-9 rounded-lg bg-[#161d19] text-[#4edea3] flex items-center justify-center text-base">
                    <i class="fa-solid ${spec.icon}"></i>
                  </div>
                  <span class="text-[10px] uppercase font-bold text-[#ffb95f] bg-[#ffb95f]/10 px-2 py-0.5 rounded">High Demand</span>
                </div>
                <h4 class="font-bold text-sm text-white">${spec.name}</h4>
                <p class="text-xs text-[#bbcabf] leading-snug">${spec.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Step 2: Interactive Skill Checkboxes -->
        <div class="space-y-6 pt-4">
          <h3 class="text-lg font-bold text-white">2. Отметьте технологии для изучения (каждый клик приближает выпуск)</h3>
          
          <!-- Languages -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#bbcabf] font-semibold">Языки программирования</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.languages.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- Frameworks -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#bbcabf] font-semibold">Фреймворки и Библиотеки</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.frameworks.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- Infra & DB -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#bbcabf] font-semibold">Инфраструктура и Базы данных</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.infrastructure.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>

          <!-- Architecture & Buzzwords -->
          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-[#bbcabf] font-semibold">Архитектура & Buzzwords</h4>
            <div class="flex flex-wrap gap-2.5">
              ${this.techStack.buzzwords.map(item => this.renderSkillPill(item)).join('')}
            </div>
          </div>
        </div>

        <!-- Dynamic Seniority & Salary Bar -->
        <div class="glass-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-6 border-t-2 border-t-[#4edea3]">
          <div class="space-y-1 text-center sm:text-left">
            <div class="text-xs text-[#bbcabf]">Расчётный уровень и оклад после 60 минут:</div>
            <div class="text-2xl font-extrabold text-white flex items-center justify-center sm:justify-start gap-3">
              <span id="calculated-salary" class="text-[#ffb95f]">$195,000 / год</span>
              <span class="text-xs font-normal text-[#4edea3] bg-[#10b981]/20 px-2 py-0.5 rounded border border-[#10b981]/30">+100% Boost</span>
            </div>
          </div>
          <button id="finish-wizard-btn" class="w-full sm:w-auto bg-[#4edea3] text-[#003824] px-10 py-4 rounded-xl font-extrabold text-base shimmer-btn shadow-[0_0_20px_rgba(78,222,163,0.4)]">
            Продолжить ➔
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
      <label data-skill="${item.id}" class="skill-pill cursor-pointer select-none inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${isSelected ? 'bg-[#10b981]/20 border-[#4edea3] text-white shadow-[0_0_12px_rgba(78,222,163,0.25)]' : 'bg-[#161d19] border-[#3c4a42]/60 text-[#bbcabf] hover:border-[#4edea3]/50'}">
        <input type="checkbox" class="hidden" value="${item.id}" ${isSelected ? 'checked' : ''}>
        <i class="fa-solid ${isSelected ? 'fa-square-check text-[#4edea3]' : 'fa-square text-[#3c4a42]'}"></i>
        <span>${item.name}</span>
      </label>
    `;
  }

  attachEvents() {
    // Specialization cards multi-select click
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

    // Skill pills click
    this.container.querySelectorAll('.skill-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        const skillId = pill.dataset.skill;
        if (this.selectedSkills.has(skillId)) {
          this.selectedSkills.delete(skillId);
        } else {
          this.selectedSkills.add(skillId);
        }
        
        // Re-render skill pill
        const isSelected = this.selectedSkills.has(skillId);
        pill.className = `skill-pill cursor-pointer select-none inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${isSelected ? 'bg-[#10b981]/20 border-[#4edea3] text-white shadow-[0_0_12px_rgba(78,222,163,0.25)]' : 'bg-[#161d19] border-[#3c4a42]/60 text-[#bbcabf] hover:border-[#4edea3]/50'}`;
        pill.querySelector('i').className = `fa-solid ${isSelected ? 'fa-square-check text-[#4edea3]' : 'fa-square text-[#3c4a42]'}`;

        this.updateStats();
      });
    });

    // Finish wizard button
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

    if (salaryEl) salaryEl.textContent = `$${calculatedSalary.toLocaleString()} / год`;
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
      combinedSpecTitle = specTitles.slice(0, 3).join(' & ');
    }

    // Extract human-readable skill names
    const allSkillsList = [
      ...this.techStack.languages,
      ...this.techStack.frameworks,
      ...this.techStack.infrastructure,
      ...this.techStack.buzzwords
    ];

    const skillNames = Array.from(this.selectedSkills).map(id => {
      const found = allSkillsList.find(item => item.id === id);
      return found ? found.name : id;
    });

    return {
      specIds: Array.from(this.selectedSpecs),
      specTitle: combinedSpecTitle,
      skills: skillNames,
      salary: this.baseSalary + (this.selectedSkills.size * 15000)
    };
  }
}
