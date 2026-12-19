
document.addEventListener("DOMContentLoaded", () => {
  const imageInput = document.getElementById("videoImage");
  const preview = document.getElementById("imagePreview");
  const generateBtn = document.getElementById("prepareVideoBtn");
  const result = document.getElementById("videoResult");

  if (!imageInput || !preview || !generateBtn || !result) return;

  let selectedImageUrl = null;

  imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];

    if (selectedImageUrl) {
      URL.revokeObjectURL(selectedImageUrl);
      selectedImageUrl = null;
    }

    preview.replaceChildren();

    if (!file) {
      preview.textContent = "معاينة الصورة ستظهر هنا";
      return;
    }

    if (!file.type.startsWith("image/")) {
      preview.textContent = "من فضلك اختر صورة صحيحة.";
      imageInput.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      preview.textContent = "حجم الصورة يجب ألا يتجاوز 10 ميجابايت.";
      imageInput.value = "";
      return;
    }

    selectedImageUrl = URL.createObjectURL(file);

    const img = document.createElement("img");
    img.src = selectedImageUrl;
    img.alt = "معاينة الصورة";
    preview.appendChild(img);
  });

  generateBtn.addEventListener("click", () => {
    const idea = document.getElementById("videoIdea").value.trim();
    const style = document.getElementById("videoStyle").value;
    const ratio = document.getElementById("videoRatio").value;
    const image = imageInput.files[0];

    if (!idea && !image) {
      result.textContent = "اكتب فكرة الفيديو أو ارفع صورة أولاً.";
      return;
    }

    const styleNames = {
      cinematic: "سينمائي",
      football: "كرة قدم",
      gaming: "ألعاب",
      educational: "تعليمي",
      social: "سوشيال ميديا"
    };

    result.textContent =
      "تم تجهيز وصف مشروع الفيديو!\n\n" +
      "الفكرة: " + (idea || "إنشاء فيديو اعتماداً على الصورة") +
      "\nالأسلوب: " + styleNames[style] +
      "\nالمقاس: " + ratio +
      "\nالصورة: " + (image ? image.name : "لم يتم رفع صورة") +
      "\n\nهذه معاينة للإعدادات فقط. توليد ملف فيديو فعلي يحتاج ربط خدمة AI خارجية.";

    const prompt = [
      "أنشئ فيديو بناءً على الفكرة التالية:",
      idea || "استخدم الصورة المرفوعة كمصدر للمشهد",
      "الأسلوب: " + styleNames[style],
      "المقاس: " + ratio
    ].join("\n");

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.textContent = "نسخ وصف الفيديو";

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(prompt);
        copyBtn.textContent = "تم النسخ ✓";
      } catch {
        copyBtn.textContent = "تعذر النسخ";
      }
    });

    result.appendChild(document.createElement("br"));
    result.appendChild(copyBtn);
  });

  window.addEventListener("beforeunload", () => {
    if (selectedImageUrl) {
      URL.revokeObjectURL(selectedImageUrl);
    }
  });
});
