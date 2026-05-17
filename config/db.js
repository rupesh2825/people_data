const mongo=require('mongoose')

function dbConnect(){
    mongo.connect('mongodb://JOBList:2005@ac-aexhjb7-shard-00-00.xhjgav2.mongodb.net:27017,ac-aexhjb7-shard-00-01.xhjgav2.mongodb.net:27017,ac-aexhjb7-shard-00-02.xhjgav2.mongodb.net:27017/?ssl=true&replicaSet=atlas-28a9tr-shard-0&authSource=admin&appName=SmartSafty')
    .then(()=> console.log("Database is Connected"))
    .catch((err)=> console.log(err))
}

module.exports=dbConnect
