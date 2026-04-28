chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "DISTRACTION_ALERT") {
    // Check if overlay already exists to prevent duplicates
    if (document.getElementById("smart-study-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "smart-study-overlay";
    overlay.className = "smart-study-overlay";
    
    overlay.innerHTML = `
      <div class="smart-study-panel">
        <h1 class="smart-study-title">Distraction Alert!</h1>
        <p class="smart-study-text">
          You are currently in a focus session, but you tried to access <b>${message.domain}</b>.
        </p>
        <p class="smart-study-attempt">
          This is your last warning! If you dismiss this, the site will be completely blocked next time!
        </p>
        <div class="smart-study-buttons">
          <button id="smart-study-close" class="smart-study-btn smart-study-btn-primary">Close Distraction</button>
          <button id="smart-study-dismiss" class="smart-study-btn smart-study-btn-secondary">Dismiss Warning</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    
    // Prevent scrolling
    document.body.style.overflow = "hidden";

    // Event listeners
    document.getElementById("smart-study-close").addEventListener("click", () => {
      // Send message to background to close tab
      chrome.runtime.sendMessage({ type: "CLOSE_TAB" });
    });

    document.getElementById("smart-study-dismiss").addEventListener("click", () => {
      // Send message to background to log dismissal
      chrome.runtime.sendMessage({ type: "DISMISS_ALERT", domain: message.domain });
      // Remove overlay and restore scroll
      document.body.removeChild(overlay);
      document.body.style.overflow = "";
    });
  }
});
