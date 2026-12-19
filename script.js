// ==========================================
// EL_SAKR TikTok PRO
// Version 1.1
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const tools = window.ElSakrTools;

    if (!tools) {
        alert("تعذر تحميل أدوات الصقر. راجع ملف tools.js");
        return;
    }

    const usernameInput = document.getElementById("username");
    const saveButton = document.getElementById("saveAccount");
    const accountMessage = document.getElementById("accountMessage");

    const main = document.querySelector("main");

    // ======================================
    // ACCOUNT
    // ======================================

    const savedUsername = localStorage.getItem("elsakr_username");

    if (savedUsername) {
        usernameInput.value = savedUsername;
    }

    saveButton.addEventListener("click", () => {

        let username = usernameInput.value.trim();
        username = username.replace(/^@/, "");

        if (!/^[a-zA-Z0-9._]{2,24}$/.test(username)) {

            accountMessage.textContent = "اسم المستخدم غير صحيح.";
            accountMessage.style.color = "#f87171";
            return;

        }

        localStorage.setItem("elsakr_username", username);

        accountMessage.textContent = "تم حفظ اسم الحساب بنجاح ✓";
        accountMessage.style.color = "#4ade80";

    });

    // ======================================
    // DYNAMIC SECTION
    // ======================================

    const dynamicSection = document.createElement("section");

    dynamicSection.id = "dynamicSection";
    dynamicSection.className = "section dynamic-section";
    dynamicSection.hidden = true;

    main.appendChild(dynamicSection);

    // ======================================
    // COPY SYSTEM
    // ======================================

    async function copyText(text, button) {

        try {

            await navigator.clipboard.writeText(text);

            button.textContent = "✓ تم النسخ";

        } catch (error) {

            const area = document.createElement("textarea");

            area.value = text;
            document.body.appendChild(area);

            area.select();

            const copied = document.execCommand("copy");

            area.remove();

            button.textContent = copied ? "✓ تم النسخ" : "تعذر النسخ";

        }

        setTimeout(() => {
            button.textContent = "📋 نسخ النتيجة";
        }, 2000);

    }

    function addCopyButton(container, text) {

        const button = document.createElement("button");

        button.className = "result-copy-btn";
        button.textContent = "📋 نسخ النتيجة";

        button.addEventListener("click", () => {
            copyText(text, button);
        });

        container.appendChild(button);

    }

    // ======================================
    // TOOL INTERFACE
    // ======================================

    function createInput(placeholder) {

        const input = document.createElement("input");

        input.type = "text";
        input.placeholder = placeholder;
        input.maxLength = 150;

        return input;

    }

    function createButton(label, action) {

        const button = document.createElement("button");

        button.className = "primary-btn";
        button.textContent = label;

        button.addEventListener("click", action);

        return button;

    }

    function createResult() {

        const result = document.createElement("div");

        result.id = "result";

        return result;

    }

    // ======================================
    // OPEN TOOLS
    // ======================================

    function openTool(page) {

        const pages = {

            security: "🛡️ حماية الحساب",

            analysis: "🔍 فحص الحساب",

            hashtags: "#️⃣ مولد الهاشتاجات",

            ideas: "💡 أفكار الفيديوهات",

            captions: "✍️ كاتب الوصف",

            growth: "🚀 مساعد الانتشار"

        };

        if (!pages[page]) return;

        dynamicSection.hidden = false;

        dynamicSection.innerHTML = "";

        const heading = document.createElement("div");

        heading.className = "section-heading";

        const title = document.createElement("h2");
        title.textContent = pages[page];

        const label = document.createElement("span");
        label.textContent = "EL SAKR PRO";

        heading.append(title, label);

        const box = document.createElement("div");
        box.className = "account-box";

        dynamicSection.append(heading, box);

        // ==================================
        // HASHTAGS
        // ==================================

        if (page === "hashtags") {

            const input = createInput("اكتب مجال الفيديو");

            const result = createResult();

            box.append(
                input,
                createButton("إنشاء الهاشتاجات", () => {

                    if (!input.value.trim()) {
                        result.textContent = "اكتب موضوع الفيديو أولاً.";
                        return;
                    }

                    const text = tools.generateHashtags(input.value);

                    result.textContent = text;

                    result.appendChild(
                        createCopyButtonForResult(text)
                    );

                }),
                result
            );

        }

        // ==================================
        // CAPTIONS
        // ==================================

        else if (page === "captions") {

            const input = createInput("موضوع الفيديو");

            const result = createResult();

            box.append(
                input,
                createButton("إنشاء وصف الفيديو", () => {

                    const text = tools.generateCaption(input.value);

                    result.textContent = text;

                    result.appendChild(
                        createCopyButtonForResult(text)
                    );

                }),
                result
            );

        }

        // ==================================
        // IDEAS
        // ==================================

        else if (page === "ideas") {

            const input = createInput("مجال المحتوى");

            const result = createResult();

            box.append(
                input,
                createButton("اقترح أفكاراً", () => {

                    const ideas = tools.generateIdeas(input.value);

                    result.innerHTML = "";

                    ideas.forEach(idea => {

                        const item = document.createElement("div");

                        item.className = "tool-result-item";
                        item.textContent = "💡 " + idea;

                        result.appendChild(item);

                    });

                    addCopyButton(result, ideas.join("\n"));

                }),
                result
            );

        }

        // ==================================
        // SECURITY
        // ==================================

        else if (page === "security") {

            const title = document.createElement("h3");

            title.textContent = "قائمة حماية حسابك";

            const result = createResult();

            const tips = tools.getSecurityTips();

            tips.forEach(tip => {

                const item = document.createElement("div");

                item.className = "tool-result-item";
                item.textContent = "🛡️ " + tip;

                result.appendChild(item);

            });

            addCopyButton(result, tips.join("\n"));

            box.append(title, result);

        }

        // ==================================
        // GROWTH
        // ==================================

        else if (page === "growth") {

            const title = document.createElement("h3");

            title.textContent = "نصائح تطوير المحتوى";

            const result = createResult();

            const tips = tools.getGrowthTips();

            tips.forEach(tip => {

                const item = document.createElement("div");

                item.className = "tool-result-item";
                item.textContent = "🚀 " + tip;

                result.appendChild(item);

            });

            addCopyButton(result, tips.join("\n"));

            box.append(title, result);

        }

        // ==================================
        // ACCOUNT ANALYSIS
        // ==================================

        else if (page === "analysis") {

            const input = createInput("@username");

            const result = createResult();

            box.append(
                input,
                createButton("فتح الحساب العام", () => {

                    const username = input.value.trim().replace(/^@/, "");

                    if (!/^[a-zA-Z0-9._]{2,24}$/.test(username)) {

                        result.textContent = "اكتب اسم مستخدم صحيح.";
                        return;

                    }

                    const link =
                        "https://www.tiktok.com/@" +
                        encodeURIComponent(username);

                    result.innerHTML = "";

                    const message = document.createElement("p");

                    message.textContent =
                        "تم تجهيز رابط الحساب العام. هذا لا يمثل فحصاً أمنياً داخلياً.";

                    const anchor = document.createElement("a");

                    anchor.href = link;
                    anchor.target = "_blank";
                    anchor.rel = "noopener noreferrer";
                    anchor.textContent = "فتح حساب TikTok";

                    result.append(message, anchor);

                }),
                result
            );

        }

        dynamicSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    function createCopyButtonForResult(text) {

        const button = document.createElement("button");

        button.className = "result-copy-btn";
        button.textContent = "📋 نسخ النتيجة";

        button.addEventListener("click", () => {
            copyText(text, button);
        });

        return button;

    }

    // ======================================
    // TOOL CARDS
    // ======================================

    document.querySelectorAll(".tool-card").forEach(card => {

        card.addEventListener("click", () => {

            openTool(card.dataset.page);

        });

    });

    // ======================================
    // BOTTOM NAVIGATION
    // ======================================

    document.querySelectorAll(".nav-item").forEach(item => {

        item.addEventListener("click", () => {

            document.querySelectorAll(".nav-item").forEach(nav => {
                nav.classList.remove("active");
            });

            item.classList.add("active");

            const page = item.dataset.page;

            if (page) {
                openTool(page);
            } else {
                dynamicSection.hidden = true;

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

        });

    });

    // ======================================
    // MENU
    // ======================================

    document.getElementById("menuBtn").addEventListener("click", () => {

        alert(
            "🦅 EL_SAKR TikTok PRO\n\n" +
            "الإصدار: 1.1\n" +
            "مساعد حماية وتطوير محتوى TikTok"
        );

    });

    console.log("EL_SAKR TikTok PRO Started!");

});