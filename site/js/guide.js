Понял! Вот полный, финальный код файла `js/guide.js`. Я объединил в нём все последние изменения: подробные решения с цветными компонентами, исправленный тренажёр (с уравнением `x · 3 = 216`) и **мощную систему сохранения прогресса** через URL (хэш) и `localStorage`, чтобы всё работало и на телефонах.

Просто скопируйте этот код целиком и замените им содержимое вашего файла `js/guide.js`.

```javascript
// ===== ДАННЫЕ ШАГОВ =====
const steps = [
  {
    title: "Станция 1. Что такое уравнение?",
    icon: "📖",
    content: `
      <p><b>Уравнение</b> — это равенство, в котором есть неизвестное число, обозначенное буквой (чаще всего <b>x</b>).</p>
      <p>Решить уравнение — значит найти такое число, при котором равенство станет верным. Это число называется <b>корнем</b>.</p>
      <div class="equation-demo">x + 4 = 10</div>
      <p>Здесь x — это Фиксик, который спрятался! Наша задача — его найти.</p>
    `
  },
  {
    title: "Станция 2. Части уравнения",
    icon: "✂️",
    content: `
      <p>Уравнение состоит из двух частей, разделённых знаком «равно».</p>
      <div class="equation-demo">
        <span style="border-bottom: 4px solid #3182ce; padding-bottom: 2px;">x + 4</span> 
        = 
        <span style="border-bottom: 4px solid #dd6b20; padding-bottom: 2px;">10</span>
      </div>
      <div class="highlight-box">
        <b style="color:#3182ce">Левая часть</b> — выражение с переменной.<br>
        <b style="color:#dd6b20">Правая часть</b> — число.
      </div>
    `
  },
  {
    title: "Станция 3. Порядок действий",
    icon: "🔢",
    content: `
      <p>Если в левой части несколько действий, нужно найти <b>последнее</b> действие — именно с него начинаем.</p>
      <p>Посмотри на пример. Сначала выполняется действие в скобках (это <b>1</b>), а потом умножение (это <b>2</b>).</p>
      <div class="equation-demo" style="font-size: 32px; letter-spacing: 2px; display: flex; justify-content: center; align-items: center; gap: 10px;">
        <span style="position:relative; display:inline-block;"><sup class="action-num">2</sup>2</span> 
        <span>·</span>
        <span style="position:relative; display:inline-block;"><sup class="action-num">1</sup>(x - 5)</span> 
        <span>= 10</span>
      </div>
      <p>Последнее действие — умножение. Чтобы найти неизвестный множитель, делим произведение на известный.</p>
    `
  },
  {
    title: "Станция 4. Вспомогательный пример",
    icon: "💡",
    content: `
      <p>Если не помнишь правило, придумай простой пример с числами!</p>
      <p>Например, чтобы решить <code>5 · x = 15</code>, вспомни: <b>5 · 3 = 15</b>.</p>
      <div class="highlight-box">
        Правило: <i>Чтобы найти неизвестный множитель, надо произведение разделить на известный множитель.</i><br>
        <b style="font-size:20px">15 : 5 = 3</b>
      </div>
    `
  },
  {
    title: "Станция 5. Вынесение за скобку",
    icon: "🧩",
    content: `
      <p>Если <b>x</b> встречается несколько раз, выносим его за скобку (используем распределительный закон).</p>
      <div class="equation-demo">x + 4x = 10</div>
      <p>Это всё равно что <b>x · (1 + 4) = 10</b>.</p>
      <div class="equation-demo">5x = 10</div>
      <p>Теперь по правилу из станции 4: <b>x = 10 : 5 = 2</b>.</p>
    `
  },
  {
    title: "Станция 6. Готово!",
    icon: "🎉",
    content: `
      <p>Ты освоил главные шаги! Дальше тебя ждут разобранные примеры и тренажёр.</p>
      <p>Пройди их, чтобы точно найти Фиксика X!</p>
    `
  }
];

// ===== ДАННЫЕ ПРИМЕРОВ =====
const examples = [
  {
    title: "Пример 1. Уравнение с умножением",
    equation: "6 · x = 726",
    solution: `
      <div class="step"><span class="comp comp-1">6</span> · <span class="comp comp-2">x</span> = <span class="comp comp-3">726</span></div>
      <div class="step">x = 726 : 6</div>
      <div class="step">x = <span class="ans">121</span></div>
    `
  },
  {
    title: "Пример 2. Уравнение со сложением",
    equation: "987 + x = 2000",
    solution: `
      <div class="step"><span class="comp comp-1">987</span> + <span class="comp comp-2">x</span> = <span class="comp comp-3">2000</span></div>
      <div class="step">x = 2000 - 987</div>
      <div class="step">x = <span class="ans">1013</span></div>
    `
  },
  {
    title: "Пример 3. Уравнение со скобками",
    equation: "31752 + (968 + x) = 33015",
    solution: `
      <div class="step"><span class="comp comp-1">31752</span> + <span class="comp comp-2">(968 + x)</span> = <span class="comp comp-3">33015</span></div>
      <div class="step">968 + x = 33015 - 31752</div>
      <div class="step">968 + x = 1263</div>
      <div class="step"><span class="comp comp-4">968</span> + <span class="comp comp-5">x</span> = <span class="comp comp-3">1263</span></div>
      <div class="step">x = 1263 - 968</div>
      <div class="step">x = <span class="ans">295</span></div>
    `
  },
  {
    title: "Пример 4. Уравнение с законами умножения",
    equation: "50 · 30 · x = 60 000",
    solution: `
      <div class="step">(50 · 30) · x = 60 000</div>
      <div class="step">1500 · x = 60 000</div>
      <div class="step"><span class="comp comp-1">1500</span> · <span class="comp comp-2">x</span> = <span class="comp comp-3">60 000</span></div>
      <div class="step">x = 60 000 : 1500</div>
      <div class="step">x = <span class="ans">40</span></div>
    `
  },
  {
    title: "Пример 5. Уравнение с вычитанием в скобках",
    equation: "93 · (x - 476) = 2697",
    solution: `
      <div class="step"><span class="comp comp-1">93</span> · <span class="comp comp-2">(x - 476)</span> = <span class="comp comp-3">2697</span></div>
      <div class="step">x - 476 = 2697 : 93</div>
      <div class="step">x - 476 = 29</div>
      <div class="step"><span class="comp comp-4">x</span> - <span class="comp comp-5">476</span> = <span class="comp comp-3">29</span></div>
      <div class="step">x = 29 + 476</div>
      <div class="step">x = <span class="ans">505</span></div>
    `
  },
  {
    title: "Пример 6. Уравнение с делением",
    equation: "8150 : (m + 89) = 25",
    solution: `
      <div class="step"><span class="comp comp-1">8150</span> : <span class="comp comp-2">(m + 89)</span> = <span class="comp comp-3">25</span></div>
      <div class="step">m + 89 = 8150 : 25</div>
      <div class="step">m + 89 = 326</div>
      <div class="step"><span class="comp comp-4">m</span> + <span class="comp comp-5">89</span> = <span class="comp comp-3">326</span></div>
      <div class="step">m = 326 - 89</div>
      <div class="step">m = <span class="ans">237</span></div>
    `
  },
  {
    title: "Пример 7. Сложное уравнение с вычитанием",
    equation: "(y - 9) : 24 · 40 = 480",
    solution: `
      <div class="step"><span class="comp comp-1">(y - 9) : 24</span> · <span class="comp comp-2">40</span> = <span class="comp comp-3">480</span></div>
      <div class="step">(y - 9) : 24 = 480 : 40</div>
      <div class="step">(y - 9) : 24 = 12</div>
      <div class="step"><span class="comp comp-4">y - 9</span> : <span class="comp comp-5">24</span> = <span class="comp comp-3">12</span></div>
      <div class="step">y - 9 = 12 · 24</div>
      <div class="step">y - 9 = 288</div>
      <div class="step"><span class="comp comp-1">y</span> - <span class="comp comp-2">9</span> = <span class="comp comp-3">288</span></div>
      <div class="step">y = 288 + 9</div>
      <div class="step">y = <span class="ans">297</span></div>
    `
  }
];

// ===== ДАННЫЕ ТРЕНАЖЁРА =====
const trainerTasks = [
  { 
    equation: "x - 485 = 485", 
    answer: 970, 
    solution: `
      <div class="step"><span class="comp comp-1">x</span> - <span class="comp comp-2">485</span> = <span class="comp comp-3">485</span></div>
      <div class="step">x = 485 + 485 = <b>970</b></div>
    `
  },
  { 
    equation: "x · 3 = 216", 
    answer: 72, 
    solution: `
      <div class="step"><span class="comp comp-1">x</span> · <span class="comp comp-2">3</span> = <span class="comp comp-3">216</span></div>
      <div class="step">x = 216 : 3 = <b>72</b></div>
    `
  },
  { 
    equation: "x + 268 = 268", 
    answer: 0, 
    solution: `
      <div class="step"><span class="comp comp-1">x</span> + <span class="comp comp-2">268</span> = <span class="comp comp-3">268</span></div>
      <div class="step">x = 268 - 268 = <b>0</b></div>
    `
  },
  { 
    equation: "634 - x = 267", 
    answer: 367, 
    solution: `
      <div class="step"><span class="comp comp-1">634</span> - <span class="comp comp-2">x</span> = <span class="comp comp-3">267</span></div>
      <div class="step">x = 634 - 267 = <b>367</b></div>
    `
  },
  { 
    equation: "784 : x = 7", 
    answer: 112, 
    solution: `
      <div class="step"><span class="comp comp-1">784</span> : <span class="comp comp-2">x</span> = <span class="comp comp-3">7</span></div>
      <div class="step">x = 784 : 7 = <b>112</b></div>
    `
  },
  { 
    equation: "961 : x = 31", 
    answer: 31, 
    solution: `
      <div class="step"><span class="comp comp-1">961</span> : <span class="comp comp-2">x</span> = <span class="comp comp-3">31</span></div>
      <div class="step">x = 961 : 31 = <b>31</b></div>
    `
  },
  { 
    equation: "13 · x = 169", 
    answer: 13, 
    solution: `
      <div class="step"><span class="comp comp-1">13</span> · <span class="comp comp-2">x</span> = <span class="comp comp-3">169</span></div>
      <div class="step">x = 169 : 13 = <b>13</b></div>
    `
  },
  { 
    equation: "327 + (x - 148) = 600", 
    answer: 421, 
    solution: `
      <div class="step"><span class="comp comp-1">327</span> + <span class="comp comp-2">(x - 148)</span> = <span class="comp comp-3">600</span></div>
      <div class="step">x - 148 = 600 - 327</div>
      <div class="step">x - 148 = 273</div>
      <div class="step"><span class="comp comp-4">x</span> - <span class="comp comp-5">148</span> = <span class="comp comp-3">273</span></div>
      <div class="step">x = 273 + 148 = <b>421</b></div>
    `
  },
  { 
    equation: "14 526 - (8479 - x) = 8479", 
    answer: 2432, 
    solution: `
      <div class="step"><span class="comp comp-1">14526</span> - <span class="comp comp-2">(8479 - x)</span> = <span class="comp comp-3">8479</span></div>
      <div class="step">8479 - x = 14526 - 8479</div>
      <div class="step">8479 - x = 6047</div>
      <div class="step"><span class="comp comp-4">8479</span> - <span class="comp comp-5">x</span> = <span class="comp comp-3">6047</span></div>
      <div class="step">x = 8479 - 6047 = <b>2432</b></div>
    `
  },
  { 
    equation: "26 · (x · 4) = 10 920", 
    answer: 105, 
    solution: `
      <div class="step"><span class="comp comp-1">26</span> · <span class="comp comp-2">(x · 4)</span> = <span class="comp comp-3">10920</span></div>
      <div class="step">x · 4 = 10920 : 26</div>
      <div class="step">x · 4 = 420</div>
      <div class="step"><span class="comp comp-4">x</span> · <span class="comp comp-5">4</span> = <span class="comp comp-3">420</span></div>
      <div class="step">x = 420 : 4 = <b>105</b></div>
    `
  }
];

// ===== ЛОГИКА И СОХРАНЕНИЕ =====
let currentStep = 0;
let currentTrainer = 0;
let currentView = 'steps'; // 'steps', 'examples', 'trainer', 'final'
let solvedTrainerTasks = []; // Массив индексов решённых заданий

// Функция сохранения прогресса в localStorage И в URL
function saveProgress() {
  const progress = {
    view: currentView,
    step: currentStep,
    trainer: currentTrainer,
    solved: solvedTrainerTasks
  };
  
  try {
    localStorage.setItem('fixik_quest_progress', JSON.stringify(progress));
  } catch(e) {
    console.warn("localStorage недоступен");
  }
  
  let hash = '';
  if (currentView === 'steps') {
    hash = `#step-${currentStep + 1}`;
  } else if (currentView === 'examples') {
    hash = `#examples`;
  } else if (currentView === 'trainer') {
    hash = `#trainer-${currentTrainer + 1}`;
  } else if (currentView === 'final') {
    hash = `#final`;
  }
  
  if (window.location.hash !== hash) {
    history.replaceState(null, null, hash);
  }
}

