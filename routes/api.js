const express = require("express");
const { nanoid } = require("nanoid");
const validUrl = require("valid-url");
const {
  createLink,
  getAllLinks,
  getLinkByCode,
  deleteLink,
  codeExists,
} = require("../models/linkModel.js");

const router = express.Router();

const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

router.get("/links", async (req, res) => {
  const links = await getAllLinks();
  res.json(links);
});

router.get("/links/:code", async (req, res) => {
  const { code } = req.params;
  const link = await getLinkByCode(code);
  if (!link) return res.status(404).json({ error: "Not found" });
  res.json(link);
});

router.post("/links", async (req, res) => {
  let { long_url, code } = req.body;

  if (!validUrl.isUri(long_url))
    return res.status(400).json({ error: "Invalid URL" });

  if (code) {
    if (!CODE_REGEX.test(code))
      return res.status(400).json({ error: "Invalid code format" });
    if (await codeExists(code))
      return res.status(409).json({ error: "Code exists" });
  } else {
    code = nanoid(6);
  }

  const link = await createLink(code, long_url);
  res.json(link);
});

router.delete("/links/:code", async (req, res) => {
  const { code } = req.params;
  if (!(await codeExists(code)))
    return res.status(404).json({ error: "Not found" });
  await deleteLink(code);
  res.json({ ok: true });
});

module.exports = router;
