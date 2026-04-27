const { contextBridge, ipcRenderer } = require('electron');

// Oyunun içindeki zararlı kodları engeller, sadece kendi belirlediğimiz komutlara izin veririz.
contextBridge.exposeInMainWorld('forliaAPI', {
    setFullscreen: () => ipcRenderer.send('set-fullscreen'),
    sendBotCommand: (cmd) => ipcRenderer.send('bot-command', cmd)
});