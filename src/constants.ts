export const SITE_CONTENT = {
  hero: {
    label: "Digital Gallery",
    name: "Abhinav Kumar",
    tagline: "A quiet gallery of systems, code, and ideas.",
    button: "Enter the gallery"
  },
  orientation: {
    label: "ORIENTATION",
    mainText: "Welcome. This space holds selected work, tools, milestones, and reflections. Move slowly. Explore what interests you. Leave with a sense of the person behind the work.",
    helperLine: "A guided tour is available, or you may explore freely.",
    buttonGuided: "Guided tour",
    buttonOpen: "Open exploration"
  },
  curatorNote: {
    label: "CURATOR’S NOTE",
    mainText1: "I am Abhinav Kumar, a Computer Science and Engineering student at Lovely Professional University. I enjoy understanding systems deeply and turning ideas into useful things through code, logic, and thoughtful problem solving. My work often sits at the intersection of software engineering, machine learning, system design, and practical product thinking.",
    mainText2: "I like building things that feel useful, structured, and alive.",
    current: "Currently exploring systems, machine learning, and product thinking.",
    signature: "I prefer depth over speed, and clarity over noise.",
    chips: ["DS/ML Engineer", "Backend Developer (SpringBoot)", "Problem Solver", "Android App Developer", "Sometimes into Fun Projects"]
  },
  threeLenses: {
    label: "THREE LENSES",
    lenses: [
      { id: "build", title: "Build", text: "I turn ideas into working systems and products." },
      { id: "understand", title: "Understand", text: "I study fundamentals until they make sense deeply." },
      { id: "improve", title: "Improve", text: "I refine what I build until it becomes clearer, faster, and more useful." }
    ]
  },
  exhibitionHall: {
    label: "EXHIBITION HALL",
    exhibits: [
      {
        number: "01",
        title: "Hospital Management MVP",
        subtitle: "A backend system for managing patients, doctors, appointments, insurance, and departments.",
        preview: "Built with Java, Spring Boot, Maven, and PostgreSQL. Focused on clean backend architecture and reliable CRUD workflows.",
        why: "To design a practical hospital administration backend.",
        how: "REST APIs, layered architecture, JPA persistence, validation, pagination, and search.",
        outcome: "A structured MVP backend with logging, exception handling, and tested APIs.",
        chips: ["Java", "Spring Boot", "Maven", "PostgreSQL", "JPA"],
        github: "https://github.com/AbhinavKumar2124/manager"
      },
      {
        number: "02",
        title: "NODEX",
        subtitle: "A real-time system monitoring dashboard.",
        preview: "Displays CPU, memory, disk, and network activity in real time. Includes an interactive control dashboard.",
        why: "To make system performance visible and actionable.",
        how: "Flask API plus Streamlit UI plus live monitoring plus process control.",
        outcome: "A monitoring system with pause, resume, terminate, and alert logic.",
        chips: ["Python", "Flask", "Streamlit"],
        github: "https://github.com/AbhinavKumar2124/real_time_monitoring"
      },
      {
        number: "03",
        title: "MemeMint",
        subtitle: "An AI-powered meme generation and chat platform.",
        preview: "Combines real-time chat and automated meme generation. Includes flexible customization and model selection.",
        why: "To merge conversational AI with creative generation.",
        how: "Flask backend, LLaMA chat, SQLite storage, PicLumen and Recraft integration.",
        outcome: "A dual-mode creative platform with speed/quality preferences and style controls.",
        chips: ["Python", "Flask", "APIs", "SQLite"],
        github: "https://github.com/AbhinavKumar2124/MemeMint"
      },
      {
        number: "04",
        title: "Carbon & Currency",
        subtitle: "GHG Emission Analysis of Top GDP Countries (1970–2023).",
        preview: "An interactive Excel dashboard tracking emissions by country, sector, and gas with GDP efficiency insights.",
        why: "To understand the emissions trajectory of the world’s largest economies and their efficiency in converting GDP into emissions.",
        how: "Built in Microsoft Excel using PivotTables, slicers, KPI cards, and advanced charting in a sleek dark theme.",
        outcome: "A comprehensive emissions intelligence tool highlighting trends, sectoral contributions, gas breakdowns, and GDP intensity.",
        chips: ["Excel", "PivotTables", "Data Visualization", "IMF Data", "World Bank GDP"],
        github: "https://github.com/AbhinavKumar2124/GHG-Emissions-Dashboard"
      }
    ]
  },
  toolsOfTheStudio: {
    label: "TOOLS OF THE STUDIO",
    groups: [
      { title: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript", "Kotlin"] },
      { title: "Frameworks & Libraries", items: ["ReactJS", "Flask", "Streamlit", "NumPy", "Pandas", "Bootstrap"] },
      { title: "Tools & Technologies", items: ["Git & GitHub", "Linux Systems", "Power BI", "MS Excel", "MongoDB", "PostgreSQL"] },
      // { title: "Core Competencies", items: ["Data Structures and Algorithms", "Operating Systems", "Computer Networks", "App Development", "DBMS", "OOPs"] },
      // { title: "Soft Skills", items: ["Problem Solving", "Decision Making", "Leadership", "Creativity", "Team Collaboration"] }
    ]
  },
  journeyCorridor: {
    label: "JOURNEY CORRIDOR",
    milestones: [
      { year: "2020", title: "Matriculation", sub: "Arpa Int. School, Bihar", text: "Completed schooling with strong academic performance." },
      { year: "2022", title: "Intermediate", sub: "Ibrahim Memorial, Bihar", text: "Completed Intermediate with 84%." },
      { year: "2023", title: "Present — B.Tech in CSE", sub: "Lovely Professional University, Punjab", text: "Bachelor of Technology in Computer Science and Engineering. Current CGPA: 8.77." },
      { year: "2024", title: "Building stronger foundations", sub: "", text: "Focused on programming fundamentals, computer networking, C, and core CS concepts." },
      { year: "2025", title: "System building and practical development", sub: "", text: "Built projects around monitoring dashboards, AI-based experiences, and backend systems." },
      { year: "2025", title: "Advanced DSA training", sub: "", text: "Completed summer training in Advanced Data Structures & Algorithms and built a URL Shortener in C++." },
      { year: "2026", title: "Backend engineering focus", sub: "", text: "Worked on a hospital management MVP using Spring Boot and PostgreSQL." }
    ]
  },
  archiveOfNotes: {
    label: "ARCHIVE OF NOTES",
    notes: [
      { title: "On systems", text: "I like seeing how individual parts connect into a working whole." },
      { title: "On building", text: "A good project should feel simple when used and careful when examined." },
      { title: "On learning", text: "The more I understand fundamentals, the easier it becomes to build with confidence." },
      { title: "On product thinking", text: "Useful software is not only functional; it should also feel intentional." }
    ]
  },
  milestones: {
    label: "MILESTONES",
    certificates: [
      { title: "Cloud Computing", issuer: "NPTEL IIT KGP", date: "Sep 2025", link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS107S145870077910327003" },
      { title: "Advanced DSA", issuer: "Lovely Professional University", date: "Jul 2025", link: "https://drive.google.com/file/d/18xMXm_CshdnBVbZqvw1i-11cD_2BBJwN/view" },
      { title: "Computer Networking", issuer: "Coursera", date: "Nov 2024", link: "https://www.coursera.org/account/accomplishments/verify/KSVXEXDTSRTT" },
      { title: "Mastering in C: Basic to Beyond", issuer: "CSE Pathsala", date: "May 2024", link: "https://drive.google.com/file/d/1fTpFJoPQhfrvxWrMImWWCRBJre1iZCPR/view" }
    ],
    patent: {
      title: "SMART CHAIR-MOUNTED POSTURE DETECTION AND CORRECTION SYSTEM",
      appId: "202511067203",
      text: "Invented and filed a patent for a smart system designed to detect and remind of one's posture in real-time."
    }
  },
  archiveDocument: {
    label: "ARCHIVE DOCUMENT",
    title: "ARCHIVE DOCUMENT",
    description: "A detailed record of my work and experience.",
    btnView: "View Resume",
    btnDownload: "Download PDF",
    resumeUrl: "/Abhinav_Resume.pdf"
  },
  guestbook: {
    label: "GUESTBOOK",
    invitation: "If my work feels relevant, I would be glad to connect. Leave a note or reach out through the links below.",
    contacts: [
      { label: "Email", value: "abhinavkumar2124@gmail.com", href: "mailto:abhinavkumar2124@gmail.com" },
      { label: "LinkedIn", value: "linkedin.com/in/abhinav2124", href: "https://linkedin.com/in/abhinav2124" },
      { label: "GitHub", value: "github.com/AbhinavKumar2124", href: "https://github.com/AbhinavKumar2124" },
      { label: "LeetCode", value: "leetcode.com/Abhinav2124", href: "https://leetcode.com/u/abhinav2124/" },
      { label: "GeeksforGeeks", value: "geeksforgeeks.org/user/abhinav2124", href: "https://www.geeksforgeeks.org/profile/abhinavku8h6h" },
      // { label: "HackerRank", value: "hackerrank.com/abhinav2124", href: "https://www.hackerrank.com/profile/abhinavkumar2124" },
      // { label: "Mobile", value: "+91-8709153297", href: "tel:+918709153297" }
    ],
    promptField: "What brought you here?",
    successMsg: "Your note has been placed in the guestbook.",
    web3FormsKey: "bef3f6cd-f288-4c26-b717-1f5d63231a7a"
  },
  exit: {
    label: "EXIT",
    closing: "Built with care.",
    footer: "Abhinav Kumar © 2026",
    completion: "You have reached the end of the gallery."
  }
};
