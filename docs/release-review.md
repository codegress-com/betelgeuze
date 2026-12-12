# Alpha release review

## License inventory

`make license-check` checks the starter's complete npm lockfile, including development and optional platform-specific packages. On the `0.1.1-alfa` release candidate it checked 526 entries and flagged 28 for review:

| Entries | License expression | Packages |
| --- | --- | --- |
| 10 | LGPL-3.0-or-later | `@img/sharp-libvips-*` |
| 1 | Apache-2.0 AND LGPL-3.0-or-later AND MIT | `@img/sharp-wasm32` |
| 3 | Apache-2.0 AND LGPL-3.0-or-later | `@img/sharp-win32-*` |
| 13 | MPL-2.0 | `lightningcss`, its platform packages, and `axe-core` |
| 1 | CC-BY-4.0 | `caniuse-lite` |

The npm package preview contains the starter's lockfile but no `node_modules` directories; these packages can be downloaded separately when the starter is installed. This distinction does not by itself resolve obligations for generated applications or their distribution. PocketBase and the browser runtime are outside this npm inventory.

The license check remains nonzero and the above entries require maintainer review before treating the license gate as cleared. The allowlist has not been changed. Upstream references: [sharp-libvips third-party notices](https://github.com/lovell/sharp-libvips/blob/main/THIRD-PARTY-NOTICES.md), [Lightning CSS](https://github.com/parcel-bundler/lightningcss), [caniuse-lite license](https://github.com/browserslist/caniuse-lite/blob/main/LICENSE).
