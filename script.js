// ==========================================
// EL_SAKR TikTok PRO
// Main Application
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const usernameInput = document.getElementById("username");
    const saveButton = document.getElementById("saveAccount");
    const accountMessage = document.getElementById("accountMessage");

    const tools = window.ElSakrTools;

    // Load saved account
    const savedUsername = localStorage.getItem("elsakr_username");

    if (savedUsername && usernameInput) {
        usernameInput.value = savedUsername;
    }

    // Save username
    saveButton.addEventListener("click", () => {

        let username = usernameInput.value.trim();
        username = username.replace(/^@/, "");

        if (!/^[a-zA-Z0-9._]{2,24}$/.test(username)) {
            accountMessage.textContent = "اكتب اسم مستخدم صحيح.";
            accountMessage.style.color = "#f87171";
            return;
        }

        localStorage.setItem("elsakr_username", username);

        accountMessage.textContent = "تم حفظ الحساب بنجاح ✓";
        accountMessage.style.color = "#4ade80";

    });

    // Create application content
    const main = document.querySelector("main");

    const toolSection = document.createElement("section");
    toolSection.className = "section dynamic-section";
    toolSection.id = "dynamicSection";
    toolSection.hidden = true;

    main.appendChild(toolSection);

    // Navigation
    function openTool(page) {

        const pages = {

            security: {
                title: "🛡️ مركز حماية الحساب",
                description: "خطوات تساعدك في تأمين حسابك."
            },

            analysis: {
                title: "🔍 فحص المعلومات العامة",
                description: "افحص اسم المستخدم والمعلومات المتاحة علنياً."
            },

            hashtags: {
                title: "#️⃣ مولد الهاشتاجات",
                description: "أنشئ هاشتاجات مناسبة لموضوع الفيديو."
            },

            ideas: {
                title: "💡 أفكار الفيديوهات",
                description: "احصل على أفكار جديدة لصناعة المحتوى."
            },

            captions: {
                title: "✍️ كاتب وصف الفيديو",
                description: "اكتب موضوع الفيديو لإنشاء وصف جذاب."
            },

            growth: {
                title: "🚀 مساعد الانتشار",
                description: "نصائح عملية لتحسين جودة المحتوى."
            }

        };

        const data = pages[page];

        if (!data) return;

        toolSection.hidden = false;

        let content = `
            <div class="section-heading">
                <h2>${data.title}</h2>
                <span>EL SAKR PRO</span>
            </div>

            <div class="account-box">
                <p>${data.description}</p>
                <div id="toolContent" style="margin-top:18px"></div>
            </div>
        `;

        toolSection.innerHTML = content;

        const output = document.getElementById("toolContent");

        if (page === "hashtags") {

            output.innerHTML = `
                <label>موضوع الفيديو</label>
                <input id="toolInput" placeholder="مثلاً: football"
                style="width:100%;padding:14px;margin-top:10px;border-radius:10px;background:#080d19;color:white;border:1px solid #29364b">

                <button class="primary-btn" id="generateBtn">إنشاء الهاشتاجات</button>

                <div id="result" style="margin-top:15px;line-height:2"></div>
            `;

            document.getElementById("generateBtn").onclick = () => {

                const topic = document.getElementById("toolInput").value;

                const result = tools.generateHashtags(topic);

                document.getElementById("result").textContent = result;

            };

        }

        else if (page === "captions") {

            output.innerHTML = `
                <label>موضوع الفيديو</label>
                <input id="toolInput" placeholder="اكتب موضوع الفيديو"
                style="width:100%;padding:14px;margin-top:10px;border-radius:10px;background:#080d19;color:white;border:1px solid #29364b">

                <button class="primary-btn" id="generateBtn">إنشاء الوصف</button>

                <div id="result" style="margin-top:15px;line-height:2"></div>
            `;

            document.getElementById("generateBtn").onclick = () => {

                const topic = document.getElementById("toolInput").value;

                document.getElementById("result").textContent =
                    tools.generateCaption(topic);

            };

        }

        else if (page === "ideas") {

            output.innerHTML = `
                <label>مجال المحتوى</label>
                <input id="toolInput" placeholder="مثلاً: كرة القدم"
                style="width:100%;padding:14px;margin-top:10px;border-radius:10px;background:#080d19;color:white;border:1px solid #29364b">

                <button class="primary-btn" id="generateBtn">اقترح أفكاراً</button>

                <div id="result" style="margin-top:15px;line-height:2"></div>
            `;

            document.getElementById("generateBtn").onclick = () => {

                const topic = document.getElementById("toolInput").value;

                const ideas = tools.generateIdeas(topic);

                document.getElementById("result").innerHTML = "";

                ideas.forEach(idea => {

                    const item = document.createElement("p");
                    item.textContent = "💡 " + idea;

                    document.getElementById("result").appendChild(item);

                });

            };

        }

        else if (page === "security") {

            output.innerHTML = `
                <h3>قائمة حماية حسابك</h3>
                <div id="result"></div>
            `;

            const result = document.getElementById("result");

            tools.getSecurityTips().forEach(tip => {

                const item = document.createElement("p");
                item.textContent = "🛡️ " + tip;
                item.style.marginTop = "12px";

                result.appendChild(item);

            });

        }

        else if (page === "growth") {

            output.innerHTML = `
                <h3>نصائح تطوير المحتوى</h3>
                <div id="result"></div>
            `;

            const result = document.getElementById("result");

            tools.getGrowthTips().forEach(tip => {

                const item = document.createElement("p");
                item.textContent = "🚀 " + tip;
                item.style.marginTop = "12px";

                result.appendChild(item);

            });

        }

        else if (page === "analysis") {

            output.innerHTML = `
                <label>اسم حساب TikTok</label>

                <input id="analysisInput"
                placeholder="@username"
                style="width:100%;padding:14px;margin-top:10px;border-radius:10px;background:#080d19;color:white;border:1px solid #29364b">

                <button class="primary-btn" id="analysisBtn">فتح الحساب العام</button>

                <div id="result" style="margin-top:15px"></div>
            `;

            document.getElementById("analysisBtn").onclick = () => {

                let username = document.getElementById("analysisInput").value.trim();
                username = username.replace(/^@/, "");

                if (!/^[a-zA-Z0-9._]{2,24}$/.test(username)) {

                    document.getElementById("result").textContent =
                        "يرجى إدخال اسم مستخدم صحيح.";

                    return;

                }

                const link = "https://www.tiktok.com/@" + encodeURIComponent(username);

                const result = document.getElementById("result");

                result.innerHTML = `
                    <p>تم تجهيز رابط الحساب العام.</p>
                    <a href="${link}" target="_blank" rel="noopener noreferrer"
                    style="color:#50a8ff">فتح حساب TikTok</a>
                    <p style="margin-top:10px;color:#929db2">
                    هذه ليست نتيجة فحص أمني داخلي للحساب.
                    </p>
                `;

            };

        }

        toolSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    // Tool cards
    document.querySelectorAll(".tool-card").forEach(card => {

        card.addEventListener("click", () => {
            openTool(card.dataset.page);
        });

    });

    // Bottom navigation
    document.querySelectorAll(".nav-item[data-page]").forEach(item => {

        item.addEventListener("click", () => {

            document.querySelectorAll(".nav-item").forEach(nav => {
                nav.classList.remove("active");
            });

            item.classList.add("active");

            openTool(item.dataset.page);

        });

    });

    // Menu
    document.getElementById("menuBtn").addEventListener("click", () => {

        alert(
            "🦅 EL_SAKR TikTok PRO\n" +
            "الإصدار 1.0.0\n" +
            "Smart TikTok Assistant"
        );

    });

    console.log("EL_SAKR TikTok PRO Ready!");

});