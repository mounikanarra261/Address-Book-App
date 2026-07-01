import express from 'express';
import { books } from './server.js';
import { bookValidator } from './bookvalidator.js';

const router=express.Router();

router.post("/book/new",async(req,res)=>{
   try{
    const check=bookValidator.safeParse(req.body);
    if(!check.success){
        return res.status(400).json({
            message:'validation error failed',
            error: check.error.issues.map(e => e.message)
        });
    }
    const newbook=new books(req.body);
    await newbook.save()
    const {_id,...rest}=newbook._doc
    const result={
        id:_id,
        ...rest};
    res.status(201).json(result)
    }
    catch(err){
        res.status(500).json({'message' : 'All fields are required','err':err})
    }
   });

router.get('/book/all',async(req,res)=>{
    try{
        const allbooks=await books.find().lean()
        const result=allbooks.map(({_id,...rest})=>({
            id:_id,
            ...rest
        }))
        console.log(result);
        
        res.status(200).json(result)      
    }
    catch(err){
        res.status(500).json({'message':'Books not found', 'err': err})
    }
});

router.get('/book/:id',async(req,res)=>{
    try
    {
        const bookbyid=await books.findById(req.params.id)
        if(!bookbyid){
            res.status(404).json({'message':'book not found'});
        }
        const {_id,...rest}=bookbyid._doc
        const result={
            id:_id,
            ...rest};
        res.status(200).json(result)
    }
    catch(err)
    {
        res.status(500).json({'message' : 'Error found','err':err})
    }
});

router.put('/book/:id', async (req, res) => {
    const check=bookValidator.safeParse(req.body);
    if(!check.success){
        console.log(check.error);
        return res.status(400).json({
            messgae:"validation error failed",
            error: check.error.issues.map(e => e.message)
        });
    }
    try {
        const updatedbook = await books.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedbook) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }
        const {_id,...rest}=updatedbook._doc
        const result={id:_id,...rest}
        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({
            message: 'Error updating book','err':err
        });
    }
});

router.delete("/book/:id",async(req,res)=>{
     try {
        const deletedbook = await books.findByIdAndDelete(
            req.params.id
        );
        if (!deletedbook) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }
        res.status(200).json({'message':'Book deleted succesfully'});

    } catch (err) {
        res.status(500).json({
            message: 'Error Deleting book','err':err
        });
    }
});

export {router as bookRouter};

