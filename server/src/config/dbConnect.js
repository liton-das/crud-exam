const { default: mongoose } = require("mongoose")

const dbConnect =()=>{
    mongoose.connect(`mongodb+srv://${process.env.DB_Name}:${process.env.DB_PASSWORD}@cluster0.8fmkte3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`)
    console.log('db connected')
}
module.exports = dbConnect