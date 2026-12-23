# Shotmint All-in-One Web Scrape, QA Audit, Brand Kit, PDF OCR & Diagram Toolkit

Run **10 deterministic Chromium, Document, Brand & Visual operations** from one lightweight Apify Actor — zero browser maintenance, zero proxy headaches, clean structured JSON output ready for AI agents, RAG pipelines, n8n, Make, and LangChain.

Operated by **Creasework** (`hello@creasework.com`).

## Supported Operations

| Operation | What it does |
| --- | --- |
| **`scrape`** | Real-Chromium Markdown extraction + **HTML `<table>` → JSON arrays** + JSON-LD + headings/links + automatic ad & cookie-banner blocking |
| **`map`** | Discover internal links and `sitemap.xml` URLs with glob filtering |
| **`crawl`** | Bounded multi-page BFS crawl returning clean RAG-ready Markdown per URL |
| **`audit`** | Automated desktop (`1280px`) + mobile (`390px`) QA audit: console errors, broken images, horizontal overflow, WCAG contrast & Core Web Vitals |
| **`brand`** | Extract SVG/PNG logos, CSS color palettes, typography/fonts & social links from any domain or company email |
| **`pdf_extract_ocr`** | Extract text, metadata & run multi-language **Tesseract OCR** on PDFs up to **50 MB** |
| **`screenshot`** | Full-page or viewport retina PNG/JPEG/WebP screenshots with cookie-banner & chat-widget blocking |
| **`pdf`** | Render any URL or raw HTML to print-ready A4/Letter PDF in real Chromium |
| **`diagram`** | Render **Mermaid v11** or **GraphViz DOT** diagrams to crisp PNG/WebP/SVG/PDF |
| **`email_parse`** | Parse raw `.eml` / RFC 5322 emails into clean Markdown + extracted **`otp_codes[]`** & **`verification_links[]`** |

## Quick Input Examples

### 1. Scrape a pricing page (Markdown + structured tables)
```json
{
  "operation": "scrape",
  "url": "https://example.com",
  "options": { "include_tables": true, "include_jsonld": true }
}
```

### 2. Batch Brand Kit extraction
```json
{
  "operation": "brand",
  "urls": ["stripe.com", "linear.app", "vercel.com"]
}
```

### 3. Desktop + Mobile Frontend QA Audit
```json
{
  "operation": "audit",
  "url": "https://example.com"
}
```

### 4. Scanned PDF OCR (up to 50 MB)
```json
{
  "operation": "pdf_extract_ocr",
  "url": "https://example.com/invoice.pdf",
  "options": { "ocr": true, "lang": "eng" }
}
```

## Pricing & Direct Recurring Plans (Zero Apify Compute Overhead)

This Actor uses transparent **Apify Pay-per-Event (PPE)** billing — you are only charged for successful operations.

Running recurring jobs, high-volume pipelines, or scheduled captures? Connect **directly to Shotmint** for predictable flat monthly billing (save **2 months on annual**), **zero Apify compute overhead**, built-in **Scheduled Snapshots**, **ProofVault RFC 3161 Compliance Archives**, and **1-click OAuth 2.1 MCP access**:

| Plan | Monthly *(FOUNDING20 × 3 mo)* | Annual (2 mo free) | Credits / mo | Scheduled Snapshots | Highlights |
| --- | ---: | ---: | ---: | ---: | --- |
| **Free** | €0 | — | 15 | 1 (weekly/monthly) | Instant key (`POST /v1/keys/free`), no card |
| **Starter** | **€12/mo** *(reg. €15)* | €150/yr | 3,000 | 3 (daily+) | All 51 MCP tools & APIs, 10 watchdog monitors |
| **Pro** *(Most Popular)* | **€31.20/mo** *(reg. €39)* | €390/yr | 15,000 | 30 | **ProofVault RFC 3161 archives (12-mo retention)**, visual diffs, 50 watchdogs |
| **Agency** | **€103.20/mo** *(reg. €129)* | €1,290/yr | 75,000 | 200 | **ProofVault RFC 3161 archives (36-mo retention)**, 200 watchdogs |

