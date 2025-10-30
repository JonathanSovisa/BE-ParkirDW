const dbPool = require('../config/database');

// === SCAN IN ===
const scanIn = async (noKendaraan, ID_Area) => {
  // 1️⃣ Cari mahasiswa berdasarkan noKendaraan
  const [mhsRows] = await dbPool.execute(
    `SELECT NIM FROM mahasiswa WHERE noKendaraan = ?`,
    [noKendaraan]
  );
  if (mhsRows.length === 0) throw new Error('Mahasiswa tidak ditemukan');

  const NIM = mhsRows[0].NIM;
  const ID_Scan = Date.now(); // generate manual ID unik

  // 2️⃣ Insert ke tabel scan
  await dbPool.execute(
    `INSERT INTO log_scan (NIM, ID_Area, waktuMasuk)
     VALUES (?, ?, NOW())`,
    [NIM, ID_Area]
  );

  // 3️⃣ Kurangi kapasitas area parkir
  await dbPool.execute(
    `UPDATE area_parkir
     SET kapasitasTersedia = kapasitasTersedia - 1
     WHERE ID_Area = ?`,
    [ID_Area]
  );

  return { ID_Scan, NIM, ID_Area, waktuMasuk: new Date() };
};



// === SCAN OUT ===
const scanOut = async (noKendaraan) => {
  // 1️⃣ Cari NIM
  const [mhsRows] = await dbPool.execute(
    `SELECT NIM FROM mahasiswa WHERE noKendaraan = ?`,
    [noKendaraan]
  );
  if (mhsRows.length === 0) throw new Error('Mahasiswa tidak ditemukan');

  const NIM = mhsRows[0].NIM;

  // 2️⃣ Cari scan terakhir mahasiswa yang belum keluar
  const [scanRows] = await dbPool.execute(
    `SELECT * FROM log_scan
     WHERE NIM = ? AND waktuKeluar IS NULL
     ORDER BY waktuMasuk DESC
     LIMIT 1`,
    [NIM]
  );

  if (scanRows.length === 0) throw new Error('Tidak ada data scan masuk yang aktif');

  const { ID_Scan, ID_Area } = scanRows[0];

  // 3️⃣ Update waktuKeluar
  await dbPool.execute(
    `UPDATE log_scan
     SET waktuKeluar = NOW()
     WHERE ID_Scan = ?`,
    [ID_Scan]
  );

  // 4️⃣ Tambahkan kembali kapasitas area parkir
  await dbPool.execute(
    `UPDATE area_parkir
     SET kapasitasTersedia = kapasitasTersedia + 1
     WHERE ID_Area = ?`,
    [ID_Area]
  );

  return { ID_Scan, ID_Area, waktuKeluar: new Date() };
};




// === GET ALL SCAN (Transaksi Masuk & Keluar) ===
const getAllScan = async () => {
  const [rows] = await dbPool.execute(
    `SELECT s.ID_Scan, s.NIM, m.nmMhs, m.noKendaraan, s.ID_Area, a.namaArea,
            s.waktuMasuk, s.waktuKeluar
     FROM log_scan s
     JOIN mahasiswa m ON s.NIM = m.NIM
     JOIN area_parkir a ON s.ID_Area = a.ID_Area
     ORDER BY s.waktuMasuk DESC`
  );

  // 🔹 Konversi waktu ke WIB (Asia/Jakarta)
  const formattedRows = rows.map(row => ({
    ...row,
    waktuMasuk: row.waktuMasuk
      ? new Date(row.waktuMasuk).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
      : null,
    waktuKeluar: row.waktuKeluar
      ? new Date(row.waktuKeluar).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
      : null
  }));

  return formattedRows;
};


module.exports = { 
    scanIn, 
    scanOut, 
    getAllScan,
};
