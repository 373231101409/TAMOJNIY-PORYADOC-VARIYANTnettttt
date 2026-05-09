
let allQuestions = {};
let currentGroup = '1-40';
let userAnswers = [];
let currentIndex = 0;
let currentQuestions = [];

fetch('questions.json')
  .then(res => res.json())
  .then(data => {
    allQuestions = data;
  });

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function startGroup(groupName) {
  currentGroup = groupName;
  currentIndex = 0;
  userAnswers = [];

  currentQuestions = allQuestions[groupName].map(q => {
    let answers = q.answers.map((a, i) => ({
      text: a,
      correct: i === q.correct
    }));

    shuffle(answers);

    return {
      question: q.question,
      answers: answers
    };
  });

  showQuestion();
}

function showQuestion() {
  const quiz = document.getElementById('quiz');

  if (currentIndex >= currentQuestions.length) {
    showResults();
    return;
  }

  const q = currentQuestions[currentIndex];

  quiz.innerHTML = `
    <div class="question">
      <h3>${currentIndex + 1}. ${q.question}</h3>
      <div id="answers"></div>
    </div>
  `;

  const answersDiv = document.getElementById('answers');

  q.answers.forEach(ans => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.innerText = ans.text;

    btn.onclick = () => {
      const buttons = answersDiv.querySelectorAll('button');

      buttons.forEach(b => b.disabled = true);

      if(ans.correct){
        btn.classList.add('correct');
        userAnswers[currentIndex] = true;
      } else {
        btn.classList.add('wrong');
        userAnswers[currentIndex] = false;

        buttons.forEach(b => {
          if(b.innerText === q.answers.find(a => a.correct).text){
            b.classList.add('correct');
          }
        });
      }

      setTimeout(() => {
        currentIndex++;
        showQuestion();
      }, 700);
    };

    answersDiv.appendChild(btn);
  });
}

function showResults() {
  const quiz = document.getElementById('quiz');

  let correct = userAnswers.filter(a => a === true).length;
  let wrong = userAnswers.filter(a => a === false).length;
  let unanswered = currentQuestions.length - userAnswers.length;

  quiz.innerHTML = `
    <div class="result-box">
      <h2>Партия завершена</h2>
      <p>Правильных: ${correct}</p>
      <p>Неправильных: ${wrong}</p>
      <p>Неотвеченных: ${unanswered}</p>
    </div>
  `;
}

function restartCurrent() {
  startGroup(currentGroup);
}

function restartFromFirst() {
  startGroup('1-40');
}

function finishGroup() {
  showResults();
}

function nextGroup() {
  const groups = ['1-40','41-80','81-120','121-160','161-198'];

  let index = groups.indexOf(currentGroup);

  if(index < groups.length - 1){
    startGroup(groups[index + 1]);
  } else {
    alert('Это последняя партия');
  }
}
