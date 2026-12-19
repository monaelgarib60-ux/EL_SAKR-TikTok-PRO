
/* EL_SAKR TikTok PRO
   Security Guide v1.0
*/

const ElSakrSecurity = {
  checks: [
    {
      title: "تفعيل التحقق بخطوتين",
      description: "فعّل التحقق بخطوتين من إعدادات الأمان في TikTok.",
      importance: "مهم جدًا"
    },
    {
      title: "مراجعة الأجهزة المتصلة",
      description: "راجع الأجهزة المسجل دخولها وسجّل الخروج من أي جهاز لا تعرفه.",
      importance: "مهم جدًا"
    },
    {
      title: "تأمين البريد الإلكتروني",
      description: "تأكد أن بريدك الإلكتروني آمن ويمكنك الوصول إليه.",
      importance: "مهم"
    },
    {
      title: "تأمين رقم الهاتف",
      description: "تأكد أن رقم الهاتف المرتبط بالحساب يخصك وما زال يعمل.",
      importance: "مهم"
    },
    {
      title: "تجنب الروابط المشبوهة",
      description: "لا تفتح روابط تدّعي زيادة المتابعين أو توثيق الحساب.",
      importance: "مهم"
    },
    {
      title: "عدم مشاركة رموز التحقق",
      description: "لا تشارك رمز تسجيل الدخول مع أي شخص.",
      importance: "مهم جدًا"
    }
  ],

  getChecks() {
    return this.checks;
  },

  getProgress(completed) {
    const total = this.checks.length;
    const done = completed.length;

    return {
      total,
      done,
      percentage: Math.round((done / total) * 100)
    };
  }
};

window.ElSakrSecurity = ElSakrSecurity;
