import os
import pandas as pd
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_community.document_loaders import PyMuPDFLoader

def initialize_global_knowledge(file_path: str):
    """
    Load global fitness knowledge from the project's CSV/PDF and curated sources.
    """
    print(f"Loading global knowledge from {file_path}...")
    
    if not os.path.exists(file_path):
        print(f"Warning: File {file_path} not found. Starting with empty knowledge base.")
        return None

    knowledge_texts = []

    # Handle PDF
    if file_path.lower().endswith('.pdf'):
        print("Processing PDF file...")
        loader = PyMuPDFLoader(file_path)
        docs = loader.load()
        knowledge_texts.extend([doc.page_content for doc in docs])
    
    # Handle CSV
    elif file_path.lower().endswith('.csv'):
        print("Processing CSV file...")
        df = pd.read_csv(file_path)
        
        # Extract useful information for the knowledge base
        # We'll focus on exercises and nutrition from the CSV
        
        # Process exercises
        if 'Name of Exercise' in df.columns:
            exercises = df[['Name of Exercise', 'Target Muscle Group', 'Benefit', 'Difficulty Level']].drop_duplicates()
            for _, row in exercises.iterrows():
                text = f"Exercise: {row['Name of Exercise']}\nTarget Muscle: {row['Target Muscle Group']}\nBenefit: {row['Benefit']}\nDifficulty: {row['Difficulty Level']}"
                knowledge_texts.append(text)
    
    # Curated expert advice
    expert_advice = [
        "Muscle Building: Focus on progressive overload. Increase weight or repetitions every 1-2 weeks.",
        "Fat Loss: Maintain a caloric deficit of 300-500 calories. Prioritize high-protein intake to preserve muscle.",
        "Injury Prevention: Always perform dynamic warm-ups for 8-10 minutes before lifting weights.",
        "Nutrition: Consume 1.6g to 2.2g of protein per kg of body weight for optimal muscle recovery.",
        "Hydration: Aim for at least 3-4 liters of water daily, especially on workout days."
    ]
    knowledge_texts.extend(expert_advice)
    
    # Split text into chunks
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    docs = [Document(page_content=t) for t in knowledge_texts]
    chunks = text_splitter.split_documents(docs)
    
    # Initialize FAISS with HuggingFace embeddings
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vector_store = FAISS.from_documents(chunks, embeddings)
    
    # Save the index locally
    vector_store.save_local("faiss_index_global")
    print("Global knowledge base initialized and saved.")
    
    return vector_store

if __name__ == "__main__":
    # You can point this to your preferred knowledge source (CSV or PDF)
    # Use raw string (r"path") for Windows paths to avoid backslash issues
    knowledge_source = r"uploads\ExerciseBook.pdf"
    
    if not os.path.exists(knowledge_source):
        # Fallback to default CSV if PDF doesn't exist
        print(f"Warning: {knowledge_source} not found. Falling back to CSV.")
        knowledge_source = "Final_data_with_synthetic_body_metrics.csv"
        
    initialize_global_knowledge(knowledge_source)
