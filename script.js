// ===================================
// EL_SAKR TikTok PRO
// Main JavaScript
// ===================================

document.addEventListener("DOMContentLoaded", () => {

    const usernameInput = document.getElementById("username");
    const saveButton = document.getElementById("saveAccount");
    const accountMessage = document.getElementById("accountMessage");

    // Load saved username
    const savedUsername = localStorage.getItem("elsakr_username");

    if (savedUsername && usernameInput) {
        usernameInput.value = savedUsername;
    }

    // Save TikTok username
    if (saveButton) {
        saveButton.addEventListener("click", () => {

            let username = usernameInput.value.trim();

            username = username.replace(/^@/, "");

            if (!username) {
                accountMessage.textContent = "اكتب اسم حسابك أولاً";
                accountMessage.style.color = "#f87171";
                return;
            }

            if (!/^[a-zA-Z0-9._]{2,24}$/.test(username)) {
                accountMessage.textContent =
                    "اسم المستخدم غير صالح. راجع الاسم وحاول مرة أخرى.";
                accountMessage.style.color = "#f87171";
                return;
            }

            localStorage.setItem("elsakr_username", username);

            accountMessage.textContent =
                "تم حفظ اسم الحساب بنجاح ✓";

            accountMessage.style.color = "#4ade80";
        });
    }

    // Tool navigation
    const toolCards = document.querySelectorAll("[data-page]");

    toolCards.forEach(card => {

        card.addEventListener("click", () => {

            const page = card.dataset.page;

            openTool(page);

        });

    });

    // Open tools
    function openTool(page) {

        const pages = {
            security: "مركز حماية الحساب",
            analysis: "فحص المعلومات العامة",
            hashtags: "مولد الهاشتاجات",
            ideas: "أفكار الفيديوهات",
            captions: "كاتب وصف الفيديو",
            growth: "مساعد انتشار الفيديوهات"
        };

        if (!pages[page]) return;

        alert(
            pages[page] +
            "\n\nالأداة قيد التطوير. سيتم تفعيل هذه الميزة في التحديث القادم."
        );
    }

    // Mobile menu
    const menuButton = document.getElementById("menuBtn");

    if (menuButton) {

        menuButton.addEventListener("click", () => {

            alert(
                "🦅 EL_SAKR TikTok PRO\n\n" +
                "الإصدار: 1.0\n" +
                "منصة أدوات حماية وتطوير محتوى TikTok"
            );

        });

    }

    // Bottom navigation
    document.querySelectorAll(".nav-item[data-page]").forEach(item => {

        item.addEventListener("click", () => {

            document.querySelectorAll(".nav-item").forEach(nav => {
                nav.classList.remove("active");
            });

            item.classList.add("active");

        });

    });

    console.log("EL_SAKR TikTok PRO Started Successfully");

});