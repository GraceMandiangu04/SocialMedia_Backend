const router = require('express').Router()

router.post('/v1/users/signup' , (req, res)=>{
    res.json({message:"/v1/users/signup"})
});

module.exports = router;