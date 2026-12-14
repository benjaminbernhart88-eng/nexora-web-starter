const get = id => document.getElementById(id);
const set = (id, value) => { get(id).textContent = value; };
const add = (parent, tag, value) => {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  parent.append(node);
  return node;
};
const url = (value, protocols = ["http:", "https:"]) => {
  if (!value) return "";
  try {
    const parsed = new URL(value, document.baseURI);
    return protocols.includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
};
function image(node, data) {
  const source = url(data.src);
  if (!source) throw new Error("Imagen sin URL válida");
  node.src = source;
  node.alt = data.alt;
}
function anchor(node, value) {
  node.hidden = !value;
  if (value) node.href = value;
}
function menu(categories) {
  const group = get("menu-controls");
  const list = add(get("menu-results"), "ul");
  list.className = "menu-list";
  const announcement = add(get("menu-results"), "p");
  announcement.className = "sr-only";
  announcement.setAttribute("role", "status");
  const formatter = new Intl.NumberFormat("es-GT", { style: "currency", currency: "GTQ", minimumFractionDigits: 2 });
  const buttons = categories.map(category => {
    const button = add(group, "button", category.name);
    button.type = "button";
    button.addEventListener("click", () => render(category));
    return button;
  });
  function render(selected) {
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(categories[index] === selected)));
    list.replaceChildren();
    for (const [name, description, price] of selected.items) {
      const row = add(list, "li");
      add(row, "strong", name);
      add(row, "span", formatter.format(price)).className = "price";
      add(row, "span", description);
    }
    announcement.textContent = selected.name + " · " + selected.items.length + " opciones";
  }
  render(categories[0]);
}
function render(config) {
  const { hero, story, contact, location: place, seo } = config;
  for (const [key, value] of Object.entries(config.colors)) {
    if (["ink","paper","soft","accent","dark","light"].includes(key) && /^#[0-9a-f]{6}$/i.test(value)) {
      document.documentElement.style.setProperty("--" + key, value);
    }
  }
  document.querySelectorAll("[data-name]").forEach(node => { node.textContent = config.name; });
  const logo = url(config.logo);
  if (logo) {
    document.querySelector("[data-logo]").src = logo;
    document.querySelector('link[rel="icon"]').href = logo;
  } else {
    document.querySelector("[data-logo]").hidden = true;
  }
  document.title = seo.title || config.name;
  document.querySelector('meta[name="description"]').content = config.description;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = config.description;
  document.querySelector('meta[name="robots"]').content = config.demo ? "noindex,follow" : "index,follow";
  if (url(seo.canonical)) {
    const canonical = add(document.head, "link");
    canonical.rel = "canonical";
    canonical.href = url(seo.canonical);
  }
  set("hero-eyebrow", hero.eyebrow);
  set("hero-title", hero.title);
  set("hero-text", hero.text);
  const photo = get("hero-photo");
  if (url(hero.small)) {
    photo.sizes = "100vw";
    photo.srcset = url(hero.small) + " 640w, " + url(hero.src) + " 1600w";
  }
  image(photo, hero);
  set("story-title", story.title);
  set("story-text", story.text);
  image(get("story-photo"), story);
  menu(config.menu);
  set("gallery-title", config.galleryTitle);
  set("visit-title", place.title);
  for (const data of config.gallery) {
    const item = add(get("photos"), "img");
    item.loading = "lazy";
    item.width = 760;
    item.height = 760;
    image(item, data);
  }
  set("address", [place.address, place.city].filter(Boolean).join(" · "));
  anchor(get("map-link"), url(place.mapUrl));
  for (const [days, hours] of config.hours) {
    const row = add(get("hours"), "div");
    add(row, "dt", days);
    add(row, "dd", hours);
  }
  const validNumber = /^\+[1-9]\d{7,14}$/;
  const whatsapp = validNumber.test(contact.whatsapp) ? contact.whatsapp.slice(1) : "";
  anchor(get("whatsapp"), whatsapp ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(contact.message || "") : "");
  const channels = [
    [/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(contact.email) ? "mailto:" + contact.email : "", contact.email],
    [validNumber.test(contact.phone) ? "tel:" + contact.phone : "", contact.phone],
    [whatsapp ? get("whatsapp").href : "", "WhatsApp"]
  ];
  const output = get("contact");
  for (const [href, label] of channels) {
    if (href) add(add(output, "li"), "a", label).href = href;
  }
  if (!output.children.length && !config.demo) add(output, "li", "Consulta la ubicación para visitarnos.");
  get("demo-contact").hidden = !config.demo || output.children.length > 0;
  for (const id of ["demo-prices","demo-location","footer-demo"]) get(id).hidden = !config.demo;
  document.querySelectorAll("main section, footer").forEach(node => { node.hidden = false; });
  get("status").hidden = true;
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
}

try {
  const response = await fetch(new URL("./config.json", import.meta.url), { cache: "no-cache" });
  if (!response.ok) throw new Error("Configuración no disponible");
  render(await response.json());
} catch (error) {
  set("status", "La información del café no está disponible en este momento.");
  console.error(error);
}


