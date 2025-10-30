require('dotenv').config()
const path = require('path');
const PORT = process.env.PORT || 5000;
const express = require('express');



//Routes
const mahasiswaRoutes = require('./routes/mahasiswa.js');
const areaparkirRoutes = require('./routes/areaparkir.js')
const scanRoutes = require('./routes/scan.js');

const app = express();

// Middleware
const middlewareLogRequest = require('./middleware/logs.js');

// Middleware
app.use(middlewareLogRequest);
app.use(express.json());

app.use('/qr', express.static(path.join(__dirname, 'public/qr')));


// Routing
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/areaparkir', areaparkirRoutes);
app.use('/scan', scanRoutes); 


// Running di PORT 4000
app.listen(PORT, () => {
    console.log(`Server berhasil running di  http://localhost:${PORT}`);
});


