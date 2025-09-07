const express = require('express');
const router = express.Router();
const usersController = require('../Controller/usersController');

const verifyToken = usersController.verifyToken;
//home page
router.get('/',verifyToken,usersController.homePage)
router.get('/users/home',verifyToken, usersController.home)
//signUp page
router.get('/users/signUp', usersController.getSignup);
router.post('/users/signUp',usersController.postSignup);
//login page
router.get('/users/login',usersController.getLogin)
router.post('/users/login',usersController.postLogin);
// logout page
router.post('/users/home/delete/:id',verifyToken,usersController.postLogout);

module.exports = router;