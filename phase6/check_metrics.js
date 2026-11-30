const { spawn } = require('child_process');
const path = require('path');

(async () => {
    const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
        '--remote-debugging-port=9343',
        '--headless=new',
        '--user-data-dir=' + path.join(__dirname, 'temp_edge_wh'),
        'http://localhost:8082/'
    ]);
    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9343/json/list')).json();
    const page = list.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    ws.onopen = () => {
        ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
                expression: `
                    JSON.stringify((function() {
                        var w = document.querySelector('.PrintGallery_window__AF_6C');
                        var pin = document.querySelector('.PrintGallery_pin__BDW1E');
                        return {
                            winClientH: w.clientHeight,
                            winOffsetH: w.offsetHeight,
                            winRect: w.getBoundingClientRect(),
                            pinClientH: pin.clientHeight,
                            pinOffsetH: pin.offsetHeight,
                            pinRect: pin.getBoundingClientRect()
                        };
                    })())
                `,
                returnByValue: true
            }
        }));
    };
    ws.onmessage = (e) => {
        console.log('Metrics:', JSON.parse(e.data).result.result.value);
        ws.close();
        chrome.kill();
        process.exit(0);
    };
})();
