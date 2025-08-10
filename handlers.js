"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupIpcHandlers = void 0;
const electron_1 = require("electron");
const database_1 = require("../services/database");
const file_1 = require("../services/file");
let dbService;
let fileService;
const setupIpcHandlers = () => {
    dbService = new database_1.DatabaseService();
    fileService = new file_1.FileService();
    // App info
    electron_1.ipcMain.handle('app:getVersion', () => {
        return process.env.npm_package_version || '1.0.0';
    });
    // File operations
    electron_1.ipcMain.handle('file:showOpenDialog', async (_, options) => {
        const result = await electron_1.dialog.showOpenDialog(options);
        return result;
    });
    electron_1.ipcMain.handle('file:showSaveDialog', async (_, options) => {
        const result = await electron_1.dialog.showSaveDialog(options);
        return result;
    });
    electron_1.ipcMain.handle('file:exportPNG', async (_, boardData, filePath) => {
        return await fileService.exportToPNG(boardData, filePath);
    });
    electron_1.ipcMain.handle('file:importJSON', async (_, filePath) => {
        return await fileService.importFromJSON(filePath);
    });
    electron_1.ipcMain.handle('file:exportJSON', async (_, boardData, filePath) => {
        return await fileService.exportToJSON(boardData, filePath);
    });
    // Database operations
    electron_1.ipcMain.handle('db:getBoards', async () => {
        return await dbService.getBoards();
    });
    electron_1.ipcMain.handle('db:getBoard', async (_, boardId) => {
        return await dbService.getBoard(boardId);
    });
    electron_1.ipcMain.handle('db:saveBoard', async (_, boardData) => {
        return await dbService.saveBoard(boardData);
    });
    electron_1.ipcMain.handle('db:deleteBoard', async (_, boardId) => {
        return await dbService.deleteBoard(boardId);
    });
    electron_1.ipcMain.handle('db:searchBoards', async (_, query) => {
        return await dbService.searchBoards(query);
    });
    electron_1.ipcMain.handle('db:backup', async () => {
        return await dbService.createBackup();
    });
    // External links
    electron_1.ipcMain.handle('shell:openExternal', async (_, url) => {
        return await electron_1.shell.openExternal(url);
    });
};
exports.setupIpcHandlers = setupIpcHandlers;
