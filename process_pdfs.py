"""
PDF Processor
Extracts text from downloaded workout and diet PDFs, cleans and chunks them.

Usage:
    python process_pdfs.py
"""

import os
import re
import json
import glob
from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

# ─── Configuration ──────────────────────────────────────────────
BASE_DIR = os.path.dirname(__file__)
PDF_DIRS = [
    os.path.join(BASE_DIR, "data", "fitness_pdfs"),
    os.path.join(BASE_DIR, "data", "diet_pdfs")
]
CHUNKS_DIR = os.path.join(BASE_DIR, "data", "processed_chunks")

CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200


# ─── Helpers ────────────────────────────────────────────────────
def clean_text(text: str) -> str:
    """Clean extracted PDF text: normalize whitespace, remove junk characters."""
    text = re.sub(r"\n{3,}", "\n\n", text)
    text = re.sub(r"[ \t]{2,}", " ", text)
    text = re.sub(r"[^\S\n]+", " ", text)
    lines = [line.strip() for line in text.split("\n")]
    text = "\n".join(lines)
    return text.strip()


def process_single_pdf(pdf_path: str, text_splitter: RecursiveCharacterTextSplitter) -> list[dict]:
    """Load a PDF, clean text, and split into chunks. Returns list of chunk dicts."""
    filename = os.path.basename(pdf_path)
    try:
        loader = PyMuPDFLoader(pdf_path)
        documents = loader.load()
    except Exception as e:
        print(f"  [!] Failed to load {filename}: {e}")
        return []

    if not documents:
        print(f"  [!] No text extracted from {filename}")
        return []

    # Clean text and add per-page metadata
    for i, doc in enumerate(documents):
        doc.page_content = clean_text(doc.page_content)
        doc.metadata["source_pdf"] = filename
        doc.metadata["page_number"] = i + 1

    # Filter out empty documents
    documents = [doc for doc in documents if doc.page_content.strip()]

    if not documents:
        print(f"  [!] No usable text after cleaning in {filename}")
        return []

    # Split into chunks
    chunks = text_splitter.split_documents(documents)

    # Convert to serializable dicts
    chunk_dicts = []
    for i, chunk in enumerate(chunks):
        chunk_dicts.append({
            "text": chunk.page_content,
            "source_pdf": filename,
            "page_number": chunk.metadata.get("page_number", 1)
        })

    return chunk_dicts


# ─── Main ───────────────────────────────────────────────────────
def main():
    os.makedirs(CHUNKS_DIR, exist_ok=True)

    # Gather PDFs from both fitness and diet directories
    pdf_files = []
    for folder in PDF_DIRS:
        if os.path.exists(folder):
            pdf_files.extend(glob.glob(os.path.join(folder, "*.pdf")))
    
    pdf_files = sorted(pdf_files)

    if not pdf_files:
        print(f"No PDF files found in {PDF_DIRS}")
        return

    print("=" * 60)
    print("PROCESSING PDFs (Fitness & Diet)")
    print("=" * 60)
    print(f"Found {len(pdf_files)} PDF files total\n")

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP,
        separators=["\n\n", "\n", ". ", " ", ""]
    )

    total_chunks = 0
    processed = 0
    failed = 0

    for i, pdf_path in enumerate(pdf_files, 1):
        filename = os.path.basename(pdf_path)
        print(f"  Processing: {filename}  ({i}/{len(pdf_files)})")

        chunks = process_single_pdf(pdf_path, text_splitter)
        if chunks:
            # Save chunks as JSON
            output_name = os.path.splitext(filename)[0] + ".json"
            output_path = os.path.join(CHUNKS_DIR, output_name)
            with open(output_path, "w", encoding="utf-8") as f:
                json.dump(chunks, f, indent=2, ensure_ascii=False)

            total_chunks += len(chunks)
            processed += 1
            print(f"    --> {len(chunks)} chunks saved")
        else:
            failed += 1

    # Summary
    print("\n" + "=" * 60)
    print("PROCESSING COMPLETE")
    print("=" * 60)
    print(f"  Processed:     {processed} PDFs")
    print(f"  Failed:        {failed} PDFs")
    print(f"  Total chunks:  {total_chunks}")
    print(f"  Saved to:      {CHUNKS_DIR}")


if __name__ == "__main__":
    main()
