const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\1a70a357-24f1-4c77-a4b7-bbc674c84671\\final_responsive_qa';

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
    console.log('Spawning Chrome on port 9226...');
    const chrome = spawn(CHROME_PATH, [
        '--remote-debugging-port=9226',
        '--headless=new',
        '--enable-webgl',
        '--use-gl=angle',
        '--user-data-dir=' + path.join(__dirname, 'temp_qa_profile_step'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9226/json/list')).json();
    const page = list.find(t => t.type === 'page');
    if (!page) { console.error('No page'); chrome.kill(); return; }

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
            ws.send(JSON.stringify({ id, reqId, method, params }));
        });
    }

    ws.onopen = async () => {
        await send('Page.enable');
        await send('Runtime.enable');

        console.log('Waiting 3s for page load...');
        await new Promise(r => setTimeout(r, 3000));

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

            await send('Runtime.evaluate', {
                expression: 'window.dispatchEvent(new Event("resize"));'
            });

            // Smooth continuous step scroll into gallery
            for (let y = 400; y <= 2400; y += 300) {
                await send('Runtime.evaluate', {
                    expression: `window.scrollTo({ top: ${y}, behavior: 'instant' }); window.dispatchEvent(new Event('scroll'));`
                });
                await new Promise(r => setTimeout(r, 120));
            }

            // Wait 2.5s for render
            await new Promise(r => setTimeout(r, 2500));

            const check = await send('Runtime.evaluate', {
                expression: `
                    (function() {
                        var el = document.getElementById('gallery');
                        var win = document.querySelector('.PrintGallery_window__AF_6C');
                        return {
                            dataIn: el ? el.getAttribute('data-in') : null,
                            dataReady: win ? win.getAttribute('data-ready') : null
                        };
                    })()
                `,
                returnByValue: true
            });
            console.log(`State for ${vp.name}:`, check.result.value);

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
        chrome.kill();
        console.log('Completed capturing all 4 viewports!');
        process.exit(0);
    };
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
