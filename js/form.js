const onlyDigits = (value) => value.replace(/\D/g, "");

const formatPhone = (value) => {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits.replace(/^(\d{0,2})/, "($1");
  if (digits.length <= 6) return digits.replace(/^(\d{2})(\d+)/, "($1) $2");
  if (digits.length <= 10) return digits.replace(/^(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
  return digits.replace(/^(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
};

const formatCurrency = (value) => {
  const cents = onlyDigits(value).slice(0, 9);
  if (!cents) return "";
  return (Number(cents) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

const whatsapp = document.querySelector("#whatsapp");
const billValue = document.querySelector("#bill-value");
const form = document.querySelector("#lead-form");
const status = document.querySelector(".form-status");
const successModal = document.querySelector("#success-modal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const companyProposal = document.querySelector("[data-company-proposal]");
const companyField = document.querySelector("#company-field");
const cnpj = document.querySelector("#cnpj");
const leadCard = document.querySelector(".lead-card");

const closeSuccessModal = () => {
  successModal.classList.remove("is-open");
  successModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

const openSuccessModal = () => {
  successModal.classList.add("is-open");
  successModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  successModal.querySelector(".success-modal__close").focus();
};

const formatCnpj = (value) => {
  const digits = onlyDigits(value).slice(0, 14);
  return digits
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
};

whatsapp.addEventListener("input", () => { whatsapp.value = formatPhone(whatsapp.value); });
billValue.addEventListener("input", () => { billValue.value = formatCurrency(billValue.value); });
cnpj.addEventListener("input", () => { cnpj.value = formatCnpj(cnpj.value); });

companyProposal.addEventListener("click", (event) => {
  event.preventDefault();
  companyField.hidden = false;
  cnpj.required = true;
  leadCard.classList.add("is-company");
  companyProposal.setAttribute("aria-expanded", "true");
  leadCard.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => cnpj.focus(), 550);
});

form.addEventListener("submit", () => {
  if (form.checkValidity()) {
    status.textContent = "";
    openSuccessModal();
  }
});

closeModalButtons.forEach((button) => button.addEventListener("click", closeSuccessModal));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && successModal.classList.contains("is-open")) closeSuccessModal();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = "Confira os campos obrigatórios para continuar.";
    return;
  }
  status.textContent = "Dados prontos para envio. Integração comercial pendente.";
});
