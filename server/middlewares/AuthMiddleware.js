import jwt from 'jsonwebtoken'
import User from '../model/User.js'

const VerificaUsuario = async (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1]; 

    if (!token) {
        return res.status(401).json({ success: false, error: "Token não fornecido" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_KEY);

        req.user = decoded
        next(); // segue para o controller
    } catch (error) {
        return res.status(500).json({message: "token inválido ou expirado"})
    }
}

export { VerificaUsuario }