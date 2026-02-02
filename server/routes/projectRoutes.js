const express = require('express');
const router = express.Router();
const {
  createProject,
  getAllProjects,
  getProject,
  updatePhase,
  updateApproval,
  deleteProject
} = require('../controllers/projectController');

// Base: /api/projects
router.route('/')
  .get(getAllProjects)
  .post(createProject);

router.route('/:id')
  .get(getProject)
  .delete(deleteProject);

router.put('/:id/phase', updatePhase);
router.put('/:id/approve', updateApproval);

module.exports = router;