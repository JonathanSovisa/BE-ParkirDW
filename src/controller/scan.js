const scanModels = require('../models/scan.js');

// === SCAN IN ===
const scanIn = async (req, res) => {
  const { noKendaraan, ID_Area } = req.body;

  try {
    const result = await scanModels.scanIn(noKendaraan, ID_Area);

    res.json({
      message: 'SCAN IN berhasil',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      serverMessage: error,
    });
  }
};

// === SCAN OUT ===
const scanOut = async (req, res) => {
  const { noKendaraan } = req.body;

  try {
    const result = await scanModels.scanOut(noKendaraan);

    res.json({
      message: 'SCAN OUT berhasil',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      serverMessage: error,
    });
  }
};



// === GET ALL SCAN ===
const getAllScan = async (req, res) => {
  try {
    const result = await scanModels.getAllScan();
    res.json({
      message: 'Berhasil ambil semua data transaksi scan',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      serverMessage: error.message,
    });
  }
};

module.exports = { 
  scanIn, 
  scanOut, 
  getAllScan, 
};
