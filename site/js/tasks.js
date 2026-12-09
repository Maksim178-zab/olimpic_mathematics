// Данные задач
const tasksData = [
{
    id: 397,
    title: "Задача 397. Арбуз и дыня",
    text: "Масса арбуза и дыни 10 кг. При этом масса арбуза в 4 раза больше массы дыни. Найдите массу арбуза и дыни в отдельности.",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О массе арбуза и массе дыни." },
      { q: "Что известно?", a: "Вместе они весят 10 кг. Арбуз в 4 раза тяжелее дыни." },
      { q: "Что неизвестно?", a: "Масса каждого в отдельности. За x удобно взять меньшую величину — массу дыни." }
    ],
    table: [
      ["Дыня", "?", "x"],
      ["Арбуз", "<span class='dependency'>в 4 раза ></span> дыни", "4x"],
      ["Всего", "10", "x + 4x = 10"]
    ],
    eq: {
      original: "x + 4x = 10",
      withParens: "x · (1 + 4) = 10",
      simplified: "5x = 10",
      actionDesc: "Выносим x за скобку:",
      helper: "5 · 2 = 10",
      helperAns: "10 : 5 = 2",
      finalAnswer: "Дыня — 2 кг, арбуз — 8 кг (2 · 4 = 8)"
    }
  },
  {
    id: 398,
    title: "Задача 398. Блузка и платье",
    text: "Блузка стоит на 40 р. дешевле, чем платье. Известно, что блузка дешевле платья в 3 раза. Сколько стоит платье?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О цене блузки и цене платья." },
      { q: "Что известно?", a: "Платье дороже блузки на 40 р. И ещё платье в 3 раза дороже блузки." },
      { q: "Что неизвестно?", a: "Цена каждой вещи. За x удобно взять цену блузки (меньшую)." }
    ],
    table: [
      ["Блузка", "<span class='dependency'>на 40 <</span> платья", "x"],
      ["Платье", "<span class='dependency'>в 3 раза ></span> блузки", "3x"],
      ["Разница", "40", "3x - x = 40"]
    ],
    eq: {
      original: "3x - x = 40",
      withParens: "x · (3 - 1) = 40",
      simplified: "2x = 40",
      actionDesc: "Выносим x за скобку:",
      helper: "2 · 20 = 40",
      helperAns: "40 : 2 = 20",
      finalAnswer: "Блузка — 20 р. Платье — 20 · 3 = 60 р."
    }
  },
  {
    id: 399,
    title: "Задача 399. Морковь",
    text: "С двух грядок собрали 83 кг моркови. С одной грядки собрали на 17 кг больше, чем с другой. Сколько килограммов моркови собрали с каждой грядки?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О массе моркови с 1-й и 2-й грядок." },
      { q: "Что известно?", a: "Всего 83 кг. Со 2-й грядки собрали на 17 кг больше, чем с 1-й." },
      { q: "Что неизвестно?", a: "Масса с каждой грядки. За x удобно взять массу с 1-й грядки (меньшую)." }
    ],
    table: [
      ["1-я грядка", "?", "x"],
      ["2-я грядка", "<span class='dependency'>на 17 ></span> 1-й", "x + 17"],
      ["Всего", "83", "x + (x + 17) = 83"]
    ],
    eq: {
      original: "x + (x + 17) = 83",
      withParens: "x · (1 + 1) + 17 = 83",
      simplified: "2x + 17 = 83",
      actionDesc: "Раскрываем скобки и выносим x за скобку:",
      helper: "2 · 33 + 17 = 83",
      helperAns: "66 : 2 = 33",
      finalAnswer: "1-я грядка — 33 кг. 2-я грядка — 33 + 17 = 50 кг"
    }
  },
  {
    id: 400,
    title: "Задача 400. Секции",
    text: "В двух спортивных секциях занимаются 48 детей. В одной из них на 4 человека меньше, чем в другой. Сколько детей в каждой секции?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве детей в 1-й и 2-й секциях." },
      { q: "Что известно?", a: "Всего 48 детей. В 1-й секции на 4 человека меньше, чем во 2-й." },
      { q: "Что неизвестно?", a: "Сколько детей в каждой секции. За x удобно взять количество детей в 1-й секции." }
    ],
    table: [
      ["1-я секция", "?", "x"],
      ["2-я секция", "<span class='dependency'>на 4 ></span> 1-й", "x + 4"],
      ["Всего", "48", "x + (x + 4) = 48"]
    ],
    eq: {
      original: "x + (x + 4) = 48",
      withParens: "x · (1 + 1) + 4 = 48",
      simplified: "2x + 4 = 48",
      actionDesc: "Раскрываем скобки и выносим x за скобку:",
      helper: "2 · 22 + 4 = 48",
      helperAns: "44 : 2 = 22",
      finalAnswer: "1-я секция — 22 ребёнка. 2-я секция — 22 + 4 = 26 детей"
    }
  },
  {
    id: 401,
    title: "Задача 401. Машина",
    text: "Машина преодолела первый участок за 5 ч, второй — за 3 ч. Длина двух участков 526 км. Какова скорость на каждом, если на втором она на 10 км/ч больше?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О скорости, времени и расстоянии на двух участках." },
      { q: "Что известно?", a: "Время: 5 ч и 3 ч. Общее расстояние 526 км. Скорость на 2-м участке на 10 км/ч больше, чем на 1-м." },
      { q: "Что неизвестно?", a: "Скорость на каждом участке. За x удобно взять скорость на 1-м участке." }
    ],
    table: [
      ["1-й участок (5ч)", "?", "x · 5"],
      ["2-й участок (3ч)", "<span class='dependency'>на 10 ></span> 1-го", "(x + 10) · 3"],
      ["Всего", "526", "5x + 3(x + 10) = 526"]
    ],
    eq: {
      original: "5x + 3(x + 10) = 526",
      withParens: "x · (5 + 3) + 3 · 10 = 526",
      simplified: "8x + 30 = 526",
      actionDesc: "Раскрываем скобки и выносим x за скобку:",
      helper: "8 · 62 + 30 = 526",
      helperAns: "496 : 8 = 62",
      finalAnswer: "1-й участок — 62 км/ч. 2-й участок — 62 + 10 = 72 км/ч"
    }
  },
  {
    id: 402,
    title: "Задача 402. Фрукты",
    text: "Привезли 2400 кг фруктов: 120 ящиков груш и 140 ящиков яблок. Масса ящика яблок в 2 раза больше груш. Сколько кг груш привезли?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О массе одного ящика груш и яблок, а также об общем количестве ящиков." },
      { q: "Что известно?", a: "Всего 2400 кг. Ящиков груш 120, яблок 140. Ящик яблок в 2 раза тяжелее ящика груш." },
      { q: "Что неизвестно?", a: "Масса одного ящика. За x удобно взять массу одного ящика груш." }
    ],
    table: [
      ["Груши (120 ящ.)", "?", "120 · x"],
      ["Яблоки (140 ящ.)", "<span class='dependency'>в 2 раза ></span> груши", "140 · 2x"],
      ["Всего", "2400", "120x + 280x = 2400"]
    ],
    eq: {
      original: "120x + 280x = 2400",
      withParens: "x · (120 + 280) = 2400",
      simplified: "400x = 2400",
      actionDesc: "Выносим x за скобку:",
      helper: "400 · 6 = 2400",
      helperAns: "2400 : 400 = 6",
      finalAnswer: "Масса 1 ящика груш — 6 кг. Всего груш: 120 · 6 = 720 кг"
    }
  },
  {
    id: 403,
    title: "Задача 403. Выставка",
    text: "В 1-й день в 2 раза больше, чем во 2-й. В 3-й — столько же, сколько в 1-й и 2-й вместе. Всего 10830 человек. Сколько было в 1-й день?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве посетителей в 1-й, 2-й и 3-й дни." },
      { q: "Что известно?", a: "Всего 10830 человек. В 1-й день в 2 раза больше, чем во 2-й. В 3-й — сумма 1-го и 2-го." },
      { q: "Что неизвестно?", a: "Сколько было в каждый день. За x удобно взять количество во 2-й день." }
    ],
    table: [
      ["2-й день", "?", "x"],
      ["1-й день", "<span class='dependency'>в 2 раза ></span> 2-го", "2x"],
      ["3-й день", "сумма 1-го и 2-го", "3x"],
      ["Всего", "10830", "x + 2x + 3x = 10830"]
    ],
    eq: {
      original: "x + 2x + 3x = 10830",
      withParens: "x · (1 + 2 + 3) = 10830",
      simplified: "6x = 10830",
      actionDesc: "Выносим x за скобку:",
      helper: "6 · 1805 = 10830",
      helperAns: "10830 : 6 = 1805",
      finalAnswer: "2-й день — 1805. 1-й день — 1805 · 2 = 3610 человек"
    }
  },

  // --- НОВЫЕ ЗАДАЧИ (407-412) ---
  {
    id: 407,
    title: "Задача 407. Саженцы (Берёзы и дубы)",
    text: "В парке посадили 64 саженца берёзы и дуба, причём берёз посадили в 3 раза больше, чем дубов. Сколько саженцев берёз посадили?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве саженцев берёз и дубов." },
      { q: "Что известно?", a: "Всего 64 саженца. Берёз в 3 раза больше, чем дубов." },
      { q: "Что неизвестно?", a: "Количество каждого вида. За x удобно взять количество дубов (меньшее)." }
    ],
    table: [
      ["Дубы", "?", "x"],
      ["Берёзы", "<span class='dependency'>в 3 раза ></span> дубов", "3x"],
      ["Всего", "64", "x + 3x = 64"]
    ],
    eq: {
      original: "x + 3x = 64",
      withParens: "x · (1 + 3) = 64",
      simplified: "4x = 64",
      actionDesc: "Выносим x за скобку:",
      helper: "4 · 16 = 64",
      helperAns: "64 : 4 = 16",
      finalAnswer: "Дубов — 16, берёз — 16 · 3 = 48 саженцев"
    }
  },
  {
    id: 408,
    title: "Задача 408. Тренировка (Мальчики)",
    text: "Во время тренировки мальчик пробежал расстояние в три раза большее, чем его младшая сестра. Сколько километров пробежал каждый из них, если мальчик пробежал на 6 км больше?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О расстоянии, которое пробежали мальчик и сестра." },
      { q: "Что известно?", a: "Мальчик пробежал в 3 раза больше. И при этом на 6 км больше." },
      { q: "Что неизвестно?", a: "Расстояние каждого. За x удобно взять расстояние сестры (меньшее)." }
    ],
    table: [
      ["Сестра", "?", "x"],
      ["Мальчик", "<span class='dependency'>в 3 раза ></span> сестры", "3x"],
      ["Разница", "6", "3x - x = 6"]
    ],
    eq: {
      original: "3x - x = 6",
      withParens: "x · (3 - 1) = 6",
      simplified: "2x = 6",
      actionDesc: "Выносим x за скобку:",
      helper: "2 · 3 = 6",
      helperAns: "6 : 2 = 3",
      finalAnswer: "Сестра — 3 км. Мальчик — 3 · 3 = 9 км"
    }
  },
  {
    id: 409,
    title: "Задача 409. Олимпиады",
    text: "В школьной олимпиаде по математике участвовало на 13 человек больше, чем в олимпиаде по географии. Сколько было участников олимпиады по математике, если в двух олимпиадах соревновались 63 учащихся?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве участников олимпиады по математике и по географии." },
      { q: "Что известно?", a: "Всего 63 участника. По математике на 13 человек больше, чем по географии." },
      { q: "Что неизвестно?", a: "Количество участников каждой олимпиады. За x удобно взять количество по географии (меньшее)." }
    ],
    table: [
      ["География", "?", "x"],
      ["Математика", "<span class='dependency'>на 13 ></span> географии", "x + 13"],
      ["Всего", "63", "x + (x + 13) = 63"]
    ],
    eq: {
      original: "x + (x + 13) = 63",
      withParens: "x · (1 + 1) + 13 = 63",
      simplified: "2x + 13 = 63",
      actionDesc: "Раскрываем скобки и выносим x за скобку:",
      helper: "2 · 25 + 13 = 63",
      helperAns: "50 : 2 = 25",
      finalAnswer: "По географии — 25. По математике — 25 + 13 = 38 человек"
    }
  },
  {
    id: 410,
    title: "Задача 410. Подростки (Компьютерные сети)",
    text: "Из 240 опрошенных подростков в два раза больше тех, кто отдаёт предпочтение общению с друзьями в компьютерных сетях, чем тех, кто встречается с друзьями по интересам после уроков. Сколько подростков предпочитает компьютерное общение?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве подростков, предпочитающих компьютерное общение и встречи вживую." },
      { q: "Что известно?", a: "Всего 240 человек. Компьютерное общение предпочитают в 2 раза больше, чем встречи вживую." },
      { q: "Что неизвестно?", a: "Сколько человек в каждой группе. За x удобно взять тех, кто встречается вживую (меньшее)." }
    ],
    table: [
      ["Встречи вживую", "?", "x"],
      ["Компьютерные сети", "<span class='dependency'>в 2 раза ></span> вживую", "2x"],
      ["Всего", "240", "x + 2x = 240"]
    ],
    eq: {
      original: "x + 2x = 240",
      withParens: "x · (1 + 2) = 240",
      simplified: "3x = 240",
      actionDesc: "Выносим x за скобку:",
      helper: "3 · 80 = 240",
      helperAns: "240 : 3 = 80",
      finalAnswer: "Встречи вживую — 80. Компьютерное общение — 80 · 2 = 160 подростков"
    }
  },
  {
    id: 411,
    title: "Задача 411. Аэропорт (Самолёты)",
    text: "Каждый день из Национального аэропорта «Минск» отправляются 24 международных авиарейса: в страны Восточной Европы в 2 раза больше, чем в страны Азии, а в страны Западной Европы — в 3 раза больше, чем в страны Азии. Сколько самолётов отправляется в страны Западной Европы?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве самолётов в три направления: Азия, Восточная Европа, Западная Европа." },
      { q: "Что известно?", a: "Всего 24 рейса. В Восточную Европу в 2 раза больше, чем в Азию. В Западную Европу — в 3 раза больше, чем в Азию." },
      { q: "Что неизвестно?", a: "Количество рейсов в каждую страну. За x удобно взять количество рейсов в Азию (наименьшее)." }
    ],
    table: [
      ["Азия", "?", "x"],
      ["Восточная Европа", "<span class='dependency'>в 2 раза ></span> Азии", "2x"],
      ["Западная Европа", "<span class='dependency'>в 3 раза ></span> Азии", "3x"],
      ["Всего", "24", "x + 2x + 3x = 24"]
    ],
    eq: {
      original: "x + 2x + 3x = 24",
      withParens: "x · (1 + 2 + 3) = 24",
      simplified: "6x = 24",
      actionDesc: "Выносим x за скобку:",
      helper: "6 · 4 = 24",
      helperAns: "24 : 6 = 4",
      finalAnswer: "Азия — 4. Западная Европа — 4 · 3 = 12 самолётов"
    }
  },
  {
    id: 412,
    title: "Задача 412. Грибы (Петя, Таня, Маша)",
    text: "Маша, Таня и Петя отправились за грибами. Петя собрал на 20 грибов больше, чем Таня, и на 5 грибов меньше, чем Маша. Сколько грибов собрал каждый, если все вместе собрали 135 грибов?",
    analysis: [
      { q: "О каких величинах идёт речь?", a: "О количестве грибов, собранных каждым из троих детей." },
      { q: "Что известно?", a: "Всего 135 грибов. Петя собрал на 20 больше Тани, но на 5 меньше Маши." },
      { q: "Что неизвестно?", a: "Сколько грибов у каждого. За x удобно взять количество грибов у Пети, так как с ним сравнивают всех." }
    ],
    table: [
      ["Таня", "<span class='dependency'>на 20 <</span> Пети", "x - 20"],
      ["Петя", "?", "x"],
      ["Маша", "<span class='dependency'>на 5 ></span> Пети", "x + 5"],
      ["Всего", "135", "(x - 20) + x + (x + 5) = 135"]
    ],
    eq: {
      original: "(x - 20) + x + (x + 5) = 135",
      withParens: "x · (1 + 1 + 1) - 20 + 5 = 135",
      simplified: "3x - 15 = 135",
      actionDesc: "Раскрываем скобки, выносим x за скобку:",
      helper: "3 · 50 - 15 = 135",
      helperAns: "150 : 3 = 50",
      finalAnswer: "Петя — 50. Таня — 50 - 20 = 30. Маша — 50 + 5 = 55 грибов"
    }
  }

];

