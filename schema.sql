-- One row per pack: how many times it was viewed and downloaded
CREATE TABLE IF NOT EXISTS pack_stats (
  slug      TEXT PRIMARY KEY,            -- one row per pack
  views     INTEGER NOT NULL DEFAULT 0,
  downloads INTEGER NOT NULL DEFAULT 0
);