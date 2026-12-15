const form = document.querySelector("#message-form");
const errorSummary = document.querySelector("#erreurs");
const errorTitle = document.querySelector("#titre-erreurs");
const errorList = document.querySelector("#liste-erreurs");
const preview = document.querySelector("#apercu");
const previewText = document.querySelector("#texte-apercu");
const emailLink = document.querySelector("#ouvrir-message");
const email = document.querySelector("#email");
const subject = document.querySelector("#sujet");
const message = document.querySelector("#message");
const nameField = document.querySelector("#nom");

const fields = [
  {
    input: email,
    description: "aide-email",
    error: () => {
      if (!email.value.trim()) return "Adresse e-mail : saisissez votre adresse.";
      if (email.validity.typeMismatch) return "Adresse e-mail : utilisez un format comme nom@exemple.fr.";
      if (email.value.length > email.maxLength) return "Adresse e-mail : utilisez 254 caractères ou moins.";
      return "";
    },
  },
  {
    input: subject,
    error: () => subject.value ? "" : "Sujet : choisissez une option dans la liste.",
  },
  {
    input: message,
    description: "aide-message",
    error: () => {
      if (!message.value.trim()) return "Votre message : saisissez un message.";
      if (message.value.length > message.maxLength) return "Votre message : utilisez 1 000 caractères ou moins.";
      return "";
    },
  },
];

function showErrors() {
  const items = [];
  for (const { input, description, error } of fields) {
    const text = error();
    const errorElement = document.querySelector(`#erreur-${input.id}`);
    errorElement.hidden = !text;
    errorElement.textContent = text;
    const descriptions = [description, text && errorElement.id].filter(Boolean).join(" ");

    if (descriptions) input.setAttribute("aria-describedby", descriptions);
    else input.removeAttribute("aria-describedby");

    if (!text) {
      input.removeAttribute("aria-invalid");
      continue;
    }

    input.setAttribute("aria-invalid", "true");
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${input.id}`;
    link.textContent = text;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      input.focus();
    });
    item.append(link);
    items.push(item);
  }
  errorList.replaceChildren(...items);
  errorSummary.hidden = items.length === 0;
  return items.length > 0;
}

function invalidatePreview() {
  preview.hidden = true;
  previewText.textContent = "";
  emailLink.href = "mailto:contact@nicetoile.com";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  invalidatePreview();
  if (showErrors()) {
    errorTitle.focus();
    return;
  }

  const name = nameField.value.trim();
  const signature = name ? `Nom : ${name}\nE-mail : ${email.value}` : `E-mail : ${email.value}`;
  const body = `${message.value.trim()}\n\n${signature}`;
  previewText.textContent = `${subject.value}\n\n${body}`;
  // RFC 6068 uses CRLF line breaks in the body of a mailto URI.
  emailLink.href = `mailto:contact@nicetoile.com?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;
  preview.hidden = false;
  document.querySelector("#titre-apercu").focus();
});

form.addEventListener("input", () => {
  if (!preview.hidden) invalidatePreview();
  if (!errorSummary.hidden) showErrors();
});

document.querySelector("#modifier-message").addEventListener("click", () => {
  invalidatePreview();
  message.focus();
});

form.hidden = false;
