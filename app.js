const express = require("express");

const logger = require("./src/logger");

const app = express();

const userRoutes = require('./src/routes/userRoutes')

app.use(express.json());

app.use('/api/users', userRoutes)

// app.use((req, res) => {
//     res.status(404).json({
//         success: false,
//         message: 'Resource not found!'
//     })
// }); 


app.use((err, req, res, next) => {
    logger.error(`Uncaught global error: ${err}`);
    res.status(500).json({success: false, message: 'Internal server error'})
})

module.exports = app; 
