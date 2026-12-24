document.querySelector("#booking-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const button = form.querySelector("button");
  if (!name) return;
  button.textContent = "Request Received";
  button.disabled = true;
  form.insertAdjacentHTML("beforeend", '<p class="eyebrow dark" style="margin-top:18px">Thank you! Our team will call you shortly.</p>');
});
