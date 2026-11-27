package io.github.utilvo.units;

import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Exact NIST SP 811, BIPM SI Brochure (9th Ed.), ISO 80000-1, IEC 80000-13, and UCUM
 * unit conversion engine with 7-dimensional SI exponent verification.
 *
 * <p>Interactive browser reference implementation:
 * <a href="https://utilvo.com/unit-converter">https://utilvo.com/unit-converter</a></p>
 */
public final class NistSp811Units {

    public static final double SPEED_OF_LIGHT_M_PER_S = 299792458.0;
    public static final double PLANCK_CONSTANT_J_S = 6.62607015e-34;
    public static final double ELEMENTARY_CHARGE_C = 1.602176634e-19;
    public static final double BOLTZMANN_CONSTANT_J_PER_K = 1.380649e-23;
    public static final double AVOGADRO_CONSTANT_PER_MOL = 6.02214076e23;

    public static final class UnitDef {
        public final String id;
        public final String symbol;
        public final String category;
        private final int[] dimension;
        public final double toSiScale;
        public final double toSiOffset;

        UnitDef(String id, String symbol, String category, int[] dimension, double toSiScale, double toSiOffset) {
            this.id = id;
            this.symbol = symbol;
            this.category = category;
            this.dimension = dimension.clone();
            this.toSiScale = toSiScale;
            this.toSiOffset = toSiOffset;
        }

        public int[] dimension() {
            return dimension.clone();
        }
    }

    private static final Map<String, UnitDef> REGISTRY;

