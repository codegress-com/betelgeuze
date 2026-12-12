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

### Technical review and distribution boundaries

- The package archive was inspected with `npm pack --dry-run --json`: it contains the starter's manifest and lockfile, but no installed `node_modules` and no PocketBase executable. The starter subsequently downloads the pinned PocketBase binary separately. The [PocketBase project](https://github.com/pocketbase/pocketbase/blob/master/LICENSE.md) identifies its own license as MIT; the complete notices for a downloaded binary and its dependencies were not independently inventoried.
- The 14 flagged `@img/sharp-*` entries are optional runtime/platform variants in the lockfile. The [upstream third-party notices](https://github.com/lovell/sharp-libvips/blob/main/THIRD-PARTY-NOTICES.md) identify LGPL-covered components. Review the exact artifacts and upstream notices when a generated application bundles or redistributes them; platform variants are not all installed on every machine.
- The 12 `lightningcss` entries and `axe-core` are development dependencies. Mozilla's [MPL 2.0](https://www.mozilla.org/en-US/MPL/2.0/) and [FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/) describe source availability and notice requirements for distributed covered code; check whether covered code is included in a particular distributed output.
- `caniuse-lite` is a runtime lockfile entry under CC-BY-4.0. If its data is redistributed, review [Creative Commons' attribution requirements](https://creativecommons.org/licenses/by/4.0/), including credit, license reference and identification of changes.

These observations describe the checked release candidate and do not determine the legal obligations of every application built from the starter. The inventory includes metadata from the lockfile, not an inspection of every transitive binary or generated build. A maintainer's license review and decision remain outstanding; do not describe the check as passed or change the approved-license set without that decision.
