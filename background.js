// 拡張インストール時にコンテキストメニューを作成
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "textcount-overlay",
    title: "選択文字数をカウント（パネル表示）",
    contexts: ["selection"]
  });
});

// 右クリックメニューが押されたとき
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "textcount-overlay" && tab && tab.id) {
    chrome.tabs.sendMessage(tab.id, {
      type: "SHOW_COUNTER",
      text: info.selectionText || ""
    });
  }
});
