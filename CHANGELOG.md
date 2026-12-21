# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Upgraded the build toolchain to Astro 7, TypeScript 7, Vite 8 and Prettier 3 (dev dependencies only).
- The `pnpm-lock.yaml` lockfile is now committed, for reproducible builds and releases.
- CI: upgraded all GitHub Actions to their latest versions, Node 26 and pnpm 12.
- Releases are now published to npm via [trusted publishing](https://docs.npmjs.com/trusted-publishers) instead of an access token.

## [3.0.1] - 2024-10-24

### Fixed

- Added the `types` condition to the `exports` field in `package.json`, so TypeScript finds the type declarations ([#20](https://github.com/jop-software/astro-cookieconsent/issues/20), [#23](https://github.com/jop-software/astro-cookieconsent/pull/23)).
- Fixed a typo in the README ([#21](https://github.com/jop-software/astro-cookieconsent/pull/21)).

## [3.0.0] - 2024-02-05

> [!WARNING]
> This release includes breaking changes.

### Changed

- **BREAKING:** Upgraded `vanilla-cookieconsent` to version 3.0.0.
  See [their changelog](https://github.com/orestbida/cookieconsent/releases?q=cookieconsent+v3) for what you might need to change.

## [2.0.0] - 2023-10-03

> [!WARNING]
> This release includes breaking changes.

### Changed

- **BREAKING:** Renamed the variable `window.cookieConent` to `window.cookieConsent`.
  If you interact with the cookie consent directly, e.g. from an "Open Cookie Consent" button, update the variable name.
- **BREAKING:** Renamed the variable `window.cookieConentConfiguration` to `window.cookieConsentConfiguration`.
- **BREAKING:** Renamed the integration from `@jop-software/astro-cookie-consent` to `@jop-software/astro-cookieconsent`.
- Migrated the Vite configuration to TypeScript.

### Fixed

- The CSS is now imported automatically by the package. You don't need to import it manually anymore.

[unreleased]: https://github.com/jop-software/astro-cookieconsent/compare/v3.0.1...HEAD
[3.0.1]: https://github.com/jop-software/astro-cookieconsent/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/jop-software/astro-cookieconsent/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/jop-software/astro-cookieconsent/compare/v1.0.2...v2.0.0