let currentTaskIdx = 0;
let currentStep = 0;

function initNav() {
  const nav = document.getElementById('navTasks');
  tasksData.forEach((t, i) => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (i === 0 ? ' active' : '');
    btn.textContent = `Задача ${t.id}`;
    btn.onclick = () => selectTask(i);
    nav.appendChild(btn);
  });
}

function selectTask(index) {
  currentTaskIdx = index;
  currentStep = 0;
  closeFloating();

  const btns = document.querySelectorAll('.nav-btn');
  btns.forEach((b, i) => b.classList.toggle('active', i === index));

  const task = tasksData[index];
  const wrapper = document.getElementById('tasks-wrapper');

  let tableRows = "";
  task.table.forEach((row, i) => {
    tableRows += `
      <tr>
        <td>${row[0]}</td>
        <td id="td-val-${i}"><span class="cell-content" id="cell-val-${i}">${row[1]}</span></td>
        <td id="td-var-${i}"><span class="cell-content" id="cell-var-${i}">${row[2]}</span></td>
      </tr>
    `;
  });

  const totalSteps = task.analysis.length + task.table.length + 5;
  let indicatorHTML = '';
  for (let i = 1; i <= totalSteps; i++) {
    indicatorHTML += `<div class="ind-step" id="ind-${i}">${i}</div>`;
  }

  wrapper.innerHTML = `
    <div class="task-container active">
      <div class="task-header">
        <h2>${task.title}</h2>
        <div class="task-text">${task.text}</div>
      </div>

      <div class="steps-indicator">${indicatorHTML}</div>

      <div class="controls">
        <button class="next-btn" id="nextBtn" onclick="showFloatingStep()">Показать шаг 1</button>
        <button class="reset-btn" onclick="resetTask()">Сбросить</button>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Величина</th>
              <th>Значение</th>
              <th>Обозначение через переменную</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>

      <div class="solution-area" id="solutionArea">
        ${generateSolutionSteps(task)}
      </div>
    </div>
  `;
}

