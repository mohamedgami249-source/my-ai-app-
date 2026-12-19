(function () {
  // ====== قراءة بيانات المستخدم من الرابط ======
  const params = new URLSearchParams(window.location.search);
  const input = {
    industry: params.get('industry') || 'خدمات',
    brandName: params.get('brandName') || 'علامتي',
    country: params.get('country') || 'السعودية',
    audience: params.get('audience') || 'جمهور واسع',
    tone: params.get('tone') || 'فاخرة',
    budget: params.get('budget') || '1000–5000$'
  };

  // ====== توليد البيانات ======
  const data = window.generateMockData(input);

  // ====== عناصر الصفحة ======
  const sidebar = document.getElementById('sidebar');
  const content = document.getElementById('resultContent');
  const loading = document.getElementById('loading');
  const downloadBtn = document.getElementById('downloadPdf');

  // ====== تعريف الأقسام ======
  const sections = [
    { id: 'brand-idea', title: 'فكرة العلامة' },
    { id: 'audience', title: 'الجمهور المستهدف' },
    { id: 'competitors', title: 'تحليل المنافسين' },
    { id: 'verbal', title: 'الهوية اللفظية' },
    { id: 'visual', title: 'الهوية البصرية' },
    { id: 'launch', title: 'استراتيجية الإطلاق' },
    { id: 'content', title: 'خطة المحتوى (30 يوماً)' },
    { id: 'posts', title: 'المنشورات الجاهزة' },
    { id: 'videos', title: 'أفكار الفيديو' },
    { id: 'ads', title: 'الحملات الإعلانية' },
    { id: 'budget', title: 'الميزانية' },
    { id: 'execution', title: 'خطة التنفيذ' }
  ];

  // ====== بناء الشريط الجانبي ======
  function buildSidebar() {
    sidebar.innerHTML = sections
      .map(s => `<a href="#${s.id}">${s.title}</a>`)
      .join('');
  }

  // ====== دالة مساعدة: زر النسخ ======
  function copyBtn(text) {
    return `<button class="copy-btn" data-copy="${encodeURIComponent(text)}">نسخ</button>`;
  }

  // ====== بناء بطاقة قسم ======
  function sectionCard(id, title, bodyHtml) {
    return `
      <div class="result-section" id="${id}">
        <h3>${title}</h3>
        ${bodyHtml}
      </div>
    `;
  }

  // ====== بناء جدول ======
  function buildTable(headers, rows) {
    const thead = headers.map(h => `<th>${h}</th>`).join('');
    const tbody = rows
      .map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)
      .join('');
    return `<table class="result-table"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table>`;
  }

  // ====== بناء الأقسام ======
  function buildSections() {
    const d = data;
    const html = [];

    // 1. فكرة العلامة
    const ideaText = [
      `الوصف: ${d.brandIdea.description}`,
      `الرؤية: ${d.brandIdea.vision}`,
      `الرسالة: ${d.brandIdea.mission}`,
      `القيم: ${d.brandIdea.values.join('، ')}`
    ].join('\n');
    html.push(sectionCard(
      'brand-idea',
      `فكرة العلامة ${copyBtn(ideaText)}`,
      `<p>${d.brandIdea.description}</p>
       <p><strong>الرؤية:</strong> ${d.brandIdea.vision}</p>
       <p><strong>الرسالة:</strong> ${d.brandIdea.mission}</p>
       <p><strong>القيم:</strong> ${d.brandIdea.values.join(' · ')}</p>`
    ));

    // 2. الجمهور
    const audienceText = d.audienceData
      .map(a => `${a.name} (${a.age}): ${a.desc} | الاحتياج: ${a.need} | السلوك: ${a.behavior}`)
      .join('\n');
    html.push(sectionCard(
      'audience',
      `الجمهور المستهدف ${copyBtn(audienceText)}`,
      buildTable(
        ['الشخصية', 'العمر', 'الوصف', 'الاحتياج', 'السلوك الشرائي'],
        d.audienceData.map(a => [a.name, a.age, a.desc, a.need, a.behavior])
      )
    ));

    // 3. المنافسون
    const compText = d.competitors
      .map(c => `${c.type}: قوة (${c.strengths}) / ضعف (${c.weaknesses})`)
      .join('\n') + `\n${d.gap}\n${d.advantage}`;
    html.push(sectionCard(
      'competitors',
      `تحليل المنافسين ${copyBtn(compText)}`,
      buildTable(
        ['النوع', 'نقاط القوة', 'نقاط الضعف'],
        d.competitors.map(c => [c.type, c.strengths, c.weaknesses])
      ) +
      `<p style="margin-top:12px"><strong>الفجوة:</strong> ${d.gap}</p>
       <p><strong>الميزة التنافسية:</strong> ${d.advantage}</p>`
    ));

    // 4. الهوية اللفظية
    const verbalText = `الشعار اللفظي: ${d.verbal.tagline}\nالنبرة: ${d.verbal.toneDesc}\nالعبارات: ${d.verbal.phrases.join(' | ')}`;
    html.push(sectionCard(
      'verbal',
      `الهوية اللفظية ${copyBtn(verbalText)}`,
      `<p><strong>الشعار اللفظي:</strong> ${d.verbal.tagline}</p>
       <p><strong>نبرة الصوت:</strong> ${d.verbal.toneDesc}</p>
       <p><strong>عبارات تسويقية:</strong></p>
       <ul>${d.verbal.phrases.map(p => `<li>${p}</li>`).join('')}</ul>`
    ));

    // 5. الهوية البصرية
    const visualText = `الألوان: ${d.visual.colors.map(c => `${c.name} ${c.hex}`).join(', ')}\nخطوط عربية: ${d.visual.fontsAr.join(', ')}\nخطوط إنجليزية: ${d.visual.fontsEn.join(', ')}\nتوجيه الشعار: ${d.visual.logoDirection}\nالأسلوب: ${d.visual.style}`;
    const swatches = d.visual.colors
      .map(c => `
        <div class="swatch">
          <div class="swatch-box" style="background:${c.hex}"></div>
          <div class="swatch-code">${c.hex}</div>
          <div class="swatch-code">${c.name}</div>
        </div>`)
      .join('');
    html.push(sectionCard(
      'visual',
      `الهوية البصرية ${copyBtn(visualText)}`,
      `<div class="color-swatches">${swatches}</div>
       <p style="margin-top:16px"><strong>خطوط عربية:</strong> ${d.visual.fontsAr.join(' · ')}</p>
       <p><strong>خطوط إنجليزية:</strong> ${d.visual.fontsEn.join(' · ')}</p>
       <p><strong>توجيه الشعار:</strong> ${d.visual.logoDirection}</p>
       <p><strong>الأسلوب البصري:</strong> ${d.visual.style}</p>`
    ));

    // 6. استراتيجية الإطلاق
    const launchText = d.launch
      .map(l => `${l.phase} (${l.duration}): ${l.tasks}`)
      .join('\n') +
      `\nالقنوات: ${d.channels.join(', ')}\nالرسائل: ${d.keyMessages.join(', ')}`;
    html.push(sectionCard(
      'launch',
      `استراتيجية الإطلاق ${copyBtn(launchText)}`,
      buildTable(
        ['المرحلة', 'المدة', 'المهام'],
        d.launch.map(l => [l.phase, l.duration, l.tasks])
      ) +
      `<p style="margin-top:12px"><strong>القنوات:</strong> ${d.channels.join(' · ')}</p>
       <p><strong>الرسائل الرئيسية:</strong> ${d.keyMessages.join(' · ')}</p>`
    ));

    // 7. خطة المحتوى
    const planText = d.contentPlan
      .map(c => `اليوم ${c.day}: ${c.platform} - ${c.type} - ${c.idea}`)
      .join('\n');
    html.push(sectionCard(
      'content',
      `خطة المحتوى (30 يوماً) ${copyBtn(planText)}`,
      buildTable(
        ['اليوم', 'المنصة', 'النوع', 'الفكرة'],
        d.contentPlan.map(c => [c.day, c.platform, c.type, c.idea])
      )
    ));

    // 8. المنشورات
    const postsText = d.posts.join('\n\n---\n\n');
    html.push(sectionCard(
      'posts',
      `المنشورات الجاهزة ${copyBtn(postsText)}`,
      d.posts.map(p => `<div style="background:#faf8f2;padding:14px;border-radius:8px;margin-bottom:10px;white-space:pre-line">${p}</div>`).join('')
    ));

    // 9. الفيديو
    const videosText = d.videos
      .map(v => `${v.title}: ${v.scenario} (${v.mood})`)
      .join('\n');
    html.push(sectionCard(
      'videos',
      `أفكار الفيديو ${copyBtn(videosText)}`,
      buildTable(
        ['العنوان', 'السيناريو', 'الأجواء'],
        d.videos.map(v => [v.title, v.scenario, v.mood])
      )
    ));

    // 10. الإعلانات
    const adsText = d.ads
      .map(a => `${a.goal}: ${a.message} | ${a.platform} | ${a.audience}`)
      .join('\n');
    html.push(sectionCard(
      'ads',
      `الحملات الإعلانية ${copyBtn(adsText)}`,
      buildTable(
        ['الهدف', 'الجمهور', 'الرسالة', 'المنصة'],
        d.ads.map(a => [a.goal, a.audience, a.message, a.platform])
      )
    ));

    // 11. الميزانية
    const budgetText = d.budgetData
      .map(b => `${b.item}: ${b.percent} (${b.note})`)
      .join('\n');
    html.push(sectionCard(
      'budget',
      `الميزانية ${copyBtn(budgetText)}`,
      buildTable(
        ['البند', 'النسبة', 'ملاحظة'],
        d.budgetData.map(b => [b.item, b.percent, b.note])
      )
    ));

    // 12. خطة التنفيذ
    const execText = d.execution
      .map(e => `${e.phase} (${e.duration}): ${e.outputs}`)
      .join('\n');
    html.push(sectionCard(
      'execution',
      `خطة التنفيذ ${copyBtn(execText)}`,
      buildTable(
        ['المرحلة', 'المدة', 'المخرجات'],
        d.execution.map(e => [e.phase, e.duration, e.outputs])
      )
    ));

    return html.join('');
  }

  // ====== رأس الصفحة (Hero للنتيجة) ======
  function buildHeader() {
    return `
      <div class="result-section" style="background:var(--primary);color:#fff">
        <h3 style="color:#fff;margin-bottom:8px">${data.meta.brandName}</h3>
        <p style="color:#e0dcd2;margin-bottom:4px">المجال: ${data.meta.industry} · السوق: ${data.meta.country}</p>
        <p style="color:#e0dcd2;margin-bottom:4px">الجمهور: ${data.meta.audience} · النبرة: ${data.meta.tone}</p>
        <p style="color:#e0dcd2">الميزانية: ${data.meta.budget}</p>
      </div>
    `;
  }

  // ====== عرض الصفحة ======
  function render() {
    if (loading) loading.remove();
    content.innerHTML = buildHeader() + buildSections();
    buildSidebar();

    // ربط أزرار النسخ
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = decodeURIComponent(btn.dataset.copy);
        navigator.clipboard.writeText(text).then(() => {
          const original = btn.textContent;
          btn.textContent = 'تم النسخ ✓';
          setTimeout(() => { btn.textContent = original; }, 1500);
        }).catch(() => {
          alert('تعذّر النسخ. يرجى النسخ يدوياً.');
        });
      });
    });

    // تمرير سلس من الشريط الجانبي
    sidebar.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ====== تحميل PDF ======
  function downloadPdf() {
    if (typeof html2pdf === 'undefined') {
      alert('مكتبة PDF لم تُحمّل بعد. يرجى المحاولة بعد قليل.');
      return;
    }
    const element = document.getElementById('resultContent');
    const opt = {
      margin: 10,
      filename: `${data.meta.brandName}-brand-file.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    downloadBtn.textContent = 'جارٍ التحميل…';
    html2pdf().set(opt).from(element).save().then(() => {
      downloadBtn.textContent = 'تحميل PDF';
    }).catch(() => {
      downloadBtn.textContent = 'تحميل PDF';
      alert('حدث خطأ أثناء التحميل. حاول مرة أخرى.');
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', downloadPdf);
  }

  // ====== تشغيل ======
  render();
})();