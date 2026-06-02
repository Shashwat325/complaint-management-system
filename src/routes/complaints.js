const express = require('express');
const router = express.Router();
const {
  fileComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint
} = require('../controllers/complaintController');
const authmiddleware = require('../middlewares/authmiddleware');
const rolemiddleware = require('../middlewares/rolemiddleware');
const { body } = require('express-validator');

/**
 * @swagger
 * /api/complaints:
 *   post:
 *     summary: File a new complaint
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subject
 *               - description
 *             properties:
 *               subject:
 *                 type: string
 *                 example: Internet not working
 *               description:
 *                 type: string
 *                 example: My internet has been down since yesterday
 *     responses:
 *       201:
 *         description: Complaint filed successfully
 *       401:
 *         description: No token provided
 */
router.post('/', authmiddleware, [
  body('subject')
    .notEmpty()
    .withMessage('Subject is required')
    .isLength({ min: 5 })
    .withMessage('Subject must be at least 5 characters'),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters'),
],
fileComplaint
);

/**
 * @swagger
 * /api/complaints/my:
 *   get:
 *     summary: Get my complaints
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Complaints fetched successfully
 *       401:
 *         description: No token provided
 */
router.get('/my', authmiddleware, getMyComplaints);

/**
 * @swagger
 * /api/complaints/{id}:
 *   get:
 *     summary: Get a single complaint by ID
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Complaint ID
 *     responses:
 *       200:
 *         description: Complaint fetched successfully
 *       404:
 *         description: Complaint not found
 */
router.get('/:id', authmiddleware, getComplaintById);

/**
 * @swagger
 * /api/complaints:
 *   get:
 *     summary: Get all complaints (admin only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All complaints fetched successfully
 *       403:
 *         description: Access denied
 */
router.get('/', authmiddleware, rolemiddleware('admin'), getAllComplaints);

/**
 * @swagger
 * /api/complaints/{id}/status:
 *   put:
 *     summary: Update complaint status (admin only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Complaint ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: in-progress
 *     responses:
 *       200:
 *         description: Status updated successfully
 *       403:
 *         description: Access denied
 */
router.put('/:id/status', authmiddleware, rolemiddleware('admin'), [
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['pending', 'in-progress', 'completed'])
    .withMessage('Status must be pending, in-progress or completed'),
],
updateComplaintStatus
);

/**
 * @swagger
 * /api/complaints/{id}:
 *   delete:
 *     summary: Delete a complaint (admin only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Complaint ID
 *     responses:
 *       200:
 *         description: Complaint deleted successfully
 *       403:
 *         description: Access denied
 */
router.delete('/:id', authmiddleware, rolemiddleware('admin'), deleteComplaint);

module.exports = router;