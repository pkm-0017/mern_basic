const express = require('express');
const noteModel = require('./models/note.model.js');

const app = express();
app.use(express.json());// middleware to parse JSON request bodies
app.post('/notes' , async (req , res)=>{
    const data = req.body;
   await  noteModel.create({ 
        title : data.title, 
        description : data.description
    })
    res.status(201).json({
        message : "note created successfully"
    })
})
 
app.get('/notes' , async (req , res)=>{
    const notes = await noteModel.findOne({
        
    });  // returns a array of all notes
    res.status(200).json({
        message : "notes fetched successfully",
        notes : notes
    })

    })


    app.delete('/notes/:id' , async(req , res)=>{
        const id = req.params.id ;
        await noteModel.findOneAndDelete({
            _id : id
        })
        res.status(200).json({
            message : "note deleted successfully"

        })
    })


    app.patch('/notes/:id', async(req , res)=>{
        const id = req.params.id ;
        const description = req.body.description ;
        await noteModel.findOneAndUpdate({_id:id  } , {description: description})
        res.status(200).json({
            message : "note updated successfully"
        })
    })

/*
Post / notes => create a new note
get / notes => get all notes
get / notes/:id => get a single note by id
put / notes/:id => update a note by id
delete / notes/:id => delete a note by id
*/




module.exports = app;