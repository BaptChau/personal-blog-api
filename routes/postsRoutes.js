const controller = require('../controller/postsController');

const express = require('express');
const router = express.Router();


router.get('/posts', (req, res) => {
    controller.PublicPostController.index(req, res);
});

router.get('/posts/:id', (req, res) => {
    controller.PublicPostController.showPost(req, res);
});

router.post('/posts', (req, res) => {
    controller.AdminPostController.createPost(req, res);
});

router.delete('/posts/:id', (req, res) => {
    controller.AdminPostController.deletePost(req, res);
});

router.patch('/posts/:id', (req, res) => {
    controller.AdminPostController.updatePost(req, res);
});

module.exports = router;
