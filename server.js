const http = require('http');

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'Node service is running',
    method: req.method,
    url: req.url,
    timestamp: new Date().toISOString()
  }));
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${Port}`);
});
