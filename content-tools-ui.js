
/* EL_SAKR TikTok PRO
   Content Tools UI v1.0
*/

(function () {
  "use strict";

  function render(container) {
    if (!container || !window.ElSakrContent) return;

    container.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "content-tools";

    const header = document.createElement("div");
    header.className = "content-header";
    header.innerHTML = `
      <h2>🚀 أدوات صناعة المحتوى</h2>
      <p>جهّز أفكارك وأوصاف فيديوهاتك وهاشتاجاتك بسهولة.</p>
    `;

    function createTool(title, placeholder, buttonText, action) {
      const card = document.createElement("section");
      card.className = "content-tool-card";

      const heading = document.createElement("h3");
      heading.textContent = title;

      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = placeholder;
      input.maxLength = 100;

      const button = document.createElement("button");
      button.className = "content-action-btn";
      button.textContent = buttonText;

      const result = document.createElement("div");
      result.className = "content-result";
      result.hidden = true;

      const copy = document.createElement("button");
      copy.className = "content-copy-btn";
      copy.textContent = "نسخ النتيجة";
      copy.hidden = true;

      button.addEventListener("click", function () {
        const topic = input.value.trim();

        if (!topic) {
          input.focus();
          input.placeholder = "اكتب الموضوع أولًا";
          return;
        }

        result.textContent = action(topic);
        result.hidden = false;
        copy.hidden = false;
      });

      copy.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(result.textContent);
          copy.textContent = "تم النسخ ✓";
        } catch {
          copy.textContent = "تعذر النسخ";
        }

        setTimeout(() => {
          copy.textContent = "نسخ النتيجة";
        }, 1500);
      });

      card.append(heading, input, button, result, copy);
      return card;
    }

    wrapper.appendChild(header);

    wrapper.appendChild(
      createTool(
        "💡 مولد أفكار الفيديو",
        "اكتب موضوع الفيديو",
        "اقترح فكرة",
        ElSakrContent.generateIdea
      )
    );

    wrapper.appendChild(
      createTool(
        "✍️ كاتب وصف الفيديو",
        "اكتب موضوع الفيديو",
        "اكتب الوصف",
        ElSakrContent.generateCaption
      )
    );

    wrapper.appendChild(
      createTool(
        "#️⃣ مولد الهاشتاجات",
        "اكتب مجال الفيديو",
        "أنشئ الهاشتاجات",
        ElSakrContent.generateHashtags
      )
    );

    const tipsCard = document.createElement("section");
    tipsCard.className = "content-tool-card";

    const tipsTitle = document.createElement("h3");
    tipsTitle.textContent = "📈 نصائح تحسين المحتوى";

    tipsCard.appendChild(tipsTitle);

    ElSakrContent.getContentTips().forEach(tip => {
      const item = document.createElement("div");
      item.className = "content-tip";
      item.textContent = "✓ " + tip;
      tipsCard.appendChild(item);
    });

    wrapper.appendChild(tipsCard);
    container.appendChild(wrapper);
  }

  window.ElSakrContentUI = { render };
})();
