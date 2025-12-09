
const container = document.getElementById("testimoniContainer");

if (container) {
  testimoni.forEach((isi) => {
    const card = document.createElement("div");
    card.className = "testi-card";
    card.textContent = isi;
    container.appendChild(card);
  });
}

function hitungTotal(harga, jumlah) {
  return harga * jumlah;
}

function hitungTotalBelanja() {
  const harga = parseFloat(document.getElementById("harga").value);
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const total = hitungTotal(harga, jumlah);

  document.getElementById("hasilTotal").textContent =
    `Total Belanja Anda: Rp ${total.toLocaleString()}`;

  return false;
}


