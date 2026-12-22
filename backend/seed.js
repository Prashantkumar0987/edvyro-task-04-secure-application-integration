
const db = require("./database/db");

const internships = [
    {
        id: "INT001",
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        domain: "Full Stack Development",
        location: "Remote",
        work_mode: "Remote",
        description: "Work on responsive web applications using HTML, CSS and JavaScript.",
        stipend: "₹8000/month",
        duration: "3 Months",
        skills: "HTML, CSS, JavaScript"
    },
    {
        id: "INT002",
        title: "React Developer Intern",
        company: "Web Innovations",
        domain: "Full Stack Development",
        location: "Kolkata",
        work_mode: "Hybrid",
        description: "Build reusable UI components using React.",
        stipend: "₹10000/month",
        duration: "6 Months",
        skills: "React, JavaScript, CSS"
    },
    {
        id: "INT003",
        title: "UI/UX Design Intern",
        company: "Creative Studio",
        domain: "UI/UX",
        location: "Remote",
        work_mode: "Remote",
        description: "Assist in designing user-friendly digital experiences.",
        stipend: "₹6000/month",
        duration: "3 Months",
        skills: "Figma, Wireframing, Prototyping"
    },
    {
        id: "INT004",
        title: "Data Analyst Intern",
        company: "Data Insights",
        domain: "Data Analytics",
        location: "Bengaluru",
        work_mode: "On-site",
        description: "Analyze datasets and prepare reports.",
        stipend: "₹12000/month",
        duration: "4 Months",
        skills: "Python, SQL, Excel"
    },
    {
        id: "INT005",
        title: "Cyber Security Intern",
        company: "Secure Networks",
        domain: "Cyber Security",
        location: "Remote",
        work_mode: "Remote",
        description: "Learn security monitoring and basic vulnerability assessment.",
        stipend: "₹9000/month",
        duration: "3 Months",
        skills: "Networking, Linux, Security Basics"
    }
];

const insert = db.prepare(`
    INSERT OR IGNORE INTO internships
    (id, title, company, domain, location, work_mode,
     description, stipend, duration, skills)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const seed = db.transaction((records) => {
    for (const item of records) {
        insert.run(
            item.id,
            item.title,
            item.company,
            item.domain,
            item.location,
            item.work_mode,
            item.description,
            item.stipend,
            item.duration,
            item.skills
        );
    }
});

seed(internships);

console.log("Seed data inserted successfully!");

db.close();
