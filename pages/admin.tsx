import {useState} from 'react';

export default function Admin(){
 const [message,setMessage]=useState('');

 const submit=async()=>{
   await fetch('http://localhost:5000/feed',{
     method:'POST',
     headers:{'Content-Type':'application/json'},
     body:JSON.stringify({message})
   });
   setMessage('');
 }

 return(
   <div>
     <h1>Admin Feed Publisher</h1>
     <input
       value={message}
       onChange={e=>setMessage(e.target.value)}
       placeholder='Enter update'
     />
     <button onClick={submit}>Publish</button>
   </div>
 )
}