    static {
        Map<String, UnitDef> m = new LinkedHashMap<>();
        putUnit(m, "m", "m", "length", new int[]{1,0,0,0,0,0,0}, 1d, 0d);
        putUnit(m, "km", "km", "length", new int[]{1,0,0,0,0,0,0}, 1000d, 0d);
        putUnit(m, "cm", "cm", "length", new int[]{1,0,0,0,0,0,0}, 0.01d, 0d);
        putUnit(m, "mm", "mm", "length", new int[]{1,0,0,0,0,0,0}, 0.001d, 0d);
        putUnit(m, "um", "um", "length", new int[]{1,0,0,0,0,0,0}, 9.9999999999999995e-07d, 0d);
        putUnit(m, "nm", "nm", "length", new int[]{1,0,0,0,0,0,0}, 1.0000000000000001e-09d, 0d);
        putUnit(m, "in", "in", "length", new int[]{1,0,0,0,0,0,0}, 0.025399999999999999d, 0d);
        putUnit(m, "ft", "ft", "length", new int[]{1,0,0,0,0,0,0}, 0.30480000000000002d, 0d);
        putUnit(m, "yd", "yd", "length", new int[]{1,0,0,0,0,0,0}, 0.91439999999999999d, 0d);
        putUnit(m, "mi", "mi", "length", new int[]{1,0,0,0,0,0,0}, 1609.3440000000001d, 0d);
        putUnit(m, "nmi", "M", "length", new int[]{1,0,0,0,0,0,0}, 1852d, 0d);
        putUnit(m, "au", "au", "length", new int[]{1,0,0,0,0,0,0}, 149597870700d, 0d);
        putUnit(m, "m2", "m2", "area", new int[]{2,0,0,0,0,0,0}, 1d, 0d);
        putUnit(m, "ha", "ha", "area", new int[]{2,0,0,0,0,0,0}, 10000d, 0d);
        putUnit(m, "acre", "ac", "area", new int[]{2,0,0,0,0,0,0}, 4046.8564224000002d, 0d);
        putUnit(m, "ft2", "ft2", "area", new int[]{2,0,0,0,0,0,0}, 0.092903040000000006d, 0d);
        putUnit(m, "m3", "m3", "volume", new int[]{3,0,0,0,0,0,0}, 1d, 0d);
        putUnit(m, "L", "L", "volume", new int[]{3,0,0,0,0,0,0}, 0.001d, 0d);
        putUnit(m, "mL", "mL", "volume", new int[]{3,0,0,0,0,0,0}, 9.9999999999999995e-07d, 0d);
        putUnit(m, "gal_us", "gal", "volume", new int[]{3,0,0,0,0,0,0}, 0.0037854117840000001d, 0d);
        putUnit(m, "fl_oz_us", "fl oz", "volume", new int[]{3,0,0,0,0,0,0}, 2.9573529562500001e-05d, 0d);
        putUnit(m, "kg", "kg", "mass", new int[]{0,1,0,0,0,0,0}, 1d, 0d);
        putUnit(m, "g", "g", "mass", new int[]{0,1,0,0,0,0,0}, 0.001d, 0d);
        putUnit(m, "mg", "mg", "mass", new int[]{0,1,0,0,0,0,0}, 9.9999999999999995e-07d, 0d);
        putUnit(m, "ug", "ug", "mass", new int[]{0,1,0,0,0,0,0}, 1.0000000000000001e-09d, 0d);
        putUnit(m, "t", "t", "mass", new int[]{0,1,0,0,0,0,0}, 1000d, 0d);
        putUnit(m, "lb", "lb", "mass", new int[]{0,1,0,0,0,0,0}, 0.45359237000000002d, 0d);
        putUnit(m, "oz", "oz", "mass", new int[]{0,1,0,0,0,0,0}, 0.028349523125000001d, 0d);
        putUnit(m, "s", "s", "time", new int[]{0,0,1,0,0,0,0}, 1d, 0d);
        putUnit(m, "ms", "ms", "time", new int[]{0,0,1,0,0,0,0}, 0.001d, 0d);
        putUnit(m, "min", "min", "time", new int[]{0,0,1,0,0,0,0}, 60d, 0d);
        putUnit(m, "h", "h", "time", new int[]{0,0,1,0,0,0,0}, 3600d, 0d);
        putUnit(m, "d", "d", "time", new int[]{0,0,1,0,0,0,0}, 86400d, 0d);
        putUnit(m, "K", "K", "temperature", new int[]{0,0,0,0,1,0,0}, 1d, 0d);
        putUnit(m, "degC", "°C", "temperature", new int[]{0,0,0,0,1,0,0}, 1d, 273.14999999999998d);
        putUnit(m, "degF", "°F", "temperature", new int[]{0,0,0,0,1,0,0}, 0.55555555555555558d, 255.37222222222221d);
        putUnit(m, "degR", "°R", "temperature", new int[]{0,0,0,0,1,0,0}, 0.55555555555555558d, 0d);
        putUnit(m, "Pa", "Pa", "pressure", new int[]{-1,1,-2,0,0,0,0}, 1d, 0d);
        putUnit(m, "kPa", "kPa", "pressure", new int[]{-1,1,-2,0,0,0,0}, 1000d, 0d);
        putUnit(m, "bar", "bar", "pressure", new int[]{-1,1,-2,0,0,0,0}, 100000d, 0d);
        putUnit(m, "atm", "atm", "pressure", new int[]{-1,1,-2,0,0,0,0}, 101325d, 0d);
        putUnit(m, "psi", "psi", "pressure", new int[]{-1,1,-2,0,0,0,0}, 6894.7572931683608d, 0d);
        putUnit(m, "mmHg", "mmHg", "pressure", new int[]{-1,1,-2,0,0,0,0}, 133.32238741500001d, 0d);
        putUnit(m, "J", "J", "energy", new int[]{2,1,-2,0,0,0,0}, 1d, 0d);
        putUnit(m, "kJ", "kJ", "energy", new int[]{2,1,-2,0,0,0,0}, 1000d, 0d);
        putUnit(m, "kWh", "kWh", "energy", new int[]{2,1,-2,0,0,0,0}, 3600000d, 0d);
        putUnit(m, "cal_th", "cal", "energy", new int[]{2,1,-2,0,0,0,0}, 4.1840000000000002d, 0d);
        putUnit(m, "kcal_th", "kcal", "energy", new int[]{2,1,-2,0,0,0,0}, 4184d, 0d);
        putUnit(m, "eV", "eV", "energy", new int[]{2,1,-2,0,0,0,0}, 1.6021766339999999e-19d, 0d);
        putUnit(m, "BTU_IT", "BTU", "energy", new int[]{2,1,-2,0,0,0,0}, 1055.05585262d, 0d);
        putUnit(m, "W", "W", "power", new int[]{2,1,-3,0,0,0,0}, 1d, 0d);
        putUnit(m, "kW", "kW", "power", new int[]{2,1,-3,0,0,0,0}, 1000d, 0d);
        putUnit(m, "hp_mech", "hp", "power", new int[]{2,1,-3,0,0,0,0}, 745.69987158227025d, 0d);
        putUnit(m, "N", "N", "force", new int[]{1,1,-2,0,0,0,0}, 1d, 0d);
        putUnit(m, "lbf", "lbf", "force", new int[]{1,1,-2,0,0,0,0}, 4.4482216152604996d, 0d);
        putUnit(m, "mps", "m/s", "speed", new int[]{1,0,-1,0,0,0,0}, 1d, 0d);
        putUnit(m, "kmh", "km/h", "speed", new int[]{1,0,-1,0,0,0,0}, 0.27777777777777779d, 0d);
        putUnit(m, "mph", "mph", "speed", new int[]{1,0,-1,0,0,0,0}, 0.44703999999999999d, 0d);
        putUnit(m, "kn", "kn", "speed", new int[]{1,0,-1,0,0,0,0}, 0.51444444444444448d, 0d);
        putUnit(m, "B", "B", "information", new int[]{0,0,0,0,0,0,0}, 8d, 0d);
        putUnit(m, "kB", "kB", "information", new int[]{0,0,0,0,0,0,0}, 8000d, 0d);
        putUnit(m, "MB", "MB", "information", new int[]{0,0,0,0,0,0,0}, 8000000d, 0d);
        putUnit(m, "GB", "GB", "information", new int[]{0,0,0,0,0,0,0}, 8000000000d, 0d);
        putUnit(m, "KiB", "KiB", "information", new int[]{0,0,0,0,0,0,0}, 8192d, 0d);
        putUnit(m, "MiB", "MiB", "information", new int[]{0,0,0,0,0,0,0}, 8388608d, 0d);
        putUnit(m, "GiB", "GiB", "information", new int[]{0,0,0,0,0,0,0}, 8589934592d, 0d);
        putUnit(m, "Gy", "Gy", "radiation_dose", new int[]{2,0,-2,0,0,0,0}, 1d, 0d);
        putUnit(m, "rad_dose", "rad", "radiation_dose", new int[]{2,0,-2,0,0,0,0}, 0.01d, 0d);
        putUnit(m, "mmol_L", "mmol/L", "molar_concentration", new int[]{-3,0,0,0,0,1,0}, 1d, 0d);
        putUnit(m, "mol_m3", "mol/m3", "molar_concentration", new int[]{-3,0,0,0,0,1,0}, 1d, 0d);
        REGISTRY = Collections.unmodifiableMap(m);
    }

