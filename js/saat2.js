const saatlar = document.querySelector(".saatlar")
const secimm = document.querySelector(".secimm")
const rolexler = document.querySelector(".rolexler")
const promotedd = document.querySelector(".promotedd")
const ikinci = document.querySelector(".ikinci")
const watchh = document.querySelector(".watchh")
const satm = document.querySelector(".satm")
const deta = document.querySelector(".deta")
const saathlar = document.querySelector(".saathlar")
const data = document.querySelector(".data")
const sozlerrr = document.querySelector(".sozlerrr")
const wotlar = document.querySelector(".wotlar")
const son = document.querySelector(".son")
const sortSelect = document.querySelector(".sortSelect");


let promMelumatlari = [];
let saatMelumatlari = [];

fetch("../data/foto.json")
    .then(res => res.json())
    .then(data => {
        data.forEach((rolex) => {
            saatlar.innerHTML += `
                <div class="watchcard">
                    <img src="${rolex.foto}">
                    <p>${rolex.soz1}</p>
                    <h4>${rolex.soz2}</h4>
                    <p>${rolex.soz3}</p>
                </div>
            `;
        });
    })
    .catch(error => console.log("Saat xətası:", error));


fetch("../data/secim.json")
    .then(res => res.json())
    .then(data => {
        secimm.innerHTML = `
    <div class="filter">
        <p>Filter(1)</p>
    </div>
`;

        data.forEach(item => {
            secimm.innerHTML += `
                <div class="secimlerr" 
                     onclick="${item.link ? `window.location.href='${item.link}'` : ''}">
                    ${item.soz}
                </div>
            `;
        });
    })
    .catch(error => console.log("Seçim xətası:", error));



fetch("../data/rolexx.json")
    .then(res => res.json())
    .then(data => {
        saatMelumatlari = data;
        send_Data(data, rolexler);
    })
    .catch(error => console.log("Rolex xətası:", error));



fetch("../data/prom.json")
    .then(res => res.json())
    .then(data => {
        promMelumatlari = data;
        send_Data(data, promotedd);
    })
    .catch(error => console.log("Prom xətası:", error));



fetch("../data/iki.json")
    .then(res => res.json())
    .then(data => {
        send_Data(data, ikinci);
    })
    .catch(error => console.log("İki xətası:", error));

fetch("../data/watchd.json")
    .then(res => res.json())
    .then(data => {
        send_Data(data, watchh);
    })
    .catch(error => console.log("Watchd xətası:", error));

fetch("../data/sat.json")
    .then(res => res.json())
    .then(data => {
        send_Data(data, satm);
    })
    .catch(error => console.log("Sat xətası:", error));

fetch("../data/satt.json")
    .then(res => res.json())
    .then(data => {
        send_Data(data, deta);
    })
    .catch(error => console.log("Satt xətası:", error));

fetch("../data/saatt.json")
    .then(res => res.json())
    .then(data => {
        send_Data(data, saathlar);
    })
    .catch(error => console.log("Saatt xətası:", error));


fetch("../data/saattt.json")
    .then(res => res.json())
    .then(jsonData => {
        send_Data(jsonData, data);
    })
    .catch(error => console.log("Saattt xətası:", error));

fetch("../data/sozler.json")
    .then(res => res.json())
    .then(jsonData => {
        send_Data(jsonData, sozlerrr);
    })
    .catch(error => console.log("Sozler xətası:", error));

fetch("../data/wotclar.json")
    .then(res => res.json())
    .then(jsonData => {
        send_Data(jsonData, wotlar);
    })
    .catch(error => console.log("Wotclar xətası:", error));

fetch("../data/sonsast.json")
    .then(res => res.json())
    .then(jsonData => {
        send_Data(jsonData, son, "sonuncu");
    })
    .catch(error => console.log("Sonsat xətası:", error));

fetch("../data/sonsast.json")
    .then(res => res.json())
    .then(jsonData => {
        send_Data(jsonData, sonsast, "sonuncu");
    })
    .catch(error => console.log("Sonsast xətası:", error));



sortSelect.addEventListener("change", () => {

    let secilmis = [...promMelumatlari];
    let rolexSecilmis = [...saatMelumatlari];

    if (sortSelect.value === "2") {
        secilmis.sort((a, b) => qiymet(a.product_key) - qiymet(b.product_key));
        rolexSecilmis.sort((a, b) => qiymet(a.product_key) - qiymet(b.product_key));
    }

    if (sortSelect.value === "3") {
        secilmis.sort((a, b) => qiymet(b.product_key) - qiymet(a.product_key));
        rolexSecilmis.sort((a, b) => qiymet(b.product_key) - qiymet(a.product_key));
    }

    promotedd.innerHTML = "";
    rolexler.innerHTML = "";

    send_Data(secilmis, promotedd);
    send_Data(rolexSecilmis, rolexler);
});
function qiymet(metin) {
    return Number(String(metin || "").replace(/[^\d]/g, ""));
}

