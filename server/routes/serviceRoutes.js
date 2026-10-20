const express = require('express');
const router = express.Router();
const {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(getServices)
  .post(protect, authorize('admin', 'provider'), createService);

router.route('/:id')
  .get(getServiceById)
  .put(protect, authorize('admin', 'provider'), updateService)
  .delete(protect, authorize('admin', 'provider'), deleteService);

module.exports = router;
