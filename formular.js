// GitHub Pages kann keine E-Mails verschicken. Das Formular legt den Text in eine neue Nachricht der Mail-App.
{
  const formular = document.querySelector("form");
  formular.addEventListener("submit", (ereignis) => {
    ereignis.preventDefault();
    const angaben = new FormData(formular);
    const betreff = encodeURIComponent(`Speicherluft: ${angaben.get("thema")}`);
    const text = encodeURIComponent(angaben.get("nachricht"));
    location.href = `mailto:${formular.dataset.an}?subject=${betreff}&body=${text}`;
  });
}
