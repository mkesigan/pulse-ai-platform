from langgraph.graph import StateGraph
from langgraph.graph import END

from app.agents.state import (
    MarketState
)

from app.agents.nodes import (
    collect_news_node,
    embed_news_node,
    report_node,
    sentiment_node,
    risk_node,
    decision_node,
    alert_node
)


workflow = StateGraph(
    MarketState
)

workflow.add_node(
    "collect_news",
    collect_news_node
)

workflow.add_node(
    "embed_news",
    embed_news_node
)

workflow.add_node(
    "report",
    report_node
)

workflow.add_node(
    "sentiment",
    sentiment_node
)

workflow.add_node(
    "risk",
    risk_node
)

workflow.add_node(
    "decision",
    decision_node
)

workflow.add_node(
    "alert",
    alert_node
)


workflow.set_entry_point(
    "collect_news"
)

workflow.add_edge(
    "collect_news",
    "embed_news"
)

workflow.add_edge(
    "embed_news",
    "report"
)

workflow.add_edge(
    "report",
    "sentiment"
)

workflow.add_edge(
    "sentiment",
    "risk"
)

workflow.add_edge(
    "risk",
    "decision"
)

workflow.add_edge(
    "decision",
    "alert"
)

workflow.add_edge(
    "alert",
    END
)


graph = workflow.compile()