// Store attempts per domain: { "youtube.com": 1 }
let attempts = {};

// Listen for tab navigation
chrome.webNavigation.onCommitted.addListener(async (details) => {
  // Only care about main frame navigation
  if (details.frameId !== 0) return;

  const url = new URL(details.url);
  const domain = url.hostname;

  // Ignore localhost and extension pages
  if (domain === "localhost" || domain === "127.0.0.1" || url.protocol === "chrome-extension:") {
      return;
  }

  // Check state
  const data = await chrome.storage.local.get(['sessionActive', 'blockedApps', 'sessionId']);
  
  if (!data.sessionActive || !data.blockedApps) return;

  // Check if current URL includes the blocked keyword
  const isBlocked = data.blockedApps.some(app => url.href.toLowerCase().includes(app.toLowerCase()));
  
  if (isBlocked) {
    const matchedApp = data.blockedApps.find(app => url.href.toLowerCase().includes(app.toLowerCase()));
    
    // Check attempts
    if (!attempts[domain]) attempts[domain] = 0;
    
    if (attempts[domain] >= 1) {
      // Block completely
      console.log(`Blocking ${domain} completely. Attempts: ${attempts[domain]}`);
      chrome.tabs.update(details.tabId, { url: chrome.runtime.getURL("blocked.html") });
    } else {
      // Inject content script to show alert
      console.log(`Alerting ${domain}. Attempts: ${attempts[domain]}`);
      try {
        await chrome.scripting.insertCSS({
          target: { tabId: details.tabId },
          files: ["content.css"]
        });
        await chrome.scripting.executeScript({
          target: { tabId: details.tabId },
          files: ["content.js"]
        });

        // Send info to content script
        chrome.tabs.sendMessage(details.tabId, { 
            type: "DISTRACTION_ALERT", 
            domain: domain,
            appName: matchedApp,
            attempt: attempts[domain] + 1
        });
      } catch (err) {
        console.error("Failed to inject script", err);
      }
    }
    
    // Log activity to backend asynchronously
    logActivity(data.sessionId, matchedApp);
  }
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "CLOSE_TAB") {
    chrome.tabs.remove(sender.tab.id);
  }
  if (message.type === "DISMISS_ALERT") {
    // Increment attempts
    const domain = message.domain;
    if (!attempts[domain]) attempts[domain] = 0;
    attempts[domain]++;
    console.log(`Incremented attempt for ${domain} to ${attempts[domain]}`);
    // Immediately block the tab
    chrome.tabs.update(sender.tab.id, { url: chrome.runtime.getURL("blocked.html") });
  }
});

// Clear attempts when session is inactive
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.sessionActive && changes.sessionActive.newValue === false) {
    attempts = {}; // reset
  }
});

async function logActivity(sessionId, appName) {
  if (!sessionId) return;
  
  // sessionId comes from localStorage as a string – cast to integer for Java's Long
  const sessionIdNum = parseInt(sessionId, 10);
  if (isNaN(sessionIdNum)) return;

  const startTime = new Date().toISOString();
  const endTime = new Date(Date.now() + 5000).toISOString(); // simulate small duration
  try {
    await fetch("http://localhost:8080/api/activity/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: sessionIdNum,
        appName: appName,
        startTime: startTime,
        endTime: endTime
      })
    });
  } catch (err) {
    console.error("Failed to log activity", err);
  }
}
