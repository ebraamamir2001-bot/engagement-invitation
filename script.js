/* ---------- countdown ---------- */
const EVENT_DATE = new Date("2026-08-05T19:00:00");

function tick() {
  const diff = EVENT_DATE - new Date();
  if (diff <= 0) {
    document.getElementById("cd-d").textContent = "00";
    document.getElementById("cd-h").textContent = "00";
    document.getElementById("cd-m").textContent = "00";
    document.getElementById("cd-s").textContent = "00";
    return;
  }
  const pad = n => String(n).padStart(2, "0");
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  document.getElementById("cd-d").textContent = pad(days);
  document.getElementById("cd-h").textContent = pad(hours);
  document.getElementById("cd-m").textContent = pad(mins);
  document.getElementById("cd-s").textContent = pad(secs);
}
tick();
setInterval(tick, 1000);

/* ---------- scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("in"));
}

/* ---------- RSVP + wish wall (stored locally in this browser) ----------
   NOTE: this is a front-end demo only. To collect real responses from
   every guest, connect the form to Google Sheets (Apps Script) or
   Firebase and POST to that endpoint instead of / alongside localStorage.
------------------------------------------------------------------------ */
const STORAGE_KEY = "ebram-aycel-rsvp-wishes";

function loadWishes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWish(entry) {
  const all = loadWishes();
  all.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

function renderWishes() {
  const wall = document.getElementById("wishwall");
  const empty = document.getElementById("wishEmpty");
  const wishes = loadWishes().filter(w => w.wish);

  wall.querySelectorAll(".wish-item").forEach(el => el.remove());

  if (wishes.length === 0) {
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  wishes.forEach(w => {
    const card = document.createElement("div");
    card.className = "wish-item";
    card.innerHTML = `<p></p><span></span>`;
    card.querySelector("p").textContent = w.wish;
    card.querySelector("span").textContent = w.name || "A well-wisher";
    wall.appendChild(card);
  });
}

document.getElementById("rsvpForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const count = document.getElementById("count").value;
  const attending = document.getElementById("attending").value;
  const wish = document.getElementById("wish").value.trim();
  const msg = document.getElementById("msg");

  if (!name) {
    msg.textContent = "Please add your name so we know who's celebrating with us.";
    return;
  }

  saveWish({ name, count, attending, wish, ts: Date.now() });

  msg.textContent =
    attending === "yes"
      ? `Thank you, ${name}! We've saved your seat${count !== "1" ? "s" : ""} for August 5th.`
      : `Thank you, ${name}. We'll miss you, but we appreciate you letting us know.`;

  this.reset();
  renderWishes();
});

renderWishes();
