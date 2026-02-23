const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => revealObserver.observe(item));

const formatCurrency = (value) => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(value);
};

const evaluationForm = document.querySelector('#evaluation-form');
if (evaluationForm) {
  evaluationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const area = Number(document.querySelector('#eval-area').value || 0);
    const bedrooms = Number(document.querySelector('#eval-bedrooms').value || 0);
    const condition = Number(document.querySelector('#eval-condition').value || 1);
    const location = Number(document.querySelector('#eval-location').value || 1);

    const base = area * 9800;
    const bedroomFactor = 1 + bedrooms * 0.06;
    const estimate = base * bedroomFactor * condition * location;
    const low = estimate * 0.92;
    const high = estimate * 1.08;

    document.querySelector('#evaluation-result').textContent =
      `${formatCurrency(low)} - ${formatCurrency(high)}（估算区间）`;
  });
}

const loanForm = document.querySelector('#loan-form');
if (loanForm) {
  loanForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(document.querySelector('#loan-amount').value || 0);
    const rate = Number(document.querySelector('#loan-rate').value || 0) / 100 / 12;
    const years = Number(document.querySelector('#loan-years').value || 0);
    const months = years * 12;

    if (amount <= 0 || rate <= 0 || months <= 0) {
      document.querySelector('#loan-result').textContent = '请输入有效数值。';
      return;
    }

    const payment = (amount * rate) / (1 - Math.pow(1 + rate, -months));
    document.querySelector('#loan-result').textContent =
      `${formatCurrency(payment)} / 月（本息平均）`;
  });
}
