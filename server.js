const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Appointment = require('./models/Appointment');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' Museo conectado a MongoDB Atlas'))
  .catch(err => console.error('Error de conexión:', err));


app.post('/api/citas', async (req, res) => {
  try {
    const nuevaCita = new Appointment(req.body);
    await nuevaCita.save();
    res.status(201).json(nuevaCita);
  } catch (error) {
    res.status(400).json({ error: 'No se pudo agendar la cita' });
  }
});


app.get('/api/citas', async (req, res) => {
  try {
    const citas = await Appointment.find().sort({ createdAt: -1 });
    res.json(citas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener datos' });
  }
});


app.delete('/api/citas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const citaEliminada = await Appointment.findByIdAndDelete(id);
    
    if (!citaEliminada) {
      return res.status(404).json({ mensaje: "La reserva no existe en la nube" });
    }
    
    console.log(` Reserva eliminada: ${id}`);
    res.json({ mensaje: "Reserva cancelada con éxito" });
  } catch (error) {
    res.status(500).json({ error: "Error al intentar eliminar la reserva" });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Servidor backend corriendo en http://localhost:${PORT}`);
});