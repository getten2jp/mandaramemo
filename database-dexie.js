"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseService = exports.MandartDatabase = void 0;
const dexie_1 = __importDefault(require("dexie"));
class MandartDatabase extends dexie_1.default {
    boards;
    nodes;
    constructor() {
        super('MandartDatabase');
        this.version(1).stores({
            boards: 'id, title, updated_at',
            nodes: 'id, board_id, parent_id, title, content'
        });
    }
}
exports.MandartDatabase = MandartDatabase;
class DatabaseService {
    db;
    constructor() {
        this.db = new MandartDatabase();
    }
    async getBoards() {
        const records = await this.db.boards.orderBy('updated_at').reverse().toArray();
        return records.map(record => ({
            ...JSON.parse(record.data),
            id: record.id,
            title: record.title,
            createdAt: record.created_at,
            updatedAt: record.updated_at,
            rootNodeId: record.root_node_id,
        }));
    }
    async getBoard(id) {
        const record = await this.db.boards.get(id);
        if (!record)
            return null;
        return {
            ...JSON.parse(record.data),
            id: record.id,
            title: record.title,
            createdAt: record.created_at,
            updatedAt: record.updated_at,
            rootNodeId: record.root_node_id,
        };
    }
    async saveBoard(board) {
        const now = Date.now();
        const data = JSON.stringify({
            nodes: board.nodes,
        });
        await this.db.boards.put({
            id: board.id,
            title: board.title,
            created_at: board.createdAt || now,
            updated_at: now,
            root_node_id: board.rootNodeId,
            data,
        });
        // Save nodes separately for search functionality
        await this.db.nodes.where('board_id').equals(board.id).delete();
        const nodeRecords = Object.values(board.nodes).map((node) => ({
            id: node.nodeId,
            board_id: board.id,
            parent_id: node.parentId,
            title: node.title,
            content: node.content || '',
            color: node.color || '',
            labels: JSON.stringify(node.labels || []),
            importance: node.importance || 1,
            position_row: node.position?.row || 0,
            position_col: node.position?.col || 0,
            created_at: node.createdAt || now,
            updated_at: now,
        }));
        await this.db.nodes.bulkPut(nodeRecords);
    }
    async deleteBoard(id) {
        await this.db.transaction('rw', [this.db.boards, this.db.nodes], async () => {
            await this.db.boards.delete(id);
            await this.db.nodes.where('board_id').equals(id).delete();
        });
    }
    async searchBoards(query) {
        const boardIds = new Set();
        // Search in boards
        const boardMatches = await this.db.boards
            .filter(board => board.title.toLowerCase().includes(query.toLowerCase()))
            .toArray();
        boardMatches.forEach(board => boardIds.add(board.id));
        // Search in nodes
        const nodeMatches = await this.db.nodes
            .filter(node => node.title.toLowerCase().includes(query.toLowerCase()) ||
            (node.content ? node.content.toLowerCase().includes(query.toLowerCase()) : false))
            .toArray();
        nodeMatches.forEach(node => boardIds.add(node.board_id));
        // Get full board data
        const results = [];
        for (const boardId of boardIds) {
            const board = await this.getBoard(boardId);
            if (board)
                results.push(board);
        }
        return results.sort((a, b) => b.updatedAt - a.updatedAt);
    }
    async createBackup() {
        const boards = await this.getBoards();
        const backup = {
            timestamp: Date.now(),
            boards,
        };
        // In Electron, this would save to a file
        // For now, return JSON string
        return JSON.stringify(backup, null, 2);
    }
    async close() {
        this.db.close();
    }
}
exports.DatabaseService = DatabaseService;
