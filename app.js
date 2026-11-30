//Siclary Noemi Perez Ramirez 2025-1066

// Aquí cargo las variables que tengo guardadas en el archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
const PORT = process.env.PORT || 3000

// Esto me permite recibir y trabajar con datos en formato JSON
app.use(express.json())

// Aquí conecto mi proyecto con la base de datos de MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión exitosa con MongoDB')

        // Inicio el servidor cuando la conexión con MongoDB funciona
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        // Si ocurre algún problema con la conexión, muestro el error
        console.error('Error al conectar con MongoDB:', error.message)
    })

// ============================================================
// PRACTICA 7: API de productos conectada a MongoDB
// ============================================================

// Obtener todos los productos
app.get('/productos', async (req, res) => {
    try {
        // Busco todos los productos que tengo guardados en MongoDB
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        // Si ocurre un error al consultar, envío una respuesta 500
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// Obtener un producto por su ID
app.get('/productos/:id', async (req, res) => {
    try {
        // Utilizo el ID que llega en la URL para buscar el producto
        const producto = await Producto.findById(req.params.id)

        // Verifico si el producto existe antes de devolverlo
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // Si el ID no tiene un formato válido, devuelvo un error 400
        res.status(400).json({ mensaje: 'ID de producto no válido' })
    }
})

// Crear un producto
app.post('/productos', async (req, res) => {
    try {
        // Aquí obtengo los datos del producto que envío en el cuerpo de la solicitud
        const { nombre, descripcion, precio } = req.body

        // Compruebo que no falte ninguno de los datos necesarios
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({ mensaje: 'El nombre, la descripcion y el precio son obligatorios' })
        }

        // Guardo el nuevo producto en la base de datos
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        // Devuelvo el producto creado con el código 201
        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Si ocurre un error al guardar el producto, muestro el mensaje correspondiente
        res.status(400).json({ mensaje: 'Error al crear el producto', error: error.message })
    }
})

// Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    try {
        // Primero verifico que el producto exista en la base de datos
        const productoExistente = await Producto.findById(req.params.id)

        if (!productoExistente) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        // Obtengo los nuevos datos que voy a utilizar para actualizar el producto
        const { nombre, descripcion, precio } = req.body

        // Compruebo que todos los campos necesarios tengan información
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({ mensaje: 'El nombre, la descripcion y el precio son obligatorios' })
        }

        // Actualizo el producto utilizando su ID
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        // Devuelvo los datos del producto después de actualizarlo
        res.json(productoActualizado)
    } catch (error) {
        // Si ocurre algún problema durante la actualización, devuelvo el error
        res.status(400).json({ mensaje: 'Error al actualizar el producto', error: error.message })
    }
})

// Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        // Busco el producto por su ID y lo elimino de MongoDB
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // Verifico si realmente se encontró y eliminó un producto
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        // Confirmo que el producto fue eliminado y devuelvo sus datos
        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        // Si el ID no es válido, devuelvo el mensaje correspondiente
        res.status(400).json({ mensaje: 'ID de producto no válido' })
    }
})