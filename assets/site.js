(function () {
  function wireSwitcher(containerSelector, btnSelector, imgId, captionId) {
    var container = document.querySelector(containerSelector);
    var img = document.getElementById(imgId);
    if (!container || !img) return;
    var caption = captionId ? document.getElementById(captionId) : null;
    var buttons = container.querySelectorAll(btnSelector);

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextSrc = btn.getAttribute("data-src");
        var nextAlt = btn.getAttribute("data-alt");
        var nextCap = btn.getAttribute("data-caption");

        buttons.forEach(function (other) {
          other.setAttribute("aria-selected", other === btn ? "true" : "false");
        });

        if (nextSrc && img.getAttribute("src") !== nextSrc) {
          img.setAttribute("src", nextSrc);
        }
        if (nextAlt) {
          img.setAttribute("alt", nextAlt);
        }
        if (caption && nextCap !== null) {
          caption.textContent = nextCap;
        }
      });
    });
  }

  wireSwitcher(".screen-tabs", ".screen-tab", "hero-phone-img", "hero-phone-caption");
  wireSwitcher(".step-list", ".step-btn", "walkthrough-phone-img", null);
})();