    private static void putUnit(Map<String, UnitDef> m, String id, String sym, String cat, int[] dim, double scale, double offset) {
        m.put(id, new UnitDef(id, sym, cat, dim, scale, offset));
    }

    private NistSp811Units() {}

    public static Map<String, UnitDef> units() {
        return REGISTRY;
    }

    public static boolean areCompatible(String fromId, String toId) {
        UnitDef a = REGISTRY.get(fromId);
        UnitDef b = REGISTRY.get(toId);
        if (a == null || b == null) return false;
        if ("information".equals(a.category) || "information".equals(b.category)) {
            return a.category.equals(b.category);
        }
        return Arrays.equals(a.dimension, b.dimension);
    }

    public static double convert(double value, String fromId, String toId) {
        if (!Double.isFinite(value)) {
            throw new IllegalArgumentException("Value must be finite");
        }
        UnitDef src = REGISTRY.get(fromId);
        UnitDef dst = REGISTRY.get(toId);
        if (src == null) throw new IllegalArgumentException("Unknown source unit: " + fromId);
        if (dst == null) throw new IllegalArgumentException("Unknown target unit: " + toId);
        if (!areCompatible(fromId, toId)) {
            throw new IllegalArgumentException("Incompatible SI dimensions: " + fromId + " -> " + toId);
        }
        if (fromId.equals(toId)) return value;
        double si = value * src.toSiScale + src.toSiOffset;
        return (si - dst.toSiOffset) / dst.toSiScale;
    }

    public static double convertClinicalMolarToMgDl(double mmolPerLiter, double molecularWeightGPerMol) {
        if (molecularWeightGPerMol <= 0.0) {
            throw new IllegalArgumentException("Molecular weight must be positive");
        }
        return mmolPerLiter * (molecularWeightGPerMol / 10.0);
    }
}
