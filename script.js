
"use strict";

// Array untuk menyimpan data peralatan
let peralatan = [];

const rupiah = angka =>
    "Rp " + Math.round(angka).toLocaleString("id-ID");

// Fungsi validasi dan tambah peralatan
function tambahAlat() {
    let nama = document.getElementById("nama").value.trim();
    let daya = Number(document.getElementById("daya").value);
    let jumlah = Number(document.getElementById("jumlah").value);
    let jam = Number(document.getElementById("jam").value);

    if (
        nama === "" ||
        !Number.isFinite(daya) || daya <= 0 ||
        !Number.isInteger(jumlah) || jumlah <= 0 ||
        !Number.isFinite(jam) || jam <= 0 || jam > 24
    ) {
        tampilPesan("Masukkan semua data dengan benar.", true);
        return;
    }

    peralatan.push({
        nama: nama,
        daya: daya,
        jumlah: jumlah,
        jam: jam
    });

    tampilkanData();

    document.getElementById("nama").value = "";
    document.getElementById("daya").value = "";
    document.getElementById("jumlah").value = 1;
    document.getElementById("jam").value = "";

    tampilPesan("Peralatan berhasil ditambahkan.");
}

// Pesan validasi
function tampilPesan(pesan, error = false) {
    let elemen = document.getElementById("pesan");
    elemen.textContent = pesan;
    elemen.style.color = error ? "#c53030" : "#26734d";
}

