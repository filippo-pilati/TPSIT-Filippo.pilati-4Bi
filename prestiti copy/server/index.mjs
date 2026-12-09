// Server Node di esempio per Angular: nessuna dipendenza, solo loopback.
// Avvio: npm run server  (oppure: marconi-ng server)
import { createServer } from 'node:http';

const PORT = Number(process.env.MARCONI_API_PORT ?? 3000);

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && url.pathname === '/api/salve') {
    res.end(JSON.stringify({ messaggio: 'Ciao dal server Node', ora: new Date().toISOString() }));
    return;
  }
  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/api')) {
    res.end(JSON.stringify({ stato: 'ok', endpoint: ['/api/salve'] }));
    return;
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ errore: 'non trovato', percorso: url.pathname }));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server Node in ascolto su http://127.0.0.1:${PORT}`);
});
