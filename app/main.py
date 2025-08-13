from fastapi import FastAPI, Request, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import os
from groq import Groq
from pydantic import BaseModel
import PyPDF2
import io

# Manual .env file loading
def load_env_manual():
    env_path = os.path.join(os.path.dirname(__file__), '..', '.env')
    if os.path.exists(env_path):
        with open(env_path, 'r') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, value = line.split('=', 1)
                    os.environ[key] = value
        print("✅ Loaded .env file manually")
    else:
            print(f"❌ .env file not found at: {env_path}")

# Load environment variables manually
load_env_manual()

# Get the API key
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    print("❌ GROQ_API_KEY still not found")
    print("Available env vars:", [k for k in os.environ.keys() if 'GROQ' in k])
    exit(1)

print("✅ Loaded key:", GROQ_API_KEY[:8], "...")

# Create Groq client
client = Groq(api_key=GROQ_API_KEY)

# Store uploaded document content
document_content = ""

# Define request models
class ChatRequest(BaseModel):
    message: str

# FastAPI app
app = FastAPI()

# CORS (optional for frontend testing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AI Document Search API is running"}

@app.post("/upload-document")
async def upload_document(file: UploadFile = File(...)):
    global document_content
    
    try:
        if file.filename.endswith('.pdf'):
            # Read PDF content
            content = await file.read()
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(content))
            
            # Extract text from all pages
            text_content = ""
            for page in pdf_reader.pages:
                text_content += page.extract_text() + "\n"
            
            document_content = text_content
            print(f"✅ Uploaded PDF: {file.filename}, Pages: {len(pdf_reader.pages)}")
            
            return {
                "message": f"Document uploaded successfully! Pages: {len(pdf_reader.pages)}",
                "filename": file.filename,
                "pages": len(pdf_reader.pages)
            }
        else:
            return {"error": "Only PDF files are supported"}
            
    except Exception as e:
        print(f"❌ Upload error: {str(e)}")
        return {"error": f"Upload failed: {str(e)}"}

@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        user_message = request.message
        
        # Create context-aware prompt
        if document_content:
            prompt = f"""You are a helpful AI assistant. The user has uploaded a document with the following content:

{document_content}

User's question: {user_message}

Please answer the user's question based on the document content. If the question cannot be answered from the document, say so politely."""
        else:
            prompt = f"""You are a helpful AI assistant. The user asks: {user_message}

Please provide a helpful response."""
        
        print(f"Sending message to Groq: {user_message[:50]}...")

        # Send message to Groq
        response = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=[{"role": "user", "content": prompt}]
        )

        bot_reply = response.choices[0].message.content
        print(f"Groq response: {bot_reply[:50]}...")
        return {"reply": bot_reply}
        
    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        print(f"Error type: {type(e)}")
        return {"error": str(e)}
