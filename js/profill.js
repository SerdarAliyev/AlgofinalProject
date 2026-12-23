
function profilYoxla() {
    const activeUser = localStorage.getItem("activeUser");

    const qeydiyyat = document.querySelector("#qeydiyyat");
    const profilHisse = document.querySelector("#profilHisse");

    if (qeydiyyat) {
        qeydiyyat.style.display = activeUser ? "none" : "flex";
    }

    if (profilHisse) {
        profilHisse.style.display = activeUser ? "flex" : "none";
    }
}

profilYoxla();

window.addEventListener("pageshow", profilYoxla);

document.addEventListener("click", (e) => {
    const profil = e.target.closest(".profil_icon");
    const userMenu = document.querySelector("#profilHisse .user");

    if (profil && userMenu) {
        userMenu.classList.toggle("active");
        return;
    }

    if (e.target.closest("#logout")) {
        localStorage.removeItem("activeUser");
        window.location.reload();
        return;
    }

    if (userMenu && !e.target.closest(".user")) {
        userMenu.classList.remove("active");
    }
});

// PROFİL MƏLUMATLARI

const melumat = localStorage.getItem("activeUser");

if (window.location.pathname.includes("profile.html")) {

    if (!melumat) {
        window.location.replace("index.html");
    } else {
        try {
            const user = JSON.parse(melumat);

            document.querySelector("#profileEmail").textContent = user.email || "-";

            const googleEmail = document.querySelector("#googleEmail");

            if (googleEmail) {
                googleEmail.textContent = user.email || "-";
            }

            const profileName = document.querySelector("#profileName");

            if (profileName) {
                profileName.textContent = user.ad
                    ? `${user.ad} ${user.soyad || ""}`.trim()
                    : "İstifadəçi";
            }

        } catch (error) {
            localStorage.removeItem("activeUser");
            window.location.replace("index.html");
        }
    }
}

// PROFİL ŞƏKLİ

const profileImage = document.querySelector("#profileImage");
const imageInput = document.querySelector("#imageInput");
const editImage = document.querySelector("#editImage");

const activeUser = JSON.parse(localStorage.getItem("activeUser"));

const imageKey = activeUser
    ? `profileImage_${activeUser.email}`
    : null;

const savedImage = imageKey
    ? localStorage.getItem(imageKey)
    : null;

if (savedImage && profileImage) {
    profileImage.src = savedImage;
}

if (editImage && imageInput) {
    editImage.addEventListener("click", () => {
        imageInput.click();
    });
}

if (imageInput) {
    imageInput.addEventListener("change", () => {
        const file = imageInput.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Zəhmət olmasa şəkil seç!");
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {
            const img = new Image();

            img.onload = function () {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");

                const maxSize = 400;

                let width = img.width;
                let height = img.height;

                if (width > height) {
                    height = height * maxSize / width;
                    width = maxSize;
                } else {
                    width = width * maxSize / height;
                    height = maxSize;
                }

                canvas.width = width;
                canvas.height = height;

                ctx.drawImage(img, 0, 0, width, height);

                const imageData = canvas.toDataURL("image/jpeg", 0.8);

                try {
                    localStorage.setItem(imageKey, imageData);
                    profileImage.src = imageData;
                } catch (error) {
                    alert("Şəkil yadda saxlanılmadı. Başqa şəkil yoxla.");
                }
            };

            img.src = e.target.result;
        };

        reader.readAsDataURL(file);
    });
}

// PROFİL ŞƏKLİNİ BÖYÜTMƏK

if (profileImage) {
    profileImage.style.cursor = "pointer";

    profileImage.addEventListener("click", () => {
        const sekilPencere = document.createElement("div");

        sekilPencere.className = "sekil-pencere";

        sekilPencere.innerHTML = `
            <img src="${profileImage.src}" alt="Profil şəkli">
        `;

        document.body.appendChild(sekilPencere);

        sekilPencere.addEventListener("click", () => {
            sekilPencere.remove();
        });
    });
}

// HESABI SİLMƏK

const deleteAccount = document.querySelector("#deleteAccount");

if (deleteAccount) {
    deleteAccount.addEventListener("click", function (e) {
        e.preventDefault();

        const tesdiq = confirm("Hesabınızı silmək istədiyinizə əminsiniz?");

        if (tesdiq) {
            const activeUser = JSON.parse(localStorage.getItem("activeUser"));

            let users = JSON.parse(localStorage.getItem("users")) || [];

            users = users.filter(user => user.email !== activeUser.email);

            localStorage.setItem("users", JSON.stringify(users));

            localStorage.removeItem("activeUser");
            localStorage.removeItem(`profileImage_${activeUser.email}`);
            localStorage.removeItem(`wishlist_${activeUser.email}`);

            window.location.href = "index.html";
        }
    });
}

