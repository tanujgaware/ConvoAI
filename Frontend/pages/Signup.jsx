import { useState } from 'react'
import axios from 'axios';
import "../styles/Signup.css";
import { toast } from 'react-toastify';

const Signup = () => {
  let [formData, setFormData ] = useState({
    email: "",
    username: "",
    password: ""
  });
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
      let response = await axios.post("http://localhost:3000/signup",  formData, { withCredentials: true });
      if(response.status===200){
        toast.success("Signed Up In");
        navigate("/");
      }
    } catch (err) {
      console.log("Error During Signup:",err)
      toast.error(err.response.data.details[0].message)
    }
  }
  return (
  <div className='signup'>
    <div className='title'>Sign Up</div>
    <form  className="form" onSubmit={handleSubmit} action="">
      <label htmlFor="email">Email:</label>
      <input name='email' value={formData.email} onChange={handleChange} type="text" placeholder='Enter Email' /><br />
      <label htmlFor="username">Username:</label>
      <input name='username' value={formData.username} onChange={handleChange} type="text" placeholder='Enter Username' /><br />
      <label htmlFor="password">Password:</label>
      <input name='password' value={formData.password} onChange={handleChange} type="password" placeholder='Enter Password' /><br />
      <button className='signupbtn'>Sign In</button>
    </form>
  </div>

  )
}

export default Signup