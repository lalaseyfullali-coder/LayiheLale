let login = document.querySelector(".login");
let modal = document.querySelector(".modal");
let close = document.querySelector(".close");
let cancel = document.querySelector(".cancel");

login.addEventListener("click", () => {
    modal.classList.add("acik");
});

close.addEventListener("click", () => {
    modal.classList.remove("acik");
});

cancel.addEventListener("click", () => {
    modal.classList.remove("acik");
});