// WISHLIST - HƏR İSTİFADƏÇİYƏ AYRI

function wishlistKey() {
    const user = JSON.parse(localStorage.getItem("activeUser"));

    return user ? `wishlist_${user.email}` : null;
}

// WISHLIST GÖSTƏRMƏK

const wishlistList = document.querySelector("#wishlistList");

function wishlistGoster() {
    if (!wishlistList) return;

    const key = wishlistKey();

    const wishlist = key
        ? JSON.parse(localStorage.getItem(key)) || []
        : [];

    wishlistList.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistList.textContent = "İstək siyahınız hələ boşdur.";
        return;
    }

    wishlist.forEach((saat, index) => {
        const kart = document.createElement("div");

        kart.className = "wishlist-item";

        const sekiller = [
            saat.product_img,
            saat.product_img1,
            saat.product_img2,
            saat.product_img3,
            saat.product_img4,
            saat.product_img5,
            saat.product_img6
        ].filter(Boolean);

        kart.innerHTML = `
            <div class="wishlist-image">
                <img class="wishlist-photo" src="${sekiller[0] || ""}">

                <div class="wishlist-top">
                    <h4>Popular</h4>

                    <span class="wishlist-remove">
                        <i class="far fa-heart"></i>
                    </span>
                </div>

                <div class="wishlist-arrows">
                    <button class="wishlist-prev">
                        <i class="fas fa-chevron-left"></i>
                    </button>

                    <button class="wishlist-next">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>

            <h3>${saat.model || ""}</h3>
            <p>${saat.seria || ""}</p>
            <h3>${saat.product_key || ""}</h3>
            <p>${saat.product_key_2 || ""}</p>

            <button class="wishlist-delete">Siyahıdan sil</button>
        `;

        // DETAL SƏHİFƏSİNƏ KEÇİD

        kart.addEventListener("click", () => {
            localStorage.setItem("card", JSON.stringify(saat));
            window.location.href = "detal.html";
        });

        // ŞƏKİLLƏRİ DƏYİŞMƏK

        const sekil = kart.querySelector(".wishlist-photo");
        let imageIndex = 0;

        const next = kart.querySelector(".wishlist-next");
        const prev = kart.querySelector(".wishlist-prev");

        next.addEventListener("click", (e) => {
            e.stopPropagation();

            if (sekiller.length === 0) return;

            imageIndex = (imageIndex + 1) % sekiller.length;
            sekil.src = sekiller[imageIndex];
        });

        prev.addEventListener("click", (e) => {
            e.stopPropagation();

            if (sekiller.length === 0) return;

            imageIndex = (imageIndex - 1 + sekiller.length) % sekiller.length;
            sekil.src = sekiller[imageIndex];
        });

        // ÜRƏK İKONU İLƏ SİLMƏK

        kart.querySelector(".wishlist-remove").addEventListener("click", (e) => {
            e.stopPropagation();
            wishlistSil(index);
        });

        // SİL DÜYMƏSİ

        kart.querySelector(".wishlist-delete").addEventListener("click", (e) => {
            e.stopPropagation();
            wishlistSil(index);
        });

        wishlistList.appendChild(kart);
    });
}

// WISHLIST-DƏN SİLMƏK

function wishlistSil(index) {
    const key = wishlistKey();

    if (!key) return;

    const wishlist = JSON.parse(localStorage.getItem(key)) || [];

    wishlist.splice(index, 1);

    localStorage.setItem(key, JSON.stringify(wishlist));

    wishlistGoster();
}

// WISHLIST VƏ PROFİL KEÇİDLƏRİ

const wishlistLink = document.querySelector("#wishlistLink");
const profileLink = document.querySelector("#profileLink");

const wishlistSection = document.querySelector("#wishlist");
const profileUser = document.querySelector(".profile-user");
const cards = document.querySelector(".cards");
const deleteAccountSection = document.querySelector(".delete-account");

wishlistGoster();

if (wishlistLink) {
    wishlistLink.addEventListener("click", function (e) {
        e.preventDefault();
        if (refundsSection) refundsSection.style.display = "none";
        if (profileUser) profileUser.style.display = "none";
        if (ordersSection) ordersSection.style.display = "none";
        if (cards) cards.style.display = "none";
        if (deleteAccountSection) deleteAccountSection.style.display = "none";

        if (wishlistSection) wishlistSection.style.display = "block";

        wishlistGoster();
    });
}

