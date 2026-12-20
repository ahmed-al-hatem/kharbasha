# Kharbasha · Light palette audit

Measured against [WCAG 2.1](https://www.w3.org/TR/WCAG21/#contrast-minimum) relative luminance using sRGB. Each row is a candidate surface. Alpha fills are composited over paper. Columns name opaque foregrounds. Bold ratios pass 4.5 for normal text. Use 3 for large text, essential boundaries and focus indicators. Classification uses unrounded results. Grid and shadow rows are diagnostic only.

| Surface | Ink | Pencil | Blue | Red | Green | Violet | White |
|---|---:|---:|---:|---:|---:|---:|---:|
| paper | **14.42** | **5.31** | **5.66** | 4.11 | 3.27 | **5.43** | 1.04 |
| paper-2 | **15.04** | **5.54** | **5.90** | 4.29 | 3.41 | **5.67** | 1.00 |
| ink | 1.00 | 2.72 | 2.55 | 3.50 | 4.41 | 2.65 | **15.04** |
| pencil | 2.72 | 1.00 | 1.07 | 1.29 | 1.62 | 1.02 | **5.54** |
| faint | **9.89** | 3.64 | 3.88 | 2.82 | 2.24 | 3.73 | 1.52 |
| blue | 2.55 | 1.07 | 1.00 | 1.38 | 1.73 | 1.04 | **5.90** |
| red | 3.50 | 1.29 | 1.38 | 1.00 | 1.26 | 1.32 | 4.29 |
| green | 4.41 | 1.62 | 1.73 | 1.26 | 1.00 | 1.66 | 3.41 |
| hl | **11.99** | 4.41 | **4.71** | 3.42 | 2.72 | **4.52** | 1.25 |
| hl-pink | **9.52** | 3.50 | 3.74 | 2.72 | 2.16 | 3.59 | 1.58 |
| hl-green | **11.04** | 4.06 | 4.33 | 3.15 | 2.50 | 4.16 | 1.36 |
| hl-orange | **10.36** | 3.81 | 4.06 | 2.96 | 2.35 | 3.90 | 1.45 |
| hl-purple | **9.87** | 3.63 | 3.87 | 2.82 | 2.24 | 3.72 | 1.52 |
| hl-cyan | **11.00** | 4.05 | 4.32 | 3.14 | 2.49 | 4.15 | 1.37 |
| hl-blue | **10.70** | 3.94 | 4.20 | 3.05 | 2.43 | 4.03 | 1.40 |
| tape | **13.18** | **4.85** | **5.17** | 3.76 | 2.99 | **4.97** | 1.14 |
| note-yellow | **13.35** | **4.91** | **5.24** | 3.81 | 3.02 | **5.03** | 1.13 |
| note-pink | **11.22** | 4.13 | 4.40 | 3.20 | 2.54 | 4.23 | 1.34 |
| note-blue | **12.06** | 4.44 | **4.73** | 3.44 | 2.73 | **4.55** | 1.25 |
| note-green | **12.85** | **4.73** | **5.05** | 3.67 | 2.91 | **4.85** | 1.17 |
| note-orange | **12.12** | 4.46 | **4.76** | 3.46 | 2.75 | **4.57** | 1.24 |
| grid | **13.49** | **4.96** | **5.29** | 3.85 | 3.06 | **5.08** | 1.12 |
| shadow | 1.89 | 1.44 | 1.35 | 1.86 | 2.34 | 1.41 | **7.96** |
| note-purple | **11.49** | 4.23 | **4.51** | 3.28 | 2.60 | 4.33 | 1.31 |
| hl-violet | **9.32** | 3.43 | 3.66 | 2.66 | 2.11 | 3.51 | 1.61 |
| violet | 2.65 | 1.02 | 1.04 | 1.32 | 1.66 | 1.00 | **5.67** |

## Proposed usage pending approval

- Keep ink over paper, white, notes and marker fills. Reserve pencil for secondary text on surfaces that pass. Recheck any text crossing the grid or tape.
- Use blue for links and focus on paper. On a colored control, offset the ring onto the surrounding surface and check that surface independently.
- Preserve red and green for accents. Use ink labels on pink and green notes for error and success, with a matching icon and explicit wording. A solid destructive button needs a darker red if paired with white text.
- Keep faint for decorative separators. Use ink for required control outlines. Avoid conveying state by color alone.
- The dark palette, nested alpha layers, hover mixtures, actual focus surroundings and rendered states require independent checks in phase 1 and per component. This matrix alone does not establish compliance.
