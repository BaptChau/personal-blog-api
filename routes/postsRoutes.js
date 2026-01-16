const controller = require('../controller/postsController');

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.slice(7);
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};


router.get('/posts', (req, res) => {
    controller.PublicPostController.index(req, res);
});

router.get('/posts/:id', (req, res) => {
    controller.PublicPostController.showPost(req, res);
});

router.post('/posts', requireAuth, (req, res) => {
    controller.AdminPostController.createPost(req, res);
});

router.delete('/posts/:id', requireAuth, (req, res) => {
    controller.AdminPostController.deletePost(req, res);
});

router.patch('/posts/:id', requireAuth, (req, res) => {
    controller.AdminPostController.updatePost(req, res);
});

module.exports = router;
