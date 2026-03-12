(function () {
  'use strict';

  var subjectNames = {
    physics: 'Физика',
    informatics: 'Информатика',
    social: 'Обществознание',
    history: 'История',
    biology: 'Биология',
    chemistry: 'Химия',
    literature: 'Литература',
    english: 'Английский'
  };

  var cities = [
    { id: 'moscow', name: 'Москва' },
    { id: 'spb', name: 'Санкт-Петербург' },
    { id: 'nsk', name: 'Новосибирск' },
    { id: 'ekb', name: 'Екатеринбург' },
    { id: 'kzn', name: 'Казань' },
    { id: 'nn', name: 'Нижний Новгород' },
    { id: 'chel', name: 'Челябинск' },
    { id: 'samara', name: 'Самара' },
    { id: 'rostov', name: 'Ростов-на-Дону' },
    { id: 'ufa', name: 'Уфа' },
    { id: 'krasn', name: 'Красноярск' },
    { id: 'voronezh', name: 'Воронеж' },
    { id: 'perm', name: 'Пермь' },
    { id: 'volgograd', name: 'Волгоград' },
    { id: 'krasnodar', name: 'Краснодар' },
    { id: 'saratov', name: 'Саратов' },
    { id: 'tumen', name: 'Тюмень' },
    { id: 'tolyatti', name: 'Тольятти' },
    { id: 'izhevsk', name: 'Ижевск' },
    { id: 'barnaul', name: 'Барнаул' }
  ];

  function spec(name, pass) { return { name: name, pass: pass }; }
  function vuz(name, specs) { return { name: name, specs: specs }; }

  var cityData = {
    moscow: [
      vuz('МГУ', [spec('Прикладная математика', 88), spec('Механика', 85), spec('Филология', 92), spec('Юриспруденция', 90), spec('Экономика', 91)]),
      vuz('ВШЭ', [spec('Экономика', 94), spec('Право', 91), spec('Программирование', 89), spec('Социология', 87)]),
      vuz('МФТИ', [spec('Прикладные математика и физика', 95), spec('Информатика', 92), spec('Биотехнологии', 88)]),
      vuz('МГТУ им. Баумана', [spec('Информатика и ВТ', 86), spec('Робототехника', 88), spec('Авиастроение', 85)]),
      vuz('РАНХиГС', [spec('Госуправление', 87), spec('Экономика', 85), spec('Юриспруденция', 86)]),
      vuz('МИФИ', [spec('Ядерная физика', 90), spec('Информационная безопасность', 88)]),
      vuz('РЭУ им. Плеханова', [spec('Экономика', 82), spec('Менеджмент', 80), spec('Торговое дело', 78)])
    ],
    spb: [
      vuz('СПбГУ', [spec('Математика', 87), spec('Программная инженерия', 90), spec('Юриспруденция', 88), spec('Медицина', 92)]),
      vuz('ИТМО', [spec('Программирование', 91), spec('Фотоника', 88), spec('Информационная безопасность', 87)]),
      vuz('СПбПУ', [spec('Машиностроение', 82), spec('Энергетика', 80), spec('Информатика', 85)]),
      vuz('ГЭТУ (ЛЭТИ)', [spec('Радиотехника', 81), spec('Инфокоммуникации', 83)]),
      vuz('СПбГУП', [spec('Реклама и связи с общественностью', 75), spec('Журналистика', 78)])
    ],
    nsk: [
      vuz('НГУ', [spec('Математика', 85), spec('Физика', 86), spec('Химия', 84), spec('Информатика', 87)]),
      vuz('НГТУ', [spec('Приборостроение', 78), spec('Информатика', 80), spec('Энергетика', 76)]),
      vuz('НГУЭУ', [spec('Экономика', 75), spec('Менеджмент', 74)]),
      vuz('НГМУ', [spec('Лечебное дело', 88), spec('Педиатрия', 86)]),
      vuz('СибГУТИ', [spec('Инфокоммуникации', 77), spec('Радиотехника', 76)])
    ],
    ekb: [
      vuz('УрФУ', [spec('Прикладная математика', 82), spec('Механика', 80), spec('Экономика', 79), spec('Юриспруденция', 81)]),
      vuz('УГТУ-УПИ', [spec('Нефтегазовое дело', 78), spec('Энергетика', 77), spec('Машиностроение', 76)]),
      vuz('УрГЭУ', [spec('Экономика', 74), spec('Менеджмент', 73)]),
      vuz('УГМУ', [spec('Лечебное дело', 85), spec('Стоматология', 84)]),
      vuz('УрГПУ', [spec('Педагогика', 72), spec('Психология', 74)])
    ],
    kzn: [
      vuz('КФУ', [spec('Математика', 83), spec('Химия', 84), spec('Юриспруденция', 82), spec('Медицина', 86)]),
      vuz('КНИТУ-КАИ', [spec('Авиастроение', 79), spec('Двигатели летательных аппаратов', 78)]),
      vuz('КГЭУ', [spec('Электроэнергетика', 76), spec('Теплоэнергетика', 75)]),
      vuz('КГМУ', [spec('Лечебное дело', 84), spec('Педиатрия', 82)]),
      vuz('КГАСУ', [spec('Архитектура', 80), spec('Строительство', 77)])
    ],
    nn: [
      vuz('ННГУ им. Лобачевского', [spec('Математика', 81), spec('Информатика', 82), spec('Радиофизика', 80)]),
      vuz('НГТУ им. Алексеева', [spec('Машиностроение', 76), spec('Автомобили', 77)]),
      vuz('ННГАСУ', [spec('Строительство', 75), spec('Архитектура', 78)]),
      vuz('ВГУВТ', [spec('Судовождение', 74), spec('Эксплуатация судов', 73)]),
      vuz('НИУ РАНХиГС (филиал)', [spec('Госуправление', 76), spec('Экономика', 74)])
    ],
    chel: [
      vuz('ЮУрГУ', [spec('Машиностроение', 77), spec('Металлургия', 76), spec('Информатика', 79)]),
      vuz('ЧелГУ', [spec('Юриспруденция', 78), spec('Экономика', 76), spec('Журналистика', 74)]),
      vuz('ЧГМА', [spec('Лечебное дело', 82), spec('Педиатрия', 80)]),
      vuz('ЮУрГГПУ', [spec('Педагогика', 72), spec('Психология', 73)])
    ],
    samara: [
      vuz('Самарский университет', [spec('Авиастроение', 80), spec('Ракетные комплексы', 81), spec('Информатика', 79)]),
      vuz('СГЭУ', [spec('Экономика', 75), spec('Менеджмент', 74)]),
      vuz('СамГМУ', [spec('Лечебное дело', 84), spec('Педиатрия', 82)]),
      vuz('СГТУ', [spec('Нефтегазовое дело', 76), spec('Химическая технология', 77)]),
      vuz('ПГУТИ', [spec('Инфокоммуникации', 75), spec('Радиотехника', 74)])
    ],
    rostov: [
      vuz('ЮФУ', [spec('Математика', 79), spec('Юриспруденция', 81), spec('Экономика', 78), spec('Журналистика', 77)]),
      vuz('ДГТУ', [spec('Машиностроение', 75), spec('Строительство', 74)]),
      vuz('РостГМУ', [spec('Лечебное дело', 83), spec('Педиатрия', 81)]),
      vuz('РИНХ', [spec('Экономика', 74), spec('Менеджмент', 73)]),
      vuz('ЮРГПУ', [spec('Педагогика', 71), spec('Психология', 72)])
    ],
    ufa: [
      vuz('БашГУ', [spec('Математика', 77), spec('Химия', 78), spec('Юриспруденция', 76)]),
      vuz('УГНТУ', [spec('Нефтегазовое дело', 79), spec('Химическая технология', 78)]),
      vuz('УГАТУ', [spec('Авиастроение', 78), spec('Двигатели', 77)]),
      vuz('БГМУ', [spec('Лечебное дело', 82), spec('Педиатрия', 80)]),
      vuz('БГПУ', [spec('Педагогика', 72), spec('Психология', 71)])
    ],
    krasn: [
      vuz('СФУ', [spec('Математика', 80), spec('Физика', 79), spec('Информатика', 81), spec('Нефтегазовое дело', 78)]),
      vuz('СибГУ им. Решетнёва', [spec('Космические аппараты', 77), spec('Информатика', 76)]),
      vuz('КрасГМУ', [spec('Лечебное дело', 83), spec('Педиатрия', 81)]),
      vuz('СибГАУ', [spec('Самолётостроение', 76), spec('Экономика', 74)]),
      vuz('КГПУ', [spec('Педагогика', 71), spec('Психология', 72)])
    ],
    voronezh: [
      vuz('ВГУ', [spec('Математика', 78), spec('Юриспруденция', 79), spec('Фармация', 80)]),
      vuz('ВГТУ', [spec('Машиностроение', 75), spec('Радиотехника', 76)]),
      vuz('ВГАСУ', [spec('Строительство', 74), spec('Архитектура', 76)]),
      vuz('ВГМУ', [spec('Лечебное дело', 82), spec('Педиатрия', 80)]),
      vuz('ВГПУ', [spec('Педагогика', 71), spec('Психология', 72)])
    ],
    perm: [
      vuz('ПГНИУ', [spec('Математика', 78), spec('Химия', 79), spec('Юриспруденция', 77)]),
      vuz('ПНИПУ', [spec('Нефтегазовое дело', 77), spec('Машиностроение', 76), spec('Химическая технология', 78)]),
      vuz('ПГМУ', [spec('Лечебное дело', 82), spec('Педиатрия', 80)]),
      vuz('ПГФА', [spec('Фармация', 79), spec('Химия', 78)]),
      vuz('ПГПУ', [spec('Педагогика', 71), spec('Психология', 72)])
    ],
    volgograd: [
      vuz('ВолГУ', [spec('Математика', 76), spec('Юриспруденция', 77), spec('Экономика', 75)]),
      vuz('ВолгГТУ', [spec('Химическая технология', 76), spec('Машиностроение', 75)]),
      vuz('ВолГМУ', [spec('Лечебное дело', 81), spec('Педиатрия', 79)]),
      vuz('ВГСПУ', [spec('Педагогика', 72), spec('Психология', 71)]),
      vuz('ВолГАУ', [spec('Агрономия', 70), spec('Ветеринария', 73)])
    ],
    krasnodar: [
      vuz('КубГУ', [spec('Математика', 77), spec('Юриспруденция', 78), spec('Экономика', 76)]),
      vuz('КубГАУ', [spec('Агрономия', 74), spec('Ветеринария', 76), spec('Садоводство', 73)]),
      vuz('КубГМУ', [spec('Лечебное дело', 81), spec('Педиатрия', 79)]),
      vuz('КубГТУ', [spec('Пищевые технологии', 75), spec('Строительство', 74)]),
      vuz('КГУФК', [spec('Физкультура и спорт', 72), spec('Туризм', 71)])
    ],
    saratov: [
      vuz('СГУ', [spec('Математика', 78), spec('Юриспруденция', 77), spec('Химия', 79)]),
      vuz('СГТУ', [spec('Машиностроение', 75), spec('Энергетика', 76)]),
      vuz('СГМУ', [spec('Лечебное дело', 82), spec('Педиатрия', 80)]),
      vuz('СГЮА', [spec('Юриспруденция', 80), spec('Право', 79)]),
      vuz('СГАУ', [spec('Агрономия', 73), spec('Ветеринария', 74)])
    ],
    tumen: [
      vuz('ТюмГУ', [spec('Математика', 77), spec('Юриспруденция', 78), spec('Экономика', 76)]),
      vuz('ТюмГНУ', [spec('Нефтегазовое дело', 80), spec('Геология', 79)]),
      vuz('ТюмГМУ', [spec('Лечебное дело', 81), spec('Педиатрия', 79)]),
      vuz('ТИУ', [spec('Строительство', 75), spec('Нефтегазовое дело', 78)]),
      vuz('ТюмГСХА', [spec('Агрономия', 72), spec('Ветеринария', 74)])
    ],
    tolyatti: [
      vuz('ТГУ', [spec('Математика', 74), spec('Информатика', 75), spec('Педагогика', 72)]),
      vuz('ТГУ (инженерный)', [spec('Машиностроение', 76), spec('Химическая технология', 75)]),
      vuz('ПВГУС', [spec('Экономика', 73), spec('Менеджмент', 72)]),
      vuz('Тольяттинский медколледж', [spec('Сестринское дело', 70)])
    ],
    izhevsk: [
      vuz('УдГУ', [spec('Математика', 76), spec('Юриспруденция', 75), spec('История', 74)]),
      vuz('ИжГТУ', [spec('Машиностроение', 77), spec('Оружие и системы вооружения', 78)]),
      vuz('ИжГСХА', [spec('Агрономия', 71), spec('Ветеринария', 73)]),
      vuz('ИГМА', [spec('Лечебное дело', 80), spec('Педиатрия', 78)]),
      vuz('ГГПИ', [spec('Педагогика', 70), spec('Психология', 71)])
    ],
    barnaul: [
      vuz('АлтГУ', [spec('Математика', 76), spec('Юриспруденция', 75), spec('Химия', 77)]),
      vuz('АлтГТУ', [spec('Машиностроение', 74), spec('Строительство', 73)]),
      vuz('АГМУ', [spec('Лечебное дело', 81), spec('Педиатрия', 79)]),
      vuz('АГАУ', [spec('Агрономия', 72), spec('Ветеринария', 74)]),
      vuz('АлГПУ', [spec('Педагогика', 70), spec('Психология', 71)])
    ]
  };

  var sliderRussian = document.getElementById('sliderRussian');
  var sliderMath = document.getElementById('sliderMath');
  var sliderSubject = document.getElementById('sliderSubject');
  var subjectSelect = document.getElementById('subjectSelect');
  var valRussian = document.getElementById('valRussian');
  var valMath = document.getElementById('valMath');
  var valSubject = document.getElementById('valSubject');
  var labelSubject = document.getElementById('labelSubject');
  var calcBtn = document.getElementById('calcBtn');
  var calcResultCard = document.getElementById('calcResultCard');
  var resultRussian = document.getElementById('resultRussian');
  var resultMath = document.getElementById('resultMath');
  var resultSubject = document.getElementById('resultSubject');
  var resultSubjectLabel = document.getElementById('resultSubjectLabel');
  var resultTotal = document.getElementById('resultTotal');
  var progressBar = document.getElementById('progressBar');
  var citySelect = document.getElementById('citySelect');
  var vuzSelect = document.getElementById('vuzSelect');
  var specSelect = document.getElementById('specSelect');
  var vuzResult = document.getElementById('vuzResult');
  var calcDonut = document.getElementById('calcDonut');
  var calcDonutAvg = document.getElementById('calcDonutAvg');

  function updateViz() {
    if (!calcDonut || !calcDonutAvg) return;
    var rus = parseInt(sliderRussian && sliderRussian.value, 10) || 0;
    var math = parseInt(sliderMath && sliderMath.value, 10) || 0;
    var sub = parseInt(sliderSubject && sliderSubject.value, 10) || 0;
    var sum = rus + math + sub;
    var avg = sum === 0 ? 0 : Math.round(sum / 3);
    calcDonutAvg.textContent = avg;
    var total = sum || 1;
    var d1 = (rus / total) * 360;
    var d2 = ((rus + math) / total) * 360;
    calcDonut.style.setProperty('--calc-rus', d1 + 'deg');
    calcDonut.style.setProperty('--calc-math', d2 + 'deg');
  }

  function updateSliderLabel(slider, labelEl) {
    if (labelEl) labelEl.textContent = slider.value;
  }

  if (sliderRussian && valRussian) {
    sliderRussian.addEventListener('input', function () {
      updateSliderLabel(sliderRussian, valRussian);
      updateViz();
    });
    valRussian.textContent = sliderRussian.value;
  }
  if (sliderMath && valMath) {
    sliderMath.addEventListener('input', function () {
      updateSliderLabel(sliderMath, valMath);
      updateViz();
    });
    valMath.textContent = sliderMath.value;
  }
  if (sliderSubject && valSubject) {
    sliderSubject.addEventListener('input', function () {
      updateSliderLabel(sliderSubject, valSubject);
      updateViz();
    });
    valSubject.textContent = sliderSubject.value;
  }
  updateViz();

  if (subjectSelect && labelSubject) {
    subjectSelect.addEventListener('change', function () {
      labelSubject.textContent = subjectNames[subjectSelect.value] || subjectSelect.value;
    });
  }

  function forecastScore(current) {
    var add = 8 + Math.floor(Math.random() * 8);
    return Math.min(100, parseInt(current, 10) + add);
  }

  var lastForecast = { rus: 0, math: 0, sub: 0 };

  if (calcBtn && calcResultCard) {
    calcBtn.addEventListener('click', function () {
      var rus = parseInt(sliderRussian.value, 10);
      var math = parseInt(sliderMath.value, 10);
      var sub = parseInt(sliderSubject.value, 10);

      lastForecast.rus = forecastScore(rus);
      lastForecast.math = forecastScore(math);
      lastForecast.sub = forecastScore(sub);

      resultRussian.textContent = lastForecast.rus + ' (+' + (lastForecast.rus - rus) + ' к текущему)';
      resultMath.textContent = lastForecast.math + ' (+' + (lastForecast.math - math) + ' к текущему)';
      resultSubjectLabel.textContent = subjectNames[subjectSelect.value] || 'Предмет';
      resultSubject.textContent = lastForecast.sub + ' (+' + (lastForecast.sub - sub) + ' к текущему)';

      var avg = Math.round((lastForecast.rus + lastForecast.math + lastForecast.sub) / 3);
      resultTotal.textContent = 'Средний балл: ' + avg;

      var pct = Math.min(100, Math.round((avg / 100) * 100));
      progressBar.style.width = pct + '%';

      calcResultCard.classList.add('visible');
      calcResultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (citySelect) {
    cities.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      citySelect.appendChild(opt);
    });
  }

  if (citySelect && vuzSelect) {
    citySelect.addEventListener('change', function () {
      var cityId = citySelect.value;
      specSelect.innerHTML = '<option value="">— Сначала выбери вуз —</option>';
      specSelect.disabled = true;
      vuzResult.classList.remove('visible');
      vuzSelect.innerHTML = '<option value="">— Выбери вуз —</option>';
      vuzSelect.disabled = !cityId;
      if (!cityId) return;
      var vuzes = cityData[cityId];
      if (vuzes) {
        vuzes.forEach(function (v, i) {
          var opt = document.createElement('option');
          opt.value = i;
          opt.textContent = v.name;
          vuzSelect.appendChild(opt);
        });
      }
    });
  }

  if (vuzSelect && specSelect) {
    vuzSelect.addEventListener('change', function () {
      var cityId = citySelect && citySelect.value;
      var vuzIndex = vuzSelect.value;
      specSelect.innerHTML = '<option value="">— Выбери специальность —</option>';
      specSelect.disabled = true;
      vuzResult.classList.remove('visible');
      if (!cityId || vuzIndex === '') return;
      var vuzes = cityData[cityId];
      if (!vuzes || !vuzes[parseInt(vuzIndex, 10)]) return;
      var specs = vuzes[parseInt(vuzIndex, 10)].specs;
      specs.forEach(function (s, i) {
        var opt = document.createElement('option');
        opt.value = i;
        opt.textContent = s.name;
        opt.dataset.pass = s.pass;
        specSelect.appendChild(opt);
      });
      specSelect.disabled = false;
    });
  }

  if (specSelect && vuzResult) {
    specSelect.addEventListener('change', function () {
      var opt = specSelect.options[specSelect.selectedIndex];
      if (!opt || opt.value === '') {
        vuzResult.classList.remove('visible');
        return;
      }
      var pass = parseInt(opt.dataset.pass, 10);
      var total = lastForecast.rus + lastForecast.math + lastForecast.sub;
      if (total === 0) {
        vuzResult.textContent = 'Сначала нажми «Узнать прогноз» выше, чтобы сравнить баллы.';
        vuzResult.classList.add('visible');
        return;
      }
      var avg = Math.round(total / 3);
      var need = pass - avg;
      var text = 'Проходной балл 2025: ' + pass + '. Твой прогноз: ' + avg + '. ';
      if (need <= 0) {
        text += 'Ты в приёме!';
      } else {
        text += 'Тебе нужно всего +' + need + ' балл(ов)!';
      }
      vuzResult.textContent = text;
      vuzResult.classList.add('visible');
    });
  }
})();
