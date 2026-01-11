# from fastapi import FastAPI, Form

# app = FastAPI()

# @app.get('/')
# def read_root():
#     return {'Ping': 'Pong'}

# @app.get('/pipelines/parse')
# def parse_pipeline(pipeline: str = Form(...)):
#     return {'status': 'parsed'}
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)





class Node(BaseModel):
    id: str


class Edge(BaseModel):
    source: str
    target: str


class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


@app.get("/") #Confirms backend is running,
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")  #Frontend sends pipeline graph
def parse_pipeline(pipeline: Pipeline):  #Counts nodes & edges,Validates DAG structure,Returns validation results
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    # -----------------------------
    # DAG check using Kahn's algorithm
    # -----------------------------
    graph: Dict[str, List[str]] = {}
    indegree: Dict[str, int] = {}

    for node in pipeline.nodes:   #Ensures every node exists in the graph
        graph[node.id] = []
        indegree[node.id] = 0

    for edge in pipeline.edges:
        graph[edge.source].append(edge.target)
        indegree[edge.target] += 1

    queue = [n for n in indegree if indegree[n] == 0] #Start with nodes having no dependencies
    visited = 0

    while queue:
        current = queue.pop(0)
        visited += 1                    #if a cycle exists:
                                        #Some nodes will never reach indegree = 0
                                        #visited < num_nodes
        for neighbor in graph[current]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    is_dag = visited == num_nodes

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag,
    }
