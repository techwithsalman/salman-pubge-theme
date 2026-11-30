const { spawn } = require('child_process');
const path = require('path');

async function checkPos() {
    const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
        '--remote-debugging-port=9334',
        '--headless=new',
        '--user-data-dir=' + path.join(__dirname, 'temp_edge_pos'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9334/json/list')).json();
    const page = list.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    ws.onopen = () => {
        ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
                expression: `
                    JSON.stringify((function() {
                        var laptop = document.getElementById('laptop-dive');
                        var gallery = document.getElementById('gallery');
                        return {
                            laptopHeight: laptop ? laptop.offsetHeight : 0,
                            galleryOffsetTop: gallery ? gallery.offsetTop : 0,
                            galleryHeight: gallery ? gallery.offsetHeight : 0
                        };
                    })())
                `,
                returnByValue: true
            }
        }));
    };

    ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        console.log('Positions string:', msg.result.result.value);
        ws.close();
        chrome.kill();
        process.exit(0);
    };
}
checkPos();