function send_Data(data, send_div, klass = "") {
    data.forEach((card) => {

        let rolex = document.createElement("div");

        rolex.className = `rolexdi ${klass || ""} ${card.product_key === "Next" ? "nextcard" : ""
            } ${card.model === "Worry-Free Watch Purchases" ? "buyer-card" : ""
            } ${card.sozd ? "news-card" : ""}`;

        let sekiller = [
            card.product_img,
            card.product_img1,
            card.product_img2,
            card.product_img3,
            card.product_img4,
            card.product_img5,
            card.product_img6
        ].filter(Boolean);

        rolex.innerHTML = `
            ${card.product_img ? `
                <img class="saatsekli" src="${card.product_img}">
            ` : ""}

            ${card.sozd ? `
                <h4>${card.sozd}</h4>
                <p>${card.sozd2 || ""}</p>
                <button>${card.btn || ""}</button>
            ` : card.product_key === "Next" ? `
                <h4>${card.product_key}</h4>
                <p>${card.product_key_2 || ""}</p>
            ` : `
                <h4>${card.model || ""}</h4>
                <p>${card.seria || ""}</p>
                <h4>${card.product_key || ""}</h4>
                <p>${card.product_key_2 || ""}</p>

                ${card.model !== "Worry-Free Watch Purchases" ? `
                    <div class="sozler">
                        <h4>Popular</h4>
                        <i class="far fa-heart wishlist-heart"></i>
                    </div>

                    <div class="sag_sol">
                        <div class="sag">
                            <i class="fas fa-chevron-left"></i>
                        </div>

                        <div class="sol">
                            <i class="fas fa-chevron-right"></i>
                        </div>
                    </div>
                ` : ""}
            `}
        `;

        let sekil = rolex.querySelector(".saatsekli");
        let sag = rolex.querySelector(".sag");
        let sol = rolex.querySelector(".sol");

        let index = 0;
        let deyisme = false;

        function sekilDeyisdir() {
            if (deyisme) return;

            deyisme = true;

            const yeniSekil = new Image();
            yeniSekil.src = sekiller[index];

            yeniSekil.onload = () => {
                sekil.src = yeniSekil.src;
                deyisme = false;
            };
        }

        if (sag && sol && sekil) {

            sag.addEventListener("click", (e) => {
                e.stopPropagation();

                index--;

                if (index < 0) {
                    index = sekiller.length - 1;
                }

                sekilDeyisdir();
            });

            sol.addEventListener("click", (e) => {
                e.stopPropagation();

                index++;

                if (index >= sekiller.length) {
                    index = 0;
                }

                sekilDeyisdir();
            });
        }

        const urek = rolex.querySelector(".wishlist-heart");

        if (urek) {

            const activeUser = JSON.parse(localStorage.getItem("activeUser"));

            if (!activeUser) {
                urek.style.color = "";
            } else {
                const key = `wishlist_${activeUser.email}`;

                let wishlist = JSON.parse(localStorage.getItem(key)) || [];

                const varmi = wishlist.some(item =>
                    item.model === card.model &&
                    item.product_key === card.product_key
                );

                if (varmi) {
                    urek.style.color = "red";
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
                        item.model === card.model &&
                        item.product_key === card.product_key
                    );

                    if (index === -1) {
                        wishlist.push(card);
                        urek.style.color = "red";
                    } else {
                        wishlist.splice(index, 1);
                        urek.style.color = "";
                    }

                    localStorage.setItem(wishlistKey, JSON.stringify(wishlist));

                    console.log("İstifadəçinin wishlist-i:", wishlist);
                });
            }
        }


        rolex.addEventListener("click", () => {

            if (card.product_key === "Next") return;
            if (card.model === "Worry-Free Watch Purchases") return;
            if (card.sozd === "Always informed.") return;

            localStorage.setItem("card", JSON.stringify(card));
            window.location.href = "detal.html";
        });

        send_div.appendChild(rolex);
    });
}

const params = new URLSearchParams(window.location.search);
const soz = params.get("search");


const menuBtn = document.querySelector(".menu");
const menuu = document.querySelector(".menuu");
const cix = document.querySelector(".cix");

menuBtn.addEventListener("click", (e) => {
    if (e.target.closest(".cix")) return;
    menuu.classList.add("active");
});

cix.addEventListener("click", (e) => {
    e.stopPropagation();
    menuu.classList.remove("active");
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