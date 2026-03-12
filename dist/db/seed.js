"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const typeorm_1 = require("typeorm");
const bcrypt = __importStar(require("bcrypt"));
const AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
});
async function seed() {
    await AppDataSource.initialize();
    await AppDataSource.query(`
    INSERT INTO role (name) VALUES ('admin'), ('student')
    ON CONFLICT DO NOTHING;
  `);
    await AppDataSource.query(`
    INSERT INTO profile (name, last_name) VALUES 
    ('Admin', 'System'),
    ('Student', 'Test')
    ON CONFLICT DO NOTHING;
  `);
    const adminPassword = await bcrypt.hash('admin123', 10);
    const studentPassword = await bcrypt.hash('student123', 10);
    console.log('Admin     → email: admin@test.com   | password: admin123');
    console.log('Student   → email: student@test.com | password: student123');
    await AppDataSource.query(`
    INSERT INTO "user" (email, password, id_profile)
    VALUES 
    ('admin@test.com', '${adminPassword}', 1),
    ('student@test.com', '${studentPassword}', 2)
    ON CONFLICT DO NOTHING;
  `);
    await AppDataSource.query(`
    INSERT INTO role_user ("id_user", "roleIdRole")
    VALUES (1, 1), (2, 2)
    ON CONFLICT DO NOTHING;
  `);
    console.log('Seed completado!');
    await AppDataSource.destroy();
}
seed();
//# sourceMappingURL=seed.js.map