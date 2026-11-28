/**
 * @module @utilvo/nist-sp811-units
 *
 * Exact 2019 BIPM SI Brochure & NIST Special Publication 811 (Appendix B)
 * metrological unit conversion engine with 7-vector dimensional homogeneity checking.
 *
 * Interactive reference implementation: [Utilvo Unit Converter](https://utilvo.com/unit-converter)
 */

export interface UnitDefinition {
  readonly id: string;
  readonly symbol: string;
  readonly name: string;
  readonly category: string;
  readonly dimension: readonly [number, number, number, number, number, number, number];
  readonly toSiScale: number;
  readonly toSiOffset: number;
  readonly standard: string;
}

import {
  SI_DEFINING_CONSTANTS_2019 as _SI,
  UNITS as _UNITS,
  areDimensionsCompatible as _compat,
  convertUnit as _convert,
  convertClinicalMolarToMgDl as _molarToMgDl,
  convertClinicalMgDlToMmol as _mgDlToMmol,
} from "./src/index.js";

/** Exact 2019 SI defining physical constants (c, h, e, k_B, N_A, Δν_Cs, K_cd). */
export const SI_DEFINING_CONSTANTS_2019: Readonly<{
  SPEED_OF_LIGHT_M_PER_S: 299792458;
  PLANCK_CONSTANT_J_S: number;
  ELEMENTARY_CHARGE_C: number;
  BOLTZMANN_CONSTANT_J_PER_K: number;
  AVOGADRO_CONSTANT_PER_MOL: number;
  CESIUM_HYPERFINE_HZ: 9192631770;
  LUMINOUS_EFFICACY_LM_PER_W: 683;
}> = _SI as unknown as Readonly<{
  SPEED_OF_LIGHT_M_PER_S: 299792458;
  PLANCK_CONSTANT_J_S: number;
  ELEMENTARY_CHARGE_C: number;
  BOLTZMANN_CONSTANT_J_PER_K: number;
  AVOGADRO_CONSTANT_PER_MOL: number;
  CESIUM_HYPERFINE_HZ: 9192631770;
  LUMINOUS_EFFICACY_LM_PER_W: 683;
}>;

/** Registry of NIST SP 811, ISO 80000-1, and IEC 80000-13 unit definitions. */
export const UNITS: Readonly<Record<string, UnitDefinition>> = _UNITS as unknown as Readonly<Record<string, UnitDefinition>>;

/** Returns true if two units share identical 7-vector SI dimensional exponents `[L, M, T, I, Θ, N, J]`. */
export function areDimensionsCompatible(unitA: string, unitB: string): boolean {
  return _compat(unitA, unitB);
}

/** Converts `value` from `fromId` to `toId` using exact NIST SP 811 scale and thermodynamic offset factors. */
export function convertUnit(value: number, fromId: string, toId: string): number {
  return _convert(value, fromId, toId);
}

/** Converts clinical molar concentration (`mmol/L`) to mass concentration (`mg/dL`) given molecular weight (`g/mol`). */
export function convertClinicalMolarToMgDl(mmolPerLiter: number, molecularWeightGPerMol: number): number {
  return _molarToMgDl(mmolPerLiter, molecularWeightGPerMol);
}

/** Converts clinical mass concentration (`mg/dL`) to molar concentration (`mmol/L`) given molecular weight (`g/mol`). */
export function convertClinicalMgDlToMmol(mgPerDl: number, molecularWeightGPerMol: number): number {
  return _mgDlToMmol(mgPerDl, molecularWeightGPerMol);
}
