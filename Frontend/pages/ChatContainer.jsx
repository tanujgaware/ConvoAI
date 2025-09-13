import { use, useState } from 'react';
import axios from "axios"
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useRef } from 'react';
import { toast } from 'react-toastify';
import ClipLoader from "react-spinners/ClipLoader";
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import "../styles/ChatContainer.css"

const ChatContainer = ({ msgArray, setMsgArray, checkHistory, user, isAuthenticated }) => {
    let [formData, setFormData] = useState("");
    const [editData,setEditData]=useState("");
    const [loading, setLoading] = useState(false);
    const [msgEdit, setMsgEdit] = useState("");
    const [editingId,setEditingId]=useState(null);
    let { chatId } = useParams();
    let navigate = useNavigate();
    const messagesEndRef = useRef(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom();
    }, [msgArray]);

    useEffect(() => {
        isAuthenticated();
    }, []);
    useEffect(() => {
        setMsgArray([]);
    }, [chatId])

    useEffect(() => {
        if (user) {
            getChats();
        } else {
            setMsgArray([]);
            navigate("/");
        }
    }, [chatId, user]);
    let getChats = async () => {
        try {
            if (chatId) {
                let response = await axios.get(`http://localhost:3000/chats/${chatId}/messages`, { withCredentials: true });
                if (response.status == 200 && response.data.length > 0) {
                    setMsgArray(response.data)
                    return;
                };
                navigate("/");
            }
        } catch (err) {
            setMsgArray([]);
            toast.error("Unable to load conversation");
            navigate("/");
        }
    }
    const handleChange = (e) => {
        setFormData(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        let newChatId = chatId;
        setLoading(true); // Start loading
        scrollToBottom();
        try {
            if (chatId == undefined) {
                let createdChat = await axios.post("http://localhost:3000/chats/create", user, { withCredentials: true });
                newChatId = createdChat.data.chatId;
            }
            let response = await axios.post(`http://localhost:3000/chats/${newChatId}/messages`, { data: formData }, { withCredentials: true });
            setMsgArray((prev) => { return [...prev, response.data.messageData] })
            setFormData("");
            toast.success("Message entered");
            if (!chatId) {
                checkHistory();
                navigate(`/chats/${newChatId}/messages`);
            }
        } catch (err) {
            console.error("Error submitting message:", err);
            toast.error("Error Submitting message")
            navigate("/");
        } finally {
            setLoading(false);
        }
    };
    const handleClick = (msg) => {
        setEditData(msg.prompt);
        setMsgEdit(msg.prompt);
        setEditingId(msg._id);
    }
    const handleEditSubmit=async(msg)=>{
        try{
            setLoading(true);
            console.log(msg)
            let id=msg._id;
            let response=await axios.put(`http://localhost:3000/message/${msg._id}/edit`,{id,editData},{withCredentials:true});
            if(response.status==200){
                setMsgEdit();
                getChats();
                setLoading(false);
            }
        }catch(err){
            toast.error("Some Error Occured");
        }
    }
    return (
        <div className='mycontainer'>
            <div className="messages">
                {msgArray ? msgArray.map((msg) => (
                    <div key={msg._id} className='onechat'>
                        {msgEdit && editingId==msg._id ?
                            <form className='textDiv'>
                                <div className='' style={{ display: "flex", flexDirection: "column" }}>
                                    <textarea onChange={(e)=>{setEditData(e.target.value)}} className='textArea' value={editData}></textarea>
                                    <div className='btns'>
                                        <button onClick={(e)=>{
                                            e.preventDefault();
                                            handleEditSubmit(msg);
                                        }}>Submit</button>
                                        <button onClick={() => setMsgEdit("")}>Cancel</button>
                                    </div>
                                </div>
                            </form>
                            :
                            <div className="prompt">
                                <div className="promptText">
                                    {msg.prompt}
                                    <ModeEditIcon onClick={() => handleClick(msg)} className='edit' style={{ fontSize: "0.75rem",display:"none"}} />
                                    <ContentCopyIcon onClick={()=>navigator.clipboard.writeText(msg.prompt)} className='copy' style={{ fontSize: "0.75rem",display:"none" }}/>
                                </div>
                            </div>
                        }
                        <div className="response">
                            <div className='responsetext'>
                                {msg.response.split('\n').map((line, i) => {
                                    if (line.startsWith('###')) {
                                        return (
                                            <p key={i} className="responseP">
                                                <strong><u>{line.replace(/#+\s*/, '')}</u></strong>
                                            </p>
                                        );
                                    } else if (line.startsWith('##')) {
                                        return (
                                            <p key={i} className="responseP">
                                                <strong>{line.replace(/#+\s*/, '')}</strong>
                                            </p>
                                        );
                                    } else if (line.startsWith('-')) {
                                        return (
                                            <p key={i} className="responseP">
                                                • {line.replace('-', '').trim()}
                                            </p>
                                        );
                                    } else if (line.startsWith('```')) {
                                        return <div key={i} style={{ margin: "8px 0" }}></div>;
                                    } else {
                                        return (
                                            <pre key={i} className="responseP">
                                                <code>{line}</code>
                                            </pre>
                                        );
                                    }
                                })}
                            </div>
                        </div>
                    </div>
                )) : <p></p>}
                {loading && (
                    <div className="loading">
                        <ClipLoader color="#4f46e5" loading={true} size={30} />
                        <p>Generating response...</p>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form className='inputForm' onSubmit={handleSubmit} action="">
                <div className='inputContainer'>
                    <input onChange={handleChange} value={formData} className='input' name="input" id="" placeholder='Try Something!!!'></input>
                    <button className='submit-btn'>Go</button>
                </div>
            </form>
        </div>
    )
}

export default ChatContainer