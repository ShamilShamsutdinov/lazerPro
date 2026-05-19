window.onload = function () {
  let exitCounter = 0;
  let body = document.querySelector("body");
  let screenHeight = window.innerHeight;
  let modalFinalOverlay = document.querySelector(".modal-final__overlay");
  let modalFinalContent = document.querySelector(".modal-final__content");
  let modalFinal = document.querySelector(".modal-final");
  const modalCloses = document.querySelectorAll(".modal__close");

  document.addEventListener("mousemove", function (e) {
    let mousePosition = e.clientY;

    if (mousePosition > screenHeight / 2) {
      document.addEventListener("mouseleave", function (e) {
        if (e.clientY < 10) {
          if (exitCounter === 0) {
            body.classList.add("no-scroll");
            modalFinalOverlay.classList.add("modal-final__overlay-visible");
            modalFinalContent.classList.add("modal-final__content-visible");
            modalFinal.classList.add("modal-final-visible");
            exitCounter++;

            document.addEventListener("keydown", function (e) {
              if (e.keyCode === 27) {
                body.classList.remove("no-scroll");
                modalFinalOverlay.classList.remove(
                  "modal-final__overlay-visible"
                );
                modalFinalContent.classList.remove(
                  "modal-final__content-visible"
                );
                modalFinal.classList.remove("modal-final-visible");
              }
            });
          }
        }

        modalFinalOverlay.addEventListener("click", function (e) {
          if (e.target == modalFinalOverlay) {
            body.classList.remove("no-scroll");
            modalFinalOverlay.classList.remove("modal-final__overlay-visible");
            modalFinalContent.classList.remove("modal-final__content-visible");
            modalFinal.classList.remove("modal-final-visible");
            // exitCounter = 0;
          }
        });

        modalCloses.forEach(function (close) {
          close.addEventListener("click", function () {
            modalFinal.style.display = "none";
          });
        });
      });
    }
  });
};
