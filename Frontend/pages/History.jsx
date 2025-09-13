import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import "../styles/History.css"
import "@mui/icons-material";

const History = ({ setMsgArray, checkHistory, history, user, isAuthenticated, handleChat }) => {
  let { chatId } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    isAuthenticated();
  }, []);
  let handleNewChat = () => {
    navigate("/");
    setMsgArray([]);
  }
  let handleDelete = async (item) => {
    try {
      let response = await axios.delete(`http://localhost:3000/chats/${item._id}/delete`, { withCredentials: true });
      if (response.status === 200) {
        navigate("/");
        setMsgArray([]);
        checkHistory();
        toast.success(`${item._id} deleted`)
      }
    } catch (err) {
      console.log(err);
      toast.error("Error Deleting chat");
    }
  }
  return (
    <div className="historyContainer">
      <div className="historyHeader">
        <span>Chats</span>
        <button className="newChatBtn" onClick={handleNewChat}>New Chat</button>
      </div>
      <div className="loggedInText">
        Logged in as: <b><i>{user?.username}</i></b>
      </div>

      {history.map((chat, index) => (
        <div key={chat._id} className={`${chat._id===chatId?`chatStyle`:`chatItem`}`} onClick={() => handleChat(chat._id)}>
          <span className="chatTitle">{chat.title}</span>
          <span className="deleteIcon" onClick={(e) => handleDelete(chat)}>🗑️</span>
        </div>
      ))}
    </div>
  )
}

export default History