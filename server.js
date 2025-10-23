//Rene Antonio Vasquez Torres - 00122224 .

const express = require('express');

const cuentasController = require('./controllers/cuentasController');


const app = express();
const PORT = 3130;


app.use(express.json());

app.get('/cuentas', cuentasController.handleCuentasRequest);

app.get('/cuenta/:id', cuentasController.getCuentaById);

app.get('/cuentasBalance', cuentasController.getCuentasBalance);


app.listen(PORT, () => {
    console.log(`Servidor de Backend corriendo en http://localhost:${PORT}`);
    console.log('¡Servidor listo! Presiona Ctrl+C para detener.');

});     