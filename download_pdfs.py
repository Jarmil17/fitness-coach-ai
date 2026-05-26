"""
Fitelo Diet PDF Crawler & Downloader
Crawls fitelo.co/diet/ recursively and downloads newly discovered PDFs.

Usage:
    python download_pdfs.py                 # Full crawl
    python download_pdfs.py --max-pages 50  # Limit number of pages to scan (for testing)
"""

import os
import sys
import json
import time
import argparse
import hashlib
import requests
from datetime import datetime
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup
from collections import deque

# ─── Configuration ──────────────────────────────────────────────
START_URL = "https://fitelo.co/diet/"
ALLOWED_DOMAIN = "fitelo.co"
PDF_DIR = os.path.join(os.path.dirname(__file__), "data", "diet_pdfs")
LOG_FILE = os.path.join(os.path.dirname(__file__), "data", "download_log.json")
REQUEST_DELAY = 1.0  # seconds between requests
MAX_RETRIES = 3
RETRY_BACKOFF = 2  # exponential backoff multiplier

HEADERS = {
    "User-Agent": "FitCoachAI/2.0 (Educational diet chatbot project) Mozilla/5.0",
    "Accept-Encoding": "identity"  # Disable gzip to fix broken fitelo.co header support
}


# ─── Helpers ────────────────────────────────────────────────────
def load_download_log() -> dict:
    """Load existing download log or create a new one."""
    if os.path.exists(LOG_FILE):
        with open(LOG_FILE, "r", encoding="utf-8") as f:
            log = json.load(f)
            # Support both old arrays (downloads) and new names required by user (downloaded_files)
            if "downloaded_files" not in log:
                # Migrate old log format if needed
                log["downloaded_files"] = [d.get("filename", "") for d in log.get("downloads", [])]
            return log
    return {"downloaded_files": [], "seen_urls": []}


def save_download_log(log: dict):
    """Save download log to disk."""
    os.makedirs(os.path.dirname(LOG_FILE), exist_ok=True)
    with open(LOG_FILE, "w", encoding="utf-8") as f:
        json.dump(log, f, indent=2, ensure_ascii=False)


def safe_filename(url: str) -> str:
    """Extract a safe filename from a URL."""
    parsed = urlparse(url)
    name = os.path.basename(parsed.path)
    if not name or not name.endswith(".pdf"):
        name = hashlib.md5(url.encode()).hexdigest() + ".pdf"
    # Ensure it's safe for Windows
    name = "".join([c for c in name if c.isalpha() or c.isdigit() or c in ' ._-']).rstrip()
    return name


def is_internal(url: str) -> bool:
    """Check if a URL belongs to the allowed domain."""
    domain = urlparse(url).netloc
    return ALLOWED_DOMAIN in domain


def fetch_page(url: str, session: requests.Session) -> BeautifulSoup | None:
    """Fetch a web page and return parsed BeautifulSoup, or None on failure."""
    for attempt in range(MAX_RETRIES):
        try:
            resp = session.get(url, headers=HEADERS, timeout=30)
            if resp.status_code == 200 and "text/html" in resp.headers.get("content-type", ""):
                return BeautifulSoup(resp.text, "lxml")
            return None
        except requests.RequestException as e:
            wait = RETRY_BACKOFF ** attempt
            print(f"  [!] Attempt {attempt + 1}/{MAX_RETRIES} failed for {url}: {e}")
            if attempt < MAX_RETRIES - 1:
                time.sleep(wait)
    return None


def download_pdf(url: str, dest_path: str, session: requests.Session) -> bool:
    """Download a PDF file with retry handling. Returns True on success."""
    for attempt in range(MAX_RETRIES):
        try:
            resp = session.get(url, headers=HEADERS, timeout=60, stream=True)
            resp.raise_for_status()

            content_type = resp.headers.get("content-type", "")
            if "pdf" not in content_type and not url.lower().endswith(".pdf"):
                print(f"  [!] Skipping {url} -- not a PDF (content-type: {content_type})")
                return False

            with open(dest_path, "wb") as f:
                for chunk in resp.iter_content(chunk_size=8192):
                    f.write(chunk)
            return True
        except requests.RequestException as e:
            wait = RETRY_BACKOFF ** attempt
            print(f"  [!] Download attempt {attempt + 1}/{MAX_RETRIES} failed: {e}")
            if attempt < MAX_RETRIES - 1:
                time.sleep(wait)
    return False


