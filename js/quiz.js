// DataQuest quiz flow.
(() => {
  function startLesson(track, lesson) {
    const app = window.AppState;
    app.currentTrack = track;
    app.currentLesson = lesson;
    app.currentQuestions = [...lesson.questions];
    app.currentQ = 0;
    app.lives = 3;
    app.wrongCount = 0;
    app.correctCount = 0;
    app.quizStartTime = Date.now();
    app.answered = false;

    document.getElementById('quiz-complete').classList.remove('show');
    document.getElementById('quiz-body').style.display = '';
    window.showScreen('quiz');
    renderQuestion();
  }

  function renderLives() {
    const app = window.AppState;
    document.getElementById('quiz-lives').textContent = '❤️'.repeat(app.lives) + '🖤'.repeat(3 - app.lives);
  }

  function renderProgress() {
    const app = window.AppState;
    const total = app.currentQuestions.length || 1;
    const pct = (app.currentQ / total) * 100;
    document.getElementById('quiz-prog').style.width = `${pct}%`;
  }

  function renderQuestion() {
    const app = window.AppState;
    renderLives();
    renderProgress();

    const q = app.currentQuestions[app.currentQ];
    app.answered = false;
    app.selectedAnswer = null;

    const trackLabel = q.track === 'sql' ? 'PostgreSQL' : q.track === 'pandas' ? 'Pandas' : 'Python';

    let html = `
      <div class="quiz-type-badge ${q.track}">${trackLabel} · ${q.type === 'fill' ? 'Fill in the Blank' : 'Multiple Choice'}</div>
      <div class="quiz-question">${q.q}</div>
    `;

    if (q.code) {
      html += `<div class="code-block">${q.code}</div>`;
    }

    if (q.type === 'mcq') {
      html += '<div class="quiz-options" id="options">';
      q.options.forEach((opt, i) => {
        html += `<button class="quiz-option" onclick="selectOption(${i})" id="opt-${i}"><span class="option-letter">${'ABCD'[i]}</span>${opt}</button>`;
      });
      html += '</div>';
    } else {
      html += '<input class="blank-input" id="blank-input" placeholder="Type your answer..." autocomplete="off" autocorrect="off" spellcheck="false" onkeydown="if(event.key===\'Enter\')submitBlank()">';
    }

    html += `
      <div class="quiz-feedback" id="feedback">
        <div class="feedback-icon" id="feedback-icon"></div>
        <div class="feedback-text">
          <div class="feedback-title" id="feedback-title"></div>
          <div class="feedback-explain" id="feedback-explain"></div>
        </div>
      </div>
      <button class="quiz-btn primary" id="quiz-submit" onclick="checkAnswer()" ${q.type === 'mcq' ? 'disabled' : ''}>Check</button>
    `;

    document.getElementById('quiz-body').innerHTML = html;
  }

  function selectOption(i) {
    const app = window.AppState;
    if (app.answered) {
      return;
    }

    app.selectedAnswer = i;
    document.querySelectorAll('.quiz-option').forEach((el, j) => {
      el.classList.toggle('selected', j === i);
    });
    document.getElementById('quiz-submit').disabled = false;
  }

  function checkAnswer() {
    const app = window.AppState;
    if (app.answered) {
      nextQuestion();
      return;
    }

    app.answered = true;
    const q = app.currentQuestions[app.currentQ];

    let correct = false;
    if (q.type === 'mcq') {
      correct = app.selectedAnswer === q.answer;
      document.querySelectorAll('.quiz-option').forEach((el, j) => {
        if (j === q.answer) {
          el.classList.add('correct');
        } else if (j === app.selectedAnswer && !correct) {
          el.classList.add('wrong');
        }
      });
    } else {
      const input = document.getElementById('blank-input');
      const value = input.value.trim();
      const alts = q.altAnswers || [];
      correct = value.toLowerCase() === q.answer.toLowerCase() || alts.some(a => value.toLowerCase() === a.toLowerCase());
      input.classList.add(correct ? 'correct' : 'wrong');
      if (!correct) {
        input.classList.add('animate-shake');
      }
    }

    const feedback = document.getElementById('feedback');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackExplain = document.getElementById('feedback-explain');

    if (correct) {
      app.correctCount += 1;
      feedback.className = 'quiz-feedback show correct';
      feedbackIcon.textContent = '✅';
      feedbackTitle.className = 'feedback-title correct';
      feedbackTitle.textContent = ['Correct! 🎉', 'Nice work! 💪', 'Nailed it! ⚡', 'Perfect! ✨'][Math.floor(Math.random() * 4)];
    } else {
      app.wrongCount += 1;
      app.lives = Math.max(0, app.lives - 1);
      renderLives();
      feedback.className = 'quiz-feedback show wrong';
      feedbackIcon.textContent = '❌';
      feedbackTitle.className = 'feedback-title wrong';
      feedbackTitle.textContent = 'Not quite';
      if (q.type === 'mcq') {
        feedbackTitle.textContent += ` - correct: ${q.options[q.answer]}`;
      } else {
        feedbackTitle.textContent += ` - answer: ${q.answer}`;
      }
    }

    feedbackExplain.textContent = q.explain || '';
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    const btn = document.getElementById('quiz-submit');
    btn.textContent = app.currentQ < app.currentQuestions.length - 1 ? 'Continue →' : 'Finish →';
    btn.style.background = correct ? 'var(--success)' : 'var(--danger)';
    btn.disabled = false;
  }

  function submitBlank() {
    checkAnswer();
  }

  function nextQuestion() {
    const app = window.AppState;
    if (app.lives === 0) {
      endLesson(false);
      return;
    }

    app.currentQ += 1;
    if (app.currentQ >= app.currentQuestions.length) {
      endLesson(true);
      return;
    }

    renderQuestion();
  }

  function endLesson(success) {
    const app = window.AppState;
    const state = app.state;

    const elapsed = Math.round((Date.now() - app.quizStartTime) / 1000);
    const xpEarned = success ? app.currentLesson.xp : Math.floor(app.currentLesson.xp * 0.3);
    const attempts = app.correctCount + app.wrongCount;
    const acc = attempts > 0 ? Math.round((app.correctCount / attempts) * 100) : 0;

    if (success && !state.lessonsCompleted[app.currentTrack].includes(app.currentLesson.id)) {
      state.lessonsCompleted[app.currentTrack].push(app.currentLesson.id);
    }

    const today = new Date().toDateString();
    if (state.lastStudiedDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (state.lastStudiedDate === yesterday) {
        state.streak += 1;
      } else {
        state.streak = 1;
      }
      state.lastStudiedDate = today;
    }

    state.xpToday = (state.xpToday || 0) + xpEarned;
    state.totalXP = (state.totalXP || 0) + xpEarned;
    state.level = Math.floor(state.totalXP / 100) + 1;

    if (state.lastDailyReset !== today) {
      state.dailyLessons = 0;
      state.lastDailyReset = today;
    }
    state.dailyLessons = (state.dailyLessons || 0) + 1;

    if (app.wrongCount === 0) {
      state._perfect = true;
    }

    window.checkAchievements();
    window.save();

    document.getElementById('quiz-body').style.display = 'none';
    const complete = document.getElementById('quiz-complete');
    complete.classList.add('show');
    document.getElementById('complete-emoji').textContent = success ? (acc === 100 ? '💎' : '🎉') : '😅';
    document.getElementById('complete-title').textContent = success ? 'Lesson Complete!' : 'Keep Practicing!';
    document.getElementById('complete-sub').textContent = success
      ? `Accuracy: ${acc}% · Streak: ${state.streak} 🔥`
      : 'You ran out of lives, but you earned some XP!';
    document.getElementById('stat-xp').textContent = `+${xpEarned}`;
    document.getElementById('stat-acc').textContent = `${acc}%`;
    document.getElementById('stat-time').textContent = `${elapsed}s`;

    window.showXPToast(xpEarned);
  }

  function finishLesson() {
    const app = window.AppState;
    window.showScreen('lessons');
    window.renderLessons(app.currentTrack);
  }

  function retryLesson() {
    const app = window.AppState;
    startLesson(app.currentTrack, app.currentLesson);
  }

  function confirmLeaveQuiz() {
    if (confirm('Leave this lesson? Progress will be lost.')) {
      window.showScreen('lessons');
    }
  }

  window.startLesson = startLesson;
  window.selectOption = selectOption;
  window.checkAnswer = checkAnswer;
  window.submitBlank = submitBlank;
  window.finishLesson = finishLesson;
  window.retryLesson = retryLesson;
  window.confirmLeaveQuiz = confirmLeaveQuiz;
})();
