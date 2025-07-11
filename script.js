
document.getElementById('trackForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const input = document.getElementById('trackInput');
  const errorText = document.getElementById('errorText');
  const resultBox = document.getElementById('resultBox');

  const trackCode = input.value.trim();
  if (!trackCode) {
    errorText.textContent = 'Пожалуйста, введите трек-код.';
    resultBox.innerHTML = '';
    return;
  }
  const regex = /^\d{12,14}$/;
  if (!regex.test(trackCode)) {
    errorText.textContent = 'Трек-код должен содержать от 12 до 14 цифр.';
    resultBox.innerHTML = '';
    return;
  }

  errorText.textContent = '';

  resultBox.innerHTML = `
    <p>Статус: В пути</p>
    <p>Местоположение: Гуанчжоу, Китай</p>
    <p>Примерная доставка: 10–12 дней</p>
  `;
});


const regions = {
  кыргызстан: ['Бишкек', 'Ош', 'Ноокат']
};


document.getElementById('countrySelect').addEventListener('change', function () {
  const regionSelect = document.getElementById('regionSelect');
  const selected = this.value;

  regionSelect.innerHTML = '<option disabled selected>Выберите область</option>';

  if (regions[selected]) {
    regions[selected].forEach(function (region) {
      const option = document.createElement('option');
      option.value = region.toLowerCase();
      option.textContent = region;
      regionSelect.appendChild(option);
    });
  }
});


document.getElementById('regionSelect').addEventListener('change', function () {
  const selectedRegion = this.value;
  const cards = document.querySelectorAll('.partner-card');

  cards.forEach(function (card) {
    const cardRegion = card.dataset.region.toLowerCase();
    if (cardRegion === selectedRegion) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});

const scrollTopBtn = document.getElementById('scrollTopBtn');


window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});


scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


document.querySelectorAll('.footer-nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

