const btnVolverArriba = document.getElementById("btnVolverArriba");

btnVolverArriba.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});