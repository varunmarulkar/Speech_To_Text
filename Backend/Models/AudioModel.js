import mongoose from "mongoose";

const audioSchema=new mongoose.Schema({
    fileName:{
        type:String,
        required:true
    },
    filePath:{
        type:String,
        required:true
    },
    transcription:{
        type:String,
        default:""
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

const AudioModel=mongoose.model("Audio",audioSchema)
export default AudioModel;