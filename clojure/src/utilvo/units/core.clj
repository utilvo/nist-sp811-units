(ns utilvo.units.core
  "Exact NIST SP 811, BIPM SI 9th Ed., ISO 80000-1 & UCUM dimensional unit conversion engine.
   Reference web implementation: https://utilvo.com/unit-converter")

(def catalog
  {"m"    {:dim [1 0 0 0 0 0 0] :scale 1.0 :offset 0.0}
   "km"   {:dim [1 0 0 0 0 0 0] :scale 1000.0 :offset 0.0}
   "ft"   {:dim [1 0 0 0 0 0 0] :scale 0.3048 :offset 0.0}
   "in"   {:dim [1 0 0 0 0 0 0] :scale 0.0254 :offset 0.0}
   "mi"   {:dim [1 0 0 0 0 0 0] :scale 1609.344 :offset 0.0}
   "kg"   {:dim [0 1 0 0 0 0 0] :scale 1.0 :offset 0.0}
   "lb"   {:dim [0 1 0 0 0 0 0] :scale 0.45359237 :offset 0.0}
   "K"    {:dim [0 0 0 0 1 0 0] :scale 1.0 :offset 0.0}
   "degC" {:dim [0 0 0 0 1 0 0] :scale 1.0 :offset 273.15}
   "degF" {:dim [0 0 0 0 1 0 0] :scale (/ 5.0 9.0) :offset (* 459.67 (/ 5.0 9.0))}
   "Pa"   {:dim [-1 1 -2 0 0 0 0] :scale 1.0 :offset 0.0}
   "atm"  {:dim [-1 1 -2 0 0 0 0] :scale 101325.0 :offset 0.0}
   "psi"  {:dim [-1 1 -2 0 0 0 0] :scale 6894.757293168361 :offset 0.0}})

(defn convert-unit
  "Converts numeric value from `src-id` to `dst-id`, enforcing SI dimensional equality."
  [value src-id dst-id]
  (let [src (get catalog src-id)
        dst (get catalog dst-id)]
    (when-not src (throw (ex-info (str "Unknown source unit: " src-id) {:unit src-id})))
    (when-not dst (throw (ex-info (str "Unknown target unit: " dst-id) {:unit dst-id})))
    (when-not (= (:dim src) (:dim dst))
      (throw (ex-info "Dimensional mismatch" {:from src-id :to dst-id})))
    (let [si (+ (* (double value) (:scale src)) (:offset src))]
      (/ (- si (:offset dst)) (:scale dst)))))
