const { spawn } = require('child_process');
const path = require('path');

async function inspectGallery() {
    const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
        '--remote-debugging-port=9335',
        '--headless=new',
        '--user-data-dir=' + path.join(__dirname, 'temp_edge_ins'),
        'http://localhost:8082/'
    ]);

    await new Promise(r => setTimeout(r, 2000));
    const list = await (await fetch('http://127.0.0.1:9335/json/list')).json();
    const page = list.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    ws.onopen = async () => {
        // Scroll to 1800
        ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
                expression: `
                    JSON.stringify((function() {
                        window.scrollTo({ top: 1800, behavior: 'instant' });
                        var el = document.getElementById('gallery');
                        var win = document.querySelector('.PrintGallery_window__AF_6C');
                        var canvas = document.querySelector('.PrintGallery_canvas__AYIfq');
                        var veil = document.querySelector('.PrintGallery_veil__8GHBR');
                        var caption = document.querySelector('.PrintGallery_caption__uMeev');
                        return {
                            galleryDataIn: el.getAttribute('data-in'),
                            winDataReady: win.getAttribute('data-ready'),
                            winBgImage: getComputedStyle(win).backgroundImage,
                            winBgColor: getComputedStyle(win).backgroundColor,
                            canvasWidth: canvas ? canvas.width : 0,
                            canvasHeight: canvas ? canvas.height : 0,
                            veilOpacity: veil ? getComputedStyle(veil).opacity : null,
                            captionTop: caption ? getComputedStyle(caption).top : null,
                            captionLeft: caption ? getComputedStyle(caption).left : null
                        };
                    })())
                `,
                returnByValue: true
            }
        }));
    };

    ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        console.log('Gallery computed styles:', msg.result.result.value);
        ws.close();
        chrome.kill();
        process.exit(0);
    };
}
inspectGallery();
