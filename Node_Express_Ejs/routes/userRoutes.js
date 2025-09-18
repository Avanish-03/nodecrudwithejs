const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

router.get("/", (req,res) => res.render("index"));
router.get("/users", userController.getUser);
router.get("/users/add", userController.showAddForm);
router.get("/users/add", userController.addUser);
router.get("/users/edit/:id", userController.showEditForm);
router.get("/users/edit/:id", userController.editUser);
router.get("/users/delete/:id", userController.deleteUser);

module.exports = router;