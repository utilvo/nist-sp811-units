/**
 * nist-sp811-units v1.0.0
 * Exact SI 2019 defining constants & NIST SP 811 / ISO 80000-1 / IEC 80000-13 / UCUM
 * dimensional unit conversion engine with 7-vector [L, M, T, I, Theta, N, J] validation.
 *
 * Interactive reference implementation: https://utilvo.com/unit-converter
 * License: MIT
 */

export const SI_DEFINING_CONSTANTS_2019 = Object.freeze({
  SPEED_OF_LIGHT_M_PER_S: 299792458,
  PLANCK_CONSTANT_J_S: 6.62607015e-34,
  ELEMENTARY_CHARGE_C: 1.602176634e-19,
  BOLTZMANN_CONSTANT_J_PER_K: 1.380649e-23,
  AVOGADRO_CONSTANT_PER_MOL: 6.02214076e23,
  CESIUM_HYPERFINE_HZ: 9192631770,
  LUMINOUS_EFFICACY_LM_PER_W: 683,
});

export const UNITS = Object.freeze({
  "m": {
    "id": "m",
    "symbol": "m",
    "name": "meter",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI 9th Ed. \u00a72.3.1"
  },
  "km": {
    "id": "km",
    "symbol": "km",
    "name": "kilometer",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1000.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "cm": {
    "id": "cm",
    "symbol": "cm",
    "name": "centimeter",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.01,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "mm": {
    "id": "mm",
    "symbol": "mm",
    "name": "millimeter",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.001,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "um": {
    "id": "um",
    "symbol": "um",
    "name": "micrometer",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1e-06,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "nm": {
    "id": "nm",
    "symbol": "nm",
    "name": "nanometer",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1e-09,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "in": {
    "id": "in",
    "symbol": "in",
    "name": "international inch",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.0254,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "ft": {
    "id": "ft",
    "symbol": "ft",
    "name": "international foot",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.3048,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "yd": {
    "id": "yd",
    "symbol": "yd",
    "name": "international yard",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.9144,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "mi": {
    "id": "mi",
    "symbol": "mi",
    "name": "international mile",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1609.344,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "nmi": {
    "id": "nmi",
    "symbol": "M",
    "name": "nautical mile",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1852.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "au": {
    "id": "au",
    "symbol": "au",
    "name": "astronomical unit",
    "category": "length",
    "dimension": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 149597870700.0,
    "toSiOffset": 0.0,
    "standard": "IAU 2012 B2 / BIPM SI Table 8 (exact)"
  },
  "m2": {
    "id": "m2",
    "symbol": "m2",
    "name": "square meter",
    "category": "area",
    "dimension": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "ha": {
    "id": "ha",
    "symbol": "ha",
    "name": "hectare",
    "category": "area",
    "dimension": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 10000.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "acre": {
    "id": "acre",
    "symbol": "ac",
    "name": "acre",
    "category": "area",
    "dimension": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 4046.8564224,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8"
  },
  "ft2": {
    "id": "ft2",
    "symbol": "ft2",
    "name": "square foot",
    "category": "area",
    "dimension": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.09290304,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "m3": {
    "id": "m3",
    "symbol": "m3",
    "name": "cubic meter",
    "category": "volume",
    "dimension": [
      3,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "L": {
    "id": "L",
    "symbol": "L",
    "name": "liter",
    "category": "volume",
    "dimension": [
      3,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.001,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "mL": {
    "id": "mL",
    "symbol": "mL",
    "name": "milliliter",
    "category": "volume",
    "dimension": [
      3,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1e-06,
    "toSiOffset": 0.0,
    "standard": "UCUM / ISO 80000-3"
  },
  "gal_us": {
    "id": "gal_us",
    "symbol": "gal",
    "name": "US liquid gallon",
    "category": "volume",
    "dimension": [
      3,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.003785411784,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact 231 in3)"
  },
  "fl_oz_us": {
    "id": "fl_oz_us",
    "symbol": "fl oz",
    "name": "US fluid ounce",
    "category": "volume",
    "dimension": [
      3,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 2.95735295625e-05,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "kg": {
    "id": "kg",
    "symbol": "kg",
    "name": "kilogram",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI 9th Ed. \u00a72.3.1"
  },
  "g": {
    "id": "g",
    "symbol": "g",
    "name": "gram",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.001,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "mg": {
    "id": "mg",
    "symbol": "mg",
    "name": "milligram",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1e-06,
    "toSiOffset": 0.0,
    "standard": "UCUM / ISO 80000-4"
  },
  "ug": {
    "id": "ug",
    "symbol": "ug",
    "name": "microgram",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1e-09,
    "toSiOffset": 0.0,
    "standard": "UCUM / ISO 80000-4"
  },
  "t": {
    "id": "t",
    "symbol": "t",
    "name": "metric ton (tonne)",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1000.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "lb": {
    "id": "lb",
    "symbol": "lb",
    "name": "avoirdupois pound",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.45359237,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "oz": {
    "id": "oz",
    "symbol": "oz",
    "name": "avoirdupois ounce",
    "category": "mass",
    "dimension": [
      0,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.028349523125,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "s": {
    "id": "s",
    "symbol": "s",
    "name": "second",
    "category": "time",
    "dimension": [
      0,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI 9th Ed. \u00a72.3.1"
  },
  "ms": {
    "id": "ms",
    "symbol": "ms",
    "name": "millisecond",
    "category": "time",
    "dimension": [
      0,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.001,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "min": {
    "id": "min",
    "symbol": "min",
    "name": "minute",
    "category": "time",
    "dimension": [
      0,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 60.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "h": {
    "id": "h",
    "symbol": "h",
    "name": "hour",
    "category": "time",
    "dimension": [
      0,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 3600.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "d": {
    "id": "d",
    "symbol": "d",
    "name": "day",
    "category": "time",
    "dimension": [
      0,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 86400.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8 (exact)"
  },
  "K": {
    "id": "K",
    "symbol": "K",
    "name": "kelvin",
    "category": "temperature",
    "dimension": [
      0,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "BIPM SI 9th Ed. \u00a72.3.1"
  },
  "degC": {
    "id": "degC",
    "symbol": "\u00b0C",
    "name": "degree Celsius",
    "category": "temperature",
    "dimension": [
      0,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 273.15,
    "standard": "ISO 80000-5 (exact offset)"
  },
  "degF": {
    "id": "degF",
    "symbol": "\u00b0F",
    "name": "degree Fahrenheit",
    "category": "temperature",
    "dimension": [
      0,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    "toSiScale": 0.5555555555555556,
    "toSiOffset": 255.3722222222222,
    "standard": "NIST SP 811 \u00a78.9"
  },
  "degR": {
    "id": "degR",
    "symbol": "\u00b0R",
    "name": "degree Rankine",
    "category": "temperature",
    "dimension": [
      0,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    "toSiScale": 0.5555555555555556,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8"
  },
  "Pa": {
    "id": "Pa",
    "symbol": "Pa",
    "name": "pascal",
    "category": "pressure",
    "dimension": [
      -1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "kPa": {
    "id": "kPa",
    "symbol": "kPa",
    "name": "kilopascal",
    "category": "pressure",
    "dimension": [
      -1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1000.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "bar": {
    "id": "bar",
    "symbol": "bar",
    "name": "bar",
    "category": "pressure",
    "dimension": [
      -1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 100000.0,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Table 5 (exact)"
  },
  "atm": {
    "id": "atm",
    "symbol": "atm",
    "name": "standard atmosphere",
    "category": "pressure",
    "dimension": [
      -1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 101325.0,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "psi": {
    "id": "psi",
    "symbol": "psi",
    "name": "pound-force per square inch",
    "category": "pressure",
    "dimension": [
      -1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 6894.757293168361,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8"
  },
  "mmHg": {
    "id": "mmHg",
    "symbol": "mmHg",
    "name": "millimeter of mercury",
    "category": "pressure",
    "dimension": [
      -1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 133.322387415,
    "toSiOffset": 0.0,
    "standard": "UCUM / NIST SP 811"
  },
  "J": {
    "id": "J",
    "symbol": "J",
    "name": "joule",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "kJ": {
    "id": "kJ",
    "symbol": "kJ",
    "name": "kilojoule",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1000.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "kWh": {
    "id": "kWh",
    "symbol": "kWh",
    "name": "kilowatt-hour",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 3600000.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-6 (exact)"
  },
  "cal_th": {
    "id": "cal_th",
    "symbol": "cal",
    "name": "thermochemical calorie",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 4.184,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "kcal_th": {
    "id": "kcal_th",
    "symbol": "kcal",
    "name": "thermochemical kilocalorie",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 4184.0,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "eV": {
    "id": "eV",
    "symbol": "eV",
    "name": "electronvolt",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.602176634e-19,
    "toSiOffset": 0.0,
    "standard": "BIPM SI 2019 exact elementary charge"
  },
  "BTU_IT": {
    "id": "BTU_IT",
    "symbol": "BTU",
    "name": "International Table British thermal unit",
    "category": "energy",
    "dimension": [
      2,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1055.05585262,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8"
  },
  "W": {
    "id": "W",
    "symbol": "W",
    "name": "watt",
    "category": "power",
    "dimension": [
      2,
      1,
      -3,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "kW": {
    "id": "kW",
    "symbol": "kW",
    "name": "kilowatt",
    "category": "power",
    "dimension": [
      2,
      1,
      -3,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1000.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "hp_mech": {
    "id": "hp_mech",
    "symbol": "hp",
    "name": "mechanical horsepower (550 ft\u00b7lbf/s)",
    "category": "power",
    "dimension": [
      2,
      1,
      -3,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 745.6998715822702,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8"
  },
  "N": {
    "id": "N",
    "symbol": "N",
    "name": "newton",
    "category": "force",
    "dimension": [
      1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-4"
  },
  "lbf": {
    "id": "lbf",
    "symbol": "lbf",
    "name": "pound-force",
    "category": "force",
    "dimension": [
      1,
      1,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 4.4482216152605,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "mps": {
    "id": "mps",
    "symbol": "m/s",
    "name": "meter per second",
    "category": "speed",
    "dimension": [
      1,
      0,
      -1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "kmh": {
    "id": "kmh",
    "symbol": "km/h",
    "name": "kilometer per hour",
    "category": "speed",
    "dimension": [
      1,
      0,
      -1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.2777777777777778,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-3"
  },
  "mph": {
    "id": "mph",
    "symbol": "mph",
    "name": "mile per hour",
    "category": "speed",
    "dimension": [
      1,
      0,
      -1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.44704,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Appendix B.8 (exact)"
  },
  "kn": {
    "id": "kn",
    "symbol": "kn",
    "name": "knot",
    "category": "speed",
    "dimension": [
      1,
      0,
      -1,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.5144444444444445,
    "toSiOffset": 0.0,
    "standard": "BIPM SI Table 8"
  },
  "B": {
    "id": "B",
    "symbol": "B",
    "name": "byte",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13"
  },
  "kB": {
    "id": "kB",
    "symbol": "kB",
    "name": "kilobyte (SI decimal)",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8000.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13"
  },
  "MB": {
    "id": "MB",
    "symbol": "MB",
    "name": "megabyte (SI decimal)",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8000000.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13"
  },
  "GB": {
    "id": "GB",
    "symbol": "GB",
    "name": "gigabyte (SI decimal)",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8000000000.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13"
  },
  "KiB": {
    "id": "KiB",
    "symbol": "KiB",
    "name": "kibibyte (IEC binary)",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8192.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13 (2^10 B)"
  },
  "MiB": {
    "id": "MiB",
    "symbol": "MiB",
    "name": "mebibyte (IEC binary)",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8388608.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13 (2^20 B)"
  },
  "GiB": {
    "id": "GiB",
    "symbol": "GiB",
    "name": "gibibyte (IEC binary)",
    "category": "information",
    "dimension": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 8589934592.0,
    "toSiOffset": 0.0,
    "standard": "IEC 80000-13 (2^30 B)"
  },
  "Gy": {
    "id": "Gy",
    "symbol": "Gy",
    "name": "gray",
    "category": "radiation_dose",
    "dimension": [
      2,
      0,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-10 / BIPM SI"
  },
  "rad_dose": {
    "id": "rad_dose",
    "symbol": "rad",
    "name": "rad (absorbed radiation dose)",
    "category": "radiation_dose",
    "dimension": [
      2,
      0,
      -2,
      0,
      0,
      0,
      0
    ],
    "toSiScale": 0.01,
    "toSiOffset": 0.0,
    "standard": "NIST SP 811 Table 9"
  },
  "mmol_L": {
    "id": "mmol_L",
    "symbol": "mmol/L",
    "name": "millimole per liter",
    "category": "molar_concentration",
    "dimension": [
      -3,
      0,
      0,
      0,
      0,
      1,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "UCUM Clinical Laboratory"
  },
  "mol_m3": {
    "id": "mol_m3",
    "symbol": "mol/m3",
    "name": "mole per cubic meter",
    "category": "molar_concentration",
    "dimension": [
      -3,
      0,
      0,
      0,
      0,
      1,
      0
    ],
    "toSiScale": 1.0,
    "toSiOffset": 0.0,
    "standard": "ISO 80000-9"
  }
});

export function areDimensionsCompatible(unitA, unitB) {
  const a = UNITS[unitA];
  const b = UNITS[unitB];
  if (!a || !b) return false;
  if (a.category === 'information' || b.category === 'information') {
    return a.category === b.category;
  }
  for (let i = 0; i < 7; i++) {
    if (a.dimension[i] !== b.dimension[i]) return false;
  }
  return true;
}

export function convertUnit(value, fromId, toId) {
  if (!Number.isFinite(value)) {
    throw new TypeError('convertUnit requires a finite numeric value');
  }
  const src = UNITS[fromId];
  const dst = UNITS[toId];
  if (!src) throw new RangeError(`Unknown source unit: ${fromId}`);
  if (!dst) throw new RangeError(`Unknown target unit: ${toId}`);
  if (!areDimensionsCompatible(fromId, toId)) {
    throw new Error(
      `Dimensional mismatch: cannot convert ${fromId} [${src.dimension.join(',')}] to ${toId} [${dst.dimension.join(',')}]`
    );
  }
  if (fromId === toId) return value;
  const siValue = value * src.toSiScale + src.toSiOffset;
  return (siValue - dst.toSiOffset) / dst.toSiScale;
}

/**
 * Converts clinical analyte concentration between molar (mmol/L) and mass (mg/dL)
 * given molecular weight in g/mol (e.g., D-glucose = 180.156 g/mol, creatinine = 113.12 g/mol).
 */
export function convertClinicalMolarToMgDl(mmolPerLiter, molecularWeightGPerMol) {
  if (molecularWeightGPerMol <= 0) throw new RangeError('molecularWeightGPerMol must be > 0');
  return mmolPerLiter * (molecularWeightGPerMol / 10.0);
}

export function convertClinicalMgDlToMmol(mgPerDl, molecularWeightGPerMol) {
  if (molecularWeightGPerMol <= 0) throw new RangeError('molecularWeightGPerMol must be > 0');
  return mgPerDl / (molecularWeightGPerMol / 10.0);
}
