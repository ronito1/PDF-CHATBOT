# PDF Uploader & Q&A Application – Technical Documentation

## Overview
This application is a full-stack PDF uploader and Q&A system that allows users to upload PDF documents, process them into vector embeddings, and ask questions about their content using a Large Language Model (LLM). The backend is built with FastAPI and leverages LangChain, OpenAI, and FAISS for document processing and retrieval. The frontend is built with React.

---

## Tech Stack

### Backend
- **Python 3.12**
- **FastAPI**: Web framework for building APIs
- **LangChain**: Framework for LLM-powered applications
- **OpenAI API**: Provides LLM (e.g., GPT-3.5-turbo) for answering questions
- **FAISS**: Vector database for efficient similarity search
- **PyPDFLoader**: Loads and parses PDF files
- **tiktoken**: Tokenizer for OpenAI models
- **dotenv**: Loads environment variables

### Frontend
- **React**: User interface
- **Axios**: HTTP client for API requests

---

## Application Architecture

### 1. User Flow
- User uploads a PDF via the frontend.
- The PDF is sent to the FastAPI backend.
- The backend extracts text, splits it into chunks, and creates vector embeddings using OpenAI.
- Embeddings are stored in a FAISS vectorstore.
- User can ask questions about the uploaded PDF.
- The backend retrieves relevant chunks using vector similarity and generates an answer using OpenAI's LLM.

### 2. Backend Components
- **FastAPI App**: Handles API endpoints for uploading PDFs, asking questions, and listing files.
- **CORS Middleware**: Allows frontend (localhost or deployed) to communicate with backend.
- **PDF Processing**: Uses `PyPDFLoader` to extract text from PDFs.
- **Text Splitting**: Uses `CharacterTextSplitter` to break text into manageable chunks.
- **Embeddings**: Uses `OpenAIEmbeddings` (from `langchain_openai`) to convert text chunks into vectors.
- **Vectorstore**: Uses `FAISS` to store and retrieve vectors for similarity search.
- **Conversational Retrieval Chain**: Uses LangChain's `ConversationalRetrievalChain` to combine retrieval and LLM answering.
- **Environment Variables**: `.env` file stores the OpenAI API key.

### 3. Frontend Components
- **React App**: Provides UI for uploading PDFs and asking questions.
- **API Integration**: Uses Axios to communicate with FastAPI backend.
- **File Upload**: Allows users to select and upload PDF files.
- **Chat/Q&A Interface**: Lets users ask questions and view answers.

---

## Key Python Libraries
- `fastapi`, `uvicorn`, `python-dotenv`, `langchain`, `langchain-openai`, `langchain-community`, `faiss-cpu`, `pypdf`, `tiktoken`, `openai`

---

## How It Works (Backend)

1. **PDF Upload**
   - Endpoint: `/upload-pdf/`
   - Receives a PDF file, saves it locally, and processes it.
   - Extracts text using `PyPDFLoader`.
   - Splits text into chunks with `CharacterTextSplitter`.
   - Generates vector embeddings for each chunk using `OpenAIEmbeddings`.
   - Stores embeddings in a FAISS vectorstore, mapped by a unique file ID.

2. **Ask Question**
   - Endpoint: `/ask-question/`
   - Receives a file ID and a user question.
   - Retrieves the corresponding vectorstore.
   - Uses `ConversationalRetrievalChain` to:
     - Retrieve relevant text chunks from the vectorstore.
     - Pass them to OpenAI's LLM (via API key) to generate an answer.
   - Returns the answer to the frontend.

3. **List PDFs**
   - Endpoint: `/list-pdfs/`
   - Returns a list of all uploaded PDFs and their IDs.

---

## How It Works (Frontend)

- User uploads a PDF and sees it listed.
- User selects a PDF and asks a question.
- The app sends the question and file ID to the backend.
- The answer is displayed in the UI.

---

## Environment Variables
- `.env` file in the backend directory:
  ```
  OPENAI_API_KEY=sk-...your-key...
  ```

---

## Security Notes
- The OpenAI API key should never be exposed in the frontend or committed to version control.
- The backend should validate file types and handle errors gracefully.

---

## Deployment
- Backend can be deployed on any server supporting Python and FastAPI (e.g., Vercel, Heroku, AWS, Azure).
- Frontend can be deployed on Vercel, Netlify, or any static hosting provider.
- For large files, consider using external storage or GitHub Releases for assets.

---

## Extending the App
- Add authentication for user-specific document storage.
- Support more file types (e.g., DOCX, TXT).
- Add persistent database for vectorstores (e.g., Pinecone, ChromaDB).
- Improve UI/UX for better user experience.

---

## References
- [LangChain Documentation](https://python.langchain.com/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [OpenAI API Docs](https://platform.openai.com/docs/)
- [FAISS](https://github.com/facebookresearch/faiss)

---

For any further technical details, review the codebase or reach out to the project maintainer.