// Функция загрузки прогресса (сначала URL, потом localStorage)
function loadProgress() {
  const hash = window.location.hash;
  
  if (hash) {
    if (hash === '#examples') {
      currentView = 'examples';
      return true;
    } else if (hash === '#final') {
      currentView = 'final';
      return true;
    } else if (hash.startsWith('#trainer-')) {
      currentView = 'trainer';
      currentTrainer = parseInt(hash.replace('#trainer-', '')) - 1;
      if (isNaN(currentTrainer) || currentTrainer < 0) currentTrainer = 0;
      return true;
    } else if (hash.startsWith('#step-')) {
      currentView = 'steps';
      currentStep = parseInt(hash.replace('#step-', '')) - 1;
      if (isNaN(currentStep) || currentStep < 0) currentStep = 0;
      return true;
    }
  }
  
  try {
    const saved = localStorage.getItem('fixik_quest_progress');
    if (saved) {
      const progress = JSON.parse(saved);
      currentView = progress.view || 'steps';
      currentStep = progress.step || 0;
      currentTrainer = progress.trainer || 0;
      solvedTrainerTasks = progress.solved || [];
      return true;
    }
  } catch(e) {
    console.warn("localStorage недоступен");
  }
  
  return false;
}

function initMap() {
  for (let i = 1; i <= steps.length; i++) {
    if (i === 1) document.getElementById(`st-${i}`).classList.add('active');
    else document.getElementById(`st-${i}`).classList.remove('active', 'done');
  }
  document.querySelectorAll('.line').forEach(l => l.classList.remove('done'));
}

