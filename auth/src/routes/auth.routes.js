const express = require('express')
const validators = require('../middlewares/validator.middleware')
const authContoller = require('../controllers/auth.controller')
const authMiddleware = require('../middlewares/auth.middleware')

const router = express.Router()


router.post('/register',validators.registerUserValidations, authContoller.registerUser)

router.post('/login',validators.loginUserValidations, authContoller.loginUser)

router.get('/me',authMiddleware.authMiddleware,authContoller.getCurrentUser)

router.get('/logout',authContoller.logoutUser)

router.get('/users/me/addresses',authMiddleware.authMiddleware,authContoller.getUserAddresses)

router.post('/users/me/addresses',validators.addUserAddressValidations, authMiddleware.authMiddleware, authContoller.addUserAddress)

router.delete('/users/me/addresses/:addressId',authMiddleware.authMiddleware, authContoller.deleteUserAddress)

module.exports = router