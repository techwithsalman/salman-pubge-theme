const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\1a70a357-24f1-4c77-a4b7-bbc674c84671\\final_responsive_qa';

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
    console.log('Spawning Edge on port 9345...');
    const tempDir = path.join(__dirname, 'temp_edge_qa_4vp');
    const edgeProc = spawn(EDGE_PATH, [
        '--remote-debugging-port=9345',
        '--headless=new',
        '--enable-webgl',
        '--use-gl=angle',
        '--no-first-run',
        '--no-default-browser-check',
        '--user-data-dir=' + tempDir,
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2500));
    const list = await (await fetch('http://127.0.0.1:9345/json/list')).json();
    const page = list.find(t => t.type === 'page');
    if (!page) { console.error('No page'); edgeProc.kill(); return; }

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

            // Trigger window resize event so Next.js recalculates layout
            await send('Runtime.evaluate', {
                expression: 'window.dispatchEvent(new Event("resize"));'
            });

            // Scroll into active gallery
            await send('Runtime.evaluate', {
                expression: `
                    (function() {
                        var gallery = document.getElementById("gallery");
                        if (gallery) {
                            var target = gallery.offsetTop + window.innerHeight * 1.5;
                            window.scrollTo({ top: target, behavior: "instant" });
                            window.dispatchEvent(new Event("scroll"));
                        }
                    })()
                `
            });

            await new Promise(r => setTimeout(r, 2000));

            const check = await send('Runtime.evaluate', {
                expression: `
                    JSON.stringify((function() {
                        var gallery = document.getElementById("gallery");
                        var win = document.querySelector(".PrintGallery_window__AF_6C");
                        var r = win.getBoundingClientRect();
                        return {
                            winTop: r.top,
                            winWidth: r.width,
                            winHeight: r.height,
                            dataIn: gallery.getAttribute("data-in")
                        };
                    })())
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
        edgeProc.kill();
        console.log('Successfully captured all 4 responsive viewports!');
        process.exit(0);
    };
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