function generateSolutionSteps(task) {
  return `
    <div class="step-block" id="step-1">
      <h4><span class="step-num">1</span> Выделяем части уравнения</h4>
      <div class="math-box">
        <div class="math-eq">
          <span class="part-left">${task.eq.original.split('=')[0].trim()}</span> = <span class="part-right">${task.eq.original.split('=')[1].trim()}</span>
        </div>
        <p style="font-size:14px; color:#718096; margin-top:5px;">Слева — выражение с переменной, справа — число.</p>
      </div>
    </div>

    <div class="step-block" id="step-2">
      <h4><span class="step-num">2</span> Упрощаем левую часть (выносим x за скобку)</h4>
      <div class="math-box">
        <div class="step-action">${task.eq.actionDesc}</div>
        <div class="math-eq reveal-line">
          <span class="factor-out">${task.eq.original.split('=')[0].trim()}</span> = ${task.eq.original.split('=')[1].trim()}
        </div>
        <div class="math-eq reveal-line" style="animation-delay: 0.2s;">
          <span class="factor-out" style="text-decoration: underline;">${task.eq.withParens.split('=')[0].trim()}</span> = ${task.eq.withParens.split('=')[1].trim()}
        </div>
        <div class="math-eq reveal-line" style="animation-delay: 0.4s; font-weight: bold; color: var(--accent-purple);">
          ${task.eq.simplified}
        </div>
        <p style="font-size:14px; color:#718096; margin-top:5px;">Вынесли общий множитель <b>x</b> за скобки и посчитали, что осталось в скобках.</p>
      </div>
    </div>

    <div class="step-block" id="step-3">
      <h4><span class="step-num">3</span> Выделяем последнее действие и компоненты</h4>
      <div class="math-box">
        <div class="math-eq">
          <span class="underline-last">${task.eq.simplified.split('=')[0].trim()}</span> = <span class="underline-comp">${task.eq.simplified.split('=')[1].trim()}</span>
        </div>
        <p style="font-size:14px; color:#718096; margin-top:5px;">Подчёркиваем неизвестный компонент (слева) и известный (справа).</p>
      </div>
    </div>

    <div class="step-block" id="step-4">
      <h4><span class="step-num">4</span> Находим компонент (вспомогательный пример)</h4>
      <div class="math-box">
        <div style="margin-bottom: 10px;">Уравнение: <span class="underline-last">${task.eq.simplified}</span></div>
        <div class="helper-box">
          ${task.eq.helper} <span class="arrow">→</span> ${task.eq.helperAns}
        </div>
        <p style="font-size:14px; color:#718096; margin-top:5px;">Используем правило нахождения неизвестного множителя.</p>
      </div>
    </div>

    <div class="step-block" id="step-5">
      <h4><span class="step-num">5</span> Записываем ответ</h4>
      <div class="math-box">
        <div>Мы нашли: <b>x = ${task.eq.helperAns.split('=')[1].trim()}</b></div>
        <div class="final-answer">
          <div style="font-size:14px; font-weight: normal; margin-bottom: 5px;">Вспоминаем вопрос задачи:</div>
          <div>${task.eq.finalAnswer}</div>
        </div>
      </div>
    </div>
  `;
}

