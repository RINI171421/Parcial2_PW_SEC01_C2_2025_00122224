//Rene Antonio Vasquez Torres - 00122224

const cuentas = require('../data/cuentas');

const cleanBalance = (balanceStr) => {

    return parseFloat(balanceStr.replace('$', ''));

};


exports.handleCuentasRequest = (req, res) => {

    const queryParam = req.query.queryParam; 

    if (queryParam) {

        let foundCuentas = cuentas.filter(cuenta =>
            cuenta._id === queryParam ||
            cuenta.client.toLowerCase().includes(queryParam.toLowerCase()) ||
            cuenta.gender.toLowerCase() === queryParam.toLowerCase()

        );

        if (foundCuentas.length === 1) {

            return res.json({
                finded: true,
                account: foundCuentas[0]

            });
        } else if (foundCuentas.length > 1) {

            return res.json({
                finded: true,
                data: foundCuentas

            });
        } else {

            return res.status(404).json({
                finded: false,
                data: []

            });
        }
    } else {

        const allCuentas = cuentas;
        return res.json({
            count: allCuentas.length, 
            data: allCuentas     

        });
    }
};


exports.getCuentaById = (req, res) => {

    const id = req.params.id;

    const cuentaEncontrada = cuentas.find(cuenta => cuenta._id === id);

    if (cuentaEncontrada) {

        res.json({
            finded: true,
            account: cuentaEncontrada

        });
    } else {

        res.status(404).json({
            finded: false,
            account: {}
        });
    }
};


exports.getCuentasBalance = (req, res) => {

    const cuentasActivas = cuentas.filter(cuenta => cuenta.isActive === true);

    if (cuentasActivas.length === 0) {

        return res.json({
            status: false,
            accountBalance: 0
        });

    }


    const totalBalance = cuentasActivas.reduce((sum, cuenta) => {

        return sum + cleanBalance(cuenta.balance);

    }, 0);


    res.json({

        status: true, 
        accountBalance: totalBalance

    });

};