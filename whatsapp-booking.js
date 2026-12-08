(() => {
  const WHATSAPP_NUMBER = "201043610816";
  const FORM_SELECTOR = 'form:has(input[name="full_name"])';

  function addWhatsAppOption() {
    const form = document.querySelector(FORM_SELECTOR);
    if (!form || form.dataset.whatsappReady === "true") return;

    const submitButton = form.querySelector('button[type="submit"]');
    if (!submitButton) return;

    form.dataset.whatsappReady = "true";
    const whatsappButton = document.createElement("button");
    whatsappButton.type = "button";
    whatsappButton.className = "submit-button whatsapp-booking-button";
    whatsappButton.textContent = "إرسال عبر واتساب";

    whatsappButton.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const message = [
        "طلب جلسة استشارية أولية",
        `الاسم: ${data.full_name}`,
        `البريد: ${data.email}`,
        `الهاتف: ${data.phone}`,
        `الخدمة المطلوبة: ${data.service}`,
        `تفاصيل: ${data.message || "-"}`,
      ].join("\n");
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    submitButton.insertAdjacentElement("afterend", whatsappButton);
    const privacy = form.querySelector(".privacy");
    if (privacy) {
      privacy.textContent = "اختر البريد أو واتساب؛ سنجهّز رسالة ببياناتك، وترسلها بنفسك من التطبيق الذي تختاره.";
    }
  }

  addWhatsAppOption();
  const root = document.getElementById("root");
  if (root) {
    new MutationObserver(addWhatsAppOption).observe(root, { childList: true, subtree: true });
  }
})();
