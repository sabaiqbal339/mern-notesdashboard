import mongoose from 'mongoose';

const notesSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    content:{
        type:String,
        require:true
    },
},
    {timestamps:true}  //create at //deleted at
);

const Note = mongoose.model("Note",notesSchema);

export default Note;

