function render() {
  chrome.storage.local.get(['sessionActive', 'blockedApps', 'sessionId', 'userId'], (data) => {
    const isActive = data.sessionActive === true;
    const apps = Array.isArray(data.blockedApps) ? data.blockedApps : [];
    const sessionId = data.sessionId || '—';
    const userId = data.userId || '—';

    let statusMessage = '';
    if (!isActive) {
      statusMessage = `<div class="warning">
        ⚠️ Session is <strong>INACTIVE</strong>.<br>
        Start a session on the Smart Study app and keep that tab open so sync.js can run.
      </div>`;
    } else if (apps.length === 0) {
      statusMessage = `<div class="warning">
        ⚠️ Session is active but <strong>no blocked apps</strong> are set.<br>
        Go to Dashboard → Distraction Rules and add sites.
      </div>`;
    } else {
      statusMessage = `<div class="ok">
        ✅ Everything looks good! Extension will block: ${apps.join(', ')}
      </div>`;
    }

    document.getElementById('content').innerHTML = `
      <div class="row">
        <span class="label">Session Status</span>
        <span class="badge ${isActive ? 'active' : 'inactive'}">${isActive ? '● ACTIVE' : '○ INACTIVE'}</span>
      </div>
      <div class="row">
        <span class="label">Session ID</span>
        <span class="value">${sessionId}</span>
      </div>
      <div class="row">
        <span class="label">User ID</span>
        <span class="value">${userId}</span>
      </div>

      <div class="section-title">Blocked Sites (${apps.length})</div>
      <div class="chips">
        ${apps.length > 0
          ? apps.map(a => `<span class="chip">${a}</span>`).join('')
          : '<span class="empty">No blocked sites configured</span>'
        }
      </div>

      ${statusMessage}
    `;
  });
}

render();
document.getElementById('refresh').addEventListener('click', render);
