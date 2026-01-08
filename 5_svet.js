const btn = document.querySelector(".svet > button");
const img = document.querySelector(".hona > img");

let svet = 1;

btn.addEventListener("click", () => {
    if (svet === 1) {
        btn.textContent = "on";
        svet++;
    } else if (svet === 2) {
        btn.textContent = "off";
        svet--;
    };

    if (img.src.includes("on.png")) {
        img.src = "./imgs/off.png";
    } else {
        img.src = "./imgs/on.png";
    }
});