function getSelectedText() {
  const t = window.getSelection()?.toString()?.trim();
  return t || "";
}

// Bắt sự kiện nhấn Ctrl+Shift+S để lưu nhanh
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.code === "KeyS") {
    const text = getSelectedText();
    if (!text) return;

    chrome.runtime.sendMessage({
      type: "SAVE_TEXT",
      payload: { text, url: location.href },
    });
  }
});
