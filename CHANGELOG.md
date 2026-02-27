# Changelog

All notable changes to the Enterprise Automation Suite are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [2.1.0] — 2025-12-01

### Added

- Multi-currency support (AED, USD, EUR, GBP) in Gmail Financial Compiler
- Exponential back-off retry logic for Drive API rate limits
- Fuzzy brand matcher now handles Arabic transliterations

### Improved

- Folder Permission Auditor: 40% faster traversal for folders >10K items
- Product Data Extractor: regex patterns cover 94 additional product formats

### Fixed

- Gmail Compiler date parsing bug for non-Gregorian calendar headers

---

## [2.0.0] — 2025-09-25

### Added

- Brand Sorting Automation with Levenshtein-distance fuzzy matching
- Folder Permission Auditor with zero-incident security reporting
- Product Data Extractor for 500+ SKU catalog management
- Centralized `config.gs` for all secret management

### Changed

- Migrated from V8 runtime triggers to time-based installable triggers
- All scripts now emit structured JSON logs to dedicated Sheets tab

### Removed

- Legacy `dashboard_v1.gs` (superseded by new architecture)

---

## [1.0.0] — 2024-09-25

### Added

- Gmail Financial Transaction Compiler (initial release)
- Google Drive Indexing System (COA/COI/Artwork processing)
- MIT License
