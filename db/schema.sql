-- EventHub · events cədvəli (Dərs 8)
-- Hər işə salanda cədvəl sıfırdan yaranır — içindəki data silinir.
DROP TABLE IF EXISTS events;

CREATE TABLE events (
  id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title     text          NOT NULL,
  city      text          NOT NULL,
  category  text,
  price     numeric(10,2) NOT NULL,
  capacity  integer       NOT NULL,
  starts_at timestamptz   NOT NULL
);
