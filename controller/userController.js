const User = require("../model/user")
const brcypt = require("bcrypt")

module.exports.register = async (req, res, next) => {
    try {
        console.log(req.body)
        const { userName, email, password } = req.body
        const userNameCheck = await User.findOne({ userName })
        if (userNameCheck) return res.json({ msg: "Username already in Use !", status : false})
        const emailCheck = await User.findOne({ email })
        if (emailCheck) return res.json({ msg: "email already in Use !", status : false })
        const hashedPassword = await brcypt.hash(password, 10)
        const user = await User.create({
            userName, email, password: hashedPassword
        })
        return res.json({msg : "user created successfully !", status : true, user: {user : user._id, userName : user.userName, isSet:user.isAvatarImageSet,image:user.avatarImage}})
    } catch (err) {
        next(err)
    }
}

module.exports.login = async (req, res, next) => {
    try {
        console.log(req.body)
        const { userName, password } = req.body
        const userCheck = await User.findOne({ userName })
        if (!userCheck) return res.json({ msg: "UserName or Password is incorrect !", status : false})
        const passwordCheck = await brcypt.compare(password,userCheck.password)
        if (!passwordCheck) return res.json({ msg: "UserName or Password is incorrect !", status : false })
        return res.json({msg : "user loggedin successfully !", status : true, user: {user : userCheck._id, userName : userCheck.userName, isSet:userCheck.isAvatarImageSet,image:userCheck.avatarImage}})
    } catch (err) {
        next(err)
    }
}

module.exports.setAvatar = async (req,res,next) => {
 try {
    const avatarImage = req.body.avatarImage
    const id = req.params.id
    const userData = await User.findByIdAndUpdate(id,{
        avatarImage,isAvatarImageSet: true
    })
    console.log(userData)
    return res.json({isSet:userData.isAvatarImageSet,image:userData.avatarImage})
 } catch (err) {
    next(err)    
 }   
}
module.exports.getUsers = async (req,res,next) => {
    try {
        const users = await User.find().select(["_id","userName","email","avatarImage"])
        return res.json(users)
    } catch (err) {
        next(err)
    }
}
module.exports.getUser = async (req,res,next) => {
    try {
       const id = req.params.id
       const userData = await User.findById(id).select(["userName","avatarImage","isAvatarImageSet"])
       console.log(userData)
       return res.json(userData)
    } catch (err) {
       next(err)    
    }   
   }