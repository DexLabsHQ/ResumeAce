export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  publishDate: string;
  content: Section[];
}

interface Section {
  heading: string;
  body: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "best-resume-format-freshers-india",
    title: "Best Resume Format for Freshers in India (2025)",
    description: "Learn the exact resume format Indian recruiters and ATS systems prefer for freshers with no experience.",
    category: "Resume Tips",
    readingTime: "5 min read",
    publishDate: "2025-05-01",
    content: [
      {
        heading: "Why Resume Format Matters for Freshers",
        body: "Most Indian companies use ATS software to filter resumes before a human reads them. A poorly formatted resume gets rejected automatically — even if you have great skills. The right format ensures your resume passes ATS and impresses recruiters.",
      },
      {
        heading: "The Recommended Format",
        body: "Use a single-column, clean layout with standard section headings: Summary, Education, Skills, Projects, Internships, Certifications. Avoid tables, columns, and graphics — ATS systems cannot parse them reliably.",
      },
      {
        heading: "Key Sections to Include",
        body: "1. Contact info at the top. 2. A 2-line summary tailored to the role. 3. Education with percentage/CGPA. 4. Technical Skills listed clearly. 5. Projects with tech stack and outcomes. 6. Internships if any. 7. Certifications from Coursera, NPTEL, etc.",
      },
      {
        heading: "Common Mistakes to Avoid",
        body: "Avoid fancy templates with images and logos. Do not use a photo on your resume. Keep it to one page. Use standard fonts like Calibri or Arial at 10-12pt. Save as PDF unless the job asks for DOCX.",
      },
    ],
  },
  {
    slug: "bca-fresher-resume-template",
    title: "BCA Fresher Resume Template — Complete Guide",
    description: "A complete resume guide for BCA graduates with no experience. Includes sample structure and tips for Indian job market.",
    category: "Resume Templates",
    readingTime: "6 min read",
    publishDate: "2025-05-05",
    content: [
      {
        heading: "What Recruiters Expect from BCA Freshers",
        body: "BCA freshers are expected to know programming fundamentals, database basics, and web technologies. Recruiters in India look for these in your skills and projects section. If you have no internship, strong projects can compensate.",
      },
      {
        heading: "Skills to Highlight",
        body: "Include: C, C++, Java, Python (any 2), HTML/CSS, JavaScript basics, MySQL or MongoDB, and any framework you have used. Add soft skills like communication and teamwork in your summary — not as a separate section.",
      },
      {
        heading: "Projects Section",
        body: "List 2-3 academic or personal projects. For each: write the project name, tech stack used, and one line describing what it does and what you learned. Example: 'Library Management System — Built using Java and MySQL, handles book issue/return and generates reports.'",
      },
      {
        heading: "Certifications That Add Value",
        body: "NPTEL courses, Coursera Google certificates, Infosys Springboard, and NIELIT certifications are well-recognised. Add them under a Certifications section with the issuing body and year.",
      },
    ],
  },
  {
    slug: "mca-resume-examples",
    title: "MCA Resume Examples for Freshers — What Works in 2025",
    description: "Real resume examples and structure tips for MCA graduates applying to software roles in India.",
    category: "Resume Templates",
    readingTime: "5 min read",
    publishDate: "2025-05-10",
    content: [
      {
        heading: "MCA vs BCA — What Changes on the Resume",
        body: "MCA is a postgraduate degree, so recruiters expect more depth. Your projects should demonstrate system-level thinking, database design, or full-stack development. If you have a thesis or dissertation, mention it briefly.",
      },
      {
        heading: "Target Roles for MCA Freshers",
        body: "Software Developer, Java Developer, Python Developer, Web Developer, QA Engineer, Database Administrator, and System Analyst are common entry-level roles for MCA graduates in India.",
      },
      {
        heading: "How to Write the Summary",
        body: "Write a 2-sentence summary: one about your degree and specialisation, one about your goal. Example: 'MCA graduate from XYZ University with strong foundation in Java and Spring Boot. Seeking a software developer role where I can contribute to backend systems and grow with the team.'",
      },
      {
        heading: "ATS Keywords for MCA Roles",
        body: "Include keywords like: Java, Spring Boot, REST API, MySQL, PostgreSQL, Python, Django, HTML, CSS, JavaScript, Git, Agile, OOP, Data Structures, DBMS. Use these naturally in your skills and project descriptions.",
      },
    ],
  },
  {
    slug: "software-developer-roadmap-india",
    title: "Software Developer Roadmap for Indian Freshers (2025)",
    description: "Step-by-step roadmap to become a software developer in India — from college to first job.",
    category: "Career Roadmap",
    readingTime: "8 min read",
    publishDate: "2025-05-15",
    content: [
      {
        heading: "Step 1 — Pick One Language and Go Deep",
        body: "Do not try to learn everything. Pick Java or Python. Learn it until you are comfortable with OOP, collections, file handling, and basic algorithms. This takes 2-3 months of consistent practice.",
      },
      {
        heading: "Step 2 — Learn DSA",
        body: "Data Structures and Algorithms is mandatory for Indian product companies. Start with arrays, strings, linked lists, then move to trees, graphs, and dynamic programming. Practice on LeetCode and GeeksForGeeks. Aim for 150-200 problems before interviews.",
      },
      {
        heading: "Step 3 — Build Projects",
        body: "Build 2-3 real projects that solve a problem. Use your chosen language and a framework (Spring Boot for Java, Django or FastAPI for Python). Host on GitHub. A working project on GitHub is worth more than 10 certificates.",
      },
      {
        heading: "Step 4 — Apply Strategically",
        body: "Apply to service companies (TCS, Infosys, Wipro, Cognizant) through campus drives or off-campus portals. Apply to startups through LinkedIn and AngelList. Optimise your resume with ATS keywords for each job description.",
      },
    ],
  },
  {
    slug: "data-analyst-roadmap-freshers",
    title: "Data Analyst Roadmap for Indian Freshers — Skills, Tools, Jobs",
    description: "Complete roadmap to become a data analyst in India. Learn what skills to build, tools to learn, and how to land your first job.",
    category: "Career Roadmap",
    readingTime: "7 min read",
    publishDate: "2025-05-20",
    content: [
      {
        heading: "Why Data Analytics is a Great Career for Freshers",
        body: "Data analyst roles are available across industries in India — ecommerce, fintech, healthcare, and FMCG all hire freshers. The pay is good and the skills are learnable without a CS degree.",
      },
      {
        heading: "Core Skills to Build",
        body: "1. Excel — pivot tables, VLOOKUP, charts. 2. SQL — SELECT, JOINs, GROUP BY, subqueries. 3. Python — Pandas, NumPy, Matplotlib basics. 4. Power BI or Tableau — for dashboards. 5. Statistics — mean, median, distributions, basic probability.",
      },
      {
        heading: "Portfolio Projects That Get Hired",
        body: "Build projects using real datasets from Kaggle. Good beginner projects: sales dashboard in Power BI, customer churn analysis in Python, COVID data analysis in SQL. Upload to GitHub and write a short explanation for each.",
      },
      {
        heading: "Where to Apply",
        body: "Apply to analyst roles at startups on LinkedIn, Internshala, and Naukri. Many companies hire freshers as 'Junior Data Analyst' or 'Business Analyst Trainee'. Use keywords: SQL, Excel, Python, Power BI, data visualization, reporting in your resume.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
