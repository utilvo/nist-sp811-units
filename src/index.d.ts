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

export declare const SI_DEFINING_CONSTANTS_2019: Readonly<{
  SPEED_OF_LIGHT_M_PER_S: 299792458;
  PLANCK_CONSTANT_J_S: number;
  ELEMENTARY_CHARGE_C: number;
  BOLTZMANN_CONSTANT_J_PER_K: number;
  AVOGADRO_CONSTANT_PER_MOL: number;
  CESIUM_HYPERFINE_HZ: 9192631770;
  LUMINOUS_EFFICACY_LM_PER_W: 683;
}>;

export declare const UNITS: Readonly<Record<string, UnitDefinition>>;
export declare function areDimensionsCompatible(unitA: string, unitB: string): boolean;
export declare function convertUnit(value: number, fromId: string, toId: string): number;
export declare function convertClinicalMolarToMgDl(mmolPerLiter: number, molecularWeightGPerMol: number): number;
export declare function convertClinicalMgDlToMmol(mgPerDl: number, molecularWeightGPerMol: number): number;
