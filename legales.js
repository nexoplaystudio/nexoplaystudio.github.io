// Páginas legales (website-privacy, terms, cookies): enseña solo el idioma elegido.
{
const L = ["en", "es", "pt", "fr", "ja"];
const ver = l => {
  document.documentElement.lang = l;
  document.querySelectorAll(".lengua").forEach(s => { s.hidden = s.id !== l; });
  document.querySelectorAll(".lenguas a").forEach(a => { if (a.lang === l) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  document.title = document.getElementById(l).dataset.t + " · NexoPlay Studio";
};
const elegido = () => {
  const q = new URLSearchParams(location.search).get("lang"), h = location.hash.slice(1);
  if (L.includes(h)) return h;
  if (L.includes(q)) return q;
  try { const s = localStorage.getItem("lang"); if (L.includes(s)) return s; } catch(e){}
  const n = (navigator.language || "en").slice(0, 2).toLowerCase();
  return L.includes(n) ? n : "en";
};
// El idioma se guarda solo cuando la persona lo elige (ver cookies.html)
document.querySelectorAll(".lenguas a").forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); ver(a.lang); history.replaceState(null, "", "?lang=" + a.lang);
  try { localStorage.setItem("lang", a.lang); } catch(e){}
}));
ver(elegido());
}
