const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const Redis = require('ioredis');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server,{cors:{origin:'*'}});
const redis = new Redis();

app.use(cors());
app.use(express.json());

let feeds=[];

app.get('/feed', async(req,res)=>{
 const cached=await redis.get('feeds');
 if(cached) return res.json(JSON.parse(cached));
 await redis.set('feeds',JSON.stringify(feeds));
 res.json(feeds);
});

app.post('/feed', async(req,res)=>{
 const feed={id:Date.now(),message:req.body.message};
 feeds.unshift(feed);
 await redis.set('feeds',JSON.stringify(feeds));
 io.emit('new-feed',feed);
 res.json(feed);
});

io.on('connection',(socket)=>console.log('Client connected'));

server.listen(5000,()=>console.log('Backend running on 5000'));
