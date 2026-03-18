// DataQuest app bootstrap.
(() => {
  function init() {
    const app = window.AppState;
    const state = app.state;

    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    if (state.lastStudiedDate && state.lastStudiedDate !== today && state.lastStudiedDate !== yesterday) {
      state.streak = 0;
      window.save();
    }

    if (state.lastDailyReset !== today) {
      state.xpToday = 0;
      state.dailyLessons = 0;
      state.lastDailyReset = today;
      window.save();
    }

    window.refreshHome();
    window.loadOpenTopics?.();

    if (state.notifEnabled && 'Notification' in window && Notification.permission === 'granted') {
      window.scheduleNotification();
    }
  }

  document.getElementById('nav-lessons').addEventListener('click', () => {
    window.showScreen('home');
    setTimeout(() => {
      document.querySelector('.tracks').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  });

  init();
})();
