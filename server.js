const http = require('http');

const markalar = ["HAYAT", "ERİKLİ", "SIRMA", "BUZDAĞI", "HAMİDİYE", "DAMLA", "MUNZUR", "SAKA", "CEYSU", "PINAR"];
const hacimler = ["0.33L", "0.5L", "1.5L", "5L", "19L"];

const server = http.createServer((req, res) => {
    // CORS Ayarları
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.url === '/rastgele-su' && req.method === 'GET') {
        const marka = markalar[Math.floor(Math.random() * markalar.length)];
        const hacim = hacimler[Math.floor(Math.random() * hacimler.length)];
        const ph = (Math.random() * (8.5 - 6.5) + 6.5).toFixed(1);

        res.writeHead(200);
        res.end(JSON.stringify({
            id: Date.now(),
            marka: marka,
            hacim: hacim,
            ph: ph
        }));
    } else {
        res.writeHead(200);
        res.end(JSON.stringify({ mesaj: "AQUATRACK API AKTIF" }));
    }
});

server.listen(3000, () => {
    console.log("🚀 Sunucu http://localhost:3000 adresinde baslatildi!");
});