const Router=require("express");
const chat=require("../controllers/chatControllers");
const router=Router();

router.route("/users/:userId/chats").get(chat.getChats);
router.route("/chats/:chatId/messages").get(chat.getMessages);
router.route("/chats/create").post(chat.newChats);
router.route("/chats/:chatId/messages").post(chat.addMessage);
router.route("/chats/:chatId/delete").delete(chat.deleteChat);
router.route("/message/:msgID/edit").put(chat.editMessage);

module.exports=router
