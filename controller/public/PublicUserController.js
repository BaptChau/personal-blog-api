const getToken = (req, res) => {
  const token = "some_generated_token";
  res.json({ token });
};

module.exports = { getToken };
