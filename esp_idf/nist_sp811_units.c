#include "nist_sp811_units.h"
#include <stddef.h>

typedef struct {
    int8_t dim[7];
    double scale;
    double offset;
} nist_unit_spec_t;

static const nist_unit_spec_t kSpecs[NIST_UNIT_COUNT] = {
    [NIST_UNIT_M]    = {{ 1, 0, 0, 0, 0, 0, 0}, 1.0, 0.0},
    [NIST_UNIT_KM]   = {{ 1, 0, 0, 0, 0, 0, 0}, 1000.0, 0.0},
    [NIST_UNIT_FT]   = {{ 1, 0, 0, 0, 0, 0, 0}, 0.3048, 0.0},
    [NIST_UNIT_IN]   = {{ 1, 0, 0, 0, 0, 0, 0}, 0.0254, 0.0},
    [NIST_UNIT_KG]   = {{ 0, 1, 0, 0, 0, 0, 0}, 1.0, 0.0},
    [NIST_UNIT_LB]   = {{ 0, 1, 0, 0, 0, 0, 0}, 0.45359237, 0.0},
    [NIST_UNIT_K]    = {{ 0, 0, 0, 0, 1, 0, 0}, 1.0, 0.0},
    [NIST_UNIT_DEGC] = {{ 0, 0, 0, 0, 1, 0, 0}, 1.0, 273.15},
    [NIST_UNIT_DEGF] = {{ 0, 0, 0, 0, 1, 0, 0}, 5.0 / 9.0, 459.67 * 5.0 / 9.0},
    [NIST_UNIT_PA]   = {{-1, 1,-2, 0, 0, 0, 0}, 1.0, 0.0},
    [NIST_UNIT_KPA]  = {{-1, 1,-2, 0, 0, 0, 0}, 1000.0, 0.0},
    [NIST_UNIT_BAR]  = {{-1, 1,-2, 0, 0, 0, 0}, 100000.0, 0.0},
    [NIST_UNIT_ATM]  = {{-1, 1,-2, 0, 0, 0, 0}, 101325.0, 0.0},
    [NIST_UNIT_PSI]  = {{-1, 1,-2, 0, 0, 0, 0}, 6894.757293168361, 0.0},
    [NIST_UNIT_MMHG] = {{-1, 1,-2, 0, 0, 0, 0}, 133.322387415, 0.0},
};

bool nist_units_compatible(nist_unit_id_t a, nist_unit_id_t b) {
    if (a < 0 || a >= NIST_UNIT_COUNT || b < 0 || b >= NIST_UNIT_COUNT) return false;
    for (int i = 0; i < 7; ++i) {
        if (kSpecs[a].dim[i] != kSpecs[b].dim[i]) return false;
    }
    return true;
}

bool nist_convert_unit(double value, nist_unit_id_t from_unit, nist_unit_id_t to_unit, double *out_value) {
    if (!out_value || !nist_units_compatible(from_unit, to_unit)) return false;
    if (from_unit == to_unit) {
        *out_value = value;
        return true;
    }
    double si = value * kSpecs[from_unit].scale + kSpecs[from_unit].offset;
    *out_value = (si - kSpecs[to_unit].offset) / kSpecs[to_unit].scale;
    return true;
}
