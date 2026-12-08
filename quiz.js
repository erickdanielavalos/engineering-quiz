// Content lives in content.js. Each slot holds the final choice for one question.
const { questions, fields } = quizContent;
const answers = new Array(questions.length).fill(null);
let questionIndex = 0;
let activeField = null;

const byId = id => document.getElementById(id);
const screens = ['welcome', 'quiz', 'results'];

function showScreen(name, heading) {
  for (const screen of screens) byId(screen).hidden = screen !== name;
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}

function radioRow(group, value, text, checked = false) {
  const label = document.createElement('label');
  label.className = 'choice';
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = group;
  input.value = value;
  input.checked = checked;
  label.append(input, document.createTextNode(text));
  return label;
}

function showQuestion() {
  const question = questions[questionIndex];
  const selected = answers[questionIndex];
  byId('counter').textContent = 'Question ' + (questionIndex + 1) + ' of ' + questions.length;
  byId('progress').max = questions.length;
  byId('progress').value = questionIndex + 1;
  byId('question-title').textContent = question.title;
  byId('scene').textContent = question.scene;
  byId('prompt').textContent = question.prompt;
  byId('race-art').hidden = questionIndex !== 1;
  byId('answers').replaceChildren(...question.choices.map(choice =>
    radioRow('answer', choice.field, choice.text, choice.field === selected)
  ));
  byId('back').hidden = questionIndex === 0;
  byId('next').disabled = selected === null;
  byId('next').textContent = questionIndex === questions.length - 1 ? 'See my result' : 'Next';
  showScreen('quiz', byId('question-title'));
}

function topFields() {
  const scores = Object.fromEntries(Object.keys(fields).map(field => [field, 0]));
  for (const field of answers) scores[field] += 1;
  const highest = Math.max(...Object.values(scores));
  return Object.keys(fields).filter(field => scores[field] === highest);
}

function explore(field, moveFocus = false) {
  activeField = field;
  const data = fields[field];
  const exampleIndex = answers.indexOf(field);
  const example = questions[exampleIndex].choices.find(choice => choice.field === field);
  byId('discovery').hidden = false;
  byId('field-title').textContent = data.name;
  byId('field-title').hidden = byId('field-picker').childElementCount === 0;
  byId('callback').textContent = 'In “' + questions[exampleIndex].title + '” you chose “' + example.text + '” That choice earned a point for ' + data.name.toLowerCase() + '.';
  byId('fact').textContent = data.fact;
  byId('pay').textContent = '$' + data.annualPay.toLocaleString('en-US') + ' (BLS, May 2025 · all experience levels)';
  byId('school').textContent = 'About 4 years full-time for a bachelor’s in ' + data.degree + '.';
  byId('projects').replaceChildren(...data.projects.map(project => {
    const item = document.createElement('li');
    item.textContent = project;
    return item;
  }));
  byId('field-art').src = 'art/' + field + '.svg';
  byId('field-art').alt = data.alt;
  byId('challenge').open = false;
  byId('challenge-title').textContent = data.challenge;
  byId('predictions').replaceChildren(...data.options.map((text, index) =>
    radioRow('prediction', String(index), text)
  ));
  byId('reveal').disabled = true;
  byId('explanation').hidden = true;
  byId('explanation').textContent = '';
  for (const button of byId('field-picker').children) {
    button.setAttribute('aria-pressed', String(button.dataset.field === field));
  }
  if (moveFocus) byId('field-title').focus();
}

function showResults() {
  byId('field-picker').replaceChildren();
  byId('discovery').hidden = true;
  const undercover = answers.includes('psychology');
  byId('results').classList.toggle('imposter', undercover);
  byId('imposter-art').hidden = !undercover;
  if (undercover) {
    if (location.protocol === 'https:') {
      const sticker = new Image();
      sticker.onload = () => {
        byId('suspect').src = sticker.src;
        byId('suspect').alt = 'An Among Us crewmate.';
        byId('sticker-credit').hidden = false;
      };
      sticker.src = 'https://media.giphy.com/media/rbRVbFf4hbiJx3CIjV/giphy.gif';
    }
    byId('match-title').textContent = 'Imposter!';
    byId('match-intro').textContent = 'Your secret field is psychology. The rest of the class studied the project. You studied the class.';
    showScreen('results', byId('match-title'));
    return;
  }
  const winners = topFields();
  const tied = winners.length > 1;
  byId('match-title').textContent = tied ? 'You have a tie!' : fields[winners[0]].name;
  byId('match-intro').textContent = 'A field worth exploring, based on the jobs you picked.';
  if (tied) {
    byId('match-intro').textContent = 'These fields tied for your highest score. Pick one to explore first.';
    for (const field of winners) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.field = field;
      button.textContent = fields[field].name;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => explore(field, true));
      byId('field-picker').append(button);
    }
  } else {
    explore(winners[0]);
  }
  showScreen('results', byId('match-title'));
}

byId('start').addEventListener('click', showQuestion);
byId('answers').addEventListener('change', event => {
  answers[questionIndex] = event.target.value;
  byId('next').disabled = false;
});
byId('back').addEventListener('click', () => {
  questionIndex -= 1;
  showQuestion();
});
byId('question-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!answers[questionIndex]) return;
  if (questionIndex === questions.length - 1) {
    showResults();
  } else {
    questionIndex += 1;
    showQuestion();
  }
});
byId('predictions').addEventListener('change', () => {
  byId('reveal').disabled = false;
  byId('explanation').hidden = true;
});
byId('challenge-form').addEventListener('submit', event => {
  event.preventDefault();
  const prediction = new FormData(event.currentTarget).get('prediction');
  if (prediction === null) return;
  const data = fields[activeField];
  const lead = Number(prediction) === data.correct ? 'You called it! ' : 'Here’s what happens. ';
  byId('explanation').hidden = false;
  byId('explanation').textContent = lead + data.options[data.correct] + '. ' + data.explanation;
});
byId('retake').addEventListener('click', () => {
  answers.fill(null);
  questionIndex = 0;
  activeField = null;
  showScreen('welcome', document.querySelector('#welcome h1'));
});
