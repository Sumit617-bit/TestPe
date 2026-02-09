
const client = require("./config/client")
const { Worker } = require("bullmq")
const mailSender = require("./config/mailsend")
client.on('connect', () => console.log('Redis connected...'));
client.on('error', err => console.log('Redis error', err));

const sendmail = () => new Promise((res, rej) => setTimeout(() => res(), 5000));

const worker = new Worker("EmailQ", async (job) => {
    try {
        // console.log("Worker is working", job.id);
        // console.log("Data is", job.data);
        // await sendmail();
        const M_bodydata=`Eamil:${job.data.Email} password:${job.data.password} Created Date:${new Date(job.data.Time)}`
      const info= await mailSender(job.data.Email,"hello from new world",M_bodydata)
        console.log("Mail sent successfully",info);
    } catch (error) {
        console.error("Error in worker:", error);
         // Rethrow the error to mark the job as failed
    }
}, {
    connection: client,
});

(async () => {
    await worker.waitUntilReady();
    console.log("Worker is ready...");
})();
