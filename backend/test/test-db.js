
'use strict';

const Database = require('better-sqlite3');

function openDb() {
    const db = new Database(':memory:');

    db.pragma('foreign_keys = ON');

    db.exec(`
        CREATE TABLE internships (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            domain TEXT NOT NULL,
            location TEXT NOT NULL,
            work_mode TEXT NOT NULL,
            description TEXT NOT NULL,
            stipend TEXT,
            duration TEXT,
            skills TEXT,
            applications_open INTEGER NOT NULL DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE applications (
            id TEXT PRIMARY KEY,
            internship_id TEXT NOT NULL,
            name TEXT NOT NULL,
            email TEXT NOT NULL COLLATE NOCASE,
            portfolio_url TEXT,
            message TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (internship_id)
                REFERENCES internships(id) ON DELETE CASCADE,
            UNIQUE (internship_id, email)
        );

        CREATE INDEX idx_applications_internship_id
        ON applications(internship_id);
    `);

    return db;
}

function seed(db) {
    const insert = db.prepare(`
        INSERT INTO internships (
            id, title, company, domain, location,
            work_mode, description, applications_open
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const internships = [
        ['INT001', 'Frontend Developer Intern', 'Tech Solutions',
            'Frontend Development', 'Remote', 'Remote',
            'Work on responsive web applications.', 1],

        ['INT002', 'React Developer Intern', 'Web Innovations',
            'React Development', 'Kolkata', 'Hybrid',
            'Build user interfaces using React.', 1],

        ['INT003', 'UI/UX Design Intern', 'Creative Studio',
            'UI/UX Design', 'Remote', 'Remote',
            'Assist with interface design.', 1],

        ['INT004', 'Data Analyst Intern', 'Data Insights',
            'Data Analytics', 'Kolkata', 'On-site',
            'Analyze data and prepare reports.', 1],

        ['INT005', 'Cyber Security Intern', 'Secure Tech',
            'Cyber Security', 'Remote', 'Remote',
            'Learn security fundamentals.', 0]
    ];

    const insertMany = db.transaction((records) => {
        for (const record of records) {
            insert.run(...record);
        }
    });

    insertMany(internships);
}

module.exports = { openDb, seed };
