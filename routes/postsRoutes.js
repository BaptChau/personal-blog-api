const controller = require('../controller/postsController');

const express = require('express');
const router = express.Router();


router.get('/posts', (req, res) => {
    controller.index(req, res);
});

router.get('/posts/:id', (req, res) => {
    controller.showPost(req, res);
});

router.post('/posts', (req, res) => {
    controller.createPost(req, res);
});

router.delete('/posts/:id', (req, res) => {
    controller.deletePost(req, res);
});

router.patch('/posts/:id', (req, res) => {
    controller.updatePost(req, res);
});

module.exports = router;
