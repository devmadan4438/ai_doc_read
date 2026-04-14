from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
# from langchain_community.embeddings import HuggingFaceEmbeddings
import os
from app.core.config import VECTOR_DIR
from langchain_community.embeddings import OllamaEmbeddings

# embeddings = HuggingFaceEmbeddings(
#     model_name="all-MiniLM-L6-v2"
# )
embeddings = OllamaEmbeddings(
    model="nomic-embed-text"
)
def create_vector_store(docs, filename):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100
    )

    split_docs = splitter.split_documents(docs)
    
    for doc in split_docs:
        doc.metadata["source"] = filename

    db = FAISS.from_documents(split_docs, embeddings)

    path = os.path.join(VECTOR_DIR, filename)
    db.save_local(path)

def load_vector_store(filename):
    path = os.path.join(VECTOR_DIR, filename)
    return FAISS.load_local(path, embeddings, allow_dangerous_deserialization=True)