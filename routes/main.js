const express = require('express');
const router = express.Router();
const mainLayout = "../views/layouts/main.ejs";
const Post = require("../models/Post");
const asynchandler = require("express-async-handler");


router
    .get(
        ["/","/home"],
        asynchandler(async (req, res) => {
            const locals = {
                title: "Home",
            };

            const data = await Post.find({}); // 데이터베이스에 있는 데이터 모두 가져오기
            res.render('index', { locals , data , layout:mainLayout});
        })
    );

    // about.ejs를 랜더링하는데 mainLayout 레이아웃으로 감싸기
router
    .get('/about', (req, res) => {
        res.render('about', {layout:mainLayout});
    });

router
    .get(
        "/post/:id",
        asynchandler(async (req,res) => {
            const data = await Post.findOne({_id: req.params.id});
            res.render("post", {data, layout: mainLayout});
        })
    );

// 임시 데이터 저장하기
module.exports = router;

