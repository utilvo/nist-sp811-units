# nist-sp811-units

Zero-dependency metrological unit conversion engine implementing the **2019 BIPM SI Brochure (9th Ed.)** defining constants, **NIST Special Publication 811 (Appendix B)** exact conversion factors, **ISO 80000-1** dimensional exponents, **IEC 80000-13** binary information prefixes, and **UCUM** clinical laboratory molar-to-mass conversions.

## Features

- **7-Vector Dimensional Homogeneity (`[L, M, T, I, Θ, N, J]`):** Prevents invalid cross-quantity conversions (e.g., `m -> kg`) by verifying exact SI base-exponent equality prior to scaling.
- **Exact NIST SP 811 Factors:** Uses exact statutory definitions (`1 ft = 0.3048 m`, `1 lb = 0.45359237 kg`, `1 cal_th = 4.184 J`, `1 atm = 101325 Pa`) and affine thermodynamic offsets (`K`, `°C`, `°F`, `°R`).
- **Multi-Language Bindings:** Ships idiomatic ESM JavaScript/TypeScript, Java 11+ (`io.github.utilvo:nist-sp811-units`), Clojure, D (`dub`), Swift 5.9 (`Package.swift`), and C99 (`ESP-IDF`) implementations alongside machine-readable CSV/JSON factor tables in `data/`.

## Quickstart (ESM / Node.js)

```js
import { convertUnit, convertClinicalMolarToMgDl } from 'nist-sp811-units';

const meters = convertUnit(125, 'ft', 'm');          // 38.1
const pascals = convertUnit(14.6959, 'psi', 'kPa');  // 101.3247...
const mgDl = convertClinicalMolarToMgDl(5.5, 180.156); // 99.0858 mg/dL D-glucose
```

## Reference Web Implementation

Interactive browser-native NIST SP 811 / ISO 80000 unit conversion suite: [https://utilvo.com/unit-converter](https://utilvo.com/unit-converter)

## License

MIT
