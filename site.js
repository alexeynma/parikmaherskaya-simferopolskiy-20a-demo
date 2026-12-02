const services = {
  women: {
    title: "Женская стрижка",
    price: "от 800 ₽",
    image: "woman.jpg",
    alt: "Иллюстрация женской стрижки",
    description: "Поддержать длину, обновить чёлку или изменить форму. Перед стрижкой обсудите с мастером, сколько длины хотите убрать и как обычно укладываете волосы.",
    prepare: "Сохраните фотографию желаемой стрижки. Расскажите, сколько времени готовы тратить на укладку дома.",
    note: "Начальная цена женской стрижки. Итог зависит от выбранной услуги — уточните при записи."
  },
  men: {
    title: "Мужская стрижка",
    price: "от 700 ₽",
    image: "man.jpg",
    alt: "Иллюстрация короткой мужской стрижки",
    description: "Обновить привычную стрижку или подобрать другую длину. Покажите, какую форму хотите сохранить и насколько коротко подстричь виски и затылок.",
    prepare: "Вспомните, что нравилось в прошлой стрижке. Если знаете номер насадки, назовите его мастеру.",
    note: "Начальная цена мужской стрижки. Стоимость выбранного варианта уточните при записи."
  },
  color: {
    title: "Окрашивание",
    price: "1 900 ₽",
    image: "color.jpg",
    alt: "Иллюстрация окрашивания в медный оттенок",
    description: "Окрашивание средних волос краской клиента с мытьём и сушкой. Другую длину, осветление, мелирование или тонирование обсудите отдельно.",
    prepare: "До покупки краски согласуйте оттенок и объём с мастером. Расскажите, чем и когда окрашивали волосы раньше.",
    note: "Цена относится к средним волосам и краске клиента. Другие варианты рассчитываются отдельно."
  },
  nails: {
    title: "Маникюр",
    price: "от 900 ₽",
    image: "nails.jpg",
    alt: "Иллюстрация маникюра с розовым покрытием",
    description: "Классический женский маникюр с покрытием. В салоне также доступен педикюр — стоимость и подходящую услугу уточните при записи.",
    prepare: "Скажите, есть ли старое покрытие, требуется ли снятие и какое покрытие хотите сделать.",
    note: "Начальная цена классического маникюра с покрытием. Состав услуги и дополнительные работы уточните заранее."
  }
};
const tabs = [...document.querySelectorAll("[data-service]")];
const panel = document.querySelector("#service-panel");
const serviceImage = document.querySelector("#service-image");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let imageAnimation;
function selectService(key) {
  const service = services[key];
  if (!service) return;
  for (const tab of tabs) {
    const selected = tab.dataset.service === key;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", "tab-" + key);
  document.querySelector("#service-name").textContent = service.title;
  document.querySelector("#service-price").textContent = service.price;
  document.querySelector("#service-description").textContent = service.description;
  document.querySelector("#service-prepare").textContent = service.prepare;
  document.querySelector("#service-note").textContent = service.note;
  serviceImage.src = service.image;
  serviceImage.alt = service.alt;
  imageAnimation?.cancel();
  if (!reducedMotion.matches) {
    imageAnimation = serviceImage.animate(
      [{ opacity: .75 }, { opacity: 1 }],
      { duration: 300, easing: "cubic-bezier(.16,1,.3,1)" }
    );
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectService(tab.dataset.service));
  tab.addEventListener("keydown", event => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    selectService(tabs[next].dataset.service);
  });
});
document.querySelectorAll("[data-service-link]").forEach(link => {
  link.addEventListener("click", () => selectService(link.dataset.serviceLink));
});
const mirrors = [...document.querySelectorAll(".mirror")];
const hero = document.querySelector(".hero");
let pendingFrame = false;
function updateMirrors() {
  pendingFrame = false;
  const progress = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / (hero.offsetHeight * .65)));
  for (const [index, mirror] of mirrors.entries()) {
    mirror.style.borderRadius = (50 - progress * 35) + "%";
    mirror.style.setProperty("--shift", reducedMotion.matches ? "0px" : (index === 1 ? -progress * 12 : progress * 18) + "px");
  }
}
function queueMirrors() {
  if (pendingFrame) return;
  pendingFrame = true;
  requestAnimationFrame(updateMirrors);
}
addEventListener("scroll", queueMirrors, { passive: true });
addEventListener("resize", queueMirrors);
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) imageAnimation?.cancel();
  queueMirrors();
});
updateMirrors();
