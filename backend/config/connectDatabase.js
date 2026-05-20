const mongoos = require("mongoose")

const connectDatabase = ()=>{
    mongoos.connect(process.env.DBURL).then(()=>{
        console.log("Mongo-DB Connected")
    }).catch((err)=>{
        console.log("Mongo-DB Connection Error", err.message)
    })
}

module.exports = connectDatabase;