- **Compare & subscribe (`FOUNDING20` auto-applied):** [Starter €12/mo](https://shotmint.creasework.com/pricing?ref=apify) · [**Pro €31.20/mo**](https://shotmint.creasework.com/pricing?ref=apify) · [Agency €103.20/mo](https://shotmint.creasework.com/pricing?ref=apify)
- **One-off jobs from €3** (+ prepaid packs €9 / €29 / €79, never expire): https://shotmint.creasework.com/pricing?ref=apify

### What's Included on Direct Shotmint Plans
- **Scheduled Snapshots & Visual Diff (`/snapshot-watch`):** Automate recurring URL-to-PDF, full-page screenshot, and pixel-by-pixel diff captures with webhook alerts — no external cron required. Manage live at https://shotmint.creasework.com/schedules.
- **ProofVault RFC 3161 Compliance Archiving (`/compliance-archive`):** Full-page PNG + A4 PDF + raw served HTML + rendered DOM + headers + SHA-256 manifest + independent `freetsa.org` RFC 3161 timestamp + offline OpenSSL verification & `/verify/:id` proof page *(technical capture with independent timestamp — not a notary, bailiff, or eIDAS-qualified timestamp)*.
- **51-Tool Remote OAuth 2.1 MCP Server (`/mcp-server`):** Connect Claude Desktop, Cursor, Windsurf, or custom AI agents directly to `https://shotmint.creasework.com/mcp` (Streamable HTTP, zero local Playwright containers).

## Direct API Quick Start (< 60 Seconds)

```bash
# 1. Mint a free API key (15 credits/month, no signup or card)
curl -X POST https://shotmint.creasework.com/v1/keys/free

# 2. Render any URL to print-ready A4 PDF
curl -X POST https://shotmint.creasework.com/v1/pdf \
  -H "X-API-Key: YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","format":"A4","print_background":true}' \
  --output page.pdf
```

## Powered by Shotmint (Creasework)

- Pricing & Direct Subscriptions: https://shotmint.creasework.com/pricing
- 51-Tool Remote MCP Server (OAuth 2.1): https://shotmint.creasework.com/mcp-server
- Scheduled Snapshots & Visual Diff: https://shotmint.creasework.com/snapshot-watch
- ProofVault RFC 3161 Compliance Archiving: https://shotmint.creasework.com/compliance-archive
- API Documentation & OpenAPI: https://shotmint.creasework.com/docs
- Support: hello@creasework.com

---

## Creasework B2B Suite & Founding Rate

- **Shotmint Direct (20% off first 3 months auto-applied at checkout via `FOUNDING20`):** [shotmint.creasework.com/pricing](https://shotmint.creasework.com/pricing?ref=apify)
- **6 Sibling Live B2B APIs:** [DocParse](https://docparse.creasework.com/pricing?ref=apify) (Invoice OCR / FEC) · [VatProof](https://vatproof.creasework.com/pricing?ref=apify) (EU VAT / SIRET / Factur-X) · [LeadLens](https://leadlens.creasework.com/pricing?ref=apify) (B2B Enrichment) · [GeoPulse](https://geopulse.creasework.com/pricing?ref=apify) (AI-SEO / `llms.txt`) · [ShipCheck](https://shipcheck.creasework.com/pricing?ref=apify) (Site Audit / CI) · [RegWatch](https://regwatch.creasework.com/pricing?ref=apify) (Pricing / ToS Diff)
- **All-Access Agency Pass (€199/mo · all 7 APIs / 83 MCP tools):** [creasework.com/#agency-pass](https://creasework.com/#agency-pass)
- **RapidAPI Marketplace (8 Public APIs):** [rapidapi.com/team/creasework-creasework-default](https://rapidapi.com/team/creasework-creasework-default)
