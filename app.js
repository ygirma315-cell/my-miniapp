(() => {
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  const statusEl = document.getElementById("status");
  const userInfoEl = document.getElementById("userInfo");
  const navButtons = Array.from(document.querySelectorAll("[data-target]"));
  const sections = Array.from(document.querySelectorAll(".section"));

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function setUserInfo(text) {
    if (userInfoEl) userInfoEl.textContent = text;
  }

  function initTelegram() {
    if (!tg) {
      setStatus("Running outside Telegram");
      setUserInfo("");
      return;
    }
    tg.ready();
    if (typeof tg.expand === "function") {
      tg.expand();
    }
    setStatus("Connected to Telegram");
    const name =
      (tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.first_name) ||
      "there";
    setUserInfo(`Hi, ${name}!`);
  }

  function showSection(sectionId) {
    sections.forEach((section) => {
      section.classList.toggle("active", section.id === sectionId);
    });
    navButtons.forEach((btn) => {
      const target = btn.getAttribute("data-target");
      btn.classList.toggle("active", target === sectionId);
    });
  }

  function showComingSoon(title) {
    const message = `${title} is coming soon. Stay tuned!`;
    if (tg && typeof tg.showPopup === "function") {
      tg.showPopup({ title: "Coming soon", message });
    } else {
      // Fallback for local/dev environments.
      alert(message);
    }
  }

  function wireNavigation() {
    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-target");
        if (target) {
          showSection(target);
        }
      });
    });
  }

  function wireComingSoon() {
    document.querySelectorAll("[data-coming-soon]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const label = target.getAttribute("data-coming-soon") || "This feature";
        showComingSoon(label);
      });
    });
  }

  initTelegram();
  wireNavigation();
  wireComingSoon();
  showSection("home");
})();
