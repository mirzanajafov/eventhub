-- EventHub · cədvəllər (events — Dərs 8, status — Dərs 11, users + organizer_id — Dərs 15)
-- Hər işə salanda cədvəllər sıfırdan yaranır — içindəki data silinir.
-- Silmək: əvvəl events (users-ə istinad edir), sonra users.
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  text NOT NULL,
  email text NOT NULL UNIQUE,
  role  text NOT NULL DEFAULT 'ATTENDEE'
        CHECK (role IN ('ATTENDEE', 'ORGANIZER', 'ADMIN'))
);

CREATE TABLE events (
  id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title        text          NOT NULL,
  city         text          NOT NULL,
  category     text,
  price        numeric(10,2) NOT NULL,
  capacity     integer       NOT NULL,
  starts_at    timestamptz   NOT NULL,
  status       text          NOT NULL DEFAULT 'PUBLISHED'
               CHECK (status IN ('DRAFT', 'PUBLISHED', 'CANCELLED')),
  organizer_id integer       NOT NULL REFERENCES users(id)
);
