const { BrowserWindow, app } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 1100,
        height: 700
    });

    win.loadFile('index.html');
}

app.whenReady().then(createWindow);