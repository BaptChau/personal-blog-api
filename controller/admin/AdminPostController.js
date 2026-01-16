const createPost = (req, res) => {
  const newPost = req.body;
  res.status(201).send(`Post created with ID: ${newPost.id}`);
};

const deletePost = (req, res) => {
  const postId = req.params.id;
  res.send(`Post ${postId} deleted`);
};

const updatePost = (req, res) => {
  const postId = req.params.id;
  const updatedPost = req.body;
  res.send(`Post ${postId} updated with data: ${JSON.stringify(updatedPost)}`);
};

module.exports = { createPost, deletePost, updatePost };
