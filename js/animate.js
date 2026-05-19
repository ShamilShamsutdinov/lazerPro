const col = document.querySelectorAll(".finance__item");

document.addEventListener("scroll", function () {
  col.forEach((elem) => {
    const posTop = elem.getBoundingClientRect().top;

    // Блок достиг верхней границы экрана (или выше)
    // elem.classList.toggle('visible', posTop <= 0);

    // Блок только появляется снизу (или выше)
    elem.classList.toggle("visible", posTop < window.innerHeight);

    // Блок целиком находится в видимой зоне
    // elem.classList.toggle(
    //   "visible",
    //   posTop + elem.clientHeight <= window.innerHeight && posTop >= 0
    // );
  });
});
