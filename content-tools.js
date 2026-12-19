
/* EL_SAKR TikTok PRO
   Content Tools v1.0
*/

(function () {
  "use strict";

  const ideas = [
    "اعمل فيديو بعنوان: 3 أشياء لا يعرفها معظم الناس عن هذا الموضوع.",
    "شارك تجربة شخصية قصيرة وماذا تعلمت منها.",
    "اعرض معلومة مفيدة في أقل من دقيقة.",
    "اعمل مقارنة بين شيئين بطريقة بسيطة.",
    "جاوب عن سؤال يتكرر من متابعيك.",
    "اعرض كواليس إعداد الفيديو.",
    "قدم نصيحة سريعة للمبتدئين.",
    "حوّل معلومة صعبة إلى شرح بسيط."
  ];

  const captions = [
    "استنوا للنهاية، المعلومة الأخيرة مهمة جدًا! 🔥",
    "إيه رأيكم في الموضوع ده؟ شاركونا في التعليقات 👇",
    "معلومة جديدة ممكن تفيدك النهارده 💡",
    "لو استفدت من الفيديو، شاركه مع أصحابك ❤️",
    "تابعونا للمزيد من المحتوى المفيد ✨"
  ];

  const hashtags = [
    "#TikTok",
    "#ForYou",
    "#محتوى",
    "#اكسبلور",
    "#ترند"
  ];

  function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function generateIdea(topic) {
    const subject = String(topic || "موضوعك").trim();
    return randomItem(ideas) + "\nالموضوع المقترح: " + subject;
  }

  function generateCaption(topic) {
    const subject = String(topic || "الفيديو").trim();
    return randomItem(captions) + "\nموضوع الفيديو: " + subject;
  }

  function generateHashtags(topic) {
    const subject = String(topic || "عام").trim();
    return [
      ...hashtags,
      "#" + subject.replace(/\s+/g, "")
    ].join(" ");
  }

  function getContentTips() {
    return [
      "ابدأ الفيديو بفكرة واضحة تجذب الانتباه.",
      "استخدم إضاءة وصوتًا مناسبين.",
      "اجعل الفيديو مركزًا على فكرة واحدة.",
      "اكتب وصفًا يشرح محتوى الفيديو بوضوح.",
      "انشر بانتظام دون التضحية بجودة المحتوى.",
      "تابع إحصائيات المشاهدة لفهم جمهورك."
    ];
  }

  window.ElSakrContent = {
    generateIdea,
    generateCaption,
    generateHashtags,
    getContentTips
  };
})();
