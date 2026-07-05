const mongoose=require('mongoose')

const taskSchema=mongoose.Schema(
    {
        taskname:{
            type:String,
            require:true
        },
        taskdescription:{
           type:String,
            require:true,  
        },
        taskduedate:{
            type:Date,
            require:true, 
        },
        taskactivity:{
           type:String,
            default:"pending"  
        },
         taskassignto:{
            type:mongoose.Schema.Types.ObjectId,
           ref:'users',
           required:true
        },
        taskassignby:{
           type:mongoose.Schema.Types.ObjectId,
           ref:'users',
           required:true
        },
        status:{
           type:Boolean,
           default:true 
        },
        images:String
    },{
        timestamps:true,
    versionKey:false
    }
)

module.exports=mongoose.model('tasks',taskSchema)