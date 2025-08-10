"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMenu = void 0;
const electron_1 = require("electron");
const index_1 = require("./index");
const createMenu = () => {
    const template = [
        {
            label: 'File',
            submenu: [
                {
                    label: 'New Board',
                    accelerator: 'CmdOrCtrl+N',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:new-board');
                    },
                },
                {
                    label: 'Open Board',
                    accelerator: 'CmdOrCtrl+O',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:open-board');
                    },
                },
                { type: 'separator' },
                {
                    label: 'Save',
                    accelerator: 'CmdOrCtrl+S',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:save');
                    },
                },
                {
                    label: 'Save As...',
                    accelerator: 'CmdOrCtrl+Shift+S',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:save-as');
                    },
                },
                { type: 'separator' },
                {
                    label: 'Import JSON',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:import-json');
                    },
                },
                {
                    label: 'Export JSON',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:export-json');
                    },
                },
                {
                    label: 'Export PNG',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:export-png');
                    },
                },
                { type: 'separator' },
                process.platform === 'darwin'
                    ? { role: 'close' }
                    : { role: 'quit' },
            ],
        },
        {
            label: 'Edit',
            submenu: [
                { role: 'undo' },
                { role: 'redo' },
                { type: 'separator' },
                { role: 'cut' },
                { role: 'copy' },
                { role: 'paste' },
                { role: 'selectAll' },
                { type: 'separator' },
                {
                    label: 'Find',
                    accelerator: 'CmdOrCtrl+F',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:find');
                    },
                },
            ],
        },
        {
            label: 'View',
            submenu: [
                { role: 'reload' },
                { role: 'forceReload' },
                { role: 'toggleDevTools' },
                { type: 'separator' },
                { role: 'resetZoom' },
                { role: 'zoomIn' },
                { role: 'zoomOut' },
                { type: 'separator' },
                { role: 'togglefullscreen' },
                { type: 'separator' },
                {
                    label: 'Back',
                    accelerator: 'Escape',
                    click: () => {
                        index_1.mainWindow?.webContents.send('menu:back');
                    },
                },
            ],
        },
        {
            label: 'Window',
            submenu: [
                { role: 'minimize' },
                { role: 'close' },
            ],
        },
        {
            role: 'help',
            submenu: [
                {
                    label: 'About Mandart',
                    click: () => {
                        electron_1.shell.openExternal('https://github.com/your-username/mandart-electron');
                    },
                },
            ],
        },
    ];
    if (process.platform === 'darwin') {
        template.unshift({
            label: electron_1.app.getName(),
            submenu: [
                { role: 'about' },
                { type: 'separator' },
                { role: 'services' },
                { type: 'separator' },
                { role: 'hide' },
                { role: 'hideOthers' },
                { role: 'unhide' },
                { type: 'separator' },
                { role: 'quit' },
            ],
        });
    }
    return electron_1.Menu.buildFromTemplate(template);
};
exports.createMenu = createMenu;
