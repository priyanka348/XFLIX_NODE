const mongoose = require("mongoose");
const values = require("../utils/values");
const contentRatings = values.contentRating;
const genres = values.genres
const videoSchema = new mongoose.Schema({
  videoLink: {
    type: String,
    required: true,
    unique: true,
     trim : true
  },
  title: {
    type: String,
    required: true,
    trim : true
  },
  genre: {
    type: String,
    required: true,
    trim: true,
    validate(value) {
      if (!genres.includes(value))
      {
        throw new Error("Invalid Genre!")
        }
    }
  },
  contentRating: {
    type: String,
    required: true,
    trim: true,
    validate(value) {
      if (!contentRatings.includes(value))
      {
        throw new Error("Invalid content rating")
        }
    }
  },
  releaseDate: {
    type: String,
    required: true,
    trim : true
  },
  previewImage: {
    type: String,
    required: true,
    trim : true,
    default : "https://i.ibb.co/nbYsmJB/xflix.jpg"
  },
  votes: {
    upVotes: {
      type: Number,
      default: 0,
      required : true
    },
    downVotes: {
      type: Number,
      default: 0,
      required : true
    },
  },
  viewCount: {
    type: Number,
    default: 0,
    required : true
  },
});
const Data = mongoose.model("Data", videoSchema);
module.exports.Data = Data;



// const mongoose = require("mongoose");
// const validator = require("mongoose-unique-validator");
// const {videoLink} = require('../validations/custom.validation');
// const Values = require("../utils/values")

// const contentRatings = Values.contentRatings;
// const genres = Values.genres;

// const videoRegExp = /^((?:https?:)?\/\/)?((?:www|m)\.)?((?:youtube\.com|youtu.be))(\/(?:[\w\-]+\?v=|embed\/|v\/)?)([\w\-]+)(\S+)?$/

// const videoSchema = mongoose.Schema({
//     title:{
//       type:String,
//       required:true,
//       trim:true,
//     },
//     videoLink:{
//         type:String,
//         required:true,
//         trim:true,
//         unique:true,
//         validate(value){
//             if(!videoRegExp.test(value)){
//                 throw new Error('Please addd a valid video link.')
//             }
//         }
//     },
//     contentRating: {
//         type:String,
//         required:true,
//         trim:true,
//         validate(value){
//             if(!contentRatings.includes(value)){
//                 throw new Error("Invalid Content Rating");
//             }
//         },
//     },
//     genre:{
//         type:String,
//         required:true,
//         trim:true,
//         validate(value){
//             if(!genres.includes(value)){
//                 throw new Error("Invalid genre");
//             }
//         }
//         // validate: [array=>arr.length>0, 'Atleast one genre is required.']
//     },
//     releaseDate:{
//         type:Date,
//         default:Date.now,
//         required:true,
//         trim:true,
//     },
//     previewImage:{
//         type:String,
//         trim:true,
//         default:"https://i.ibb.co/nbYsmJB/Xflix.jpg"
//     },
//     viewCount:{
//         type: Number,
//         default:0,
//     },
//     votes:{
//         upVotes:{
//             type:Number,
//             default:0
//         },
//         downVotes:{
//             type:Number,
//             default:0
//         }
//     },
// });

// videoSchema.set('toJSON',{
//     transform:(document, returnedObject)=>{
//         returnedObject.id = returnedObject._id.toString()
//         delete returnedObject._id;
//         delete returnedObject.__v;
//     }
// })

// videoSchema.plugin(validator,{message:'must be unique'})

// const Video = mongoose.model("Video", videoSchema);
// //  module.exports.Video = Video;
// module.exports = {
//     Video,
//   }
  