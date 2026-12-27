-- Concepts can be listed before they are ready to study ("coming soon")

ALTER TABLE concepts
    ADD COLUMN available BOOLEAN NOT NULL DEFAULT FALSE;


-- Combination Reactions is ready, and moves to second place

UPDATE concepts co
SET
    available = TRUE,
    sequence_number = 2
FROM chapters ch
JOIN subjects s ON ch.subject_id = s.id
JOIN grades g ON s.grade_id = g.id
JOIN boards b ON g.board_id = b.id
WHERE co.chapter_id = ch.id
  AND b.code = 'AP_SSC'
  AND g.grade_number = 10
  AND s.code = 'PHYSICAL_SCIENCE'
  AND ch.chapter_number = 1
  AND co.slug = 'combination-reactions';


-- The other concepts of the chapter are coming soon

INSERT INTO concepts (
    chapter_id,
    title,
    slug,
    summary,
    sequence_number,
    available
)
SELECT
    ch.id,
    concept_data.title,
    concept_data.slug,
    concept_data.summary,
    concept_data.sequence_number,
    FALSE
FROM chapters ch
JOIN subjects s ON ch.subject_id = s.id
JOIN grades g ON s.grade_id = g.id
JOIN boards b ON g.board_id = b.id
CROSS JOIN (
    VALUES
        (
            'Balancing Chemical Equations',
            'balancing-chemical-equations',
            'Writing chemical equations so that both sides have the same number of atoms of each element.',
            1
        ),
        (
            'Decomposition Reactions',
            'decomposition-reactions',
            'Understanding reactions in which a single substance breaks down into two or more simpler substances.',
            3
        ),
        (
            'Displacement Reactions',
            'displacement-reactions',
            'Understanding reactions in which a more reactive element takes the place of a less reactive one in a compound.',
            4
        ),
        (
            'Double Displacement Reactions',
            'double-displacement-reactions',
            'Understanding reactions in which two compounds exchange ions to form new compounds.',
            5
        ),
        (
            'Oxidation and Reduction',
            'oxidation-and-reduction',
            'Understanding reactions in which substances gain or lose oxygen, and why both happen together.',
            6
        ),
        (
            'Corrosion and Rancidity',
            'corrosion-and-rancidity',
            'How oxidation affects everyday life, from rusting iron to food that goes bad.',
            7
        )
) AS concept_data (
    title,
    slug,
    summary,
    sequence_number
)
WHERE b.code = 'AP_SSC'
  AND g.grade_number = 10
  AND s.code = 'PHYSICAL_SCIENCE'
  AND ch.chapter_number = 1;
