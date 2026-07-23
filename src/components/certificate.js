export class CertificateGenerator {
  constructor(container, onReset) {
    this.container = container;
    this.onReset = onReset;
    this.userName = 'Alexey Engineerov';
  }

  init(userData, tUI) {
    this.userData = userData;
    this.t = tUI || {};
    this.render();
  }

  render() {
    const t = this.t;
    const tooltips = t.tooltips || {};

    this.container.innerHTML = `
      <div class="space-y-6 max-w-5xl mx-auto">
        <!-- Name Customizer Bar -->
        <div class="glass-card p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-4 border border-[#e2e8f0] bg-white">
          <label class="text-xs font-bold text-[#64748b] uppercase tracking-wider whitespace-nowrap">${t.nameLabel || 'Имя в дипломе:'}</label>
          <input type="text" id="cert-name-input" value="${this.userName}" placeholder="${t.namePlaceholder || 'Введите имя и фамилию'}" class="w-full bg-slate-50 border border-[#cbd5e1] rounded-xl px-4 py-2.5 text-sm font-bold text-[#0f172a] focus:outline-none focus:border-[#059669]">
          <button id="update-name-btn" class="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap shadow-sm">
            ${t.updateBtn || 'Обновить диплом'}
          </button>
        </div>

        <!-- Main Content Area: Canvas + Icon Action Toolbar on the Right -->
        <div class="flex flex-col lg:flex-row items-center lg:items-start gap-5">
          <!-- Canvas Display Container -->
          <div class="flex-1 w-full glass-card p-3 sm:p-6 rounded-3xl border border-[#e2e8f0] bg-white flex flex-col items-center gap-3 shadow-2xl relative">
            <canvas id="certificate-canvas" class="w-full h-auto rounded-2xl max-w-full shadow-xl border border-slate-200"></canvas>
            <p class="text-center text-sm sm:text-base font-bold text-blue-600 pt-1">
              ${t.poweredBy || 'при использовании'} ${this.userData?.aiAssistant?.name || 'ИИ-ассистента'}
            </p>
          </div>

          <!-- Icon-Only Action Toolbar (Placed to the Right) -->
          <div class="glass-card p-3 rounded-2xl bg-white border border-[#e2e8f0] flex flex-row lg:flex-col items-center justify-center gap-3 shadow-xl shrink-0">
            <button id="download-cert-btn" title="${tooltips.download || 'Скачать PNG'}" class="w-12 h-12 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-lg flex items-center justify-center transition-all shadow-md shadow-emerald-600/20 hover:scale-110">
              <i class="fa-solid fa-download"></i>
            </button>

            <button id="copy-cert-btn" title="${tooltips.copy || 'Копировать в буфер обмена'}" class="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-lg flex items-center justify-center transition-all shadow-md shadow-blue-600/20 hover:scale-110">
              <i class="fa-solid fa-copy"></i>
            </button>

            <button id="share-linkedin-btn" title="${tooltips.linkedin || 'Поделиться в LinkedIn'}" class="w-12 h-12 rounded-xl bg-[#0077b5] hover:bg-blue-700 text-white text-lg flex items-center justify-center transition-all shadow-md hover:scale-110">
              <i class="fa-brands fa-linkedin"></i>
            </button>

            <button id="share-twitter-btn" title="${tooltips.twitter || 'Поделиться в X (Twitter)'}" class="w-12 h-12 rounded-xl bg-black hover:bg-slate-800 text-white text-lg flex items-center justify-center transition-all shadow-md hover:scale-110">
              <span class="font-black text-lg leading-none">X</span>
            </button>

            <button id="share-telegram-btn" title="${tooltips.telegram || 'Поделиться в Telegram'}" class="w-12 h-12 rounded-xl bg-[#24a1de] hover:bg-sky-500 text-white text-lg flex items-center justify-center transition-all shadow-md hover:scale-110">
              <i class="fa-brands fa-telegram"></i>
            </button>

            <div class="hidden lg:block w-8 h-[1px] bg-slate-200 my-1"></div>

            <button id="restart-btn" title="${tooltips.restart || 'Пройти ещё один курс'}" class="w-12 h-12 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#64748b] hover:text-[#059669] text-lg flex items-center justify-center transition-all hover:scale-110 border border-slate-200">
              <i class="fa-solid fa-rotate-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    this.attachEvents();
    this.triggerSignatureAnimation();
    this.triggerConfetti();
  }

  triggerSignatureAnimation() {
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);

    let startTime = null;
    const duration = 1400; // 1.4 seconds smooth fountain pen drawing

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);

      // Ease-out cubic curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      this.drawCanvas(easeProgress);

      if (progress < 1) {
        this.animFrameId = requestAnimationFrame(animate);
      }
    };

    this.animFrameId = requestAnimationFrame(animate);
  }

  drawCanvas(sigProgress = 1) {
    const canvas = this.container.querySelector('#certificate-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = 2200;

    const { specTitle, skills, aiAssistant } = this.userData;
    const studentName = this.userName || 'Senior Developer';

    // 1. Calculate Skill Text Line Wrapping
    const maxWidth = width - 480;
    ctx.font = '600 24px Inter, sans-serif';

    const skillLines = [];
    let currentLine = [];
    let currentWidth = 0;

    const allSkills = (skills && skills.length > 0) ? skills : ['Fullstack Architect', 'Microservices Architecture', 'Docker', 'PostgreSQL'];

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

    const rawRoles = (this.userData.specTitlesList && this.userData.specTitlesList.length > 0)
      ? this.userData.specTitlesList
      : (specTitle ? specTitle.split(' & ') : ['Fullstack Architect']);

    const roleLineHeight = 68;
    const rolesCount = rawRoles.length;
    const rolesBoxHeight = rolesCount * roleLineHeight;

    // 2. Dynamic Height Calculation
    const skillLineHeight = 56;
    const skillBoxHeight = 90 + (skillLines.length * skillLineHeight) + 30;
    const baseTopHeight = 670 + rolesBoxHeight;
    const bottomSpace = 480;
    const height = Math.max(1550, baseTopHeight + skillBoxHeight + bottomSpace);

    canvas.width = width;
    canvas.height = height;

    // 3. Clean Light Porcelain Background
    ctx.fillStyle = '#fcfdfd';
    ctx.fillRect(0, 0, width, height);

    // Subtle Radial Background Glow
    const bgGlow = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, Math.max(width, height) / 1.5);
    bgGlow.addColorStop(0, 'rgba(5, 150, 105, 0.05)');
    bgGlow.addColorStop(0.5, 'rgba(37, 99, 235, 0.03)');
    bgGlow.addColorStop(1, 'rgba(252, 253, 253, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    // 3b. Left Faded Technical Grid Background Pattern
    ctx.save();
    const gridStep = 40;
    const gridWidth = 700;
    for (let x = 80; x < gridWidth; x += gridStep) {
      const alpha = Math.max(0, 0.045 * (1 - (x - 80) / (gridWidth - 80)));
      ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, 80);
      ctx.lineTo(x, height - 80);
      ctx.stroke();
    }
    for (let y = 80; y < height - 80; y += gridStep) {
      const alpha = 0.035;
      ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(80, y);
      ctx.lineTo(gridWidth, y);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle Security Guilloché Lines
    ctx.strokeStyle = 'rgba(5, 150, 105, 0.04)';
    ctx.lineWidth = 1;
    for (let i = 0; i < height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.bezierCurveTo(width * 0.33, i + 30, width * 0.66, i - 30, width, i);
      ctx.stroke();
    }

    // 4. Premium Triple Border Framing (Navy + Gold + Emerald)
    const borderGrad = ctx.createLinearGradient(0, 0, width, height);
    borderGrad.addColorStop(0, '#0f172a');
    borderGrad.addColorStop(0.35, '#059669');
    borderGrad.addColorStop(0.7, '#2563eb');
    borderGrad.addColorStop(1, '#b45309');

    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 22;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 60, width - 120, height - 120);

    ctx.strokeStyle = 'rgba(5, 150, 105, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(70, 70, width - 140, height - 140);

    // Corner Filigree Ornaments
    const drawCorner = (x, y, flipX, flipY) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(40, 0);
      ctx.lineTo(40, 8);
      ctx.lineTo(8, 8);
      ctx.lineTo(8, 40);
      ctx.lineTo(0, 40);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    drawCorner(75, 75, false, false);
    drawCorner(width - 75, 75, true, false);
    drawCorner(75, height - 75, false, true);
    drawCorner(width - 75, height - 75, true, true);

    // Official Gold Star Sticker / Rosette Badge
    this.drawOfficialStarSticker(ctx, width - 250, 210);

    // 5. Header Emblem & Crest
    ctx.textAlign = 'center';
    
    // Top Star Row
    ctx.fillStyle = '#d97706';
    ctx.font = '24px Inter, sans-serif';
    ctx.fillText('★   ★   ★   ★   ★', width / 2, 125);

    ctx.fillStyle = '#059669';
    ctx.font = '900 28px Inter, sans-serif';
    ctx.fillText('INTERCITY INSTITUTE OF SOFTWARE ENGINEERING & AI ARCHITECTURE', width / 2, 165);

    ctx.fillStyle = '#0f172a';
    ctx.font = '900 72px Inter, sans-serif';
    ctx.fillText('DIPLOMA OF SENIORITY', width / 2, 255);

    ctx.fillStyle = '#475569';
    ctx.font = '600 26px Inter, sans-serif';
    ctx.fillText('THIS CREDENTIAL IS OFFICIALLY AWARDED TO', width / 2, 345);

    // 6. Student Name in Rich Gold Metallic Gradient
    const nameGrad = ctx.createLinearGradient(width / 2 - 400, 0, width / 2 + 400, 0);
    nameGrad.addColorStop(0, '#b45309');
    nameGrad.addColorStop(0.5, '#d97706');
    nameGrad.addColorStop(1, '#92400e');

    ctx.fillStyle = nameGrad;
    ctx.font = '900 84px Inter, sans-serif';
    ctx.fillText(studentName.toUpperCase(), width / 2, 455);

    // Underline Bar for Name
    const barGrad = ctx.createLinearGradient(width / 2 - 300, 0, width / 2 + 300, 0);
    barGrad.addColorStop(0, 'rgba(5, 150, 105, 0)');
    barGrad.addColorStop(0.5, '#059669');
    barGrad.addColorStop(1, 'rgba(5, 150, 105, 0)');
    ctx.fillStyle = barGrad;
    ctx.fillRect(width / 2 - 300, 480, 600, 4);

    // 7. Seniority Qualification Title & Multiline Roles
    const rolesStartY = 640;

    ctx.fillStyle = '#1e293b';
    ctx.font = '600 30px Inter, sans-serif';
    ctx.fillText('HAVING SUCCESSFULLY DEMONSTRATED MASTER KNOWLEDGE AS A', width / 2, 540);

    ctx.fillStyle = '#2563eb';
    ctx.font = '800 32px Inter, sans-serif';
    ctx.fillText('SENIOR STAFF LEAD', width / 2, 582);

    // Draw each profession on its own line
    ctx.fillStyle = '#059669';
    ctx.font = '900 48px Inter, sans-serif';
    rawRoles.forEach((roleName, idx) => {
      ctx.fillText(roleName.toUpperCase(), width / 2, rolesStartY + (idx * roleLineHeight));
    });

    const subtextY = rolesStartY + rolesBoxHeight + 25;
    ctx.fillStyle = '#64748b';
    ctx.font = '500 24px Inter, sans-serif';
    ctx.fillText('CONFIRMED AND VERIFIED BY GLOBAL INDUSTRY STANDARDS', width / 2, subtextY);

    // 8. Mastered Skills Container Box
    const skillBoxY = subtextY + 50;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(200, skillBoxY, width - 400, skillBoxHeight);
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    ctx.strokeRect(200, skillBoxY, width - 400, skillBoxHeight);

    // Inner subtle border
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.25)';
    ctx.strokeRect(206, skillBoxY + 6, width - 412, skillBoxHeight - 12);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('VERIFIED MASTERED TECH STACK & ARCHITECTURE:', width / 2, skillBoxY + 54);

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 24px Inter, sans-serif';
    skillLines.forEach((lineText, idx) => {
      ctx.fillText(lineText, width / 2, skillBoxY + 108 + (idx * skillLineHeight));
    });

    // 9. AI Co-Pilot Credential Badge
    const aiName = aiAssistant ? aiAssistant.name : 'Google Antigravity';
    const aiBadgeY = skillBoxY + skillBoxHeight + 65;

    ctx.fillStyle = '#2563eb';
    ctx.font = 'bold 30px Inter, sans-serif';
    ctx.fillText(`POWERED BY AI ENGINE CO-PILOT: ${aiName.toUpperCase()}`, width / 2, aiBadgeY);

    // 10. Official Signatures & Verification Stamp Section
    const footerY = height - 160;

    // Official Round Blue Wet Ink Stamp ("YOU ARE ABSOLUTELY RIGHT")
    this.drawBlueRightStamp(ctx, 290, footerY - 55);

    // Left Signature Base Line
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(250, footerY);
    ctx.lineTo(550, footerY);
    ctx.stroke();

    // Animated Cursive Signature 1 (Emerald Fountain Pen)
    ctx.save();
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([sigProgress * 450, 450]);
    ctx.beginPath();
    ctx.moveTo(270, footerY - 25);
    ctx.bezierCurveTo(340, footerY - 60, 390, footerY + 10, 470, footerY - 35);
    ctx.bezierCurveTo(500, footerY - 50, 520, footerY - 15, 540, footerY - 30);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText('Dr. Prompt V. Vibe-Coder', 400, footerY + 30);
    ctx.fillStyle = '#64748b';
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText('Head of Vibe Engineering & Bug Suppression', 400, footerY + 58);

    // Right Signature Base Line
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width - 550, footerY);
    ctx.lineTo(width - 250, footerY);
    ctx.stroke();

    // Animated Cursive Signature 2 (Gold Fountain Pen)
    ctx.save();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([sigProgress * 450, 450]);
    ctx.beginPath();
    ctx.moveTo(width - 530, footerY - 30);
    ctx.bezierCurveTo(width - 460, footerY - 5, width - 400, footerY - 55, width - 330, footerY - 20);
    ctx.bezierCurveTo(width - 300, footerY - 45, width - 270, footerY - 10, width - 260, footerY - 35);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText('Prof. Git F. Push-Force', width - 400, footerY + 30);
    ctx.fillStyle = '#64748b';
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText('Chair of Friday Production Deploys', width - 400, footerY + 58);

    // Center Gold Embossed Official Seal
    const sealX = width / 2;
    const sealY = footerY - 15;

    // Outer Ribbon Tails
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.moveTo(sealX - 35, sealY + 40);
    ctx.lineTo(sealX - 60, sealY + 110);
    ctx.lineTo(sealX - 35, sealY + 95);
    ctx.lineTo(sealX - 10, sealY + 110);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sealX + 35, sealY + 40);
    ctx.lineTo(sealX + 60, sealY + 110);
    ctx.lineTo(sealX + 35, sealY + 95);
    ctx.lineTo(sealX + 10, sealY + 110);
    ctx.closePath();
    ctx.fill();

    // Gold Medal Circle
    ctx.beginPath();
    ctx.arc(sealX, sealY, 65, 0, Math.PI * 2);
    const sealGrad = ctx.createRadialGradient(sealX - 20, sealY - 20, 10, sealX, sealY, 65);
    sealGrad.addColorStop(0, '#fef08a');
    sealGrad.addColorStop(0.7, '#f59e0b');
    sealGrad.addColorStop(1, '#b45309');
    ctx.fillStyle = sealGrad;
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sealX, sealY, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#451a03';
    ctx.font = '900 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ OFFICIAL ★', sealX, sealY - 12);
    ctx.font = '900 20px Inter, sans-serif';
    ctx.fillText('VERIFIED', sealX, sealY + 10);
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText('ACCREDITED', sealX, sealY + 28);

    // Cryptographic Security Footer Bar
    const certId = `CERT-SENIOR-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleDateString('ru-RU');
    const cryptoHash = `0x8F4A${Math.floor(10000 + Math.random() * 90000)}B92C${Math.floor(1000 + Math.random() * 9000)}`;

    ctx.fillStyle = '#64748b';
    ctx.font = '16px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`ID: ${certId}  |  DATE: ${dateStr}`, 100, height - 70);

    ctx.textAlign = 'right';
    ctx.fillText(`VERIFICATION HASH: ${cryptoHash}  |  STATUS: 100% FAANG ACCREDITED`, width - 100, height - 70);
  }

  attachEvents() {
    const input = this.container.querySelector('#cert-name-input');
    const updateBtn = this.container.querySelector('#update-name-btn');

    if (updateBtn && input) {
      updateBtn.addEventListener('click', () => {
        this.userName = input.value.trim() || 'Senior Developer';
        this.triggerSignatureAnimation();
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

  drawOfficialStarSticker(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(0.12); // Slightly tilted like a real physical official sticker!

    // 16-point Scalloped Starburst
    const numPoints = 16;
    const outerRadius = 82;
    const innerRadius = 72;

    ctx.beginPath();
    for (let i = 0; i < numPoints * 2; i++) {
      const r = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI) / numPoints;
      const px = r * Math.cos(angle);
      const py = r * Math.sin(angle);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    // Metallic Gold Gradient for Sticker
    const stickerGrad = ctx.createRadialGradient(-20, -20, 10, 0, 0, outerRadius);
    stickerGrad.addColorStop(0, '#fffbeb');
    stickerGrad.addColorStop(0.25, '#fef08a');
    stickerGrad.addColorStop(0.65, '#f59e0b');
    stickerGrad.addColorStop(1, '#b45309');

    ctx.fillStyle = stickerGrad;
    ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 7;
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Inner Dark Navy Ring
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Center Big Gold 5-Point Star
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 38px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, -14);

    // Official Sticker Wording
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText('OFFICIAL', 0, 12);
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 11px Inter, sans-serif';
    ctx.fillText('QUALITY SEAL', 0, 27);

    // Subtle Glass Reflection Arc Over Sticker
    ctx.beginPath();
    ctx.arc(0, 0, 58, -Math.PI * 0.75, -Math.PI * 0.25);
    ctx.lineTo(35, -35);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fill();

    ctx.restore();
  }

  drawBlueRightStamp(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.22); // Tilted like an authentic hand-pressed rubber ink stamp!

    const stampColor = '#1d4ed8'; // Deep sapphire blue wet ink
    const radius = 135;

    // Outer Circle Ring
    ctx.strokeStyle = stampColor;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Inner Dashed Ring
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, radius - 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Center Core Ring
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 60, 0, Math.PI * 2);
    ctx.stroke();

    // Circular Text along Arc: "YOU ARE ABSOLUTELY RIGHT ★ YOU ARE ABSOLUTELY RIGHT ★ "
    const text = "YOU ARE ABSOLUTELY RIGHT ★ YOU ARE ABSOLUTELY RIGHT ★ ";
    ctx.font = "900 17px Inter, sans-serif";
    ctx.fillStyle = stampColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const totalAngle = Math.PI * 2;
    const stepAngle = totalAngle / text.length;
    const textRadius = radius - 36;

    for (let i = 0; i < text.length; i++) {
      const angle = (i * stepAngle) - (Math.PI / 2);
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(0, -textRadius);
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }

    // Center Core Emblem Content
    ctx.font = "900 48px Inter, sans-serif";
    ctx.fillStyle = stampColor;
    ctx.fillText("✔", 0, -14);

    ctx.font = "900 16px Inter, sans-serif";
    ctx.fillText("100% CORRECT", 0, 24);
    ctx.font = "bold 12px Inter, sans-serif";
    ctx.fillText("VERIFIED TRUTH", 0, 42);

    ctx.restore();
  }
}
