
import { Project, SkillGroup, Certification, Education } from './types';

export const personalInfo = {
  name: "Kanamarlapudi Jaswanth",
  role: "Full-stack Developer & AI/ML Engineer",
  email: "jaswanth5464@gmail.com",
  phone: "+91 6304685103",
  location: "Andhra Pradesh, India",
  linkedin: "https://www.linkedin.com/in/jaswanth-kanamrlapudi-a41197252",
  github: "https://github.com/Jaswanth5464",
  cvLink: "https://drive.google.com/file/d/1W1nX2lsIGkFb2GbX1aM_kE3ZaBF1Z46x/view?usp=sharing", 
  summary: "Full-stack developer with hands-on experience in designing end-to-end web applications and AI-powered automation solutions. Proficient in backend development, API integration, and database design with a strong focus on performance and scalability.",
  profilePic: "https://lh3.googleusercontent.com/d/1Ci3Yp3_XVpR42DLUUdvUIEdxQlm-KlNc" 
};

export const codingProfiles = [
  { name: "LeetCode", solved: "150+", link: "https://leetcode.com/Jaswanth5464" },
  { name: "GeeksforGeeks", solved: "30+", link: "https://auth.geeksforgeeks.org/user/jaswanth5464" },
  { name: "Coding Ninjas", solved: "40+", link: "https://www.naukri.com/code360/profile/jaswanth5464" }
];

export const achievements = [
  "Secured 94 percentile in JEE Main.",
  "Achieved EAMCET Rank 3519.",
  "Served as Group Leader for Capstone and ECS projects.",
  "Coordinated team efforts and ensured timely delivery of project milestones."
];

export const hobbies = [
  "Competitive programming and algorithm practice",
  "Problem-solving and strategy games",
  "Technology and innovation",
  "Fitness and outdoor activities"
];

export const education: Education[] = [
  {
    degree: "Bachelor of Technology in CSE",
    institution: "VIT-AP University",
    duration: "2022 – 2026",
    grade: "CGPA - 8.74"
  },
  {
    degree: "Class 12",
    institution: "Narayana Junior College, AP",
    duration: "2020 – 2022",
    grade: "93.4%"
  },
  {
    degree: "Class 10",
    institution: "Bell and Bennett High School",
    duration: "2019 – 2020",
    grade: "91.67%"
  }
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["Java (Core)", "JavaScript (ES6+)", "Python", "SQL", "HTML5", "CSS3"]
  },
  {
    category: "Backend & Frameworks",
    skills: ["Node.js", "Express.js", "Spring Boot", "RESTful APIs", "Flask", "FastAPI"]
  },
  {
    category: "AI/ML & Data Science",
    skills: ["TensorFlow", "PyTorch", "OpenCV", "NLP", "Deep Learning", "Scikit-learn", "n8n Automation", "Gemini AI"]
  },
  {
    category: "Tools & Deployment",
    skills: ["Vercel", "GitHub Actions (CI/CD)", "MongoDB", "MySQL", "ChromaDB", "Git", "Postman", "Google Colab"]
  }
];

