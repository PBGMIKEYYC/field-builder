# Field builders

Paintball field layout builders, embedded on thezoneyyc.com.

| Builder | File | Field |
|---|---|---|
| The Zone | `zone.html` | 100 × 50 ft |
| PAG | `pag.html` | 80 × 150 ft |
| APL | `apl.html` | APL - BCP 100 × 180 ft, with a switch to APL - NXL 120 × 150 ft |

## Putting a builder on a Squarespace page

Add a Code block with these two lines (change `zone` to `pag` or `apl` for the other builders):

```html
<div data-field-builder="zone"></div>
<script src="https://pbgmikeyyc.github.io/field-builder/embed.js"></script>
```

`embed.js` loads the builder from this site into the page. Changes pushed here show up on the website within a few minutes.
