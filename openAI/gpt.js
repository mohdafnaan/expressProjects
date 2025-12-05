import express, { response } from "express";
import dotenv from "dotenv";
dotenv.config();
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";


const app = express();
app.use(express.json());

let  port = process.env.PORT;

app.get("/",(req,res)=>{
    try {
        res.status(200).json({msg : "Test API"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

app.post("/gpt",async (req,res)=>{
    try {
       let client = new OpenAI({
        apiKey : process.env.KEY
       });
       let userInput = req.body.question;

       let complete = await client.chat.completions.create({
        model : "gpt-3.5-turbo",
        messages : [{role : "user", content : userInput}]
       });
       let output = complete.choices[0].message.content;

       
       res.status(200).json({msg : output})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

// open ai - google GEN ai
app.post("/ggl",async (req,res)=>{
    try {
       let client = new GoogleGenAI({
        apiKey : process.env.GKEY
       });

       let response = await client.models.generateContent({
        model : "gemini-2.5-flash",
        contents : req.body.question})
       res.status(200).json({msg : response.text})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

// open ai ===> GROQ;

app.post("/groq",async (req,res)=>{
    try {
       let client = new Groq({
        apiKey : process.env.GROQKEY
       });

       let response = await client.chat.completions.create({
        messages : [ 
            {
                role : "user",
                content : req.body.question
            }
        ],
        model : "llama-3.3-70b-versatile",
       })
       
       
       res.status(200).json({msg : response.choices[0].message.content})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

app.listen(port,()=>{
    console.log(`server is running at http://localhost:5000`);
})