const Note = require("../models/Note");

const getNotes = async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
};


const createNote = async (req,res) =>{
    try{
        const note = new Note({
            title: req.body.title,
            content: req.body.content,
        });
        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error){
        res.status(400).json({error:error.message});
    } 
};

// Update note

const updateNote = async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            { title: req.body.title, content: req.body.content },
            { new: true }
        );
        if (!updatedNote) return res.status(404).json({ message: "Note not found" });
        res.json(updatedNote);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports ={getNptes, createNote, updateNote, deleteNote};