document.addEventListener("DOMContentLoaded", function () {

  const imgs = document.getElementById("img");
  const img = document.querySelectorAll("#img img");

  let idx = 0;

  function carrossel() {
    idx++;

    if (idx >= img.length) {
      idx = 0;
    }

    const largura = document.querySelector(".carrossel").clientWidth;
    imgs.style.transform = `translateX(${-idx * largura}px)`;
  }

  setInterval(carrossel, 2000);

});