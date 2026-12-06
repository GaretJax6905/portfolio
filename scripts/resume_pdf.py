"""Regenerate public/Thomas-Moylan-Resume.pdf from the built résumé page.

Usage (from the repo root, after `npm run build`):
    npx vite preview --port 4173 &
    python scripts/resume_pdf.py http://localhost:4173/portfolio/
Uses the page's print stylesheet, so the PDF matches Print → Save as PDF.
Needs: pip install playwright && playwright install chromium (or pass --chrome PATH).
"""

import sys

from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173/portfolio/"
chrome = sys.argv[sys.argv.index("--chrome") + 1] if "--chrome" in sys.argv else None

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
    page = browser.new_page()
    page.goto(base + "#/resume")
    page.wait_for_selector("#resume-title")
    page.emulate_media(media="print")
    page.pdf(
        path="public/Thomas-Moylan-Resume.pdf",
        format="Letter",
        margin={"top": "0.6in", "bottom": "0.6in", "left": "0.7in", "right": "0.7in"},
        print_background=False,
    )
    browser.close()
print("wrote public/Thomas-Moylan-Resume.pdf")
