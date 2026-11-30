// Allikas: https://www.geeksforgeeks.org/html/building-a-carousel-with-vanilla-javascript/

// Leiame lehelt nupud, piltide rea ja kõik pildid ning loome nende jaoks muutujad
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const wrap = document.querySelector('.img-wrap');
const imgs = document.querySelectorAll('.img-wrap img');

// Indeks, mis näitab, milline pilt on hetkel nähtav
let idx = 0;

// Meetod, mis näitab pilti vastavalt indeksile
function showImg() {
    if (idx >= imgs.length) idx = 0; // Kui indeks on suurem kui piltide arv, alusta uuesti algusest
    if (idx < 0) idx = imgs.length - 1; // Kui indeks on väiksem kui 0, alusta viimasest pildist

    // Nihutame praegust pilti vasakule tema laiuse võrra, et näidata järgmist pilti
    wrap.style.transform = `translateX(-${idx * 100}%)`;
}

// "Järgmine" nupp: liigu ühe pildi võrra edasi
next.addEventListener('click', () => {
    idx++;
    showImg();
});

// "Eelmine" nupp: liigu ühe pildi võrra tagasi
prev.addEventListener('click', () => {
    idx--;
    showImg();
});

// Vaheta pilti automaatselt iga 5000 ms ehk 5 sekundi järel
setInterval(() => {
    idx++;
    showImg();
}, 5000);

// Seab algoleku: näitab pilti, mille indeks on idx.
showImg();