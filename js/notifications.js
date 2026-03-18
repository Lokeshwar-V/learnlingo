// DataQuest notification management.
(() => {
  function scheduleNotification() {
    const state = window.AppState.state;
    if (!('serviceWorker' in navigator) || !state.notifEnabled) {
      return;
    }

    const [h, m] = (state.notifTime || '09:00').split(':').map(Number);
    const now = new Date();
    const next = new Date();
    next.setHours(h, m, 0, 0);
    if (next <= now) {
      next.setDate(next.getDate() + 1);
    }

    const delay = next - now;
    clearTimeout(window._notifTimeout);
    window._notifTimeout = setTimeout(() => {
      if (Notification.permission === 'granted') {
        new Notification('🔥 Time to study!', {
          body: `Keep your ${state.streak}-day streak alive! Open DataQuest now.`,
          icon: 'icon-192.png',
        });
        scheduleNotification();
      }
    }, delay);
  }

  async function requestNotifications() {
    if (!('Notification' in window)) {
      alert('Notifications not supported in this browser.');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const state = window.AppState.state;
      state.notifEnabled = true;
      window.save();
      scheduleNotification();
      document.getElementById('notif-banner').style.display = 'none';
      alert(`✅ Daily reminders enabled! You'll be notified at ${window.formatTime(state.notifTime || '09:00')}`);
    }
  }

  function toggleNotification() {
    const state = window.AppState.state;
    if (!state.notifEnabled) {
      requestNotifications();
      return;
    }

    state.notifEnabled = false;
    window.save();
    clearTimeout(window._notifTimeout);
    document.getElementById('notif-toggle').className = 'toggle';
  }

  function updateNotifTime(value) {
    const state = window.AppState.state;
    state.notifTime = value;
    document.getElementById('notif-time-display').textContent = window.formatTime(value);
    window.save();
    if (state.notifEnabled) {
      scheduleNotification();
    }
  }

  window.scheduleNotification = scheduleNotification;
  window.requestNotifications = requestNotifications;
  window.toggleNotification = toggleNotification;
  window.updateNotifTime = updateNotifTime;
})();
