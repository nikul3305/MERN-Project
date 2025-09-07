const express = require('express');
const app = express();
const usersRouter = require('./Router/usersRouter')
const path = require('path');
const bodyParser = require('body-parser');
const engine = require('ejs-blocks')
const cookieParser = require('cookie-parser');
require('@dotenvx/dotenvx').config()


const connectDatabase = require('./config/connect');
const startServer = async ()=>{
    try{
        await connectDatabase();
        console.log('Api Running...');
    }catch(err){
        console.error("Failed to start the application",err.stack);
    }
}
startServer();

app.engine('ejs', engine);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({extended:true}));
app.use('/', usersRouter);

app.listen(3000, () => {
    console.log(`Listening on port `);
});
