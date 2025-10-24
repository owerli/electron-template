import electronApp from "./ElectronApp.js";

electronApp.load()

/* 
mainWindow.webContents.send(key, payload) – отправка сообщения в браузер
ipcMain.handle(key, callback) – обработчик для сообщений из браузера
electron.ipcRenderer.on(key, callback: (event, data) => { callback(data) }) – установка слушателя на сообщения из мейна
electron.ipcRendere.invoke(key) – вызов события в мейн потоке
*/