import express from 'express';
import * as path from 'path';
import * as url from 'url';
import bodyParser from 'body-parser';
import fileupload from 'express-fileupload';
import session from 'express-session';
import cookie from 'cookie-parser';

const app = express();
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));


//application level url routes
import IndexRouter from './routes/IndexRouter.js';
import AdminRouter from './routes/AdminRouter.js';
import UserRouter from './routes/UserRouter.js'; 

//configuration to handle cookie 
app.use(cookie());

//configuration to extract request body content 
app.use(bodyParser());

//configuration to enable session  
app.use(session({"secret":"my pet name is shanky"}));

//configuration to extract request file content 
//https://github.com/mscdex/busboy#api
//max upload : 50 MB (Default : infinite)
app.use(fileupload({limits:{ fileSize: 50 * 1024 *1024 * 1024 }}));

//configuration for loading static files
app.use(express.static(path.join(__dirname,"public")));

//configuration for template pages & template engine
app.set("view engine","ejs");
app.set("views","./views");

//route level middleware
app.use("/admin",AdminRouter);
app.use("/user",UserRouter);
app.use("/",IndexRouter);

app.listen(3000);
console.log("Server invoked at link http://localhost:3000");