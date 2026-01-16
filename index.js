const express = require('express')
const app = express()
const port = 3000

// Middleware to parse JSON requests
app.use(express.json())

// Routes
app.use('/api', require('./routes/postsRoutes'))
app.use('/api', require('./routes/mainRoutes'))
app.use('/api', require('./routes/userRoutes'))

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})
