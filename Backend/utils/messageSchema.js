const Joi=require("joi");
const messageSchema=Joi.object({
    data:Joi.string().trim().min(1).required(),
})
module.exports=messageSchema