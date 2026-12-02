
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



const profileImage = document.querySelector("#profileImage");
const imageInput = document.querySelector("#imageInput");
const editImage = document.querySelector("#editImage");

// Əvvəlki şəkli yaddaşdan götür
const activeUser = JSON.parse(localStorage.getItem("activeUser"));
const imageKey = activeUser ? `profileImage_${activeUser.email}` : null;

const savedImage = imageKey ? localStorage.getItem(imageKey) : null;

if (savedImage && profileImage) {
    profileImage.src = savedImage;
}

// Edit düyməsinə basanda
if (editImage && imageInput) {
    editImage.addEventListener("click", () => {
        imageInput.click();
    });
}

// Yeni şəkil seçiləndə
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