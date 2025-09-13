const mongoose=require("mongoose");
const User=require("./user");
const Message=require('./message')
const Schema=mongoose.Schema;
const chatSchema=new Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    title:{
        type:"String",
        default:"New Chat",
    },
    messages:[
        {type:mongoose.Schema.Types.ObjectId,ref:"Message"}
    ],
    createdAt:{
        type:Date,
        default:Date.now
    },
});
chatSchema.post("findOneAndDelete",async(chat)=>{
    if(chat){
        await Message.deleteMany({_id:{$in:chat.messages}});
    }
});
const Chat=mongoose.model("Chat",chatSchema);
module.exports=Chat;