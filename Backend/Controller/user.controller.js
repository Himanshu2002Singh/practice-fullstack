// import a user model (table)
const User = require('../Models/user.model')
// npm i jsonwebtoken & import jsonwebtoken
const jwt = require('jsonwebtoken')
require('dotenv').config();

// Token generate function
const generateToken=(response)=>{
    return jwt.sign({id:response.id},
        process.env.JWT_SECRET,{
       expiresIn:process.env.JWT_EXPIRES_IN
    });
};


// user registration function 
const registration= async(req,res)=>{
      try{
        //  check email exist in database or not 
   
        const email= req.body.email;
  
          const check = await User.findOne({where:{email}})
          
          if(check){
            return res.status(400).json({
                message:"email already register pls login"
            })
          }
        //   if email is not register then insert a data in database
          const response = await User.create(req.body);
          
    // generate  a token and assig a token in each and every
    //  new enyttry in data

           const token = generateToken(response);

          res.status(200).json({message:"Registartion sucefulll", data:response,token})
      }
      catch(err){
        res.status(500).json({message:'lkshfahahf',error:err});
      }
}


const login= async(req,res)=>{
     try{
        //  check email exist in database or not 
        const email= req.body.email;
          const check = await User.findOne({where:{email}})
          if(!check){
            return res.status(400).json({
                message:"email not found pls register"
            })
          }
    //    agr email exist krta hai to password check krna hai
          if(check.password !== req.body.password)
             return res.json({message:'invalid password'})

        //   generat  a token 
               const token = generateToken(check);

          res.status(200).json({message:'login kr diya ab nhi krunga',data:check,token});
}
catch(err){
    res.status(500).json({message:'error',error:err})
}

}

module.exports= {registration, login}