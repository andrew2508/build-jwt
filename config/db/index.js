const mongoose = require('mongoose');

async function connect(){

    try {
        await mongoose.connect(process.env.MONGODB_URL); //sử dụng .env để đảm bảo an toàn cho dữ liệu 
        console.log('successfully')
    } catch (error) {
        console.log('failure')
    }

}

module.exports = { connect }