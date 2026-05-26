import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser
from langchain_core.messages import HumanMessage, AIMessage
from operator import itemgetter

load_dotenv()

class RagPipeline:
    def __init__(self, global_index_path="faiss_index_global"):
        self.embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
        self.llm = ChatGroq(
            groq_api_key=os.getenv("GROQ_API_KEY"),
            model_name="llama-3.3-70b-versatile"
        )
        self.chat_history = []
        
        # Try loading vector DB in priority order:
        # 1. data/vector_db (built from downloaded fitness PDFs)
        # 2. faiss_index_global (legacy/fallback)
        fitness_db_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "vector_db")
        
        if os.path.exists(fitness_db_path) and os.path.exists(os.path.join(fitness_db_path, "index.faiss")):
            self.vector_store = FAISS.load_local(fitness_db_path, self.embeddings, allow_dangerous_deserialization=True)
            print(f"Fitness knowledge base loaded from {fitness_db_path}")
            # Also merge legacy index if it exists
            if os.path.exists(global_index_path) and os.path.exists(os.path.join(global_index_path, "index.faiss")):
                legacy_store = FAISS.load_local(global_index_path, self.embeddings, allow_dangerous_deserialization=True)
                self.vector_store.merge_from(legacy_store)
                print("Legacy index merged.")
        elif os.path.exists(global_index_path):
            self.vector_store = FAISS.load_local(global_index_path, self.embeddings, allow_dangerous_deserialization=True)
            print("Legacy global index loaded.")
        else:
            self.vector_store = None
            print("No knowledge base found. Run build_vector_db.py or upload a PDF.")

    def ingest_pdf(self, pdf_path):
        """
        Extract text from PDF, chunk it, and update the vector store.
        """
        print(f"Ingesting PDF: {pdf_path}")
        loader = PyMuPDFLoader(pdf_path)
        documents = loader.load()
        
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
        chunks = text_splitter.split_documents(documents)
        
        if self.vector_store is None:
            self.vector_store = FAISS.from_documents(chunks, self.embeddings)
        else:
            self.vector_store.add_documents(chunks)
        
        # Save updated index
        self.vector_store.save_local("faiss_index_combined")
        print("PDF ingested and vector store updated.")

    def get_response(self, query):
        """
        Perform RAG using LCEL (LangChain Expression Language).
        """
        if self.vector_store is None:
            return "Knowledge base not initialized. Please upload a PDF first."
            
        retriever = self.vector_store.as_retriever(search_kwargs={"k": 5})
        
        # Setup modern prompt
        contextualize_q_system_prompt = (
            "Given a chat history and the latest user question "
            "which might reference context in the chat history, "
            "formulate a standalone question which can be understood "
            "without the chat history. Do NOT answer the question, "
            "just reformulate it if needed and otherwise return it as is."
        )
        contextualize_q_prompt = ChatPromptTemplate.from_messages(
            [
                ("system", contextualize_q_system_prompt),
                MessagesPlaceholder("chat_history"),
                ("human", "{input}"),
            ]
        )
        
        # QA Prompt
        qa_system_prompt = (
            "You are a professional fitness coach with access to a comprehensive database of workout programs, "
            "exercise instructions, sets & reps schemes, muscle group targeting, and training plans. "
            "Prioritize the user's specific fitness plan context from the provided documents. "
            "If information is missing from the context, use your general fitness knowledge. "
            "Be motivational, clear, and actionable. Include specific exercises, sets, reps, and rest periods when relevant.\n\n"
            "Context: {context}"
        )
        qa_prompt = ChatPromptTemplate.from_messages(
            [
                ("system", qa_system_prompt),
                MessagesPlaceholder("chat_history"),
                ("human", "{input}"),
            ]
        )

        # Build LCEL chain
        def format_docs(docs):
            return "\n\n".join(doc.page_content for doc in docs)

        # Retrieve documents - ensure retriever gets a string, not a dict
        context = itemgetter("input") | retriever | format_docs
        
        # Combined chain
        rag_chain = (
            RunnablePassthrough.assign(context=context)
            | qa_prompt
            | self.llm
            | StrOutputParser()
        )
        
        # Invoke
        response = rag_chain.invoke({
            "input": query,
            "chat_history": self.chat_history
        })
        
        # Update memory
        self.chat_history.append(HumanMessage(content=query))
        self.chat_history.append(AIMessage(content=response))
        # Keep last 10 messages for context
        if len(self.chat_history) > 10:
            self.chat_history = self.chat_history[-10:]
            
        return response

# Singleton instance
rag_pipeline = None

def get_rag_pipeline():
    global rag_pipeline
    if rag_pipeline is None:
        rag_pipeline = RagPipeline()
    return rag_pipeline
