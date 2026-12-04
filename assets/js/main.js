/* Configura aquí el endpoint de tu formulario de Formspree. */
const FORM_ENDPOINT = "https://formspree.io/f/REEMPLAZA_ID";

document.querySelectorAll("[data-year], #year").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const form = document.querySelector("#guide-form");
if (form) {
  const status = document.querySelector("#form-status");
  const successPanel = document.querySelector("#success-panel");
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const consentInput = document.querySelector("#privacy-consent");
  const submitButton = form.querySelector("button[type='submit']");

  const setError = (input, message) => {
    const error = document.querySelector(`#${input.id}-error`);
    error.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) input.setAttribute("aria-describedby", error.id);
    else input.removeAttribute("aria-describedby");
  };

  nameInput.addEventListener("input", () => setError(nameInput, ""));
  emailInput.addEventListener("input", () => setError(emailInput, ""));
  consentInput.addEventListener("change", () => {
    document.querySelector("#consent-error").textContent = "";
    consentInput.removeAttribute("aria-invalid");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    let valid = true;

    if (nameInput.value.trim().length < 2) {
      setError(nameInput, "Escribe tu nombre para continuar.");
      valid = false;
    }
    if (!emailInput.validity.valid || !emailInput.value.trim()) {
      setError(emailInput, "Revisa que tu correo esté bien escrito.");
      valid = false;
    }
    if (!consentInput.checked) {
      document.querySelector("#consent-error").textContent = "Necesitamos tu consentimiento para mandarte la guía.";
      consentInput.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (!valid) {
      form.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    if (FORM_ENDPOINT.includes("REEMPLAZA_ID")) {
      status.textContent = "Falta conectar el formulario. Configura el endpoint de Formspree en assets/js/main.js antes de publicar.";
      status.classList.add("form-status-error");
      return;
    }

    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.dataset.originalText = submitButton.innerHTML;
    submitButton.textContent = "Enviando…";
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("No se pudo enviar el formulario.");
      document.querySelector("#success-name").textContent = nameInput.value.trim().split(/\s+/)[0];
      successPanel.querySelector("a.button").href = form.dataset.downloadUrl || "assets/guia-10mil.pdf";
      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus();
    } catch (error) {
      status.textContent = "No se pudo enviar ahorita. Tus datos siguen aquí; inténtalo de nuevo en un momento.";
      status.classList.add("form-status-error");
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.innerHTML = submitButton.dataset.originalText;
    }
  });
}
