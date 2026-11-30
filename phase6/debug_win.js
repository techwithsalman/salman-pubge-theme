const { spawn } = require('child_process');
const path = require('path');

async function debugWin() {
    const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
        '--remote-debugging-port=9338',
        '--headless=new',
        '--user-data-dir=' + path.join(__dirname, 'temp_edge_win'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9338/json/list')).json();
    const page = list.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    ws.onopen = async () => {
        ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
                expression: `
                    JSON.stringify((function() {
                        var win = document.querySelector('.PrintGallery_window__AF_6C');
                        if (!win) return { error: 'win not found' };
                        var cs = getComputedStyle(win);
                        var r = win.getBoundingClientRect();
                        return {
                            display: cs.display,
                            visibility: cs.visibility,
                            opacity: cs.opacity,
                            transform: cs.transform,
                            width: r.width,
                            height: r.height,
                            top: r.top,
                            left: r.left,
                            parentTag: win.parentElement ? win.parentElement.className : null
                        };
                    })())
                `,
                returnByValue: true
            }
        }));
    };

    ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        console.log('Window element details:', msg.result.result.value);
        ws.close();
        chrome.kill();
        process.exit(0);
    };
}
debugWin();
