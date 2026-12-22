
const express = require("express");
const { randomUUID } = require("crypto");
const db = require("../database/db");

const router = express.Router();

// Validate internship data
function validateInternship(data) {
    const requiredFields = [
        "title",
        "company",
        "domain",
        "location",
        "work_mode",
        "description"
    ];

    for (const field of requiredFields) {
        if (
            typeof data[field] !== "string" ||
            !data[field].trim()
        ) {
            return `${field} is required and must be text`;
        }
    }

    if (
        data.stipend !== undefined &&
        typeof data.stipend !== "string"
    ) {
        return "stipend must be text";
    }

    if (
        data.duration !== undefined &&
        typeof data.duration !== "string"
    ) {
        return "duration must be text";
    }

    if (
        data.skills !== undefined &&
        typeof data.skills !== "string"
    ) {
        return "skills must be text";
    }

    const allowedModes = ["Remote", "Hybrid", "On-site"];

    if (!allowedModes.includes(data.work_mode)) {
        return "work_mode must be Remote, Hybrid or On-site";
    }

    return null;
}

// GET: List internships with pagination
router.get("/", (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                error: "Invalid page or limit"
            });
        }

        const offset = (page - 1) * limit;

        const total = db.prepare(
            "SELECT COUNT(*) AS count FROM internships"
        ).get().count;

        const internships = db.prepare(`
            SELECT * FROM internships
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `).all(limit, offset);

        res.status(200).json({
            success: true,
            data: internships,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Unable to fetch internships"
        });
    }
});

// GET: Single internship
router.get("/:id", (req, res) => {
    try {
        const internship = db.prepare(
            "SELECT * FROM internships WHERE id = ?"
        ).get(req.params.id);

        if (!internship) {
            return res.status(404).json({
                success: false,
                error: "Internship not found"
            });
        }

        res.status(200).json({
            success: true,
            data: internship
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Unable to fetch internship"
        });
    }
});

// POST: Create internship
router.post("/", (req, res) => {
    try {
        const error = validateInternship(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                error
            });
        }

        const {
            title,
            company,
            domain,
            location,
            work_mode,
            description,
            stipend = "",
            duration = "",
            skills = ""
        } = req.body;

        const id = randomUUID();

        db.prepare(`
            INSERT INTO internships
            (id, title, company, domain, location,
             work_mode, description, stipend, duration, skills)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            id, title.trim(), company.trim(), domain.trim(),
            location.trim(), work_mode, description.trim(),
            stipend, duration, skills
        );

        const created = db.prepare(
            "SELECT * FROM internships WHERE id = ?"
        ).get(id);

        res.status(201).json({
            success: true,
            message: "Internship created successfully",
            data: created
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Unable to create internship"
        });
    }
});

// PUT: Update complete internship
router.put("/:id", (req, res) => {
    try {
        const existing = db.prepare(
            "SELECT * FROM internships WHERE id = ?"
        ).get(req.params.id);

        if (!existing) {
            return res.status(404).json({
                success: false,
                error: "Internship not found"
            });
        }

        const error = validateInternship(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                error
            });
        }

        const {
            title,
            company,
            domain,
            location,
            work_mode,
            description,
            stipend = "",
            duration = "",
            skills = ""
        } = req.body;

        db.prepare(`
            UPDATE internships SET
            title = ?,
            company = ?,
            domain = ?,
            location = ?,
            work_mode = ?,
            description = ?,
            stipend = ?,
            duration = ?,
            skills = ?,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `).run(
            title.trim(), company.trim(), domain.trim(),
            location.trim(), work_mode, description.trim(),
            stipend, duration, skills, req.params.id
        );

        const updated = db.prepare(
            "SELECT * FROM internships WHERE id = ?"
        ).get(req.params.id);

        res.status(200).json({
            success: true,
            message: "Internship updated successfully",
            data: updated
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Unable to update internship"
        });
    }
});

// DELETE: Delete internship
router.delete("/:id", (req, res) => {
    try {
        const result = db.prepare(
            "DELETE FROM internships WHERE id = ?"
        ).run(req.params.id);

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                error: "Internship not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Internship deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Unable to delete internship"
        });
    }
});

module.exports = router;
