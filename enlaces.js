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
const J = {
  en: {privacy: "Blackout privacy policy", "delete-data": "Delete your Blackout data", "rango-abisal-privacidad": "Abyssal Rank privacy policy"},
  es: {privacy: "Política de privacidad de Apagón", "delete-data": "Borrar tus datos de Apagón", "rango-abisal-privacidad": "Política de privacidad de Rango Abisal"},
  pt: {privacy: "Política de privacidade do Apagão", "delete-data": "Excluir seus dados do Apagão", "rango-abisal-privacidad": "Política de privacidade do Rank Abissal"},
  fr: {privacy: "Politique de confidentialité de Coupure", "delete-data": "Supprimer vos données de Coupure", "rango-abisal-privacidad": "Politique de confidentialité de Rang Abyssal"},
  ja: {privacy: "「停電」プライバシーポリシー", "delete-data": "「停電」データの削除", "rango-abisal-privacidad": "「深淵ランク」プライバシーポリシー"}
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
