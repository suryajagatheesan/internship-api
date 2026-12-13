
const express = require("express");
const db = require("./database");
const { validateInternship } = require("./validation");

const router = express.Router();

// GET all internships with pagination
router.get("/", (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100
  ) {
    return res.status(400).json({
      error: "Invalid page or limit. Limit must be 1-100."
    });
  }

  const offset = (page - 1) * limit;

  const total = db.prepare(
    "SELECT COUNT(*) AS count FROM internships"
  ).get().count;

  const records = db.prepare(
    "SELECT * FROM internships ORDER BY id DESC LIMIT ? OFFSET ?"
  ).all(limit, offset);

  res.json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    data: records
  });
});

// GET all applications
router.get("/applications", (req, res) => {
  const applications = db.prepare(`
    SELECT * FROM applications ORDER BY id DESC
  `).all();

  res.json({
    total: applications.length,
    data: applications
  });
});

// GET internship by ID
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      error: "Invalid internship ID"
    });
  }

  const record = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(id);

  if (!record) {
    return res.status(404).json({
      error: "Internship not found"
    });
  }

  res.json(record);
});

// POST create internship
router.post("/", (req, res) => {
  const error = validateInternship(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const { name, company, role, status } = req.body;

  const result = db.prepare(`
    INSERT INTO internships (name, company, role, status)
    VALUES (?, ?, ?, ?)
  `).run(
    name.trim(),
    company.trim(),
    role.trim(),
    status || "Applied"
  );

  const record = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(result.lastInsertRowid);

  res.status(201).json({
    message: "Internship created successfully",
    data: record
  });
});

// POST submit application
router.post("/applications", (req, res) => {
  const { fullName, email, phone, internshipId, message } = req.body;

  if (
    !fullName?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !internshipId ||
    !message?.trim()
  ) {
    return res.status(400).json({
      error: "All application fields are required"
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      error: "Invalid email address"
    });
  }

  if (!/^\d{10}$/.test(phone)) {
    return res.status(400).json({
      error: "Phone number must contain 10 digits"
    });
  }

  const internship = db.prepare(
    "SELECT id FROM internships WHERE id = ?"
  ).get(Number(internshipId));

  if (!internship) {
    return res.status(404).json({
      error: "Internship not found"
    });
  }

  const result = db.prepare(`
    INSERT INTO applications
    (full_name, email, phone, internship_id, message)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    fullName.trim(),
    email.trim(),
    phone.trim(),
    Number(internshipId),
    message.trim()
  );

  res.status(201).json({
    message: "Application submitted successfully",
    applicationId: result.lastInsertRowid
  });
});

// PUT update internship
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      error: "Invalid internship ID"
    });
  }

  const error = validateInternship(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const { name, company, role, status } = req.body;

  const result = db.prepare(`
    UPDATE internships
    SET name = ?, company = ?, role = ?, status = ?
    WHERE id = ?
  `).run(
    name.trim(),
    company.trim(),
    role.trim(),
    status || "Applied",
    id
  );

  if (result.changes === 0) {
    return res.status(404).json({
      error: "Internship not found"
    });
  }

  const updated = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(id);

  res.json({
    message: "Internship updated successfully",
    data: updated
  });
});

// DELETE internship
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      error: "Invalid internship ID"
    });
  }

  const result = db.prepare(
    "DELETE FROM internships WHERE id = ?"
  ).run(id);

  if (result.changes === 0) {
    return res.status(404).json({
      error: "Internship not found"
    });
  }

  res.json({
    message: "Internship deleted successfully"
  });
});

module.exports = router;
