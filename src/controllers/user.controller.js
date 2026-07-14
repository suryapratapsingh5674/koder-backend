import bcrypt from "bcrypt";
import userModel from "../models/user.model.js";

const createUser = async(req, res)=>{
    const {userName, email, password, gender} = req.body;

    if(!userName || !email || !password || !gender){
        res.status(400).json("userName, email, password and gender is required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        userName,
        email,
        gender,
        password:hashedPassword
    })

    if(!user){
        res.status(400).json("error while creating user");
    }

    res.status(200).json({message:"user created successfully", data:user});
}

const health = async(req, res)=>{
    res.staus(200).json("server running smoothly");
}

const getAllUser = async (req, res)=>{
    const users = await userModel.find();

    if(!users){
        res.status(400).json("error while finding users");
    }

    res.status(200).json(users);
}

const getUserById = async (req, res)=>{
    const {id} = req.params;

    if(!id){
        res.status(400).json("id not found");
    }

    const user = await userModel.findById({_id:id});

    if(!user){
        res.status(400).json("user not found");
    }

    res.status(200).json(user);
}

const updateUser = async (req, res)=>{

    const {userName, email, password, gender} = req.body;
    
    const {id}  =req.params;

    if(!id){
        res.status(400).json("id not found");
    }

    const user = await userModel.findByIdAndUpdate({_id:id}, {userName, email, password, gender});

    if(!user){
        res.status(400).json("error while updating")
    }

    res.status(200).json({message:"user updated successfully", data:user});
}

const deleteUser = async (req, res)=>{
    const {id} = req.params;
    
     if(!id){
        res.status(400).json("id not found");
    }

    const user = await userModel.findByIdAndDelete({_id:id});

    if(!user){
        res.status(400).json("error while deleting user");
    }

    res.status(200).json({message:"user deleted", user:user});

}

export {createUser, health, getAllUser, getUserById, deleteUser, updateUser}