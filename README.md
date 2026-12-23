# Field builders

Paintball field layout builders, embedded on thezoneyyc.com.

| Builder | File | Field |
|---|---|---|
| The Zone | `zone.html` | 100 × 50 ft |
| PAG | `pag.html` | PAG 80 × 150 ft, with tabs for APL - BCP and APL - NXL |
| APL | `apl.html` | APL - BCP 100 × 180 ft, with tabs for PAG and APL - NXL |

## Putting a builder on a Squarespace page

Add a Code block with these two lines (change `zone` to `pag` or `apl` for the other builders):

```html
<div data-field-builder="zone"></div>
<script src="https://pbgmikeyyc.github.io/field-builder/embed.js"></script>
```

`embed.js` loads the builder from this site into the page. Changes pushed here show up on the website within a few minutes.

`pag.html` and `apl.html` are the same builder; each opens on its own field. Adding `#pag`, `#apl` or `#nxl` to a page's address opens that field instead.
