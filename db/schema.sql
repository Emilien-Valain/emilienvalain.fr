-- Schéma appliqué au démarrage (idempotent).

create table if not exists rendez_vous (
  id          bigint generated always as identity primary key,
  debut       timestamptz not null,
  nom         text not null check (length(nom) between 1 and 120),
  email       text not null check (length(email) between 3 and 254),
  telephone   text check (length(telephone) <= 30),
  mode        text not null check (mode in ('telephone', 'visio')),
  message     text check (length(message) <= 2000),
  lien_visio  text,
  annule_le   timestamptz,
  cree_le     timestamptz not null default now()
);

-- Un seul rendez-vous actif par créneau : la base tranche si deux personnes réservent en même temps.
create unique index if not exists rendez_vous_debut_actif on rendez_vous (debut) where annule_le is null;

create table if not exists rappels (
  id         bigint generated always as identity primary key,
  nom        text not null check (length(nom) between 1 and 120),
  telephone  text not null check (length(telephone) between 6 and 30),
  activite   text check (length(activite) <= 300),
  traite_le  timestamptz,
  cree_le    timestamptz not null default now()
);

create index if not exists rappels_a_traiter on rappels (cree_le) where traite_le is null;
