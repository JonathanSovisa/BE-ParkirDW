const dbPool = require('../config/database');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');


const getAllMahasiswa = () => {
    const SQLQuery = 'SELECT * FROM mahasiswa';
    
    return dbPool.execute(SQLQuery);
}

const createNewMahasiswa = async (body) => {
    try {
        // === Generate QR code otomatis dari noKendaraan ===
        const qrText = body.noKendaraan;
        const safeFileName = qrText.replace(/\s+/g, '_'); // Ganti spasi dengan underscore
        const qrFileName = `${safeFileName}.png`;
        const qrDir = path.join(__dirname, '../public/qr');
        const qrFilePath = path.join(qrDir, qrFileName);

        // Pastikan folder /public/qr sudah ada
        if (!fs.existsSync(qrDir)) {
            fs.mkdirSync(qrDir, { recursive: true });
        }

        // Buat file QR code
        await QRCode.toFile(qrFilePath, qrText);

        // === Simpan ke database (dengan path QR code) ===
        const qrUrlPath = `/qr/${qrFileName}`;
        const SQLQuery = `INSERT INTO mahasiswa (NIM, nmMhs, jurusan, noKendaraan, password, qrPath) 
                          VALUES ('${body.NIM}', '${body.nmMhs}', '${body.jurusan}', '${body.noKendaraan}', '${body.password}', '${qrUrlPath}')`;
        
        return dbPool.execute(SQLQuery);

    } catch (error) {
        console.error('Error generating QR code:', error);
        throw error;
    }
}


const updateMahasiswa = (body, NIM) => {
    const SQLQuery = `UPDATE mahasiswa 
                      SET nmMhs='${body.nmMhs}', jurusan='${body.jurusan}', noKendaraan='${body.noKendaraan}', password='${body.password}' 
                      WHERE NIM=${body.NIM}`
    return dbPool.execute(SQLQuery);

}

const deleteMahasiswa = (NIM) => {
    const SQLQuery = `DELETE FROM mahasiswa WHERE NIM=${NIM}`;
    return dbPool.execute(SQLQuery);
}

module.exports = {
    getAllMahasiswa,
    createNewMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
}