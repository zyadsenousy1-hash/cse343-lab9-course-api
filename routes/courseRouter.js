const express = require('express');
const router = express.Router();
const Courses = require('../models/Course');

// CREATE
router.post('/', async (req, res) => {
  try {
    const newCourse = await Courses.create(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    const allCourses = await Courses.find();
    res.status(200).json(allCourses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const course = await Courses.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const result = await Courses.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );
    if (result.matchedCount === 0) return res.status(404).json({ message: 'Course not found' });
    res.status(200).json({ message: 'Course updated successfully', result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const result = await Courses.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Course not found' });
    res.status(200).json({ message: 'Course deleted successfully', result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;