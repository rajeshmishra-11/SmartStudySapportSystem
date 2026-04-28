// This script is injected into the Smart Study web app (localhost:5173).
// It repeatedly syncs localStorage state to the Chrome Extension's background storage.

console.log("Smart Study Sync Script Injected");

function syncState() {
  try {
    const sessionActive = localStorage.getItem('sessionActive') === 'true';
    const sessionId = localStorage.getItem('sessionId');
    const userId = localStorage.getItem('userId');
    const blockedAppsRaw = localStorage.getItem('blockedApps');
    const blockedApps = blockedAppsRaw ? JSON.parse(blockedAppsRaw) : [];

    chrome.storage.local.set({
      sessionActive,
      sessionId,
      userId,
      blockedApps
    });
  } catch (err) {
    console.error("Error syncing state:", err);
  }
}

// Sync immediately and then every 2 seconds
syncState();
setInterval(syncState, 2000);
