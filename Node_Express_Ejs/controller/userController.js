const User  = require("../model/user");

//show all list
exports.getUser = async(req,res)=>{
    const users = await User.find();
    res.render("users/list", {users});
}

//add form
exports.showAddForm = (req,res)=>{
    res.render("users/add");
}
//add user
exports.addUser = async (req,res)=>{
    const {name, email, age} = res.body;
    res.render("/users");
}

//edit form
exports.showEditForm = async (req,res)=>{
    const user = await User.findById(req.params.id);
    res.render("users/edit");
}

//edit user
exports.editUser = async (req,res) => {
    const {name, email, age} = res.body
    await User.findByIdAndUpdate(req.params.id, {name, email, age});
    res.render("/users");
}

//delete user
exports.deleteUser = async (req,res) =>{
    await User.findByIdAndDelete(req.params.id);
    res.render("/users");
}