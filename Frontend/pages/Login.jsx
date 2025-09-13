import React from 'react'
import { useState } from 'react';
import axios from "axios"
import {useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify';
import '../styles/Login.css'

const Login = () => {
  let [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const navigate=useNavigate();
  let handleChange = (e) => {
    let fieldName = e.target.name;
    setFormData((currData) => {
      currData[fieldName] = e.target.value;
      return { ...currData };
    })
  }
  let handleSubmit = async (e) => {
    try {
      e.preventDefault();
      let response = await axios.post("http://localhost:3000/login",  formData , { withCredentials: true });
      if(response.status===200){
        toast.success("Logg In Successfull");
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response.data);
    }
  };
  return (
    <div className='login'>
      <div className='title'>Login</div>
      <form className='form' onSubmit={handleSubmit} action="">
        <label htmlFor="username">Username:</label>
        <input name='username' value={formData.username} onChange={handleChange} type="text" placeholder='Enter Username' />
        <label htmlFor="password">Password:</label>
        <input name='password' value={formData.password} onChange={handleChange} type="password" placeholder='Enter Password' />
        <button className='loginbtn'>Log In</button>
      </form>

    </div>
  )
}

export default Login