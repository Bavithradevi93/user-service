const http = require('http');

const SERVICE = 'user-service';
const PORT = process.env.PORT || 3004;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ service: SERVICE, status: 'UP' }));
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: SERVICE, message: 'dummy endpoint' }));
});

if (require.main === module) {
  server.listen(PORT, () => console.log(SERVICE + ' listening on ' + PORT));
}

module.exports = { server, SERVICE };
