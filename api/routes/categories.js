var express = require('express');
var router = express.Router();
const isAuthenticated = true; //buraya authentication logic gelecek

router.all("*", (req,res,next)=>{
    if(isAuthenticated){
        next();
    }
    else{
        res.json({ success:false, message:"Not authenticated"});
    }
})

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.json({ success:true });
});

module.exports = router;
