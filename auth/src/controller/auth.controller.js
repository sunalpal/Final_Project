const userModel=require("../models/user.model")



const register = async(req, res) => {
  try {
    const { username, password,fullName:{firstName,lastName},role,addresses } = req.body;
   
  const existuser= await userModel.findOne({
    $or:[
        {username :username},{password:encryptedPassword}
    ]
   })

    if (existuser) {
      return res.status(404).json({
        message: "User Already Exist",
      });
    }

    const newUser=await userModel.create({
        username,
        password
    })

    const token=setCookie()
    res.status(201).json({
        message:"User Register SuccessFully"
    })

  } catch (error) {
    return res.status(500).json({
      message: " Something error happens in  catch block",
    });
  }
};

module.exports = {
  register,
};