function updateMap(activeIdx) {
  for (let i = 1; i <= steps.length; i++) {
    const st = document.getElementById(`st-${i}`);
    if (i < activeIdx + 1) {
      st.classList.remove('active');
      st.classList.add('done');
      if (st.nextElementSibling && st.nextElementSibling.classList.contains('line')) st.nextElementSibling.classList.add('done');
    } else if (i === activeIdx + 1) {
      st.classList.remove('done');
      st.classList.add('active');
    } else {
      st.classList.remove('active', 'done');
      if (st.nextElementSibling && st.nextElementSibling.classList.contains('line')) st.nextElementSibling.classList.remove('done');
    }
  }
}

function renderStep(index) {
  currentView = 'steps';
  currentStep = index;
  saveProgress();
  
  document.querySelector('.quest-map').style.display = 'flex';
  document.getElementById('examplesSection').style.display = 'none';
  document.getElementById('trainerSection').style.display = 'none';
  document.getElementById('finalScreen').style.display = 'none';

  const container = document.getElementById('stationContainer');
  const st = steps[index];
  let html = `
    <div class="station-card">
      <div class="icon-badge">${st.icon} Шаг ${index + 1} из ${steps.length}</div>
      <h2>${st.title}</h2>
      ${st.content}
      <div class="station-controls">
        <button class="btn-nav btn-prev" onclick="prevStep()" ${index === 0 ? 'disabled' : ''}>← Назад</button>
        <button class="btn-nav btn-next" onclick="nextStep()">
          ${index === steps.length - 1 ? 'Перейти к примерам →' : 'Далее →'}
        </button>
      </div>
    </div>
  `;
  container.innerHTML = html;
  updateMap(index);
}

