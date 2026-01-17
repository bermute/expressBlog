const mongoose = require("mongoose");
const asyncHandler = require("express-async-handler");
require("dotenv").config(); // .env 파일을 사용하기 위해

const connectDb = asyncHandler(async () => {
    const connect = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`DB connectd: ${connect.connection.host}`); // DB연결 성공 시 터미널에 출력
});

module.exports = connectDb;