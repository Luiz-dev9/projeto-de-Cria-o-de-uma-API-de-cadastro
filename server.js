import express from 'express';
import mongoose from 'mongoose';
import User_model from './models/user.js';
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/usuarios', async (req, res) => {
  try {
    const users = await User_model.find();

    return res.status(200).json({
      success: true,
      total: users.length,
      data: users
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Erro ao buscar usuários',
      error: error.message
    });
  }
});


app.post('/usuarios', async (req, res) => {
     const user = req.body;
     const newUsers = await User_model.create(user);

     return res.status(201).json(newUsers)
})

mongoose.connect(
    //sua chave de conexão aqui
  'mongodb+srv://usuario_exemplo:senha_exemplo@cluster0.exemplo.mongodb.net/meubanco?retryWrites=true&w=majority'
)

.then(() => {
  console.log("✅ Conectado ao MongoDB");

  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
  });
})
.catch((err) => {
  console.error("❌ Erro ao conectar no MongoDB:");
  console.error(err.message);
});
