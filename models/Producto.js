// Siclary Noemi Perez Ramirez 2025-1066
const mongoose = require('mongoose')

// Aquí defino los campos que tendrá cada producto
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true,
        min: 0
    }
})

// Aquí creo el modelo para poder trabajar con los productos en MongoDB
module.exports = mongoose.model('Producto', productoSchema)

