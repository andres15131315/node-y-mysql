
// Importar dependencias

// framework para crear aplicaciones web con Node.js
const express = require('express');

// librería para conectarse y ejecutar consultas en MySQL
const mysql = require('mysql2');


// Inicializar express

// Creamos la aplicacion con Express
const app = express();

// Midleware para que Express pueda recibir y procesar datos en formato JSON
app.use(express.json());


// Configuracion de conexion a MySQL

//  definimos los parametros de conexion a la base de datos
const db = mysql.createConnection({
  host: 'localhost',   // Servidor de base de datos 
  user: 'root',        // Usuario 
  password: '',        // Contraseña 
  database: 'tienda'   // Nombre de la base de datos 
});


// Conectar a MySQL

//  abrir la conexin
db.connect(err => {
  if (err) {
    // Si hay error se muestra en consola
    console.error('Error de conexión a MySQL:', err);
    return;
  }
  // Si va bien mostramos este mensaje
  console.log('Conexión a MySQL ');
});


// Rutas del servidor

//  comprobamos que el servidor Express funciona
app.get('/', (req, res) => {
  res.send('Servidor Express funcionando ');
});


// Ejecutamos un SELECT en la tabla "productos" y devuelve los resultados en formato JSON
app.get('/productos', (req, res) => {
  const sql = 'SELECT * FROM productos'; // Consulta SQL

  // Ejecutamos la consulta en la base de datos
  db.query(sql, (err, results) => {
    if (err) {
      // Si hay un error en la consulta  lo muestra y devuelve  mensaje de error
      console.error('Error en la consulta:', err);
      res.status(500).send('Error en la consulta a la base de datos');
      return;
    }

    // Si la consulta funciona enviamos los resultados en formato JSON 
    res.json(results);
  });
});



// Levanto servidor


// Defino el puerto donde correra el servidor
const PORT = 3000;

// inicio el servidor en el puerto definido
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
