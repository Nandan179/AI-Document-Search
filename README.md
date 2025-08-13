# AI-DOCUMENT-SEARCH

An intelligent document analysis system powered by Groq AI that allows users to upload PDF documents and ask questions about their content.

## Features

- **PDF Document Upload**: Upload and process PDF documents
- **AI-Powered Chat**: Ask questions about uploaded documents using Groq AI
- **Real-time Processing**: Instant document analysis and question answering
- **Modern Web Interface**: Clean, responsive React frontend with dark theme
- **FastAPI Backend**: High-performance Python backend with automatic API documentation

## Tech Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **Groq AI**: High-performance AI model for document understanding
- **PyPDF2**: PDF text extraction and processing
- **Python**: Core programming language

### Frontend
- **React**: Modern JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Vite**: Fast build tool and development server

## Prerequisites

- Python 3.8+
- Node.js 16+
- Groq API key

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/AI-Document-Search.git
cd AI-Document-Search
```

### 2. Backend Setup
```bash
# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Environment Configuration
Create a `.env` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key_here
```

Get your API key from [Groq Console](https://console.groq.com/keys)

## Usage

### 1. Start the Backend
```bash
# From the root directory
python -m uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`

### 2. Start the Frontend
```bash
# From the frontend directory
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Use the Application
1. Open your browser and go to `http://localhost:5173`
2. Upload a PDF document using the upload interface
3. Ask questions about the document content
4. Get intelligent AI-powered answers

## API Endpoints

- `GET /`: Health check endpoint
- `POST /upload-document`: Upload PDF documents
- `POST /chat`: Chat with AI about uploaded documents

## Project Structure

```
AI-Document-Search/
├── app/                    # FastAPI backend
│   ├── __init__.py
│   └── main.py            # Main application file
├── frontend/              # React frontend
│   ├── src/
│   │   ├── Components/
│   │   │   └── Chat.jsx   # Main chat component
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── tailwind.config.js
├── requirements.txt        # Python dependencies
├── .env                   # Environment variables (not in git)
├── .gitignore            # Git ignore file
└── README.md             # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Groq](https://groq.com/) for providing the AI API
- [FastAPI](https://fastapi.tiangolo.com/) for the excellent web framework
- [React](https://reactjs.org/) for the frontend library
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework

## Support

If you encounter any issues or have questions, please open an issue on GitHub. 