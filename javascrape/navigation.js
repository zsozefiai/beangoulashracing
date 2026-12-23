const hamburkirk = document.querySelector('.hamburkirk')
const navLinks = document.querySelector('.nav-links')
let menuOpen = false

hamburkirk.addEventListener('click', () => {
    if (menuOpen == false) {
        navLinks.style.display = "block";
        menuOpen = true;
    }
    else if (menuOpen == true) {
        navLinks.style.display = "none";
        menuOpen = false;
    }
});
