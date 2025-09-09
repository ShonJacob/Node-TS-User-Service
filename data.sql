-- Disable foreign key checks to allow truncating tables
SET FOREIGN_KEY_CHECKS = 0;

-- Truncate child tables
TRUNCATE TABLE card;
TRUNCATE TABLE user_roles;
TRUNCATE TABLE role;
TRUNCATE TABLE account;
TRUNCATE TABLE user;

-- Reset auto increments
ALTER TABLE card AUTO_INCREMENT = 1;
ALTER TABLE role AUTO_INCREMENT = 1;
ALTER TABLE user AUTO_INCREMENT = 1;
ALTER TABLE account AUTO_INCREMENT = 1;
-- (user_roles is a join table, no auto increment)

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- Insert fixed roles into the role table
INSERT INTO role (id, name) VALUES
      (1, 'ADMIN'),
      (2, 'USER')
      ON DUPLICATE KEY UPDATE name = name;

-- Insert users
INSERT INTO user (firstName, lastName, email, password, phoneNumber, eid) VALUES 
  ('Shon', 'Jacob', 'shon@example.com', 'shonpassword', '971515151373', 784197335431728),
  ('Alice', 'Johnson', 'alice@example.com', 'alicepassword', '971515151374', 784199335431731),
  ('Bob', 'Smith', 'bob@example.com', 'bobpassword', '971515151375', 784200135431732);


-- Insert cards
      INSERT INTO card (cardNumber, cardType, `limit`, userUserId)
      SELECT '4111111111111121', 'VISA', 5000.00, userId
      FROM user WHERE email = 'shon@example.com';

      INSERT INTO card (cardNumber, cardType, `limit`, userUserId)
      SELECT '4111111111111122', 'MASTER', 5000.00, userId
      FROM user WHERE email = 'alice@example.com';

-- Insert roles
      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'shon@example.com' AND r.name = 'USER';

      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'alice@example.com' AND r.name = 'USER';

      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'bob@example.com' AND r.name = 'USER';
      
      INSERT INTO user_roles (user_id, role_id)
      SELECT u.userId, r.id FROM user u, role r
      WHERE u.email = 'bob@example.com' AND r.name = 'ADMIN';