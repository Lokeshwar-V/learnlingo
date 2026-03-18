// DataQuest persisted and runtime state.
(() => {
  const DEFAULT_STATE = {
    streak: 0,
    lastStudiedDate: null,
    xpToday: 0,
    totalXP: 0,
    level: 1,
    lessonsCompleted: { sql: [], pandas: [], python: [] },
    achievements: [],
    notifEnabled: false,
    notifTime: '09:00',
    dailyLessons: 0,
    lastDailyReset: null,
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function normalizeState(raw) {
    const base = cloneDefaultState();
    if (!raw || typeof raw !== 'object') {
      return base;
    }

    return {
      ...base,
      ...raw,
      lessonsCompleted: {
        ...base.lessonsCompleted,
        ...(raw.lessonsCompleted || {}),
      },
      achievements: Array.isArray(raw.achievements) ? raw.achievements : [],
    };
  }

  const parsed = JSON.parse(localStorage.getItem('dq_state') || 'null');

  window.AppState = {
    DEFAULT_STATE,
    state: normalizeState(parsed),
    currentTrack: 'sql',
    currentLesson: null,
    currentQuestions: [],
    currentQ: 0,
    lives: 3,
    wrongCount: 0,
    correctCount: 0,
    quizStartTime: 0,
    selectedAnswer: null,
    answered: false,
  };

  window.save = function save() {
    localStorage.setItem('dq_state', JSON.stringify(window.AppState.state));
  };
})();
