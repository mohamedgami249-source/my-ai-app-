(function () {
  const steps = document.querySelectorAll('.wizard-step');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  const form = document.getElementById('wizardForm');
  const totalSteps = steps.length;
  let currentStep = 1;

  function showStep(step) {
    steps.forEach(s => {
      s.classList.toggle('active', Number(s.dataset.step) === step);
    });
    progressBar.style.width = (step / totalSteps) * 100 + '%';
    progressText.textContent = `الخطوة ${step} من ${totalSteps}`;
    prevBtn.disabled = step === 1;
    nextBtn.classList.toggle('hidden', step === totalSteps);
    submitBtn.classList.toggle('hidden', step !== totalSteps);
  }

  function validateStep() {
    const active = document.querySelector('.wizard-step.active');
    if (!active) return true;

    // Check radios
    const radioGroups = new Set();
    active.querySelectorAll('input[type="radio"][required]').forEach(r => radioGroups.add(r.name));
    for (const name of radioGroups) {
      if (!active.querySelector(`input[name="${name}"]:checked`)) {
        alert('يرجى اختيار أحد الخيارات');
        return false;
      }
    }

    // Check text/select fields
    const fields = active.querySelectorAll('input[type="text"][required], select[required]');
    for (const field of fields) {
      if (!field.value.trim()) {
        alert('يرجى ملء الحقل المطلوب');
        field.focus();
        return false;
      }
    }
    return true;
  }

  nextBtn.addEventListener('click', () => {
    if (!validateStep()) return;
    if (currentStep < totalSteps) {
      currentStep++;
      showStep(currentStep);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });

  // Suggest names
  const suggestBtn = document.getElementById('suggestNames');
  if (suggestBtn) {
    suggestBtn.addEventListener('click', () => {
      const industry = document.querySelector('input[name="industry"]:checked')?.value || '';
      const suggestions = {
        'عطور': ['نُخبة', 'أصالة', 'عبق', 'لُجين'],
        'أزياء': ['أناقة', 'ستايل', 'خيط', 'رواق'],
        'تجميل': ['نضارة', 'لمسة', 'جمال', 'صافي'],
        'طعام': ['مذاق', 'سُفرة', 'نكهة', 'بيت'],
        'إكسسوارات': ['لمعة', 'إشراق', 'تفصيل', 'زينة'],
        'خدمات': ['إتقان', 'مسار', 'حلول', 'إنجاز']
      };
      const list = suggestions[industry] || ['علامة', 'أثر', 'تميز', 'ريادة'];
      const container = document.getElementById('nameSuggestions');
      container.innerHTML = list
        .map(n => `<span class="suggestion-chip">${n}</span>`)
        .join('');
      container.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          document.getElementById('brandName').value = chip.textContent;
        });
      });
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateStep()) return;

    const data = new FormData(form);
    const params = new URLSearchParams();
    for (const [key, value] of data.entries()) {
      params.append(key, value);
    }
    window.location.href = `result.html?${params.toString()}`;
  });

  showStep(1);
})();