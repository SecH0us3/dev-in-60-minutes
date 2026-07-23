export class AISelector {
  constructor(container, onSelect) {
    this.container = container;
    this.onSelect = onSelect;
    this.selectedAI = 'antigravity';
  }

  init(assistants, t, lang = 'ru') {
    this.assistants = assistants;
    this.t = t || {};
    this.lang = lang;
    this.render();
  }

  render() {
    const t = this.t;

    this.container.innerHTML = `
      <div class="space-y-8 max-w-4xl mx-auto">
        <!-- Header Banner -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl text-center space-y-3 border-2 border-blue-200 bg-white relative overflow-hidden shadow-lg shadow-blue-500/5">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold uppercase tracking-wider">
            ${t.badge || '👑 Финальный Экзамен Курса'}
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold text-[#0f172a]">${t.title || 'Выбери ассистента'}</h2>
          <p class="text-sm sm:text-base text-[#64748b] max-w-xl mx-auto font-medium">
            ${t.subtitle || 'Настоящий секрет Senior-разработчика — правильный выбор ИИ-помощника!'}
          </p>
        </div>

        <!-- AI Assistants Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="ai-cards-grid">
          ${this.assistants.map(ai => `
            <div data-ai="${ai.id}" class="ai-card glass-card-interactive p-6 rounded-2xl space-y-4 border ${ai.id === this.selectedAI ? 'glass-card-selected' : 'border-[#e2e8f0]'} flex flex-col justify-between bg-white">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <div class="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center text-xl shadow-inner font-bold">
                    <i class="fa-solid ${ai.icon}"></i>
                  </div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">${ai.badge}</span>
                </div>
                <div>
                  <h3 class="font-extrabold text-lg text-[#0f172a]">${ai.name}</h3>
                  <p class="text-xs text-[#64748b] leading-relaxed pt-1 font-medium">${ai.desc}</p>
                </div>
              </div>

              <div class="pt-4 border-t border-[#e2e8f0] flex justify-between items-center text-xs">
                <span class="text-[#059669] font-bold flex items-center gap-1">
                  <i class="fa-solid fa-circle-check"></i> ${t.supportsStack || 'Поддерживает 100% стека'}
                </span>
                <span class="text-amber-600 font-mono font-bold">${t.faangReady || 'FAANG Ready'}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Confirm Selection Button -->
        <div class="glass-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
          <div class="text-xs text-[#64748b] text-center sm:text-left font-medium">
            ${t.footerNote || 'После нажатия кнопки ИИ-ассистент сгенерирует ваш официальный диплом Senior-инженера!'}
          </div>
          <button id="generate-cert-btn" class="w-full sm:w-auto bg-[#059669] hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-extrabold text-base shimmer-btn shadow-lg shadow-emerald-600/25">
            ${t.continueBtn || 'Продолжить ➔'}
          </button>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    this.container.querySelectorAll('.ai-card').forEach(card => {
      card.addEventListener('click', () => {
        this.container.querySelectorAll('.ai-card').forEach(c => c.classList.remove('glass-card-selected'));
        card.classList.add('glass-card-selected');
        this.selectedAI = card.dataset.ai;
      });
    });

    const genBtn = this.container.querySelector('#generate-cert-btn');
    if (genBtn) {
      genBtn.addEventListener('click', () => {
        const chosen = this.assistants.find(a => a.id === this.selectedAI) || this.assistants[0];
        if (this.onSelect) {
          this.onSelect(chosen);
        }
      });
    }
  }
}
