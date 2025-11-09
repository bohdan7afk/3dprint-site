// Анімація карток
const cards = document.querySelectorAll(".card");
function showCards() {
  const triggerBottom = window.innerHeight * 0.85;
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) card.classList.add("visible");
  });
}
window.addEventListener("scroll", showCards);
showCards();

// Відправлення форми через Web3Forms
const form = document.getElementById("contactForm");

form.addEventListener("submit", async e => {
  e.preventDefault();

  const formData = new FormData(form);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    const data = await res.json();

    if (data.success) {
      alert("✅ Дякуємо! Ми отримали ваше повідомлення.");
      form.reset();
    } else {
      alert("❌ Помилка: " + data.message);
    }
  } catch (error) {
    alert("⚠️ Не вдалося відправити форму. Перевірте інтернет-з’єднання.");
  }
});