
const sifaris = JSON.parse(localStorage.getItem("sifarisMelumatlari"));
if (sifaris && !sifaris.id) {
    sifaris.id = Date.now();
    localStorage.setItem("sifarisMelumatlari", JSON.stringify(sifaris));
}

const status = localStorage.getItem("odenisStatus");

if (!sifaris || status !== "tesdiqlendi") {
    window.location.replace("index.html");
} else {

    const saat = sifaris.saat;

    const melumatlar = document.querySelector("#melumatlar");


    melumatlar.innerHTML = `
    <div class="melumat">
        <span>Ad və soyad</span>
        <span>${sifaris.ad} ${sifaris.soyad}</span>
    </div>

    <div class="melumat">
        <span>Telefon</span>
        <span>${sifaris.nomre}</span>
    </div>

    <div class="melumat">
        <span>Saatın markası</span>
        ${saat.brand || saat.marka || saat.model || "Marka göstərilməyib"}
    </div>

    <div class="melumat">
        <span>Çatdırılma tarixi</span>
        <span>${sifaris.catdirilma}</span>
    </div>

    <div class="melumat">
        <span>Ölkə</span>
        <span>${sifaris.olke}</span>
    </div>

    <div class="melumat">
        <span>Şəhər</span>
        <span>${sifaris.seher}</span>
    </div>

    <div class="melumat">
        <span>Ünvan</span>
        <span>${sifaris.kuce} ${sifaris.elave || ""}</span>
    </div>

    <div class="melumat">
        <span>Poçt indeksi</span>
        <span>${sifaris.indeks}</span>
    </div>

    <div class="melumat">
        <span>Sifariş statusu</span>
        <span style="color:green">Təsdiqləndi</span>
    </div>
`;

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



const user = JSON.parse(localStorage.getItem("activeUser"));

if (user && sifaris) {
    const key = `sifarisler_${user.email}`;

    let sifarisler = JSON.parse(localStorage.getItem(key)) || [];

    const movcuddur = sifarisler.some(item => item.id === sifaris.id);

    if (!movcuddur) {
        sifarisler.push({
            ...sifaris,
            status: "Təsdiqləndi"
        });

        localStorage.setItem(key, JSON.stringify(sifarisler));
    }
}