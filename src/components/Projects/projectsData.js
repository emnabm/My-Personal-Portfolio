import ragChatbot from "../../Assets/Projects/rag_chatbot.jpg";
import home_student from "../../Assets/Projects/home_student.PNG";
import joa from "../../Assets/Projects/joa.png";
import zoomy from "../../Assets/Projects/publications.png";
import clubedge from "../../Assets/Projects/chat.png";
import form_builder from "../../Assets/Projects/form builder.png";
import ai_agent from "../../Assets/Projects/rag ai agent.png";
import codekids from "../../Assets/Projects/codekids.png";

// TODO: If you also want to replace cover.png later, update public/projects/polyp-segmentation/cover.png
const polypCover = `${process.env.PUBLIC_URL}/projects/polyp-segmentation/cover.png`;

const projectsData = [
  {
    id: "polyp-segmentation-unet",
    imgPath: polypCover,
    isBlog: false,
    title: "Polyp Detection via Semantic Segmentation (U-Net)",
    description:
      "Automated polyp segmentation in colonoscopy images (Kvasir-SEG, 256×256) comparing a PyTorch U-Net baseline (IoU 0.531, Dice 0.648) against a ResNet34 transfer learning model with BCE + Dice loss (IoU 0.805, Dice 0.875) and a Gradio interface. Technologies: Python, PyTorch, U-Net, Computer Vision, Semantic Segmentation, segmentation_models_pytorch, Transfer Learning, Gradio, Google Colab, Medical Imaging.",
    ghLink: "https://github.com/emnabm/polyp-segmentation-unet",
  },
  {
    id: "codekids",
    imgPath: codekids,
    isBlog: false,
    title: "CodeKids — Educational Coding Game",
    description:
      "Educational mobile game teaching programming basics to children (10+) with a dark-space progression map, interactive quizzes, streak and flame rewards, server-validated anti-cheat logic, multi-language support (EN/FR/AR with RTL), and a PIN-protected parent analytics area. Technologies: .NET 8, ASP.NET Core, Entity Framework Core, SQLite, JWT, Flutter, Dart, Riverpod, GoRouter, Dio.",
    // TODO: Add your CodeKids GitHub repository URL here when ready
    ghLink: "",
  },
  {
    id: "clubedge",
    imgPath: clubedge,
    isBlog: false,
    title: "Communication Layer — Clubedge",
    description:
      "Designed a provider-independent Communication Layer integrating Mattermost , with REST API and WebSocket for real-time messaging. Extended with a Next.js frontend. Technologies: TypeScript, ExpressJS, Next.js, Docker.",
    ghLink: "https://github.com/Clubedge/team-communication",
  },
  {
    id: "zoomy",
    imgPath: zoomy,
    isBlog: false,
    title: "Internship Management Dashboard",
    description:
      "Internship management dashboard for jobs/internships offers, applications, candidate evaluation, and task assignment. Technologies: ReactJS.",
    ghLink: "https://github.com/emnabm/zoomy-project",
  },
  {
    id: "scolar-process",
    imgPath: home_student,
    isBlog: false,
    title: "Scolar Process Management System",
    description:
      "Backend system for managing student and teacher accounts, schedules, and course materials, with an integrated discussion forum. Technologies: NestJS, Prisma, PostgreSQL, WebSockets, Docker.",
    ghLink: "https://github.com/onszayani/cursus-backend",
  },
  {
    id: "rag-chatbot",
    imgPath: ragChatbot,
    isBlog: false,
    title: "Conversational RAG Chatbot",
    description:
      "Conversational RAG chatbot for querying private documents — document chunking, vector embeddings, ChromaDB retrieval, semantic search, conversational memory, and query contextualization with Google AI. Technologies: Python, Google AI API, ChromaDB, Sentence Transformers.",
    ghLink: "https://github.com/emnabm/RAG_chatbot",
  },
  {
    id: "rag-ai-agent",
    imgPath: ai_agent,
    isBlog: false,
    title: "RAG AI Agent",
    description:
      "A Retrieval-Augmented Generation app that answers questions from uploaded PDFs, with source citations: an event-driven pipeline (Inngest) for PDF parsing and chunking, embeddings, vector storage in Qdrant, semantic search, and LLM answer generation. Technologies: Python, FastAPI, Inngest, LlamaIndex, Qdrant, Google Gemini API.",
    ghLink: "https://github.com/emnabm/RAG-AI-Agent.git",
  },
  {
    id: "ecommerce-platform",
    imgPath: joa,
    isBlog: false,
    title: "E-Commerce Platform",
    description:
      "Full-stack B2C e-commerce platform with JWT authentication, RBAC, and a responsive mobile-first UI. Technologies: Symfony, Nuxt.js, MySQL.",
    ghLink: "https://github.com/emnabm/JOA-e-commerce",
  },
  {
    id: "form-builder",
    imgPath: form_builder,
    isBlog: false,
    title: "Dynamic Form Builder",
    description:
      "Dynamic drag-and-drop form builder with reusable components and exportable form code. Technologies: Angular, Tailwind CSS.",
    ghLink: "https://github.com/emnabm/FormBuilder",
  },
];

export default projectsData;
