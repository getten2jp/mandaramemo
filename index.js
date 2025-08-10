"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mainWindow = void 0;
const electron_1 = require("electron");
const path_1 = require("path");
const env_1 = require("./utils/env");
const handlers_1 = require("./ipc/handlers");
const menu_1 = require("./menu");
let mainWindow = null;
exports.mainWindow = mainWindow;
const createWindow = () => {
    exports.mainWindow = mainWindow = new electron_1.BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        show: false,
        titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            webSecurity: true,
            preload: (0, path_1.join)(__dirname, '../../../../preload/index.js'),
        },
    });
    const url = env_1.isDev
        ? `file://${(0, path_1.join)(__dirname, '../../../../renderer/index.html')}`
        : `file://${(0, path_1.join)(__dirname, '../renderer/index.html')}`;
    mainWindow.loadURL(url);
    mainWindow.once('ready-to-show', () => {
        mainWindow?.show();
        if (env_1.isDev) {
            mainWindow?.webContents.openDevTools();
        }
    });
    mainWindow.on('closed', () => {
        exports.mainWindow = mainWindow = null;
    });
};
electron_1.app.whenReady().then(() => {
    createWindow();
    (0, handlers_1.setupIpcHandlers)();
    electron_1.Menu.setApplicationMenu((0, menu_1.createMenu)());
    electron_1.app.on('activate', () => {
        if (electron_1.BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        electron_1.app.quit();
    }
});
