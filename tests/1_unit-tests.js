const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function() {
  test('Whole number input', function() {
    assert.equal(convertHandler.getNum('32L'), 32);
  });

  test('Decimal number input', function() {
    assert.equal(convertHandler.getNum('3.2L'), 3.2);
  });

  test('Fractional input', function() {
    assert.equal(convertHandler.getNum('1/2L'), 0.5);
  });

  test('Fractional input with decimal', function() {
    assert.equal(convertHandler.getNum('5.4/3L'), 1.8);
  });

  test('Invalid input (double fraction)', function() {
    assert.equal(convertHandler.getNum('3/2/3L'), 'invalid number');
  });

  test('No numerical input', function() {
    assert.equal(convertHandler.getNum('L'), 1);
  });

  test('Valid unit input', function() {
    const units = ['gal', 'l', 'lbs', 'kg', 'mi', 'km', 'GAL', 'L', 'LBS', 'KG', 'MI', 'KM'];
    const expected = ['gal', 'L', 'lbs', 'kg', 'mi', 'km', 'gal', 'L', 'lbs', 'kg', 'mi', 'km'];
    units.forEach((u, i) => {
      assert.equal(convertHandler.getUnit(`32${u}`), expected[i]);
    });
  });

  test('Invalid unit input', function() {
    assert.equal(convertHandler.getUnit('32g'), 'invalid unit');
  });

  test('Return unit for each valid input', function() {
    const units = ['gal','L','mi','km','lbs','kg'];
    const expected = ['L','gal','km','mi','kg','lbs'];
    units.forEach((u, i) => {
      assert.equal(convertHandler.getReturnUnit(u), expected[i]);
    });
  });

  test('Spell out unit for each valid input', function() {
    const units = ['gal','L','mi','km','lbs','kg'];
    const expected = ['gallons','liters','miles','kilometers','pounds','kilograms'];
    units.forEach((u, i) => {
      assert.equal(convertHandler.spellOutUnit(u), expected[i]);
    });
  });

  test('Gal to L', function() {
    assert.approximately(convertHandler.convert(1, 'gal'), 3.78541, 0.00001);
  });

  test('L to Gal', function() {
    assert.approximately(convertHandler.convert(1, 'L'), 0.26417, 0.00001);
  });

  test('Mi to Km', function() {
    assert.approximately(convertHandler.convert(1, 'mi'), 1.60934, 0.00001);
  });

  test('Km to Mi', function() {
    assert.approximately(convertHandler.convert(1, 'km'), 0.62137, 0.00001);
  });

  test('Lbs to Kg', function() {
    assert.approximately(convertHandler.convert(1, 'lbs'), 0.45359, 0.00001);
  });

  test('Kg to Lbs', function() {
    assert.approximately(convertHandler.convert(1, 'kg'), 2.20462, 0.00001);
  });
});