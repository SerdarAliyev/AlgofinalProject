// ==========================================
// 1. HTML ELEMENTLƏRİNİN SEÇİLMƏSİ
// ==========================================

const banner = document.querySelector(".banner")
const markalar = document.querySelector(".markalar")
const satis = document.querySelector(".satis")
const watclar = document.querySelector(".watclar")
const rolex = document.querySelector(".rolex")
const adamlarr = document.querySelector(".adamlarr")


// ==========================================
// 2. BANNER MƏLUMATLARININ JSON-DAN GƏTİRİLMƏSİ
// ==========================================

try {
    fetch("../data/banner.json")
        .then(response => response.json())
        .then((ban) => {
            banner.innerHTML = `
                <img src="${ban.foto}" alt="Saat">
                <div class="banner_info">
                    <h4>${ban.badge}</h4>
                    <h1>${ban.title}</h1>
                    <a href="etrafli.html">
                        <button>${ban.button_text}</button>
                    </a>
                </div>
            `;
        });
} catch (error) {
    console.error("Banner xətası:", error);
}


// ==========================================
// 3. SAAT MARKALARININ JSON-DAN GƏTİRİLMƏSİ
// MAP İLƏ MARKALARIN SƏHİFƏDƏ GÖSTƏRİLMƏSİ
// ==========================================

try {
    fetch("../data/markalar.json")
        .then(response => response.json())
        .then((mark) => {
            markalar.innerHTML = `
                <div class="marka">
                    ${mark.map((item) => `
                        <a href="${item.link}">${item.name}</a>
                    `).join("")}
                </div>
            `;
        });
} catch (error) {
    console.error("Markalar xətası:", error);
}


// ==========================================
// 4. SATIŞ BÖLMƏSİNDƏ DİNAMİK KARTLARIN YARADILMASI
// ==========================================

try {
    fetch("../data/satislar.json")
        .then(response => response.json())
        .then((data) => {
            satis.innerHTML = data.map((item) => `
                <div class="${item.class}">
                    <img src="${item.img}" alt="Saat">
                    <h3>${item.title}</h3>
                    <p>${item.text}</p>
                </div>
            `).join("");
        });
} catch (error) {
    console.error("Satışlar xətası:", error);
}


// ==========================================
// 5. SAAT KARTLARININ YARADILMASI
// ŞƏKİL, AD VƏ SƏHİFƏ KEÇİDİ
// ==========================================

fetch("../data/saatlar.json")
    .then(response => response.json())
    .then((data) => {
        watclar.innerHTML = data.map((item) => `
            <div class="watch">
                <a href="${item.link}">
                    <img 
                        src="${item.foto}" 
                        style="cursor: pointer;"
                    >
                    <p>${item.soz}</p>
                </a>
            </div>
        `).join("");
    })
    .catch(error => console.log(error));


// ==========================================
// 6. POPULYAR SAATLARIN GÖSTƏRİLMƏSİ
// FOREACH İLƏ KARTLARIN YARADILMASI
// ==========================================

try {
    fetch("../data/popular.json")
        .then(response => response.json())
        .then((popular) => {
            console.log(popular);

            popular.forEach((saatm) => {
                rolex.innerHTML += `
                    <div class="popularcard">
                        <a href="${saatm.link}">
                            <img src="${saatm.foto}">
                            <p>${saatm.soz}</p>
                            <h4>${saatm.sozz}</h4>
                        </a>
                    </div>
                `;
            });
        });
} catch (error) {
    console.error("Popular xətası:", error);
}


// ==========================================
// 7. ŞƏKİLLƏRİN VƏ ADLARININ GÖSTƏRİLMƏSİ
// HOVER EFFEKTİ ÜÇÜN HTML STRUKTURUNUN YARADILMASI
// ==========================================

try {
    fetch("../data/watclar.json")
        .then(response => response.json())
        .then((data) => {
            adamlarr.innerHTML = data.map((item) => `
                <div class="adamcard">
                    <img src="${item.foto}">
                    <div class="hovertext">
                        ${item.ad || ""}
                    </div>
                </div>
            `).join("");
        });
} catch (error) {
    console.error("Watclar xətası:", error);
}


// ==========================================
// 8. MENYU ELEMENTLƏRİNİN SEÇİLMƏSİ
// ==========================================

let buy = document.querySelector(".buy");
let bolmee = document.querySelector(".bolmee");
let navbar = document.querySelector(".navbar");

let watch = document.querySelector(".watch");
let metnler = document.querySelector(".metnler");


// ==========================================
// 9. ALIŞ MENYUSUNUN AÇILMASI VƏ BAĞLANMASI
// ==========================================

buy.addEventListener("click", function (e) {
    e.stopPropagation();

    metnler.classList.remove("active");

    bolmee.style.top = navbar.getBoundingClientRect().bottom + "px";
    bolmee.classList.toggle("active");
});


// ==========================================
// 10. SAAT MENYUSUNUN AÇILMASI VƏ BAĞLANMASI
// ==========================================

watch.addEventListener("click", function (e) {
    e.stopPropagation();

    bolmee.classList.remove("active");

    metnler.style.top = navbar.getBoundingClientRect().bottom + "px";
    metnler.classList.toggle("active");
});


// ==========================================
// 11. MENYUNUN DAXİLİNƏ KLİK EDİLDİKDƏ BAĞLANMASININ QARŞISININ ALINMASI
// ==========================================

bolmee.addEventListener("click", function (e) {
    e.stopPropagation();
});

metnler.addEventListener("click", function (e) {
    e.stopPropagation();
});


