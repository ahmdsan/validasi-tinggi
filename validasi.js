const inputTinggi = document.getElementById("input-tinggi")
let tombolCek = document.getElementById("tombol-cek")

var hasilDiv = document.getElementById("hasil")

tombolCek.addEventListener("click", function () {
    const tinggi = parseFloat(inputTinggi.value);

    const tinggiMinimal = 165;

    if (tinggi < tinggiMinimal) {
        hasilDiv.textContent = "Maaf, Anda pendek"
        hasilDiv.className = "tampil tidak-layak"
    } else{
        hasilDiv.textContent = "Selamat, Anda tinggi"
        hasilDiv.className = "tampil layak"
    }

})