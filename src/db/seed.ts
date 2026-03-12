import 'dotenv/config';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

const AppDataSource = new DataSource({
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

  // Crear roles
  await AppDataSource.query(`
    INSERT INTO role (name) VALUES ('admin'), ('student')
    ON CONFLICT DO NOTHING;
  `);

  // Crear perfiles
  await AppDataSource.query(`
    INSERT INTO profile (name, last_name) VALUES 
    ('Admin', 'System'),
    ('Student', 'Test')
    ON CONFLICT DO NOTHING;
  `);

  // Crear usuarios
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

  // Asignar roles
  await AppDataSource.query(`
    INSERT INTO role_user ("id_user", "roleIdRole")
    VALUES (1, 1), (2, 2)
    ON CONFLICT DO NOTHING;
  `);

  console.log('Seed completado!');
  await AppDataSource.destroy();
}

seed();

//npm run seed