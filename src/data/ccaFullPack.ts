import { CBTExamConfig, CBTQuestion, JSSLessonTopic } from '../types';

export const CCA_FULL_SOURCE_PATH =
  '/assets/aistudio/Cultural_and_Creative_Arts_JSS1_to_JSS3_Notes_and_Questions_caebaf00.md';

export interface CCAStructuredTopic {
  id: string;
  topicNumber: number;
  level: 'JSS1' | 'JSS2' | 'JSS3';
  term: 1 | 2 | 3;
  sectionLabel: string;
  title: string;
  notes: string[];
  theory: { number: number; question: string; answer: string }[];
  objectiveCount: number;
}

export const CCA_FULL_TOPICS: CCAStructuredTopic[] = [
  {
    "id": "cca-full-t1",
    "topicNumber": 1,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 First Term",
    "title": "Introduction to Arts",
    "notes": [
      "Art is the creative expression of ideas, feelings and skills through a medium such as paint, sound, movement or words.",
      "Art is one of the oldest human activities. Early examples include cave paintings and, in Nigeria, the Nok terracotta sculptures of about 500 BC to AD 500.",
      "Branches of the arts: visual arts (painting, sculpture, drawing), performing arts (music, dance, drama) and literary arts.",
      "Uses of arts in society: aesthetic (beauty), social (identity and unity), religious, educational and economic."
    ],
    "theory": [
      {
        "number": 1,
        "question": "State three uses of arts in society.",
        "answer": "Any three, such as aesthetic beauty, social identity, religious worship, education, and income."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t2",
    "topicNumber": 2,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 First Term",
    "title": "Crafts (Meaning, Types, Materials, Tools, Locations in Nigeria)",
    "notes": [
      "A craft is a skilled activity that makes useful or decorative objects by hand.",
      "Types include pottery, weaving, wood carving, leatherwork, basketry, bead-making and dyeing.",
      "Materials: clay, wood, cloth, leather, raw cane and beads. Tools: knives, chisels, looms, moulds and needles.",
      "Examples of locations in Nigeria: Aso-oke weaving in Iseyin (Oyo State), leatherwork in Kano, and bronze and brass casting in Benin City."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three crafts and one tool used for each.",
        "answer": "For example, pottery (wheel or hand-building tools), wood carving (chisel), and weaving (loom)."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t3",
    "topicNumber": 3,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 First Term",
    "title": "Tie and Dye (Meaning, Methods of Tying)",
    "notes": [
      "Tie and dye is a resist method. Parts of the cloth are tied, folded or stitched before dyeing, so those parts stay undyed.",
      "Methods include bunching (gathering and tying small areas), folding, pleating, stitching and marbling.",
      "In Nigeria, the Yoruba resist-dyed cloth called adire is a well-known example, with main centres at Abeokuta and Ibadan."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe two methods of tying cloth for tie and dye.",
        "answer": "For example, bunching (gathering and tying a small area with thread) and pleating (folding the cloth in an accordion shape and tying it)."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t4",
    "topicNumber": 4,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 First Term",
    "title": "Paper Craft (Meaning, Folding Methods, Production, Uses)",
    "notes": [
      "Paper craft is making objects from paper by folding, cutting, tearing and pasting.",
      "Common folding methods include the valley fold and the mountain fold.",
      "Origami, the Japanese art of paper folding, is a well-known example.",
      "Uses: decoration, toys, gifts, greeting cards, and classroom teaching aids."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Explain two uses of paper craft.",
        "answer": "For example, decoration (paper lanterns) and education (teaching shapes)."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t5",
    "topicNumber": 5,
    "level": "JSS1",
    "term": 2,
    "sectionLabel": "JSS1 Second Term",
    "title": "Collage (Meaning, Materials and Tools, Production, Uses)",
    "notes": [
      "A collage is an artwork made by gluing different materials, such as paper, fabric, photographs and dried leaves, onto a surface.",
      "Materials and tools: paper, magazine cuttings, fabric, glue, scissors and a backing board.",
      "Production steps: plan the design, cut the materials, arrange them, glue them down, then finish.",
      "Uses: decoration, posters, greeting cards and art projects."
    ],
    "theory": [
      {
        "number": 1,
        "question": "List four materials used in making a collage.",
        "answer": "For example, paper, magazine cuttings, fabric, and dried leaves."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t6",
    "topicNumber": 6,
    "level": "JSS1",
    "term": 2,
    "sectionLabel": "JSS1 Second Term",
    "title": "Mosaic (Meaning, Materials and Tools, Production, Uses)",
    "notes": [
      "A mosaic is a picture or pattern made by arranging small pieces of coloured tile, glass or stone and fixing them with adhesive.",
      "Materials and tools: tiles, glass pieces, stones, cement adhesive, grout and a trowel.",
      "Production steps: draw the design, cut the pieces, place them on the adhesive, grout the gaps, then clean.",
      "Uses: decorating floors, walls, tables and garden features."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe the steps for producing a mosaic.",
        "answer": "Design the pattern, cut the pieces, fix them with adhesive, fill the gaps with grout, then clean the surface."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t7",
    "topicNumber": 7,
    "level": "JSS1",
    "term": 2,
    "sectionLabel": "JSS1 Second Term",
    "title": "Modelling with Papier-mâché (Meaning, Materials, Techniques, Safety)",
    "notes": [
      "Papier-mâché is a modelling technique in which paper strips soaked in paste are layered over a mould or frame, then dried and painted.",
      "Materials: old newspapers, flour or glue paste, water, a balloon or wire frame, and paint.",
      "Modelling techniques include layering, shaping and smoothing.",
      "Safety: work in a ventilated area, wash hands after use, keep the paste away from the mouth, and use non-toxic glue."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Outline the steps for making a papier-mâché model.",
        "answer": "Prepare the paste, tear the newspaper into strips, apply layers over a mould, let each layer dry, then smooth and paint the model."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t8",
    "topicNumber": 8,
    "level": "JSS1",
    "term": 2,
    "sectionLabel": "JSS1 Second Term",
    "title": "Bead Work (Production of Beads, Beads in Jewellery, Uses as Creative Objects)",
    "notes": [
      "Bead work is the art of making decorative items by threading or sewing beads.",
      "Beads are made from glass, clay, seeds, bone, wood or plastic.",
      "Beads are commonly used in jewellery such as necklaces, bracelets and earrings.",
      "Uses as creative objects include wall hangings, bags, mats and decorative figures."
    ],
    "theory": [
      {
        "number": 1,
        "question": "List three uses of beads as creative objects.",
        "answer": "For example, wall hangings, bags, and decorative mats."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t9",
    "topicNumber": 9,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 Music & Drama",
    "title": "Music Theory and Ear Training",
    "notes": [
      "Music is organised in notes arranged on a staff of five lines.",
      "The musical alphabet has seven letters: A, B, C, D, E, F, G. After G it returns to A.",
      "Ear training develops the ability to hear and identify pitch, intervals and rhythm.",
      "Harmony is the combination of two or more notes sounded together."
    ],
    "theory": [
      {
        "number": 1,
        "question": "State two benefits of ear training.",
        "answer": "For example, it improves listening skills and helps musicians sing and play in tune."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t10",
    "topicNumber": 10,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 Music & Drama",
    "title": "Rudiments of Music and Playing Instruments (Clef, Staves, Note Values)",
    "notes": [
      "The treble clef (G clef) is used for higher notes. The bass clef (F clef) is used for lower notes.",
      "Note values show how long a note lasts. A semibreve is 4 beats, a minim is 2, a crotchet is 1, a quaver is ½, and a semiquaver is ¼."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Explain the relative values of a crotchet and a quaver.",
        "answer": "A crotchet lasts 1 beat, and a quaver lasts half a beat, so two quavers equal one crotchet."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t11",
    "topicNumber": 11,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 Music & Drama",
    "title": "Recorder and Uses of Music",
    "notes": [
      "A major scale has eight notes with a specific pattern of whole steps and half steps. The C major scale is C D E F G A B C and uses no sharps or flats.",
      "Music is used for entertainment, worship, ceremonies, education and communication."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three uses of music in society.",
        "answer": "For example, entertainment, worship and education."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t12",
    "topicNumber": 12,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 Music & Drama",
    "title": "Drama and Theatre (Definition, Origin, People, Functions)",
    "notes": [
      "Drama is a performance in which actors tell a story. Theatre is the place or form where drama is performed.",
      "Drama is believed to have begun in religious ceremonies. Ancient Greece developed tragedy and comedy.",
      "People in drama include actors, directors, playwrights, stage managers and designers.",
      "Functions of drama: entertainment, education and social commentary."
    ],
    "theory": [
      {
        "number": 1,
        "question": "State two functions of drama.",
        "answer": "For example, entertainment and education."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t13",
    "topicNumber": 13,
    "level": "JSS1",
    "term": 1,
    "sectionLabel": "JSS1 Music & Drama",
    "title": "Elements and Playwriting; The Director",
    "notes": [
      "Elements of drama: plot, character, dialogue, setting, theme and spectacle.",
      "A playwright writes the script. Famous Nigerian playwrights include Wole Soyinka, Ola Rotimi and Femi Osofisan.",
      "A director guides the actors, interprets the script, and coordinates the whole production."
    ],
    "theory": [
      {
        "number": 1,
        "question": "State three duties of a director.",
        "answer": "For example, guiding actors, interpreting the script, and managing rehearsals."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t14",
    "topicNumber": 14,
    "level": "JSS2",
    "term": 1,
    "sectionLabel": "JSS2 First Term",
    "title": "Elements of Design/Art",
    "notes": [
      "The elements of design are the basic building blocks of an artwork: line, shape, colour, texture, space, form and value.",
      "Line is a mark connecting two points. Form is a three-dimensional shape. Value is the lightness or darkness of a colour.",
      "Designers use these elements to make artworks and crafts attractive and clear."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Explain the term \"texture\" as an element of design.",
        "answer": "Texture is the surface quality of an object, such as rough, smooth, or bumpy."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t15",
    "topicNumber": 15,
    "level": "JSS2",
    "term": 1,
    "sectionLabel": "JSS2 First Term",
    "title": "Principles of Design/Art",
    "notes": [
      "The principles of design explain how elements are arranged. The main ones are balance, contrast, harmony, rhythm, proportion and unity.",
      "Balance means visual weight is evenly spread. Contrast means differences that make elements stand out. Rhythm means a repeated pattern that creates movement."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Explain the principle of proportion.",
        "answer": "Proportion is the relationship of the size of one part of an artwork to another and to the whole."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t16",
    "topicNumber": 16,
    "level": "JSS2",
    "term": 1,
    "sectionLabel": "JSS2 First Term",
    "title": "Crafts: Materials, Tools and Equipment",
    "notes": [
      "Crafts are made from materials such as clay, wood, cane, cloth, leather and beads.",
      "Tools and equipment include knives, chisels, looms, moulds, needles and kilns.",
      "Nigerian craft locations: Iseyin (Aso-oke weaving), Benin City (bronze casting), and Kano (leatherwork)."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name two materials and their tools used in making crafts.",
        "answer": "For example, wood with a chisel, and cloth with a loom or needle."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t17",
    "topicNumber": 17,
    "level": "JSS2",
    "term": 1,
    "sectionLabel": "JSS2 First Term",
    "title": "The Study of Colours (Parts 1 to 3)",
    "notes": [
      "Primary colours are red, yellow and blue. Secondary colours are orange, green and violet, made by mixing two primaries. Tertiary colours are made by mixing a primary and a secondary.",
      "Warm colours (red, yellow, orange) suggest energy. Cool colours (blue, green, violet) suggest calm.",
      "Local colours and their sources: camwood (reddish brown, from tree bark), indigo (blue, from leaves), kaolin (white, from clay), charcoal (black), and ochre (yellow-brown, from earth).",
      "Colour attributes: hue (the colour name), value (lightness or darkness), and intensity (brightness or dullness).",
      "A colour wheel shows how colours relate to one another."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three local colours and the sources they come from.",
        "answer": "For example, camwood (from tree bark), indigo (from leaves), and kaolin (from clay)."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t18",
    "topicNumber": 18,
    "level": "JSS2",
    "term": 1,
    "sectionLabel": "JSS2 First Term",
    "title": "Colour Application in Crafts",
    "notes": [
      "Colour is applied to crafts to make them attractive, to identify them, to show meaning, and to make products sell better.",
      "Colour can be applied through dyeing, painting, glazing and staining."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Give two reasons why colour is applied to crafts.",
        "answer": "For example, to make the craft attractive and to identify its maker or purpose."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t19",
    "topicNumber": 19,
    "level": "JSS2",
    "term": 1,
    "sectionLabel": "JSS2 First Term",
    "title": "Drawing (Types, Media, Shading Techniques, Purpose)",
    "notes": [
      "Types of drawing: sketching, figure drawing, still life, landscape, perspective and technical drawing.",
      "Drawing media: pencil, charcoal, crayon, ink and pastel.",
      "Shading techniques: hatching (parallel lines), cross-hatching (crossed lines), stippling (dots), and blending (smooth gradual tone).",
      "Purposes of drawing: communication, recording, planning and self-expression."
    ],
    "theory": [
      {
        "number": 1,
        "question": "State two purposes of drawing.",
        "answer": "For example, communication and planning."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t20",
    "topicNumber": 20,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "notes": [
      "Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting.",
      "Functions: religious, social, economic, educational and decorative.",
      "Preserving traditional art keeps cultural identity alive, provides income and passes skills to the next generation."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe three functions of Nigerian traditional arts.",
        "answer": "1: Any three of religious, social, economic, educational and decorative functions. 2: It keeps cultural identity, provides jobs and passes skills to younger people."
      },
      {
        "number": 2,
        "question": "Explain why it is important to preserve traditional arts.",
        "answer": "1: Any three of religious, social, economic, educational and decorative functions. 2: It keeps cultural identity, provides jobs and passes skills to younger people."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t21",
    "topicNumber": 21,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Contemporary Nigerian Arts and Artists",
    "notes": [
      "Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire).",
      "Contemporary artworks can generate income through sales, commissions, exhibitions, teaching and online selling."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name two contemporary Nigerian artists and their areas of work.",
        "answer": "1: Ben Enwonwu (sculpture and painting) and Bruce Onobrakpeya (printmaking). 2: Selling artworks, and receiving commissions or teaching students."
      },
      {
        "number": 2,
        "question": "Explain two ways of generating income from contemporary artworks.",
        "answer": "1: Ben Enwonwu (sculpture and painting) and Bruce Onobrakpeya (printmaking). 2: Selling artworks, and receiving commissions or teaching students."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t22",
    "topicNumber": 22,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Meaning and Use of Motifs and Patterns (Parts 1 and 2)",
    "notes": [
      "A motif is a single design unit or symbol. A pattern is a motif repeated in an organised way.",
      "Motifs can be created from nature (leaves, animals, flowers) or from imagination.",
      "Repeat patterns are made by repeating a motif across a surface.",
      "Motifs are transferred to paper or fabric by tracing, carbon paper or stencils.",
      "Uses: textiles, pottery, walls, carvings and book covers."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Distinguish between a motif and a pattern.",
        "answer": "1: A motif is one design unit, while a pattern is a motif repeated in an organised way. 2: Tracing with carbon paper, and using a stencil or pricking and pouncing."
      },
      {
        "number": 2,
        "question": "Describe two methods of transferring a motif onto fabric.",
        "answer": "1: A motif is one design unit, while a pattern is a motif repeated in an organised way. 2: Tracing with carbon paper, and using a stencil or pricking and pouncing."
      }
    ],
    "objectiveCount": 2
  },
  {
    "id": "cca-full-t23",
    "topicNumber": 23,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Exhibition and Display Techniques",
    "notes": [
      "Preparing artworks: clean them, frame or mount them, and label them clearly.",
      "Display techniques: hanging on walls, standing on stands, placing on tables, or using display boards.",
      "Categorising: group works by medium, theme or age.",
      "Space, screens and lighting: plan the space, use movable screens or partitions, and use good lighting that avoids direct glare or sunlight damage."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Explain two steps in preparing artworks for exhibition.",
        "answer": "1: Clean and frame the works, and label them. 2: Good lighting shows the artworks clearly, while harsh direct sunlight can fade colours."
      },
      {
        "number": 2,
        "question": "Describe how lighting affects an exhibition.",
        "answer": "1: Clean and frame the works, and label them. 2: Good lighting shows the artworks clearly, while harsh direct sunlight can fade colours."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t24",
    "topicNumber": 24,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Lettering (Meaning, Types, Construction, Stages)",
    "notes": [
      "Lettering is the art of drawing or designing letters and words.",
      "Types of lettering include roman, gothic (blackletter), sans serif, script and block.",
      "Construction stages: plan the layout, draw guidelines, sketch the letters, ink or finish them, and then check the result."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three types of lettering.",
        "answer": "1: Roman, gothic, sans serif, script, block (any three). 2: Plan the layout, draw guidelines, sketch the letters, ink them, then finish."
      },
      {
        "number": 2,
        "question": "Outline the stages in constructing letters.",
        "answer": "1: Roman, gothic, sans serif, script, block (any three). 2: Plan the layout, draw guidelines, sketch the letters, ink them, then finish."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t25",
    "topicNumber": 25,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Package Design (Meaning, Functions, Processes)",
    "notes": [
      "Package design is the creation of the outer container or wrapping of a product.",
      "Functions: protecting the product, attracting buyers, giving information, identifying the brand and making the product convenient to carry or use.",
      "Processes: research, sketching ideas, choosing colours and layout, printing or production, and testing."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Explain two functions of package design.",
        "answer": "1: Protecting the product and giving information. 2: Research, sketching, colour selection, printing and testing."
      },
      {
        "number": 2,
        "question": "Outline the processes involved in package design.",
        "answer": "1: Protecting the product and giving information. 2: Research, sketching, colour selection, printing and testing."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t26",
    "topicNumber": 26,
    "level": "JSS3",
    "term": 1,
    "sectionLabel": "JSS3 First Term",
    "title": "Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "notes": [
      "Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship.",
      "Outlets for marketing: galleries, exhibitions, markets, shops, fairs and online platforms.",
      "Ways of marketing: advertising, exhibitions, social media, word of mouth and sponsorships.",
      "Pricing: consider the cost of materials, labour, overheads and a fair profit."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three sources of funding for an art business.",
        "answer": "1: Personal savings, cooperative societies and loans. 2: Add the cost of materials, labour and overheads, then add a reasonable profit."
      },
      {
        "number": 2,
        "question": "Explain how an artist can price an artwork fairly.",
        "answer": "1: Personal savings, cooperative societies and loans. 2: Add the cost of materials, labour and overheads, then add a reasonable profit."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t27",
    "topicNumber": 27,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Introduction to Embroidery (Parts 1 and 2)",
    "notes": [
      "Embroidery is the art of decorating fabric by stitching threads into it with a needle.",
      "Types: hand embroidery, machine embroidery, and cross-stitch.",
      "Materials and tools: fabric, threads, needles, an embroidery hoop, scissors and tracing paper.",
      "Sources of designs: nature, cultural symbols and imagination.",
      "Methods of transferring motifs: tracing with carbon paper, pricking and pouncing, and drawing directly with a pencil or chalk.",
      "Common stitches: running, back, stem, chain, satin, cross, feather and French knot."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe two methods of transferring a motif onto fabric.",
        "answer": "1: Tracing with carbon paper, and pricking and pouncing. 2: Fabric, thread, needle, embroidery hoop (any three)."
      },
      {
        "number": 2,
        "question": "List three materials needed for embroidery.",
        "answer": "1: Tracing with carbon paper, and pricking and pouncing. 2: Fabric, thread, needle, embroidery hoop (any three)."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t28",
    "topicNumber": 28,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Knitting (Meaning, Types, Materials, Basic Stitches)",
    "notes": [
      "Knitting makes fabric by looping yarn with two or more needles.",
      "Types: hand knitting and machine knitting.",
      "Materials and tools: yarn, knitting needles, and a tape measure.",
      "Basic stitches: knit stitch and purl stitch. Casting on starts the work."
    ],
    "theory": [
      {
        "number": 1,
        "question": "State two types of knitting.",
        "answer": "1: Hand knitting and machine knitting. 2: Knit and purl. The knit stitch pulls a loop through the previous loop from the front."
      },
      {
        "number": 2,
        "question": "Name the two basic knitting stitches and describe one of them.",
        "answer": "1: Hand knitting and machine knitting. 2: Knit and purl. The knit stitch pulls a loop through the previous loop from the front."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t29",
    "topicNumber": 29,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Crocheting (Meaning, Materials, How to Crochet)",
    "notes": [
      "Crocheting makes fabric by pulling loops through other loops using a single hook.",
      "Materials and tools: yarn or thread and a crochet hook.",
      "Basic stitches: chain stitch, single crochet and double crochet.",
      "Begin with a slip knot, make a chain, then work stitches into the chain."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe how to begin a crochet project.",
        "answer": "1: Make a slip knot, then work a chain of stitches. 2: Chain, single crochet, and double crochet."
      },
      {
        "number": 2,
        "question": "Name three basic crochet stitches.",
        "answer": "1: Make a slip knot, then work a chain of stitches. 2: Chain, single crochet, and double crochet."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t30",
    "topicNumber": 30,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "notes": [
      "Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed.",
      "Materials and tools: cotton or silk cloth, beeswax or paraffin wax, a canting (wax tool) or brush, dyes, a pot, and an iron.",
      "Steps: draw the design, apply wax to the areas to protect, dye the cloth, then remove the wax by boiling or ironing between paper towels."
    ],
    "theory": [
      {
        "number": 1,
        "question": "List three materials used in batik work.",
        "answer": "1: Cotton cloth, wax, dye, canting or brush (any three). 2: Draw the design, apply wax, dye the cloth, then remove the wax by boiling or ironing."
      },
      {
        "number": 2,
        "question": "Describe the steps for making a batik project.",
        "answer": "1: Cotton cloth, wax, dye, canting or brush (any three). 2: Draw the design, apply wax, dye the cloth, then remove the wax by boiling or ironing."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t31",
    "topicNumber": 31,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Uses and Impacts of Music",
    "notes": [
      "Uses of music: entertainment, worship, ceremonies, education, communication and therapy.",
      "Impacts of music: it affects emotions and moods, builds social unity, preserves culture, and creates jobs for musicians and related workers."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Give three uses of music in society.",
        "answer": "1: Entertainment, worship and education. 2: It affects people's emotions and builds unity."
      },
      {
        "number": 2,
        "question": "Explain two impacts of music on people.",
        "answer": "1: Entertainment, worship and education. 2: It affects people's emotions and builds unity."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t32",
    "topicNumber": 32,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "notes": [
      "Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale.",
      "Note values: semibreve (4 beats), minim (2), crotchet (1), quaver (½) and semiquaver (¼). Each note value has a matching rest.",
      "Rhythm is the pattern of long and short sounds in music. Clapping a rhythm helps learners feel and memorise it."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Write the solfa names of the first eight notes of the major scale.",
        "answer": "1: do, re, mi, fa, so, la, ti, do. 2: A crotchet lasts 1 beat and a minim lasts 2 beats."
      },
      {
        "number": 2,
        "question": "Explain the difference between a crotchet and a minim.",
        "answer": "1: do, re, mi, fa, so, la, ti, do. 2: A crotchet lasts 1 beat and a minim lasts 2 beats."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t33",
    "topicNumber": 33,
    "level": "JSS3",
    "term": 2,
    "sectionLabel": "JSS3 Second Term",
    "title": "Drama and Theatre for Rural Community Development",
    "notes": [
      "Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living.",
      "Ways drama solves community problems: it raises awareness, mobilises people for action, entertains while educating, and encourages dialogue.",
      "Roles of drama: sensitisation, conflict resolution, cultural preservation and skill development."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe two ways drama can solve problems in a rural community.",
        "answer": "1: It raises awareness of problems, and it encourages people to act together. 2: Sensitisation and conflict resolution."
      },
      {
        "number": 2,
        "question": "Explain two roles of drama in community development.",
        "answer": "1: It raises awareness of problems, and it encourages people to act together. 2: Sensitisation and conflict resolution."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t34",
    "topicNumber": 34,
    "level": "JSS3",
    "term": 3,
    "sectionLabel": "JSS3 Third Term",
    "title": "Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "notes": [
      "Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer.",
      "How drama affects society: it educates, entertains, exposes social vices, promotes unity and preserves culture.",
      "Notable Nigerian dramatists and playwrights: Hubert Ogunde (the father of modern Nigerian theatre), Wole Soyinka (Death and the King's Horseman), Ola Rotimi (The Gods Are Not to Blame), Femi Osofisan, and Zulu Sofola."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three career opportunities in drama.",
        "answer": "1: Actor, director, playwright (any three). 2: Drama educates people and exposes social vices, for example a play about corruption or a play about health."
      },
      {
        "number": 2,
        "question": "Explain how drama affects society, giving two examples.",
        "answer": "1: Actor, director, playwright (any three). 2: Drama educates people and exposes social vices, for example a play about corruption or a play about health."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t35",
    "topicNumber": 35,
    "level": "JSS3",
    "term": 3,
    "sectionLabel": "JSS3 Third Term",
    "title": "Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "notes": [
      "A choreographer is a person who creates and arranges dance movements for a performance.",
      "Processes employed to create a dance: choosing a theme, exploring movements, improvising, selecting movements, arranging them in sequence, rehearsing and refining, then performing.",
      "A dance pattern is an arrangement of dancers' movements on the floor, such as circles, lines, zigzags or formations."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Describe three processes a choreographer uses to create a dance.",
        "answer": "1: Choosing a theme, exploring and selecting movements, then rehearsing. 2: A dance pattern is an arrangement of movements on the floor, such as a circle formation."
      },
      {
        "number": 2,
        "question": "Explain what is meant by a dance pattern, and give an example.",
        "answer": "1: Choosing a theme, exploring and selecting movements, then rehearsing. 2: A dance pattern is an arrangement of movements on the floor, such as a circle formation."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t36",
    "topicNumber": 36,
    "level": "JSS3",
    "term": 3,
    "sectionLabel": "JSS3 Third Term",
    "title": "Prospects of Studying Dance in Nigeria",
    "notes": [
      "Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer.",
      "Dance also supports tourism and cultural festivals.",
      "Studying dance builds discipline, fitness, creativity and cultural knowledge."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name three career prospects in dance.",
        "answer": "1: Choreographer, dance teacher, professional dancer (any three). 2: Building discipline and fitness, and developing creativity."
      },
      {
        "number": 2,
        "question": "Explain two benefits of studying dance.",
        "answer": "1: Choreographer, dance teacher, professional dancer (any three). 2: Building discipline and fitness, and developing creativity."
      }
    ],
    "objectiveCount": 3
  },
  {
    "id": "cca-full-t37",
    "topicNumber": 37,
    "level": "JSS3",
    "term": 3,
    "sectionLabel": "JSS3 Third Term",
    "title": "Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "notes": [
      "Unity means being together and working as one, despite differences.",
      "Causes of disunity: at home (quarrels and favouritism), at school (bullying and cliques), and in society (tribalism, religious intolerance and political differences).",
      "Maintaining unity: respect for others, dialogue, cooperation, sharing and fairness.",
      "Acts of unity: group projects, community service, festivals and mutual help."
    ],
    "theory": [
      {
        "number": 1,
        "question": "Name two causes of disunity in society.",
        "answer": "1: Tribalism and religious intolerance. 2: Respecting classmates and sharing responsibilities fairly."
      },
      {
        "number": 2,
        "question": "Explain two ways to maintain unity in a school.",
        "answer": "1: Tribalism and religious intolerance. 2: Respecting classmates and sharing responsibilities fairly."
      }
    ],
    "objectiveCount": 3
  }
];

export const CCA_FULL_CBT_QUESTIONS: CBTQuestion[] = [
  {
    "id": "cca-full-t1-q1",
    "subjectId": "cca_music",
    "topic": "Introduction to Arts",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which of these is a branch of the visual arts?",
    "options": [
      "Drama",
      "Painting",
      "Music",
      "Dance"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 First Term CCA key: Option B (Painting). Art is the creative expression of ideas, feelings and skills through a medium such as paint, sound, movement or words.",
    "syllabusReference": "CCA JSS1 First Term — Topic 1: Introduction to Arts",
    "hint": "Art is the creative expression of ideas, feelings and skills through a medium such as paint, sound, movement or words."
  },
  {
    "id": "cca-full-t1-q2",
    "subjectId": "cca_music",
    "topic": "Introduction to Arts",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The Nok culture is known for its:",
    "options": [
      "bronze castings",
      "terracotta sculptures",
      "cave paintings",
      "textiles"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 First Term CCA key: Option B (terracotta sculptures). Art is the creative expression of ideas, feelings and skills through a medium such as paint, sound, movement or words.",
    "syllabusReference": "CCA JSS1 First Term — Topic 1: Introduction to Arts",
    "hint": "Art is the creative expression of ideas, feelings and skills through a medium such as paint, sound, movement or words."
  },
  {
    "id": "cca-full-t2-q1",
    "subjectId": "cca_music",
    "topic": "Crafts (Meaning, Types, Materials, Tools, Locations in Nigeria)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Weaving is classified as:",
    "options": [
      "a fine art",
      "a craft",
      "drama",
      "music"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 First Term CCA key: Option B (a craft). A craft is a skilled activity that makes useful or decorative objects by hand.",
    "syllabusReference": "CCA JSS1 First Term — Topic 2: Crafts (Meaning, Types, Materials, Tools, Locations in Nigeria)",
    "hint": "A craft is a skilled activity that makes useful or decorative objects by hand."
  },
  {
    "id": "cca-full-t2-q2",
    "subjectId": "cca_music",
    "topic": "Crafts (Meaning, Types, Materials, Tools, Locations in Nigeria)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Aso-oke weaving is associated mainly with which town?",
    "options": [
      "Iseyin",
      "Aba",
      "Kano",
      "Onitsha"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 First Term CCA key: Option A (Iseyin). A craft is a skilled activity that makes useful or decorative objects by hand.",
    "syllabusReference": "CCA JSS1 First Term — Topic 2: Crafts (Meaning, Types, Materials, Tools, Locations in Nigeria)",
    "hint": "A craft is a skilled activity that makes useful or decorative objects by hand."
  },
  {
    "id": "cca-full-t3-q1",
    "subjectId": "cca_music",
    "topic": "Tie and Dye (Meaning, Methods of Tying)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Tie and dye is a method of:",
    "options": [
      "painting",
      "resist dyeing",
      "carving",
      "weaving"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 First Term CCA key: Option B (resist dyeing). Tie and dye is a resist method. Parts of the cloth are tied, folded or stitched before dyeing, so those parts stay undyed.",
    "syllabusReference": "CCA JSS1 First Term — Topic 3: Tie and Dye (Meaning, Methods of Tying)",
    "hint": "Tie and dye is a resist method. Parts of the cloth are tied, folded or stitched before dyeing, so those parts stay undyed."
  },
  {
    "id": "cca-full-t3-q2",
    "subjectId": "cca_music",
    "topic": "Tie and Dye (Meaning, Methods of Tying)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The Yoruba resist-dyed cloth known as adire is produced mainly in:",
    "options": [
      "Abeokuta",
      "Enugu",
      "Jos",
      "Kaduna"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 First Term CCA key: Option A (Abeokuta). Tie and dye is a resist method. Parts of the cloth are tied, folded or stitched before dyeing, so those parts stay undyed.",
    "syllabusReference": "CCA JSS1 First Term — Topic 3: Tie and Dye (Meaning, Methods of Tying)",
    "hint": "Tie and dye is a resist method. Parts of the cloth are tied, folded or stitched before dyeing, so those parts stay undyed."
  },
  {
    "id": "cca-full-t4-q1",
    "subjectId": "cca_music",
    "topic": "Paper Craft (Meaning, Folding Methods, Production, Uses)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Origami is an art of paper folding that originated in:",
    "options": [
      "China",
      "Japan",
      "India",
      "Egypt"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 First Term CCA key: Option B (Japan). Paper craft is making objects from paper by folding, cutting, tearing and pasting.",
    "syllabusReference": "CCA JSS1 First Term — Topic 4: Paper Craft (Meaning, Folding Methods, Production, Uses)",
    "hint": "Paper craft is making objects from paper by folding, cutting, tearing and pasting."
  },
  {
    "id": "cca-full-t4-q2",
    "subjectId": "cca_music",
    "topic": "Paper Craft (Meaning, Folding Methods, Production, Uses)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A fold where the paper is folded toward the viewer is called a:",
    "options": [
      "mountain fold",
      "valley fold",
      "pleat",
      "crease"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 First Term CCA key: Option A (mountain fold). Paper craft is making objects from paper by folding, cutting, tearing and pasting.",
    "syllabusReference": "CCA JSS1 First Term — Topic 4: Paper Craft (Meaning, Folding Methods, Production, Uses)",
    "hint": "Paper craft is making objects from paper by folding, cutting, tearing and pasting."
  },
  {
    "id": "cca-full-t5-q1",
    "subjectId": "cca_music",
    "topic": "Collage (Meaning, Materials and Tools, Production, Uses)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A collage is made mainly by:",
    "options": [
      "painting",
      "pasting different materials",
      "carving",
      "sewing"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Second Term CCA key: Option B (pasting different materials). A collage is an artwork made by gluing different materials, such as paper, fabric, photographs and dried leaves, onto a surface.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 5: Collage (Meaning, Materials and Tools, Production, Uses)",
    "hint": "A collage is an artwork made by gluing different materials, such as paper, fabric, photographs and dried leaves, onto a surface."
  },
  {
    "id": "cca-full-t5-q2",
    "subjectId": "cca_music",
    "topic": "Collage (Meaning, Materials and Tools, Production, Uses)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which tool is most needed for making a collage?",
    "options": [
      "hammer",
      "scissors",
      "chisel",
      "loom"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Second Term CCA key: Option B (scissors). A collage is an artwork made by gluing different materials, such as paper, fabric, photographs and dried leaves, onto a surface.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 5: Collage (Meaning, Materials and Tools, Production, Uses)",
    "hint": "A collage is an artwork made by gluing different materials, such as paper, fabric, photographs and dried leaves, onto a surface."
  },
  {
    "id": "cca-full-t6-q1",
    "subjectId": "cca_music",
    "topic": "Mosaic (Meaning, Materials and Tools, Production, Uses)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A mosaic is made by arranging:",
    "options": [
      "large sheets of paper",
      "small pieces of coloured materials",
      "wooden blocks",
      "clay coils"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Second Term CCA key: Option B (small pieces of coloured materials). A mosaic is a picture or pattern made by arranging small pieces of coloured tile, glass or stone and fixing them with adhesive.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 6: Mosaic (Meaning, Materials and Tools, Production, Uses)",
    "hint": "A mosaic is a picture or pattern made by arranging small pieces of coloured tile, glass or stone and fixing them with adhesive."
  },
  {
    "id": "cca-full-t6-q2",
    "subjectId": "cca_music",
    "topic": "Mosaic (Meaning, Materials and Tools, Production, Uses)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The material used to fill the gaps between mosaic pieces is:",
    "options": [
      "grout",
      "paint",
      "wax",
      "dye"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Second Term CCA key: Option A (grout). A mosaic is a picture or pattern made by arranging small pieces of coloured tile, glass or stone and fixing them with adhesive.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 6: Mosaic (Meaning, Materials and Tools, Production, Uses)",
    "hint": "A mosaic is a picture or pattern made by arranging small pieces of coloured tile, glass or stone and fixing them with adhesive."
  },
  {
    "id": "cca-full-t7-q1",
    "subjectId": "cca_music",
    "topic": "Modelling with Papier-mâché (Meaning, Materials, Techniques, Safety)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The main ingredients of papier-mâché are:",
    "options": [
      "cement and sand",
      "paper strips and paste",
      "clay and water",
      "wood and glue"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Second Term CCA key: Option B (paper strips and paste). Papier-mâché is a modelling technique in which paper strips soaked in paste are layered over a mould or frame, then dried and painted.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 7: Modelling with Papier-mâché (Meaning, Materials, Techniques, Safety)",
    "hint": "Papier-mâché is a modelling technique in which paper strips soaked in paste are layered over a mould or frame, then dried and painted."
  },
  {
    "id": "cca-full-t7-q2",
    "subjectId": "cca_music",
    "topic": "Modelling with Papier-mâché (Meaning, Materials, Techniques, Safety)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is a safety measure when making papier-mâché?",
    "options": [
      "Eating the paste to test it",
      "Working in a ventilated area",
      "Using a sharp knife without care",
      "Leaving wet models in sunlight to rot"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Second Term CCA key: Option B (Working in a ventilated area). Papier-mâché is a modelling technique in which paper strips soaked in paste are layered over a mould or frame, then dried and painted.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 7: Modelling with Papier-mâché (Meaning, Materials, Techniques, Safety)",
    "hint": "Papier-mâché is a modelling technique in which paper strips soaked in paste are layered over a mould or frame, then dried and painted."
  },
  {
    "id": "cca-full-t8-q1",
    "subjectId": "cca_music",
    "topic": "Bead Work (Production of Beads, Beads in Jewellery, Uses as Creative Objects)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Beads are commonly made from:",
    "options": [
      "glass",
      "iron",
      "rubber",
      "sugar"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Second Term CCA key: Option A (glass). Bead work is the art of making decorative items by threading or sewing beads.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 8: Bead Work (Production of Beads, Beads in Jewellery, Uses as Creative Objects)",
    "hint": "Bead work is the art of making decorative items by threading or sewing beads."
  },
  {
    "id": "cca-full-t8-q2",
    "subjectId": "cca_music",
    "topic": "Bead Work (Production of Beads, Beads in Jewellery, Uses as Creative Objects)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Bead work is used mainly to make:",
    "options": [
      "jewellery and decorative items",
      "bridges",
      "roads",
      "machines"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Second Term CCA key: Option A (jewellery and decorative items). Bead work is the art of making decorative items by threading or sewing beads.",
    "syllabusReference": "CCA JSS1 Second Term — Topic 8: Bead Work (Production of Beads, Beads in Jewellery, Uses as Creative Objects)",
    "hint": "Bead work is the art of making decorative items by threading or sewing beads."
  },
  {
    "id": "cca-full-t9-q1",
    "subjectId": "cca_music",
    "topic": "Music Theory and Ear Training",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "How many letters are in the musical alphabet?",
    "options": [
      "5",
      "7",
      "8",
      "12"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Music & Drama CCA key: Option B (7). Music is organised in notes arranged on a staff of five lines.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 9: Music Theory and Ear Training",
    "hint": "Music is organised in notes arranged on a staff of five lines."
  },
  {
    "id": "cca-full-t9-q2",
    "subjectId": "cca_music",
    "topic": "Music Theory and Ear Training",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A staff has how many lines?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Music & Drama CCA key: Option C (5). Music is organised in notes arranged on a staff of five lines.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 9: Music Theory and Ear Training",
    "hint": "Music is organised in notes arranged on a staff of five lines."
  },
  {
    "id": "cca-full-t10-q1",
    "subjectId": "cca_music",
    "topic": "Rudiments of Music and Playing Instruments (Clef, Staves, Note Values)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which note value lasts for 2 beats?",
    "options": [
      "Crotchet",
      "Minim",
      "Quaver",
      "Semiquaver"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Music & Drama CCA key: Option B (Minim). The treble clef (G clef) is used for higher notes. The bass clef (F clef) is used for lower notes.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 10: Rudiments of Music and Playing Instruments (Clef, Staves, Note Values)",
    "hint": "The treble clef (G clef) is used for higher notes. The bass clef (F clef) is used for lower notes."
  },
  {
    "id": "cca-full-t10-q2",
    "subjectId": "cca_music",
    "topic": "Rudiments of Music and Playing Instruments (Clef, Staves, Note Values)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The clef used for higher notes is the:",
    "options": [
      "bass clef",
      "alto clef",
      "treble clef",
      "tenor clef"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS1 Music & Drama CCA key: Option C (treble clef). The treble clef (G clef) is used for higher notes. The bass clef (F clef) is used for lower notes.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 10: Rudiments of Music and Playing Instruments (Clef, Staves, Note Values)",
    "hint": "The treble clef (G clef) is used for higher notes. The bass clef (F clef) is used for lower notes."
  },
  {
    "id": "cca-full-t11-q1",
    "subjectId": "cca_music",
    "topic": "Recorder and Uses of Music",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The C major scale is:",
    "options": [
      "C D E F G A B C",
      "C E G B C D F A",
      "C D# E F G A B C",
      "C F G A B C D E"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Music & Drama CCA key: Option A (C D E F G A B C). A major scale has eight notes with a specific pattern of whole steps and half steps. The C major scale is C D E F G A B C and uses no sharps or flats.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 11: Recorder and Uses of Music",
    "hint": "A major scale has eight notes with a specific pattern of whole steps and half steps. The C major scale is C D E F G A B C and uses no sharps or flats."
  },
  {
    "id": "cca-full-t11-q2",
    "subjectId": "cca_music",
    "topic": "Recorder and Uses of Music",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Music is used at religious services for:",
    "options": [
      "worship",
      "mining",
      "farming",
      "building"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Music & Drama CCA key: Option A (worship). A major scale has eight notes with a specific pattern of whole steps and half steps. The C major scale is C D E F G A B C and uses no sharps or flats.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 11: Recorder and Uses of Music",
    "hint": "A major scale has eight notes with a specific pattern of whole steps and half steps. The C major scale is C D E F G A B C and uses no sharps or flats."
  },
  {
    "id": "cca-full-t12-q1",
    "subjectId": "cca_music",
    "topic": "Drama and Theatre (Definition, Origin, People, Functions)",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Drama is best described as:",
    "options": [
      "a performance that tells a story through actors",
      "a painting of a landscape",
      "a type of food",
      "a machine"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Music & Drama CCA key: Option A (a performance that tells a story through actors). Drama is a performance in which actors tell a story. Theatre is the place or form where drama is performed.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 12: Drama and Theatre (Definition, Origin, People, Functions)",
    "hint": "Drama is a performance in which actors tell a story. Theatre is the place or form where drama is performed."
  },
  {
    "id": "cca-full-t12-q2",
    "subjectId": "cca_music",
    "topic": "Drama and Theatre (Definition, Origin, People, Functions)",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The person who leads rehearsals and interprets the script is the:",
    "options": [
      "playwright",
      "director",
      "designer",
      "audience"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS1 Music & Drama CCA key: Option B (director). Drama is a performance in which actors tell a story. Theatre is the place or form where drama is performed.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 12: Drama and Theatre (Definition, Origin, People, Functions)",
    "hint": "Drama is a performance in which actors tell a story. Theatre is the place or form where drama is performed."
  },
  {
    "id": "cca-full-t13-q1",
    "subjectId": "cca_music",
    "topic": "Elements and Playwriting; The Director",
    "difficulty": "Easy",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The written text of a play is called:",
    "options": [
      "a script",
      "a canvas",
      "a score",
      "a sketch"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Music & Drama CCA key: Option A (a script). Elements of drama: plot, character, dialogue, setting, theme and spectacle.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 13: Elements and Playwriting; The Director",
    "hint": "Elements of drama: plot, character, dialogue, setting, theme and spectacle."
  },
  {
    "id": "cca-full-t13-q2",
    "subjectId": "cca_music",
    "topic": "Elements and Playwriting; The Director",
    "difficulty": "Easy",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which element of drama is the sequence of events?",
    "options": [
      "plot",
      "setting",
      "theme",
      "costume"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS1 Music & Drama CCA key: Option A (plot). Elements of drama: plot, character, dialogue, setting, theme and spectacle.",
    "syllabusReference": "CCA JSS1 Music & Drama — Topic 13: Elements and Playwriting; The Director",
    "hint": "Elements of drama: plot, character, dialogue, setting, theme and spectacle."
  },
  {
    "id": "cca-full-t14-q1",
    "subjectId": "cca_music",
    "topic": "Elements of Design/Art",
    "difficulty": "Medium",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which is NOT an element of design?",
    "options": [
      "line",
      "colour",
      "tempo",
      "texture"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS2 First Term CCA key: Option C (tempo). The elements of design are the basic building blocks of an artwork: line, shape, colour, texture, space, form and value.",
    "syllabusReference": "CCA JSS2 First Term — Topic 14: Elements of Design/Art",
    "hint": "The elements of design are the basic building blocks of an artwork: line, shape, colour, texture, space, form and value."
  },
  {
    "id": "cca-full-t14-q2",
    "subjectId": "cca_music",
    "topic": "Elements of Design/Art",
    "difficulty": "Medium",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The lightness or darkness of a colour is called its:",
    "options": [
      "value",
      "hue",
      "form",
      "texture"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS2 First Term CCA key: Option A (value). The elements of design are the basic building blocks of an artwork: line, shape, colour, texture, space, form and value.",
    "syllabusReference": "CCA JSS2 First Term — Topic 14: Elements of Design/Art",
    "hint": "The elements of design are the basic building blocks of an artwork: line, shape, colour, texture, space, form and value."
  },
  {
    "id": "cca-full-t15-q1",
    "subjectId": "cca_music",
    "topic": "Principles of Design/Art",
    "difficulty": "Medium",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which principle of design means repeated patterns that create movement?",
    "options": [
      "balance",
      "rhythm",
      "contrast",
      "harmony"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS2 First Term CCA key: Option B (rhythm). The principles of design explain how elements are arranged. The main ones are balance, contrast, harmony, rhythm, proportion and unity.",
    "syllabusReference": "CCA JSS2 First Term — Topic 15: Principles of Design/Art",
    "hint": "The principles of design explain how elements are arranged. The main ones are balance, contrast, harmony, rhythm, proportion and unity."
  },
  {
    "id": "cca-full-t15-q2",
    "subjectId": "cca_music",
    "topic": "Principles of Design/Art",
    "difficulty": "Medium",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "An arrangement where both sides of an artwork look equal in weight shows:",
    "options": [
      "balance",
      "contrast",
      "rhythm",
      "space"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS2 First Term CCA key: Option A (balance). The principles of design explain how elements are arranged. The main ones are balance, contrast, harmony, rhythm, proportion and unity.",
    "syllabusReference": "CCA JSS2 First Term — Topic 15: Principles of Design/Art",
    "hint": "The principles of design explain how elements are arranged. The main ones are balance, contrast, harmony, rhythm, proportion and unity."
  },
  {
    "id": "cca-full-t16-q1",
    "subjectId": "cca_music",
    "topic": "Crafts: Materials, Tools and Equipment",
    "difficulty": "Medium",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which tool is used in wood carving?",
    "options": [
      "loom",
      "chisel",
      "mould",
      "needle"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS2 First Term CCA key: Option B (chisel). Crafts are made from materials such as clay, wood, cane, cloth, leather and beads.",
    "syllabusReference": "CCA JSS2 First Term — Topic 16: Crafts: Materials, Tools and Equipment",
    "hint": "Crafts are made from materials such as clay, wood, cane, cloth, leather and beads."
  },
  {
    "id": "cca-full-t16-q2",
    "subjectId": "cca_music",
    "topic": "Crafts: Materials, Tools and Equipment",
    "difficulty": "Medium",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Bronze casting is famously associated with which Nigerian city?",
    "options": [
      "Benin City",
      "Kano",
      "Iseyin",
      "Abuja"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS2 First Term CCA key: Option A (Benin City). Crafts are made from materials such as clay, wood, cane, cloth, leather and beads.",
    "syllabusReference": "CCA JSS2 First Term — Topic 16: Crafts: Materials, Tools and Equipment",
    "hint": "Crafts are made from materials such as clay, wood, cane, cloth, leather and beads."
  },
  {
    "id": "cca-full-t17-q1",
    "subjectId": "cca_music",
    "topic": "The Study of Colours (Parts 1 to 3)",
    "difficulty": "Medium",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which set contains only primary colours?",
    "options": [
      "red, green, blue",
      "red, yellow, blue",
      "orange, green, violet",
      "yellow, orange, red"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS2 First Term CCA key: Option B (red, yellow, blue). Primary colours are red, yellow and blue. Secondary colours are orange, green and violet, made by mixing two primaries. Tertiary colours are made by mixing a primary and a secondary.",
    "syllabusReference": "CCA JSS2 First Term — Topic 17: The Study of Colours (Parts 1 to 3)",
    "hint": "Primary colours are red, yellow and blue. Secondary colours are orange, green and violet, made by mixing two primaries. Tertiary colours are made by mixing a primary and a secondary."
  },
  {
    "id": "cca-full-t17-q2",
    "subjectId": "cca_music",
    "topic": "The Study of Colours (Parts 1 to 3)",
    "difficulty": "Medium",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which colour is a secondary colour?",
    "options": [
      "red",
      "yellow",
      "orange",
      "blue"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS2 First Term CCA key: Option C (orange). Primary colours are red, yellow and blue. Secondary colours are orange, green and violet, made by mixing two primaries. Tertiary colours are made by mixing a primary and a secondary.",
    "syllabusReference": "CCA JSS2 First Term — Topic 17: The Study of Colours (Parts 1 to 3)",
    "hint": "Primary colours are red, yellow and blue. Secondary colours are orange, green and violet, made by mixing two primaries. Tertiary colours are made by mixing a primary and a secondary."
  },
  {
    "id": "cca-full-t18-q1",
    "subjectId": "cca_music",
    "topic": "Colour Application in Crafts",
    "difficulty": "Medium",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Colour is applied to crafts mainly to:",
    "options": [
      "make them heavier",
      "make them attractive and meaningful",
      "remove their shapes",
      "reduce their size"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS2 First Term CCA key: Option B (make them attractive and meaningful). Colour is applied to crafts to make them attractive, to identify them, to show meaning, and to make products sell better.",
    "syllabusReference": "CCA JSS2 First Term — Topic 18: Colour Application in Crafts",
    "hint": "Colour is applied to crafts to make them attractive, to identify them, to show meaning, and to make products sell better."
  },
  {
    "id": "cca-full-t18-q2",
    "subjectId": "cca_music",
    "topic": "Colour Application in Crafts",
    "difficulty": "Medium",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Pottery is often coloured using:",
    "options": [
      "glaze",
      "water only",
      "sand",
      "charcoal dust only"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS2 First Term CCA key: Option A (glaze). Colour is applied to crafts to make them attractive, to identify them, to show meaning, and to make products sell better.",
    "syllabusReference": "CCA JSS2 First Term — Topic 18: Colour Application in Crafts",
    "hint": "Colour is applied to crafts to make them attractive, to identify them, to show meaning, and to make products sell better."
  },
  {
    "id": "cca-full-t19-q1",
    "subjectId": "cca_music",
    "topic": "Drawing (Types, Media, Shading Techniques, Purpose)",
    "difficulty": "Medium",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Shading with dots is called:",
    "options": [
      "hatching",
      "stippling",
      "blending",
      "cross-hatching"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS2 First Term CCA key: Option B (stippling). Types of drawing: sketching, figure drawing, still life, landscape, perspective and technical drawing.",
    "syllabusReference": "CCA JSS2 First Term — Topic 19: Drawing (Types, Media, Shading Techniques, Purpose)",
    "hint": "Types of drawing: sketching, figure drawing, still life, landscape, perspective and technical drawing."
  },
  {
    "id": "cca-full-t19-q2",
    "subjectId": "cca_music",
    "topic": "Drawing (Types, Media, Shading Techniques, Purpose)",
    "difficulty": "Medium",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The drawing that shows a bowl of fruit is called:",
    "options": [
      "landscape",
      "still life",
      "figure drawing",
      "technical drawing"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS2 First Term CCA key: Option B (still life). Types of drawing: sketching, figure drawing, still life, landscape, perspective and technical drawing.",
    "syllabusReference": "CCA JSS2 First Term — Topic 19: Drawing (Types, Media, Shading Techniques, Purpose)",
    "hint": "Types of drawing: sketching, figure drawing, still life, landscape, perspective and technical drawing."
  },
  {
    "id": "cca-full-t20-q1",
    "subjectId": "cca_music",
    "topic": "Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Uli body art is traditionally associated with which ethnic group?",
    "options": [
      "Yoruba",
      "Hausa",
      "Igbo",
      "Tiv"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 First Term CCA key: Option C (Igbo). Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting.",
    "syllabusReference": "CCA JSS3 First Term — Topic 20: Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "hint": "Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting."
  },
  {
    "id": "cca-full-t20-q2",
    "subjectId": "cca_music",
    "topic": "Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which function of traditional art involves use in worship?",
    "options": [
      "religious",
      "economic",
      "educational",
      "decorative"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (religious). Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting.",
    "syllabusReference": "CCA JSS3 First Term — Topic 20: Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "hint": "Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting."
  },
  {
    "id": "cca-full-t20-q3",
    "subjectId": "cca_music",
    "topic": "Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which of these is NOT a reason for preserving traditional arts?",
    "options": [
      "cultural identity",
      "income generation",
      "skill transfer",
      "causing pollution"
    ],
    "correctIndex": 3,
    "explanation": "Official JSS3 First Term CCA key: Option D (causing pollution). Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting.",
    "syllabusReference": "CCA JSS3 First Term — Topic 20: Nigerian Traditional Arts (Types, Features, Functions, Preservation)",
    "hint": "Traditional arts are the artistic practices passed down through generations, such as carving, pottery, weaving, bead-making, body art, and mural painting."
  },
  {
    "id": "cca-full-t21-q1",
    "subjectId": "cca_music",
    "topic": "Contemporary Nigerian Arts and Artists",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Bruce Onobrakpeya is best known for:",
    "options": [
      "printmaking",
      "pottery",
      "dance",
      "music"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (printmaking). Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire).",
    "syllabusReference": "CCA JSS3 First Term — Topic 21: Contemporary Nigerian Arts and Artists",
    "hint": "Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire)."
  },
  {
    "id": "cca-full-t21-q2",
    "subjectId": "cca_music",
    "topic": "Contemporary Nigerian Arts and Artists",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is a way to generate income from contemporary artworks?",
    "options": [
      "selling paintings",
      "burning artworks",
      "hiding artworks",
      "giving everything away"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (selling paintings). Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire).",
    "syllabusReference": "CCA JSS3 First Term — Topic 21: Contemporary Nigerian Arts and Artists",
    "hint": "Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire)."
  },
  {
    "id": "cca-full-t21-q3",
    "subjectId": "cca_music",
    "topic": "Contemporary Nigerian Arts and Artists",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Nike Okundaye is associated mainly with:",
    "options": [
      "textiles and adire",
      "bronze casting",
      "pottery",
      "drama"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (textiles and adire). Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire).",
    "syllabusReference": "CCA JSS3 First Term — Topic 21: Contemporary Nigerian Arts and Artists",
    "hint": "Contemporary Nigerian artists work in modern styles and media. Examples include Ben Enwonwu (sculpture and painting), Bruce Onobrakpeya (printmaking), Yusuf Grillo (painting), and Nike Okundaye (textiles and adire)."
  },
  {
    "id": "cca-full-t22-q1",
    "subjectId": "cca_music",
    "topic": "Meaning and Use of Motifs and Patterns (Parts 1 and 2)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A repeated design unit used to decorate a surface is called a:",
    "options": [
      "motif",
      "colour",
      "texture",
      "form"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (motif). A motif is a single design unit or symbol. A pattern is a motif repeated in an organised way.",
    "syllabusReference": "CCA JSS3 First Term — Topic 22: Meaning and Use of Motifs and Patterns (Parts 1 and 2)",
    "hint": "A motif is a single design unit or symbol. A pattern is a motif repeated in an organised way."
  },
  {
    "id": "cca-full-t22-q2",
    "subjectId": "cca_music",
    "topic": "Meaning and Use of Motifs and Patterns (Parts 1 and 2)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A motif created from a leaf shape is an example of a motif created from:",
    "options": [
      "nature",
      "imagination",
      "machines",
      "weather"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (nature). A motif is a single design unit or symbol. A pattern is a motif repeated in an organised way.",
    "syllabusReference": "CCA JSS3 First Term — Topic 22: Meaning and Use of Motifs and Patterns (Parts 1 and 2)",
    "hint": "A motif is a single design unit or symbol. A pattern is a motif repeated in an organised way."
  },
  {
    "id": "cca-full-t23-q1",
    "subjectId": "cca_music",
    "topic": "Exhibition and Display Techniques",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which is a display technique?",
    "options": [
      "hanging on a wall",
      "cooking food",
      "singing a song",
      "writing a letter"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (hanging on a wall). Preparing artworks: clean them, frame or mount them, and label them clearly.",
    "syllabusReference": "CCA JSS3 First Term — Topic 23: Exhibition and Display Techniques",
    "hint": "Preparing artworks: clean them, frame or mount them, and label them clearly."
  },
  {
    "id": "cca-full-t23-q2",
    "subjectId": "cca_music",
    "topic": "Exhibition and Display Techniques",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Artworks are grouped by medium or theme in order to:",
    "options": [
      "confuse visitors",
      "make organisation easier",
      "increase weight",
      "hide them"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 First Term CCA key: Option B (make organisation easier). Preparing artworks: clean them, frame or mount them, and label them clearly.",
    "syllabusReference": "CCA JSS3 First Term — Topic 23: Exhibition and Display Techniques",
    "hint": "Preparing artworks: clean them, frame or mount them, and label them clearly."
  },
  {
    "id": "cca-full-t23-q3",
    "subjectId": "cca_music",
    "topic": "Exhibition and Display Techniques",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Direct sunlight should be avoided in exhibitions because it can:",
    "options": [
      "make the room cooler",
      "damage the artworks",
      "improve colours",
      "lengthen the day"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 First Term CCA key: Option B (damage the artworks). Preparing artworks: clean them, frame or mount them, and label them clearly.",
    "syllabusReference": "CCA JSS3 First Term — Topic 23: Exhibition and Display Techniques",
    "hint": "Preparing artworks: clean them, frame or mount them, and label them clearly."
  },
  {
    "id": "cca-full-t24-q1",
    "subjectId": "cca_music",
    "topic": "Lettering (Meaning, Types, Construction, Stages)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Lettering is best described as:",
    "options": [
      "the art of drawing or designing letters",
      "the art of cooking",
      "the art of singing",
      "the art of sewing"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (the art of drawing or designing letters). Lettering is the art of drawing or designing letters and words.",
    "syllabusReference": "CCA JSS3 First Term — Topic 24: Lettering (Meaning, Types, Construction, Stages)",
    "hint": "Lettering is the art of drawing or designing letters and words."
  },
  {
    "id": "cca-full-t24-q2",
    "subjectId": "cca_music",
    "topic": "Lettering (Meaning, Types, Construction, Stages)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A lettering style without decorative strokes at the ends of letters is called:",
    "options": [
      "script",
      "roman",
      "sans serif",
      "gothic"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 First Term CCA key: Option C (sans serif). Lettering is the art of drawing or designing letters and words.",
    "syllabusReference": "CCA JSS3 First Term — Topic 24: Lettering (Meaning, Types, Construction, Stages)",
    "hint": "Lettering is the art of drawing or designing letters and words."
  },
  {
    "id": "cca-full-t24-q3",
    "subjectId": "cca_music",
    "topic": "Lettering (Meaning, Types, Construction, Stages)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is the first stage in constructing letters?",
    "options": [
      "inking",
      "planning the layout",
      "finishing",
      "polishing"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 First Term CCA key: Option B (planning the layout). Lettering is the art of drawing or designing letters and words.",
    "syllabusReference": "CCA JSS3 First Term — Topic 24: Lettering (Meaning, Types, Construction, Stages)",
    "hint": "Lettering is the art of drawing or designing letters and words."
  },
  {
    "id": "cca-full-t25-q1",
    "subjectId": "cca_music",
    "topic": "Package Design (Meaning, Functions, Processes)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "The main function of package design is to:",
    "options": [
      "protect the product and attract buyers",
      "make the product heavier",
      "hide the product",
      "reduce the cost of transport only"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (protect the product and attract buyers). Package design is the creation of the outer container or wrapping of a product.",
    "syllabusReference": "CCA JSS3 First Term — Topic 25: Package Design (Meaning, Functions, Processes)",
    "hint": "Package design is the creation of the outer container or wrapping of a product."
  },
  {
    "id": "cca-full-t25-q2",
    "subjectId": "cca_music",
    "topic": "Package Design (Meaning, Functions, Processes)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is a process in package design?",
    "options": [
      "research",
      "cooking",
      "dancing",
      "singing"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (research). Package design is the creation of the outer container or wrapping of a product.",
    "syllabusReference": "CCA JSS3 First Term — Topic 25: Package Design (Meaning, Functions, Processes)",
    "hint": "Package design is the creation of the outer container or wrapping of a product."
  },
  {
    "id": "cca-full-t25-q3",
    "subjectId": "cca_music",
    "topic": "Package Design (Meaning, Functions, Processes)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Package design gives buyers:",
    "options": [
      "information about the product",
      "a wrong idea about the product",
      "a reason to avoid the product",
      "nothing at all"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (information about the product). Package design is the creation of the outer container or wrapping of a product.",
    "syllabusReference": "CCA JSS3 First Term — Topic 25: Package Design (Meaning, Functions, Processes)",
    "hint": "Package design is the creation of the outer container or wrapping of a product."
  },
  {
    "id": "cca-full-t26-q1",
    "subjectId": "cca_music",
    "topic": "Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which is a source of funding for an art business?",
    "options": [
      "personal savings",
      "breaking artworks",
      "giving away artworks",
      "hiding money"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (personal savings). Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship.",
    "syllabusReference": "CCA JSS3 First Term — Topic 26: Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "hint": "Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship."
  },
  {
    "id": "cca-full-t26-q2",
    "subjectId": "cca_music",
    "topic": "Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which factor is NOT normally considered when pricing an artwork?",
    "options": [
      "cost of materials",
      "labour",
      "the artist's favourite food",
      "overheads"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 First Term CCA key: Option C (the artist's favourite food). Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship.",
    "syllabusReference": "CCA JSS3 First Term — Topic 26: Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "hint": "Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship."
  },
  {
    "id": "cca-full-t26-q3",
    "subjectId": "cca_music",
    "topic": "Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is an outlet for marketing art products?",
    "options": [
      "art galleries",
      "dental clinics",
      "farms",
      "bus parks"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 First Term CCA key: Option A (art galleries). Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship.",
    "syllabusReference": "CCA JSS3 First Term — Topic 26: Marketing of Artworks (Sources of Funding, Outlets, Ways of Marketing, Pricing)",
    "hint": "Sources of funding: personal savings, loans, cooperative societies, grants and sponsorship."
  },
  {
    "id": "cca-full-t27-q1",
    "subjectId": "cca_music",
    "topic": "Introduction to Embroidery (Parts 1 and 2)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Embroidery is the art of:",
    "options": [
      "decorating fabric with stitches",
      "carving wood",
      "moulding clay",
      "painting walls"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (decorating fabric with stitches). Embroidery is the art of decorating fabric by stitching threads into it with a needle.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 27: Introduction to Embroidery (Parts 1 and 2)",
    "hint": "Embroidery is the art of decorating fabric by stitching threads into it with a needle."
  },
  {
    "id": "cca-full-t27-q2",
    "subjectId": "cca_music",
    "topic": "Introduction to Embroidery (Parts 1 and 2)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which stitch is used to outline a design?",
    "options": [
      "stem stitch",
      "satin stitch",
      "chain stitch",
      "French knot"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (stem stitch). Embroidery is the art of decorating fabric by stitching threads into it with a needle.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 27: Introduction to Embroidery (Parts 1 and 2)",
    "hint": "Embroidery is the art of decorating fabric by stitching threads into it with a needle."
  },
  {
    "id": "cca-full-t27-q3",
    "subjectId": "cca_music",
    "topic": "Introduction to Embroidery (Parts 1 and 2)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A method of transferring a motif onto fabric is:",
    "options": [
      "pricking and pouncing",
      "cooking",
      "washing",
      "ironing only"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (pricking and pouncing). Embroidery is the art of decorating fabric by stitching threads into it with a needle.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 27: Introduction to Embroidery (Parts 1 and 2)",
    "hint": "Embroidery is the art of decorating fabric by stitching threads into it with a needle."
  },
  {
    "id": "cca-full-t28-q1",
    "subjectId": "cca_music",
    "topic": "Knitting (Meaning, Types, Materials, Basic Stitches)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Knitting makes fabric by:",
    "options": [
      "looping yarn with needles",
      "weaving on a loom",
      "gluing paper",
      "burning cloth"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (looping yarn with needles). Knitting makes fabric by looping yarn with two or more needles.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 28: Knitting (Meaning, Types, Materials, Basic Stitches)",
    "hint": "Knitting makes fabric by looping yarn with two or more needles."
  },
  {
    "id": "cca-full-t28-q2",
    "subjectId": "cca_music",
    "topic": "Knitting (Meaning, Types, Materials, Basic Stitches)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The two basic knitting stitches are:",
    "options": [
      "knit and purl",
      "chain and single",
      "back and stem",
      "running and satin"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (knit and purl). Knitting makes fabric by looping yarn with two or more needles.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 28: Knitting (Meaning, Types, Materials, Basic Stitches)",
    "hint": "Knitting makes fabric by looping yarn with two or more needles."
  },
  {
    "id": "cca-full-t28-q3",
    "subjectId": "cca_music",
    "topic": "Knitting (Meaning, Types, Materials, Basic Stitches)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Knitting needles are used to:",
    "options": [
      "cut fabric",
      "loop and hold yarn",
      "mould clay",
      "apply dye"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Second Term CCA key: Option B (loop and hold yarn). Knitting makes fabric by looping yarn with two or more needles.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 28: Knitting (Meaning, Types, Materials, Basic Stitches)",
    "hint": "Knitting makes fabric by looping yarn with two or more needles."
  },
  {
    "id": "cca-full-t29-q1",
    "subjectId": "cca_music",
    "topic": "Crocheting (Meaning, Materials, How to Crochet)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Crocheting uses a single:",
    "options": [
      "needle",
      "hook",
      "loom",
      "brush"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Second Term CCA key: Option B (hook). Crocheting makes fabric by pulling loops through other loops using a single hook.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 29: Crocheting (Meaning, Materials, How to Crochet)",
    "hint": "Crocheting makes fabric by pulling loops through other loops using a single hook."
  },
  {
    "id": "cca-full-t29-q2",
    "subjectId": "cca_music",
    "topic": "Crocheting (Meaning, Materials, How to Crochet)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The first stitch made in crocheting is usually the:",
    "options": [
      "chain stitch",
      "purl stitch",
      "satin stitch",
      "cross stitch"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (chain stitch). Crocheting makes fabric by pulling loops through other loops using a single hook.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 29: Crocheting (Meaning, Materials, How to Crochet)",
    "hint": "Crocheting makes fabric by pulling loops through other loops using a single hook."
  },
  {
    "id": "cca-full-t29-q3",
    "subjectId": "cca_music",
    "topic": "Crocheting (Meaning, Materials, How to Crochet)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Crocheting differs from knitting because it uses:",
    "options": [
      "one hook, while knitting uses two or more needles",
      "two hooks, while knitting uses one needle",
      "paper, while knitting uses yarn",
      "fire, while knitting uses water"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (one hook, while knitting uses two or more needles). Crocheting makes fabric by pulling loops through other loops using a single hook.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 29: Crocheting (Meaning, Materials, How to Crochet)",
    "hint": "Crocheting makes fabric by pulling loops through other loops using a single hook."
  },
  {
    "id": "cca-full-t30-q1",
    "subjectId": "cca_music",
    "topic": "Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Batik is a:",
    "options": [
      "wax-resist dyeing technique",
      "moulding technique",
      "carving technique",
      "singing technique"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (wax-resist dyeing technique). Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 30: Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "hint": "Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed."
  },
  {
    "id": "cca-full-t30-q2",
    "subjectId": "cca_music",
    "topic": "Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "The tool often used to apply wax in batik is the:",
    "options": [
      "canting",
      "hammer",
      "needle",
      "hoop"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (canting). Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 30: Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "hint": "Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed."
  },
  {
    "id": "cca-full-t30-q3",
    "subjectId": "cca_music",
    "topic": "Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Wax is removed from batik cloth by:",
    "options": [
      "boiling or ironing",
      "painting",
      "cutting",
      "knitting"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (boiling or ironing). Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 30: Batik Work (Meaning, Materials and Tools, Making a Batik Project)",
    "hint": "Batik is a wax-resist dyeing technique. Wax is applied to areas that should stay undyed, then the cloth is dyed and the wax is removed."
  },
  {
    "id": "cca-full-t31-q1",
    "subjectId": "cca_music",
    "topic": "Uses and Impacts of Music",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Music used to encourage workers during farm work is an example of its use in:",
    "options": [
      "worship",
      "communication",
      "entertainment",
      "ceremony only"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Second Term CCA key: Option C (entertainment). Uses of music: entertainment, worship, ceremonies, education, communication and therapy.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 31: Uses and Impacts of Music",
    "hint": "Uses of music: entertainment, worship, ceremonies, education, communication and therapy."
  },
  {
    "id": "cca-full-t31-q2",
    "subjectId": "cca_music",
    "topic": "Uses and Impacts of Music",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Music can help bring people together, which is an example of:",
    "options": [
      "social impact",
      "chemical reaction",
      "physical damage",
      "weather change"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (social impact). Uses of music: entertainment, worship, ceremonies, education, communication and therapy.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 31: Uses and Impacts of Music",
    "hint": "Uses of music: entertainment, worship, ceremonies, education, communication and therapy."
  },
  {
    "id": "cca-full-t31-q3",
    "subjectId": "cca_music",
    "topic": "Uses and Impacts of Music",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A major impact of music on the economy is:",
    "options": [
      "creating jobs for musicians",
      "causing famine",
      "building bridges",
      "reducing rainfall"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (creating jobs for musicians). Uses of music: entertainment, worship, ceremonies, education, communication and therapy.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 31: Uses and Impacts of Music",
    "hint": "Uses of music: entertainment, worship, ceremonies, education, communication and therapy."
  },
  {
    "id": "cca-full-t32-q1",
    "subjectId": "cca_music",
    "topic": "Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "In solfa notation, the syllable after \"mi\" is:",
    "options": [
      "re",
      "fa",
      "so",
      "la"
    ],
    "correctIndex": 1,
    "explanation": "Official JSS3 Second Term CCA key: Option B (fa). Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 32: Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "hint": "Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale."
  },
  {
    "id": "cca-full-t32-q2",
    "subjectId": "cca_music",
    "topic": "Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A semibreve lasts for how many beats?",
    "options": [
      "1",
      "2",
      "4",
      "½"
    ],
    "correctIndex": 2,
    "explanation": "Official JSS3 Second Term CCA key: Option C (4). Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 32: Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "hint": "Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale."
  },
  {
    "id": "cca-full-t32-q3",
    "subjectId": "cca_music",
    "topic": "Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Clapping a rhythm helps learners to:",
    "options": [
      "feel and memorise it",
      "cook food",
      "sew cloth",
      "dig soil"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (feel and memorise it). Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 32: Creating Music: Solfa Notation, Note Values, Rhythm and Clapping",
    "hint": "Solfa notation uses the syllables do, re, mi, fa, so, la, ti and do to name the notes of a scale."
  },
  {
    "id": "cca-full-t33-q1",
    "subjectId": "cca_music",
    "topic": "Drama and Theatre for Rural Community Development",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Drama is useful to rural communities mainly because it can:",
    "options": [
      "educate and raise awareness",
      "increase traffic",
      "reduce rainfall",
      "build airports"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (educate and raise awareness). Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 33: Drama and Theatre for Rural Community Development",
    "hint": "Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living."
  },
  {
    "id": "cca-full-t33-q2",
    "subjectId": "cca_music",
    "topic": "Drama and Theatre for Rural Community Development",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A community drama on malaria prevention is an example of drama used for:",
    "options": [
      "health education",
      "decoration",
      "sports",
      "banking"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (health education). Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 33: Drama and Theatre for Rural Community Development",
    "hint": "Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living."
  },
  {
    "id": "cca-full-t33-q3",
    "subjectId": "cca_music",
    "topic": "Drama and Theatre for Rural Community Development",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is a role of drama in solving community issues?",
    "options": [
      "conflict resolution",
      "road construction",
      "cloth dyeing",
      "crop irrigation"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Second Term CCA key: Option A (conflict resolution). Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living.",
    "syllabusReference": "CCA JSS3 Second Term — Topic 33: Drama and Theatre for Rural Community Development",
    "hint": "Drama and theatre can help rural communities by educating people on health (such as hygiene and malaria prevention), agriculture, the environment, and peaceful living."
  },
  {
    "id": "cca-full-t34-q1",
    "subjectId": "cca_music",
    "topic": "Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which career involves writing scripts for plays?",
    "options": [
      "playwright",
      "carpenter",
      "farmer",
      "mechanic"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (playwright). Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 34: Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "hint": "Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer."
  },
  {
    "id": "cca-full-t34-q2",
    "subjectId": "cca_music",
    "topic": "Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Hubert Ogunde is widely known as:",
    "options": [
      "father of modern Nigerian theatre",
      "a painter",
      "a musician",
      "a sculptor"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (father of modern Nigerian theatre). Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 34: Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "hint": "Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer."
  },
  {
    "id": "cca-full-t34-q3",
    "subjectId": "cca_music",
    "topic": "Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Drama can help society by:",
    "options": [
      "exposing social vices",
      "causing conflict",
      "reducing education",
      "hiding problems"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (exposing social vices). Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 34: Opportunities for Career Dramatists (Including Nigerian Dramatists)",
    "hint": "Career options in drama: actor, director, playwright, stage manager, drama teacher, scriptwriter, and film or TV producer."
  },
  {
    "id": "cca-full-t35-q1",
    "subjectId": "cca_music",
    "topic": "Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "A choreographer is a person who:",
    "options": [
      "creates and arranges dance movements",
      "builds houses",
      "sells food",
      "writes poems"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (creates and arranges dance movements). A choreographer is a person who creates and arranges dance movements for a performance.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 35: Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "hint": "A choreographer is a person who creates and arranges dance movements for a performance."
  },
  {
    "id": "cca-full-t35-q2",
    "subjectId": "cca_music",
    "topic": "Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Which is a step in creating a dance?",
    "options": [
      "selecting movements",
      "cooking",
      "painting walls",
      "mining"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (selecting movements). A choreographer is a person who creates and arranges dance movements for a performance.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 35: Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "hint": "A choreographer is a person who creates and arranges dance movements for a performance."
  },
  {
    "id": "cca-full-t35-q3",
    "subjectId": "cca_music",
    "topic": "Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A floor pattern made by dancers moving in a circle is an example of:",
    "options": [
      "a dance pattern",
      "a painting",
      "an embroidery stitch",
      "a knitting stitch"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (a dance pattern). A choreographer is a person who creates and arranges dance movements for a performance.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 35: Processes of Choreography (Meaning, Processes, Creating a Dance Pattern)",
    "hint": "A choreographer is a person who creates and arranges dance movements for a performance."
  },
  {
    "id": "cca-full-t36-q1",
    "subjectId": "cca_music",
    "topic": "Prospects of Studying Dance in Nigeria",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Which is a career in dance?",
    "options": [
      "choreographer",
      "pharmacist",
      "surveyor",
      "accountant"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (choreographer). Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 36: Prospects of Studying Dance in Nigeria",
    "hint": "Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer."
  },
  {
    "id": "cca-full-t36-q2",
    "subjectId": "cca_music",
    "topic": "Prospects of Studying Dance in Nigeria",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Studying dance builds:",
    "options": [
      "creativity and discipline",
      "poor health",
      "laziness",
      "confusion"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (creativity and discipline). Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 36: Prospects of Studying Dance in Nigeria",
    "hint": "Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer."
  },
  {
    "id": "cca-full-t36-q3",
    "subjectId": "cca_music",
    "topic": "Prospects of Studying Dance in Nigeria",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "Dance contributes to Nigeria's:",
    "options": [
      "tourism and cultural festivals",
      "road building",
      "oil drilling",
      "rainfall"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (tourism and cultural festivals). Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 36: Prospects of Studying Dance in Nigeria",
    "hint": "Career prospects in dance: professional dancer, choreographer, dance teacher, dance researcher, performer on TV or film, and event entertainer."
  },
  {
    "id": "cca-full-t37-q1",
    "subjectId": "cca_music",
    "topic": "Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "difficulty": "Hard",
    "taxonomy": "Recall",
    "marks": 1,
    "questionText": "Unity means:",
    "options": [
      "being together and working as one",
      "fighting each other",
      "living alone",
      "refusing to cooperate"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (being together and working as one). Unity means being together and working as one, despite differences.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 37: Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "hint": "Unity means being together and working as one, despite differences."
  },
  {
    "id": "cca-full-t37-q2",
    "subjectId": "cca_music",
    "topic": "Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "A cause of disunity in a school is:",
    "options": [
      "bullying",
      "helping others",
      "group projects",
      "sharing books"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (bullying). Unity means being together and working as one, despite differences.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 37: Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "hint": "Unity means being together and working as one, despite differences."
  },
  {
    "id": "cca-full-t37-q3",
    "subjectId": "cca_music",
    "topic": "Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "difficulty": "Hard",
    "taxonomy": "Comprehension",
    "marks": 1,
    "questionText": "An act of unity in a community is:",
    "options": [
      "community clean-up exercise",
      "quarrelling at meetings",
      "refusing to vote",
      "bullying neighbours"
    ],
    "correctIndex": 0,
    "explanation": "Official JSS3 Third Term CCA key: Option A (community clean-up exercise). Unity means being together and working as one, despite differences.",
    "syllabusReference": "CCA JSS3 Third Term — Topic 37: Unity (Meaning, Causes of Disunity, Maintaining Unity, Acts of Unity)",
    "hint": "Unity means being together and working as one, despite differences."
  }
];

export const CCA_FULL_CBT_EXAMS: CBTExamConfig[] = [
  {
    id: 'cca-full-jss1-jss3-master',
    title: 'Cultural & Creative Arts (CCA) JSS 1–3 Master CBT Bank (91 Qs)',
    code: 'CCA-ALL-37',
    level: 'JSS3',
    subject: 'Cultural & Creative Arts',
    category: 'Cultural & Creative Arts (CCA Music)',
    durationMinutes: 65,
    totalQuestions: CCA_FULL_CBT_QUESTIONS.length,
    passingPercentage: 60,
    allowCalculator: false,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: [
      'Complete 37-topic Cultural and Creative Arts (CCA) question bank spanning Visual Arts, Nigerian Crafts, Music, Drama, Design, Choreography & Unity.',
      'Aligned with BECE / Junior WAEC style A–D objectives.'
    ],
    revisedNotesBrief: '37 Topics · 91 Objective Qs · 55 Theory Prompts across JSS1 (Visual Arts, Crafts, Music & Drama), JSS2 (Elements, Principles, Colour, Drawing), and JSS3 (Traditional/Contemporary Art, Embroidery, Knitting, Crochet, Batik, Music, Drama, Dance & Unity).',
    questions: CCA_FULL_CBT_QUESTIONS,
  },
  {
    id: 'cca-full-jss1-bank',
    title: 'JSS 1 Cultural & Creative Arts CBT (Topics 1–13 · 26 Qs)',
    code: 'CCA-JSS1-ALL',
    level: 'JSS1',
    subject: 'Cultural & Creative Arts',
    category: 'Cultural & Creative Arts (CCA Music)',
    term: 1,
    durationMinutes: 25,
    totalQuestions: 26,
    passingPercentage: 60,
    allowCalculator: false,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: ['Covers Arts, Nigerian Crafts, Tie & Dye (Adire), Paper Craft, Collage, Mosaic, Papier-mâché, Bead Work, Music Theory, Rudiments, Recorder, Drama & Playwriting.'],
    revisedNotesBrief: 'JSS1 Topics 1–13: Visual Arts, Crafts, Resist Dyeing, Music Staff/Note Values/C Major, Drama Origin & Directing.',
    questions: CCA_FULL_CBT_QUESTIONS.filter((q) => /^cca-full-t([1-9]|1[0-3])-/.test(q.id)),
  },
  {
    id: 'cca-full-jss2-bank',
    title: 'JSS 2 Cultural & Creative Arts CBT (Topics 14–19 · 12 Qs)',
    code: 'CCA-JSS2-ALL',
    level: 'JSS2',
    subject: 'Cultural & Creative Arts',
    category: 'Cultural & Creative Arts (CCA Music)',
    term: 1,
    durationMinutes: 15,
    totalQuestions: 12,
    passingPercentage: 60,
    allowCalculator: false,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: ['Covers Elements & Principles of Design, Craft Tools, Colour Theory & Local Pigments, Colour Application, and Drawing/Shading.'],
    revisedNotesBrief: 'JSS2 Topics 14–19: Line, Shape, Value, Balance, Rhythm, Local Colours (camwood, indigo, kaolin), Hatching & Stippling.',
    questions: CCA_FULL_CBT_QUESTIONS.filter((q) => /^cca-full-t(1[4-9])-/.test(q.id)),
  },
  {
    id: 'cca-full-jss3-bank',
    title: 'JSS 3 Cultural & Creative Arts BECE CBT (Topics 20–37 · 53 Qs)',
    code: 'CCA-JSS3-BECE',
    level: 'JSS3',
    subject: 'Cultural & Creative Arts',
    category: 'Cultural & Creative Arts (CCA Music)',
    durationMinutes: 45,
    totalQuestions: 53,
    passingPercentage: 60,
    allowCalculator: false,
    enableAntiCheatProctoring: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    instructions: ['Full JSS3 Terms 1–3 BECE preparation bank covering Traditional & Contemporary Nigerian Art, Motifs, Exhibitions, Lettering, Packaging, Marketing, Embroidery, Knitting, Crocheting, Batik, Solfa Music, Community Drama, Choreography, Dance & Unity.'],
    revisedNotesBrief: 'JSS3 Topics 20–37 (53 Qs): Complete Terms 1–3 CCA scheme aligned for BECE & Junior WAEC mastery.',
    questions: CCA_FULL_CBT_QUESTIONS.filter((q) => /^cca-full-t(2[0-9]|3[0-7])-/.test(q.id)),
  },
];

export const CCA_FULL_LESSON_TOPICS: JSSLessonTopic[] = CCA_FULL_TOPICS.map((t) => ({
  id: t.id,
  file: `assets/aistudio/Cultural_and_Creative_Arts_JSS1_to_JSS3_Notes_and_Questions_caebaf00.md#topic-${t.topicNumber}`,
  title: `${t.sectionLabel} · ${t.topicNumber}. ${t.title}`,
  level: t.level,
  term: t.term,
  recommendedWeek: t.topicNumber,
  summary: t.notes.join(' '),
  keyFormulas: t.notes,
  workedExamples: t.theory.slice(0, 1).map((th) => ({
    problem: `Key Practice Question: ${th.question}`,
    solution: th.answer,
  })),
  teacherGuide: `CCA ${t.sectionLabel} (${t.objectiveCount} CBT objective Qs + ${t.theory.length} theory questions). Download source: ${CCA_FULL_SOURCE_PATH}`,
  practiceQuestions: t.theory.map((th) => ({
    question: `Theory ${th.number}: ${th.question}`,
    answer: th.answer,
  })),
}));
