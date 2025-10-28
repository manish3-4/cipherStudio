import User from "../models/user.model.js";
import  bcrypt from "bcryptjs";
import generateTokenAndSetCookie from "../utils/generateToken.js";

export const signup = async(req, res) => {
    try {
        const {firstName, lastName, email, password, confirmpassword, gender, mobile} = req.body;

        if(password !== confirmpassword){
            return res.status(400).json({error: "Passwords do not match backend."})
        }

        const user = await  User.findOne({mobile});
        if(user){
            return res.status(400).json({error: "Mobile number already exists."});
        }
        //Hashed password here
        const salt =  await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //https://avatar-placeholder.iran.liara.run/
        const boyProfilePic = `https://avatar.iran.liara.run/public/boy?username=${firstName}`;
        const girlProfilePic = `https://avatar.iran.liara.run/public/girl?username=${firstName}`;

        const newUser = new User({
            firstName:firstName.trim(),
            lastName:lastName.trim(),
            email:email.trim().toLowerCase(),
            password: hashedPassword,
            gender:gender.toLowerCase(),
            mobile:mobile.trim(),
            profilePic: gender === 'male' ? boyProfilePic : girlProfilePic,
            settings: {
                theme: "light"
            }
        });

        if(newUser){
            //Generate JWT token here
            generateTokenAndSetCookie(newUser._id, res);
            await  newUser.save();
        res.status(201).json({
            id:  newUser._id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
            mobile: newUser.mobile,
            profilePic: newUser.profilePic,
            settings: newUser.settings

        });
        }else{
            res.status(400).json({message: "Failed to create user."})
        }


    } catch (error) {
        console.log("Error in Signup",error.message);
        res.status(500).json({message: "Internal Server Error in signup"});
    }
};

export const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user  = await User.findOne({email});
        const  isPasswordCorrect = await bcrypt.compare(password, user?.password || "");

        if(!user  || !isPasswordCorrect){
            return res.status(400).json({error: "Invalid email or password in login."});
        }  

        generateTokenAndSetCookie(user._id, res);
        res.status(200).json({
            _id: user._id,
            firstName:  user.firstName,
            lastName:  user.lastName,
            email:  user.email,
            profilePic: user.profilePic,
        });

    } catch (error) {
        console.log("Error in Login",error.message);
        res.status(500).json({message: "Internal Server Error in login"});
    }
};


export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", {maxAge: 0});
        res.status(200).json({message: "Logged out successfully."});

    } catch (error) {
        console.log("Error in Logout",error.message);
        res.status(500).json({message: "Internal Server Error in logout"});
    }
};