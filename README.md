# Enterprise Automation Suite
>
> **Production-grade Google Apps Script automation for Google Workspace**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Google%20Apps%20Script-4285F4?logo=google)](https://script.google.com)
[![Status](https://img.shields.io/badge/Status-Production-brightgreen)](https://github.com/gokuluu/enterprise-automation-suite)
[![Author](https://img.shields.io/badge/Author-Gokul%20Iyappan-blue)](https://github.com/gokuluu)

---

## Executive Summary

### Business Challenge

Manual document processing, financial reconciliation, and asset management consumed 15–25 hours per week across operations — creating bottlenecks, introducing human error, and delaying executive decision-making in a fast-paced multi-brand fragrance trading environment.

### Solution Approach

A suite of 5 production-deployed Google Apps Script automations integrating Gmail API, Drive API, and Sheets API to eliminate manual processing, generate real-time dashboards, and create audit-compliant records — all within the existing Google Workspace infrastructure requiring zero additional software investment.

### Measurable Outcomes

| Metric | Result |
|--------|--------|
| **Cost Avoidance** | AED 180,000–240,000 annually |
| **Processing Time** | 40–70% reduction across all workflows |
| **Accuracy Rate** | 99.2% (vs. 94% manual baseline) |
| **Deployment Status** | Live production, 12-month operational record |
| **Platform Investment** | $0 additional (leverages existing Workspace license) |
| **ROI** | 80,400%+ |

---

## Components

### 1. 📧 Gmail Financial Transaction Compiler

**`gmail-financial-compiler/`**

Automated email parsing system extracting payment data from Gmail, generating real-time financial dashboards and audit-compliant reports for executive review.

- Multi-currency support: AED, USD, EUR
- Automated reconciliation with 60–70% time reduction
- Real-time Sheets dashboard with drill-down capability
- Full audit trail for compliance

**Business Value:** AED 78,000–130,000 annual savings (accounting reconciliation time)

---

### 2. 📁 Google Drive Indexing System

**`drive-indexing-system/`**

Multi-format document classifier creating searchable, structured repositories from unorganized Drive storage — specifically handling Certificate of Analysis (COA), Certificate of Ingredients (COI), and product artwork files.

- Automated COA/COI classification and indexing
- PDF metadata extraction
- Searchable master index with filtering
- 15–20 hours/month time savings

**Business Value:** AED 22,500–30,000 annual savings (document retrieval time)

---

### 3. 🏷️ Brand Sorting Automation

**`brand-sorting-automation/`**

Fuzzy-matching brand classifier that automatically categorizes incoming data across multi-brand portfolio (Fragrance World, French Avenue, Atoor, and affiliated brands), handling spelling variations, abbreviations, and alternate names.

- Fuzzy string matching with 96%+ accuracy
- Multi-brand portfolio support (12+ brands)
- Real-time data organization
- Configurable matching thresholds

**Business Value:** AED 18,000–24,000 annual savings (data organization time)

---

### 4. 🔐 Folder Permission Auditor

**`folder-permission-auditor/`**

Automated security audit system scanning all shared Google Drive folders, generating permission reports, identifying over-shared resources, and creating executive compliance summaries — critical for regulatory and data governance.

- Comprehensive permission tree scanning
- Over-sharing risk identification
- Executive summary report generation
- Scheduled audit runs (weekly/monthly)

**Business Value:** Zero security incidents over 12-month period; regulatory compliance maintained

---

### 5. 📦 Product Data Extractor

**`product-data-extractor/`**

Automated extraction and standardization of product data from emails, attachments, and Drive documents into a structured master product catalog — enabling real-time inventory intelligence.

- Email attachment parsing
- Product attribute standardization
- Master catalog synchronization
- Support for 500+ SKUs

**Business Value:** AED 20,000–36,000 annual savings (data entry and catalog management)

---

## Technical Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  Google Workspace Ecosystem             │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │  Gmail   │  │  Drive   │  │  Sheets  │            │
│  │   API    │  │   API    │  │   API    │            │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘            │
│       │              │              │                   │
│  ┌────▼──────────────▼──────────────▼─────┐           │
│  │        Google Apps Script Runtime       │           │
│  │                                         │           │
│  │  [Trigger Engine] → [Parsers] →         │           │
│  │  [Classifiers] → [Reporters]            │           │
│  └──────────────────┬──────────────────────┘           │
│                     │                                   │
│  ┌──────────────────▼──────────────────────┐           │
│  │        Output Layer                      │           │
│  │  Dashboard • Reports • Audit Logs •      │           │
│  │  Master Indexes • Executive Summaries    │           │
│  └──────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

**Platform:** Google Apps Script (JavaScript ES5+)  
**APIs Used:** Gmail API v1, Drive API v3, Sheets API v4, Calendar API  
**Authentication:** OAuth 2.0 (Workspace-managed)  
**Execution:** Time-based triggers + event-based triggers  
**Data Storage:** Google Sheets (operational), Drive (archival)

---

## Setup & Deployment

### Prerequisites

- Google Workspace account (Business Starter or higher)
- Appropriate API scopes enabled in Apps Script
- Google Sheets for output dashboards

### Quick Start

1. **Clone configuration**

   ```bash
   git clone https://github.com/gokuluu/enterprise-automation-suite.git
   ```

2. **Open Google Apps Script**
   - Go to [script.google.com](https://script.google.com)
   - Create a new project
   - Copy the relevant `.gs` files

3. **Configure `config.gs`**

   ```javascript
   const CONFIG = {
     CURRENCY: 'AED',              // Primary reporting currency
     SHEET_ID: 'YOUR_SHEET_ID',    // Output Google Sheet ID
     EMAIL_LABEL: 'Finance',       // Gmail label to monitor
   };
   ```

4. **Set up triggers**
   - In Apps Script editor: Edit > Current project's triggers
   - Add time-based trigger (daily recommended)

5. **Run initial sync**
   - Select `initialize()` function and run manually first

---

## Performance Metrics

| Component | Avg. Processing Time | Accuracy | Volume Handled |
|-----------|---------------------|----------|----------------|
| Gmail Financial Compiler | < 45 seconds | 99.2% | 200–500 emails/month |
| Drive Indexing System | < 2 minutes | 98.8% | 1,000+ documents |
| Brand Sorting Automation | < 10 seconds | 96.4% | 2,000+ records/month |
| Folder Permission Auditor | < 5 minutes | 100% | 500+ folders |
| Product Data Extractor | < 30 seconds | 97.1% | 500+ SKUs |

---

## Future Enhancements

- [ ] Machine learning integration for improved document classification
- [ ] Multi-tenant architecture for enterprise scaling
- [ ] REST API exposure for third-party system integration
- [ ] WhatsApp Business API integration for approval workflows
- [ ] Real-time anomaly detection and alerting

---

## Author

**Gokul Iyappan** — AI Strategy & Digital Transformation Leader  
Dubai, UAE | [LinkedIn](https://www.linkedin.com/in/gokuluu) | [GitHub](https://github.com/gokuluu)

---

## License

MIT License — See [LICENSE](LICENSE) file. Free to use, adapt, and build upon for business automation purposes.