function nextStep() {
  if (currentStep < steps.length - 1) {
    renderStep(currentStep + 1);
  } else {
    showExamples();
  }
}

function prevStep() {
  if (currentStep > 0) {
    renderStep(currentStep - 1);
  }
}

function showExamples() {
  currentView = 'examples';
  saveProgress();
  
  document.getElementById('stationContainer').innerHTML = '';
  document.querySelector('.quest-map').style.display = 'none';
  document.getElementById('trainerSection').style.display = 'none';
  document.getElementById('finalScreen').style.display = 'none';
  
  const exSection = document.getElementById('examplesSection');
  exSection.style.display = 'block';

  let html = `
    <button class="back-to-steps-btn" onclick="backToSteps()">
      ← Вернуться к алгоритму
    </button>
    <h2>Разобранные примеры</h2>
  `;
  examples.forEach((ex) => {
    html += `
      <div class="example-card">
        <div class="example-title">${ex.title}</div>
        <div class="equation-demo" style="font-size:24px; padding:15px;">${ex.equation}</div>
        <div class="example-solution">${ex.solution}</div>
      </div>
    `;
  });
  html += `<div style="text-align:center; margin-top:30px; margin-bottom: 20px;">
    <button class="btn-nav btn-next" onclick="showTrainer()" style="padding: 15px 40px; font-size: 18px;">Перейти к тренажёру →</button>
  </div>`;
  exSection.innerHTML = html;
  exSection.scrollIntoView({ behavior: 'smooth' });
}

