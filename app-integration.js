
/* EL_SAKR TikTok PRO
   App Integration v1.0
*/

(function () {
  "use strict";

  function getMainContainer() {
    let container = document.getElementById("dynamicSection");

    if (!container) {
      const main = document.querySelector("main");

      if (!main) {
        console.error("EL_SAKR: Main element not found.");
        return null;
      }

      container = document.createElement("section");
      container.id = "dynamicSection";
      main.appendChild(container);
    }

    return container;
  }

  function openContentTools() {
    const container = getMainContainer();

    if (!container || !window.ElSakrContentUI) return;

    window.ElSakrContentUI.render(container);
  }

  function openSecurityTools() {
    const container = getMainContainer();

    if (!container || !window.ElSakrSecurityUI) return;

    window.ElSakrSecurityUI.render(container);
  }

  function showHome() {
    const container = getMainContainer();

    if (!container) return;

    container.innerHTML = `
      <div class="content-tools">
        <div class="content-header">
          <h2>🦅 EL_SAKR TikTok PRO</h2>
          <p>مركز أدوات صناعة المحتوى والإرشادات الأمنية.</p>
        </div>
      </div>
    `;
  }

  function initialize() {
    const contentButton = document.querySelector(
      '[data-tool="content"]'
    );

    const securityButton = document.querySelector(
      '[data-tool="security"]'
    );

    if (contentButton) {
      contentButton.addEventListener("click", openContentTools);
    }

    if (securityButton) {
      securityButton.addEventListener("click", openSecurityTools);
    }

    document.querySelectorAll('[data-tool="home"]').forEach(button => {
      button.addEventListener("click", showHome);
    });
  }

  window.ElSakrIntegration = {
    initialize,
    openContentTools,
    openSecurityTools,
    showHome
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
