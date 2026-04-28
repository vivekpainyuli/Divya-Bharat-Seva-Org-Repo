const forms = Array.from(document.querySelectorAll<HTMLFormElement>("[data-enquiry-form]"));

function getValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return value.length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

forms.forEach((form) => {
  const status = form.querySelector<HTMLElement>("[data-form-status]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = getValue(formData, "name");
    const phone = getValue(formData, "phone");
    const email = getValue(formData, "email");
    const interest = getValue(formData, "interest");
    const message = getValue(formData, "message");
    const honeypot = getValue(formData, "website");
    const consent = formData.get("consent") === "on";
    const errors: string[] = [];

    form.querySelectorAll("[aria-invalid='true']").forEach((field) => field.setAttribute("aria-invalid", "false"));

    if (honeypot) {
      return;
    }

    if (!name) {
      errors.push("Please enter your full name.");
      form.querySelector("[name='name']")?.setAttribute("aria-invalid", "true");
    }

    if (!phone || phone.replace(/\D/g, "").length < 10) {
      errors.push("Please enter a valid mobile number.");
      form.querySelector("[name='phone']")?.setAttribute("aria-invalid", "true");
    }

    if (!isValidEmail(email)) {
      errors.push("Please enter a valid email address or leave it blank.");
      form.querySelector("[name='email']")?.setAttribute("aria-invalid", "true");
    }

    if (!consent) {
      errors.push("Please allow us to contact you about this enquiry.");
    }

    if (!status) {
      return;
    }

    if (errors.length > 0) {
      status.className = "mt-5 rounded-card border border-red-200 bg-red-50 p-4 text-sm text-red-700";
      status.textContent = errors[0] || "Please review the form.";
      return;
    }

    const whatsappNumber = form.dataset.whatsapp || "919045485603";
    const emailTarget = form.dataset.email || "arunbhardwaj612@gmail.com";
    const context = form.dataset.context || "Website enquiry";
    const body = [
      `Namaste, my name is ${name}.`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      interest ? `Interest: ${interest}` : "",
      message ? `Message: ${message}` : "",
      `Context: ${context}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
    const mailHref = `mailto:${emailTarget}?subject=${encodeURIComponent(context)}&body=${encodeURIComponent(body)}`;

    status.className = "mt-5 rounded-card border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800";
    status.innerHTML = `Thank you, ${name}. Your details are ready. <a class="font-bold underline" href="${whatsappHref}" target="_blank" rel="noreferrer">Send on WhatsApp</a> or <a class="font-bold underline" href="${mailHref}">send by email</a>.`;
    form.reset();
  });
});
