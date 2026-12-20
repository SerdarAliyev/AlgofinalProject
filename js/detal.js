
let local_date = localStorage.getItem("card");
let data = JSON.parse(local_date);

if (!data) {
    console.log("Saat məlumatı tapılmadı");
} else {

    let sekiller = [
        data.product_img,
        data.product_img2,
        data.product_img3,
        data.product_img4,
        data.product_img5,
        data.product_img6
    ].filter(Boolean);

    let index = 0;

    let esasSekil = document.querySelector(".sekil > img");
    let audio = document.getElementById("mahnı");

    audio.play().catch(error => {
        console.log("Mahnı başlamadı:", error);
    });
    let kicikSekilDiv = document.querySelector(".sekill");
    kicikSekilDiv.innerHTML = "";

    sekiller.forEach((src, i) => {
        let img = document.createElement("img");

        img.src = src;
        img.alt = data.model || "Saat şəkli";

        img.addEventListener("click", () => {
            index = i;
            sekilDeyis();
        });

        kicikSekilDiv.appendChild(img);
    });

    function sekilDeyis() {
        esasSekil.src = sekiller[index];

        document.querySelectorAll(".sekill img").forEach((sekil, i) => {
            sekil.style.border = i === index ? "2px solid #29ACFF" : "none";
        });
    }

    if (sekiller.length > 0) {
        sekilDeyis();
    }

    document.querySelector(".icon2 .fa-chevron-left").addEventListener("click", () => {
        if (sekiller.length === 0) return;

        index--;

        if (index < 0) {
            index = sekiller.length - 1;
        }

        sekilDeyis();
    });

    document.querySelector(".icon2 .fa-chevron-right").addEventListener("click", () => {
        if (sekiller.length === 0) return;

        index++;

        if (index >= sekiller.length) {
            index = 0;
        }

        sekilDeyis();
    });

    document.querySelector(".model").textContent = data.model || "";
    document.querySelector(".seria").textContent = data.seria || "";
    document.querySelector(".product-key").textContent = data.product_key || "";
    document.querySelector(".product-key2").textContent = data.product_key_2 || "";
    document.querySelector(".melumat").textContent = data.melumat || "";


    // WISHLIST ÜRƏK SİSTEMİ

    const urek = document.querySelector(".icon1 i");

    const activeUser = JSON.parse(localStorage.getItem("activeUser"));

    if (activeUser) {

        const key = `wishlist_${activeUser.email}`;

        let wishlist = JSON.parse(localStorage.getItem(key)) || [];

        const varmi = wishlist.some(item =>
            item.model === data.model &&
            item.product_key === data.product_key
        );

        if (varmi) {
            urek.style.color = "red";
        }
    }

    urek.addEventListener("click", function (e) {

        e.preventDefault();
        e.stopPropagation();

        const user = JSON.parse(localStorage.getItem("activeUser"));

        if (!user) {
            alert("Saatı bəyənmək üçün əvvəlcə hesaba daxil olun!");
            return;
        }

        const wishlistKey = `wishlist_${user.email}`;

        let wishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];

        const index = wishlist.findIndex(item =>
            item.model === data.model &&
            item.product_key === data.product_key
        );

        if (index === -1) {
            wishlist.push(data);
            urek.style.color = "red";
        } else {
            wishlist.splice(index, 1);
            urek.style.color = "";
        }

        localStorage.setItem(wishlistKey, JSON.stringify(wishlist));

    });

    // İNDİ AL DÜYMƏSİ

    const indiAl = document.querySelector("#indiAl");

    indiAl.addEventListener("click", function (e) {
        e.preventDefault();

        localStorage.setItem("alis_saat", JSON.stringify(data));

        const aktivUser = localStorage.getItem("activeUser");

        if (aktivUser) {
            window.location.href = "alis.html";
        } else {
            localStorage.setItem("redirectAfterLogin", "alis.html");
            window.location.href = "login.html";
        }
    });
}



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