const { spawn } = require('child_process');
const path = require('path');

async function test() {
    console.log('Spawning Chrome on port 9224...');
    const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
        '--remote-debugging-port=9224',
        '--headless=new',
        '--enable-webgl',
        '--use-gl=angle',
        '--user-data-dir=' + path.join(__dirname, 'temp_debug_profile_2'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9224/json/list')).json();
    const page = list.find(t => t.type === 'page');
    if (!page) { console.error('No page found'); chrome.kill(); return; }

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
        await send('Runtime.enable');
        await send('Log.enable');

        ws.addEventListener('message', (e) => {
            const msg = JSON.parse(e.data);
            if (msg.method === 'Runtime.consoleAPICalled') {
                console.log('CONSOLE:', msg.params.type, msg.params.args.map(a => a.value || a.description).join(' '));
            }
            if (msg.method === 'Runtime.exceptionThrown') {
                console.error('EXCEPTION:', msg.params.exceptionDetails.text, msg.params.exceptionDetails.exception?.description);
            }
        });

        console.log('Waiting 3s for page load...');
        await new Promise(r => setTimeout(r, 3000));

        // Smooth continuous scroll down into the gallery
        console.log('Stepping scroll down into gallery...');
        for (let y = 500; y <= 2500; y += 400) {
            await send('Runtime.evaluate', {
                expression: `window.scrollTo({ top: ${y}, behavior: 'instant' }); window.dispatchEvent(new Event('scroll'));`
            });
            await new Promise(r => setTimeout(r, 200));
        }

        // Wait 2s for chunk 8734 to initialize
        await new Promise(r => setTimeout(r, 2000));

        const status = await send('Runtime.evaluate', {
            expression: `
                (function() {
                    var win = document.querySelector('.PrintGallery_window__AF_6C');
                    var canvas = document.querySelector('canvas');
                    var gallery = document.getElementById('gallery');
                    return {
                        galleryDataIn: gallery ? gallery.getAttribute('data-in') : null,
                        winDataReady: win ? win.getAttribute('data-ready') : null,
                        hasCanvas: !!canvas
                    };
                })()
            `,
            returnByValue: true
        });
        console.log('Gallery status after continuous scroll:', status.result.value);

        ws.close();
        chrome.kill();
        process.exit(0);
    };
}

test().catch(err => {
    console.error(err);
    process.exit(1);
});
