import userModel from '../models/user.js'
import JWT from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import validator from 'validator'

const createToken = (id) => {
    return JWT.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// Login user
const loginUser = async (req, res) => {
    const { email, password } = req.body

    try {
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Please provide both email and password"})
        }

        const user = await userModel.findOne({ email: email.toLowerCase().trim() })

        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials"})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials"})
        }

        const token = createToken(user._id)
        res.json({ success: true, token })

    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "Error logging in"})
    }
}

const registerUser = async (req, res) => {
    const { name, password, email } = req.body

    try {
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter all fields"
            })
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email"
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            })
        }

        const normalizedEmail = email.toLowerCase().trim()

        const exist = await userModel.findOne({ email: normalizedEmail })

        if (exist) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            })
        }

        // Hash password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        })

        const user = await newUser.save()

        const token = createToken(user._id)

        res.status(201).json({
            success: true,
            token
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

const adminLogin = async (req, res) => {
    const { email, password } = req.body

    try {
        const configuredPassword = process.env.ADMIN_PASSWORD
        const configuredEmail = process.env.ADMIN_EMAIL

        if (!configuredPassword) {
            return res.status(500).json({
                success: false,
                message: "Admin credentials are not configured on the server"
            })
        }

        if (!password) {
            return res.status(400).json({ success: false, message: "Please enter admin password" })
        }

        const emailMatches = !configuredEmail || (email && email.toLowerCase().trim() === configuredEmail.toLowerCase().trim())
        const passwordMatches = password === configuredPassword

        if (!emailMatches || !passwordMatches) {
            return res.status(401).json({ success: false, message: "Invalid admin credentials" })
        }

        const token = JWT.sign(
            { role: "admin", email: configuredEmail || "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.json({ success: true, token })
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "Error logging in as admin" })
    }
}

export { loginUser, registerUser, adminLogin }
export default { loginUser, registerUser, adminLogin }