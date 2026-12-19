
window.ELSakrStory = (() => {
  function createScenes(story, count = 5) {
    const text = story.trim();

    if (!text) {
      throw new Error("اكتب القصة أولاً");
    }

    const hero = {
      name: "البطل الرئيسي",
      appearance: "طفل مصري عمره 13 سنة، شعر أسود قصير، ملامح ودودة",
      clothes: "قميص كرة قدم أحمر، شورت أسود، حذاء رياضي بسيط",
      style: "رسوم ثلاثية الأبعاد سينمائية عالية الجودة"
    };

    const scenes = [
      {
        title: "بداية الحلم",
        place: "شارع مصري بسيط بجوار ملعب كرة قدم صغير",
        action: "الطفل يشاهد مباراة كرة قدم من خلف سور الملعب ويحلم بالمشاركة.",
        camera: "لقطة واسعة تتحول تدريجياً إلى لقطة قريبة لوجه الطفل.",
        mood: "الأمل والطموح"
      },
      {
        title: "أول خطوة",
        place: "ملعب شعبي وقت الصباح",
        action: "الطفل يتدرب بالكرة بمفرده ويكرر المراوغة والتسديد.",
        camera: "لقطات متتابعة لحركة القدم والكرة ثم لقطة جانبية.",
        mood: "الحماس والإصرار"
      },
      {
        title: "مواجهة الصعوبات",
        place: "ملعب التدريب وقت الغروب",
        action: "الطفل يفشل في تسديدة، ثم يحاول مرة أخرى ويتلقى تشجيعاً من مدربه.",
        camera: "لقطة متوسطة للمدرب والطفل ثم لقطة قريبة للكرة.",
        mood: "التحدي وعدم الاستسلام"
      },
      {
        title: "الفرصة الكبيرة",
        place: "مدخل استاد كرة قدم ضخم مضاء بالكشافات",
        action: "الطفل يدخل الملعب مرتدياً زي فريقه وينظر إلى المدرجات المليئة بالجماهير.",
        camera: "لقطة خلفية تتبع خطواته ثم لقطة واسعة للاستاد.",
        mood: "الدهشة والفخر"
      },
      {
        title: "تحقيق الحلم",
        place: "داخل الاستاد أثناء المباراة",
        action: "الطفل يسجل هدفاً ويحتفل مع زملائه وسط تصفيق الجماهير.",
        camera: "لقطة حركة للكرة ثم لقطة احتفال سينمائية واسعة.",
        mood: "الفرح والانتصار"
      }
    ];

    return scenes.slice(0, count).map((scene, index) => {
      const prompt = [
        hero.style,
        "شخصية البطل ثابتة في جميع المشاهد:",
        hero.appearance,
        "الملابس الثابتة: " + hero.clothes,
        "المشهد: " + scene.title,
        "المكان: " + scene.place,
        "الحركة: " + scene.action,
        "حركة الكاميرا: " + scene.camera,
        "المشاعر: " + scene.mood,
        "القصة الأصلية: " + text,
        "فيديو عمودي 9:16، إضاءة سينمائية، تفاصيل واضحة،",
        "لا تغير شكل البطل أو ملابسه، لا تضف كتابة عشوائية."
      ].join("\n");

      return {
        number: index + 1,
        title: scene.title,
        description: scene.action,
        place: scene.place,
        camera: scene.camera,
        mood: scene.mood,
        prompt
      };
    });
  }

  function downloadPrompts(scenes) {
    const content = scenes.map(scene =>
      "المشهد " + scene.number + ": " + scene.title +
      "\n" + scene.description +
      "\nالمكان: " + scene.place +
      "\nالكاميرا: " + scene.camera +
      "\n\n" + scene.prompt
    ).join("\n\n--------------------\n\n");

    const blob = new Blob(
      ["\uFEFF" + content],
      { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "EL_SAKR_AI_Story.txt";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return {
    createScenes,
    downloadPrompts
  };
})();
