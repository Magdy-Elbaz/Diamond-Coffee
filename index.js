let toggle = document.querySelector(".toggle");
let divInfo = document.querySelector(".info");

toggle.addEventListener("click", () => {

    toggle.classList.toggle("active");

    if (toggle.classList.contains("active") === true) {
        divInfo.classList.remove("translate-x-full");
    } else {
        divInfo.classList.add("translate-x-full");
    }
});

let divLi = document.querySelectorAll("#navbar ul li a");

divLi.forEach((li) => {
    li.addEventListener("click", (e) => {
        divLi.forEach((li) => li.classList.remove("active"));
        e.target.classList.add("active");
        if (toggle.classList.contains("active") === true) {
            toggle.classList.remove("active");
            divInfo.classList.add("translate-x-full");
        }
    });
});

window.onscroll = () => {
    navBar(document.getElementById("home"),divLi);
    navBar(document.getElementById("about"),divLi);
    navBar(document.getElementById("menu"),divLi);
    navBar(document.getElementById("testimonials"),divLi);
    navBar(document.getElementById("contact"),divLi);
};

function navBar(el,divLi) {
    if (window.scrollY >= el.offsetTop - 100) {
        divLi.forEach((li) => {
            if (li.innerHTML.toLowerCase() === el.dataset.name) {
                divLi.forEach((li) => li.classList.remove("active"));
                li.classList.add("active");
            };
        });
    };
}