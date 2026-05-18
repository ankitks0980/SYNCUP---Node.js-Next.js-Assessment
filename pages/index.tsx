import {useEffect,useState} from 'react';
import io from 'socket.io-client';

const socket=io('http://localhost:5000');

export default function Home(){
 const [feeds,setFeeds]=useState([]);

 useEffect(()=>{
   fetch('http://localhost:5000/feed')
   .then(r=>r.json())
   .then(setFeeds);

   socket.on('new-feed',(feed)=>{
     setFeeds(prev=>[feed,...prev]);
   });

   return()=>socket.off('new-feed');
 },[]);

 return(
   <div>
     <h1>Live Feed</h1>
     {feeds.map((f:any)=><div key={f.id}>{f.message}</div>)}
   </div>
 )
}
