# Proof for Paseo

A near-monochrome Paseo theme of warm greys with one accent color. Ported from the proof.nvim Neovim colorscheme.

## Themes

- **Proof**: follows the device light or dark mode.
- **Proof Dark** and **Proof Light**: fixed variants.

Choose one in Settings > Appearance.

## Accent

Settings > Plugins > Proof > Accent picks the accent for each mode: white or black, red, mauve, blue, teal, sage, or ochre.

## Install

From the Paseo plugin registry, once listed, or directly from GitHub:

```bash
paseo plugin add git:maximilienGilet/paseo-plugin-proof
```

Then allow the plugin on the device in Settings > Plugins > Proof if Paseo asks.

## Development

```bash
npm install
npm run typecheck
paseo plugin install "$(pwd)" --id proof
paseo plugin reload proof
```

## Palette

| Role | Dark | Light |
| --- | --- | --- |
| Canvas | `#101010` | `#F2F0EA` |
| Ink | `#D8D5CE` | `#292826` |
| Muted | `#8F8D86` | `#5C5954` |
| Selection | `#302F2B` | `#E2DFD8` |
| Rule | `#343330` | `#D3D0C8` |
| Guide | `#4A4843` | `#BDBAB2` |
| Proof Red | `#B04A43` | `#913832` |

## License

MIT
