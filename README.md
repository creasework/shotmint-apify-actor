# Shotmint All-in-One Web Scrape, QA Audit, Brand Kit, PDF OCR & Diagram Toolkit

Run **10 deterministic Chromium, Document, Brand & Visual operations** from one lightweight Apify Actor — zero browser maintenance, zero proxy headaches, clean structured JSON output ready for AI agents, RAG pipelines, n8n, Make, and LangChain.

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

## Powered by Shotmint

- Full REST API & 54-tool Remote MCP Server: https://shotmint.creasework.com
- API Documentation: https://shotmint.creasework.com/docs
- Support: hello@creasework.com
