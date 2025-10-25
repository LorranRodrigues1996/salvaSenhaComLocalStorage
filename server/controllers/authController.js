import User from "../model/User.js"
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const login = async (req, res, next) => {
    console.log("Acessou a função login()")
    const { email, senha } = req.body;

    try {
        const user = await User.findOne({email})

        if (!email) {
            res.status(404).json({message: "E-mail não encontrado!"})
        }
        const isMatch = await bcrypt.compare(senha, user.senha) 
        if (!isMatch) {
            return res.status(401).json({message: "Senha incorreta!"})
        }
        const token = jwt.sign({_id: user._id, nome: user.nome, email: user.email, senha: user.senha}, process.env.JWT_KEY, {expiresIn: '10d'})

        return res.status(200).json({
            success: true,
            token,
            user: {
                _id: user._id,
                nome: user.nome,
                email: user.email
            }
        })
    } catch (error) {
        console.log(error) 
        return res.status(500).json({message: "Ocorreu um erro ao fazer login ", error})
    }
}

const verify = async (req, res) => {
    res.status(200).json({success: true, user: req.user})
}

const lembraSenha = async (req, res) => {
    console.log("Acessou a função lembraSenha")
}

export { login, verify }