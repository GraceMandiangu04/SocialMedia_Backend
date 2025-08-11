const express = require('express');
const { sequelize } = require('./models');
const userRoutes = require('./routes/userRoutes')


const app = express();

app.get('/', (req, res)=>{
    res.json({
        message: " hello from my Social Media by Grace MANDIANGU"
    });
})




sequelize.sync()
  .then(() => {
    app.listen(3000, () => console.log("Listening on port 3000!"));
  })
  .catch(err => console.log('DB Sync error', err));


