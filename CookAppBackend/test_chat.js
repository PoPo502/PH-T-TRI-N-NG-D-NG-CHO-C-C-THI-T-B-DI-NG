const http = require('http');

const loginData = JSON.stringify({ email: 'demo@cookapp.vn', password: '123456' });

const loginReq = http.request({
    hostname: 'localhost', port: 3000, path: '/api/auth/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(loginData) }
}, (res) => {
    let body = '';
    res.on('data', d => body += d);
    res.on('end', () => {
        const { token } = JSON.parse(body);
        if (!token) { console.log('No token!', body); return; }
        console.log('Login OK!');

        const chatData = JSON.stringify({ message: 'Hôm nay tôi nên nấu gì nhỉ?' });
        const chatReq = http.request({
            hostname: 'localhost', port: 3000, path: '/api/chat',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(chatData),
                'Authorization': 'Bearer ' + token
            }
        }, (res2) => {
            let body2 = '';
            res2.on('data', d => body2 += d);
            res2.on('end', () => {
                try {
                    const json = JSON.parse(body2);
                    if (json.reply) {
                        console.log('\n=== CHEF AI REPLY ===');
                        console.log(json.reply);
                        console.log('=== SUCCESS! ===');
                    } else {
                        console.log('ERROR:', body2);
                    }
                } catch(e) {
                    console.log('PARSE ERROR:', body2.substring(0, 300));
                }
            });
        });
        chatReq.write(chatData);
        chatReq.end();
    });
});
loginReq.write(loginData);
loginReq.end();
