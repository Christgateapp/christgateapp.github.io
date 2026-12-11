(function () {
  var preloadSet = new Set();

  function preloadSrc(src) {
    if (!src || preloadSet.has(src)) return;
    preloadSet.add(src);
    var pre = new Image();
    pre.src = src;
  }

  function wireSwitcher(containerSelector, btnSelector, imgId, captionId, panelId) {
    var container = document.querySelector(containerSelector);
    var img = document.getElementById(imgId);
    if (!container || !img) return;
    var caption = captionId ? document.getElementById(captionId) : null;
    var panel = panelId ? document.getElementById(panelId) : null;
    var buttons = Array.prototype.slice.call(container.querySelectorAll(btnSelector));
    if (!buttons.length) return;

    function activate(btn, moveFocus) {
      var nextSrc = btn.getAttribute("data-src");
      var nextAlt = btn.getAttribute("data-alt");
      var nextCap = btn.getAttribute("data-caption");

      buttons.forEach(function (other) {
        var selected = other === btn;
        other.setAttribute("aria-selected", selected ? "true" : "false");
        other.setAttribute("tabindex", selected ? "0" : "-1");
      });

      if (panel && btn.id) {
        panel.setAttribute("aria-labelledby", btn.id);
      }
      if (nextSrc && img.getAttribute("src") !== nextSrc) {
        img.setAttribute("src", nextSrc);
      }
      if (nextAlt) {
        img.setAttribute("alt", nextAlt);
      }
      if (caption && nextCap !== null) {
        caption.textContent = nextCap;
      }
      if (moveFocus) {
        btn.focus();
      }
    }

    buttons.forEach(function (btn, idx) {
      var initialSelected = btn.getAttribute("aria-selected") === "true";
      btn.setAttribute("tabindex", initialSelected ? "0" : "-1");
      preloadSrc(btn.getAttribute("data-src"));

      btn.addEventListener("click", function () {
        activate(btn, false);
      });

      btn.addEventListener("keydown", function (e) {
        var targetIdx = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          targetIdx = (idx + 1) % buttons.length;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          targetIdx = (idx - 1 + buttons.length) % buttons.length;
        } else if (e.key === "Home") {
          targetIdx = 0;
        } else if (e.key === "End") {
          targetIdx = buttons.length - 1;
        }
        if (targetIdx !== null) {
          e.preventDefault();
          activate(buttons[targetIdx], true);
        }
      });
    });
  }

  wireSwitcher(".screen-tabs", ".screen-tab", "hero-phone-img", "hero-phone-caption", "hero-phone-panel");
  wireSwitcher(".step-list", ".step-btn", "walkthrough-phone-img", null, "walkthrough-phone-panel");
})();
