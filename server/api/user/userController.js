const User = require("./userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const createUser = async(req,res) =>{
    try{
        let validation = []
        const {name,email,password,phone} = req.body
        if(!name || typeof name !== "string"){
            validation.push("name is required and type must be string")
        }
        if(!email || typeof email !== "string"){
            validation.push("email is required and type must be string")
        }
        if(!password || typeof password !== "string"){
            validation.push("password is required and type must be string")
        }
        if(!phone || typeof phone !== "string"){
            validation.push("phone is required and type must be string")
        }

        if(validation.length>0){
            return res.json({
                status:400,
                success:false,
                message:"validation error",
                error:validation
            })
        }

           
        const uniqueEmail = await User.findOne({email})
        if(uniqueEmail){
            return res.json({
                status:400,
                success:false,
                message:"user alreaedy exist with same email id"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const newUser = new User({
            name,
            email,
            password:hashedPassword,
            phone
        })

        await newUser.save()

        res.json({
            status:201,
            success:true,
            message:"a new user is created successfully",
            data:newUser
        })


    }catch(err){
        res.json({
            status:500,
            success:false,
            message:"internal server errror",
            error:err.message
        })
    }
}


const loginUser = async(req,res) =>{
    try{
        const {email,password} = req.body 
        if(!email){
            return res.json({
                status:400,
                success:false,
                message:"email is required"
            })
        }

        const existEmail = await User.findOne({email})
        if(!existEmail){
            return res.json({
                status:404,
                success:false,
                message:"email is not exist"
            })
        }

        const comparePassword = await bcrypt.compare(password,existEmail.password)

        if(!comparePassword){
            return res.json({
                status:400,
                success:false,
                message:"password is not matched"
            })
        }


        // generate token 

        const token = await jwt.sign({userId:existEmail._id,email:existEmail.email,phone:existEmail.phone},"your_secret_key",{expiresIn:"1d"})

        res.json({
            status:200,
            success:true,
            message:"user is login successfully",
            token,
            existEmail
        })


    }catch(err){
     res.json({
        status:500,
        success:false,
        message:"internal server error",
        error:err.message
     })
    }
}

const getAllUser = async(req,res) =>{
    try{
       const user = await User.find()
       res.json({
        status:200,
        success:true,
        message:"all user is get successfully",
        data:user
       })
    }catch(err){
res.json({
        status:500,
        success:false,
        message:"internal server error",
        error:err.message
     })
    }
}


const getUserById = async(req,res) =>{
    try{

        const {id} = req.body 

        if(!id){
            return res.json({
                status:400,
                success:false,
                message:"id is required"
            })
        }

        const userId = await User.findById(id)

        if(!userId){
            return res.json({
                status:404,
                success:false,
                message:"id is not get inside the database"
            })
        }

        res.json({
            status:200,
            success:true,
            message:"user is get successfully by id",
            data:userId
        })

    }catch(err){
res.json({
        status:500,
        success:false,
        message:"internal server error",
        error:err.message
     })
    }
}
const deleteUserById = async(req,res) =>{
    try{

        const {id} = req.body
        const deletedUser = await User.findByIdAndDelete(id)

        if(!deletedUser){
            return res.json({
                status:404,
                success:false,
                message:"id is not found in the database"
            })
        }

        res.json({
            status:200,
            success:true,
            message:"user is deleted successfully",
            data:deletedUser
        })

    }catch(err){
        res.json({
            status:500,
            success:false,
            message:"internal server error",
            error:err.message
        })
    }
}
module.exports = {createUser,loginUser,getAllUser,getUserById,deleteUserById}