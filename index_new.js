const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// 中间件 解决跨域+解析json
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if(req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});
app.use(express.json());

// 配置你的DeepSeek密钥
const API_KEY = "sk-3a5410f278f94755bc348d3945ce9063";
const API_URL = "https://api.deepseek.com/v1/chat/completions";

// 接口地址：/chat
app.post('/chat', async (req, res) => {
  try {
    const { msg } = req.body;
    const result = await axios.post(API_URL, {
      model: "deepseek-chat",
      messages: [
        {role:"system",content:"你是热情可爱的新疆文化助手疆小馕，回答简洁友好"},
        {role:"user",content:msg}
      ],
      temperature:0.7
    },{
      headers:{
        "Authorization":`Bearer ${API_KEY}`,
        "Content-Type":"application/json"
      }
    });
    res.json({reply: result.data.choices[0].message.content});
  } catch (err) {
    res.json({reply:"服务暂时出错，请稍后再试"});
  }
});

app.listen(port, ()=>{
  console.log(`后端运行在 http://localhost:${port}`);
});