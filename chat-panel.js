(function () {
  // הכתובת מקוד ה-iframe של דיפי (Publish > Embed Into Site)
  var CHAT_URL = "https://udify.app/chatbot/PR4jRQ6t3AtDj19I";
  var SIDE = "left";        // הצד שבו הפנל נפתח: "left" או "right"
  var COLOR = "#1f5f96";    // צבע הכפתור והכותרת
  var TITLE = "עוזר הלמידה";

  if (CHAT_URL.indexOf("https://") !== 0) return; // בלי כתובת אמיתית הכפתור לא מוצג

  function start() {
    var host = document.createElement("div");
    document.body.appendChild(host);
    // רווח בתחתית הדף, כדי שאפשר יהיה לגלול כל כפתור מעל כפתור הצ'אט
    var space = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    document.body.style.paddingBottom = space + 80 + "px";
    var root = host.attachShadow({ mode: "open" }); // מבודד מהעיצוב של האתר
    var hidden = SIDE === "left" ? "-100%" : "100%";
    root.innerHTML =
      "<style>" +
      "*{box-sizing:border-box;font-family:Assistant,system-ui,Arial,sans-serif}" +
      "button{cursor:pointer;border:0;color:#fff;background:" + COLOR + "}" +
      ".open{position:fixed;bottom:20px;" + SIDE + ":20px;z-index:2147483646;" +
      "width:48px;height:48px;padding:0;display:flex;align-items:center;justify-content:center;border:2px solid #fff;border-radius:50%;box-shadow:0 3px 12px rgba(20,36,61,.3)}" +
      "button:focus-visible{outline:3px solid #f2b632;outline-offset:3px}" +
      "b{font:700 21px 'Suez One',Assistant,Arial,sans-serif;font-synthesis:none}" +
      ".panel{position:fixed;top:0;bottom:0;" + SIDE + ":0;z-index:2147483647;width:420px;max-width:100%;" +
      "display:flex;flex-direction:column;background:#fff;box-shadow:0 0 24px rgba(0,0,0,.3);" +
      "transform:translateX(" + hidden + ");visibility:hidden;transition:transform .25s,visibility .25s}" +
      ".panel.on{transform:none;visibility:visible}" +
      ".bar{display:flex;justify-content:space-between;align-items:center;color:#fff;background:" + COLOR + ";padding:8px 16px;border-bottom:4px solid #f2b632}" +
      ".close{font-size:26px;line-height:1;padding:6px 10px}" +
      "iframe{flex:1;width:100%;border:0}" +
      "@media(max-width:600px){.panel{width:100%}}" +
      "</style>" +
      '<button class="open" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm2.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm4.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm4.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg></button>' +
      '<div class="panel" role="dialog" dir="rtl"><div class="bar"><b></b>' +
      '<button class="close" aria-label="סגירה">×</button></div></div>';

    var openBtn = root.querySelector(".open");
    var panel = root.querySelector(".panel");
    var closeBtn = root.querySelector(".close");
    openBtn.title = TITLE; // מופיע בריחוף עם העכבר
    openBtn.setAttribute("aria-label", TITLE);
    root.querySelector("b").textContent = TITLE;
    panel.setAttribute("aria-label", TITLE);

    function toggle(on) {
      if (on && !root.querySelector("iframe")) { // הצ'אט נטען רק בפתיחה הראשונה
        var frame = document.createElement("iframe");
        frame.src = CHAT_URL;
        frame.title = TITLE;
        frame.allow = "microphone;clipboard-write";
        panel.appendChild(frame);
      }
      panel.classList.toggle("on", on);
      openBtn.setAttribute("aria-expanded", String(on));
      (on ? closeBtn : openBtn).focus();
    }
    openBtn.onclick = function () { toggle(true); };
    closeBtn.onclick = function () { toggle(false); };
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("on")) toggle(false);
    });
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