export const projects: Project[] = [
  {
    title: "AI Legal Document Generator",
    description: "Automated creation of formal Indian legal complaints using Gemini AI and ChromaDB. Implemented semantic search for IPC sections, reducing document preparation time from hours to minutes.",
    image: "",
    techStack: ["Python", "Gemini AI", "LangChain", "ChromaDB"],
    category: "AI/ML",
    technicalDetails: `### Architecture\n- **Retrieval-Augmented Generation (RAG)**: Utilized LangChain to connect Gemini AI with legal datasets.\n- **Vector Storage**: ChromaDB stores semantic embeddings of the Indian Penal Code (IPC) for context-aware retrieval.\n- **Frontend**: Lightweight React dashboard for document management.\n\n### Key Challenges\n- **Semantic Precision**: Tuning embeddings to understand complex legal jargon and differentiate between overlapping IPC sections.\n- **Document Integrity**: Ensuring generated PDFs adhere strictly to court-mandated formatting standards.\n\n### Scalability\n- Implementation of asynchronous processing for document generation.\n- Vector indexing allows sub-second searches across thousands of legal clauses.`
  },
  {
    title: "AI-Powered Document Generator",
    description: "Intelligent full-stack application leveraging Gemini AI to generate, refine, and export professional .docx and .pptx files with real-time feedback and secure Firebase authentication.",
    image: "",
    techStack: ["React", "FastAPI", "Python", "Firebase", "Gemini AI"],
    link: "https://ai-document-generator-taupe.vercel.app",
    category: "Full-Stack",
    technicalDetails: `### Architecture\n- **Backend**: FastAPI orchestrates the generation process and manages file conversion logic.\n- **AI Integration**: Custom prompts for Gemini Pro to handle structured content creation (Presentation vs Document).\n- **State Management**: React Context for real-time progress tracking.\n\n### Key Challenges\n- **File Conversion**: Managing the transformation of structured AI text into valid binary .docx and .pptx formats without data loss.\n- **Feedback Loop**: Implementing a real-time iterative refinement system for AI outputs.\n\n### Scalability\n- Stateless API design ensures the system can scale horizontally across multiple instances.\n- Firebase handles global user authentication and session persistence.`
  },
  {
    title: "AI Resume Analyzer",
    description: "Advanced ATS evaluation tool using NLP and Semantic Matching. Detects skills, calculates ATS scores, and generates detailed improvement reports via Gemini AI integration.",
    image: "",
    techStack: ["Flask", "Gemini AI", "NLP", "Python", "spaCy"],
    category: "AI/ML",
    technicalDetails: `### Architecture\n- **Pipeline**: PDF Parsing -> NLP Entity Extraction -> Semantic Matching -> Gemini Evaluation.\n- **Analysis Engine**: spaCy for linguistic analysis and keyword frequency detection.\n- **Scoring Algorithm**: Custom weighted matching based on JD (Job Description) proximity.\n\n### Key Challenges\n- **Parsing Complexity**: Handling diverse resume layouts and multi-column formats to extract raw text accurately.\n- **Contextual Understanding**: Ensuring the AI differentiates between "knowing" a skill and "applying" it in professional history.\n\n### Scalability\n- Decoupled parsing logic allows for easy extension to support more file types like .doc or image-based resumes.`
  },
  {
    title: "Smart Task Planner",
    description: "AI-powered task-planning app using Gemini AI to convert natural-language goals into actionable tasks with 95%+ accuracy. Deployed to 100+ users.",
    image: "",
    techStack: ["React", "Gemini AI", "Node.js", "Firebase"],
    category: "Full-Stack",
    technicalDetails: `### Architecture\n- **Task Decomposition Engine**: Converts complex user goals into atomic, actionable task units via Gemini AI.\n- **Real-time Sync**: Firebase Firestore manages project state across users.\n- **Interactive UI**: Framer Motion for smooth animations and drag-and-drop task prioritization.\n\n### Key Challenges\n- **Prompt Engineering**: Designing prompts that prevent "AI hallucination" during complex project planning.\n- **User Retention**: Implementing a gamified feedback loop for task completion.\n\n### Scalability\n- Multi-tenant data structure in Firestore allows hundreds of concurrent project sessions.`
  },
  {
    title: "Job Portal Web Application",
    description: "Full-stack job portal integrated with n8n automation for automatic postings, admin panel, analytics dashboard, and category-based filtering.",
    image: "",
    techStack: ["React", "Node.js", "MongoDB", "n8n"],
    category: "Full-Stack",
    technicalDetails: `### Architecture\n- **Automation Layer**: n8n workflows automate job ingestion from external RSS feeds and LinkedIn APIs.\n- **Data Layer**: MongoDB for flexible job schema and high-performance geospatial searching.\n- **Dashboard**: Admin analytics built with Chart.js to track application trends.\n\n### Key Challenges\n- **Data Cleansing**: Automating the removal of duplicate or stale job postings via scheduled n8n jobs.\n- **Filter Performance**: Optimizing MongoDB aggregation pipelines for real-time category filtering.\n\n### Scalability\n- Component-based frontend architecture allows for modular scaling of the user dashboard.`
  },
  {
    title: "Shopify Analytics Dashboard",
    description: "Multi-tenant SaaS platform for Shopify owners providing real-time data ingestion, automated sync, and interactive visualization of revenue and trends.",
    image: "",
    techStack: ["Spring Boot", "React", "MySQL", "Hibernate"],
    category: "Full-Stack",
    technicalDetails: `### Architecture\n- **Service Layer**: Spring Boot microservices for data fetching from Shopify Webhooks.\n- **Persistence**: MySQL with Hibernate ORM for relational data management.\n- **Security**: Spring Security for secure merchant login and store synchronization.\n\n### Key Challenges\n- **Data Ingestion**: Managing the high-frequency stream of webhook data during peak sales events like BFCM.\n- **Data Consistency**: Ensuring synchronized revenue data matches the actual store metrics across timezones.\n\n### Scalability\n- Multi-threaded processing for store sync tasks ensures low latency for large merchants.`
  },
  {
    title: "AI-Powered Text Summarizer",
    description: "Chrome extension and Spring Boot backend system that enables one-click summarization of selected web text with history tracking.",
    image: "",
    techStack: ["Java", "Spring Boot", "MySQL", "JavaScript"],
    category: "Full-Stack",
    technicalDetails: `### Architecture\n- **Frontend**: Chrome Extension (Manifest V3) for seamless browser integration.\n- **Backend**: RESTful Spring Boot API for summarization logic and history storage.\n- **Integration**: Secure communication between extension and server via JWT.\n\n### Key Challenges\n- **Browser Permissions**: Managing CORS and content script security within the restricted Chrome extension environment.\n- **Summarization Quality**: Refining the length-to-context ratio for varied text types (news vs technical docs).\n\n### Scalability\n- Redis caching could be added to store frequent summaries of popular web pages.`
  },
  {
    title: "Smart Helmet for bikes using Raspberry Pi",
    description: "IoT safety system integrating helmet detection, alcohol detection, and accident detection using Raspberry Pi and GPS for real-time monitoring.",
    image: "",
    techStack: ["Raspberry Pi", "IoT", "Sensors", "Python"],
    category: "IoT",
    technicalDetails: `### Architecture\n- **Edge Control**: Raspberry Pi acts as the central hub for alcohol sensors, GPS modules, and impact detectors.\n- **Monitoring**: Real-time safety status broadcast to a mobile companion app.\n- **Logic**: Python scripts manage sensor polling and emergency trigger logic.\n\n### Key Challenges\n- **Power Management**: Optimizing the Raspberry Pi's power draw to ensure long-term usability on bike batteries.\n- **Sensor Accuracy**: Filtering noise from impact sensors to prevent false accident triggers.\n\n### Scalability\n- The protocol can be extended to support Mesh networks for group rider safety tracking.`
  },
  {
    title: "Water Level Classification",
    description: "Deep learning model using TensorFlow to classify water levels in bottles for smart health monitoring. Built during Google TensorFlow Project.",
    image: "",
    techStack: ["TensorFlow", "Deep Learning", "Python", "OpenCV"],
    category: "AI/ML",
    technicalDetails: `### Architecture\n- **Model**: Convolutional Neural Network (CNN) architecture optimized for visual classification.\n- **Preprocessing**: OpenCV pipeline for bottle segmentation and lighting normalization.\n- **Training**: Leveraged transfer learning on pre-trained MobileNetV2 for efficiency.\n\n### Key Challenges\n- **Environmental Factors**: Overcoming issues with refraction, clear bottles, and varying backgrounds.\n- **Edge Deployment**: Compiling the model for TFLite to allow local execution without internet.\n\n### Scalability\n- The model can be retrained for diverse container types (industrial tanks, healthcare drips) with minimal modification.`
  }
];

export const certifications: Certification[] = [
  {
    title: "Google TensorFlow Certification",
    issuer: "Smart Internz",
    description: "Practical experience in building, training, and deploying ML models."
  },
  {
    title: "Oracle Generative AI Certification",
    issuer: "Oracle",
    description: "Building AI solutions using generative models for problem-solving and automation."
  },
  {
    title: "Full Stack Web Development Certification",
    issuer: "Udemy",
    description: "Modern web technologies including React, Node.js, and Express."
  }
];
