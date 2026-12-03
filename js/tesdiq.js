
const sifaris = JSON.parse(localStorage.getItem("sifarisMelumatlari"));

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
