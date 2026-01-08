const qizil = document.querySelector(".qizil");
const sariq = document.querySelector(".sariq");
const yashil = document.querySelector(".yashil");
let count = 0;

setInterval(() => {
    if (count === 0) {
        qizil.style.background = "red";
        sariq.style.background = "white";
        yashil.style.background = "white";
    } else if (count === 1 || count === 3) {
        sariq.style.background = "yellow";
        yashil.style.background = "white";
        qizil.style.background = "white";
    } else if (count === 2) {
        yashil.style.background = "green";
        qizil.style.background = "white";
        sariq.style.background = "white";
    } else if (count > 3) {
        count = count - 5;
    }
    count++;
}, 1000)