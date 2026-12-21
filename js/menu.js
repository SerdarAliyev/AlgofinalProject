const menuu = document.querySelector(".menuu");
const menuIcon = document.querySelector(".menu");
const cix = document.querySelector(".cix");

menuIcon.addEventListener("click", function () {
    menuu.classList.add("active");
});

cix.addEventListener("click", function () {
    menuu.classList.remove("active");
});



document.querySelectorAll('.brand-search-open').forEach((button, index) => {
    button.addEventListener('click', function (e) {
        e.preventDefault();

        const pages = document.querySelectorAll('.brand-mobile-page');

        pages[index]?.classList.add('active');
    });
});

document.querySelectorAll('.brand-mobile-page .brand-back').forEach(back => {
    back.addEventListener('click', function () {
        this.closest('.brand-mobile-page').classList.remove('active');
    });
});


const mobileMenu = document.querySelector(".menuu");

document.addEventListener("click", function (e) {

    if (
        !mobileMenu.contains(e.target) &&
        !menuIcon.contains(e.target)
    ) {
        mobileMenu.classList.remove("active");
    }

});