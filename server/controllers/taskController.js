const Task = require("../models/Task");

const ALLOWED = ["title", "description", "priority", "status", "category", "deadline", "subtasks"];

const pick = (obj) =>
  ALLOWED.reduce((acc, key) => {
    if (obj[key] !== undefined) acc[key] = obj[key];
    return acc;
  }, {});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/tasks?search=&status=&priority=&category=&sort=&page=&limit=
exports.getTasks = async (req, res, next) => {
  try {
    const { search, status, priority, category, sort = "newest" } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);

    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search) filter.title = { $regex: escapeRegex(search), $options: "i" };

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      deadline: { deadline: 1 },
      title: { title: 1 },
    };

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sortMap[sort] || sortMap.newest)
        .skip((page - 1) * limit)
        .limit(limit),
      Task.countDocuments(filter),
    ]);

    res.json({ tasks, total, page, pages: Math.ceil(total / limit) || 1 });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/stats
exports.getStats = async (req, res, next) => {
  try {
    const base = { user: req.user._id };
    const [total, done, inProgress, todo, overdue] = await Promise.all([
      Task.countDocuments(base),
      Task.countDocuments({ ...base, status: "done" }),
      Task.countDocuments({ ...base, status: "in-progress" }),
      Task.countDocuments({ ...base, status: "todo" }),
      Task.countDocuments({ ...base, status: { $ne: "done" }, deadline: { $lt: new Date() } }),
    ]);

    res.json({
      total,
      done,
      inProgress,
      todo,
      overdue,
      progress: total ? Math.round((done / total) * 100) : 0,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Task.aggregate([
      { $match: { user: req.user._id, category: { $exists: true, $ne: "" } } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, name: "$_id", count: 1 } },
    ]);
    res.json({ categories });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/:id
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...pick(req.body), user: req.user._id });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      pick(req.body),
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};