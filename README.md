# DAG workflow

This project is a node-based pipeline builder built using **React (React Flow)** on the frontend and **FastAPI** on the backend.  
Users can visually construct a pipeline, submit it, and receive backend analysis including node count, edge count, and DAG validation.

---

## How to Run the Project Locally

The project consists of:
- **Frontend**: React + React Flow
- **Backend**: Python + FastAPI

Follow the steps below to run the project on any machine.

---

## Prerequisites

Ensure the following are installed:

- **Node.js** (v16+ recommended)  
  https://nodejs.org

- **Python** (v3.10+)  
  https://www.python.org

Verify installations:

```bash
node --version
npm --version
python --version
```

Clone the Repository

Backend Setup (FastAPI)

Navigate to backend directory
```bash
cd backend
```

Create and activate a virtual environment
```bash
python -m venv venv
venv\Scripts\activate
```

Install backend dependencies
```bash
pip install -r requirements.txt
```

Start the FastAPI server
```bash
python -m uvicorn main:app --reload
```

Backend will be available at:

```bash
http://localhost:8000
```

Frontend Setup (React)

Open a new terminal
<br/>
Keep the backend running and open a second terminal.

Navigate to frontend directory
```bash
cd frontend
```

Install frontend dependencies
```bash
npm install
```

Start the frontend app
```bash
npm start
```

Frontend will be available at:
```bash
http://localhost:3000
```

Using the Application

- Open the app at http://localhost:3000
- Build a pipeline using drag-and-drop nodes
- Click Submit
- An alert will display:
<ul> Number of nodes </ul>
<ul> Number of edges </ul>
<ul> Whether the pipeline is a DAG </ul>

 
