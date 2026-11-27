-- EventHub · 7 tədbir — src/data/events.js ilə eyni. id-ni DB verir (1–7, bu sırayla)
INSERT INTO events (title, city, category, price, capacity, starts_at)
VALUES
  ('Baku JavaScript Meetup', 'Baku', 'tech', 0, 120, '2026-12-05T15:00:00.000Z'),
  ('Mugham Night', 'Sheki', 'music', 15, 80, '2026-12-12T16:00:00.000Z'),
  ('3 AM Node.js Debugging Session', 'Baku', 'tech', 5, 30, '2026-12-13T23:00:00.000Z'),
  ('Boulevard Half Marathon', 'Baku', 'sport', 10, 500, '2026-12-20T05:00:00.000Z'),
  ('Ganja Jazz Festival', 'Ganja', 'music', 25, 300, '2027-01-09T15:00:00.000Z'),
  ('Plov Masterclass', 'Ganja', 'food', 20, 25, '2027-01-16T09:00:00.000Z'),
  ('Robotics Challenge', 'Sumgayit', 'tech', 0, 60, '2027-01-23T07:00:00.000Z');
