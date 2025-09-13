const mongoose=require("mongoose");
const Chat=require("./chat");
const Schema=mongoose.Schema;
const msgSchema=new Schema({
    prompt:{type:String,required:true},
    response:{type:String},
    timeStamp:{type:Date,default:Date.now}
});

const Message=mongoose.model("Message",msgSchema);
module.exports=Message;