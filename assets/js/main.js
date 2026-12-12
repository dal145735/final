// main.js

let casino = document.querySelectorAll(".casino");
let divs = document.querySelectorAll(".casino div");

function randomize() {
    console.log(divs.length, "randomize!");
    divs[0].style.transform = `rotate(${Math.random() * 360}deg)`;

    divs.forEach(function (div) {
        let scale = randomNumber(.5, 1);
        let rotate = randomNumber(360, 1200);

        div.style.transform = `scale(${scale}) translate(${translateX}%, ${translateY}%) rotate(${rotate}deg)`;

    });
}

document.addEventListener("click", randomize);

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}