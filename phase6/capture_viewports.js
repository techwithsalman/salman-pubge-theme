const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\1a70a357-24f1-4c77-a4b7-bbc674c84671\\responsive_qa';

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
    console.log('Launching Chrome with remote debugging on port 9222...');
    const tempDir = path.join(__dirname, 'chrome_temp_profile_qa');
    const chromeProc = spawn(CHROME_PATH, [
        '--remote-debugging-port=9222',
        '--headless=new',
        '--enable-webgl',
        '--use-gl=angle',
        '--no-first-run',
        '--no-default-browser-check',
        '--user-data-dir=' + tempDir,
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));

    const listRes = await fetch('http://127.0.0.1:9222/json/list');
    const targets = await listRes.json();
    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found');

    console.log('Connecting to page WebSocket:', pageTarget.webSocketDebuggerUrl);
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

    let msgId = 1;
    const pending = new Map();

    function send(method, params = {}) {
        return new Promise((resolve, reject) => {
            const id = msgId++;
            pending.set(id, { resolve, reject });
            ws.send(JSON.stringify({ id, method, params }));
        });
    }

    ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) reject(msg.error);
            else resolve(msg.result);
        }
    };

    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    console.log('Waiting for Next.js to mount...');
    await new Promise(r => setTimeout(r, 3500));

    const viewports = [
        { name: '1920x1080_desktop', width: 1920, height: 1080 },
        { name: '1366x768_laptop', width: 1366, height: 768 },
        { name: '768x1024_tablet', width: 768, height: 1024 },
        { name: '390x844_mobile', width: 390, height: 844 }
    ];

    for (const vp of viewports) {
        console.log(`Setting viewport: ${vp.name} (${vp.width}x${vp.height})...`);
        await send('Emulation.setDeviceMetricsOverride', {
            width: vp.width,
            height: vp.height,
            deviceScaleFactor: 1,
            mobile: vp.width < 800
        });

        // Scroll to the active pinned gallery position
        const scrollInfo = await send('Runtime.evaluate', {
            expression: `
                (function() {
                    window.dispatchEvent(new Event('resize'));
                    var el = document.getElementById('gallery');
                    if (el) {
                        var targetY = el.offsetTop + window.innerHeight * 1.5;
                        window.scrollTo({ top: targetY, behavior: 'instant' });
                        var pin = el.querySelector('.PrintGallery_pin__BDW1E');
                        var win = el.querySelector('.PrintGallery_window__AF_6C');
                        return {
                            offsetTop: el.offsetTop,
                            targetY: targetY,
                            dataIn: el.getAttribute('data-in'),
                            pinRect: pin ? pin.getBoundingClientRect() : null,
                            winDataReady: win ? win.getAttribute('data-ready') : null
                        };
                    }
                    return null;
                })()
            `,
            returnByValue: true
        });
        console.log(`Scroll state for ${vp.name}:`, scrollInfo.result.value);

        // Wait for WebGL & CSS transitions to render
        await new Promise(r => setTimeout(r, 2000));

        console.log(`Capturing screenshot for ${vp.name}...`);
        const screenshotResult = await send('Page.captureScreenshot', {
            format: 'png',
            captureBeyondViewport: false
        });

        const buf = Buffer.from(screenshotResult.data, 'base64');
        const filename = path.join(OUT_DIR, `${vp.name}.png`);
        fs.writeFileSync(filename, buf);
        console.log(`Saved: ${filename} (${(buf.length / 1024).toFixed(1)} KB)`);
    }

    ws.close();
    chromeProc.kill();
    console.log('All viewports captured successfully!');
}

run().catch(err => {
    console.error('Error during capture:', err);
    process.exit(1);
});
