-- EventHub · 7 user və 7 tədbir (Dərs 15). id-ləri DB verir (1–7, bu sırayla).
-- Bu seed Dərs 15-in schema.sql-i ilə işləyir (users cədvəli + events.organizer_id) — schema-nı dərsdə yazırıq.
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