// Mencegah nama alat menyisipkan HTML
function aman(teks) {
    return teks.replace(/[&<>"']/g, karakter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[karakter]);
}

// Menampilkan daftar peralatan
function tampilkanData() {
    let tabel = document.getElementById("daftar");
    tabel.innerHTML = "";

    if (peralatan.length === 0) {
        tabel.innerHTML =
            '<tr><td colspan="5">Belum ada data peralatan.</td></tr>';
    }

    // Perulangan untuk menampilkan data
    peralatan.forEach((alat, index) => {
        let baris = document.createElement("tr");

        let nama = document.createElement("td");
        nama.textContent = alat.nama;

        let daya = document.createElement("td");
        daya.textContent = alat.daya + " W";

        let jumlah = document.createElement("td");
        jumlah.textContent = alat.jumlah;

        let jam = document.createElement("td");
        jam.textContent = alat.jam;

        let aksi = document.createElement("td");
        let tombol = document.createElement("button");

        tombol.textContent = "Hapus";
        tombol.className = "delete-btn";
        tombol.addEventListener("click", () => hapusAlat(index));

        aksi.appendChild(tombol);

        baris.append(nama, daya, jumlah, jam, aksi);
        tabel.appendChild(baris);
    });

    document.getElementById("jumlahData").textContent =
        peralatan.length + " peralatan";

    document.getElementById("totalAlat").textContent =
        peralatan.length;
}

// Menghapus satu peralatan
function hapusAlat(index) {
    peralatan.splice(index, 1);
    tampilkanData();
    resetHasil();
}

// Menghapus seluruh data
function hapusSemua() {
    peralatan = [];
    tampilkanData();
    resetHasil();
    tampilPesan("Semua data telah dihapus.");
}

// Mengatur dashboard kembali
function resetHasil() {
    document.getElementById("totalKwh").textContent = "0 kWh";
    document.getElementById("totalBiaya").textContent = "Rp 0";
    document.getElementById("kategori").textContent = "-";
    document.getElementById("hasil").innerHTML =
        '<div class="empty-result">Hasil perhitungan akan muncul setelah kamu menghitung pengeluaran.</div>';
}

// Mengisi contoh peralatan
function isiContoh() {
    peralatan = [
        { nama: "Lampu LED", daya: 10, jumlah: 5, jam: 8 },
        { nama: "Kipas Angin", daya: 50, jumlah: 2, jam: 10 },
        { nama: "Televisi", daya: 80, jumlah: 1, jam: 5 },
        { nama: "Kulkas", daya: 120, jumlah: 1, jam: 24 }
    ];

    tampilkanData();
    tampilPesan("Contoh peralatan berhasil dimasukkan.");
    hitungBiaya();
}

// Fungsi utama perhitungan
function hitungBiaya() {
    let tarif = Number(document.getElementById("tarif").value);
    let hari = Number(document.getElementById("hari").value);

    if (!Number.isFinite(tarif) || tarif <= 0) {
        alert("Tarif listrik harus lebih dari 0.");
        return;
    }

    if (!Number.isInteger(hari) || hari < 1 || hari > 31) {
        alert("Jumlah hari harus antara 1 sampai 31.");
        return;
    }

    if (peralatan.length === 0) {
        alert("Tambahkan peralatan listrik terlebih dahulu.");
        return;
    }

    let totalKwh = 0;
    let totalBiaya = 0;
    let terbesar = null;
    let rincian = [];

    // Perulangan perhitungan setiap peralatan
    for (let alat of peralatan) {
        let kwh =
            (alat.daya * alat.jumlah * alat.jam * hari) / 1000;

        let biaya = kwh * tarif;

        totalKwh += kwh;
        totalBiaya += biaya;

        rincian.push({
            nama: alat.nama,
            kwh: kwh,
            biaya: biaya
        });

        if (terbesar === null || kwh > terbesar.kwh) {
            terbesar = {
                nama: alat.nama,
                kwh: kwh
            };
        }
    }

    // Percabangan kategori biaya
    let kategori;
    let saran;

    if (totalBiaya < 100000) {
        kategori = "Rendah";
        saran = "Pertahankan kebiasaan hemat energi.";
    } else if (totalBiaya < 300000) {
        kategori = "Menengah";
        saran = "Kurangi penggunaan peralatan yang tidak diperlukan.";
    } else {
        kategori = "Tinggi";
        saran = "Evaluasi pemakaian peralatan berdaya besar.";
    }

    // Mengurutkan peralatan dari paling boros
    rincian.sort((a, b) => b.kwh - a.kwh);

    // Memperbarui kartu dashboard
    document.getElementById("totalKwh").textContent =
        totalKwh.toFixed(2) + " kWh";

    document.getElementById("totalBiaya").textContent =
        rupiah(totalBiaya);

    document.getElementById("totalAlat").textContent =
        peralatan.length;

    document.getElementById("kategori").textContent =
        kategori;

    // Membuat tabel hasil
    let baris = rincian.map(item => `
        <tr>
            <td>${aman(item.nama)}</td>
            <td>${item.kwh.toFixed(2)} kWh</td>
            <td>${rupiah(item.biaya)}</td>
        </tr>
    `).join("");

    // Menampilkan analisis
    document.getElementById("hasil").innerHTML = `
        <div class="result-box">
            <h4>Ringkasan Perhitungan</h4>

            <p>Total energi:
                <strong>${totalKwh.toFixed(2)} kWh</strong>
            </p>

            <p>Total perkiraan biaya:
                <strong>${rupiah(totalBiaya)}</strong>
            </p>

            <p>Kategori pengeluaran:
                <strong>${kategori}</strong>
            </p>

            <p>Peralatan paling boros:
                <strong>${aman(terbesar.nama)}</strong>
                (${terbesar.kwh.toFixed(2)} kWh)
            </p>

            <p>Rekomendasi:
                <strong>${saran}</strong>
            </p>

            <h4 class="result-table">Rincian Penggunaan Listrik</h4>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Peralatan</th>
                            <th>Energi</th>
                            <th>Biaya</th>
                        </tr>
                    </thead>
                    <tbody>${baris}</tbody>
                </table>
            </div>

            <p style="margin-top:15px;color:#718096;font-size:11px">
                Hasil merupakan estimasi berdasarkan daya dan waktu pemakaian
                yang dimasukkan. Tagihan sebenarnya dapat berbeda.
            </p>
        </div>
    `;
}

// Menampilkan data awal
tampilkanData();
