"""
FAISS Vector DB Builder
Loads processed chunks and builds a FAISS vector database for the RAG chatbot.

Usage:
    python build_vector_db.py
"""

import os
import json
import glob
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document

# ─── Configuration ──────────────────────────────────────────────
CHUNKS_DIR = os.path.join(os.path.dirname(__file__), "data", "processed_chunks")
VECTOR_DB_DIR = os.path.join(os.path.dirname(__file__), "data", "vector_db")
EMBEDDING_MODEL = "all-MiniLM-L6-v2"
BATCH_SIZE = 500  # Process documents in batches to manage memory


# ─── Main ───────────────────────────────────────────────────────
def main():
    os.makedirs(VECTOR_DB_DIR, exist_ok=True)

    # Load all chunk JSON files
    chunk_files = sorted(glob.glob(os.path.join(CHUNKS_DIR, "*.json")))
    if not chunk_files:
        print(f"No chunk files found in {CHUNKS_DIR}")
        print("Run process_pdfs.py first to process downloaded PDFs.")
        return

    print("=" * 60)
    print("BUILDING FAISS VECTOR DATABASE")
    print("=" * 60)
    print(f"Found {len(chunk_files)} chunk files\n")

    # Load all chunks into Document objects
    documents = []
    for chunk_file in chunk_files:
        filename = os.path.basename(chunk_file)
        try:
            with open(chunk_file, "r", encoding="utf-8") as f:
                chunks = json.load(f)
            
            for chunk in chunks:
                # Support both old format (content, metadata dict) and new format (text, source_pdf, page_number)
                text_content = chunk.get("text", chunk.get("content", ""))
                
                # Build metadata from new format or fallback to old
                metadata = {
                    "source_pdf": chunk.get("source_pdf", chunk.get("metadata", {}).get("source_file", "unknown")),
                    "page_number": chunk.get("page_number", chunk.get("metadata", {}).get("page_number", 1))
                }
                
                doc = Document(
                    page_content=text_content,
                    metadata=metadata
                )
                documents.append(doc)
        except Exception as e:
            print(f"  [!] Failed to load {filename}: {e}")

    if not documents:
        print("No documents loaded. Cannot build vector database.")
        return

    print(f"  Total documents loaded: {len(documents)}")
    print(f"  Source PDFs: {len(chunk_files)}")

    # Initialize embeddings
    print(f"\n  Loading embedding model: {EMBEDDING_MODEL}...")
    embeddings = HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL)

    # Build FAISS index in batches
    print("  Building FAISS index...")
    vector_store = None

    for i in range(0, len(documents), BATCH_SIZE):
        batch = documents[i:i + BATCH_SIZE]
        batch_num = (i // BATCH_SIZE) + 1
        total_batches = (len(documents) + BATCH_SIZE - 1) // BATCH_SIZE
        print(f"    Processing batch {batch_num}/{total_batches} ({len(batch)} documents)...")

        if vector_store is None:
            vector_store = FAISS.from_documents(batch, embeddings)
        else:
            vector_store.add_documents(batch)

    # Save the vector database
    vector_store.save_local(VECTOR_DB_DIR)

    # Calculate size
    total_size = 0
    for f in os.listdir(VECTOR_DB_DIR):
        fpath = os.path.join(VECTOR_DB_DIR, f)
        if os.path.isfile(fpath):
            total_size += os.path.getsize(fpath)

    print("\n" + "=" * 60)
    print("VECTOR DATABASE BUILT SUCCESSFULLY")
    print("=" * 60)
    print(f"  Documents indexed: {len(documents)}")
    print(f"  Source PDFs:       {len(chunk_files)}")
    print(f"  DB size:           {total_size / (1024 * 1024):.1f} MB")
    print(f"  Saved to:          {VECTOR_DB_DIR}")
    print(f"\nThe RAG chatbot will now use this combined knowledge base automatically.")


if __name__ == "__main__":
    main()
