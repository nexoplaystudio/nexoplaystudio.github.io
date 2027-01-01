// Enlaces a las páginas legales de la web: cada <a data-legal="…"> recibe su texto y su idioma según <html lang>.
// Cada <a data-juego="…"> recibe la política de ese juego (van al pie de cada juego). Juego nuevo: añadir su página a J.
// También traduce el enlace «Saltar al contenido».
{
const T = {
  en: {"website-privacy": "Website privacy", terms: "Terms", cookies: "Cookies"},
  es: {"website-privacy": "Privacidad de la web", terms: "Términos", cookies: "Cookies"},
  pt: {"website-privacy": "Privacidade do site", terms: "Termos", cookies: "Cookies"},
  fr: {"website-privacy": "Confidentialité du site", terms: "Conditions", cookies: "Cookies"},
  ja: {"website-privacy": "サイトのプライバシー", terms: "利用規約", cookies: "Cookie"}
};
// Textos cortos a propósito: los enlaces de un juego deben caber en una sola línea en el móvil, en los 5 idiomas.
const J = {
  en: {privacy: "Blackout privacy", "delete-data": "Delete your data", "rango-abisal-privacidad": "Abyssal Rank privacy"},
  es: {privacy: "Privacidad de Apagón", "delete-data": "Borrar tus datos", "rango-abisal-privacidad": "Privacidad de Rango Abisal"},
  pt: {privacy: "Privacidade do Apagão", "delete-data": "Excluir seus dados", "rango-abisal-privacidad": "Privacidade do Rank Abissal"},
  fr: {privacy: "Confidentialité Coupure", "delete-data": "Effacer vos données", "rango-abisal-privacidad": "Confidentialité Rang Abyssal"},
  ja: {privacy: "「停電」プライバシー", "delete-data": "データの削除", "rango-abisal-privacidad": "「深淵ランク」プライバシー"}
};
const SALTO = {en: "Skip to content", es: "Saltar al contenido", pt: "Pular para o conteúdo", fr: "Aller au contenu", ja: "本文へスキップ"};
const pinta = () => {
  const l = T[document.documentElement.lang] ? document.documentElement.lang : "en";
  document.querySelectorAll("a[data-legal]").forEach(a => {
    a.href = a.dataset.legal + ".html?lang=" + l;
    const s = a.querySelector("[data-nombre]"); if (s) s.textContent = T[l][a.dataset.legal];
  });
  document.querySelectorAll("a[data-juego]").forEach(a => {
    a.href = a.dataset.juego + ".html#" + l; a.textContent = J[l][a.dataset.juego];
  });
  const s = document.querySelector(".salto"); if (s) s.textContent = SALTO[l];
};
new MutationObserver(pinta).observe(document.documentElement, {attributeFilter: ["lang"]});
pinta();
}
