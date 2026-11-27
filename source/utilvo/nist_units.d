module utilvo.nist_units;

import std.exception : enforce;
import std.math : isFinite;

struct UnitSpec {
    string id;
    string category;
    int[7] dim;
    double toSiScale;
    double toSiOffset;
}

double convertUnit(double value, string fromId, string toId) @safe {
    enforce(isFinite(value), "Value must be finite");
    static immutable UnitSpec[string] table;
    return convertWithCatalog(value, fromId, toId);
}

double convertWithCatalog(double value, string fromId, string toId) @safe pure {
    immutable specs = [
        "m": UnitSpec("m", "length", [1,0,0,0,0,0,0], 1, 0),
        "km": UnitSpec("km", "length", [1,0,0,0,0,0,0], 1000, 0),
        "cm": UnitSpec("cm", "length", [1,0,0,0,0,0,0], 0.01, 0),
        "mm": UnitSpec("mm", "length", [1,0,0,0,0,0,0], 0.001, 0),
        "um": UnitSpec("um", "length", [1,0,0,0,0,0,0], 9.9999999999999995e-07, 0),
        "nm": UnitSpec("nm", "length", [1,0,0,0,0,0,0], 1.0000000000000001e-09, 0),
        "in": UnitSpec("in", "length", [1,0,0,0,0,0,0], 0.025399999999999999, 0),
        "ft": UnitSpec("ft", "length", [1,0,0,0,0,0,0], 0.30480000000000002, 0),
        "yd": UnitSpec("yd", "length", [1,0,0,0,0,0,0], 0.91439999999999999, 0),
        "mi": UnitSpec("mi", "length", [1,0,0,0,0,0,0], 1609.3440000000001, 0),
        "nmi": UnitSpec("nmi", "length", [1,0,0,0,0,0,0], 1852, 0),
        "au": UnitSpec("au", "length", [1,0,0,0,0,0,0], 149597870700, 0),
        "m2": UnitSpec("m2", "area", [2,0,0,0,0,0,0], 1, 0),
        "ha": UnitSpec("ha", "area", [2,0,0,0,0,0,0], 10000, 0),
        "acre": UnitSpec("acre", "area", [2,0,0,0,0,0,0], 4046.8564224000002, 0),
        "ft2": UnitSpec("ft2", "area", [2,0,0,0,0,0,0], 0.092903040000000006, 0),
        "m3": UnitSpec("m3", "volume", [3,0,0,0,0,0,0], 1, 0),
        "L": UnitSpec("L", "volume", [3,0,0,0,0,0,0], 0.001, 0),
        "mL": UnitSpec("mL", "volume", [3,0,0,0,0,0,0], 9.9999999999999995e-07, 0),
        "gal_us": UnitSpec("gal_us", "volume", [3,0,0,0,0,0,0], 0.0037854117840000001, 0),
        "fl_oz_us": UnitSpec("fl_oz_us", "volume", [3,0,0,0,0,0,0], 2.9573529562500001e-05, 0),
        "kg": UnitSpec("kg", "mass", [0,1,0,0,0,0,0], 1, 0),
        "g": UnitSpec("g", "mass", [0,1,0,0,0,0,0], 0.001, 0),
        "mg": UnitSpec("mg", "mass", [0,1,0,0,0,0,0], 9.9999999999999995e-07, 0),
        "ug": UnitSpec("ug", "mass", [0,1,0,0,0,0,0], 1.0000000000000001e-09, 0),
        "t": UnitSpec("t", "mass", [0,1,0,0,0,0,0], 1000, 0),
        "lb": UnitSpec("lb", "mass", [0,1,0,0,0,0,0], 0.45359237000000002, 0),
        "oz": UnitSpec("oz", "mass", [0,1,0,0,0,0,0], 0.028349523125000001, 0),
        "s": UnitSpec("s", "time", [0,0,1,0,0,0,0], 1, 0),
        "ms": UnitSpec("ms", "time", [0,0,1,0,0,0,0], 0.001, 0),
        "min": UnitSpec("min", "time", [0,0,1,0,0,0,0], 60, 0),
        "h": UnitSpec("h", "time", [0,0,1,0,0,0,0], 3600, 0),
        "d": UnitSpec("d", "time", [0,0,1,0,0,0,0], 86400, 0),
        "K": UnitSpec("K", "temperature", [0,0,0,0,1,0,0], 1, 0),
        "degC": UnitSpec("degC", "temperature", [0,0,0,0,1,0,0], 1, 273.14999999999998),
        "degF": UnitSpec("degF", "temperature", [0,0,0,0,1,0,0], 0.55555555555555558, 255.37222222222221),
        "degR": UnitSpec("degR", "temperature", [0,0,0,0,1,0,0], 0.55555555555555558, 0),
        "Pa": UnitSpec("Pa", "pressure", [-1,1,-2,0,0,0,0], 1, 0),
        "kPa": UnitSpec("kPa", "pressure", [-1,1,-2,0,0,0,0], 1000, 0),
        "bar": UnitSpec("bar", "pressure", [-1,1,-2,0,0,0,0], 100000, 0),
        "atm": UnitSpec("atm", "pressure", [-1,1,-2,0,0,0,0], 101325, 0),
        "psi": UnitSpec("psi", "pressure", [-1,1,-2,0,0,0,0], 6894.7572931683608, 0),
        "mmHg": UnitSpec("mmHg", "pressure", [-1,1,-2,0,0,0,0], 133.32238741500001, 0),
        "J": UnitSpec("J", "energy", [2,1,-2,0,0,0,0], 1, 0),
        "kJ": UnitSpec("kJ", "energy", [2,1,-2,0,0,0,0], 1000, 0),
        "kWh": UnitSpec("kWh", "energy", [2,1,-2,0,0,0,0], 3600000, 0),
        "cal_th": UnitSpec("cal_th", "energy", [2,1,-2,0,0,0,0], 4.1840000000000002, 0),
        "kcal_th": UnitSpec("kcal_th", "energy", [2,1,-2,0,0,0,0], 4184, 0),
        "eV": UnitSpec("eV", "energy", [2,1,-2,0,0,0,0], 1.6021766339999999e-19, 0),
        "BTU_IT": UnitSpec("BTU_IT", "energy", [2,1,-2,0,0,0,0], 1055.05585262, 0),
        "W": UnitSpec("W", "power", [2,1,-3,0,0,0,0], 1, 0),
        "kW": UnitSpec("kW", "power", [2,1,-3,0,0,0,0], 1000, 0),
        "hp_mech": UnitSpec("hp_mech", "power", [2,1,-3,0,0,0,0], 745.69987158227025, 0),
        "N": UnitSpec("N", "force", [1,1,-2,0,0,0,0], 1, 0),
        "lbf": UnitSpec("lbf", "force", [1,1,-2,0,0,0,0], 4.4482216152604996, 0),
        "mps": UnitSpec("mps", "speed", [1,0,-1,0,0,0,0], 1, 0),
        "kmh": UnitSpec("kmh", "speed", [1,0,-1,0,0,0,0], 0.27777777777777779, 0),
        "mph": UnitSpec("mph", "speed", [1,0,-1,0,0,0,0], 0.44703999999999999, 0),
        "kn": UnitSpec("kn", "speed", [1,0,-1,0,0,0,0], 0.51444444444444448, 0),
        "B": UnitSpec("B", "information", [0,0,0,0,0,0,0], 8, 0),
        "kB": UnitSpec("kB", "information", [0,0,0,0,0,0,0], 8000, 0),
        "MB": UnitSpec("MB", "information", [0,0,0,0,0,0,0], 8000000, 0),
        "GB": UnitSpec("GB", "information", [0,0,0,0,0,0,0], 8000000000, 0),
        "KiB": UnitSpec("KiB", "information", [0,0,0,0,0,0,0], 8192, 0),
        "MiB": UnitSpec("MiB", "information", [0,0,0,0,0,0,0], 8388608, 0),
        "GiB": UnitSpec("GiB", "information", [0,0,0,0,0,0,0], 8589934592, 0),
        "Gy": UnitSpec("Gy", "radiation_dose", [2,0,-2,0,0,0,0], 1, 0),
        "rad_dose": UnitSpec("rad_dose", "radiation_dose", [2,0,-2,0,0,0,0], 0.01, 0),
        "mmol_L": UnitSpec("mmol_L", "molar_concentration", [-3,0,0,0,0,1,0], 1, 0),
        "mol_m3": UnitSpec("mol_m3", "molar_concentration", [-3,0,0,0,0,1,0], 1, 0),
    ];
    const srcPtr = fromId in specs;
    const dstPtr = toId in specs;
    enforce(srcPtr !is null, "Unknown source unit: " ~ fromId);
    enforce(dstPtr !is null, "Unknown target unit: " ~ toId);
    if (srcPtr.category == "information" || dstPtr.category == "information") {
        enforce(srcPtr.category == dstPtr.category, "Incompatible information dimension");
    } else {
        enforce(srcPtr.dim == dstPtr.dim, "Incompatible SI dimension vector");
    }
    if (fromId == toId) return value;
    immutable double si = value * srcPtr.toSiScale + srcPtr.toSiOffset;
    return (si - dstPtr.toSiOffset) / dstPtr.toSiScale;
}
