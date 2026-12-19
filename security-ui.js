
/* EL_SAKR TikTok PRO
   Security UI v1.0
*/

(function () {
  "use strict";

  const STORAGE_KEY = "elsakr_security_checks";

  function getCompleted() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCompleted(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function renderSecurity(container) {
    if (!container || !window.ElSakrSecurity) return;

    const checks = ElSakrSecurity.getChecks();
    let completed = getCompleted();

    container.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "security-container";

    const header = document.createElement("div");
    header.className = "security-header";
    header.innerHTML = `
      <h2>🛡️ مركز أمان الحساب</h2>
      <p>راجع خطوات الأمان وحدد الخطوات التي أكملتها بنفسك.</p>
    `;

    const progress = document.createElement("div");
    progress.className = "security-progress";

    const progressTop = document.createElement("div");
    progressTop.className = "security-progress-top";

    const progressText = document.createElement("span");
    const progressNumber = document.createElement("span");

    const progressBar = document.createElement("div");
    progressBar.className = "security-progress-bar";

    const progressFill = document.createElement("div");
    progressFill.className = "security-progress-fill";

    progressBar.appendChild(progressFill);
    progress.append(progressTop, progressBar);
    progressTop.append(progressText, progressNumber);

    const list = document.createElement("div");

    function updateProgress() {
      const data = ElSakrSecurity.getProgress(completed);

      progressText.textContent = "تقدم إكمال الخطوات";
      progressNumber.textContent =
        `${data.done} من ${data.total}`;

      progressFill.style.width = `${data.percentage}%`;
    }

    checks.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "security-check";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = completed.includes(index);

      const content = document.createElement("div");
      content.className = "security-check-content";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const description = document.createElement("p");
      description.textContent = item.description;

      const importance = document.createElement("span");
      importance.className = "security-importance";
      importance.textContent = item.importance;

      content.append(title, description, importance);
      card.append(checkbox, content);

      if (checkbox.checked) {
        card.classList.add("security-complete");
      }

      checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
          completed.push(index);
        } else {
          completed = completed.filter(id => id !== index);
        }

        completed = [...new Set(completed)];
        saveCompleted(completed);

        card.classList.toggle(
          "security-complete",
          checkbox.checked
        );

        updateProgress();
      });

      list.appendChild(card);
    });

    const note = document.createElement("div");
    note.className = "security-note";
    note.textContent =
      "ملاحظة: هذه قائمة إرشادية تحفظ اختياراتك على هذا الجهاز. " +
      "لا تفحص حساب TikTok ولا تؤكد أن إعدادات الأمان مفعّلة بالفعل.";

    const reset = document.createElement("button");
    reset.className = "security-reset";
    reset.textContent = "إعادة تعيين القائمة";

    reset.addEventListener("click", function () {
      completed = [];
      saveCompleted(completed);
      renderSecurity(container);
    });

    wrapper.append(header, progress, list, note, reset);
    container.appendChild(wrapper);

    updateProgress();
  }

  window.ElSakrSecurityUI = {
    render: renderSecurity
  };
})();
