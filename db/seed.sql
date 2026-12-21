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

-- events: status — 5 PUBLISHED, 1 CANCELLED (4), 1 DRAFT (7). organizer_id — users-dəki id.
INSERT INTO events (title, city, category, price, capacity, starts_at, status, organizer_id)
VALUES
  ('Baku JavaScript Meetup', 'Baku', 'tech', 0, 120, '2026-12-05T15:00:00.000Z', 'PUBLISHED', 2),
  ('Mugham Night', 'Sheki', 'music', 15, 80, '2026-12-12T16:00:00.000Z', 'PUBLISHED', 3),
  ('3 AM Node.js Debugging Session', 'Baku', 'tech', 5, 30, '2026-12-13T23:00:00.000Z', 'PUBLISHED', 2),
  ('Boulevard Half Marathon', 'Baku', 'sport', 10, 500, '2026-12-20T05:00:00.000Z', 'CANCELLED', 1),
  ('Ganja Jazz Festival', 'Ganja', 'music', 25, 300, '2027-01-09T15:00:00.000Z', 'PUBLISHED', 3),
  ('Plov Masterclass', 'Ganja', 'food', 20, 25, '2027-01-16T09:00:00.000Z', 'PUBLISHED', 1),
  ('Robotics Challenge', 'Sumgayit', 'tech', 0, 60, '2027-01-23T07:00:00.000Z', 'DRAFT', 2);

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
