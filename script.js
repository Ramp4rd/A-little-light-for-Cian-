const enterBtn = document.getElementById("enterBtn");
const cover = document.getElementById("cover");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");

enterBtn.addEventListener("click", () => {

    music.play();

    cover.style.display = "none";
    mainContent.classList.remove("hidden");

    typeWriter();
});

const text = `Aku tahu akhir-akhir ini mungkin tidak mudah.

Ada hari-hari yang terasa berat.
Ada hal-hal yang mungkin tidak berjalan sesuai harapan.
Dan ada perjuangan yang tidak semua orang lihat.

Tapi lihatlah dirimu.

Kamu masih berdiri.
Kamu masih berusaha.
Kamu masih memilih untuk melangkah meskipun rasanya tidak selalu mudah.

Dan menurutku itu luar biasa.

Aku hanya ingin mengingatkan satu hal.

You did great.

Bahkan di hari-hari tersulitmu.

Bahkan saat kamu meragukan dirimu sendiri.

Bahkan saat rasanya tidak ada yang mengerti.

Kamu tetap hebat.`;

let i = 0;

function typeWriter(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 35);
    }
}

document
.getElementById("openLetter")
.addEventListener("click", () => {

    document
    .getElementById("letterBox")
    .classList
    .toggle("hidden");

});