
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

        if (profileUser) profileUser.style.display = "none";
        if (cards) cards.style.display = "none";
        if (deleteAccountSection) deleteAccountSection.style.display = "none";

        if (wishlistSection) wishlistSection.style.display = "block";

        wishlistGoster();
    });
}

if (profileLink) {
    profileLink.addEventListener("click", function (e) {
        e.preventDefault();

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