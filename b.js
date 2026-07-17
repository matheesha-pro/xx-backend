import 'dotenv/config';
import path from "path";
import {createConnection} from "mysql2";
import { fileURLToPath } from "url";
import express from "express";
import {createTransport} from "nodemailer";
import {appendFile} from "fs";


const __filename =fileURLToPath(import.meta.url);
const __dirname =path.dirname(__filename);

const PORT =process.env.PORT||1000;
let tempdata={};
let data={};
const app =express();


app.use(express.urlencoded({extended:true}));
app.use(express.static(__dirname));
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'b.html'));
})
  const con=createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME_1,
})

app.post('/submit',(req,res)=>{
    const name =req.body.name;
    const pass =req.body.pass;
   
con.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        const sqlquery="insert into reg(email,password) values(?,?)";
        con.query(sqlquery,[name,pass],(err,result)=>{
            if(err){
                console.log(err);
            }else{
                console.log("data insert successful");
                console.log(result);
                res.redirect('/u.html');
            }
        })
    }
})
}
)

app.post('/login',(req,res)=>{
   
    const n =req.body.e;
    const l=req.body.p;
    con.connect((err)=>{
        if(err){
            console.log(err);
        }else{
            const y= "select * from reg where email=? and password=?";
            con.query(y,[n,l],(err,result)=>{
                if(err){
                    console.log(err);
                }else if(result.length>0){
                    console.log("login succesfully");
                    res.redirect('/s.html');
                }else{
                    console.log("login error");
                    res.send("<script>alert('login error');</script>");
                }
            })
        }
    })
})

app.post('/sub',(req,res)=>{
    tempdata.seat=req.body.ff;
    data.type=req.body.ty;
    res.redirect('/no.html');
})

app.post('/sub',(req,res)=>{
    tempdata.seat=req.body.ff;
    data.type=req.body.ty;
    res.redirect('/no.html');
})

app.post('/sub',(req,res)=>{
    tempdata.seat=req.body.ff;
    data.type=req.body.ty;
    res.redirect('/no.html');
})

app.post('/normal',(req,res)=>{
   
    const a =req.body.s1;
    const b=req.body.s2;
    const c=req.body.n1;
    const d=req.body.n2;
    const e=req.body.n3;
    const g=req.body.n4;

    
    let info="Date: "+d+"\nTime: "+e+"\nService type: "+data.type+"\nFrom: "+a+" To "+b+"\nprice: Rs.1300.00 \nContact No: 0714588965\n************************";
    
    appendFile(path.join(__dirname,'ceylon.txt'),info,{encoding:"utf-8"},(err)=>{
            if(err){
                console.log("Ticket not download");
            }else{
                console.log("appen succesfully");
            }
    })
   
    con.connect((err)=>{
        if(err){
            console.log(err);
        }else{
            const qu="insert into towns(name,date,Time,From_town,To_town,seats,booking_type) values(?,?,?,?,?,?,?)";
            con.query(qu,[c,d,e,a,b,tempdata.seat,data.type],(err,result)=>{
                if(err){
                    console.log(err);
                }else{
                    console.log(" Booking succesfully");
                    const mailserver = createTransport({
                        service :"gmail",
                        auth:{
                            user:process.env.FROM_EMAIL,
                            pass:process.env.EMAIL_PASSWORD,
                        }

                    })
                    mailserver.sendMail({
                        from:process.env.FROM_EMAIL,
                        to:process.env.TO_EMAIL,
                        subject:'new gmail',
                        text:'Dear sir,you have booked '+tempdata.seat+' seats from '+a+' to '+b+' on '+d+' in '+e+'at central stand',
                    },(err)=>{
                        if(err){
                            console.log(err);
                        }
                    })
                    res.send("<script>alert('BOOKING SUCCESSFUL')</script> ");
                   
                }
            })
        }
    })
})

app.get("/download",(req,res)=>{
    const filepath =path.join(__dirname,"ceylon.txt");
    res.download(filepath,"TravelPass.txt",(err)=>{
       if(err) {
        console.log("error!");
       }else{
        console.log("downloading succesfully");
       }
    });


});


app.listen(PORT,()=>{
console.log("server connected");
})