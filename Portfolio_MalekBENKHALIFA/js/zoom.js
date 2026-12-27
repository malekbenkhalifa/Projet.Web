// Agrandir une photo ou une vidéo quand on clique dessus
const zoom = document.getElementById("zoom");
const contenu = document.getElementById("zoom-contenu");

document.querySelectorAll(".artwork img, video.agrandir").forEach(function (element) {
  element.addEventListener("click", function () {
    const copie = element.cloneNode(true); // copie de l'image ou de la vidéo
    copie.removeAttribute("style");
    copie.removeAttribute("class");
    if (copie.tagName === "VIDEO") { copie.controls = true; copie.muted = false; }
    contenu.innerHTML = "";
    contenu.appendChild(copie);
    zoom.showModal(); // ouvre la fenêtre par-dessus la page
    if (copie.tagName === "VIDEO") { copie.play(); }
  });
});

// Fermer : bouton, clic à côté ou touche Échap
document.getElementById("fermer").addEventListener("click", function () { zoom.close(); });
zoom.addEventListener("click", function (e) { if (e.target === zoom) { zoom.close(); } });
zoom.addEventListener("close", function () { contenu.innerHTML = ""; }); // arrête la vidéo
