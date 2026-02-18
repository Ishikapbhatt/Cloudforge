const router = require('express').Router();
const Course = require('../models/Course');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

router.post('/', verifyToken, isAdmin, async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const updated = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;