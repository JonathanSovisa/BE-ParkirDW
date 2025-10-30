const mahasiswaModels = require('../models/mahasiswa.js');

const getAllMahasiswa = async (req, res) => {
    try {
        const [data] = await mahasiswaModels.getAllMahasiswa();
        res.json({
            message: "GET all mahasiswa success",
            data: data
        })
    } catch (error) {
        res.status(500).json({
            message: 'Server Eror',
            serverMessage: error,
        })
    }
    
}

const createNewMahasiswa = async (req, res) => {

    const {body} = req;

    if(!body.NIM || !body.nmMhs || !body.jurusan || !body.noKendaraan || !body.password ){
        return res.status(400).json({
            message: 'Ada Value Yang Belum Terisi',
            data: null,
        })
    }

    try {
        await mahasiswaModels.createNewMahasiswa(body);

        // Tampilkan URL QR code di hasil respons
        const qrUrl = `${req.protocol}://${req.get('host')}/qr/${body.noKendaraan}.png`;

        res.status(201).json({
        message: "CREATE new mahasiswa success",
        data: body
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server Eror',
            serverMessage: error,
        })
    }
}

const updateMahasiswa = async (req, res) => {
    const {NIM} = req.params;
    const {body} = req;

    try {
        await mahasiswaModels.updateMahasiswa(body, NIM);

        res.json({
        message: 'UPDATE mahasiswa success',
        data: {
            NIM: NIM, 
            ...body
        }
    })

    } catch (error) {
        res.status(500).json({
            message: 'Server Eror',
            serverMessage: error,
        })
    }
}

const deleteMahasiswa = async (req, res) => {
    const {NIM} = req.params;
    try {
        await mahasiswaModels.deleteMahasiswa(NIM);

        res.json({
        message: 'DELETE mahasiswa success',
        data: null
    })

    } catch (error) {
        res.status(500).json({
            message: 'Server Eror',
            serverMessage: error,
        })
    }
    
}

module.exports = {
    getAllMahasiswa,
    createNewMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
}