if (profileLink) {
    profileLink.addEventListener("click", function (e) {
        e.preventDefault();
        if (refundsSection) refundsSection.style.display = "none";
        if (profileUser) profileUser.style.display = "";
        if (cards) cards.style.display = "";
        if (deleteAccountSection) deleteAccountSection.style.display = "";

        if (wishlistSection) wishlistSection.style.display = "none";
    });
}

// PROFİL MƏLUMATLARINI SƏHİFƏ AÇILANDA GÖSTƏR

document.addEventListener("DOMContentLoaded", function () {

    const user = JSON.parse(localStorage.getItem("activeUser"));

    if (!user) return;

    const profilSahələri = {
        "Ad": "ad",
        "Soyad": "soyad",
        "Küçə": "kuce",
        "Poçt indeksi": "indeks",
        "Şəhər": "seher",
        "Ölkə": "olke",
        "Cins": "cins",
        "Doğum tarixi": "dogum",
        "Telefon nömrəsi": "nomre",
        "Peşə": "pese",
        "Dillər": "diller",
        "Haqqımda": "haqqimda"
    };

    document.querySelectorAll(".card-row").forEach(row => {

        const label = row.querySelector("span")?.textContent.trim();
        const key = profilSahələri[label];

        if (!key) return;

        const strong = row.querySelector("strong");

        if (strong) {
            strong.textContent = user[key] || "-";
        }

    });

});

