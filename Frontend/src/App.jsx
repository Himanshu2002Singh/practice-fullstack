import React, { useState } from 'react';
// request ko fronted s backend tk le jane ka kam
import axios from 'axios'
import SliderCart from './SliderCart';

function App() {
  const[name,setName]= useState('');
  const[email,setEmail]= useState('');
  const[password,setPassword]= useState('');
  const[phone,setPhone]= useState('');
  const[user,setUser]= useState([]);


   
  function ttt(e){
      e.preventDefault();
      // data backend tk le jane k liye
      // axios ka use krte hai 
      // axios do tarike se data bhejta hai get and post
      // get request me url me hi data chala jata hai 
      // post request me data body me jata hai
      // axios.post(url,data)
      // axios.get(url)
      const ans = axios.post(
        'http://localhost:8000/api/register',
        {
         name, email , password, phone,
      });
      console.log("data aa gya ",ans.data);
     setUser(ans.data.data);  
       
    //  save a token in local storage (token fetch from backend with validate time)
     localStorage.setItem('token',ans.data.token);
       alert('form submited succefully')

      
  }

  return (
    <>
     <SliderCart/>
   <form onSubmit={ttt}>
     <input 
       placeholder='enter your name'
       value={name}
       onChange={(e)=>setName(e.target.value)}
       />

        <input 
       placeholder='enter your email'
       value={email}
       onChange={(e)=>setEmail(e.target.value)}
       />

       <input 
       placeholder='enter your password'
       value={password}
       onChange={(e)=>setPassword(e.target.value)}
       />

       <input 
       placeholder='enter your phone number'
       value={phone}
       onChange={(e)=>setPhone(e.target.value)}
       />

       <button type='submit'> click now </button>
       
   </form>

   </>
  );
}

export default App;