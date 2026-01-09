const express = require('express');
const { param, head } = require('.');
const router = express.Router();


router.get('/:id', function(req, res, next) {
  res.json({ body:req.body,
    query:req.query,
    params:req.params,
    header:req.headers
   });
})
module.exports = router;