// 1) Обратный отсчет до 15.08.2026 14:30 (можешь поменять время)
const target = new Date("2026-08-15T14:30:00").getTime();
const el = document.getElementById("countdown");

function pad(n){ return String(n).padStart(2,"0"); }

function tick(){
  const now = Date.now();
  let diff = target - now;

  if (diff <= 0){
    el.textContent = "УЖЕ СЕГОДНЯ! 🎉";
    return;
  }

  const d = Math.floor(diff / (1000*60*60*24));
  diff %= (1000*60*60*24);
  const h = Math.floor(diff / (1000*60*60));
  diff %= (1000*60*60);
  const m = Math.floor(diff / (1000*60));
  diff %= (1000*60);
  const s = Math.floor(diff / 1000);

  el.textContent = `${d} дней • ${pad(h)}:${pad(m)}:${pad(s)}`;
}
tick();
setInterval(tick, 1000);

// 2) Появление блоков при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("is-visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 3) RSVP форма (пока просто "успех", подключим к Google Forms в шаге 5)
const form = document.getElementById("rsvpForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "Форма пока не подключена к сохранению. Сейчас подключим 👇";
});
