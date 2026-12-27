-- EventHub · 7 user, 7 tədbir (Dərs 15), 5 kateqoriya, 8 sifariş (Dərs 17). id-ləri DB verir (1-dən, bu sırayla).
-- Cədvəlləri Prisma migration-ları yaradır (Dərs 18, prisma/migrations). Bu fayl yalnız data yazır: npx prisma db seed.
-- users: 4 ORGANIZER (Sheki Crafts-ın hələ tədbiri yoxdur), 1 ADMIN, 2 ATTENDEE.
INSERT INTO users (name, email, role)
VALUES
  ('Tukazban', 'tukazban@example.com', 'ORGANIZER'),
  ('Baku Dev Community', 'bakudev@example.com', 'ORGANIZER'),
  ('Ganja Music Club', 'ganjamusic@example.com', 'ORGANIZER'),
  ('Sheki Crafts', 'shekicrafts@example.com', 'ORGANIZER'),
  ('Tofiq', 'tofiq@example.com', 'ADMIN'),
  ('Mamed', 'mamed@example.com', 'ATTENDEE'),
  ('Fazil', 'fazil@example.com', 'ATTENDEE');

-- Dərs 21 — password_hash ilə. Hamısının parolu eynidir: eventhub123 (yalnız lokal data).
-- INSERT INTO users (name, email, role, password_hash)
-- VALUES
--   ('Tukazban', 'tukazban@example.com', 'ORGANIZER', '$2b$10$255wCdFbhBx2frTyHLb1Mu70PreB7ekltyiy.WelyafMh0g4ObVym'),
--   ('Baku Dev Community', 'bakudev@example.com', 'ORGANIZER', '$2b$10$sVzfQMXU96tlfjdrP1F5oukuUYVj0Bj7CFg/ggZhLMHoDUS.v8dxq'),
--   ('Ganja Music Club', 'ganjamusic@example.com', 'ORGANIZER', '$2b$10$k/PssuqgSXca1HhZZ6h1XOqMV6OBBHi8O8Ao80eTPGEeoQa71gRja'),
--   ('Sheki Crafts', 'shekicrafts@example.com', 'ORGANIZER', '$2b$10$ZfnXZBB2BIQCGpp5oqLh6eZ1CtXaARVn49kPLjRvxslN.HRb//DLS'),
--   ('Tofiq', 'tofiq@example.com', 'ADMIN', '$2b$10$eW7bZBgpyL.p09SVu3uX7OfFLT4juIhyNmL5Gy2ZC2z0xAmdl7DTC'),
--   ('Mamed', 'mamed@example.com', 'ATTENDEE', '$2b$10$dup52J139tYrFsSZqNq2eOFHDjXfPJnDi82a/ivaw78TGlr4ML1aS'),
--   ('Fazil', 'fazil@example.com', 'ATTENDEE', '$2b$10$HoVSs.zejJiPmfGMNj/UluNBGmCdu3OfSWq5BQou/99N7pyPY7036');

-- events: status — 5 PUBLISHED, 1 CANCELLED (4), 1 DRAFT (7). organizer_id — users-dəki id.
INSERT INTO events (title, city, price, capacity, starts_at, status, organizer_id)
VALUES
  ('Baku JavaScript Meetup', 'Baku', 0, 120, '2026-12-05T15:00:00.000Z', 'PUBLISHED', 2),
  ('Mugham Night', 'Sheki', 15, 80, '2026-12-12T16:00:00.000Z', 'PUBLISHED', 3),
  ('3 AM Node.js Debugging Session', 'Baku', 5, 30, '2026-12-13T23:00:00.000Z', 'PUBLISHED', 2),
  ('Boulevard Half Marathon', 'Baku', 10, 500, '2026-12-20T05:00:00.000Z', 'CANCELLED', 1),
  ('Ganja Jazz Festival', 'Ganja', 25, 300, '2027-01-09T15:00:00.000Z', 'PUBLISHED', 3),
  ('Plov Masterclass', 'Ganja', 20, 25, '2027-01-16T09:00:00.000Z', 'PUBLISHED', 1),
  ('Robotics Challenge', 'Sumgayit', 0, 60, '2027-01-23T07:00:00.000Z', 'DRAFT', 2);

-- categories: art-ın hələ tədbiri yoxdur.
INSERT INTO categories (name)
VALUES
  ('tech'),
  ('music'),
  ('sport'),
  ('food'),
  ('art');

-- event_categories: hansı tədbir hansı kateqoriyadadır. 5 və 7 iki kateqoriyadadır.
INSERT INTO event_categories (event_id, category_id)
VALUES
  (1, 1),
  (2, 2),
  (3, 1),
  (4, 3),
  (5, 2),
  (5, 4),
  (6, 4),
  (7, 1),
  (7, 3);

-- orders: alıcılar Mamed (6) və Fazil (7). 4 (CANCELLED) və 7 (DRAFT) tədbirlərinə sifariş yoxdur.
-- total_price — sifariş anındakı məbləğ: quantity * tədbirin qiyməti.
INSERT INTO orders (user_id, event_id, quantity, total_price, created_at)
VALUES
  (6, 1, 2, 0, '2026-12-01T09:00:00.000Z'),
  (7, 1, 1, 0, '2026-12-01T10:30:00.000Z'),
  (6, 2, 2, 30, '2026-12-02T12:00:00.000Z'),
  (6, 3, 1, 5, '2026-12-03T18:20:00.000Z'),
  (7, 3, 2, 10, '2026-12-03T19:05:00.000Z'),
  (6, 5, 2, 50, '2026-12-04T08:15:00.000Z'),
  (7, 5, 4, 100, '2026-12-04T11:40:00.000Z'),
  (7, 6, 1, 20, '2026-12-05T14:00:00.000Z');
