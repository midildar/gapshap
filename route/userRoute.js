const { register, login, setAvatar, getUsers, getUser } = require("../controller/userController")

const router = require("express").Router()

router.post("/register",register)
router.post("/login",login)
router.post("/setavatar/:id",setAvatar)
router.get("/users",getUsers)
router.get("/user/:id",getUser)

module.exports = router