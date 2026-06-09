const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    userName : {
        type: String,
        required : true,
        min:4,
        max:20,
        unique:true,
        trim : true
    },
    email : {
        type: String,
        required: true,
        unique: true,
        max: 50,
    },
    password : {
        type: String,
        required: true,
        min: 8,
    },
    isAvatarImageSet : {
        type: Boolean,
        default: false
    },
    avatarImage : {
        type: String,
        default: ""
    }
},
{
    timestamps: true
})

module.exports = mongoose.model("User",userSchema)