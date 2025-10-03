const http = requiere ("node:http");
const HOST = "localhost";
const PORT = 3000;

const server = http.createServer((req, res) =>{
     console.log(`El usuario accedio a la ruta ${req.url} y por el metodo ${req.method}`);
     res.statusCode = 200; //ok
     


});


server.listen(PORT, HOST, ()=>{
    console.log("El servidor se esta ejecutando en el puerto ", PORT, "en el host", HOST);
    console.log(`El servidor se ejecuta en: http://${HOST}:${PORT}`);


});