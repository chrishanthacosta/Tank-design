---
title: "Piano Key Weir — Detail Design Memo"
subtitle: "Kachchimaduwa Tank Spillway, Sri Lanka"
author: "Prepared by C. Costa"
date: "May 2026"
---

# 1. Project background

The existing 50.45 m linear spill at Kachchimaduwa Tank is to be replaced by a
Piano Key Weir (PKW) at the same spill crest level (RL 36.12 m MSL) to
increase the discharge capacity of the spillway without sacrificing stored
water. The new structure must fit within the existing 50.45 m gap between the
abutments and re-use the existing 1.7 × 1.7 m scour-gate opening on one side.

## 1.1 Reference drawings

| Drawing | Description |
|---|---|
| Kachchimaduwa spill flat plan-Model.pdf | Existing layout, abutments, scour gate, bund |
| Kachchimaduwa spill new contour map.pdf | Site contour survey of spill area |

## 1.2 Fixed inputs

| Parameter | Symbol | Value |
|---|---|---:|
| Total weir width | W | 50.45 m |
| Spill crest RL (FSL — unchanged) | — | 36.12 m MSL |
| PKW height | P | 2.10 m |
| Base apron RL (= crest − P) | — | 34.02 m MSL |
| Tank bund top | — | 38.10 m MSL |
| Available head before overtopping | — | 1.98 m |
| Adopted PKW typology | — | **Type C** (downstream overhang only) |

# 2. Hydraulic design

## 2.1 Design flood and design head

| Item | Value |
|---|---:|
| Design discharge (confirmed by client) | Q = 234 m³/s |
| Design head over crest | H = 1.50 m |
| Design water level (HFL) | RL 37.62 m MSL |
| Freeboard to bund top | 0.48 m |
| Approach velocity (A ≈ 250 m²) | 0.94 m/s |
| Approach velocity head V²/2g | 0.045 m (negligible) |
| Unit discharge q = Q/W | 4.64 m³/s/m |

## 2.2 Rating curve (Type C, L/W = 4.12)

Discharge formula used:
**Q = C_w · W · √(2g) · H^1.5**, with C_w from Type-A PKW correlations
(Machiels et al., Leite Ribeiro et al.) reduced by 0.85 to convert to
Type C performance.

| H (m) | H/P | C_w | Q (m³/s) | Q / Q_sharp |
|---:|---:|---:|---:|---:|
| 0.20 | 0.10 | 1.17 | 23 | 2.8 |
| 0.40 | 0.19 | 1.00 | 56 | 2.4 |
| 0.60 | 0.29 | 0.85 | 88 | 2.0 |
| 0.80 | 0.38 | 0.74 | 118 | 1.8 |
| 1.00 | 0.48 | 0.67 | 150 | 1.6 |
| 1.20 | 0.57 | 0.61 | 179 | 1.5 |
| 1.40 | 0.67 | 0.58 | 215 | 1.4 |
| **1.50** | **0.71** | **0.57** | **234** | **1.36** |
| 1.60 | 0.76 | 0.55 | 249 | 1.32 |
| 1.80 | 0.86 | 0.51 | 275 | 1.25 |
| 1.98 (bund top) | 0.94 | 0.49 | 305 | 1.21 |

# 3. Geometric design

## 3.1 Dimensionless ratios — adopted vs recommended

| Ratio | Recommended range | Adopted |
|---|---:|---:|
| W_i / W_o | 1.25 – 1.50 | 1.27 |
| B / P | 2.5 – 3.0 | 3.00 |
| B_o / B (Type C) | 0.30 – 0.40 | 0.32 |
| T_s / P | 0.08 – 0.12 | 0.114 |
| L / W (developed) | 4 – 5 | 4.12 |

## 3.2 Adopted PKW geometry (one repeating unit)

