var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/ground', function(req, res, next) {
  res.render('notesground');
});

router.get('/login', function(req, res, next) {
  res.render('loginPage');
});
module.exports = router;