# ─── Crawl Logic ────────────────────────────────────────────────
def main():
    parser = argparse.ArgumentParser(description="Recursive crawler for Fitelo Diet PDFs")
    parser.add_argument("--max-pages", type=int, default=1000,
                        help="Maximum number of HTML pages to scan")
    parser.add_argument("--max-depth", type=int, default=5,
                        help="Maximum crawl depth")
    args = parser.parse_args()

    os.makedirs(PDF_DIR, exist_ok=True)
    log = load_download_log()
    seen_urls = set(log.get("seen_urls", []))
    downloaded_files = set(log.get("downloaded_files", []))

    session = requests.Session()
    
    # BFS Queue: (URL, Depth)
    queue = deque([(START_URL, 0)])
    visited_pages = set()
    found_pdfs = set()

    print("=" * 60)
    print("STARTING RECURSIVE CRAWLER")
    print(f"Start URL: {START_URL}")
    print(f"Max pages: {args.max_pages}")
    print("=" * 60)

    # ── Phase 1: Crawl for PDFs ──
    pages_scanned = 0
    while queue and pages_scanned < args.max_pages:
        url, depth = queue.popleft()
        
        # Normalize URL to avoid dupes 
        clean_url = url.split("#")[0].rstrip("/")
        if clean_url in visited_pages or depth > args.max_depth:
            continue
            
        visited_pages.add(clean_url)
        pages_scanned += 1
        
        if pages_scanned % 10 == 0 or pages_scanned == 1:
            print(f"Scanning page {pages_scanned} (Depth: {depth}): {url}")
            
        soup = fetch_page(url, session)
        if not soup:
            time.sleep(REQUEST_DELAY)
            continue
            
        # Extract links
        for a_tag in soup.find_all("a", href=True):
            href = a_tag["href"]
            full_url = urljoin(url, href).split("#")[0]
            
            # Skip empty or external domains
            if not is_internal(full_url):
                continue
                
            # Check if PDF
            if full_url.lower().endswith(".pdf"):
                if full_url not in found_pdfs:
                    found_pdfs.add(full_url)
            else:
                # Normal internal link, add to queue
                clean_link = full_url.rstrip("/")
                if clean_link not in visited_pages:
                    queue.append((full_url, depth + 1))
                    
        time.sleep(REQUEST_DELAY)

    print(f"\n[OK] Scan complete. Pages scanned: {pages_scanned}")
    print(f"[OK] Total PDF links found: {len(found_pdfs)}")

    # ── Phase 2: Download PDFs ──
    print("\n" + "=" * 60)
    print("DOWNLOADING PDFs")
    print("=" * 60)
    
    downloaded_count = 0
    skipped_count = 0
    failed_count = 0

    for i, pdf_url in enumerate(sorted(found_pdfs), 1):
        filename = safe_filename(pdf_url)
        dest_path = os.path.join(PDF_DIR, filename)

        # Check if already downloaded
        if pdf_url in seen_urls and filename in downloaded_files and os.path.exists(dest_path):
            skipped_count += 1
            continue

        print(f"Downloading: {filename}")
        success = download_pdf(pdf_url, dest_path, session)

        if success:
            downloaded_count += 1
            seen_urls.add(pdf_url)
            downloaded_files.add(filename)
        else:
            failed_count += 1
            if os.path.exists(dest_path):
                os.remove(dest_path)

        time.sleep(REQUEST_DELAY)

    # Save updated log
    log["seen_urls"] = list(seen_urls)
    log["downloaded_files"] = list(downloaded_files)
    log["last_run"] = datetime.now().isoformat()
    save_download_log(log)

    # ── Summary ──
    print("\n" + "=" * 60)
    print("DOWNLOAD COMPLETE")
    print("=" * 60)
    print(f"  Downloaded:  {downloaded_count} new PDFs")
    print(f"  Skipped:     {skipped_count} (already existed)")
    print(f"  Failed:      {failed_count}")
    print(f"  Saved to:    {PDF_DIR}")


if __name__ == "__main__":
    main()
