const API_BASE = "http://localhost:3000";


chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "save-selected-text",
      title: "Save selected text",
      contexts: ["selection"], 
    });
  });
});


chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "save-selected-text") return;

  const text = (info.selectionText || "").trim();
  const url = tab?.url || "";

  if (!text) return;

  try {
    await fetch(`${API_BASE}/saved-texts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, url }),
    });
  } catch (e) {
    console.error("Save failed:", e);
  }
});
