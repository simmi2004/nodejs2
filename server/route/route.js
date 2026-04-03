const express = require("express")
const router = express.Router()
const {createUser,loginUser,getAllUser,getUserById} = require("../api/user/userController")
cont authmiddleware = require("../middleware/authmiddleware")

router.post("/createuser",createUser)
router.post("/loginuser",loginUser)
router.post("/getalluser",getAllUser)
router.post("/getuserbyid",authmiddleware,getUserById)
router.post("/deleteuserbyid",authmiddleware,deleteUserById)
router.post("/updateuserbyid",authmiddleware,updateUserById)
// router.post("/getuserbyid",authmiddleware,getUserById)
// router.post("/deleteuserbyid",authmiddleware,deleteUserById)
// router.post("/updateuserbyid",authmiddleware,updateUserById)



module.exports = router