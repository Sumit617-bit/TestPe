const express = require("express");
const app = express();
const cors=require("cors")
const client=require("./config/client")
const {Queue}=require("bullmq")
// require('dotenv').config();
const PORT = process.env.PORT || 4000;

const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.use(express.json());
const corsOptions = {
  origin: 'https://testpe.in', // Replace with your domain
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify the allowed methods if necessary
  credentials: true, // Include cookies in requests
}; 

app.use(cors(corsOptions));

client.on('connect', () => console.log('Redis connected...'));
const myqueue = new Queue("myqueue", { connection: client });

async function init() {
  console.log("this is working");
  const res = await myqueue.add("mydb", { email: "roshan1022003@gmail.com" },{ removeOnComplete: 10, removeOnFail: 30 },);
  console.log("job added", res.id);
}

// init();

//connecting to database
require("./config/database").connect();

//route import and mount
const user = require("./routes/user");
app.use("/api/v1.1.2", user);

app.get('/server',(req,res)=>{

    res.send("hello from server")
})

app.listen(PORT, () => {
    console.log(`App is listening at ${PORT}`);
})