function backToSteps() {
  renderStep(steps.length - 1);
}

function showTrainer() {
  currentView = 'trainer';
  currentTrainer = 0;
  saveProgress();
  
  document.getElementById('examplesSection').style.display = 'none';
  document.getElementById('trainerSection').style.display = 'block';
  document.getElementById('finalScreen').style.display = 'none';
  
  renderTrainerTask();
  document.getElementById('trainerSection').scrollIntoView({ behavior: 'smooth' });
}

function backToExamples() {
  showExamples();
}

function renderTrainerTask() {
  const trSection = document.getElementById('trainerSection');
  const task = trainerTasks[currentTrainer];
  const isSolved = solvedTrainerTasks.includes(currentTrainer);

  let html = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <button class="back-to-steps-btn" onclick="backToExamples()" style="margin-bottom:0;">
        ← К примерам
      </button>
    </div>
    <h2>Мини-тренажёр</h2>
    <div class="trainer-progress">Задание ${currentTrainer + 1} из ${trainerTasks.length}</div>
    <div class="trainer-question">${task.equation}</div>
    <div class="trainer-form">
      <input type="number" id="trainerInput" class="trainer-input" placeholder="x = ?" 
             onkeypress="if(event.key==='Enter') checkAnswer()"
             ${isSolved ? 'disabled value="' + task.answer + '"' : ''}>
      <button class="trainer-btn" onclick="checkAnswer()" ${isSolved ? 'style="display:none;"' : ''}>Проверить</button>
    </div>
    <div class="trainer-feedback" id="trainerFeedback">
      ${isSolved ? '<span class="feedback-correct">✅ Уже решено!</span>' : ''}
    </div>
    <div class="trainer-solution ${isSolved ? 'show' : ''}" id="trainerSolution">
      ${isSolved ? task.solution : ''}
    </div>
  `;
  trSection.innerHTML = html;
  
  if (!isSolved) {
    document.getElementById('trainerInput').focus();
  } else {
    let nextBtnHtml = '';
    if (currentTrainer < trainerTasks.length - 1) {
      nextBtnHtml = `<div style="text-align:center; margin-top:20px;">
        <button class="btn-nav btn-next" onclick="nextTrainerTask()">Следующее задание →</button>
      </div>`;
    }
    const solContainer = document.getElementById('trainerSolution');
    solContainer.insertAdjacentHTML('afterend', nextBtnHtml);
  }
}

function checkAnswer() {
  const input = document.getElementById('trainerInput');
  const feedback = document.getElementById('trainerFeedback');
  const solution = document.getElementById('trainerSolution');
  const task = trainerTasks[currentTrainer];

  const userAnswer = parseInt(input.value);

  if (isNaN(userAnswer)) {
    feedback.textContent = "Введи число!";
    feedback.className = "trainer-feedback feedback-wrong";
    return;
  }

  if (userAnswer === task.answer) {
    if (!solvedTrainerTasks.includes(currentTrainer)) {
      solvedTrainerTasks.push(currentTrainer);
      saveProgress();
    }

    feedback.innerHTML = "✅ Верно! Молодец!";
    feedback.className = "trainer-feedback feedback-correct";
    solution.innerHTML = task.solution;
    solution.classList.add('show');
    input.disabled = true;
    document.querySelector('.trainer-btn').style.display = 'none';

    let nextBtnHtml = '';
    if (currentTrainer < trainerTasks.length - 1) {
      nextBtnHtml = `<div style="text-align:center; margin-top:20px;">
        <button class="btn-nav btn-next" onclick="nextTrainerTask()">Следующее задание →</button>
      </div>`;
    } else {
      setTimeout(() => {
        showFinalScreen();
      }, 1000);
    }
    const solContainer = document.getElementById('trainerSolution');
    solContainer.insertAdjacentHTML('afterend', nextBtnHtml);

  } else {
    feedback.innerHTML = "❌ Неверно. Попробуй ещё раз или посмотри разобранные примеры выше.";
    feedback.className = "trainer-feedback feedback-wrong";
    input.value = '';
    input.focus();
  }
}

function nextTrainerTask() {
  currentTrainer++;
  saveProgress();
  renderTrainerTask();
}

function showFinalScreen() {
  currentView = 'final';
  saveProgress();
  
  document.getElementById('trainerSection').style.display = 'none';
  document.querySelector('.quest-map').style.display = 'flex';
  
  for (let i = 1; i <= steps.length; i++) {
    const st = document.getElementById(`st-${i}`);
    st.classList.remove('active');
    st.classList.add('done');
    if (st.nextElementSibling && st.nextElementSibling.classList.contains('line')) {
      st.nextElementSibling.classList.add('done');
    }
  }
  
  document.getElementById('finalScreen').style.display = 'block';
  document.getElementById('finalScreen').scrollIntoView({ behavior: 'smooth' });
}

function restoreState() {
  const hasSaved = loadProgress();
  
  if (!hasSaved) {
    renderStep(0);
    initMap();
    return;
  }

  if (currentView === 'steps') {
    renderStep(currentStep);
  } else if (currentView === 'examples') {
    initMap();
    showExamples();
  } else if (currentView === 'trainer') {
    initMap();
    document.getElementById('examplesSection').style.display = 'none';
    document.getElementById('trainerSection').style.display = 'block';
    renderTrainerTask();
    document.getElementById('trainerSection').scrollIntoView({ behavior: 'smooth' });
  } else if (currentView === 'final') {
    showFinalScreen();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  restoreState();
  
  window.addEventListener('hashchange', () => {
    loadProgress();
    restoreState();
  });
});
```
