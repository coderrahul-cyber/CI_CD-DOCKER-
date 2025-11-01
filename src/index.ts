import express from 'express';
import { PrismaClient } from '@prisma/client';
const app = express();
const prisma = new PrismaClient();
app.get('/', async (req, res) => {
  const data = await prisma.user.findMany();
  res.json({
    data
  });
});

app.post('/',async (req,res) =>{
  const user = await prisma.user.create({
    data:{
      name : Math.random().toString(36).substring(7),
      password : "123456"
    }
  });
  console.log(user);
  res.send('Hello, POST endpoint works!');
});

app.listen(3000);