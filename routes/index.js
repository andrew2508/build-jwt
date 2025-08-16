const authRoute = require('./auth')
const userRoute = require('./user')

function route(app){
    
    app.use('/v1/auth',authRoute)
    app.use('/v1/user',userRoute)

}

module.exports = route;