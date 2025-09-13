import { useEffect, useState } from 'react'
import NavbarCont from '../pages/Navbar'
import Signup from '../pages/Signup.jsx'
import Login from '../pages/Login.jsx'
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useParams } from "react-router-dom";
import Container from '../pages/Container.jsx';
import axios from 'axios';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "./App.css"


function AppWrapper() {
  return (
    <>
      <ToastContainer position='top-center' autoClose={3000} />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </>
  );
}

function App() {
  let [user, setUser] = useState(null);
  let [history, setHistory] = useState([]);
  let [msgArray, setMsgArray] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    isAuthenticated();
  }, []);

  useEffect(() => {
    if (user) {
      checkHistory();
    } else {
      setHistory([]);
    }
  }, [user]);
  let checkHistory = async () => {
    try {
      if (!user) return;
      const userId = user._id;
      const recent = await axios.get(`http://localhost:3000/users/${userId}/chats`, { withCredentials: true });
      if (recent.status == 200) {
        setHistory(recent.data);
        return;
      }
      setHistory([]);
    } catch (err) {
      setHistory([]);
    }
  }
  let handleLogout = async () => {
    let response = await axios.get("http://localhost:3000/logout", { withCredentials: true });
    // console.log(response);
    if (response.status === 200) {
      setUser(null);
      setHistory([]);
      await isAuthenticated();
      toast.success("Logged out successfully");
    }
  }
  const isAuthenticated = async () => {
    let response = await axios.get("http://localhost:3000/isAuthenticated", { withCredentials: true });
    setUser(response.data.user);
  }
  const handleChat = async (item) => {
    let chatId = item;
    navigate(`/chats/${chatId}/messages`);
  }
  return (
    <div className='app'>
      <NavbarCont user={user}
        isAuthenticated={isAuthenticated}
        handleLogout={handleLogout}
        setMsgArray={setMsgArray}
        checkHistory={checkHistory}
        history={history}
        handleChat={handleChat} />
      <Routes>
        <Route path="/" element={<Container
          msgArray={msgArray}
          setMsgArray={setMsgArray}
          checkHistory={checkHistory}
          handleChat={handleChat}
          history={history}
          isAuthenticated={isAuthenticated}
          user={user} />}
        />
        <Route path="/chats/:chatId/messages" element={<Container
          msgArray={msgArray}
          setMsgArray={setMsgArray}
          checkHistory={checkHistory}
          handleChat={handleChat}
          history={history}
          isAuthenticated={isAuthenticated}
          user={user} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default AppWrapper;
