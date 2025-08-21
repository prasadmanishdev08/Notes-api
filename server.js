const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());

let notes = [
    {
        id:1, title: "First Note", content: "This is my first note "},
    
];

// Routes
app.get("/", (req,res) =>{
    res.send("Welcome to Notes API");

});

app.get("/notes", (req,res)=>{
    res.json(notes);
});

// Get all notes
app.get("/notes", (req,res)=>{
    res.json(notes);

});

// Add a new note

app.post("/notes", (req,res)=>{
    const newNote ={
        id: notes.length+1,
        title: req.body.title,
        content:req.body.content,

    };
    notes.push(newNote);
    res.status(201).json(newNote);
});


// Update a note

app.put("/notes/:id", (req,res)=>{
    const note = notes.find((n) => n.id ==req.params.id);
    if(!note) return res.status(404).send("Notes not found");

    note.title = req.body.title;
    note.content = req.body.content;
    res.json(note);

});

// Delete a note
app.delete("/notes/:id", (req,res)=>{
    notes =notes.filter((n)=> n.id!= req.params.id);
    res.send("Note deleted successfully");
});

// Start Server
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});