const taxitStandard = [
  {
    emri: "Standard Taxi",
    foto: "foto/StandardIkTaxi.png",
    alt: "Standard taxi vehicle",
    pershkrimi: "Comfortable transportation for everyday trips.",
    pasagjere: 4,
    cmimi: 3
  }
];

const taxitBusiness = [
  {
    emri: "Business Taxi 1",
    foto: "foto/BusinessIkTaxi1.png",
    alt: "Business taxi vehicle",
    pershkrimi: "Premium transportation for business trips.",
    pasagjere: 4,
    cmimi: 5
  },
  {
    emri: "Business Taxi 2",
    foto: "foto/BusinnesIkTaxi2.png",
    alt: "Business taxi vehicle",
    pershkrimi: "Premium transportation for business trips.",
    pasagjere: 4,
    cmimi: 5
  },
  {
    emri: "Business Taxi 3",
    foto: "foto/BusinessIkTaxi3.png",
    alt: "Business taxi vehicle",
    pershkrimi: "Premium transportation for business trips.",
    pasagjere: 4,
    cmimi: 5
  }
];

const taxitFamily = [
  {
    emri: "Family Taxi ",
    foto: "foto/FamilyIkTaxi1.png",
    alt: "Family taxi vehicle",
    pershkrimi: "More space for families and luggage.",
    pasagjere: 6,
    cmimi: 7
  },
  {
    emri: "Family Taxi",
    foto: "foto/FamilyIkTaxi2.png",
    alt: "Family taxi vehicle",
    pershkrimi: "More space for families and luggage.",
    pasagjere: 6,
    cmimi: 7
  },
  {
    emri: "Family Taxi",
    foto: "foto/FamilyIkTaxi3.png",
    alt: "Family taxi vehicle",
    pershkrimi: "More space for families and luggage.",
    pasagjere: 6,
    cmimi: 7
  }
];

function krijoSlider(sliderId, taxit) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;

  let indeksi = 0;
  const foto = slider.querySelector(".slider-foto");
  const emri = slider.querySelector(".slider-emri");
  const pershkrimi = slider.querySelector(".slider-pershkrimi");
  const pasagjere = slider.querySelector(".slider-pasagjere");
  const cmimi = slider.querySelector(".slider-cmimi");
  const numri = slider.querySelector(".slider-numri");
  const pikat = slider.querySelector(".pikat");

    taxit.forEach(function (t, i) {
    const pika = document.createElement("span");
    pika.className = "pika";
    pika.addEventListener("click", function () {
      shfaq(i);
    });
    pikat.appendChild(pika);
  });

    function shfaq(i) {
    indeksi = (i + taxit.length) % taxit.length;

    foto.src = taxit[indeksi].foto;
    foto.alt = taxit[indeksi].alt;
    emri.textContent = taxit[indeksi].emri;
    pershkrimi.textContent = taxit[indeksi].pershkrimi;
    pasagjere.textContent = "Passengers: " + taxit[indeksi].pasagjere;
    cmimi.textContent = "Price: From " + taxit[indeksi].cmimi.toFixed(2) + " €";
    numri.textContent = (indeksi + 1) + " / " + taxit.length;

    slider.querySelectorAll(".pika").forEach(function (p, j) {
      p.classList.toggle("aktive", j === indeksi);
    });
  }

  slider.querySelector(".slider-next").addEventListener("click", function () {
    shfaq(indeksi + 1);
  });

  slider.querySelector(".slider-prev").addEventListener("click", function () {
    shfaq(indeksi - 1);
  });

  let intervali = setInterval(function () {
    shfaq(indeksi + 1);
  }, 3000);

  slider.addEventListener("mouseenter", function () {
    clearInterval(intervali);
  });

  slider.addEventListener("mouseleave", function () {
    intervali = setInterval(function () {
      shfaq(indeksi + 1);
    }, 3000);
  });

  shfaq(0);
}

krijoSlider("slider-standard", taxitStandard);
krijoSlider("slider-business", taxitBusiness);
krijoSlider("slider-family", taxitFamily);