(function () {
  'use strict';

  var DIGITS = /^[0-9]+$/;
  var LETTERS = /^[А-ЯЁA-Z]+$/;
  var MIXED = /^[А-ЯЁA-Z0-9]+$/;

  function createField(fieldEl) {
    var label = fieldEl.getAttribute('data-label');
    var cellsCount = parseInt(fieldEl.getAttribute('data-cells'), 10);
    var type = fieldEl.getAttribute('data-type') || 'mixed';
    var dateMode = fieldEl.getAttribute('data-date');

    if (label) {
      var labelEl = document.createElement('label');
      labelEl.className = 'blank-field-label';
      labelEl.textContent = label;
      fieldEl.appendChild(labelEl);
    }

    var wrap = document.createElement('div');
    wrap.className = 'blank-cells';

    if (dateMode === 'dd-mm-yy') {
      [2, 2, 2].forEach(function (n, i) {
        if (i > 0) {
          var sep = document.createElement('span');
          sep.className = 'blank-sep';
          sep.textContent = '-';
          wrap.appendChild(sep);
        }
        for (var c = 0; c < n; c++) {
          var inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'blank-cell';
          inp.maxLength = 1;
          inp.autocomplete = 'off';
          inp.dataset.type = 'digits';
          wrap.appendChild(inp);
        }
      });
    } else {
      for (var j = 0; j < cellsCount; j++) {
        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'blank-cell';
        input.maxLength = 1;
        input.autocomplete = 'off';
        input.dataset.type = type;
        wrap.appendChild(input);
      }
    }

    fieldEl.appendChild(wrap);

    var hint = fieldEl.getAttribute('data-hint');
    if (hint) {
      var hintEl = document.createElement('span');
      hintEl.className = 'blank-field-hint';
      hintEl.textContent = hint;
      fieldEl.appendChild(hintEl);
    }

    return wrap.querySelectorAll('.blank-cell');
  }

  function getAllCells() {
    var cells = [];
    document.querySelectorAll('.blank-field .blank-cell').forEach(function (c) {
      cells.push(c);
    });
    return cells;
  }

  function nextCell(cell) {
    var list = getAllCells();
    var i = list.indexOf(cell);
    if (i >= 0 && i < list.length - 1) {
      list[i + 1].focus();
    }
  }

  function prevCell(cell) {
    var list = getAllCells();
    var i = list.indexOf(cell);
    if (i > 0) {
      list[i - 1].focus();
    }
  }

  function handleInput(e) {
    var input = e.target;
    if (!input.classList.contains('blank-cell')) return;

    var type = input.dataset.type || 'mixed';
    var v = input.value;

    if (v.length > 1) {
      input.value = v.charAt(0);
      v = input.value;
    }

    if (v.length === 1) {
      var ch = v.toUpperCase();
      if (type === 'digits' && !/\d/.test(ch)) {
        input.value = '';
        return;
      }
      if (type === 'letters' && !/[А-ЯЁA-Z]/i.test(ch)) {
        input.value = '';
        return;
      }
      if (type === 'mixed' && !/[А-ЯЁA-Z0-9]/i.test(ch)) {
        input.value = '';
        return;
      }
      if (type !== 'digits') input.value = ch.toUpperCase();
      nextCell(input);
    }
  }

  function handleKeydown(e) {
    var input = e.target;
    if (!input.classList.contains('blank-cell')) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextCell(input);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevCell(input);
      return;
    }
    if (e.key === 'Backspace' && input.value === '') {
      e.preventDefault();
      prevCell(input);
      return;
    }
  }

  function handlePaste(e) {
    var input = e.target;
    if (!input.classList.contains('blank-cell')) return;

    e.preventDefault();
    var pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\s/g, '');
    var list = getAllCells();
    var start = list.indexOf(input);
    if (start < 0) return;

    var type = input.dataset.type || 'mixed';
    if (type === 'digits') pasted = pasted.replace(/\D/g, '');
    else if (type === 'letters') pasted = pasted.replace(/[^А-ЯЁA-Zа-яёa-z]/gi, '').toUpperCase();
    else pasted = pasted.replace(/[^А-ЯЁA-Zа-яёa-z0-9]/gi, '').toUpperCase();

    for (var i = 0; i < pasted.length && start + i < list.length; i++) {
      list[start + i].value = pasted.charAt(i);
    }
    var nextIdx = Math.min(start + pasted.length, list.length - 1);
    list[nextIdx].focus();
  }

  function initFields() {
    document.querySelectorAll('.blank-field').forEach(function (fieldEl) {
      if (fieldEl.querySelector('.blank-cells')) return;
      var cells = createField(fieldEl);
      [].forEach.call(cells, function (cell) {
        cell.addEventListener('input', handleInput);
        cell.addEventListener('keydown', handleKeydown);
        cell.addEventListener('paste', handlePaste);
      });
    });
  }

  function getFieldValue(fieldEl) {
    var wrap = fieldEl.querySelector('.blank-cells');
    if (!wrap) return '';
    var isDate = fieldEl.classList.contains('blank-field-date');
    if (isDate) {
      var all = [].slice.call(wrap.querySelectorAll('.blank-cell, .blank-sep'));
      var s = '';
      all.forEach(function (node) {
        if (node.classList.contains('blank-sep')) s += node.textContent;
        else s += node.value;
      });
      return s;
    }
    var cells = fieldEl.querySelectorAll('.blank-cell');
    var parts = [];
    [].forEach.call(cells, function (c) { parts.push(c.value); });
    return parts.join('');
  }

  function validateField(fieldEl) {
    var label = fieldEl.getAttribute('data-label');
    var type = fieldEl.getAttribute('data-type') || 'mixed';
    var requiredAttr = fieldEl.getAttribute('data-required');
    var required = requiredAttr === null || requiredAttr === 'true';
    var example = fieldEl.getAttribute('data-example') || '';
    var value = getFieldValue(fieldEl);
    var cells = fieldEl.querySelectorAll('.blank-cell');
    fieldEl.classList.remove('valid', 'error');
    [].forEach.call(cells, function (c) { c.classList.remove('valid', 'error'); });

    if (!value.trim()) {
      if (!required) return { ok: true };
      fieldEl.classList.add('error');
      [].forEach.call(cells, function (c) { c.classList.add('error'); });
      return { ok: false, msg: label + ': поле должно быть заполнено' };
    }

    var ok = false;
    if (type === 'digits') ok = DIGITS.test(value);
    else if (type === 'letters') ok = LETTERS.test(value);
    else if (type === 'mixed') ok = MIXED.test(value);

    if (!ok) {
      fieldEl.classList.remove('valid');
      fieldEl.classList.add('error');
      [].forEach.call(cells, function (c) { c.classList.add('error'); });
      return { ok: false, msg: label + ': недопустимые символы (ожидаются ' + (type === 'digits' ? 'цифры' : type === 'letters' ? 'буквы' : 'буквы или цифры') + ')' };
    }

    if (example) {
      var norm = type === 'digits' ? value : value.toUpperCase();
      if (norm !== example) {
        fieldEl.classList.add('error');
        [].forEach.call(cells, function (c) { c.classList.add('error'); });
        return { ok: false, msg: label + ': для тренировки ожидается значение ' + example };
      }
    }

    fieldEl.classList.remove('error');
    fieldEl.classList.add('valid');
    [].forEach.call(cells, function (c) { c.classList.add('valid'); });
    return { ok: true };
  }

  function validateDateField(fieldEl) {
    var label = fieldEl.getAttribute('data-label');
    var requiredAttr = fieldEl.getAttribute('data-required');
    var required = requiredAttr === null || requiredAttr === 'true';
    var example = fieldEl.getAttribute('data-example') || '';
    var value = getFieldValue(fieldEl).replace(/\s/g, '');
    var cells = fieldEl.querySelectorAll('.blank-cell');
    fieldEl.classList.remove('valid', 'error');
    [].forEach.call(cells, function (c) { c.classList.remove('valid', 'error'); });

    if (!value.replace(/-/g, '').trim()) {
      if (!required) return { ok: true };
      fieldEl.classList.add('error');
      [].forEach.call(cells, function (c) { c.classList.add('error'); });
      return { ok: false, msg: label + ': поле должно быть заполнено' };
    }

    var v = value.replace(/-/g, '');
    if (v.length !== 6 || !DIGITS.test(v)) {
      fieldEl.classList.add('error');
      [].forEach.call(cells, function (c) { c.classList.add('error'); });
      return { ok: false, msg: label + ': введите дату (6 цифр: ДДММГГ)' };
    }
    var parts = [v.slice(0, 2), v.slice(2, 4), v.slice(4, 6)];
    var dd = parseInt(parts[0], 10);
    var mm = parseInt(parts[1], 10);
    var yy = parseInt(parts[2], 10);
    if (isNaN(dd) || isNaN(mm) || isNaN(yy) || dd < 1 || dd > 31 || mm < 1 || mm > 12 || yy < 0 || yy > 99) {
      fieldEl.classList.add('error');
      [].forEach.call(cells, function (c) { c.classList.add('error'); });
      return { ok: false, msg: label + ': некорректная дата' };
    }

    if (example && v !== example) {
      fieldEl.classList.add('error');
      [].forEach.call(cells, function (c) { c.classList.add('error'); });
      return { ok: false, msg: label + ': для тренировки ожидается дата ' + example.slice(0, 2) + '-' + example.slice(2, 4) + '-' + example.slice(4) };
    }

    fieldEl.classList.remove('error');
    fieldEl.classList.add('valid');
    [].forEach.call(cells, function (c) { c.classList.add('valid'); });
    return { ok: true };
  }

  function checkBlanks() {
    var errors = [];
    document.querySelectorAll('.blank-field').forEach(function (fieldEl) {
      if (fieldEl.classList.contains('blank-field-date')) {
        var r = validateDateField(fieldEl);
        if (!r.ok) errors.push(r.msg);
      } else {
        var res = validateField(fieldEl);
        if (!res.ok) errors.push(res.msg);
      }
    });

    var resultEl = document.getElementById('blanksCheckResult');
    if (!resultEl) return;
    resultEl.classList.remove('success', 'error', 'visible');
    if (errors.length === 0) {
      resultEl.className = 'blanks-check-result success visible';
      resultEl.textContent = 'Ошибок нет, ты готов!';
    } else {
      resultEl.className = 'blanks-check-result error visible';
      resultEl.textContent = 'Ошибки: ' + errors.join('; ');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFields);
  } else {
    initFields();
  }

  var checkBlanksBtn = document.getElementById('checkBlanksBtn');
  if (checkBlanksBtn) checkBlanksBtn.addEventListener('click', checkBlanks);

  // Чек-лист сейчас статичный: галочки не переключаются по клику,
  // поэтому обработчики здесь не нужны.
})();
