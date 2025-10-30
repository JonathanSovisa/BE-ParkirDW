const dbPool = require('../config/database');

const getAllAreaParkir = () => {
    const SQLQuery = 'SELECT * FROM area_parkir';
    
    return dbPool.execute(SQLQuery);
}

const CreateAreaParkir = (body) => {
    const SQLQuery = `INSERT INTO area_parkir (ID_Area, namaArea, kapasitasTotal, kapasitasTersedia) 
                      VALUES ('${body.ID_Area}', '${body.namaArea}', '${body.kapasitasTotal}', '${body.kapasitasTersedia}')`;
            
    return dbPool.execute(SQLQuery);
    
}

const updateAreaParkir = (body, ID_Area) => {
    const SQLQuery = `UPDATE area_parkir 
                      SET namaArea='${body.namaArea}', kapasitasTotal='${body.kapasitasTotal}', kapasitasTersedia='${body.kapasitasTersedia}' 
                      WHERE ID_Area='${ID_Area}'`
    return dbPool.execute(SQLQuery);

}


const deleteAreaParkir = (ID_Area) => {
    const SQLQuery = `DELETE FROM area_parkir WHERE ID_Area='${ID_Area}'`;
    return dbPool.execute(SQLQuery);
}


module.exports = {
    getAllAreaParkir,
    CreateAreaParkir,
    updateAreaParkir,
    deleteAreaParkir,
}