const users = require('../model/usersShema.js');
const bcrypt  = require('bcrypt');
const jwt = require('jsonwebtoken');
const secretKey = 'secretkey';

// home page
exports.homePage = (req,res)=>{
    res.redirect('/users/home')
}
exports.home = (req, res) => {
    try{
        res.render('home');
    }catch (err){
        console.log('home page error',err.message);
    }
}
// signUp page
exports.getSignup = (req, res) => {
    try{
        res.render('signUp');
    }catch (err){
        console.log('signup page error',err.message);
    }
}
exports.postSignup = async (req, res) => {
    const {name, email, password} = req.body;
    try {
        const hashPassword = await bcrypt.hash(password, 12);
        const create = new users({name, email, password: hashPassword});
        await create.save();
        if(!create) return res.redirect('/users/signUp');
        res.redirect('/users/login');
    }catch(err){
        console.log("signup failed:",err);
    }
}
//login page
exports.getLogin = (req, res) => {
    try{
        res.render('login');
    }catch (err){
        console.log('signup page error',err.message);
    }
}
exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    try{
        const user  = await users.findOne({  email });
        const data = await users.find();
        const token = jwt.sign({userId : user.id}, secretKey, {expiresIn: '1h'});
        res.cookie('token', token , { httpOnly:true } );
        console.log(token);
        if(!user) return res.redirect('/users/signUp');
        const isMatch =await bcrypt.compare(password, user.password);
        if(!isMatch) return res.redirect('/users/login');
        res.render('home',{user, data})
    }catch(err){
        console.log("login failed:",err);
    }
}
//  logout
exports.postLogout = async (req, res) => {
    try{
        res.clearCookie('token');
        res.redirect('/users/login');
    }catch(err){
        console.log("logout failed:",err);
    }
}
// middleware
exports.verifyToken = (req,res, next) => {
    const token = req.cookies.token;
    if(!token) return res.redirect('/users/signUp');
    try{
        const decoded = jwt.verify(token, secretKey);
        req.userId = decoded.userId;
        next();
    }catch(err){
        res.status(401).send('invalid token');
    }
}
