from app.services.vector_service import semantic_search

from app.services.llm_service import llm


def ask_rag(question: str):

    articles = semantic_search(
        question
    )

    context = "\n\n".join(
        [
            article["title"]
            for article in articles
        ]
    )

    prompt = f"""
You are a financial market analyst.

Context:

{context}

Question:

{question}

Answer using only the context.
"""

    response = llm.invoke(
        prompt
    )

    return {
        "question": question,
        "answer": response.content,
        "sources": articles
    }