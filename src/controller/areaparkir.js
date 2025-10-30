const areaparkirModels = require('../models/areaparkir.js');

const getAllAreaParkir = async (req, res) => {
    try {
        const [data] = await areaparkirModels.getAllAreaParkir();
        res.json({
            message: "GET all Area Parkir success",
            data: data
        })
    } catch (error) {
        res.status(500).json({
            message: 'Server Eror',
            serverMessage: error,
        })
    }
    
}

const CreateAreaParkir = async (req, res) => {
    try {
        const body = req.body;
        await areaparkirModels.CreateAreaParkir(body);

        res.json({
            message: "CREATE area parkir success",
            data: {
                ID_Area: body.ID_Area,
                namaArea: body.namaArea,
                kapasitasTotal: body.kapasitasTotal,
                kapasitasTersedia: body.kapasitasTersedia
            }
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            serverMessage: error,
        });
    }
}


const updateAreaParkir = async (req, res) => {
    const {ID_Area} = req.params;
    const {body} = req;

    try {
        await areaparkirModels.updateAreaParkir(body, ID_Area);

        res.json({
        message: 'UPDATE area parkir success',
        data: {
            ID_Area: ID_Area, 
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



const deleteAreaParkir = async (req, res) => {
    const {ID_Area} = req.params;
    try {
        await areaparkirModels.deleteAreaParkir(ID_Area);

        res.json({
        message: 'DELETE Area Parkir success',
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
    getAllAreaParkir,
    CreateAreaParkir,
    updateAreaParkir,
    deleteAreaParkir,
}