| Symbol | Description | Value |
|---|---|---:|
| N | Number of PKW units across W | **13** |
| W_u | Unit width (= W / N) | 3.881 m |
| W_i | Inlet key width | **1.90 m** |
| W_o | Outlet key width | **1.50 m** |
| T_s | Sidewall thickness | **0.24 m** |
| B | Total sidewall length (u/s → d/s) | **6.30 m** |
| B_b | Base length (no overhang) | **4.30 m** |
| B_o | Downstream overhang | **2.00 m** |
| B_i | Upstream overhang (Type C → 0) | 0 |
| Inlet floor | horizontal at RL 34.02 | — |
| Outlet floor slope (1 V : 3 H) | from RL 36.12 to RL 34.02 over 6.30 m | — |
| L | Developed crest length = N (W_i + W_o + 2B) | **208.0 m** |

Geometry checks:
- Width: 13 × 3.881 = 50.45 m ✓
- Unit width: W_i + W_o + 2 T_s = 1.90 + 1.50 + 0.48 = 3.88 m ✓

## 3.3 Plan layout (one unit, schematic)

```
       ┌─ side wall (T_s=0.24, top RL 36.12) ─────────────┐
       │                                                  │
  W_i  │  INLET KEY                                       │
=1.90  │  floor horiz @ 34.02, closed by apex @ X=4.30    │
       │                                                  │ (no inlet
       │  ┌── inlet apex wall ──┐                         │  floor in
       ├──┴──── side wall ──────┴─────────────────────────┤  4.30→6.30)
       │                                                  │
  W_o  │  OUTLET KEY                                      │
=1.50  │  floor slopes 1:3 from RL 36.12 (X=0) →          │
       │                       RL 34.02 (X=6.30, OPEN)    │
       ├──── side wall ───────────────────────────────────┤
            X=0       base slab       X=B_b=4.30  overhang  X=B=6.30
                      (B_b = 4.30)               (B_o = 2.0)
```

## 3.4 Outlet-key section (along centreline)

```
   Z↑
36.12 ┤ ╲
      │  ╲╲╲ outlet floor 1:3
      │     ╲╲╲
      │        ╲╲╲
34.02 ┤───────────╲╲╲────────────────────────
      │base slab top  ╲╲ apex 34.02
33.52 ┤───────────────┴─cantilever─────────
            (B_b=4.30) │   (B_o=2.0)        falling nappe
      0─────────────4.30────────────6.30 → X
```

# 4. Crest profile and nappe behaviour

| Item | Value |
|---|---|
| Crest cross-section | Half-round, R = T_s / 2 = 120 mm |
| Concrete grade for crest cap | C30/37, with 20 mm chamfer on lower edges |
| Inlet apex nose (downstream end of inlet) | Rounded, R = T_s = 240 mm |
| Outlet apex nose (edge of downstream overhang) | Square 90°, sharp lower edge for clean nappe detachment |
| Wall top deck width | T_s = 0.24 m, flat finish |

**Nappe-interference check (outlet keys):**

- W_o = 1.50 m
- Nappe thickness off each sidewall crest ≈ 0.4 H = 0.60 m
- Two converging nappes occupy 1.20 m out of 1.50 m → 0.30 m clear → acceptable but tight.
- **Provide 4 × Ø75 mm PVC vents per overhang**, sloping outward, to prevent sub-atmospheric pressure under the nappe.

# 5. Reinforced-concrete structural design (M30 / Fe500)

## 5.1 Side walls — design action

Worst load case: design flood, one adjacent cell drained (maintenance or blockage).

| Check | Value |
|---|---:|
| Hydrostatic depth at base (P + H = 3.60 m) | 35.3 kN/m² |
| Hydrostatic force per m of wall length | 63.5 kN/m |
| Moment at base | **76.2 kN·m/m** |
| Wall thickness T_s | 240 mm |
| Effective depth d (50 mm cover + Ø16/2) | 192 mm |
| M_u,lim = 0.138 f_ck b d² | 149 kN·m/m → OK (factor 1.96) |
| Required A_st | 1024 mm²/m |

