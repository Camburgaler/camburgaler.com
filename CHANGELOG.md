# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.5.1] - 2026-12-18

### Changed

- Replaced the pngtree favicon with an original terminal-prompt SVG icon (`src/app/icon.svg`); removed `favicon.ico` and the pngtree credit, no attribution required

## [3.5.0] - 2026-12-16

### Added

- Added description and OpenGraph metadata for search engines and link previews

### Fixed

- Load the Roboto body font alongside Montserrat (previously only Montserrat was loaded)

## [3.4.2] - 2026-12-16

### Changed

- Homepage now fetches project metadata and languages in parallel instead of sequentially

### Fixed

- Fixed typo in the Message Transfer Protocol project description ("bites" -> "bytes")

## [3.4.1] - 2026-12-16

### Fixed

- Restricted `/api/[repo]` routes to an allowlist of repos, so the server-side GitHub token can no longer be used to query arbitrary GitHub resources
- `/api/[repo]` routes now forward GitHub API error statuses instead of failing with a 500

### Changed

- Cached GitHub API responses for one hour to stay within rate limits

### Removed

- Removed `dotenv` (Next.js loads environment variables natively)
- Removed unused `tmp` and `tmp-promise` dependencies

## [3.4.0] - 2026-03-22

### Added

- Added UNꓘLAIM website

## [3.3.0] - 2025-12-23

### Removed

- Removed API call to Github linguist
- Removed API call to custom metadata

## [3.2.2] - 2025-06-27

### Changed

- Updated LHC Shared package to v3

## [3.2.1] - 2025-06-27

### Changed

- Moved LHC Version constant to LHC Shared package

## [3.2.0] - 2025-06-26

### Added

- Interstitial message for LHC page

### Changed

- Updated LHC page to use new LHC API hosted on [Render](https://render.com)

### Removed

- LHC API endpoint

## [3.1.1] - 2025-06-20

### Added

- Added description to `/lhc` path

## [3.1.0] - 2025-06-20

### Added

- Added `/lhc` path for demonstrating the Latin Hypercube Generator

## [3.0.0] - 2025-06-05

### Changed

- Rewrote in Next.JS to prepare for adding pages to demo smaller projects

### Removed

- Image deck

## [2.0.3] - 2025-01-03

### Fixed

- Updated verbiage in a couple places

## [2.0.2] - 2024-09-09

### Fixed

- Fixed image width

## [2.0.1] - 2024-09-09

### Fixed

- Fixed image height

## [2.0.0] - 2024-09-09

### Changed

- Overhauled with inspiration from vodofrede's [palmoe.dk](https://palmoe.dk)
- Added image deck at the bottom of the page

## [1.0.0] - 2020-12-01

### Added

- Initial release (simple project for school)
