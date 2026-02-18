const http = require('http');

http.createServer((req, res) => {
    if (req.url === "/usuario") {
        const usuario = {
            nombre: "Alejandro",
            rol: "Desarrollador",
            activo: true
        };

        const data = JSON.stringify(usuario);
        res.writeHead(200, { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        });
        res.end(data);
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Ruta no encontrada" }));
    }
}).listen(3000, () => {
    console.log("Backend corriendo en http://localhost:3000");
});
