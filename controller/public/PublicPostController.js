const index = (req, res) => {
  res.send('List of posts');
};

const showPost = (req, res) => {
  const postId = req.params.id;
  res.send(`Details of post ${postId}`);
};

module.exports = { index, showPost };
