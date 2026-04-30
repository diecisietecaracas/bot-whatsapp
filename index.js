const express = require('express');
const app = express();

// Esto permite que tu servidor entienda los datos que envía Facebook (JSON)
app.use(express.json());

// 1. EL "SALUDO DE SEGURIDAD" (Verificación del Webhook)
// Este código solo se ejecuta una vez cuando conectas Meta con Render.
app.get('/webhook', (req, res) => {
    // Meta te enviará un "token" y un "challenge" (desafío)
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    // Aquí revisamos que la palabra secreta sea la que tú inventaste
    // Asegúrate de poner la misma en las variables de entorno de Render
    const MY_VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'tu_palabra_secreta_aqui';

    if (mode && token === MY_VERIFY_TOKEN) {
        console.log('¡Webhook verificado con éxito!');
        res.status(200).send(challenge);
    } else {
        console.log('Error: El token de verificación no coincide.');
        res.sendStatus(403);
    }
});

// 2. EL "OÍDO" DEL BOT (Recepción de mensajes)
// Aquí es donde llegarán los mensajes de tus clientes en el futuro.
app.post('/webhook', (req, res) => {
    const body = req.body;

    // Verificamos que el mensaje venga de una cuenta de WhatsApp
    if (body.object === 'whatsapp_business_account') {
        console.log('Has recibido un nuevo mensaje:', JSON.stringify(body, null, 2));
        
        // Aquí es donde más adelante programaremos las respuestas automáticas
        
        res.status(200).send('EVENT_RECEIVED');
    } else {
        // Si no es de WhatsApp, devolvemos un error 404
        res.sendStatus(404);
    }
});

// 3. LA "DIRECCIÓN" (Puerto del servidor)
// Render nos asigna un puerto automáticamente, si no, usa el 3000 por defecto.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Tu servidor está vivo y escuchando en el puerto ${PORT}`);
});
