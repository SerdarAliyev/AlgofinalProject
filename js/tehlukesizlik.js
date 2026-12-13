
function videoAc() {
    document.querySelector(".video").classList.add("playing");

    document.querySelector("#youtubeVideo").src =
        "https://www.youtube.com/embed/pTpfZxo0XU4?autoplay=1&controls=0&rel=0";
}


// COUNTER
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 3000;
            let startTime = null;

            function animate(time) {
                if (!startTime) startTime = time;

                let progress = Math.min((time - startTime) / duration, 1);

                counter.textContent = Math.floor(progress * target).toLocaleString("en-US");

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            }

            requestAnimationFrame(animate);
            counterObserver.unobserve(counter);
        }
    });
});

counters.forEach(counter => counterObserver.observe(counter));


// ACCORDION
const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {
    const click = item.querySelector(".click");
    const content = item.querySelector(".click-content");

    click.addEventListener("click", () => {
        click.classList.toggle("active");
        content.classList.toggle("active");
    });
});


// SCROLL ANIMASIYALARI
document.addEventListener("DOMContentLoaded", function () {

    document.body.classList.add("animasiya-hazir");

    const elementler = document.querySelectorAll(`
        .banner img,
        .banner .sozler,
        .fotom .sekil,
        .fotom .sozlerrr,
        .buyingg .textler,
        .buyingg .imgg,
        .cardlar .card1,
        .sekill > img,
        .sekill .sozlerr,
        .contact .sozlerr,
        .contact .imgg
    `);

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("gorunur");
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elementler.forEach(element => {
        scrollObserver.observe(element);
    });

});



const snowContainer = document.getElementById("snow-container");


// ==========================================
// 26. DİNAMİK QAR DƏNƏLƏRİNİN YARADILMASI
// TƏSADÜFİ ÖLÇÜ, MÖVQE VƏ ANİMASİYA MÜDDƏTİ
// ==========================================

if (snowContainer) {
    function qarYagdir() {
        const qar = document.createElement("span");

        qar.className = "snowflake";
        qar.innerHTML = "❄";

        qar.style.left = Math.random() * 100 + "vw";
        qar.style.fontSize = Math.random() * 20 + 15 + "px";
        qar.style.animationDuration = Math.random() * 5 + 5 + "s";


// ==========================================
// 27. QAR DƏNƏLƏRİNİN SƏHİFƏYƏ ƏLAVƏ EDİLMƏSİ
// 10 SANİYƏDƏN SONRA SİLİNMƏSİ
// ==========================================

        snowContainer.appendChild(qar);

        setTimeout(() => {
            qar.remove();
        }, 10000);
    }


// ==========================================
// 28. HƏR 150 MİLLİSANİYƏDƏN BİR YENİ QAR DƏNƏSİNİN YARADILMASI
// ==========================================

    setInterval(qarYagdir, 150);
}