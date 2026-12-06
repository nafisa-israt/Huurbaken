const express = require("express");
const Lead = require("../models/Lead");
const { validateLead } = require("../validate");

const router = express.Router();

// POST /api/leads: public, called by the website form
router.post("/", async (req, res, next) => {
  try {
    // honeypot: bots fill hidden fields. Pretend success, store nothing.
    if (typeof req.body?.website === "string" && req.body.website.trim() !== "") {
      return res.status(201).json({ success: true });
    }

    const { errors, data } = validateLead(req.body);
    if (Object.keys(errors).length) {
      return res.status(422).json({ success: false, errors });
    }

    const lead = await Lead.create(data);
    return res.status(201).json({ success: true, id: lead._id });
  } catch (err) {
    next(err);
  }
});

// GET /api/leads: private, needs the x-admin-key header
router.get("/", async (req, res, next) => {
  try {
    const key = process.env.ADMIN_KEY;
    if (!key || req.get("x-admin-key") !== key) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const leads = await Lead.find().sort({ createdAt: -1 }).limit(100).lean();
    return res.json({ success: true, count: leads.length, leads });
  } catch (err) {
    next(err);
  }
});

module.exports = router;