// import json server
const jsonServer=require('json-server')
// create server for resumeBuilder
const resumeServer=jsonServer.create()
// connect with db
const router=jsonServer.router("db.json")
// middleware
const middileware=jsonServer.defaults()

const  PORT=3000 || process.env.PORT

// use middileware json
resumeServer.use(middileware)
// define client request to db.json
resumeServer.use(router)

resumeServer.listen(PORT,()=>{
    console.log(`Resume-Builder Server Started Running At Port ${PORT}... and is waiting for client request`);
})