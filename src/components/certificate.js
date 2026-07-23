export class CertificateGenerator {
  constructor(container, onReset) {
    this.container = container;
    this.onReset = onReset;
    this.userName = 'Алексей Инженеров';
  }

  init(userData) {
    this.userData = userData;
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="space-y-8 max-w-4xl mx-auto">
        <!-- Congratulations Banner -->
        <div class="glass-card p-6 rounded-3xl text-center space-y-3 border-2 border-[#4edea3]/50 relative overflow-hidden">
          <div class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#10b981]/20 text-[#4edea3] border border-[#10b981]/40 text-xs font-black uppercase tracking-widest">
            🎉 ПОЗДРАВЛЯЕМ! КУРС 60 МИНУТ УСПЕШНО ЗАВЕРШЁН!
          </div>
          <h2 class="text-3xl sm:text-5xl font-black text-white">Вы — Senior Staff Lead Architect!</h2>
          <p class="text-sm text-[#bbcabf] max-w-lg mx-auto">
            Официальный международный сертификат успешно сгенерирован в высоком разрешении 4K. Введите своё имя и сохраните результат!
          </p>
        </div>

        <!-- Name Customizer Bar -->
        <div class="glass-card p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-4 border border-[#3c4a42]/60">
          <label class="text-xs font-bold text-[#bbcabf] uppercase tracking-wider whitespace-nowrap">Имя в дипломе:</label>
          <input type="text" id="cert-name-input" value="${this.userName}" placeholder="Введите имя и фамилию" class="w-full bg-[#161d19] border border-[#3c4a42] rounded-xl px-4 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-[#4edea3]">
          <button id="update-name-btn" class="w-full sm:w-auto bg-[#3b82f6] hover:bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap">
            Обновить диплом
          </button>
        </div>

        <!-- Canvas Display Container -->
        <div class="glass-card p-3 sm:p-6 rounded-3xl border border-[#3c4a42] flex justify-center shadow-2xl relative">
          <canvas id="certificate-canvas" class="w-full h-auto rounded-2xl max-w-full shadow-2xl border border-[#3c4a42]/40"></canvas>
        </div>

        <!-- Action & Share Toolbar -->
        <div class="glass-card p-6 rounded-2xl space-y-4">
          <h4 class="text-xs uppercase font-bold text-[#bbcabf] tracking-widest text-center">Поделиться успехами и трудоустроиться:</h4>
          
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <button id="download-cert-btn" class="bg-[#4edea3] text-[#003824] font-extrabold text-xs px-4 py-3 rounded-xl shimmer-btn flex items-center justify-center gap-2">
              <i class="fa-solid fa-download"></i> Скачать PNG
            </button>

            <button id="copy-cert-btn" class="bg-[#3b82f6] text-white font-extrabold text-xs px-4 py-3 rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
              <i class="fa-solid fa-copy"></i> Копировать
            </button>

            <button id="share-linkedin-btn" class="bg-[#0077b5] text-white font-extrabold text-xs px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <i class="fa-brands fa-linkedin"></i> LinkedIn
            </button>

            <button id="share-twitter-btn" class="bg-[#1da1f2] text-white font-extrabold text-xs px-4 py-3 rounded-xl hover:bg-sky-600 transition-colors flex items-center justify-center gap-2">
              <i class="fa-brands fa-x-twitter"></i> Twitter/X
            </button>

            <button id="share-telegram-btn" class="bg-[#24a1de] text-white font-extrabold text-xs px-4 py-3 rounded-xl hover:bg-sky-500 transition-colors col-span-2 sm:col-span-1 flex items-center justify-center gap-2">
              <i class="fa-brands fa-telegram"></i> Telegram
            </button>
          </div>

          <div class="pt-4 text-center border-t border-[#3c4a42]/40">
            <button id="restart-btn" class="text-xs font-semibold text-[#bbcabf] hover:text-[#4edea3] transition-colors underline">
              🔄 Пройти еще один 60-минутный курс и стать CTO
            </button>
          </div>
        </div>
      </div>
    `;

    this.attachEvents();
    this.drawCanvas();
    this.triggerConfetti();
  }

  drawCanvas() {
    const canvas = this.container.querySelector('#certificate-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = 2000;

    const { specTitle, skills, aiAssistant } = this.userData;
    const studentName = this.userName || 'Senior Developer';

    // 1. Calculate Skill Text Line Wrapping
    const maxWidth = width - 480;
    ctx.font = '600 24px Inter, sans-serif';

    const skillLines = [];
    let currentLine = [];
    let currentWidth = 0;

    const allSkills = (skills && skills.length > 0) ? skills : ['Fullstack Architect', 'Microservices', 'Docker', 'PostgreSQL'];

    for (const skill of allSkills) {
      const bullet = currentLine.length > 0 ? '   •   ' : '';
      const itemText = bullet + skill;
      const itemWidth = ctx.measureText(itemText).width;

      if (currentWidth + itemWidth > maxWidth && currentLine.length > 0) {
        skillLines.push(currentLine.join('   •   '));
        currentLine = [skill];
        currentWidth = ctx.measureText(skill).width;
      } else {
        currentLine.push(skill);
        currentWidth += itemWidth;
      }
    }
    if (currentLine.length > 0) {
      skillLines.push(currentLine.join('   •   '));
    }

    // 2. Dynamic Height Calculation
    const skillLineHeight = 44;
    const skillBoxHeight = 80 + (skillLines.length * skillLineHeight) + 20;
    const baseTopHeight = 660;
    const bottomSpace = 320;
    const height = Math.max(1300, baseTopHeight + skillBoxHeight + bottomSpace);

    canvas.width = width;
    canvas.height = height;

    // 3. Dark Luxury Background
    ctx.fillStyle = '#0e1511';
    ctx.fillRect(0, 0, width, height);

    // Subtle Radial Background Glow
    const bgGlow = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height) / 2);
    bgGlow.addColorStop(0, 'rgba(78, 222, 163, 0.08)');
    bgGlow.addColorStop(1, 'rgba(14, 21, 17, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    // 4. High-Polish Multi-Color Gradient Border
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#4edea3');
    grad.addColorStop(0.5, '#3b82f6');
    grad.addColorStop(1, '#ffb95f');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 20;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    ctx.strokeStyle = 'rgba(60, 74, 66, 0.6)';
    ctx.lineWidth = 3;
    ctx.strokeRect(60, 60, width - 120, height - 120);

    // Corner Ornaments
    ctx.fillStyle = '#4edea3';
    ctx.fillRect(60, 60, 30, 30);
    ctx.fillRect(width - 90, 60, 30, 30);
    ctx.fillRect(60, height - 90, 30, 30);
    ctx.fillRect(width - 90, height - 90, 30, 30);

    // 5. Header Text
    ctx.fillStyle = '#4edea3';
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INTERNATIONAL ACADEMY OF SOFTWARE ENGINEERING', width / 2, 160);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 68px Inter, sans-serif';
    ctx.fillText('CERTIFICATE OF SENIORITY', width / 2, 250);

    ctx.fillStyle = '#bbcabf';
    ctx.font = '500 28px Inter, sans-serif';
    ctx.fillText('THIS IS TO OFFICIALLY CERTIFY THAT', width / 2, 340);

    // 6. Student Name
    ctx.fillStyle = '#ffb95f';
    ctx.font = '900 76px Inter, sans-serif';
    ctx.fillText(studentName.toUpperCase(), width / 2, 440);

    // 7. Seniority Title
    ctx.fillStyle = '#dde4dd';
    ctx.font = '600 34px Inter, sans-serif';
    ctx.fillText('HAS SUCCESSFULLY BECOME A SENIOR STAFF LEAD', width / 2, 530);

    ctx.fillStyle = '#4edea3';
    ctx.font = '900 52px Inter, sans-serif';
    ctx.fillText(`${specTitle.toUpperCase()} ARCHITECT`, width / 2, 605);

    ctx.fillStyle = '#bbcabf';
    ctx.font = '400 24px Inter, sans-serif';
    ctx.fillText('OFFICIALLY VERIFIED AND CERTIFIED BY THE BOARD OF DIRECTORS', width / 2, 655);

    // 8. Mastered Skills Container Box
    const skillBoxY = 690;
    ctx.fillStyle = '#161d19';
    ctx.fillRect(200, skillBoxY, width - 400, skillBoxHeight);
    ctx.strokeStyle = 'rgba(78, 222, 163, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(200, skillBoxY, width - 400, skillBoxHeight);

    ctx.fillStyle = '#4edea3';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('VERIFIED MASTERED TECH STACK & ARCHITECTURE:', width / 2, skillBoxY + 45);

    ctx.fillStyle = '#dde4dd';
    ctx.font = '600 24px Inter, sans-serif';
    skillLines.forEach((lineText, idx) => {
      ctx.fillText(lineText, width / 2, skillBoxY + 95 + (idx * skillLineHeight));
    });

    // 9. AI Co-Pilot Badge
    const aiName = aiAssistant ? aiAssistant.name : 'Google Antigravity';
    const aiBadgeY = skillBoxY + skillBoxHeight + 50;

    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 30px Inter, sans-serif';
    ctx.fillText(`POWERED BY AI CO-PILOT: ${aiName.toUpperCase()}`, width / 2, aiBadgeY);

    // 10. Bottom Stamp & Verification Data
    const certId = `CERT-SENIOR-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleDateString('ru-RU');
    const footerY = height - 100;

    ctx.fillStyle = '#bbcabf';
    ctx.font = '22px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`ID: ${certId}`, 120, footerY - 20);
    ctx.fillText(`DATE: ${dateStr}`, 120, footerY + 15);

    ctx.textAlign = 'right';
    ctx.fillText('VERIFIED BY: GLOBAL SOFTWARE ACADEMY BOARD', width - 120, footerY - 20);
    ctx.fillText('STATUS: 100% FAANG READY', width - 120, footerY + 15);

    // Golden Official Seal Badge (Center Bottom)
    ctx.beginPath();
    ctx.arc(width / 2, footerY, 55, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb95f';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#003824';
    ctx.font = '900 18px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('OFFICIAL', width / 2, footerY - 5);
    ctx.fillText('VERIFIED', width / 2, footerY + 15);
  }

  attachEvents() {
    const input = this.container.querySelector('#cert-name-input');
    const updateBtn = this.container.querySelector('#update-name-btn');

    if (updateBtn && input) {
      updateBtn.addEventListener('click', () => {
        this.userName = input.value.trim() || 'Senior Developer';
        this.drawCanvas();
      });
    }

    // Toolbar Buttons
    const downloadBtn = this.container.querySelector('#download-cert-btn');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => this.downloadPNG());
    }

    const copyBtn = this.container.querySelector('#copy-cert-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => this.copyToClipboard());
    }

    const linkedinBtn = this.container.querySelector('#share-linkedin-btn');
    if (linkedinBtn) {
      linkedinBtn.addEventListener('click', () => {
        const text = encodeURIComponent(`Я только что стал Senior Staff Lead ${this.userData.specTitle} всего за 60 минут! Подтверждено ИИ-соавтором ${this.userData.aiAssistant?.name}! 🚀`);
        window.open(`https://www.linkedin.com/feed/?shareActive=true&text=${text}`, '_blank');
      });
    }

    const twitterBtn = this.container.querySelector('#share-twitter-btn');
    if (twitterBtn) {
      twitterBtn.addEventListener('click', () => {
        const text = encodeURIComponent(`За 60 минут стал Senior Staff Lead ${this.userData.specTitle} Architect в Dev in 60 Mins с помощью ${this.userData.aiAssistant?.name}! 🎓⚡ #DevIn60Mins #AI`);
        window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
      });
    }

    const telegramBtn = this.container.querySelector('#share-telegram-btn');
    if (telegramBtn) {
      telegramBtn.addEventListener('click', () => {
        const text = encodeURIComponent(`Я прошёл 60-минутный курс и стал Senior ${this.userData.specTitle}! 🎓⚡`);
        window.open(`https://t.me/share/url?url=${encodeURIComponent(location.href)}&text=${text}`, '_blank');
      });
    }

    const restartBtn = this.container.querySelector('#restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        if (this.onReset) this.onReset();
      });
    }
  }

  downloadPNG() {
    const canvas = this.container.querySelector('#certificate-canvas');
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `Senior_Developer_Certificate_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async copyToClipboard() {
    const canvas = this.container.querySelector('#certificate-canvas');
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (blob) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          alert('Диплом успешно скопирован в буфер обмена!');
        }
      });
    } catch (e) {
      this.downloadPNG();
    }
  }

  triggerConfetti() {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
      });
    }
  }
}
