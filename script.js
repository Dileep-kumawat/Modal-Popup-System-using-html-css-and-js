let modal = document.querySelector("#model");
let closeBtn = document.querySelector("#closeBtn");
let openBtn = document.querySelector("#openBtn");
let container = document.querySelector("#container");

openBtn.addEventListener("click", () => {
    modal.style.top = "0";
});

function closeModal() {
    modal.style.top = "-100%";
}

closeBtn.addEventListener("click", () => closeModal())
modal.addEventListener("click", (e) => {
    if (!(e.target.matches("#container"))) {
        closeModal();
    }
})

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        let topValue = getComputedStyle(modal).top;
        if (topValue === "0px") {
            closeModal();
        }
    }
})