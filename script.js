const form = document.querySelector("#reservation-form");
const message = document.querySelector("#form-message");
const datetimeInput = document.querySelector("#datetime");

if (datetimeInput) {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  datetimeInput.min = now.toISOString().slice(0, 16);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (form && message) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.classList.remove("error");

    if (!form.checkValidity()) {
      message.textContent = "未入力または形式が正しくない項目があります。内容を確認してください。";
      message.classList.add("error");
      form.reportValidity();
      return;
    }

    message.textContent = "送信内容を確認しました。担当者から空き状況をご連絡します。";
    form.reset();
  });
}
