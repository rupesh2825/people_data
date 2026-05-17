const data = require('../module/data')
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'Fill all fields'
        })
    }

    try {
        const exists = await data.findOne({ email })

        if (exists) {
            return res.status(400).json({
                message: "Email already exists"
            })
        }

        const hashpassword = await bcrypt.hash(password, 10)

        await data.create({
            name,
            email,
            password: hashpassword
        })

        return res.status(200).json({
            status: "ok",
            message: "Registered Successfully"
        })

    } catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
}
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const exists = await data.findOne({ email });
        if (!exists) {
            return res.status(400).json({
                message: "User not found"
            });
        }
        const checkPassword = await bcrypt.compare(
            password,
            exists.password
        );
        if (!checkPassword) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }
        const token = jwt.sign(
            { id: exists._id },
            "hello"
        );
        return res.status(200).json({
            status: "ok",
            message: "Login successful",
            token: token
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}
exports.get = async (req, res) => {
    try {
        const result = await data.find()
        res.status(200).json(result)
    } catch (err) {
        res.status(500).json({ message: err })
    }
}