// =====================================
// EL_SAKR TikTok PRO - Smart Tools
// =====================================

const ElSakrTools = {

    // Generate hashtags
    generateHashtags(topic) {

        const database = {
            gaming: ["Gaming", "Gamer", "Gameplay", "Games", "TikTokGaming"],
            football: ["Football", "Soccer", "Goals", "FootballTikTok", "Sports"],
            comedy: ["Comedy", "Funny", "Humor", "FunnyVideos", "Laugh"],
            education: ["Education", "Learning", "Knowledge", "StudyTips", "LearnOnTikTok"],
            beauty: ["Beauty", "Skincare", "Makeup", "BeautyTips", "Style"],
            food: ["Food", "Cooking", "Recipes", "FoodTok", "Delicious"],
            general: ["FYP", "ForYou", "TikTok", "Trending", "NewVideo"]
        };

        const key = String(topic || "").toLowerCase().trim();

        const category = Object.keys(database).find(item =>
            key.includes(item)
        );

        const tags = database[category || "general"];

        return tags.map(tag => "#" + tag).join(" ");
    },

    // Generate video caption
    generateCaption(topic) {

        if (!topic || !topic.trim()) {
            return "اكتب موضوع الفيديو أولاً.";
        }

        const captions = [
            `🔥 استمتعوا بالمحتوى الجديد عن ${topic}! رأيكم يهمني ❤️`,
            `🚀 فيديو جديد عن ${topic}! شاركوني رأيكم في التعليقات 👇`,
            `✨ مين مهتم بـ ${topic}؟ الفيديو ده ليكم!`,
            `💥 متفوتوش الفيديو الجديد عن ${topic}!`
        ];

        return captions[
            Math.floor(Math.random() * captions.length)
        ];
    },

    // Generate content ideas
    generateIdeas(topic) {

        if (!topic || !topic.trim()) {
            return ["اكتب مجال المحتوى أولاً."];
        }

        return [
            `اعمل فيديو تعريفي عن ${topic}`,
            `شارك 5 معلومات مفيدة عن ${topic}`,
            `اعرض أشهر الأخطاء في ${topic}`,
            `اعمل تحدي مرتبط بـ ${topic}`,
            `جاوب عن أكثر الأسئلة انتشاراً حول ${topic}`
        ];
    },

    // Account safety checklist
    getSecurityTips() {

        return [
            "استخدم كلمة مرور قوية وفريدة.",
            "فعّل التحقق بخطوتين.",
            "راجع الأجهزة المسجلة في حسابك.",
            "لا تشارك رمز التحقق مع أي شخص.",
            "تجنب الروابط والرسائل المشبوهة.",
            "راجع إعدادات الخصوصية بانتظام.",
            "اربط بريدك ورقم هاتفك بالحساب إذا كان ذلك مناسباً."
        ];
    },

    // Best publishing practices
    getGrowthTips() {

        return [
            "ابدأ الفيديو بفكرة تشد الانتباه.",
            "اجعل محتوى الفيديو واضحاً ومفيداً.",
            "استخدم وصفاً مرتبطاً بالفيديو.",
            "اختر هاشتاجات مناسبة للمحتوى.",
            "تابع تحليلات المشاهدات والتفاعل.",
            "حافظ على جدول نشر منتظم يناسبك.",
            "جرّب أفكاراً مختلفة وتابع النتائج."
        ];
    }

};

// Make tools available to the application
window.ElSakrTools = ElSakrTools;