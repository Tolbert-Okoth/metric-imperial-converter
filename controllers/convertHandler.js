function ConvertHandler() {
  this.getNum = function (input) {
    // Extract number part and validate format
    let numRegex = /^[\d.\/]*$/;
    let numStr = input.match(/^[\d.\/]*/)[0];

    if (numStr === '') return 1; // Default to 1 if no number provided

    // Check for invalid characters
    if (!numRegex.test(numStr) || numStr.includes('..') || numStr.match(/\//g)?.length > 1) {
      return 'invalid number';
    }

    let num;
    if (numStr.includes('/')) {
      let [numerator, denominator] = numStr.split('/');
      numerator = parseFloat(numerator);
      denominator = parseFloat(denominator);
      if (isNaN(numerator) || isNaN(denominator) || denominator === 0) return 'invalid number';
      num = numerator / denominator;
    } else {
      num = parseFloat(numStr);
      if (isNaN(num)) return 'invalid number';
    }

    return num;
  };

  this.getUnit = function (input) {
    // Extract unit part and validate entire input
    let unitRegex = /[a-zA-Z]+$/;
    let unitMatch = input.match(unitRegex);

    if (!unitMatch || !input.match(/^[\d.\/]*[a-zA-Z]+$/)) return 'invalid unit';

    let unit = unitMatch[0].toLowerCase();
    const validUnits = ['gal', 'l', 'lbs', 'kg', 'mi', 'km'];
    if (!validUnits.includes(unit)) return 'invalid unit';

    return unit === 'l' ? 'L' : unit;
  };

  this.getReturnUnit = function (initUnit) {
    const unitMap = {
      gal: 'L',
      L: 'gal',
      lbs: 'kg',
      kg: 'lbs',
      mi: 'km',
      km: 'mi'
    };
    return unitMap[initUnit] || 'invalid unit';
  };

  this.spellOutUnit = function (unit, num = null) {
    const spellMap = {
      gal: num === 1 ? 'gallon' : 'gallons',
      L: num === 1 ? 'liter' : 'liters',
      lbs: num === 1 ? 'pound' : 'pounds',
      kg: num === 1 ? 'kilogram' : 'kilograms',
      mi: num === 1 ? 'mile' : 'miles',
      km: num === 1 ? 'kilometer' : 'kilometers'
    };
    return spellMap[unit] || 'invalid unit';
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      default:
        return 'invalid unit';
    }
    return parseFloat(result.toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit, initNum)} converts to ${returnNum} ${this.spellOutUnit(returnUnit, returnNum)}`;
  };
}

module.exports = ConvertHandler;