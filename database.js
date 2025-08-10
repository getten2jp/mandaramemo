"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseService = void 0;
// Re-export the Dexie implementation for Windows compatibility
var database_dexie_1 = require("./database-dexie");
Object.defineProperty(exports, "DatabaseService", { enumerable: true, get: function () { return database_dexie_1.DatabaseService; } });
