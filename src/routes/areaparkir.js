const express = require('express');

const areaparkirController = require('../controller/areaparkir.js')

const router = express.Router();


//READ - GET
router.get('/', areaparkirController.getAllAreaParkir);

//CREATE - POST
router.post('/', areaparkirController.CreateAreaParkir);

//UPDATE - PATCH
router.patch('/:ID_Area',areaparkirController.updateAreaParkir);

//DELETE - DELETE
router.delete('/:ID_Area',areaparkirController.deleteAreaParkir);

module.exports = router;