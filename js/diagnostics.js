(function () {
  'use strict';

  var SUBJECTS = [
    { id: 'math', name: 'Математика' },
    { id: 'russian', name: 'Русский язык' },
    { id: 'physics', name: 'Физика' },
    { id: 'chemistry', name: 'Химия' },
    { id: 'social', name: 'Обществознание' },
    { id: 'history', name: 'История' },
    { id: 'informatics', name: 'Информатика' },
    { id: 'biology', name: 'Биология' },
    { id: 'literature', name: 'Литература' },
    { id: 'english', name: 'Английский язык' }
  ];

  var TESTS = {
    math: [
      { text: 'Реши уравнение: x² − 5x + 6 = 0', topic: 'Квадратные уравнения', options: ['2 и 3', '−2 и −3', '5 и 1', 'Нет корней'], correct: 0 },
      { text: 'Найди производную функции f(x) = 3x²', topic: 'Производные', options: ['6x', '3x', '6', 'x³'], correct: 0 },
      { text: 'Чему равен sin(π/2)?', topic: 'Тригонометрия', options: ['0', '1', '−1', '1/2'], correct: 1 },
      { text: 'Упрости: log₂(8) + log₂(4)', topic: 'Логарифмы', options: ['5', '12', 'log₂(12)', '4'], correct: 0 },
      { text: 'Найдите корень уравнения 2ˣ = 8', topic: 'Показательные уравнения', options: ['2', '3', '4', '8'], correct: 1 },
      { text: 'Чему равен cos(0)?', topic: 'Тригонометрия', options: ['0', '1', '−1', '1/2'], correct: 1 },
      { text: 'Решите неравенство: x² − 4 > 0', topic: 'Квадратные неравенства', options: ['x ∈ (−2; 2)', 'x ∈ (−∞; −2) ∪ (2; +∞)', 'x ∈ (−∞; 2)', 'x ∈ (2; +∞)'], correct: 1 }
    ],
    russian: [
      { text: 'В каком слове верно выделена буква, обозначающая ударный гласный?', topic: 'Орфоэпия', options: ['звонИт', 'красИвее', 'щавЕль', 'тортЫ'], correct: 0 },
      { text: 'В каком слове на месте пропуска пишется НН?', topic: 'Орфография', options: ['ветре..ый день', 'кова..ый сундук', 'нежда..ый гость', 'плетё..ая корзина'], correct: 2 },
      { text: 'Укажите предложение с грамматической ошибкой.', topic: 'Грамматика', options: ['Те, кто пришёл на встречу, получили подарки.', 'Мы спросили, что можно ли перенести экзамен.', 'Дождь лил не переставая.', 'Он сделал так же, как и я.'], correct: 1 },
      { text: 'В каком варианте ответа правильно указаны все цифры, на месте которых пишется И?', topic: 'Правописание', options: ['Н(1)сколько н(2) при каких условиях н(3) пришлось пожалеть.', '1, 2', '2, 3', '1, 2, 3', '1'], correct: 0 },
      { text: 'Какое слово является паронимом к слову «эффективный»?', topic: 'Лексика', options: ['эффектный', 'действенный', 'реальный', 'настоящий'], correct: 1 },
      { text: 'В каком предложении оба выделенных слова пишутся слитно?', topic: 'Слитное написание', options: ['(За)тем мы повернули (в)лево.', '(В)виду болезни он (не)пришёл.', '(Не)смотря на усталость, (в)продолжение часа мы шли.', '(В)низу горы (по)прежнему шумел ручей.'], correct: 0 },
      { text: 'Укажите правильную характеристику предложения.', topic: 'Синтаксис', options: ['Сложное с бессоюзной и союзной связью', 'Сложноподчинённое', 'Сложносочинённое', 'Простое осложнённое'], correct: 1 }
    ],
    physics: [
      { text: 'Тело движется равномерно по окружности. Куда направлено ускорение?', topic: 'Механика', options: ['По касательной к траектории', 'К центру окружности', 'От центра', 'По направлению скорости'], correct: 1 },
      { text: 'Чему равна работа силы тяжести при подъёме тела массой 2 кг на высоту 5 м?', topic: 'Работа и энергия', options: ['10 Дж', '100 Дж', '50 Дж', '0 Дж'], correct: 1 },
      { text: 'Как изменится сила кулоновского взаимодействия двух точечных зарядов при увеличении расстояния между ними в 2 раза?', topic: 'Электростатика', options: ['Увеличится в 2 раза', 'Уменьшится в 2 раза', 'Уменьшится в 4 раза', 'Увеличится в 4 раза'], correct: 2 },
      { text: 'Удельное сопротивление проводника зависит от:', topic: 'Постоянный ток', options: ['только от материала', 'от материала и длины', 'от материала и площади сечения', 'от материала, длины и площади'], correct: 0 },
      { text: 'При каком процессе внутренняя энергия идеального газа не меняется?', topic: 'МКТ и термодинамика', options: ['Изохорном нагревании', 'Изотермическом расширении', 'Адиабатном сжатии', 'Изобарном нагревании'], correct: 1 },
      { text: 'Период колебаний математического маятника равен 2 с. Чему равна частота?', topic: 'Колебания', options: ['0,5 Гц', '1 Гц', '2 Гц', '4 Гц'], correct: 0 },
      { text: 'Луч света переходит из воды в воздух. Угол преломления:', topic: 'Оптика', options: ['равен углу падения', 'меньше угла падения', 'больше угла падения', 'может быть любым'], correct: 2 }
    ],
    chemistry: [
      { text: 'Какой заряд имеет ядро атома углерода?', topic: 'Строение атома', options: ['+6', '+12', '0', '−6'], correct: 0 },
      { text: 'Ковалентная неполярная связь в молекуле:', topic: 'Химическая связь', options: ['HCl', 'O₂', 'H₂O', 'NH₃'], correct: 1 },
      { text: 'Оксид какого элемента является кислотным?', topic: 'Оксиды', options: ['Натрия', 'Кальция', 'Серы', 'Магния'], correct: 2 },
      { text: 'Реакция нейтрализации — это взаимодействие:', topic: 'Классы веществ', options: ['кислоты и основания', 'двух кислот', 'основания и соли', 'двух оксидов'], correct: 0 },
      { text: 'Какой газ выделяется при действии кислоты на карбонат?', topic: 'Химические реакции', options: ['Водород', 'Кислород', 'Углекислый газ', 'Аммиак'], correct: 2 },
      { text: 'Валентность азота в аммиаке NH₃:', topic: 'Валентность', options: ['1', '2', '3', '4'], correct: 2 },
      { text: 'Органическое вещество, в котором есть функциональная группа −OH:', topic: 'Органическая химия', options: ['Альдегид', 'Спирт', 'Кетон', 'Карбоновая кислота'], correct: 1 }
    ],
    social: [
      { text: 'К признакам общества как системы относится:', topic: 'Общество', options: ['независимость от природы', 'наличие подсистем', 'отсутствие изменений', 'закрытость'], correct: 1 },
      { text: 'Верны ли суждения: А) Истина — соответствие знания действительности. Б) Истина относительна и абсолютна.', topic: 'Познание', options: ['верно только А', 'верно только Б', 'верны оба', 'оба неверны'], correct: 2 },
      { text: 'К экономическим благам относится:', topic: 'Экономика', options: ['солнечный свет', 'воздух', 'образование', 'дождь'], correct: 2 },
      { text: 'Политический режим, при котором власть сосредоточена в руках одного человека:', topic: 'Политика', options: ['демократия', 'республика', 'авторитаризм', 'федерация'], correct: 2 },
      { text: 'Норма права в отличие от нормы морали:', topic: 'Право', options: ['опирается на совесть', 'охраняется государством', 'передаётся традицией', 'связана с религией'], correct: 1 },
      { text: 'Социальная стратификация — это:', topic: 'Социальная сфера', options: ['изменение статуса', 'деление общества на слои', 'социальная мобильность', 'социализация'], correct: 1 },
      { text: 'К духовной сфере общества относится:', topic: 'Культура', options: ['производство', 'государство', 'наука', 'классы'], correct: 2 }
    ],
    history: [
      { text: 'Кто из князей получил прозвище за бережливость?', topic: 'Древняя Русь', options: ['Владимир Мономах', 'Ярослав Мудрый', 'Иван Калита', 'Дмитрий Донской'], correct: 2 },
      { text: 'Свод законов «Русская Правда» связан с именем:', topic: 'Древняя Русь', options: ['Олега', 'Игоря', 'Ярослава Мудрого', 'Владимира'], correct: 2 },
      { text: 'Куликовская битва произошла в:', topic: 'Средневековье', options: ['1223 г.', '1240 г.', '1380 г.', '1480 г.'], correct: 2 },
      { text: 'Пётр I провёл реформу:', topic: 'Россия в XVIII в.', options: ['отмены крепостного права', 'создания коллегий', 'земства', 'судебную 1864 г.'], correct: 1 },
      { text: 'Отечественная война 1812 года началась:', topic: 'XIX век', options: ['в мае', 'в июне', 'в сентябре', 'в декабре'], correct: 1 },
      { text: 'Кто возглавил Временное правительство после Февральской революции?', topic: 'XX век', options: ['Ленин', 'Керенский', 'Корнилов', 'Николай II'], correct: 1 },
      { text: 'Распад СССР произошёл в:', topic: 'Советский период', options: ['1985 г.', '1990 г.', '1991 г.', '1993 г.'], correct: 2 }
    ],
    informatics: [
      { text: 'Сколько бит в одном байте?', topic: 'Информация', options: ['4', '8', '16', '10'], correct: 1 },
      { text: 'Система счисления, в которой 7 + 1 = 10:', topic: 'Системы счисления', options: ['двоичная', 'восьмеричная', 'десятичная', 'шестнадцатеричная'], correct: 1 },
      { text: 'Алгоритм с ветвлением — это:', topic: 'Алгоритмы', options: ['линейный', 'с условием', 'циклический', 'вспомогательный'], correct: 1 },
      { text: 'Что выведет программа? a=5; b=10; a,b = b,a; print(a,b)', topic: 'Программирование', options: ['5 10', '10 5', '5 5', '10 10'], correct: 1 },
      { text: 'Структура данных LIFO — это:', topic: 'Структуры данных', options: ['очередь', 'стек', 'дерево', 'список'], correct: 1 },
      { text: 'Сетевой протокол для передачи гипертекста:', topic: 'Сети', options: ['FTP', 'HTTP', 'SMTP', 'TCP'], correct: 1 },
      { text: 'Команда в Linux для просмотра содержимого каталога:', topic: 'ОС', options: ['cd', 'ls', 'mkdir', 'rm'], correct: 1 }
    ],
    biology: [
      { text: 'Органоид, в котором происходит синтез АТФ:', topic: 'Клетка', options: ['рибосома', 'митохондрия', 'ядро', 'ЭПС'], correct: 1 },
      { text: 'Деление клетки, при котором дочерние клетки получают гаплоидный набор хромосом:', topic: 'Размножение', options: ['митоз', 'мейоз', 'амитоз', 'почкование'], correct: 1 },
      { text: 'Фотосинтез происходит в:', topic: 'Обмен веществ', options: ['митохондриях', 'хлоропластах', 'рибосомах', 'вакуолях'], correct: 1 },
      { text: 'Кровь какой группы можно переливать всем реципиентам (универсальный донор)?', topic: 'Генетика', options: ['I', 'II', 'III', 'IV'], correct: 0 },
      { text: 'Орган дыхания у рыб:', topic: 'Зоология', options: ['лёгкие', 'жабры', 'трахеи', 'кожа'], correct: 1 },
      { text: 'Витамин, недостаток которого вызывает цингу:', topic: 'Человек', options: ['A', 'B₁', 'C', 'D'], correct: 2 },
      { text: 'Экологическая пирамида отражает:', topic: 'Экология', options: ['численность видов', 'поток энергии по цепям питания', 'разнообразие', 'биомассу'], correct: 1 }
    ],
    literature: [
      { text: 'Кто автор «Слова о полку Игореве»?', topic: 'Древняя литература', options: ['Нестор', 'Мономах', 'летописец', 'автор неизвестен'], correct: 3 },
      { text: 'Жанр «Горя от ума» А. С. Грибоедова:', topic: 'Драма', options: ['трагедия', 'комедия', 'драма', 'трагикомедия'], correct: 1 },
      { text: 'Кто написал «Мёртвые души»?', topic: 'XIX век', options: ['Толстой', 'Достоевский', 'Гоголь', 'Тургенев'], correct: 2 },
      { text: 'Стихотворение «Парус» принадлежит:', topic: 'Лермонтов', options: ['Пушкину', 'Лермонтову', 'Тютчеву', 'Некрасову'], correct: 1 },
      { text: 'Какой приём использован: «Море смеялось»?', topic: 'Выразительные средства', options: ['сравнение', 'олицетворение', 'метафора', 'эпитет'], correct: 1 },
      { text: 'Роман «Война и мир» — это произведение:', topic: 'Эпос', options: ['лирики', 'драмы', 'эпоса', 'лиро-эпики'], correct: 2 },
      { text: 'Кто из поэтов Серебряного века — акмеист?', topic: 'XX век', options: ['Маяковский', 'Есенин', 'Ахматова', 'Блок'], correct: 2 }
    ],
    english: [
      { text: 'Choose the correct form: She ___ to school every day.', topic: 'Present Simple', options: ['go', 'goes', 'going', 'gone'], correct: 1 },
      { text: 'I have ___ finished my homework.', topic: 'Present Perfect', options: ['yet', 'already', 'since', 'for'], correct: 1 },
      { text: 'If I ___ rich, I would travel the world.', topic: 'Conditionals', options: ['am', 'was', 'were', 'be'], correct: 2 },
      { text: 'The book ___ by my friend yesterday.', topic: 'Passive Voice', options: ['was given', 'gave', 'is given', 'has given'], correct: 0 },
      { text: 'Choose the correct article: ___ sun is shining.', topic: 'Articles', options: ['a', 'an', 'the', '—'], correct: 2 },
      { text: 'He is ___ than his brother.', topic: 'Comparatives', options: ['tall', 'taller', 'tallest', 'more tall'], correct: 1 },
      { text: 'I look forward to ___ from you.', topic: 'Gerund/Infinitive', options: ['hear', 'hearing', 'heard', 'hears'], correct: 1 }
    ]
  };

  var questions = [];
  var currentSubjectName = '';
  var currentIndex = 0;
  var answers = [];
  var topicResults = {};
  var feedbackTimeout = null;

  var subjectPicker = document.getElementById('subjectPicker');
  var subjectGrid = document.getElementById('subjectGrid');
  var quizWrap = document.getElementById('quizWrap');
  var questionCard = document.getElementById('questionCard');
  var questionText = document.getElementById('questionText');
  var quizOptions = document.getElementById('quizOptions');
  var currentQEl = document.getElementById('currentQ');
  var quizProgressBar = document.getElementById('quizProgressBar');
  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var diagnosticsResult = document.getElementById('diagnosticsResult');
  var topicRows = document.getElementById('topicRows');

  function renderSubjectPicker() {
    if (!subjectGrid) return;
    subjectGrid.innerHTML = '';
    SUBJECTS.forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'diagnostics-subject-btn pulse-on-click';
      btn.textContent = s.name;
      btn.dataset.subjectId = s.id;
      btn.addEventListener('click', function () { startQuiz(s.id, s.name); });
      subjectGrid.appendChild(btn);
    });
  }

  function startQuiz(subjectId, subjectName) {
    var test = TESTS[subjectId];
    if (!test || !test.length) return;
    questions = test.slice();
    currentSubjectName = subjectName;
    currentIndex = 0;
    answers = [];
    if (subjectPicker) subjectPicker.style.display = 'none';
    if (quizWrap) quizWrap.style.display = 'block';
    if (diagnosticsResult) {
      diagnosticsResult.classList.remove('visible');
      diagnosticsResult.style.display = 'none';
    }
    renderQuestion();
  }

  function renderQuestion() {
    if (feedbackTimeout) clearTimeout(feedbackTimeout);
    feedbackTimeout = null;
    if (quizOptions) {
      quizOptions.querySelectorAll('label').forEach(function (l) { l.classList.remove('feedback-correct', 'feedback-incorrect'); });
      quizOptions.querySelectorAll('input').forEach(function (input) { input.disabled = false; });
    }
    if (btnNext) btnNext.disabled = false;
    if (!questions.length) return;
    var q = questions[currentIndex];
    questionText.textContent = q.text;
    currentQEl.textContent = currentIndex + 1;
    quizProgressBar.style.width = ((currentIndex + 1) / questions.length * 100) + '%';

    quizOptions.innerHTML = '';
    q.options.forEach(function (opt, i) {
      var li = document.createElement('li');
      var label = document.createElement('label');
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'quiz';
      input.value = i;
      var span = document.createElement('span');
      span.className = 'option-text';
      span.textContent = opt;
      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      quizOptions.appendChild(li);
    });

    btnPrev.disabled = currentIndex === 0;
    btnNext.textContent = currentIndex === questions.length - 1 ? 'Узнать результат' : 'Далее';
  }

  function getSelectedAnswer() {
    var checked = document.querySelector('#quizOptions input[name="quiz"]:checked');
    return checked ? parseInt(checked.value, 10) : -1;
  }

  function collectTopicStats() {
    topicResults = {};
    questions.forEach(function (q, i) {
      var t = q.topic;
      if (!topicResults[t]) topicResults[t] = { right: 0, total: 0 };
      topicResults[t].total += 1;
      if (answers[i]) topicResults[t].right += 1;
    });
  }

  function renderResult() {
    collectTopicStats();
    var html = '';
    function statusText(pct) {
      if (pct >= 80) return 'Хорошо';
      if (pct >= 50) return 'Средне';
      return 'Провал';
    }
    Object.keys(topicResults).sort().forEach(function (topic) {
      var r = topicResults[topic];
      var pct = Math.round((r.right / r.total) * 100);
      var errPct = 100 - pct;
      var barClass = pct >= 80 ? 'bar-ok' : pct >= 50 ? 'bar-mid' : 'bar-fail';
      var bars = ['<span class="' + barClass + '"></span>', '<span class="' + barClass + '"></span>', '<span class="' + barClass + '"></span>', '<span class="' + barClass + '"></span>', '<span class="' + barClass + '"></span>'];
      html += '<div class="topic-row">' +
        '<span class="topic-name">' + topic + '</span>' +
        '<span class="topic-bars">' + bars.join('') + '</span>' +
        '<span class="topic-status">' + errPct + '% ошибок — «' + statusText(pct) + '»</span>' +
        '</div>';
    });
    topicRows.innerHTML = html;
    if (quizWrap) quizWrap.style.display = 'none';
    if (diagnosticsResult) {
      diagnosticsResult.style.display = 'block';
      diagnosticsResult.classList.add('visible');
      var h3 = diagnosticsResult.querySelector('h3');
      if (h3) h3.textContent = 'Ваши слабые места по предмету «' + currentSubjectName + '»:';
      diagnosticsResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function backToSubjectPicker() {
    if (subjectPicker) subjectPicker.style.display = 'block';
    if (quizWrap) quizWrap.style.display = 'none';
    if (diagnosticsResult) {
      diagnosticsResult.classList.remove('visible');
      diagnosticsResult.style.display = 'none';
    }
  }

  var btnAnotherSubject = document.getElementById('btnAnotherSubject');
  if (btnAnotherSubject) btnAnotherSubject.addEventListener('click', backToSubjectPicker);

  function goNext() {
    var selected = getSelectedAnswer();
    if (selected < 0) {
      alert('Выберите ответ');
      return;
    }
    var q = questions[currentIndex];
    var isCorrect = selected === q.correct;
    answers[currentIndex] = isCorrect ? 1 : 0;

    if (feedbackTimeout) clearTimeout(feedbackTimeout);
    quizOptions.querySelectorAll('label').forEach(function (l) { l.classList.remove('feedback-correct', 'feedback-incorrect'); });
    var selectedLabel = document.querySelector('#quizOptions input[name="quiz"]:checked');
    if (selectedLabel && selectedLabel.closest('label')) {
      selectedLabel.closest('label').classList.add(isCorrect ? 'feedback-correct' : 'feedback-incorrect');
    }
    quizOptions.querySelectorAll('input').forEach(function (input) { input.disabled = true; });
    btnNext.disabled = true;

    feedbackTimeout = setTimeout(function () {
      btnNext.disabled = false;
      if (currentIndex < questions.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        renderResult();
      }
      feedbackTimeout = null;
    }, 1400);
  }

  function goPrev() {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  }

  if (btnNext) btnNext.addEventListener('click', goNext);
  if (btnPrev) btnPrev.addEventListener('click', goPrev);

  renderSubjectPicker();
})();
