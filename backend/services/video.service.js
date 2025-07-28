const httpStatus = require("http-status");
const { Data } = require("../../backend/models/video.model");
const ApiError = require("../utils/ApiError");
const Values = require("../utils/values");


// Getting a video using ID

const getVideoById = async (id) => {
  const result = await Data.findById(id);
  return result;
};

//Getting all videos from database

const getVideos = async (title, contentRating, genres, sortBy) => {
  const titleMatch = { title: { $regex: title, $options: "i" } };
  const contentRatings = getPossibleContentRating(contentRating);
  const contentRatingMatch = { contentRating: { $in: contentRatings } };
  let genreMatch = { genre: { $in: genres } };
  if (genres.includes("All")) {
    genreMatch = null;
  }
  const videos = await Data.find({
    ...genreMatch,
    ...contentRatingMatch,
    ...titleMatch,
  });
  const sortedVideos = sortVideos(videos, sortBy);
  return sortedVideos;
};


// Fetch all the possible content rating based on given argument . For eg. if argument is 12+ then the possible content ratings
 // will be 12+, 16+, 18+ 

const getPossibleContentRating = (contentRating) => {
  let contentRatings = [...Values.contentRating];
  if (contentRating == "Anyone") {
    return contentRating;
  }
  if (contentRating == "All") {
    return contentRatings;
  }
  const contentRatingIndex = contentRatings.indexOf(contentRating);
  const possibleContentRating = contentRatings.slice(contentRatingIndex);
  console.log(possibleContentRating);

  return possibleContentRating;
};


// Sorting videos based on releaseDate or viewCounts

const sortVideos = (videos, sortBy) => {
  videos.sort((video1, video2) => {
    let field1 = video1[sortBy];
    let field2 = video2[sortBy];
    if (sortBy === "releaseDate") {
      field1 = new Date(field1).getTime();
      field2 = new Date(field2).getTime();
    }
    if (field1 > field2) {
      return -1;
    }
    return 1;
  });
  return videos;
};


// Post video to the server

const postVideo = async (videoBody) => {
  const video = await Data.create(videoBody).catch((error) => {
    if (mongoose.Error.ValidationError) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Video Link already exist");
    }
  });
  return video;
};


// Increase upVote or downVote on the video

const updateVotes = async (videoId, typeofvote, change) => {
  const video = await Data.findById(videoId);
  if (!video) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Video not found with matching Id"
    );
  }

  if (change == "increase") {
    if (typeofvote == "downVote") {
      video.votes.downVotes += 1;
    } else if (typeofvote == "upVote") {
      video.votes.upVotes += 1;
    }
  } else {
    if (typeofvote == "downVote") {
      video.votes.downVotes -= 1;
    } else if (typeofvote == "upVote") {
      video.votes.upVotes -= 1;
    }
  }
  await video.save();
  return;
};



//Increase view count everytime a video is opened

const updateViews = async (id) => {
  const video = await Data.findById(id);
  if (!video) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "Video not found with matching Id"
    );
  }
  video.viewCount += 1;
  await video.save();
  return;
};



module.exports = {
  getVideos,
  getVideoById,
  postVideo,
  updateVotes,
  updateViews,
};






// const httpStatus = require("http-status");
// const mongoose = require("mongoose");
// const {Video} = require("../models");
// const Values = require("../utils/values");
// const ApiError = require("../utils/ApiError");

// const addVideo = async (videoBody) => {
//     const video = await Video.create(videoBody)
//     .catch(error => {
//         if(mongoose.Error.ValidationError){
//             throw new ApiError(httpStatus.BAD_REQUEST,'Video Link already exist');
//         }
//     });
//     return video;
// };

// const getPossibleContentRatings = (contentRating) => {
//     let contentRatings = [...Values.contentRatings];
//     if(contentRating === "All"){
//         return contentRatings;
//     }

//     const contentRatingIndex = contentRatings.indexOf(contentRating);
    
//     const possibleContentRatings = contentRatings.slice(contentRatingIndex);
//     return possibleContentRatings;
// };

// // const sortVideos = (videos,sortBy) => {
// //     videos.sort((video1,video2) =>{
// //         let field1 = video1[sortBy];
// //         let field2 = video2[sortBy];

// //         if(sortBy === "releaseDate"){
// //             field1 = new Date(field1).getTime();
// //             field2 = new Date(field2).getTime();
// //         }

// //         if(field1>field2){
// //             return -1;
// //         }
// //         return 1;
// //     });
// //     return videos;
// // }

// const getVideos = async (title,contentRating,genres,sortBy) => {
//     const tempVideo = await Video.find();
//     console.log("tempVideo: ", tempVideo)
//     //batman ====> Batman
//     // const titleMatch = {title: {$regex: title, $options:"i"}};

//     // //Eg: 12+ will return 12+/7+/Anyone
//     // const contentRatings = getPossibleContentRatings(contentRating);
//     // const contentRatingMatch = { contentRating: {$in:contentRatings}};
//     // console.log("contentRatings: ", contentRatings , "typof content rating: ", typeof contentRatings)
//     // console.log("genre: ", genres)
//     // //["Educational", "sports", "Comedy"]
//     // let genreMatch = {genre:{$in:genres}};
//     // if(genres.includes("All")){
//     //     genreMatch = {};
//     // }

//     // const videos= await Video.find({
//     //     ...titleMatch,
//     //     ...contentRatingMatch,
//     //     ...genreMatch,
//     //     limit:25, //number of records nrred to be returned
//     //     skipp:1 //1->0-25 || 2-> 26-50 || 3 -> 51-75
//     // })

//     // const sortedVideos = sortVideos(videos,sortBy);

//     // return videos;
//     const filter = {};
//     if(title){
//         filter.title = {$regex:title, $options:"i"};
//     }
//     if(contentRating && contentRating !== "All"){
//         const contentRatings = getPossibleContentRatings(contentRating);
//         filter.contentRating = {$in:contentRatings};
//     }
//     if(genres && !genres.includes("All")){
//         filter.genre = {$in:genres};
//     }

//     let sortQuery = {};
//     if(sortBy === "ViewCount"){
//         sortQuery = {viewCount:-1};
//     }
//     else if(sortBy === "releaseDate"){
//         sortQuery = {releaseDate:-1};
//     }

//     const videos = await Video.find(filter).sort(sortQuery).limit(25).skip(0);
//     // const sortedVideos = sortVideos(videos,sortBy);
//     return videos;
// };




// const findVideoById = async (id) => {
//     const video = await Video.findById(id);
//     if(!video){
//         throw new ApiError(httpStatus.NOT_FOUND, "No video found with matching id");
//     }
//     return video;
// }

// const getVideo = async (id) => {
//     const video = await findVideoById(id);
//     return video;
// }

// const changeViews = async (id) => {
//     const video = await findVideoById(id);
//     video.viewCount+=1;
//     await video.save();
//     return;
// }

// const changeVotes = async (id,voteType,changeType) => {
//     const video = await findVideoById(id);
//     let changeVoteType;
//     if(voteType === "upVote"){
//         changeVoteType = "upVotes";
//     }
//     else{
//         changeVoteType = "downVotes";
//     }
//     const prevVotes = video.votes[changeVoteType];
//     let newVotes = prevVotes;
//     if(changeType === "increase"){
//         newVotes+=1;
//     }
//     else{
//         newVotes-=1;
//     }
//     newVotes = Math.max(newVotes,0);
//     video.votes[changeVoteType] = newVotes;
//     await video.save();
//     return;
// };

// module.exports = {
//     addVideo,
//     getVideos,
//     getVideo,
//     changeVotes,
//     changeViews,
// };