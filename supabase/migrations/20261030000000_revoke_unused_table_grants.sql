-- Quita permisos que la API nunca usa: TRUNCATE, TRIGGER y REFERENCES
-- estaban otorgados a anon y authenticated en todas las tablas públicas.
-- Hoy no se pueden usar desde PostgREST, pero sobran (defensa en profundidad).

revoke truncate, trigger, references
    on all tables in schema public
    from anon, authenticated;

-- Tablas nuevas creadas por postgres no los reciben por defecto.
alter default privileges for role postgres in schema public
    revoke truncate, trigger, references
    on tables
    from anon, authenticated;
