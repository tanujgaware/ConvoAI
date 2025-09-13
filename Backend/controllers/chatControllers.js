const Chat = require("../models/chat");
const Message = require("../models/message");
const ExpressError = require("../ExpressError.js");
const messageSchema = require("../utils/messageSchema.js");
const { OpenAI } = require("openai");

require('dotenv').config();


const openai = new OpenAI({
    apiKey: process.env.SECRET_KEY, // Set your OpenAI API key
});

function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    throw new ExpressError(401, "Access Denied");
};

function wrapAsync(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch((err) => next(err));
    };
};

const getChats= [isLoggedIn, wrapAsync(async (req, res, next) => {
    let { userId } = req.params;
    if (userId.toString() !== req.user._id.toString()) {
        return next(new ExpressError(401, "You are not authorized"));
    }
    const chats = await Chat.find({ userId: req.params.userId });
    res.status(200).json(chats);
})];

const getMessages=[ isLoggedIn, wrapAsync(async (req, res, next) => {
    const chat = await Chat.findById(req.params.chatId).populate("messages");
    if (!chat) {
        return next(new ExpressError(404, "Chat Not Found"))
    }
    if (chat.userId.toString() !== req.user._id.toString()) {
        return next(new ExpressError(403, "Unauthorized to access this chat"));
    }
    if (chat.messages.length == 0) {
        return next(new ExpressError(404, "Messages Not Found"));
    }
    res.status(200).json(chat.messages);
})];

const newChats=[ isLoggedIn, wrapAsync(async (req, res, next) => {
    let userId = req.user._id;
    let newChat = new Chat({userId});
    await newChat.save();
    res.status(201).json({ chatId: newChat._id });
})];

const addMessage=[isLoggedIn, wrapAsync(async (req, res, next) => {
    let { error } = messageSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error);
    }
    let { data } = req.body;
    let newChatId = req.params.chatId;
    const chat = await Chat.findById(newChatId);
    if (!chat) {
        return next(new ExpressError(404, "Chat Not Found"));
    }
    if (chat.userId.toString() != req.user._id.toString()) {
        return next(new ExpressError(401, "You are not authorized in "));
    }
    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini", // Model name
        messages: [{ role: "user", content: data }],
    });
    let reply = response.choices[0].message.content;
    // console.log(message)
    let newMsg = new Message({prompt:data, response:reply,});
    chat.messages.push(newMsg);
    await newMsg.save();

    if(chat.title=="New Chat"){
        const titleResponse = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "user", content: `Generate a short title (max 5 words) for this chat message: "${data}"` }
            ],
        });
        chat.title = titleResponse.choices[0].message.content.trim();
    }
    await chat.save();
    res.status(201).send({ message: "Message created Successfully", messageData: newMsg });
})];

const deleteChat=[isLoggedIn, wrapAsync(async (req, res, next) => {
    let { chatId } = req.params;
    const chat = await Chat.findById(chatId);
    if (!chat) {
        return next(new ExpressError(404, "Chat not found"));
    };
    if (chat.userId.toString() !== req.user._id.toString()) {
        return next(new ExpressError(401, "No Right to delete chat"));
    };
    await Chat.findByIdAndDelete(chatId);
    res.status(200).send({ message: "Chat Deleted Successfully" })
})];

const editMessage=[wrapAsync(async(req,res,next)=>{
    let {id,editData}=req.body;
    let msg=Message.findById(id);
    if(!msg){
        return next(new ExpressError(401,"Message Not Found"));
    }

    const newResponse = await openai.chat.completions.create({
        model: "gpt-4o-mini", // Model name
        messages: [{ role: "user", content: editData }],
    });
    let reply = newResponse.choices[0].message.content;
    await Message.findByIdAndUpdate(id,{prompt:editData,response:reply});
    res.status(200).send("Message Updated")
})]

module.exports={getChats,getMessages,addMessage,newChats,deleteChat,editMessage}