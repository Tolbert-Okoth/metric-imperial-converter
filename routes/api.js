'use strict';

const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {
  let convertHandler = new ConvertHandler();

  app.route('/api/convert')
    .get((req, res) => {
      let input = req.query.input;
      let initNum = convertHandler.getNum(input);
      let initUnit = convertHandler.getUnit(input);

      // Check both invalid
      if (initNum === 'invalid number' && initUnit === 'invalid unit') {
        return res.status(200).send('invalid number and unit');
      }
      // Check invalid number
      if (initNum === 'invalid number') {
        return res.status(200).send('invalid number');
      }
      // Check invalid unit
      if (initUnit === 'invalid unit') {
        return res.status(200).send('invalid unit');
      }

      let returnNum = convertHandler.convert(initNum, initUnit);
      let returnUnit = convertHandler.getReturnUnit(initUnit);
      let string = convertHandler.getString(initNum, initUnit, returnNum, returnUnit);

      res.json({
        initNum: initNum,
        initUnit: initUnit,
        returnNum: returnNum,
        returnUnit: returnUnit,
        string: string
      });
    });
};
