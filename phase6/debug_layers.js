const { spawn } = require('child_process');
const path = require('path');

async function debugLayers() {
    const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
        '--remote-debugging-port=9337',
        '--headless=new',
        '--user-data-dir=' + path.join(__dirname, 'temp_edge_layers'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9337/json/list')).json();
    const page = list.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    ws.onopen = async () => {
        ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
                expression: `
                    JSON.stringify((function() {
                        window.scrollTo({ top: 1900, behavior: 'instant' });
                        var gallery = document.getElementById('gallery');
                        var all = gallery.querySelectorAll('*');
                        var layers = [];
                        all.forEach(function(el) {
                            var cs = getComputedStyle(el);
                            var rect = el.getBoundingClientRect();
                            if (rect.width > 200 && rect.height > 200) {
                                layers.push({
                                    tag: el.tagName,
                                    className: el.className,
                                    zIndex: cs.zIndex,
                                    opacity: cs.opacity,
                                    bg: cs.backgroundColor,
                                    bgImg: cs.backgroundImage ? cs.backgroundImage.substring(0, 50) : null,
                                    width: rect.width,
                                    height: rect.height,
                                    top: rect.top,
                                    left: rect.left
                                });
                            }
                        });
                        return layers;
                    })())
                `,
                returnByValue: true
            }
        }));
    };

    ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        console.log('Layers:');
        const layers = JSON.parse(msg.result.result.value);
        layers.forEach(l => console.log(JSON.stringify(l)));
        ws.close();
        chrome.kill();
        process.exit(0);
    };
}
debugLayers();
