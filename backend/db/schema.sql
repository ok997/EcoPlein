CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE Station (
    id BIGINT PRIMARY KEY,
    adresse TEXT NOT NULL, 
    ville TEXT NOT NULL, 
    cp TEXT NOT NULL, 
    code_departement TEXT,
    pop TEXT, 
    position GEOGRAPHY(Point, 4326) NOT NULL,
    services TEXT[],
    horaires JSONB,
    importe_le TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX station_position_idx ON station USING GIST (position);

CREATE TABLE Prix(
    station_id BIGINT NOT NULL REFERENCES station(id),
    carburant TEXT NOT NULL, 
    prix NUMERIC(5,3) NOT NULL, 
    maj_le TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (station_id, carburant)
);

CREATE TABLE Prix_historique(
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    station_id BIGINT NOT NULL REFERENCES station(id), 
    carburant TEXT NOT NULL, 
    prix NUMERIC(5,3) NOT NULL,
    releve_le TIMESTAMPTZ NOT NULL,
    UNIQUE (station_id, carburant, releve_le)
);