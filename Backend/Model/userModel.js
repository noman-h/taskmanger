const mongoose=require('mongoose')

const userSchema=mongoose.Schema(
    {
        name:{
            type:String,
            require:true
        },
        email:{
           type:String,
            require:true,
            unique:true   
        },
        phone:{
            type:Number,
            require:true
        },
        role:{
           type:String,
           default:'user' 
        },
        password:{
             type:String,
            require:function (){
                return this.authtype==='local'
            }
        },
        authtype:{
             type:String,
             enum:["google","local"],
             default:"local"    
        },
        theme:{
            type:String,
            default:"light"
        },
        otp:{
            type:Number,
            default:0
        },
        expiretime:{
            type:Date
        }
    }
)

module.exports=mongoose.model('users',userSchema)