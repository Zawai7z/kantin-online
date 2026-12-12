// Perhitungan harga di BROWSER, untuk ditampilkan ke pembeli sebelum memesan.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const DISKON_MAKS = 10000; // batas maksimal diskon per pesanan
const PAJAK_PERSEN = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan

// keranjang: [{ id, nama, harga, jumlah }], mahasiswa: boolean
function hitungRincianBrowser(keranjang, mahasiswa = false) {
  if (keranjang.length === 0) {
    return { subtotal: 0, diskon: 0, pajak: 0, biaya_layanan: 0, total: 0 };
  }

  const subtotal = keranjang.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
  const diskon = mahasiswa
    ? Math.min(Math.floor(subtotal / 10), DISKON_MAKS)
    : 0;
  const setelahDiskon = subtotal - diskon;
  const pajak = Math.round(setelahDiskon * PAJAK_PERSEN);
  const total = setelahDiskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}
