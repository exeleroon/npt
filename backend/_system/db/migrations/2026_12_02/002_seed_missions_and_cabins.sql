-- Veyra Orbital — reference data: the 2031 launch calendar and the three cabin types.
-- Safe to run more than once: existing codes are left untouched.

INSERT INTO cabins (code, name, capacity, units_total, sort_order)
VALUES ('horizon', 'Horizon Cabin', 2, 6, 1),
       ('meridian', 'Meridian Suite', 2, 4, 2),
       ('zenith', 'Zenith Residence', 4, 2, 3)
ON CONFLICT (code) DO NOTHING;

-- Each stay is seven nights: return_date = launch_date + 7 days.
INSERT INTO missions (code, launch_date, return_date)
VALUES ('VO-01', '2031-03-14', '2031-03-21'),
       ('VO-02', '2031-05-09', '2031-05-16'),
       ('VO-03', '2031-07-11', '2031-07-18'),
       ('VO-04', '2031-09-12', '2031-09-19'),
       ('VO-05', '2031-10-24', '2031-10-31'),
       ('VO-06', '2031-12-05', '2031-12-12')
ON CONFLICT (code) DO NOTHING;
