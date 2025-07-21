const express = require('express');
const validate = require("../middlewares/validate");
const videoValidation = require("../validations/video.validation");
const {videoController} = require('../controllers');

const router = express.Router();

router.get('/', validate(videoValidation.searchVideos), videoController.getVideos)
.get('/:videoId', validate(videoValidation.getVideo), videoController.getVideo)
.post('/',validate(videoValidation.addVideo), videoController.addVideo)
.patch('/:videoId/views', validate(videoValidation.updateViews), videoController.changeViews)
.patch('./videoId/votes', validate(videoValidation.updateVotes), videoController.changeVotes)

module.exports = router;