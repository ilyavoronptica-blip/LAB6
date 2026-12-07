'use strict';

const form      = document.getElementById('comment-form');
const nameInput = document.getElementById('name');
const textInput = document.getElementById('comment');
const errorBox  = document.getElementById('form-error');
const charCount = document.getElementById('char-counter');
const listEl    = document.getElementById('comments-list');
const counterEl = document.getElementById('comments-count');
const emptyHint = document.getElementById('empty-hint');

const LIMITS = {
  nameMin: 2,
  nameMax: 30,
  textMin: 1,
  textMax: 200
};

let comments = [];
let nextId = 1;

function validate(name, text) {
  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) {
    return 'Имя должно содержать от ' + LIMITS.nameMin + ' до ' + LIMITS.nameMax +
           ' символов (сейчас ' + name.length + ').';
  }
  if (text.length < LIMITS.textMin) {
    return 'Комментарий не может быть пустым.';
  }
  if (text.length > LIMITS.textMax) {
    return 'Комментарий должен быть не длиннее ' + LIMITS.textMax +
           ' символов (сейчас ' + text.length + ').';
  }
  return '';
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
}

function clearError() {
  errorBox.textContent = '';
  errorBox.hidden = true;
}

function formatTime(date) {
  return date.toLocaleString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function render() {
  listEl.textContent = '';

  comments.forEach(function (comment, index) {
    const li = document.createElement('li');
    li.className = 'comment';
    li.dataset.id = String(comment.id);

    const header = document.createElement('div');
    header.className = 'comment__header';

    const num = document.createElement('span');
    num.className = 'comment__number';
    num.textContent = '#' + (index + 1);

    const name = document.createElement('span');
    name.className = 'comment__name';
    name.textContent = comment.name;

    const time = document.createElement('time');
    time.className = 'comment__time';
    time.dateTime = comment.iso;
    time.textContent = comment.time;

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'comment__delete';
    delBtn.textContent = 'Удалить';
    delBtn.setAttribute('aria-label', 'Удалить комментарий №' + (index + 1));
    delBtn.addEventListener('click', function () {
      removeComment(comment.id);
    });

    const body = document.createElement('p');
    body.className = 'comment__text';
    body.textContent = comment.text;

    header.append(num, name, time, delBtn);
    li.append(header, body);
    listEl.append(li);
  });

  counterEl.textContent = String(comments.length);
  emptyHint.hidden = comments.length > 0;
}

function removeComment(id) {
  comments = comments.filter(function (c) { return c.id !== id; });
  render();
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  const error = validate(name, text);

  if (error) {
    showError(error);
    return;
  }

  clearError();

  const now = new Date();
  comments.push({
    id: nextId++,
    name: name,
    text: text,
    iso: now.toISOString(),
    time: formatTime(now)
  });

  render();

  form.reset();
  updateCharCounter();
  nameInput.focus();
});

function updateCharCounter() {
  const length = textInput.value.trim().length;
  charCount.textContent = length + ' / ' + LIMITS.textMax;
  charCount.classList.toggle('over', length > LIMITS.textMax);
}

textInput.addEventListener('input', updateCharCounter);

updateCharCounter();
render();