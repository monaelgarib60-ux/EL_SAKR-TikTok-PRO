
window.ELSakrStory = (() => {
  function createScenes(story, count = 5) {
    const text = story.trim();

    if (!text) {
      throw new Error("اكتب القصة أولاً");
    }

    const scenes = [
      "المشهد الافتتاحي: تقديم المكان والأجواء والشخصيات.",
      "المشهد الثاني: ظهور الشخصية الرئيسية وبداية الحدث.",
      "المشهد الثالث: تطور الأحداث والتفاعل والحوار.",
      "المشهد الرابع: الوصول إلى اللحظة الحاسمة.",
      "المشهد الأخير: نهاية مؤثرة مع لقطة سينمائية."
    ];

    return scenes.slice(0, count).map((description, index) => ({
      number: index + 1,
      description,
      story,
      prompt:
        "أنشئ مشهداً سينمائياً ثلاثي الأبعاد عمودياً 9:16. " +
        "القصة: " + text +
        " وصف المشهد: " + description +
        " حافظ على ثبات شكل الشخصيات والملابس والألوان " +
        "بين المشاهد. لا تضف نصوصاً عشوائية داخل الصورة."
    }));
  }

  function downloadPrompts(scenes) {
    const content = scenes.map(scene =>
      "المشهد " + scene.number + "\n" +
      scene.description + "\n\n" +
      scene.prompt
    ).join("\n\n--------------------\n\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "EL_SAKR_story_scenes.txt";
    link.click();

    URL.revokeObjectURL(url);
  }

  return { createScenes, downloadPrompts };
})();
