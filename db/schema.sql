-- EventHub · cədvəllər (events — Dərs 8, status — Dərs 11, users + organizer_id — Dərs 15,
-- categories, event_categories, orders — Dərs 17)
-- Hər işə salanda cədvəllər sıfırdan yaranır — içindəki data silinir.
-- Silmək: əvvəl istinad edənlər (orders, event_categories), sonra istinad olunanlar.
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS event_categories;
DROP TABLE IF EXISTS categories;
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

CREATE TABLE categories (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

-- Junction table: bir sətir — bir (tədbir, kateqoriya) cütü.
CREATE TABLE event_categories (
  event_id    integer NOT NULL REFERENCES events(id),
  category_id integer NOT NULL REFERENCES categories(id),
  PRIMARY KEY (event_id, category_id)
);

-- Sifariş: kim (user), hansı tədbirə, neçə bilet, cəmi nə qədər ödəyib.
CREATE TABLE orders (
  id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     integer       NOT NULL REFERENCES users(id),
  event_id    integer       NOT NULL REFERENCES events(id),
  quantity    integer       NOT NULL CHECK (quantity > 0),
  total_price numeric(10,2) NOT NULL,
  created_at  timestamptz   NOT NULL DEFAULT now()
);
