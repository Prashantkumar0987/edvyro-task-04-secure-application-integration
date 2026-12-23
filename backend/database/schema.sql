CREATE TABLE IF NOT EXISTS internships (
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

CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    internship_id TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE,
    portfolio_url TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (internship_id)
        REFERENCES internships(id)
        ON DELETE CASCADE,
    UNIQUE (internship_id, email)
);

CREATE INDEX IF NOT EXISTS idx_applications_internship_id
ON applications(internship_id);