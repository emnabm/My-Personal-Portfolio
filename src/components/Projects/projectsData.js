import ragChatbot from "../../Assets/Projects/rag_chatbot.jpg";
import home_student from "../../Assets/Projects/home_student.PNG";
import joa from "../../Assets/Projects/joa.png";
import zoomy from "../../Assets/Projects/publications.png";
import clubedge from "../../Assets/Projects/chat.png";
import form_builder from "../../Assets/Projects/form builder.png";
import ai_agent from "../../Assets/Projects/rag ai agent.png";

// TODO: Add your final project visuals inside public/projects/polyp-segmentation/:
// - cover.png        (a clean temporary cover is currently in place)
// - result-1.png     (comparison / segmentation prediction sample 1)
// - result-2.png     (comparison / segmentation prediction sample 2)
// - architecture.png (U-Net / ResNet34 encoder-decoder architecture diagram)
const polypImgBase = `${process.env.PUBLIC_URL}/projects/polyp-segmentation`;

const projectsData = [
  {
    id: "polyp-segmentation-unet",
    imgPath: `${polypImgBase}/cover.png`,
    isBlog: false,
    title: "Polyp Detection via Semantic Segmentation (U-Net)",
    description:
      "Automated polyp segmentation in colonoscopy images using U-Net, comparing a from-scratch PyTorch baseline against a transfer learning model (ResNet34 encoder).",
    ghLink: "https://github.com/emnabm/polyp-segmentation-unet",
    demoLink: "",
    tags: [
      "Python",
      "PyTorch",
      "U-Net",
      "Computer Vision",
      "Semantic Segmentation",
      "segmentation_models_pytorch",
      "Transfer Learning",
      "Gradio",
      "Google Colab",
      "Medical Imaging",
    ],
    details: {
      context:
        "Advanced Computer Vision Project — 3rd Year Software Engineering at ISSAT Sousse (Individual Project)",
      objective:
        "Precisely localize polyps in endoscopic images by predicting a pixel-by-pixel segmentation mask.",
      dataset:
        "Kvasir-SEG dataset (colonoscopy images paired with binary ground-truth masks), resized to 256×256.",
      keyResult:
        "Achieved a gain of ~+27 IoU points (0.531 → 0.805) and +22.7 Dice points (0.648 → 0.875) using transfer learning and combined BCE + Dice loss, with much faster convergence (0.62 IoU from the very first epoch).",
      demoDescription:
        "Interactive Gradio interface where an endoscopy image is uploaded to visualize the predicted binary mask and red polyp overlay with an adjustable decision threshold.",
      steps: [
        {
          title: "Data Preparation & Preprocessing",
          text: "Loaded the Kvasir-SEG colonoscopy dataset with pixel-level masks and standardized inputs to 256×256 resolution.",
        },
        {
          title: "Model 1 — Baseline U-Net (From Scratch)",
          text: "Implemented a custom U-Net in PyTorch (~7.76M parameters) trained with Binary Cross-Entropy (BCE) loss, achieving Test IoU 0.531 and Dice 0.648.",
        },
        {
          title: "Model 2 — Improved U-Net + ResNet34",
          text: "Built a U-Net with an ImageNet-pretrained ResNet34 encoder via segmentation_models_pytorch and trained with combined BCE + Dice loss, reaching IoU 0.62 at epoch 1 and Test IoU 0.805 / Dice 0.875.",
        },
        {
          title: "Gradio Inference Interface",
          text: "Developed a Gradio app allowing image upload, decision threshold tuning, predicted mask display, and red overlay visualization.",
        },
      ],
      comparison: [
        {
          metric: "Architecture",
          baseline: "Custom U-Net (from scratch)",
          improved: "U-Net + ResNet34 Encoder (ImageNet)",
        },
        {
          metric: "Implementation / Scale",
          baseline: "PyTorch (~7.76M parameters)",
          improved: "segmentation_models_pytorch",
        },
        {
          metric: "Loss Function",
          baseline: "BCE",
          improved: "BCE + Dice",
        },
        {
          metric: "Test IoU",
          baseline: "0.531",
          improved: "0.805 (+27.4 pts)",
          highlight: true,
        },
        {
          metric: "Test Dice",
          baseline: "0.648",
          improved: "0.875 (+22.7 pts)",
          highlight: true,
        },
        {
          metric: "Convergence",
          baseline: "Gradual baseline training",
          improved: "Fast (0.62 IoU at Epoch 1)",
        },
      ],
      gallery: [
        {
          src: `${polypImgBase}/architecture.png`,
          label: "Model Architecture",
          todoFile: "public/projects/polyp-segmentation/architecture.png",
        },
        {
          src: `${polypImgBase}/result-1.png`,
          label: "Prediction Comparison — Sample 1",
          todoFile: "public/projects/polyp-segmentation/result-1.png",
        },
        {
          src: `${polypImgBase}/result-2.png`,
          label: "Prediction Comparison — Sample 2",
          todoFile: "public/projects/polyp-segmentation/result-2.png",
        },
        {
          src: `${polypImgBase}/gradio-ui.png`,
          label: "Gradio Demo Interface",
          todoFile: "public/projects/polyp-segmentation/gradio-ui.png",
        },
      ],
    },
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
      "Internship management dashboard for jobs/internships offers, applications, candidate evaluation, and task assignment. \n              Technologies: ReactJS.",
    ghLink: "https://github.com/emnabm/zoomy-project",
  },
  {
    id: "scolar-process",
    imgPath: home_student,
    isBlog: false,
    title: "Scolar Process Management System",
    description:
      "Backend system for managing student and teacher accounts, schedules, and course materials, with an integrated discussion forum. Built with NestJS, Prisma, PostgreSQL, and Docker.",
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
      "A Retrieval-Augmented Generation app that answers questions from uploaded PDFs, with source citations: an event-driven pipeline (Inngest): PDF parsing and chunking, embeddings, vector storage in Qdrant, semantic search, and LLM answer generation.",
    ghLink: "https://github.com/emnabm/RAG-AI-Agent.git",
  },
  {
    id: "ecommerce-platform",
    imgPath: joa,
    isBlog: false,
    title: "E-Commerce Platform",
    description:
      "Full-stack B2C e-commerce platform with JWT authentication, RBAC, and a responsive mobile-first UI.   Technologies: Symfony, Nuxt.js, MySQL.",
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
