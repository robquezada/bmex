CREATE TABLE IF NOT EXISTS public.cliente
(
    id integer NOT NULL DEFAULT nextval('cliente_id_seq'::regclass),
    nombre character varying COLLATE pg_catalog."default",
    correo character varying COLLATE pg_catalog."default",
    direccion character varying COLLATE pg_catalog."default",
    telefono character varying COLLATE pg_catalog."default",
    rfc character varying(20) COLLATE pg_catalog."default",
    tipocuenta character varying(20) COLLATE pg_catalog."default",
    tipoinversionista character varying COLLATE pg_catalog."default",
    fechainicio date,
    actividadeconomica character varying COLLATE pg_catalog."default",
    paisresidencia character varying COLLATE pg_catalog."default",
    ingresopromedio numeric,
    CONSTRAINT cliente_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;

ALTER TABLE IF EXISTS public.cliente
    OWNER to postgres;
	
CREATE TABLE IF NOT EXISTS public.emisora
(
    id_emsiora bigint NOT NULL DEFAULT nextval('emisora_id_emsiora_seq'::regclass),
    ticker character varying COLLATE pg_catalog."default",
    mercado character varying COLLATE pg_catalog."default",
    pais character varying COLLATE pg_catalog."default",
    tipo character varying COLLATE pg_catalog."default",
    CONSTRAINT emisora_pkey PRIMARY KEY (id_emsiora)
)

TABLESPACE pg_default;

ALTER TABLE IF EXISTS public.emisora
    OWNER to postgres;
	
CREATE TABLE IF NOT EXISTS public.portafolio
(
    id integer NOT NULL,
    ticker character varying COLLATE pg_catalog."default" NOT NULL,
    cantidad numeric,
    costo numeric,
    preciomercado numeric,
    valuacion numeric,
    CONSTRAINT portafolio_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;

ALTER TABLE IF EXISTS public.portafolio
    OWNER to postgres;
