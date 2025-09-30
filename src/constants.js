// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import djangoLogo from './assets/tech_logo/django.png';

// Experience Section Logo's

import ittantaLogo from './assets/company_logo/ittanta.png';
import ecell_iitbLogo from './assets/company_logo/ecell_iitb.png';
import iitbLogo from './assets/company_logo/iitb.png';
import unscrambleLogo from './assets/company_logo/unscramble.png';
import zidioLogo from './assets/company_logo/zidio.png';
import ibmLogo from './assets/company_logo/ibm.png';
import unifiedmentorLogo from './assets/company_logo/unifiedmentor.png';
import BSELogo from './assets/company_logo/BSE.png';
import BSEILogo from './assets/company_logo/BSEI.png';


// Education Section Logo's
import terfLogo from './assets/education_logo/terf.png'
import gtuLogo from './assets/education_logo/gtu.png'
import tripadaLogo from './assets/education_logo/tripada.png'

// Project Section Logo's
import tmsLogo from './assets/work_logo/tms.png';
import edusityLogo from './assets/work_logo/edusity.png';
import myportfolioLogo from './assets/work_logo/myportfolio.png';
import stonepaperscissorLogo from './assets/work_logo/stonepaperscissor.png';
import fifaLogo from './assets/work_logo/fifa.png';
import fdiLogo from './assets/work_logo/fdi.png'
import heartLogo from './assets/work_logo/heart.png'
import autochatrobotLogo from './assets/work_logo/autochatrobot.png'



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'Django', logo: djangoLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: ittantaLogo,
      role: "Software Developer",
      company: "Ittanta Technologies",
      date: "January 2025 - Present | Internship",
      location: "Gandhinagar , Gujarat",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "MERN Stack",,
        "Tailwind CSS",
        "UI/UX Responsiveness",
        "Teamwork",
        "Communication",
        "Problem-Solving",
      ],
    },
    {
      id: 1,
      img: zidioLogo,
      role: "MERN Stack Developer",
      company: "Zidio Development",
      date: "February 2025 - May 2025",
      location: "Banglore , Karnataka | Remote | Internship",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, React js,Express js,Node js,Mongo DB, MySQL,Tailwind CSS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "ExpressJS",
        "ENodeJS",
        "JavaScript",
        "Tailwind CSS",
        "RESTful APIs",
        "Responsive Design",
        "HTML",
        "CSS",
        "MySQL",
        "Collaboration",
        "Time Management",
      ],
    },
    {
      id: 2,
      img: ibmLogo,
      role: "Data Analytics",
      company: "IBM",
      date: "September 2021 - August 2022",
      location: "Banglore , Karnataka | Remote | Internship",
      desc: "Worked as a Data Analyst Intern, where I applied statistical methods, machine learning models, and data visualization tools using Python, SQL, and related libraries. Gained hands-on experience in working with complex datasets, extracting meaningful insights, and translating them into actionable conclusions for real-world applications.",
      skills: [
        "Python",
        "SQL",
        "Matplotlib",
        "Seaborn",
        "Statistical Analysis",
        "Data Visualization",
        "Communication & Presentation",
      ],
    },
    {
      id: 3,
      img: ecell_iitbLogo,
      role: "Campus Ambassador",
      company: "E Cell- IIT - Bombay",
      date: "JUly 2024 - December 2024",
      location: "Bombay , Maharashtra | Remote",
      desc: "Worked as a Campus Ambassador, promoting entrepreneurship and innovation by organizing workshops, seminars, and knowledge-sharing events. Mentored early-stage startups on market research, business strategies, and product development, while collaborating with industry experts to connect student founders with mentors and investors.",
      skills: [
        "Entrepreneurial Mindset",
        "Event Management Tools",
        "Presentation",
        "Market Research",
        "Leadership",
        "Public Speaking",
        "Networking",
      ],
    },
    {
      id: 3,
      img: BSELogo,
      role: "AI / ML",
      company: "BSE Technologies (Bombay Stock Exchange Institute Limited)",
      date: "July 2024 - July 2024",
      location: "Gandhinagar , Gujarat | Trainee",
      desc: "Contributed as an AI/ML Intern, applying supervised and unsupervised learning, neural networks, and deep learning techniques. Built AI-driven decision-making models using Python, TensorFlow, and Scikit-learn, while enhancing problem-solving skills through case studies and industry-relevant discussions.",
      skills: [
        "HTML",
        "CSS",
        "Python",
        "DJango",
        "TensorFlow",
        "Adaptability",
        "IResearch Mindset",
        "Industry Discussions",
      ],
    },
    {
      id: 3,
      img: iitbLogo,
      role: "Java Developer",
      company: "Spoken Tutorial(IIT - Bombay)",
      date: "June 2024 - July 2024",
      location: "Bombay , Maharashtra | Remote | Trainee",
      desc: "Completed Java Programming training under IIT Bombay’s Spoken Tutorial Project, gaining proficiency in OOP, data structures, exception handling, file management, and multithreading. Achieved 85% in the national-level assessment, earning 4 academic credits and demonstrating strong problem-solving and coding skills.",
      skills: [
        "Java",
        "OOPs Concept",
        "Data Structures",
        "Self-Learning",
        "Problem-Solving",
      ],
    },
    {
      id: 4,
      img: unifiedmentorLogo,
      role: "Data Science Intern",
      company: "Unified Mentor",
      date: "April 2024 - June 2024",
      location: "Ahmedabad , Gujarat | Internship",
      desc: "Worked as a Data Science Intern, applying Python, Pandas, NumPy, Matplotlib, and Scikit-learn for data preprocessing, visualization, and predictive modeling. Strengthened analytical thinking, problem-solving, and data-driven decision-making through hands-on work with complex datasets.",
      skills: [
        "HTML",
        "CSS",
        "Python",
        "Bootstrap",
        "NumPy",
        "Analytical Thinking",
      ],
    },
    {
      id: 5,
      img: unscrambleLogo,
      role: "Program Lead",
      company: "Unscramble Rubik's Cube Academy",
      date: "September 2022 - Present",
      location: "Ahmedabad , Gujarat | Entrepreneur",
      desc: "Program Lead at an academy focused on skill development through Rubik’s Cube training. Designed structured learning programs, coordinated instructors, and led workshops to enhance problem-solving and cognitive skills, while improving student engagement and achieving high participant success rates.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "Figma",
        "Material UI",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: gtuLogo,
      school: "Government Engineering College, Gandhinagar",
      date: "Sept 2022 - July 2024",
      grade: "7.6 CGPA",
      desc: "I completed my Bachelor’s degree in Electronics and Communication Engineering from Gujarat Technological University (GTU). During my studies, I explored core subjects such as Analog and Digital Circuits, VLSI, Communication Systems, and Electromagnetic Theory, which strengthened my technical foundation. Alongside, I developed a strong interest in software development, gaining hands-on experience with technologies like the MERN Stack, Python, and Data Analytics. This journey helped me combine my engineering knowledge with modern software skills, shaping my overall technical growth.",
      degree: "B.E / B Tech. - Electronics and Communication Engineering",
    },
    {
      id: 1,
      img: tripadaLogo,
      school: "Tripada High School, Gujarat",
      date: "Sept 2018 - Aug 2021",
      grade: "72%",
      desc: "I completed my class 12 education under the State Board, where I studied Physics, Chemistry, and Mathematics (PCM) along with Computer Applications. This stage strengthened my analytical and problem-solving skills and further deepened my interest in pursuing engineering and technology.",
      degree: "State Board(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: terfLogo,
      school: "Terf School, Gujarat",
      date: "Apr 2017 - March 2018",
      grade: "76%",
      desc: "I completed my class 10 education under the State Board, where I studied Science with Computer Applications. This stage helped me build a strong foundation in mathematics and science, while also giving me my first exposure to computers and programming.",
      degree: "State Board(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Task Management System",
      description:
        "A robust and collaborative MERN stack web application designed to simplify task creation, assignment, and tracking within teams. With role-based access control, secure JWT authentication, real-time updates, and a responsive UI built with React.js and Tailwind CSS, the system enhances productivity, communication, and project coordination for organizations of any size.",
      image: tmsLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express.js", "MongoDB","Git", "GitHub"],
      github: "https://github.com/Jaimin-at-work/Task-Management-Web-App",
      webapp: "",
    },
    {
      id: 1,
      title: "My Portfolio",
      description:
        "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
      image: myportfolioLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Postman", "Git", "GitHub"],
      github: "https://github.com/Jaimin-at-work/Task-Management-Web-App",
      webapp: "",
    },
    {
      id: 2,
      title: "Edusity – Modern Educational Website",
      description:
        "A responsive and modern educational website built with React.js and Vite, designed to showcase academic programs, campus facilities, and institutional values. Featuring smooth navigation, interactive video integration, responsive layouts, and optimized performance, Edusity delivers an engaging digital experience for students, parents, and stakeholders.",
      image: edusityLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Vite", "React Scroll", "CSS Modules", "ESLint", "Git", "GitHub"],
      github: "https://github.com/Jaimin-at-work/Edusity",
      webapp: "",
    },
    {
      id: 3,
      title: "Foreign Direct Investment (FDI)",
      description:
        "This project examines 17 years of Foreign Direct Investment data in India, uncovering sector-wise growth patterns, policy impacts, and investment trends. Using Python and advanced visualizations, it provides clear insights for analysts and decision-makers.",
      image: fdiLogo,
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Jupyter Notebook"],
      github: "https://github.com/Jaimin-at-work/ForeignDirectInvestment",
      webapp: "",
    },
    {
      id: 4,
      title: "FIFA World Cup Analysis",
      description:
        "A data-driven analysis of FIFA World Cup history (1930–2022), exploring team performances, scoring patterns, and tournament trends. Using Python and interactive visualizations, the project uncovers insights on host nation advantages, continental dominance, and the evolution of world football.",
      image: fifaLogo,
      tags:["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Jupyter Notebook"],
      github: "https://github.com/Jaimin-at-work/FIFA-World-Cup-Analysis",
      webapp: "",
    },
    {
      id: 5,
      title: "Heart Disease Analysis",
      description:
        "A Python-based project analyzing medical data to uncover patterns and risk factors associated with heart disease. It uses visualizations and statistical analysis to highlight trends across age, gender, and medical parameters.",
      image: heartLogo,
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "Jupyter Notebook"],
      github: "https://github.com/Jaimin-at-work/Human-Heart-Disease-Analysis",
      webapp: "",
    },
    {
      id: 6,
      title: "Auto Chat Reply Bot",
      description:
        "A Python automation tool that streamlines chat management by intelligently capturing and processing text from chat interfaces. Using PyAutoGUI and Pyperclip, it automates mouse actions and clipboard operations to reduce manual effort in handling chat content",
      image: autochatrobotLogo,
      tags: ["Python", "PyAutoGUI", "Pyperclip", "time"],
      github: "https://github.com/Jaimin-at-work/Auto-Chat-Reply-TheMegaProject",
      webapp: "",
    },
    {
      id: 7,
      title: "Mini Logic Building Projects",
      description:
        "A pair of interactive web-based mini games designed to enhance logic building and programming skills. The Stone Paper Scissors game lets players compete against the computer with real-time score tracking, while the Tic Tac Toe game supports two-player gameplay with win/draw detection and reset functionality. Both projects showcase responsive design, interactive UI elements, and effective DOM manipulation, providing hands-on experience in game logic and problem-solving.",
      image: stonepaperscissorLogo,
      tags: ["HTML", "CSS", "JavaScript", "DOM Manipulation", "Event Handling"],
      github: "https://github.com/Jaimin-at-work/Mini-Projects",
      webapp: "",
    },
  ];  