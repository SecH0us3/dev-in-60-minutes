export class AISelector {
  constructor(container, onSelect) {
    this.container = container;
    this.onSelect = onSelect;
    this.selectedAI = 'antigravity';
  }

  init(assistants) {
    this.assistants = assistants;
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="space-y-8 max-w-4xl mx-auto">
        <!-- Header Banner -->
        <div class="glass-card p-6 rounded-3xl text-center space-y-3 border-2 border-[#3b82f6]/40 relative overflow-hidden">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30 text-xs font-bold uppercase tracking-wider">
            👑 Финальный Экзамен Курса
          </div>
          <h2 class="text-2xl sm:text-4xl font-black text-white">Выбери своего главного ИИ-соавтора (AI Engine)</h2>
          <p class="text-sm text-[#bbcabf] max-w-xl mx-auto">
            Настоящий секрет Senior-программиста 2026 года — это правильный выбора AI-соавтора! Выберите нейродвижок, который будет писать за вас весь реальный код.
          </p>
        </div>

        <!-- AI Assistants Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="ai-cards-grid">
          ${this.assistants.map(ai => `
            <div data-ai="${ai.id}" class="ai-card glass-card-interactive p-6 rounded-2xl space-y-4 border ${ai.id === this.selectedAI ? 'glass-card-selected' : 'border-[#3c4a42]/60'} flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex justify-between items-center">
                  <div class="w-12 h-12 rounded-xl bg-[#161d19] text-[#4edea3] flex items-center justify-center text-xl shadow-inner">
                    <i class="fa-solid ${ai.icon}"></i>
                  </div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#3b82f6] bg-[#3b82f6]/10 px-2.5 py-1 rounded-full border border-[#3b82f6]/30">${ai.badge}</span>
                </div>
                <div>
                  <h3 class="font-black text-lg text-white">${ai.name}</h3>
                  <p class="text-xs text-[#bbcabf] leading-relaxed pt-1">${ai.desc}</p>
                </div>
              </div>

              <div class="pt-4 border-t border-[#3c4a42]/40 flex justify-between items-center text-xs">
                <span class="text-[#4edea3] font-semibold flex items-center gap-1">
                  <i class="fa-solid fa-[#check]"></i> Поддерживает 100% стека
                </span>
                <span class="text-[#ffb95f] font-mono font-bold">FAANG Ready</span>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Confirm Selection Button -->
        <div class="glass-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div class="text-xs text-[#bbcabf] text-center sm:text-left">
            После нажатия кнопки ИИ-ассистент сгенерирует ваш официальный диплом Senior-инженера!
          </div>
          <button id="generate-cert-btn" class="w-full sm:w-auto bg-[#4edea3] text-[#003824] px-10 py-4 rounded-xl font-black text-base shimmer-btn shadow-[0_0_30px_rgba(78,222,163,0.4)]">
            🎓 Выдать диплом Senior-инженера ➔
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
