let images = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
];

let index = 0;

let slide = document.getElementById("slide");
let skillName = document.getElementById("skillName");
let skillText = document.getElementById("skillText");
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let bgSlides = document.querySelectorAll(".bg-slide");
let dots = document.querySelectorAll(".dot");


// updates the logo, text, background and dot
function showSkill() {

    // name and text come from the HTML (data attributes on the dots)
    let name = dots[index].dataset.name;
    let text = dots[index].dataset.text;

    slide.src = images[index];
    slide.alt = name + " logo";
    skillName.textContent = name;
    skillText.textContent = text;

    bgSlides.forEach(function(s, i) {
        s.classList.toggle("active", i === index);
    });

    dots.forEach(function(dot, i) {
        dot.classList.toggle("active", i === index);
    });
}


next.addEventListener("click", function() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    showSkill();
});

prev.addEventListener("click", function() {

    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    showSkill();
});


dots.forEach(function(dot) {
    dot.addEventListener("click", function() {
        index = Number(dot.dataset.index);
        showSkill();
    });
});