import { MigrationInterface, QueryRunner } from "typeorm";

export class ResetAndSeedMigration1725381234567 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1️⃣ Disable foreign key checks
    await queryRunner.query(`SET FOREIGN_KEY_CHECKS = 0;`);

    // 2️⃣ Drop child tables
    await queryRunner.query(`TRUNCATE TABLE user_roles;`);
    await queryRunner.query(`TRUNCATE TABLE card;`);
    await queryRunner.query(`TRUNCATE TABLE role;`);
    await queryRunner.query(`TRUNCATE TABLE account;`);
    await queryRunner.query(`TRUNCATE TABLE user;`);

    // 3️⃣ Reset auto-increments
    await queryRunner.query(`ALTER TABLE card AUTO_INCREMENT = 1;`);
    await queryRunner.query(`ALTER TABLE role AUTO_INCREMENT = 1;`);
    await queryRunner.query(`ALTER TABLE user AUTO_INCREMENT = 1;`);
    await queryRunner.query(`ALTER TABLE account AUTO_INCREMENT = 1;`);

    // 4️⃣ Re-enable foreign key checks
    await queryRunner.query(`SET FOREIGN_KEY_CHECKS = 1;`);

    // 5️⃣ Seed roles
    await queryRunner.query(`
      INSERT INTO role (id, name) VALUES
      (1, 'ADMIN'),
      (2, 'USER')
      ON DUPLICATE KEY UPDATE name = name;
    `);

    // 6️⃣ Insert users
    await queryRunner.query(`
INSERT INTO user (firstName, lastName, email, password, phoneNumber, eid) VALUES 
  ('Shon', 'Jacob', 'shon@example.com', 'shonpassword', '971515151373', 784197335431728),
  ('Alice', 'Johnson', 'alice@example.com', 'alicepassword', '971515151374', 784199335431731),
  ('Bob', 'Smith', 'bob@example.com', 'bobpassword', '971515151375', 784200135431732);

    `);

    // 7️⃣ Insert cards
    await queryRunner.query(`
      INSERT INTO card (cardNumber, cardType, \`limit\`, userUserId)
      SELECT '4111111111111121', 'VISA', 5000.00, userId
      FROM user WHERE email = 'shon@example.com';
    `);

    await queryRunner.query(`
      INSERT INTO card (cardNumber, cardType, \`limit\`, userUserId)
      SELECT '4111111111111122', 'MASTER', 5000.00, userId
      FROM user WHERE email = 'alice@example.com';
    `);

    // 8️⃣ Map users to roles in join table
    // Shon = USER, Alice = USER, Bob = USER + ADMIN
    await queryRunner.query(`
      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'Shon@example.com' AND r.name = 'USER';
    `);

    await queryRunner.query(`
      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'alice@example.com' AND r.name = 'USER';
    `);

    await queryRunner.query(`
      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'bob@example.com' AND r.name = 'USER';
    `);

    await queryRunner.query(`
      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'Bob@example.com' AND r.name = 'ADMIN';
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // 1️⃣ Disable foreign key checks
    await queryRunner.query(`SET FOREIGN_KEY_CHECKS = 0;`);
    // Remove from join table first
    await queryRunner.query(`
      DELETE FROM user_roles;
    `);

    // Delete cards
    await queryRunner.query(`TRUNCATE TABLE card;`);

    // Delete users
    await queryRunner.query(`TRUNCATE TABLE user;`);

    // Delete roles
    await queryRunner.query(`TRUNCATE TABLE role;`);

    // Delete accounts if needed
    await queryRunner.query(`TRUNCATE TABLE account;`);

    // 4️⃣ Re-enable foreign key checks
    await queryRunner.query(`SET FOREIGN_KEY_CHECKS = 1;`);

    await queryRunner.query(`ALTER TABLE card AUTO_INCREMENT = 1;`);
    await queryRunner.query(`ALTER TABLE role AUTO_INCREMENT = 1;`);
    await queryRunner.query(`ALTER TABLE user AUTO_INCREMENT = 1;`);
    await queryRunner.query(`ALTER TABLE account AUTO_INCREMENT = 1;`);
  }
}