let currentFloatingStep = 0;

function showFloatingStep() {
  const totalSteps = tasksData[currentTaskIdx].analysis.length + tasksData[currentTaskIdx].table.length + 5;
  if (currentStep >= totalSteps) return;
  currentFloatingStep = currentStep + 1;
  renderFloatingCard(currentFloatingStep);
}

function renderFloatingCard(stepNum) {
  const task = tasksData[currentTaskIdx];
  const card = document.getElementById('floatingCard');
  const content = document.getElementById('floatingContent');

  let stepHTML = '';

  if (stepNum <= task.analysis.length) {
    const analysis = task.analysis[stepNum - 1];
    stepHTML = `
      <div class="step-block" style="display:block; border-left: 4px solid var(--orange); background: #fffaf0; padding: 15px;">
        <h4 style="color: var(--orange);"><span class="step-num" style="background: var(--orange);">${stepNum}</span> Анализ задачи</h4>
        <div class="math-box" style="line-height: 1.5;">
          <p style="font-weight: bold; color: var(--orange); margin-bottom: 5px;">${analysis.q}</p>
          <p style="margin: 0;">${analysis.a}</p>
        </div>
      </div>
    `;
  } else if (stepNum <= task.analysis.length + task.table.length) {
    const tableIdx = stepNum - task.analysis.length - 1;
    const row = task.table[tableIdx];
    stepHTML = `
      <div class="step-block" style="display:block; border-left: 4px solid var(--accent-purple); background: #faf5ff; padding: 15px;">
        <h4><span class="step-num">${stepNum}</span> Заполняем таблицу: ${row[0]}</h4>
        <div class="math-box">
          <p>Значение: <b>${row[1]}</b></p>
          <p>Обозначение: <b>${row[2]}</b></p>
        </div>
      </div>
    `;
  } else {
    const eqStep = stepNum - task.analysis.length - task.table.length;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = generateSolutionSteps(task);
    const stepBlock = tempDiv.querySelector(`#step-${eqStep}`);
    if (stepBlock) {
      stepHTML = stepBlock.outerHTML.replace('display: none;', 'display: block;');
    }
  }

  content.innerHTML = stepHTML;
  card.classList.add('active');
}

