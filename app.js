// ═══════════════════════════════════════════════════════════════════════════════
// Coffee Calculator - Simple Version
// ═══════════════════════════════════════════════════════════════════════════════

// Brewing Methods Database
const brewingMethods = {
  v60: {
    name: 'V60 Pour Over',
    ratio: 1 / 15,
    brewTime: '3-4',
    grindSize: 'ناعم-متوسط',
    waterTemp: 93,
    steps: [
      { time: '0:00', description: 'ابدأ بـ Bloom: صب {water_bloom} جرام ماء ساخن ({temp}°م)', details: 'تأكد من تبليل جميع البن — انتظر 30-45 ثانية' },
      { time: '0:45', description: 'صب الماء تدريجياً حتى {water_mid1} جرام', details: 'صب بحركة دائرية من المركز للخارج' },
      { time: '1:30', description: 'استمر في الصب حتى {water_mid2} جرام', details: 'حافظ على منسوب الماء ثابتاً' },
      { time: '2:15', description: 'أكمل الصب حتى {water_total} جرام', details: 'صب ببطء وثبات' },
      { time: '3:30', description: 'انتظر حتى ينتهي التصفية', details: 'يجب أن تنتهي التصفية بين 3-4 دقائق' }
    ]
  },
  chemex: {
    name: 'Chemex',
    ratio: 1 / 17,
    brewTime: '4-5',
    grindSize: 'متوسط-خشن',
    waterTemp: 95,
    steps: [
      { time: '0:00', description: 'صب {water_bloom} جرام ماء ساخن ({temp}°م)', details: 'انتظر 30 ثانية للـ Bloom' },
      { time: '0:30', description: 'صب الماء ببطء حتى {water_mid1} جرام', details: 'حافظ على تدفق منتظم' },
      { time: '2:00', description: 'استمر في الصب حتى {water_total} جرام', details: 'صب بحركة دائرية' },
      { time: '4:00', description: 'انتظر حتى ينتهي التصفية', details: 'التصفية تستغرق وقتاً أطول في Chemex' }
    ]
  },
  french: {
    name: 'French Press',
    ratio: 1 / 12,
    brewTime: '4',
    grindSize: 'خشن جداً',
    waterTemp: 90,
    steps: [
      { time: '0:00', description: 'ضع {coffee} جرام بن في الإبريق', details: 'استخدم بن مطحون خشن' },
      { time: '0:30', description: 'صب {water_total} جرام ماء ساخن ({temp}°م)', details: 'صب جميع الماء دفعة واحدة' },
      { time: '1:00', description: 'اخلط البن والماء جيداً', details: 'استخدم ملعقة خشبية' },
      { time: '4:00', description: 'اضغط المكبس ببطء', details: 'استغرق حوالي 30 ثانية للضغط' }
    ]
  },
  espresso: {
    name: 'Espresso',
    ratio: 1 / 2.5,
    brewTime: '0:25-0:30',
    grindSize: 'ناعم جداً',
    waterTemp: 90,
    steps: [
      { time: '0:00', description: 'ضع {coffee} جرام بن في السلة', details: 'اضغط البن بشكل متساوٍ' },
      { time: '0:05', description: 'ابدأ الاستخلاص', details: 'يجب أن يبدأ التدفق خلال 5-10 ثوانٍ' },
      { time: '0:25', description: 'انتظر حتى يخرج {water_total} جرام ماء', details: 'الوقت الكلي يجب أن يكون 25-30 ثانية' }
    ]
  },
  aeropress: {
    name: 'AeroPress',
    ratio: 1 / 14,
    brewTime: '1:30',
    grindSize: 'ناعم-متوسط',
    waterTemp: 90,
    steps: [
      { time: '0:00', description: 'ضع {coffee} جرام بن في AeroPress', details: 'استخدم الفلتر الورقي' },
      { time: '0:30', description: 'صب {water_total} جرام ماء ساخن ({temp}°م)', details: 'صب جميع الماء' },
      { time: '1:00', description: 'اخلط جيداً', details: 'استخدم ملعقة' },
      { time: '1:30', description: 'اضغط ببطء', details: 'استغرق حوالي 30 ثانية للضغط' }
    ]
  },
  cold: {
    name: 'Cold Brew',
    ratio: 1 / 8,
    brewTime: '12-24',
    grindSize: 'خشن',
    waterTemp: 'بارد',
    steps: [
      { time: '0:00', description: 'ضع {coffee} جرام بن في الإناء', details: 'استخدم بن مطحون خشن' },
      { time: '0:05', description: 'صب {water_total} جرام ماء بارد', details: 'استخدم ماء مفلتر' },
      { time: '0:10', description: 'اخلط جيداً', details: 'تأكد من تبليل جميع البن' },
      { time: '12:00', description: 'اترك لمدة 12-24 ساعة في الثلاجة', details: 'كلما زاد الوقت، زاد الطعم' }
    ]
  }
};

