// izmantojam camelCase
let userInput = document.getElementById("radius");
let button = document.getElementById("calc-button");
let result = document.getElementById("result");

button.addEventListener("click", calcCircum);

function calcCircum() {
    let radius = userInput.value;

    const pi = 3.14;
    let c = 2 * pi * radius;

    // console.log(c);
    result.innerText = c;
}
