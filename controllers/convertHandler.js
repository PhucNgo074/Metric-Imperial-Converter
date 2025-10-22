function ConvertHandler() {
  
  this.getNum = function(input) {
    let result;
    if (!input) return 'invalid number';
    // find index of first letter
    const idx = input.search(/[a-zA-Z]/);
    let numStr = idx === -1 ? input.trim() : input.slice(0, idx).trim();
    if (numStr === '') return 1;
    // remove whitespace inside number (e.g. "1 / 2")
    numStr = numStr.replace(/\s+/g, '');
    // handle fraction
    if (numStr.includes('/')) {
      const parts = numStr.split('/');
      if (parts.length !== 2) return 'invalid number';
      const num = parseFloat(parts[0]);
      const den = parseFloat(parts[1]);
      if (isNaN(num) || isNaN(den) || den === 0) return 'invalid number';
      result = num / den;
    } else {
      const val = parseFloat(numStr);
      if (isNaN(val)) return 'invalid number';
      result = val;
    }
    return result;
  };
  
  this.getUnit = function(input) {
    let result;
    if (!input) return 'invalid unit';
    const idx = input.search(/[a-zA-Z]/);
    const unitPart = idx === -1 ? '' : input.slice(idx).trim();
    const match = unitPart.match(/^[a-zA-Z]+/);
    if (!match) return 'invalid unit';
    const raw = match[0];
    const u = raw.toLowerCase();
    switch(u){
      case 'gal': result = 'gal'; break;
      case 'l': result = 'L'; break;
      case 'mi': result = 'mi'; break;
      case 'km': result = 'km'; break;
      case 'lbs': result = 'lbs'; break;
      case 'kg': result = 'kg'; break;
      default: result = 'invalid unit';
    }
    return result;
  };
  
  this.getReturnUnit = function(initUnit) {
    let result;
    if (!initUnit) return 'invalid unit';
    switch(initUnit){
      case 'gal': result = 'L'; break;
      case 'L': result = 'gal'; break;
      case 'mi': result = 'km'; break;
      case 'km': result = 'mi'; break;
      case 'lbs': result = 'kg'; break;
      case 'kg': result = 'lbs'; break;
      default: result = 'invalid unit';
    }
    return result;
  };

  this.spellOutUnit = function(unit) {
    let result;
    if (!unit) return null;
    switch(unit){
      case 'gal': result = 'gallons'; break;
      case 'L': result = 'liters'; break;
      case 'mi': result = 'miles'; break;
      case 'km': result = 'kilometers'; break;
      case 'lbs': result = 'pounds'; break;
      case 'kg': result = 'kilograms'; break;
      default: result = null;
    }
    return result;
  };
  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;
    if (typeof initNum !== 'number' || isNaN(initNum)) return NaN;
    switch(initUnit){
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
        result = NaN;
    }
    // round to 5 decimal places
    return parseFloat(result.toFixed(5));
  };
  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    let result;
    const initUnitSpelled = this.spellOutUnit(initUnit);
    const returnUnitSpelled = this.spellOutUnit(returnUnit);
    result = `${initNum} ${initUnitSpelled} converts to ${returnNum} ${returnUnitSpelled}`;
    return result;
  };
  
}

module.exports = ConvertHandler;