**Provide:**
- Vertical (tension face): **T16 @ 150 c/c** both faces (load reverses cell-to-cell).
- Horizontal distribution: **T12 @ 200 c/c** both faces.
- Concrete cover: 50 mm clear.
- Shear τ_v = 0.33 N/mm² < τ_c (0.55 N/mm²) → **no stirrups required**.

## 5.2 Inlet and outlet apex walls

Same reinforcement detailing as side walls. Verify two-way action with simplified strip method — both directions critical at base.

## 5.3 Outlet floor (sloping ramp + 2.0 m cantilever overhang)

| Check | Value |
|---|---:|
| Slab thickness | 200 mm |
| Cantilever span B_o | 2.00 m |
| Self-weight + water column above (worst at upstream root) | 41 kN/m² |
| Cantilever moment at root | **82 kN·m/m** |
| Effective depth d (50 mm cover + Ø16/2) | 142 mm |
| Required A_st | 1260 mm²/m |

**Provide:**
- Top face (cantilever tension): **T16 @ 150 c/c**.
- Bottom face (distribution): **T12 @ 200 c/c**.

# 6. Base slab, cutoffs and uplift

## 6.1 Base slab and cutoffs

| Item | Value |
|---|---:|
| Base slab top RL | 34.02 |
| Base slab thickness | **0.50 m** |
| Base slab bottom RL | 33.52 |
| Slab plan dimensions per unit | 6.30 × 3.881 m |
| Upstream cutoff wall | 1.5 m deep × 0.40 m thick, bottom RL 32.02 |
| Downstream cutoff wall | 1.5 m deep × 0.40 m thick, bottom RL 32.02 |
| Slab reinforcement | T16 @ 150 c/c both ways, top and bottom |

## 6.2 Lane's weighted creep ratio (static, no flow)

| Term | Value |
|---|---:|
| Vertical creep (cutoffs + slab) | 3.50 m |
| Horizontal creep (6.30 / 3) | 2.10 m |
| Total weighted creep L_w | 5.60 m |
| Static head differential H_s | 3.82 m |
| **C = L_w / H_s** | **1.47** (≥ 1.4 for sound rock / hard clay) ✓ |

## 6.3 Uplift management

- Uplift varies linearly 40.2 kN/m² (heel) → 7.8 kN/m² (toe).
- Average 24 kN/m² vs. 0.50 m slab self-weight 12 kN/m² → relief required.
- **Provide pressure-relief weep holes**: Ø75 mm PVC at 1.5 m c/c through the downstream third of the slab, on a 300 mm graded-aggregate filter blanket, daylighting into the stilling basin.

# 7. Stilling basin (USBR Type III)

Basin floor set at RL 32.30 (matches existing downstream ground; 1.72 m below PKW base).

| Item | Value |
|---|---:|
| Drop from crest to basin floor | 3.82 m |
| Total head at basin entry | 5.32 m |
| Entry velocity V₁ | 10.2 m/s |
| Entry depth y₁ = q / V₁ | 0.46 m |
| Froude number F₁ | **4.79** (Type III range 4.5 – 17) ✓ |
| Sequent depth y₂ | **2.84 m** |
| Required tailwater RL | 35.14 m |
| Basin length L_b = 2.7 y₂ | 7.70 m → **adopt 8.0 m** |
| Basin width | 50.45 m |
| Training-wall height | 3.50 m above basin floor (top RL 35.80), tapering to 0 over 5 m d/s |

## 7.1 Appurtenances

| Element | Dimensions |
|---|---|
| Chute blocks (u/s end of basin) | h = w = 0.46 m, spacing 0.46 m, full width (~54 blocks) |
| Baffle blocks (at 0.8 y₂ = 2.30 m from chute blocks) | h₃ = 0.67 m, spacing 0.67 m c/c, vertical upstream face |
| Dentated end sill | h₄ = 0.43 m (0.15 y₂), 0.43 m wide dents |
| Riprap apron beyond end sill | 0.50 m thick × 6 m long, D₅₀ = 250 mm, on 150 mm filter |

