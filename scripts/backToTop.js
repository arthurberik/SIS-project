// Allikas: https://www.w3schools.com/howto/howto_js_scroll_to_top.asp

// Loome nupu muutuja:
let mybutton = document.getElementById("toTopBtn");

// Kui kasutaja kerib 20px võrra lehe ülaosast alla, näita nuppu
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// Kui kasutaja klõpsab nupul, kerib lehe ülaossa
function topFunction() {
  document.body.scrollTop = 0; // Safari brauseri jaoks
  document.documentElement.scrollTop = 0; // Chrome, Firefox, Edge ja Opera
}