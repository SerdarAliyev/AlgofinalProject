const satForm = document.querySelector("#satForm");

const sekilInput = document.querySelector("#sekiller");
const sekilPreview = document.querySelector("#sekilPreview");
const esasSekil = document.querySelector("#esasSekil");
const balacaSekiller = document.querySelector("#balacaSekiller");

let sekilUrl = [];

// Şəkilləri önizləmə
sekilInput.addEventListener("change", function () {

    const files = Array.from(this.files);

    const sekilOlmayan = files.some(file => !file.type.startsWith("image/"));

    if (sekilOlmayan) {
        alert("Yalnız şəkil faylları əlavə edə bilərsən!");
        this.value = "";
        sekilPreview.style.display = "none";
        return;
    }

    if (files.length > 6) {
        alert("Maksimum 6 şəkil əlavə edə bilərsən!");
        this.value = "";
        sekilPreview.style.display = "none";
        return;
    }

    sekilUrl.forEach(url => URL.revokeObjectURL(url));
    sekilUrl = [];

    balacaSekiller.innerHTML = "";

    if (files.length === 0) {
        sekilPreview.style.display = "none";
        return;
    }

    sekilPreview.style.display = "block";

    files.forEach((file, index) => {

        const url = URL.createObjectURL(file);
        sekilUrl.push(url);

        const img = document.createElement("img");
        img.src = url;

        if (index === 0) {
            img.classList.add("secilib");
            esasSekil.src = url;
        }

        img.addEventListener("click", function () {

            esasSekil.src = url;

            document.querySelectorAll(".balaca-sekiller img")
                .forEach(sekil => sekil.classList.remove("secilib"));

            img.classList.add("secilib");
        });

        balacaSekiller.appendChild(img);
    });
});


// IndexedDB bazasını açırıq
function bazaniAc() {
    return new Promise((resolve, reject) => {

        const request = indexedDB.open("ChronoSaatlar", 1);

        request.onupgradeneeded = function () {
            const db = request.result;

            if (!db.objectStoreNames.contains("saatlar")) {
                db.createObjectStore("saatlar", {
                    keyPath: "id"
                });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}


// Şəkli kiçildirik
function sekliKicilt(file) {
    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = function () {

            const img = new Image();

            img.onload = function () {

                const canvas = document.createElement("canvas");

                const max = 600;
                let width = img.width;
                let height = img.height;

                if (width > height && width > max) {
                    height = height * max / width;
                    width = max;
                } else if (height > max) {
                    width = width * max / height;
                    height = max;
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext("2d");

                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, width, height);

                ctx.drawImage(img, 0, 0, width, height);

                resolve(canvas.toDataURL("image/jpeg", 0.55));
            };

            img.onerror = reject;
            img.src = reader.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}


// Elanı yerləşdiririk
satForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const sekiller = sekilInput.files;

    if (sekiller.length === 0) {
        alert("Şəkil əlavə et!");
        return;
    }
    if (Array.from(sekiller).some(file => !file.type.startsWith("image/"))) {
        alert("Yalnız şəkil faylları əlavə edə bilərsən!");
        return;
    }
    if (sekiller.length > 6) {
        alert("Maksimum 6 şəkil əlavə edə bilərsən!");
        return;
    }

    try {

        const sekillerData = await Promise.all(
            Array.from(sekiller).map(sekliKicilt)
        );

        const yeniSaat = {
            id: Date.now(),
            marka: document.querySelector("#marka").value,
            model: document.querySelector("#model").value,
            komplektasiya: document.querySelector("#komplektasiya").value,
            veziyyet: document.querySelector("#veziyyet").value,
            qiymet: Number(document.querySelector("#qiymet").value),
            catdirilma: Number(document.querySelector("#catdirilma").value),
            aciqlama: document.querySelector("#aciqlama").value,
            sekiller: sekillerData
        };

        const db = await bazaniAc();

        const transaction = db.transaction("saatlar", "readwrite");
        const store = transaction.objectStore("saatlar");

        store.add(yeniSaat);

        transaction.oncomplete = function () {

            alert("Saat satışa əlavə edildi!");

            satForm.reset();

            sekilPreview.style.display = "none";
            esasSekil.src = "";
            balacaSekiller.innerHTML = "";

            sekilUrl.forEach(url => URL.revokeObjectURL(url));
            sekilUrl = [];

            db.close();
        };

        transaction.onerror = function () {
            alert("Saatı yadda saxlamaq mümkün olmadı!");
            db.close();
        };

    } catch (error) {

        console.error(error);
        alert("Şəkilləri yadda saxlamaq mümkün olmadı!");
    }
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