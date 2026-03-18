// DataQuest screen rendering and non-quiz UI updates.
(() => {
  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const map = {
      home: 'home',
      lessons: 'lessons',
      'lessons-home': 'home',
      quiz: 'quiz',
      achievements: 'achievements',
      profile: 'profile',
    };
    const navMap = {
      home: 'nav-home',
      lessons: 'nav-lessons',
      'lessons-home': 'nav-lessons',
      achievements: 'nav-ach',
      profile: 'nav-profile',
    };

    const screenId = map[name] || name;
    const el = document.getElementById(screenId);
    if (el) {
      el.classList.add('active');
      el.scrollTop = 0;
    }

    const navId = navMap[name];
    if (navId) {
      document.getElementById(navId)?.classList.add('active');
    }

    const quizScreen = document.getElementById('quiz');
    if (name !== 'quiz') {
      quizScreen.style.display = '';
    }

    if (name === 'home') {
      refreshHome();
    }
    if (name === 'achievements') {
      refreshAchievements();
    }
    if (name === 'profile') {
      refreshProfile();
    }
  }

  function openLessons(track) {
    const app = window.AppState;
    app.currentTrack = track;

    const info = {
      sql: ['🗄️ PostgreSQL', '12 lessons · Beginner to Advanced'],
      pandas: ['🐼 Pandas', '10 lessons · Data manipulation'],
      python: ['🐍 Python', '12 lessons · Syntax & OOP'],
    };

    document.getElementById('lessons-title').textContent = info[track][0];
    document.getElementById('lessons-sub').textContent = info[track][1];

    renderLessons(track);
    showScreen('lessons');
  }

  function renderLessons(track) {
    const { LESSONS } = window.AppData;
    const app = window.AppState;
    const state = app.state;

    const container = document.getElementById('lesson-list');
    container.innerHTML = '';
    const units = LESSONS[track];
    const flatLessons = LESSONS[track].flatMap(u => u.lessons);
    let lessonIndex = 0;

    units.forEach(unit => {
      const header = document.createElement('div');
      header.className = 'unit-header';
      header.innerHTML = `<div class="unit-title">${unit.unit}</div><div class="unit-desc">${unit.unitDesc}</div>`;
      container.appendChild(header);

      unit.lessons.forEach(lesson => {
        const done = state.lessonsCompleted[track].includes(lesson.id);
        const previousLessonId = flatLessons[lessonIndex - 1]?.id;
        const locked = lessonIndex > 0 && !state.lessonsCompleted[track].includes(previousLessonId);

        const item = document.createElement('div');
        item.className = `lesson-item ${done ? 'completed' : ''} ${locked ? 'locked' : ''} animate-slide`;
        item.style.animationDelay = `${lessonIndex * 0.05}s`;

        const stars = done ? '⭐⭐⭐' : (locked ? '' : '☆☆☆');
        item.innerHTML = `
          <div class="lesson-icon-wrap">${done ? '✅' : lesson.icon}</div>
          <div class="lesson-info">
            <div class="lesson-title">${lesson.title}</div>
            <div class="lesson-meta">${lesson.time} · ${lesson.xp} XP</div>
            <div class="lesson-stars">${stars}</div>
          </div>
          ${locked ? '<span class="lesson-lock">🔒</span>' : `<span class="lesson-xp">+${lesson.xp}</span>`}
        `;

        if (!locked) {
          item.onclick = () => window.startLesson(track, lesson);
        }

        container.appendChild(item);
        lessonIndex += 1;
      });
    });
  }

  function showXPToast(xp) {
    const t = document.getElementById('xp-toast');
    t.textContent = `+${xp} XP 🎯`;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }

  function showAchievementToast(achievement) {
    const t = document.getElementById('xp-toast');
    t.textContent = `🏆 ${achievement.name} unlocked!`;
    t.style.background = 'var(--gold)';
    t.classList.add('show');
    setTimeout(() => {
      t.classList.remove('show');
      t.style.background = '';
    }, 3000);
  }

  function checkAchievements() {
    const app = window.AppState;
    const state = app.state;
    const { ACHIEVEMENTS } = window.AppData;

    ACHIEVEMENTS.forEach(a => {
      if (!state.achievements.includes(a.id) && a.check(state)) {
        state.achievements.push(a.id);
        setTimeout(() => showAchievementToast(a), 300);
      }
    });
  }

  function refreshHome() {
    const state = window.AppState.state;
    const { allLessons } = window.AppData;

    document.getElementById('streak-count').textContent = state.streak;

    const xpPct = Math.min(100, ((state.xpToday || 0) / 50) * 100);
    document.getElementById('xp-fill').style.width = `${xpPct}%`;
    document.getElementById('xp-today').textContent = state.xpToday || 0;
    document.getElementById('level-num').textContent = state.level || 1;

    ['sql', 'pandas', 'python'].forEach(track => {
      const total = allLessons(track);
      const done = state.lessonsCompleted[track].length;
      const pct = Math.round((done / total) * 100);
      document.getElementById(`${track}-prog`).textContent = `${pct}%`;
      document.getElementById(`${track}-bar`).style.width = `${pct}%`;
    });

    const dots = document.getElementById('goal-dots');
    dots.innerHTML = '';
    for (let i = 0; i < 5; i += 1) {
      const d = document.createElement('div');
      d.className = `goal-dot ${i < Math.min(state.dailyLessons || 0, 5) ? 'done' : ''}`;
      dots.appendChild(d);
    }

    if (!state.notifEnabled && 'Notification' in window && Notification.permission !== 'granted') {
      document.getElementById('notif-banner').style.display = 'flex';
    } else {
      document.getElementById('notif-banner').style.display = 'none';
    }
  }

  function refreshAchievements() {
    const state = window.AppState.state;
    const { ACHIEVEMENTS } = window.AppData;

    const unlockedCount = state.achievements.length;
    document.getElementById('ach-count').textContent = `${unlockedCount} / ${ACHIEVEMENTS.length} unlocked`;

    const cal = document.getElementById('streak-calendar');
    cal.innerHTML = '';

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    days.forEach(d => {
      const el = document.createElement('div');
      el.className = 'streak-day';
      el.textContent = d;
      el.style.background = 'transparent';
      el.style.color = 'var(--text2)';
      el.style.fontSize = '10px';
      cal.appendChild(el);
    });

    for (let i = 27; i >= 0; i -= 1) {
      const el = document.createElement('div');
      el.className = `streak-day ${i < state.streak ? 'active' : ''} ${i === 0 ? 'today' : ''}`;
      el.textContent = '';
      cal.appendChild(el);
    }

    const grid = document.getElementById('ach-grid');
    grid.innerHTML = '';

    ACHIEVEMENTS.forEach(achievement => {
      const unlocked = state.achievements.includes(achievement.id);
      const card = document.createElement('div');
      card.className = `ach-card ${unlocked ? 'unlocked' : 'locked'} animate-pop`;
      card.innerHTML = `
        ${unlocked ? '<div class="ach-unlocked-badge">✅</div>' : ''}
        <span class="ach-emoji">${achievement.emoji}</span>
        <div class="ach-name">${achievement.name}</div>
        <div class="ach-desc">${achievement.desc}</div>
      `;
      grid.appendChild(card);
    });
  }

  function formatTime(t) {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`;
  }

  function refreshProfile() {
    const state = window.AppState.state;
    const { allLessons, totalLessons } = window.AppData;

    document.getElementById('profile-level').textContent = state.level || 1;
    document.getElementById('total-xp').textContent = state.totalXP || 0;
    document.getElementById('profile-streak').textContent = `${state.streak || 0}🔥`;
    document.getElementById('total-lessons').textContent = totalLessons(state);
    document.getElementById('total-ach').textContent = state.achievements.length;

    ['sql', 'pandas', 'python'].forEach(track => {
      const total = allLessons(track);
      const done = state.lessonsCompleted[track].length;
      const pct = Math.round((done / total) * 100);
      document.getElementById(`bd-${track}-sub`).textContent = `${done} / ${total} lessons`;
      document.getElementById(`bd-${track}-fill`).style.width = `${pct}%`;
    });

    const toggle = document.getElementById('notif-toggle');
    toggle.className = `toggle ${state.notifEnabled ? 'on' : ''}`;
    document.getElementById('notif-time-display').textContent = formatTime(state.notifTime || '09:00');
    document.getElementById('notif-time-input').value = state.notifTime || '09:00';
  }

  function showStreakModal() {
    const state = window.AppState.state;
    document.getElementById('modal-title').textContent = `${state.streak} Day Streak! 🔥`;
    document.getElementById('modal-sub').textContent = state.streak === 0
      ? 'Complete your first lesson today to start your streak!'
      : `You've been learning for ${state.streak} day${state.streak !== 1 ? 's' : ''} in a row. Keep it up!`;
    document.getElementById('streak-modal').classList.add('show');
  }

  function closeModal() {
    document.getElementById('streak-modal').classList.remove('show');
  }

  window.showScreen = showScreen;
  window.openLessons = openLessons;
  window.renderLessons = renderLessons;
  window.refreshHome = refreshHome;
  window.refreshAchievements = refreshAchievements;
  window.refreshProfile = refreshProfile;
  window.checkAchievements = checkAchievements;
  window.showXPToast = showXPToast;
  window.showStreakModal = showStreakModal;
  window.closeModal = closeModal;
  window.formatTime = formatTime;
})();
