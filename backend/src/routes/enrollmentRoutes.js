const router = require('express').Router();
const Enrollment = require('../models/Enrollment');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, async (req, res) => {
  const enrollment = await Enrollment.create({
    userId: req.user.id,
    courseId: req.body.courseId
  });
  res.json(enrollment);
});

router.get('/my', verifyToken, async (req, res) => {
  const enrollments = await Enrollment.find({ userId: req.user.id }).populate('courseId');
  res.json(enrollments);
});

module.exports = router;