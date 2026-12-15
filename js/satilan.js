
document.addEventListener("DOMContentLoaded", function () {

    const rolexler = document.querySelector(".rolexler");

    if (!rolexler) return;

    function bazaniAc() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open("ChronoSaatlar", 1);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function saatlariGoster() {
        try {
            const db = await bazaniAc();

            const transaction = db.transaction("saatlar", "readonly");
            const store = transaction.objectStore("saatlar");
            const request = store.getAll();

            request.onsuccess = function () {

                const saatlar = request.result;

                rolexler.innerHTML = "";

                saatlar.forEach(saat => {

                    const kart = document.createElement("div");

                    kart.className = "satilan-kart";
                    kart.dataset.id = saat.id;
                    kart.dataset.index = "0";
                    kart._sekiller = saat.sekiller || [];

                    kart.innerHTML = `
                        <div class="satilan-sekil">

                            <img class="elan-img"
                                src="${saat.sekiller?.[0] || ""}"
                                alt="Saat">

                            <span class="popular">Popular</span>

                            <button class="urek-btn" type="button">
                                <i class="far fa-heart wishlist-heart"></i>
                            </button>

                            <button class="sekil-sol" type="button">
                                <i class="fa-solid fa-chevron-left"></i>
                            </button>

                            <button class="sekil-sag" type="button">
                                <i class="fa-solid fa-chevron-right"></i>
                            </button>

                        </div>

                        <h3>${saat.marka || ""} ${saat.model || ""}</h3>
                        <p>${saat.komplektasiya || ""}</p>
                        <h4>${saat.qiymet || 0} AZN</h4>
                        <p>+ ${saat.catdirilma || 0} AZN çatdırılma</p>

                        <button class="elan-sil" type="button">
                            Elanı sil
                        </button>
                    `;

                    // Kartı səhifəyə əlavə edirik
                    rolexler.appendChild(kart);

                });

                db.close();
            };

        } catch (error) {
            console.error("Saatları yükləmək mümkün olmadı:", error);
        }
    }

    saatlariGoster();




    rolexler.addEventListener("click", async function (e) {

        const kart = e.target.closest(".satilan-kart");

        if (!kart) return;

        const id = Number(kart.dataset.id);

        // ELANI SİL
        if (e.target.closest(".elan-sil")) {

            const db = await bazaniAc();

            const transaction = db.transaction("saatlar", "readwrite");

            transaction.objectStore("saatlar").delete(id);

            transaction.oncomplete = function () {
                kart.remove();
                db.close();
            };

            return;
        }


        // ÜRƏK İKONU
        // ÜRƏK İKONU
        if (e.target.closest(".urek-btn")) {

            const btn = e.target.closest(".urek-btn");
            const icon = btn.querySelector("i");

            const user = JSON.parse(localStorage.getItem("activeUser"));

            if (!user) {
                alert("Saatı bəyənmək üçün əvvəlcə hesaba daxil olun!");
                return;
            }

            const key = `wishlist_${user.email}`;

            let wishlist = JSON.parse(localStorage.getItem(key)) || [];

            const saat = {
                model: `${kart.querySelector("h3").textContent}`,
                seria: kart.querySelector("p").textContent,
                product_key: kart.querySelector("h4").textContent,
                product_key_2: kart.querySelectorAll("p")[1].textContent,
                product_img: kart.querySelector(".elan-img").src,
                product_img2: kart._sekiller[1] || "",
                product_img3: kart._sekiller[2] || "",
                product_img4: kart._sekiller[3] || "",
                product_img5: kart._sekiller[4] || "",
                product_img6: kart._sekiller[5] || ""
            };

            const index = wishlist.findIndex(item =>
                item.model === saat.model &&
                item.product_key === saat.product_key
            );

            if (index === -1) {

                wishlist.push(saat);

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
                btn.classList.add("aktiv");

            } else {

                wishlist.splice(index, 1);

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
                btn.classList.remove("aktiv");
            }

            localStorage.setItem(key, JSON.stringify(wishlist));

            return;
        }


        // SAĞ VƏ SOL ŞƏKİL İKONLARI
        if (
            e.target.closest(".sekil-sol") ||
            e.target.closest(".sekil-sag")
        ) {

            const sekiller = kart._sekiller;

            if (sekiller.length <= 1) return;

            let index = Number(kart.dataset.index);

            if (e.target.closest(".sekil-sag")) {
                index = (index + 1) % sekiller.length;
            } else {
                index = (index - 1 + sekiller.length) % sekiller.length;
            }

            kart.dataset.index = index;

            kart.querySelector(".elan-img").src = sekiller[index];

            return;
        }


        // SAATIN DETAL SƏHİFƏSİ
        const db = await bazaniAc();

        const transaction = db.transaction("saatlar", "readonly");
        const store = transaction.objectStore("saatlar");
        const request = store.get(id);

        request.onsuccess = function () {

            const saat = request.result;

            if (!saat) {
                db.close();
                return;
            }

            const detalData = {
                model: `${saat.marka} ${saat.model}`,
                seria: saat.komplektasiya || "",
                product_key: `${saat.qiymet} AZN`,
                product_key_2: `+ ${saat.catdirilma} AZN çatdırılma`,
                melumat: saat.aciqlama || "",

                product_img: saat.sekiller?.[0] || "",
                product_img2: saat.sekiller?.[1] || "",
                product_img3: saat.sekiller?.[2] || "",
                product_img4: saat.sekiller?.[3] || "",
                product_img5: saat.sekiller?.[4] || "",
                product_img6: saat.sekiller?.[5] || ""
            };

            try {
                localStorage.setItem("card", JSON.stringify(detalData));

                db.close();

                window.location.href = "detal.html";

            } catch (error) {
                db.close();
                console.error(error);
                alert("Saat məlumatı yaddaşa yerləşmədi!");
            }
        };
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




