-- Add subject classification, availability and ordering

ALTER TABLE subjects
    ADD COLUMN available BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN display_order INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN category VARCHAR(50);


-- Update existing Science subject while preserving its ID

UPDATE subjects s
SET
    name = 'Physical Science',
    code = 'PHYSICAL_SCIENCE',
    category = 'SCIENCE',
    description = 'Explore chemical reactions, electricity, light, and the science behind everyday life.',
    available = TRUE,
    display_order = 1
FROM grades g
JOIN boards b ON g.board_id = b.id
WHERE s.grade_id = g.id
  AND b.code = 'AP_SSC'
  AND g.grade_number = 10
  AND s.code = 'SCIENCE';


-- Insert additional subjects

INSERT INTO subjects (
    grade_id,
    name,
    code,
    category,
    description,
    active,
    available,
    display_order
)
SELECT
    g.id,
    subject_data.name,
    subject_data.code,
    subject_data.category,
    subject_data.description,
    TRUE,
    FALSE,
    subject_data.display_order
FROM grades g
JOIN boards b ON g.board_id = b.id
CROSS JOIN (
    VALUES
        (
            'Biological Science',
            'BIOLOGICAL_SCIENCE',
            'SCIENCE',
            'Discover living organisms, life processes, genetics, and the natural world.',
            2
        ),
        (
            'Mathematics',
            'MATHEMATICS',
            'MATHEMATICS',
            'Build your understanding of algebra, geometry, trigonometry, and mathematical reasoning.',
            3
        )
) AS subject_data (
    name,
    code,
    category,
    description,
    display_order
)
WHERE b.code = 'AP_SSC'
  AND g.grade_number = 10;


-- Enforce data integrity after populating existing records

ALTER TABLE subjects
    ALTER COLUMN category SET NOT NULL;

ALTER TABLE subjects
    ADD CONSTRAINT ck_subjects_display_order
        CHECK (display_order > 0);