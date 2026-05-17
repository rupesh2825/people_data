const mongo=require('mongoose');
const dataSchema=new mongo.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true}
})

const UserRegisteration = mongo.model('register',dataSchema)

module.exports = UserRegisteration