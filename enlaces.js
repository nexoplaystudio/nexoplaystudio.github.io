// Enlaces a las páginas legales de la web: cada <a data-legal="…"> recibe su texto y su idioma según <html lang>.
// También traduce el enlace «Saltar al contenido».
{
const T = {
  en: {"website-privacy": "Website privacy", terms: "Terms", cookies: "Cookies"},
  es: {"website-privacy": "Privacidad de la web", terms: "Términos", cookies: "Cookies"},
  pt: {"website-privacy": "Privacidade do site", terms: "Termos", cookies: "Cookies"},
  fr: {"website-privacy": "Confidentialité du site", terms: "Conditions", cookies: "Cookies"},
  ja: {"website-privacy": "サイトのプライバシー", terms: "利用規約", cookies: "Cookie"}
};
const SALTO = {en: "Skip to content", es: "Saltar al contenido", pt: "Pular para o conteúdo", fr: "Aller au contenu", ja: "本文へスキップ"};
const pinta = () => {
  const l = T[document.documentElement.lang] ? document.documentElement.lang : "en";
  document.querySelectorAll("a[data-legal]").forEach(a => {
    a.href = a.dataset.legal + ".html?lang=" + l;
    const s = a.querySelector("[data-nombre]"); if (s) s.textContent = T[l][a.dataset.legal];
  });
  const s = document.querySelector(".salto"); if (s) s.textContent = SALTO[l];
};
new MutationObserver(pinta).observe(document.documentElement, {attributeFilter: ["lang"]});
pinta();
}
