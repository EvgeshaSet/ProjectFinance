
const amountSlider = document.getElementById('amount');
const amountValue = document.getElementById('amountValue');
const periodSelect = document.getElementById('period');


const infoAmount = document.getElementById('infoAmount');
const infoPeriod = document.getElementById('infoPeriod');
const infoTotal = document.getElementById('infoTotal');

function formatNumber(num) {
    return new Intl.NumberFormat('ru-RU').format(num);
}

function calculateTotal() {
    const amount = parseInt(amountSlider.value);
    const period = parseInt(periodSelect.value);
    const dailyRate = 0.01;
    const total = amount + (amount * dailyRate * period);

    infoAmount.textContent = formatNumber(amount) + ' ₽';
    infoPeriod.textContent = period + ' дней';
    infoTotal.textContent = formatNumber(Math.round(total)) + ' ₽';
}

amountSlider.addEventListener('input', function () {
    const value = formatNumber(this.value);
    amountValue.textContent = value + ' ₽';
    calculateTotal();
});

periodSelect.addEventListener('change', calculateTotal);

calculateTotal();

document.getElementById('phone').addEventListener('input', function (e) {
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
    e.target.value = '+7' + (x[2] ? ' (' + x[2] : '') + (x[3] ? ') ' + x[3] : '') + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
});

document.getElementById('loanForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const birthDate = new Date(document.getElementById('birthDate').value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();

    if (age < 18) {
        alert('Вам должно быть не менее 18 лет');
        return;
    }

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    console.log('Данные заявки:', data);
    alert('Заявка отправлена! С вами свяжутся в ближайшее время.');

    this.reset();
    calculateTotal();
});

const termSlider = document.getElementById('termSlider');
const valueDisplay = document.getElementById('valueDisplay');
const valueLabel = document.getElementById('valueLabel');
const sliderProgress = document.getElementById('sliderProgress');

function updateSlider() {
    const value = parseInt(termSlider.value);


    valueDisplay.textContent = value;


    valueLabel.textContent = getDayLabel(value);

    const min = parseInt(termSlider.min);
    const max = parseInt(termSlider.max);
    const progress = ((value - min) / (max - min)) * 100;
    sliderProgress.style.width = progress + '%';
}

function getDayLabel(days) {
    const lastDigit = days % 10;
    const lastTwoDigits = days % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return 'дней';
    }

    if (lastDigit === 1) {
        return 'день';
    } else if (lastDigit >= 2 && lastDigit <= 4) {
        return 'дня';
    } else {
        return 'дней';
    }
}

termSlider.addEventListener('input', updateSlider);

function confirmSelection() {
    const selectedDays = termSlider.value;
    const dayLabel = getDayLabel(selectedDays);
    alert(`Выбран срок: ${selectedDays} ${dayLabel}`);

    console.log('Выбранный срок:', selectedDays);
}

updateSlider();