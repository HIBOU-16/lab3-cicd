const http = require('http');
const server = http.createServer((req, res) => {
  res.end('Hello from CI/CD!');
});
server.listen(3000, '0.0.0.0', () => console.log('Running on port 3000'));