/* =====================================
   PROFİL MƏLUMATLARINI REDAKTƏ ETMƏK
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    let user = JSON.parse(localStorage.getItem("activeUser"));

    if (!user) return;

    const profilKartlari = document.querySelectorAll(".cards .profile-card");

    // Bölmələrdəki məlumatların açarları
    const melumatXeritesi = {
        "E-poçt ünvanı": "email",
        "Şifrə": "parol",

        "Ad": "ad",
        "Soyad": "soyad",
        "Küçə": "kuce",
        "Poçt indeksi": "indeks",
        "Şəhər": "seher",
        "Ölkə": "olke",

        "Cins": "cins",
        "Doğum tarixi": "dogum",
        "Telefon nömrəsi": "nomre",
        "Peşə": "pese",
        "Dillər": "diller",
        "Haqqımda": "haqqimda"
    };


    function melumatlariGoster() {

        profilKartlari.forEach(kart => {

            kart.querySelectorAll(".card-row").forEach(row => {

                const label = row.querySelector("span")?.textContent.trim();
                const key = melumatXeritesi[label];

                if (!key) return;

                const strong = row.querySelector("strong");

                if (!strong) return;

                if (key === "parol") {
                    strong.textContent = user[key] || user.password
                        ? "••••••••••"
                        : "-";
                } else {
                    strong.textContent = user[key] || "-";
                }

            });

        });

        document.querySelectorAll(".google-login strong").forEach(item => {
            item.textContent = user.email || "-";
        });

        const profileName = document.querySelector("#profileName");

        if (profileName) {
            profileName.textContent =
                `${user.ad || ""} ${user.soyad || ""}`.trim() || "İstifadəçi";
        }

    }

    melumatlariGoster();

    // Hər kart üçün redaktə
    profilKartlari.forEach(kart => {

        const editButton = kart.querySelector(".card-title button");

        if (!editButton) return;

        let redakte = false;

        redakte = false;

        // Köhnə Ləğv et düymələrini sil
        kart.querySelectorAll(".edit-cancel").forEach(button => {
            button.remove();
        });

        editButton.innerHTML = '<i class="fas fa-pen"></i>';
        let kohneMelumatlar = {};

        editButton.addEventListener("click", function () {

            // YADDA SAXLA
            if (redakte) {

                const inputs = kart.querySelectorAll(".edit-input");

                const yeniMelumatlar = {};

                inputs.forEach(input => {
                    yeniMelumatlar[input.dataset.key] = input.value.trim();
                });

                if (!yeniMelumatlar.email && kart === profilKartlari[0]) {
                    alert("E-poçt ünvanı boş qala bilməz!");
                    return;
                }

                if (yeniMelumatlar.parol !== undefined &&
                    yeniMelumatlar.parol.length < 7) {
                    alert("Şifrə ən azı 7 simvol olmalıdır!");
                    return;
                }

                const kohneEmail = user.email;

                Object.keys(yeniMelumatlar).forEach(key => {

                    if (key === "parol") {
                        const property = user.parol !== undefined ||
                            user.password === undefined
                            ? "parol"
                            : "password";

                        user[property] = yeniMelumatlar[key];

                    } else {
                        user[key] = yeniMelumatlar[key];
                    }

                });

                // İstifadəçilər siyahısını yenilə
                let users = JSON.parse(localStorage.getItem("users")) || [];

                users = users.map(item => {

                    if (item.email === kohneEmail) {
                        return { ...item, ...user };
                    }

                    return item;
                });

                localStorage.setItem("users", JSON.stringify(users));
                localStorage.setItem("activeUser", JSON.stringify(user));

                // E-poçt dəyişibsə, istifadəçiyə aid məlumatları köçür
                if (kohneEmail !== user.email) {

                    const kohneSekil = `profileImage_${kohneEmail}`;
                    const yeniSekil = `profileImage_${user.email}`;

                    const sekil = localStorage.getItem(kohneSekil);

                    if (sekil) {
                        localStorage.setItem(yeniSekil, sekil);
                        localStorage.removeItem(kohneSekil);
                    }

                    const kohneWishlist = `wishlist_${kohneEmail}`;
                    const yeniWishlist = `wishlist_${user.email}`;

                    const wishlist = localStorage.getItem(kohneWishlist);

                    if (wishlist) {
                        localStorage.setItem(yeniWishlist, wishlist);
                        localStorage.removeItem(kohneWishlist);
                    }
                }

                redakte = false;

                editButton.innerHTML = '<i class="fas fa-pen"></i>';

                melumatlariGoster();

                alert("Məlumatlar uğurla yadda saxlanıldı!");

                document.querySelectorAll(".edit-cancel").forEach(button => {
                    button.remove();
                });

                return;
            }

            // REDAKTƏ REJİMİNƏ KEÇ
            redakte = true;

            editButton.innerHTML = '<i class="fas fa-check"></i>';

            kohneMelumatlar = {};

            kart.querySelectorAll(".card-row").forEach(row => {

                const label = row.querySelector("span")?.textContent.trim();
                const key = melumatXeritesi[label];

                if (!key) return;

                const strong = row.querySelector("strong");

                if (!strong) return;

                const property = key === "parol"
                    ? (user.parol !== undefined || user.password === undefined
                        ? "parol"
                        : "password")
                    : key;

                kohneMelumatlar[key] = user[property] || "";

                const input = document.createElement("input");

                input.className = "edit-input";
                input.dataset.key = key;
                input.type = key === "parol" ? "password" : "text";
                input.value = user[property] || "";

                if (key === "parol") {
                    input.placeholder = "Yeni şifrə";
                    input.autocomplete = "new-password";
                }

                if (key === "email") {
                    input.type = "email";
                }

                if (key === "dogum") {
                    input.type = "date";
                }

                if (key === "nomre") {
                    input.type = "tel";
                }

                strong.replaceWith(input);

            });

            kart.querySelectorAll(".edit-cancel").forEach(button => {
                button.remove();
            });

            // LƏĞV ET düyməsi
            const cancelButton = document.createElement("button");

            cancelButton.type = "button";
            cancelButton.className = "edit-cancel";
            cancelButton.textContent = "Ləğv et";

            editButton.after(cancelButton);

            cancelButton.addEventListener("click", function () {

                redakte = false;

                cancelButton.remove();

                editButton.innerHTML = '<i class="fas fa-pen"></i>';

                melumatlariGoster();

            });

        });

    });

});


document.addEventListener("DOMContentLoaded", function () {
    let aktivUser = JSON.parse(localStorage.getItem("activeUser"));

    if (!aktivUser) return;

    let img = document.querySelector(".profil_icon");

    let profilSekli = localStorage.getItem(`profileImage_${aktivUser.email}`);

    if (profilSekli && img) {
        img.src = profilSekli;
    }
});







// SİFARİŞLƏR VƏ GERİ ÖDƏNİŞLƏR

const ordersLink = document.querySelector("#ordersLink");
const ordersSection = document.querySelector("#orders");
const ordersList = document.querySelector("#ordersList");

const refundsLink = document.querySelector("#refundsLink");
const refundsSection = document.querySelector("#refunds");
const refundsList = document.querySelector("#refundsList");

// SİFARİŞLƏRİ GÖSTƏRMƏK

function sifarisleriGoster() {
    if (!ordersList) return;

    const user = JSON.parse(localStorage.getItem("activeUser"));
    if (!user) return;

    const key = `sifarisler_${user.email}`;
    const sifarisler = JSON.parse(localStorage.getItem(key)) || [];

    ordersList.innerHTML = "";

    if (sifarisler.length === 0) {
        ordersList.textContent = "Hələ heç bir sifarişiniz yoxdur.";
        return;
    }

    sifarisler.forEach((sifaris, index) => {
        const saat = sifaris.saat || {};

        const kart = document.createElement("div");
        kart.className = "order-item";

        const sekil = document.createElement("img");
        sekil.src = saat.product_img || "";

        const model = document.createElement("h3");
        model.textContent = saat.model || "Saat";

        const qiymet = document.createElement("p");
        qiymet.textContent = saat.product_key || "";

        const status = document.createElement("p");
        status.textContent = sifaris.status || "Təsdiqləndi";
        status.style.color = "green";
        status.style.fontWeight = "bold";

        const sil = document.createElement("button");
        sil.textContent = "Sifarişi sil";

        sil.addEventListener("click", function () {
            if (!confirm("Sifarişi silmək və geri ödənişə göndərmək istəyirsən?")) {
                return;
            }

            const refundKey = `geriOdenisler_${user.email}`;

            const geriOdenisler =
                JSON.parse(localStorage.getItem(refundKey)) || [];

            geriOdenisler.push({
                ...sifaris,
                geriOdenisTarixi: new Date().toISOString(),
                geriOdenisStatusu: "Gözləmədə"
            });

            localStorage.setItem(refundKey, JSON.stringify(geriOdenisler));

            const yeniSiyahi = sifarisler.filter((item, i) => i !== index);

            localStorage.setItem(key, JSON.stringify(yeniSiyahi));

            sifarisleriGoster();
        });

        kart.append(sekil, model, qiymet, status, sil);
        ordersList.appendChild(kart);
    });
}

// GERİ ÖDƏNİŞLƏRİ GÖSTƏRMƏK

function geriOdenisleriGoster() {
    if (!refundsList) return;

    const user = JSON.parse(localStorage.getItem("activeUser"));
    if (!user) return;

    const key = `geriOdenisler_${user.email}`;
    const siyahi = JSON.parse(localStorage.getItem(key)) || [];

    refundsList.innerHTML = "";

    if (siyahi.length === 0) {
        refundsList.textContent = "Hələ geri ödəniş yoxdur.";
        return;
    }

    siyahi.forEach(item => {
        const saat = item.saat || {};

        const kart = document.createElement("div");
        kart.className = "order-item";

        const sekil = document.createElement("img");
        sekil.src = saat.product_img || "";

        const ad = document.createElement("h3");
        ad.textContent = saat.model || "Saat";

        const qiymet = document.createElement("p");
        qiymet.textContent = saat.product_key || "";

        const status = document.createElement("p");
        status.textContent = "Geri ödəniş gözləmədə";
        status.style.color = "green";
        status.style.fontWeight = "bold";

        const mesaj = document.createElement("p");
        mesaj.textContent = "Pulunuz 3 gün ərzində geri qaytarılacaq.";

        kart.append(sekil, ad, qiymet, status, mesaj);
        refundsList.appendChild(kart);
    });
}

// SİFARİŞLƏRİM BÖLMƏSİNƏ KEÇİD

if (ordersLink) {
    ordersLink.addEventListener("click", function (e) {
        e.preventDefault();

        if (profileUser) profileUser.style.display = "none";
        if (cards) cards.style.display = "none";
        if (deleteAccountSection) deleteAccountSection.style.display = "none";
        if (wishlistSection) wishlistSection.style.display = "none";
        if (refundsSection) refundsSection.style.display = "none";

        ordersSection.style.display = "block";

        sifarisleriGoster();
    });
}

// GERİ ÖDƏNİŞLƏR BÖLMƏSİNƏ KEÇİD

if (refundsLink) {
    refundsLink.addEventListener("click", function (e) {
        e.preventDefault();

        if (profileUser) profileUser.style.display = "none";
        if (cards) cards.style.display = "none";
        if (deleteAccountSection) deleteAccountSection.style.display = "none";
        if (wishlistSection) wishlistSection.style.display = "none";
        if (ordersSection) ordersSection.style.display = "none";

        refundsSection.style.display = "block";

        geriOdenisleriGoster();
    });
}

// PROFİLƏ GERİ QAYITMAQ

if (profileLink) {
    profileLink.addEventListener("click", function () {
        if (ordersSection) ordersSection.style.display = "none";
        if (refundsSection) refundsSection.style.display = "none";
    });
}

sifarisleriGoster();



const gender = document.querySelector("#profileGender");

// Yadda saxlanılan cinsi göstər
gender.value = localStorage.getItem("profileGender") || "";

// Cins dəyişəndə yadda saxla
gender.addEventListener("change", function () {
    localStorage.setItem("profileGender", gender.value);
});