// ==========================================
// 12. BOŞ SAHƏYƏ KLİK EDİLDİKDƏ MENYULARIN BAĞLANMASI
// ==========================================

document.addEventListener("click", function () {
    bolmee.classList.remove("active");
    metnler.classList.remove("active");
});


// ==========================================
// 13. EKRAN ÖLÇÜSÜ DƏYİŞDİKDƏ MENYU MÖVQEYİNİN YENİLƏNMƏSİ
// ==========================================

window.addEventListener("resize", function () {
    let top = navbar.getBoundingClientRect().bottom + "px";

    bolmee.style.top = top;
    metnler.style.top = top;
});


// ==========================================
// 14. AXTARIŞ ELEMENTLƏRİNİN SEÇİLMƏSİ
// ==========================================

const axtaris = document.querySelector(".header_search input");
const netice = document.querySelector(".axtaris_netice");

let markaData = [];


// ==========================================
// 15. MARKA MƏLUMATLARININ AXTARIŞ ÜÇÜN YÜKLƏNMƏSİ
// ==========================================

fetch("../data/markalar.json")
    .then(response => response.json())
    .then(data => {
        markaData = data;
    });


// ==========================================
// 16. REAL VAXTLI MARKA AXTARIŞ SİSTEMİ
// FILTER VƏ INCLUDES METODLARI
// ==========================================

axtaris.addEventListener("input", () => {

    let soz = axtaris.value.toLowerCase().trim();

    netice.innerHTML = "";

    if (soz === "") return;

    let tapilan = markaData.filter(marka =>
        marka.name.toLowerCase().includes(soz)
    );

    tapilan.forEach(marka => {

        netice.innerHTML += `
            <div class="axtaris_card">
                ${marka.name}
            </div>
        `;

    });


// ==========================================
// 17. AXTARIŞ NƏTİCƏSİNƏ KLİK EDİLDİKDƏ
// MÜVAFİQ MARKA SƏHİFƏSİNƏ KEÇİD
// ==========================================

    document.querySelectorAll(".axtaris_card").forEach((card, index) => {

        card.addEventListener("click", () => {
            axtaris.value = "";
            window.location.href = tapilan[index].link;
        });

    });

});


// ==========================================
// 18. ENTER DÜYMƏSİ İLƏ MARKA AXTARIŞI
// FIND METODU İLƏ İLK UYĞUN MARKANIN TAPILMASI
// ==========================================

axtaris.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        let soz = axtaris.value.toLowerCase().trim();

        if (soz === "") return;

        let marka = markaData.find(item =>
            item.name.toLowerCase().includes(soz)
        );

        if (marka) {
            axtaris.value = "";
            window.location.href = marka.link;
        }

    }

});


// ==========================================
// 19. SAYĞAC ELEMENTLƏRİNİN SEÇİLMƏSİ
// ==========================================

const counters = document.querySelectorAll(".counter");


// ==========================================
// 20. INTERSECTIONOBSERVER İLƏ SAYĞAC ANİMASİYASININ İDARƏ EDİLMƏSİ
// ==========================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 3000;
            let startTime = null;


// ==========================================
// 21. SAYĞAC RƏQƏMLƏRİNİN ANİMASİYA İLƏ ARTIRILMASI
// REQUESTANIMATIONFRAME İSTİFADƏSİ
// ==========================================

            function animate(time) {
                if (!startTime) startTime = time;

                let progress = Math.min((time - startTime) / duration, 1);

                counter.textContent = Math.floor(progress * target).toLocaleString("en-US");

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            }

            requestAnimationFrame(animate);
            observer.unobserve(counter);
        }
    });
});

counters.forEach(counter => observer.observe(counter));


// ==========================================
// 22. LOGIN YOXLAMASI İLƏ SAAT SATIŞ SƏHİFƏSİNƏ KEÇİD
// ==========================================

function saatSat(event) {
    event.preventDefault();

    const activeUser = localStorage.getItem("activeUser");

    if (!activeUser) {
        alert("Saat satmaq üçün əvvəlcə login olmalısınız!");
        window.location.href = "login.html";
        return;
    }

    window.location.href = "sat.html";
}


// ==========================================
// 23. MOBİL MARKA MENYUSUNUN AÇILMASI VƏ BAĞLANMASI
// DOMCONTENTLOADED HADİSƏSİ
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const brandOpen = document.querySelector(".brand-search-open");
    const brandPage = document.querySelector(".brand-mobile-page");

    if (!brandOpen || !brandPage) {
        console.log("Element tapılmadı!");
        return;
    }

    brandOpen.addEventListener("click", function (e) {
        e.preventDefault();
        brandPage.classList.add("active");
    });

    document.querySelector(".brand-back").addEventListener("click", function () {
        brandPage.classList.remove("active");
    });

    document.querySelector(".brand-back-link").addEventListener("click", function () {
        brandPage.classList.remove("active");
    });

});


// ==========================================
// 24. MOBİL MARKA MENYUSU ÜÇÜN ƏLAVƏ AÇILMA VƏ BAĞLANMA HADİSƏLƏRİ
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const open = document.querySelector(".brand-search-open");
    const page = document.querySelector(".brand-mobile-page");
    const back = document.querySelector(".brand-back");

    open?.addEventListener("click", () => {
        page.classList.add("active");
    });

    back?.addEventListener("click", () => {
        page.classList.remove("active");
    });
});


// ==========================================
// 25. QAR YAĞIŞI ANİMASİYASI ÜÇÜN KONTEYNERİN SEÇİLMƏSİ
// ==========================================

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