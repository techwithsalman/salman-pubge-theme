const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\1a70a357-24f1-4c77-a4b7-bbc674c84671\\final_responsive_qa';

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
    console.log('Spawning Edge for Full QA on port 9348...');
    const tempDir = path.join(__dirname, 'temp_edge_qa_full');
    const edgeProc = spawn(EDGE_PATH, [
        '--remote-debugging-port=9348',
        '--headless=new',
        '--enable-webgl',
        '--use-gl=angle',
        '--no-first-run',
        '--no-default-browser-check',
        '--user-data-dir=' + tempDir,
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2500));
    const list = await (await fetch('http://127.0.0.1:9348/json/list')).json();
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

            await send('Runtime.evaluate', {
                expression: 'window.dispatchEvent(new Event("resize"));'
            });

            // Scroll to gallery entrance
            await send('Runtime.evaluate', {
                expression: `
                    (function() {
                        var gallery = document.getElementById("gallery");
                        if (gallery) {
                            var top = gallery.offsetTop;
                            window.scrollTo({ top: top, behavior: "instant" });
                            window.dispatchEvent(new Event("scroll"));
                        }
                    })()
                `
            });

            await new Promise(r => setTimeout(r, 2000));

            let shot = await send('Page.captureScreenshot', { format: 'png' });
            let buf = Buffer.from(shot.data, 'base64');
            let filename = path.join(OUT_DIR, `posts_media_${vp.name}.png`);
            fs.writeFileSync(filename, buf);
            console.log(`Saved: ${filename} (${(buf.length / 1024).toFixed(1)} KB)`);

            // Also capture desktop / folder root
            let copyRoot = path.join('C:\\Users\\HP\\.gemini\\antigravity\\brain\\1a70a357-24f1-4c77-a4b7-bbc674c84671', `posts_media_${vp.name}.png`);
            fs.writeFileSync(copyRoot, buf);
        }

        // Now test Mobile (390x844) full site sections: Hero, Laptop, TV
        console.log('Testing mobile full site sections...');
        await send('Emulation.setDeviceMetricsOverride', {
            width: 390,
            height: 844,
            deviceScaleFactor: 1,
            mobile: true
        });

        // 1. Mobile Hero (top: 0)
        await send('Runtime.evaluate', {
            expression: 'window.scrollTo({ top: 0, behavior: "instant" }); window.dispatchEvent(new Event("scroll"));'
        });
        await new Promise(r => setTimeout(r, 1500));
        let shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(OUT_DIR, 'mobile_01_hero.png'), Buffer.from(shot.data, 'base64'));
        console.log('Saved mobile_01_hero.png');

        // 2. Mobile Laptop Projects Section
        await send('Runtime.evaluate', {
            expression: `
                (function() {
                    var el = document.querySelector('[data-zone="laptop"]') || document.getElementById('work') || document.querySelector('section');
                    var top = el ? el.offsetTop : 800;
                    window.scrollTo({ top: top, behavior: "instant" });
                    window.dispatchEvent(new Event("scroll"));
                })()
            `
        });
        await new Promise(r => setTimeout(r, 1500));
        shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(OUT_DIR, 'mobile_02_laptop.png'), Buffer.from(shot.data, 'base64'));
        console.log('Saved mobile_02_laptop.png');

        ws.close();
        edgeProc.kill();
        console.log('All QA screenshots successfully generated!');
        process.exit(0);
    };
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