**Caution:** Required tailwater 35.14 m must be confirmed against the natural downstream channel rating curve. If natural TW is lower than 35.14 m, deepen the basin floor or add a stepped end sill.

# 8. Levels schedule

| Feature | RL (m MSL) |
|---|---:|
| Tank bund top | 38.10 |
| Design HFL | 37.62 |
| PKW crest (FSL) | **36.12** |
| Access road / bridge deck (recommended) | 37.80 |
| PKW base slab top | 34.02 |
| PKW base slab bottom | 33.52 |
| Bottom of upstream cutoff | 32.02 |
| Stilling basin floor | 32.30 |
| Top of end sill | 32.73 |
| Bottom of downstream cutoff | 30.80 |
| Downstream ground (riprap zone) | 32.30 |

# 9. Indicative bill of quantities (whole 50.45 m structure)

| Item | Unit | Quantity |
|---|---|---:|
| Excavation (foundation + cutoffs) | m³ | 620 |
| Lean concrete blinding (75 mm) | m³ | 22 |
| Structural concrete C30/37 (PKW + slab + apex walls) | m³ | 245 |
| Structural concrete C25/30 (stilling basin) | m³ | 170 |
| Reinforcement Fe500 (≈ 120 kg/m³) | t | 50 |
| PVC weep holes Ø75 mm (slab) | no. | 140 |
| PVC vents Ø75 mm (overhang) | no. | 52 |
| Riprap, D₅₀ = 250 mm | m³ | 160 |
| Filter blanket 150 mm | m² | 320 |
| Demolition of existing 50.45 m linear weir | LS | 1 |

# 10. Open items and cautions for the next stage

1. **Freeboard 0.48 m** to bund top is tight (ICOLD / IS 4410 prefer ≥ 0.5 m above HFL plus wind setup). Recommend either (a) raising the bund by 0.30 m for 50 m on either side of the spillway, or (b) re-routing the design flood with revised peak attenuation.
2. **Tailwater rating** at the downstream channel is required to confirm the stilling basin floor RL 32.30 contains the hydraulic jump (M1/M2 backwater check needed; cross-section and slope to be provided).
3. **Foundation material** assumed to be hard clay or weathered rock (Lane C ≥ 1.4). If site SPT / borehole logs indicate residual soil or alluvium, cutoff depths must be increased proportionately.
4. **Approach channel skew**: the existing curved approach should be straightened or guide-walled for at least 1.5 W ≈ 75 m upstream of the PKW; C_w drops 15 – 25 % under skewed inflow.
5. **Existing 1.7 × 1.7 m scour gate** is to be retained; ensure its sill RL and chute do not interfere with the new training walls.
6. **Construction joints**: vertical at every 4th unit (~15.5 m centres); install 230 mm PVC water-bar at every joint with 20 mm expansion gap.

# 11. References

1. Lempérière, F. & Ouamane, A. (2003). *The Piano Keys weir: a new cost-effective solution for spillways.* Hydropower & Dams 10(4).
2. Pralong, J. et al. (2011). *A naming convention for the Piano Key Weirs geometrical parameters.* In: *Labyrinth and Piano Key Weirs* (CRC Press).
3. Machiels, O. (2012). *Experimental study of the hydraulic behaviour of Piano Key Weirs.* PhD thesis, University of Liège.
4. Leite Ribeiro, M., Pfister, M., Schleiss, A.J. & Boillat, J.-L. (2012). *Hydraulic design of A-type Piano Key Weirs.* Journal of Hydraulic Research, 50(4).
5. USBR (1987). *Design of Small Dams* — Chapter 9, Stilling Basins.
6. Lane, E.W. (1935). *Security from under-seepage masonry dams on earth foundations.* Trans. ASCE, 100.

---

*End of Memo — Revision 0, May 2026*
