const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function captureScrollPoints() {
    const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
        '--remote-debugging-port=9345',
        '--headless=new',
        '--enable-webgl',
        '--use-gl=angle',
        '--user-data-dir=' + path.join(__dirname, 'temp_edge_spoints'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9345/json/list')).json();
    const page = list.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    let id = 1;
    function send(method, params = {}) {
        return new Promise(r => {
            const reqId = id++;
            const handler = (e) => {
                const msg = JSON.parse(e.data);
                if (msg.id === reqId) {
                    ws.removeEventListener('message', handler);
                    r(msg.result);
                }
            };
            ws.addEventListener('message', handler);
            ws.send(JSON.stringify({ id: reqId, method, params }));
        });
    }

    ws.onopen = async () => {
        await send('Page.enable');
        await send('Runtime.enable');
        await send('Emulation.setDeviceMetricsOverride', {
            width: 1920,
            height: 1080,
            deviceScaleFactor: 1,
            mobile: false
        });

        await new Promise(r => setTimeout(r, 2000));

        // Get gallery offsetTop
        const info = await send('Runtime.evaluate', {
            expression: `
                (function() {
                    var el = document.getElementById('gallery');
                    var rect = el.getBoundingClientRect();
                    var top = window.pageYOffset + rect.top;
                    return { top: top, height: el.offsetHeight };
                })()
            `,
            returnByValue: true
        });
        console.log('Gallery info:', info.result.value);
        const galleryTop = info.result.value.top;

        // Capture at galleryTop (entrance of gallery!)
        await send('Runtime.evaluate', {
            expression: `window.scrollTo({ top: ${galleryTop}, behavior: 'instant' }); window.dispatchEvent(new Event('scroll'));`
        });
        await new Promise(r => setTimeout(r, 2000));

        let shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(__dirname, 'gallery_entrance.png'), Buffer.from(shot.data, 'base64'));
        console.log('Saved gallery_entrance.png');

        // Capture at galleryTop + 600 (a few steps into walk)
        await send('Runtime.evaluate', {
            expression: `window.scrollTo({ top: ${galleryTop + 600}, behavior: 'instant' }); window.dispatchEvent(new Event('scroll'));`
        });
        await new Promise(r => setTimeout(r, 1500));

        shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(__dirname, 'gallery_step1.png'), Buffer.from(shot.data, 'base64'));
        console.log('Saved gallery_step1.png');

        ws.close();
        chrome.kill();
        process.exit(0);
    };
}
captureScrollPoints();
