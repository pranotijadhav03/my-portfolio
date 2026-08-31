export const personalInfo = {
  name: "Pranoti Jadhav",
  role: "MCA Student & Aspiring Software Developer",
  subRole: "ASP.NET & C# | Frontend & Database Developer",
  email: "pranotijadhav.dev@gmail.com",
  phone: "+91 98765 43210",
  location: "Maharashtra, India",
  about: "Dedicated MCA student with a strong foundation in software engineering and database design. Proficient in ASP.NET, C#, SQL, and React, I enjoy building efficient, user-friendly web applications and solving complex problems.",
  aboutDetailed: "Hello! I am Pranoti Jadhav, a passionate Master of Computer Applications (MCA) student. My journey in tech started with a fascination for how data is structured, which led me to specialize in database design and backend architecture using ASP.NET and C#. Over my academic career, I have also honed my frontend skills with HTML, CSS, JavaScript, and React.js to build complete, end-to-end web solutions.\n\nI am driven by a continuous desire to learn and explore new domains like advanced web technologies and responsive UI design. I love taking on new challenges, collaborating with others, and engineering applications that solve real-world problems.",
  tagline: "Building intuitive, high-performance web experiences with modern technologies.",
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    email: "mailto:pranotijadhav.dev@gmail.com"
  },
  stats: [
    { label: "Completed Projects", value: "3" },
    { label: "Certifications", value: "4" },
    { label: "Tech Proficiencies", value: "8+" },
    { label: "Degree Level", value: "MCA" }
  ]
};

export const skillsData = [
  {
    category: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "HTML5", symbol: "html5", color: "#e34f26" },
      { name: "CSS3", symbol: "css3", color: "#1572b6" },
      { name: "JavaScript (ES6+)", symbol: "javascript", color: "#f7df1e" },
      { name: "Responsive Design", symbol: "responsive", color: "#06b6d4" },
      { name: "React.js", symbol: "react", color: "#61dafb" }
    ]
  },
  {
    category: "Backend & Database",
    icon: "Database",
    skills: [
      { name: "SQL (MySQL / SQL Server)", symbol: "sql", color: "#336791" },
      { name: "Database Design", symbol: "dbdesign", color: "#6366f1" },
      { name: "Normalization", symbol: "normalization", color: "#8b5cf6" },
      { name: "C#", symbol: "csharp", color: "#9b4993" },
      { name: "ASP.NET", symbol: "aspnet", color: "#512bd4" }
    ]
  },
  {
    category: "Tools & Methodologies",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", symbol: "git", color: "#f05032" },
      { name: "Visual Studio & VS Code", symbol: "vscode", color: "#007acc" },
      { name: "Database Management (SSMS)", symbol: "ssms", color: "#cc292b" }
    ]
  }
];

export const projectsData = [
  {
    id: "library-management-system",
    title: "Library Management System",
    category: "ASP.NET & C#",
    tagline: "Comprehensive digital catalog & student borrowing platform",
    description: "An end-to-end management portal for academic libraries to automate cataloging, student membership records, book issuing, return tracking, and penalty calculations built with ASP.NET and C#.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    tags: ["ASP.NET", "C#", "SQL Server / Database", "HTML/CSS"],
    features: [
      "Real-time book search with category and author filtering",
      "Member record management with issue and return timestamps",
      "Automated overdue tracking and renewal processing using SQL",
      "Responsive management dashboard built with ASP.NET & C#"
    ],
    github: "https://github.com/pranotijadhav03/LibrarySystem",
    demo: "#"
  },
  {
    id: "creamy-creation",
    title: "Creamy Creation",
    category: "Frontend & C#",
    tagline: "Delightful online cake & confectionery ordering store",
    description: "A visually enticing, modern e-commerce storefront for a bespoke bakery built using HTML, CSS, JavaScript, and C#. Features interactive cake customization, instant bill calculation, and responsive design.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    tags: ["HTML5", "CSS3", "JavaScript", "C#"],
    features: [
      "Interactive cake customizer (flavors, tiers, toppings, message)",
      "Dynamic shopping cart with real-time bill breakdown using JavaScript",
      "Mobile-optimized fluid UI with custom CSS3 styling",
      "Backend order handling logic with C#"
    ],
    github: "https://github.com",
    demo: "#"
  },
  {
    id: "electro-mart",
    title: "Electro Mart",
    category: "ASP.NET & C#",
    tagline: "Electronics, gadgets & accessories marketplace",
    description: "A feature-rich digital electronics marketplace built with ASP.NET, C#, and SQL Server database, equipped with product category filters, search indexing, and cart management.",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80",
    tags: ["ASP.NET", "C#", "SQL Server / Database", "HTML/CSS"],
    features: [
      "Multi-parameter product filtering by brand and price range",
      "Database-driven inventory catalog powered by SQL Server",
      "Robust backend business logic developed with ASP.NET and C#",
      "Responsive showcase UI crafted with HTML5 & CSS3"
    ],
    github: "https://github.com",
    demo: "#"
  }
];

export const certificationsData = [
  {
    id: "sql-cert",
    title: "SQL Specialization & Database Mastery",
    issuer: "Certified Course",
    icon: "Database",
    color: "#6366f1",
    description: "Mastery in Relational Database Management Systems (RDBMS), writing high-performance SQL queries, multi-table joins, subqueries, database schema normalization, and stored procedures.",
    skills: ["Complex Queries", "Joins & Subqueries", "Schema Normalization", "CRUD", "Database Design"]
  },
  {
    id: "aws-cert",
    title: "AWS Cloud Practitioner & Architecture",
    issuer: "Certified Course",
    icon: "Cloud",
    color: "#f59e0b",
    description: "Foundational mastery of Amazon Web Services (AWS) infrastructure, EC2 compute instances, S3 object storage, IAM security policies, VPC networking, and cloud deployment best practices.",
    skills: ["AWS EC2 & S3", "IAM Security", "Cloud Architecture", "Scalability", "Serverless Basics"]
  },
  {
    id: "cyber-cert",
    title: "Cybersecurity Fundamentals & Defense",
    issuer: "Certified Course",
    icon: "ShieldCheck",
    color: "#10b981",
    description: "Comprehensive study of information security principles, threat mitigation, network security protocols, OWASP Top 10 vulnerabilities, encryption algorithms, and secure coding practices.",
    skills: ["OWASP Security", "Network Protocols", "Threat Modeling", "Authentication", "Data Encryption"]
  },
  {
    id: "python-cert",
    title: "Python Programming & Data Structures",
    issuer: "Certified Course",
    icon: "Code2",
    color: "#3b82f6",
    description: "In-depth understanding of Core Python programming, Object-Oriented Programming (OOP) design patterns, data manipulation, algorithm design, and backend scripting.",
    skills: ["Core Python", "OOP Concepts", "Data Structures", "Scripting & Automation", "Exception Handling"]
  }
];

export const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Postgraduate Academic Program",
    period: "2025 - 2027",
    details: "Focusing on Advanced Software Engineering, ASP.NET & C# Application Development, Database Management, and Web Architecture."
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Undergraduate Academic Program",
    period: "2022 - 2025",
    details: "Built strong foundations in Computer Applications, Database Management Systems, Object-Oriented Programming, and Web Development."
  }
];