// DOM Elements
const cupsInput = document.getElementById('cups');
const methodSelect = document.getElementById('method');
const tempRadios = document.querySelectorAll('input[name="temp"]');
const btnMinus = document.getElementById('btn-minus');
const btnPlus = document.getElementById('btn-plus');

// Result Elements
const coffeeAmountEl = document.getElementById('coffee-amount');
const waterAmountEl = document.getElementById('water-amount');
const ratioEl = document.getElementById('ratio');
const totalVolumeEl = document.getElementById('total-volume');
const brewTimeEl = document.getElementById('brew-time');
const grindSizeEl = document.getElementById('grind-size');
const waterTempEl = document.getElementById('water-temp');
const stepsContainer = document.getElementById('steps-container');

// Event Listeners
cupsInput.addEventListener('change', updateCalculations);
methodSelect.addEventListener('change', updateCalculations);
tempRadios.forEach(radio => radio.addEventListener('change', updateCalculations));
btnMinus.addEventListener('click', () => {
  if (cupsInput.value > 1) cupsInput.value--;
  updateCalculations();
});
btnPlus.addEventListener('click', () => {
  if (cupsInput.value < 10) cupsInput.value++;
  updateCalculations();
});

// Main Calculation Function
function updateCalculations() {
  const cups = parseInt(cupsInput.value) || 1;
  const method = brewingMethods[methodSelect.value];
  const isHot = document.querySelector('input[name="temp"]:checked').value === 'hot';

  // Cup size in ml (standard cup = 240ml)
  const cupSize = 240;
  const totalWater = cups * cupSize;
  const coffeeAmount = Math.round(totalWater * method.ratio);

  // Calculate water portions for steps
  const waterBloom = Math.round(coffeeAmount * 2);
  const waterMid1 = Math.round(totalWater * 0.5);
  const waterMid2 = Math.round(totalWater * 0.75);

  // Update Results
  coffeeAmountEl.textContent = coffeeAmount;
  waterAmountEl.textContent = totalWater;
  ratioEl.textContent = `1:${Math.round(totalWater / coffeeAmount)}`;
  totalVolumeEl.textContent = totalWater;
  brewTimeEl.textContent = method.brewTime;
  grindSizeEl.textContent = method.grindSize;
  waterTempEl.textContent = typeof method.waterTemp === 'number' ? `${method.waterTemp}°` : method.waterTemp;

  // Update Steps
  updateSteps(method, coffeeAmount, totalWater, waterBloom, waterMid1, waterMid2, method.waterTemp);
}

// Update Steps Display
function updateSteps(method, coffee, water, waterBloom, waterMid1, waterMid2, temp) {
  stepsContainer.innerHTML = '';
  
  method.steps.forEach((step, index) => {
    // Replace placeholders
    let description = step.description
      .replace('{coffee}', coffee)
      .replace('{water_total}', water)
      .replace('{water_bloom}', waterBloom)
      .replace('{water_mid1}', waterMid1)
      .replace('{water_mid2}', waterMid2)
      .replace('{temp}', temp);

    const stepEl = document.createElement('div');
    stepEl.className = 'step';
    stepEl.innerHTML = `
      <div class="step-number">${index + 1}</div>
      <div class="step-time">${step.time}</div>
      <div class="step-content">
        <p class="step-description">${description}</p>
        <p class="step-details">${step.details}</p>
      </div>
    `;
    stepsContainer.appendChild(stepEl);
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', updateCalculations);
