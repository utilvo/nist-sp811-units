#pragma once
#include <stdbool.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    NIST_UNIT_M = 0,
    NIST_UNIT_KM,
    NIST_UNIT_FT,
    NIST_UNIT_IN,
    NIST_UNIT_KG,
    NIST_UNIT_LB,
    NIST_UNIT_K,
    NIST_UNIT_DEGC,
    NIST_UNIT_DEGF,
    NIST_UNIT_PA,
    NIST_UNIT_KPA,
    NIST_UNIT_BAR,
    NIST_UNIT_ATM,
    NIST_UNIT_PSI,
    NIST_UNIT_MMHG,
    NIST_UNIT_COUNT
} nist_unit_id_t;

bool nist_units_compatible(nist_unit_id_t from_unit, nist_unit_id_t to_unit);
bool nist_convert_unit(double value, nist_unit_id_t from_unit, nist_unit_id_t to_unit, double *out_value);

#ifdef __cplusplus
}
#endif
