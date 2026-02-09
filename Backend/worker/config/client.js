
const Redis = require("ioredis");
require("dotenv").config();

const client = new Redis({
    password: process.env.R_PASSWORD,
    host:process.env.R_HOST,
    port:process.env.R_PORT,
    maxRetriesPerRequest: null
  });

  module.exports=client;