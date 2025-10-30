const express = require('express');

const scanController = require('../controller/scan.js');

const router = express.Router();

// 🔹 GET semua transaksi scan
router.get('/', scanController.getAllScan);

// 🔹 Scan Masuk
router.post('/in', scanController.scanIn);

// 🔹 Scan Keluar
router.post('/out', scanController.scanOut);

module.exports = router;
