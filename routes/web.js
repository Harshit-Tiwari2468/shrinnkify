const express = require("express");
const {
  getAllLinks,
  getLinkByCode,
  incrementClicks,
} = require("../models/linkModel.js");

const router = express.Router();

router.get("/", async (req, res) => {
  const links = await getAllLinks();
  res.render("index", { links });
});

router.get("/code/:code", async (req, res) => {
  const link = await getLinkByCode(req.params.code);
  if (!link) return res.status(404).send("Not Found");
  res.render("stats", { link });
});

router.get("/:code", async (req, res) => {
  const link = await getLinkByCode(req.params.code);
  if (!link) return res.status(404).send("Not Found");
  await incrementClicks(req.params.code);
  res.redirect(link.long_url);
});

router.get("/healthz", (req, res) => {
  res.json({ ok: true, version: "1.0" });
});

module.exports = router;
