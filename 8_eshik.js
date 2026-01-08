const btn = document.querySelector(".btn-eshik");
const img = document.querySelector(".shik > img");

btn.addEventListener("click", () => {
    if (img.src.includes("yopiq.jpg")) {
        img.src = "./imgs/ochiq.png";
    } else {
        img.src = "./imgs/yopiq.jpg";
    }
});