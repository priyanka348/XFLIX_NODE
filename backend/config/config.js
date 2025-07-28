const dotenv = require("dotenv");
const Joi = require("joi");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../../backend/.env") });
console.log();
const envVarSchema = Joi.object()
  .keys({
    PORT_NUMBER: Joi.number().default(8082),
    MONGODB_URL: Joi.string().description("Mongo DB Url").required(),
  })
  .unknown();
const { value: envVars, error } = envVarSchema
  .prefs({ errors: { label: "key" } })
  .validate(process.env);
if (error) {
  throw new Error(`Config validation error:${error.message}`);
}
module.exports = {
  port: envVars.PORT_NUMBER || 8082,
  mongoose: {
    url: envVars.MONGODB_URL,
  },
};


// const dotenv = require('dotenv');
// const path = require('path');
// const Joi = require('joi');

// dotenv.config({path:path.join(__dirname, '../../.env')});

// const envVarsSchema = Joi.object()
//    .keys({ 
//     NODE_ENV: Joi.string().valid('production', 'development', 'test').required(),
//     PORT: Joi.number().default(3000),
//     MONGODB_URL: Joi.string().required().description('Mongo DB url'),
//    })
//    .unknown();

// const {value: envVars, error} = envVarsSchema.prefs({errors:{label:'key'}}).validate(process.env);

// if(error){
//     throw new Error(`Config validation error: ${error.message}`);
// }

// // module.exports={
// //     env:envVars.NODE_ENV,
// //     port: envVars.PORT,
// //     //set mongoose configuration
// //     mongoose: {
// //         url: envVars.MONGODB_URL + (envVars.NODE_ENV === 'test' ? '-test' : ''),
// //         options: {
// //             useNewUrlParser:true,
// //             useUnifiedTopology:true,
// //         },
// //     }
// // };

// module.exports = {
//     env: envVars.NODE_ENV,
//     port: envVars.PORT,
//     mongoose: {
//       url: envVars.MONGODB_URL + (envVars.NODE_ENV === 'test' ? '-test' : ''),
//       options: {}, // Removed deprecated options
//     }
//   };