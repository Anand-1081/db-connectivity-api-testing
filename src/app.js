// yaha pe bus server create karne ke liye code hai
const express = require('express');
const noteModel = require('./modules/note.model.js');
const app = express();
app.use(express.json()); // express.json() middleware ko use karna zaruri hai taki hum request body ko access kar sakein


  app.post("/notes", async(req,res) => {
    const data = req.body
    await noteModel.create({title: data.title, description: data.description})
    res.status(201).json({"message": "Note created "})
  })


  app.get('/notes',async(req,res) => {
    const notes = await noteModel.find()  // alwase return array of notes  ----  [{},{}]  , []
    // find one  it only find one object only  ----   {} , null 
    res.status(200).json({message: "Notes retrieved successfully", notes: notes})
  })

  // delete /notes/:index
  app.delete('/notes/:id', async (req, res) => {

     const id = req.params.id
     const deletedNote = await noteModel.findByIdAndDelete( {_id : id})
     res.status(200).json({"message": "Note deleted successfully"})
  } )

    app.patch('/notes/:id', async (req,res) => {
        const id = req.params.id
        const description = req.body.description
        await noteModel.findByIdAndUpdate({_id : id}, {description: description})
        res.status(200).json({"message": "Note updated successfully"})
     })


module.exports = app;