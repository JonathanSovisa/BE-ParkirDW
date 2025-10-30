const express = require('express');

const mahasiswaController = require('../controller/mahasiswa.js')

const router = express.Router();

//CREATE - POST
router.post('/', mahasiswaController.createNewMahasiswa);

//READ - GET
router.get('/', mahasiswaController.getAllMahasiswa);

//UPDATE - PATCH
router.patch('/:NIM',mahasiswaController.updateMahasiswa);

//DELETE - DELETE
router.delete('/:NIM',mahasiswaController.deleteMahasiswa);

module.exports = router;