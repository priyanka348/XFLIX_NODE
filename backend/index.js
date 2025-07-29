const mongoose = require("mongoose");
const app = require("./app");
const config = require("./config/config");
const express = require("express");



//Creating the express app
app.use(express.json());
const DB_URI = config.mongoose.url
mongoose
  .connect(`${DB_URI}`, {
    useNewUrlParser: true,
  })
  .then(() => console.log("Connected to DB at ", DB_URI))
  .catch(() => console.log("Failed to connect at DB at", DB_URI));
app.listen(`${config.NODE_PORT || 8082}`, () => {
  console.log(`App is running on port ${config.port}`);
});

// const mongoose = require("mongoose");
// const config = require("./config/config");
// const app = require("./app");

// let server;
// mongoose.connect(config.mongoose.url,config.mongoose.options).then(()=>{
//   console.log('Connected to MongoDB');
//   server = app.listen(config.port, () => {
//       console.log('App is up and running');
//   })
// }).catch(err => console.log("Failed to connect to DB", err));
// //Connects to mongoose
// // mongoose
// //    .connect(config.mongoose.url, config.mongoose.options)
// //    .then(()=>{
// //     console.log('Connected to MongoDB')
// //     server = app.listen(config.port, ()=>{
// //         console.log('App is up and running')
// //     });
// //     return;
// //    })
// //    .catch((error)=>{
// //     logger.error("error connecting to MongoDB: ", error.message);
// //    });

// //    const exitHandler = () => {
// //     if(server){
// //         server.close(() =>{
// //             logger.info("Server closed");
// //             process.exit(1);
// //         });
// //     }else{
// //         process.exit(1);
// //     }
// //    };

// //    const unexpectedErrorHandler = (error) => {
// //     logger.error(error);
// //     exitHandler();
// //    };

// //    process.on("uncaughtException", unexpectedErrorHandler);
// //    process.on("unhandledRejection", unexpectedErrorHandler);

// //    process.on("SIGTERM", () => {
// //     logger.info("SIGTERM received");
// //     if(server){
// //         server.close();
// //     }
// //    });

