let panelEl = null;

function createPanel() {
  panelEl = document.createElement("div");
  panelEl.id = "__textcount_panel";

  // パネルの見た目
  Object.assign(panelEl.style, {
    position: "fixed",
    right: "16px",
    bottom: "16px",
    width: "320px",
    maxHeight: "60vh",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    fontSize: "13px",
    color: "#222",
    zIndex: 999999,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  });

  panelEl.innerHTML = `
    <div style="
      display:flex;
      align-items:center;
      justify-content:space-between;
      padding:6px 8px;
      background:#f5f5f7;
      border-bottom:1px solid #e0e0e0;
    ">
      <span style="font-weight:600;">文字数カウンター</span>
      <button type="button" id="__tc_close" style="
        border:none;
        background:transparent;
        font-size:14px;
        cursor:pointer;
        padding:2px 4px;
      " title="閉じる">×</button>
    </div>
    <div style="padding:6px 8px; border-bottom:1px solid #eee;">
      <span>文字数: <strong id="__tc_chars">0</strong></span>
      <span style="margin-left:12px;">行数: <strong id="__tc_lines">0</strong></span>
    </div>
    <div style="padding:6px 8px;">
      <textarea id="__tc_text" style="
        width:100%;
        height:140px;
        resize:vertical;
        box-sizing:border-box;
        font-family:inherit;
        font-size:13px;
      "></textarea>
    </div>
  `;

  document.body.appendChild(panelEl);

  const textarea = panelEl.querySelector("#__tc_text");
  const charsEl = panelEl.querySelector("#__tc_chars");
  const linesEl = panelEl.querySelector("#__tc_lines");
  const closeBtn = panelEl.querySelector("#__tc_close");

  const update = () => {
    const text = textarea.value;
    // サロゲートペア対応で1文字ずつ数える
    charsEl.textContent = [...text].length;
    linesEl.textContent = text.length ? text.split(/\r\n|\r|\n/).length : 0;
  };

  textarea.addEventListener("input", update);
  closeBtn.addEventListener("click", () => {
    panelEl.remove();
    panelEl = null;
  });

  return { textarea, update };
}

// 背景スクリプトからメッセージを受け取る
chrome.runtime.onMessage.addListener((message, _sender, _sendResponse) => {
  if (message.type === "SHOW_COUNTER") {
    const text = message.text || "";

    if (!panelEl) {
      const { textarea, update } = createPanel();
      textarea.value = text;
      update();
      textarea.focus();
      textarea.select();
    } else {
      const textarea = panelEl.querySelector("#__tc_text");
      const inputEvent = new Event("input", { bubbles: true });

      textarea.value = text;
      textarea.dispatchEvent(inputEvent);
      textarea.focus();
      textarea.select();
    }
  }
});
