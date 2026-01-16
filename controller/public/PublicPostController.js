export const index = (req, res) => {
  res.send('List of posts');
};

export const showPost = (req, res) => {
  const postId = req.params.id;
  res.send(`Details of post ${postId}`);
};