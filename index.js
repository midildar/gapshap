require("dotenv").config()
const express  = require("express")
const cors = require("cors")
const connection = require("./config/db")
const userRoute = require("./route/userRoute")
const messageRoute = require("./route/messageRoute")
const socket = require("socket.io")
const { createAdapter } = require("@socket.io/redis-adapter")
const { createClient } = require("redis")
const app = express()

connection()

app.use(cors())
app.use(express.json())


app.use("/api/auth",userRoute)
app.use("/api/message",messageRoute)

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const server = app.listen(process.env.PORT || 5000,()=>{
    console.log(`Server started on Port ${process.env.PORT}`)
})

const io = socket(server,{
    cors: {
        origin: [
            "http://localhost:3000",
            "https://gapshap-nxls.onrender.com",
            "https://gapshap.pages.dev"
        ],
        credentials: true,
    },
})

if (process.env.REDIS_URL) {
  const pubClient = createClient({ url: process.env.REDIS_URL })
  const subClient = pubClient.duplicate()  // sub needs its own connection

  Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
    io.adapter(createAdapter(pubClient, subClient))
    console.log("Redis adapter connected")
  })
}

global.onlineUsers = new Map()

io.on("connection",(socket)=>{
    global.chatSocket = socket
    socket.on("add-user",(userId)=>{
        onlineUsers.set(userId,socket.id)
    })
    socket.on("send-msg",(data)=>{
        const sendUserSocket = onlineUsers.get(data.to)
        if(sendUserSocket){
            socket.to(sendUserSocket).emit("msg-recieve",data.message)
        }
    })

})