# from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser
from app.core.config import OPENAI_API_KEY
from langchain_community.chat_models import ChatOllama

def build_qa_chain(vectorstore):
    retriever = vectorstore.as_retriever(search_kwargs={"k": 5}) # reduce for faster response

    # llm = ChatOpenAI(
    #     model="gpt-4o-mini",
    #     temperature=0,
    #     api_key=OPENAI_API_KEY
    # )

    llm = ChatOllama(
        model="gemma3:4b",
        temperature=0
    )

    prompt = ChatPromptTemplate.from_template("""
    You are a helpful AI assistant.

    Answer ONLY from the provided context.
    If the answer is not in the context, say "I don't know".

    Chat History:
    {chat_history}
    
    Context:
    {context}

    Question:
    {question}
    """)

    def format_docs(docs):
        return "\n\n".join(doc.page_content for doc in docs)

    chain = (
        {
            "context": lambda x: format_docs(retriever.invoke(x["question"])),
            "question": lambda x: x["question"],
            "chat_history": lambda x: x.get("chat_history", "")
        }
        | prompt
        | llm
        | StrOutputParser()
    )

    return chain