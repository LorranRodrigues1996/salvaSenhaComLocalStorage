import User from "../model/User.js";
import bcrypt from 'bcrypt'

const registerUser = async (req, res) => {
    console.log("Acessou a função regiterUser()")

    try {
        const {nome, email, senha} = req.body;

        const user = await User.findOne({email})

        if (user) {
            return res.status(400).json({success: false, error: "E-mail já cadastrado!"})
        }

        const hashSenha = await bcrypt.hash(senha, 10)

        const userSave = new User({
            nome: nome,
            email: email,
            senha: hashSenha
        })

        await userSave.save()

        return res.status(201).json({success: true, message: "Usuário cadastrado com sucesso!"})   
    } catch (error) {
        console.log("Erro ao salvar usuário no banco de dados ", error)
        return res.status(500).json({success: false, message: "Erro ao salvar usuário no banco de dados ", error}) 
    }
}

export {registerUser}