function closeFloating() {
  document.getElementById('floatingCard').classList.remove('active');
}

function nextFromFloating() {
  applyStep(currentFloatingStep);
  closeFloating();

  const task = tasksData[currentTaskIdx];
  const totalSteps = task.analysis.length + task.table.length + 5;

  if (currentFloatingStep < totalSteps) {
    currentFloatingStep++;
    setTimeout(() => renderFloatingCard(currentFloatingStep), 300);
  } else {
    updateUI();
  }
}

function applyStep(stepNum) {
  if (stepNum <= currentStep) return;
  currentStep = stepNum;
  const task = tasksData[currentTaskIdx];

  if (stepNum > task.analysis.length && stepNum <= task.analysis.length + task.table.length) {
    const rowIdx = stepNum - task.analysis.length - 1;
    const tdVal = document.getElementById(`td-val-${rowIdx}`);
    const tdVar = document.getElementById(`td-var-${rowIdx}`);
    const cellVal = document.getElementById(`cell-val-${rowIdx}`);
    const cellVar = document.getElementById(`cell-var-${rowIdx}`);

    if (tdVal && tdVar && cellVal && cellVar) {
      tdVal.classList.add('revealed');
      tdVar.classList.add('revealed');
      cellVal.classList.add('visible');
      cellVar.classList.add('visible');
    }
  } else if (stepNum > task.analysis.length + task.table.length) {
    document.getElementById('solutionArea').classList.add('active');
    const eqStep = stepNum - task.analysis.length - task.table.length;
    const stepBlock = document.getElementById(`step-${eqStep}`);
    if (stepBlock) stepBlock.classList.add('visible');
  }

  for (let i = 1; i <= currentStep; i++) {
    const ind = document.getElementById(`ind-${i}`);
    if (ind) {
      ind.classList.remove('active');
      ind.classList.add('done');
    }
  }
  const nextInd = document.getElementById(`ind-${currentStep + 1}`);
  if (nextInd) nextInd.classList.add('active');

  updateUI();
}

function updateUI() {
  const task = tasksData[currentTaskIdx];
  const totalSteps = task.analysis.length + task.table.length + 5;
  const btn = document.getElementById('nextBtn');
  if (currentStep >= totalSteps) {
    btn.textContent = 'Все шаги показаны!';
    btn.disabled = true;
  } else {
    btn.textContent = `Показать шаг ${currentStep + 1}`;
    btn.disabled = false;
  }
}

function resetTask() {
  selectTask(currentTaskIdx);
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  selectTask(0);
});