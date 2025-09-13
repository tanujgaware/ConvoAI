const Joi=require("joi");
const signupSchema=Joi.object({
    email:Joi.string().required(),
    username:Joi.string().required(),
    password:Joi.string().required().min(8),
})
module.exports=signupSchema;