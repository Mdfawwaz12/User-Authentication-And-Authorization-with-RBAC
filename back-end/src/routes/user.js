const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const authorize = require('../middlewares/authorize');
const userController = require('../controllers/userController');

router.get('/', authenticate, authorize('admin'), userController.getUsers);

module.exports = router;
