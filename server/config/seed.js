const Admin = require("../api/user/userModel")
require("dotenv").config()
const bcrypt = require("bcryptjs")

const name = process.env.ADMIN_NAME
const email = process.env.ADMIN_EMAIL
const password = process.env.ADMIN_PASSWORD
const phone =  process.env.ADMIN_PHONE


const createAdmin = async(req,res) =>{
    try{
        const existEmail = await Admin.findOne({email})

        if(!existEmail){
            try{
              const hashedPassword = await bcrypt.hash(password,10)
              const admin = new Admin({
                name:name,
                email:email,
                password:hashedPassword,
                phone:phone
              })

              await admin.save()

              console.log("a new admin is created successfully")

            }catch(err){
           console.log("error",err)
            }
        }
        console.log("admin is already exist")


    }catch(err){
   console.log("error",err)
    }
}

module.exports = {createAdmin}