const { generateBreakdown, generateDescription } = require("../services/aiService");

exports.breakdown = async (req, res, next) => {
  try {
    const result = await generateBreakdown(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.description = async (req, res, next) => {
  try {
    const result = await generateDescription(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};