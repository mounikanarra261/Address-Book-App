import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
const app=express();
app.use(express.json());
app.use(cors());
import { bookRouter } from './routers.js';

mongoose.connect("mongodb://localhost:27017/Book")

const Bookschema=new mongoose.Schema({
    Mailname:{type:String,required:true},
    Firstname:{type:String,required:true},
    Lastname:{type:String,required:true},
    Email:{type:String,required:true},
    Phone:{type:String,required:true},
    StreetAddress:{type:String,required:true},
    PostalCode:{type:String,required:true},
    City:{type:String,required:true},
    Country:{type:String,required:true},
    Labels:{type:String,required:true}
    },
    {versionKey:false}
);

export const books=mongoose.model('book',Bookschema);

app.use("/api",bookRouter);

app.listen(3000,()=>{
    console.log("server running on http://localhost:3000")
});