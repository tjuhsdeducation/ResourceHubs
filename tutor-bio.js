/* =====================================================================
   ✏️ TUTOR GUIDE: BIOLOGY (shown on tutor-math.html, tutors only)
   11 units that follow a high school NGSS Biology course (HS-LS).
   Same fields as the other tutor files, used for science:
     vocab    = key terms               steps   = how to think / solve
     examples = sample questions with model answers
     mistakes = common errors           check   = quick recall questions
   Visuals marked "BIOV_..." are drawn at the bottom of this file.
   ===================================================================== */
(window.TUTOR_UNITS = window.TUTOR_UNITS || []).push(

/* ---------------- UNIT 1 ---------------- */
{ id: "bio-01", course: "Biology", unit: 1, title: "Science Skills: Experiments, Data & CER", standards: "Science & Engineering Practices 3, 4, 6, 7",
  bigIdea: "Biology is built on evidence. Students need to design a fair experiment (change only one thing), read graphs and data tables, and write a Claim-Evidence-Reasoning (CER) explanation. These skills show up in every unit and on every test, so they are worth practicing early.",
  tips: "When a student is stuck on an experiment question, ask: <b>“What did they change? What did they measure? What stayed the same?”</b> That gives the independent variable, dependent variable, and controls. For graphs, have them read the title and both axis labels out loud before answering anything.",
  vocab: [
    ["hypothesis", "A testable prediction, often written “If ___, then ___, because ___.”"],
    ["independent variable (IV)", "What the scientist changes on purpose. Goes on the x-axis."],
    ["dependent variable (DV)", "What is measured; it depends on the IV. Goes on the y-axis."],
    ["controlled variables (constants)", "Things kept the same so the test is fair."],
    ["control group", "The group that gets no treatment (or the normal condition) for comparison."],
    ["qualitative / quantitative data", "Qualitative: descriptions (color, smell). Quantitative: numbers (mass, height)."],
    ["trial / sample size", "Repeating trials and using larger samples makes results more reliable."],
    ["CER", "Claim (answer the question), Evidence (specific data), Reasoning (the science rule that explains why the evidence supports the claim)."]
  ],
  steps: [
    { name: "Identifying variables", list: ["Find what the experimenter changed on purpose → IV.", "Find what they measured or counted → DV.", "List what they kept the same → controlled variables.", "Find the group with no treatment → control group."] },
    { name: "Writing a CER", list: ["Claim: one sentence that directly answers the question.", "Evidence: quote numbers from the data (“At 37 °C, the reaction made 45 mL of gas…”). Use at least two data points.", "Reasoning: explain the biology concept that connects the evidence to the claim (“This is because enzymes…”).", "Reread: does every piece support the claim?"] },
    { name: "Reading a graph", list: ["Read the title and the axis labels (with units).", "Describe the trend: increases, decreases, levels off, peaks.", "Find specific values: go up from the x-axis, then across to the y-axis.", "Explain the trend using biology."] }
  ],
  examples: [
    { q: "A student gives bean plants 0, 10, 20, and 30 mL of fertilizer and measures plant height after 3 weeks. Identify the IV, DV, two controls, and the control group.", steps: ["What changed on purpose? The amount of fertilizer → IV.", "What was measured? Plant height → DV.", "What should stay the same? Water, light, soil type, pot size, type of bean.", "Which group gets no fertilizer? The 0 mL group."], answer: "IV: fertilizer amount; DV: plant height; controls: water, light (also soil, pot); control group: 0 mL" },
    { q: "Data: yeast made 2 mL of gas at 10 °C, 15 mL at 35 °C, and 1 mL at 60 °C. Write a CER: Does temperature affect yeast activity?", steps: ["Claim: Yes. Yeast is most active at a moderate temperature.", "Evidence: 15 mL of gas at 35 °C, but only 2 mL at 10 °C and 1 mL at 60 °C.", "Reasoning: yeast enzymes work fastest at an optimal temperature. Cold slows molecules down, and high heat denatures (changes the shape of) enzymes so they stop working."], answer: "A full CER with the claim, two or more data points, and the enzyme reasoning." },
    { q: "Write a hypothesis for: Does the amount of light affect how fast Elodea makes oxygen?", steps: ["Use If… then… because…", "If = what you change. Then = what you predict for what you measure. Because = the science reason."], answer: "If Elodea gets more light, then it will produce more oxygen bubbles, because light provides the energy for photosynthesis." }
  ],
  mistakes: [
    ["Switches the IV and DV.", "“Which one did the scientist control? That’s the independent variable.”"],
    ["Evidence has no numbers.", "“Can you quote the exact data? Which number shows that?”"],
    ["Reasoning just repeats the evidence.", "“WHY did that happen? What biology idea explains it?”"],
    ["Confuses controlled variables with the control group.", "“Controlled variables are things kept the same. The control group is the comparison group.”"]
  ],
  ask: ["What did they change on purpose?", "What did they measure?", "What should stay the same for a fair test?", "What exact data supports your claim?", "What science idea explains WHY?"],
  check: [
    { q: "Which axis does the IV go on?", a: "x-axis (horizontal)" },
    { q: "What are the three parts of a CER?", a: "Claim, Evidence, Reasoning" },
    { q: "Why repeat trials?", a: "To make results more reliable and reduce the effect of errors" }
  ],
  visual: "BIOV_VARS" },

/* ---------------- UNIT 2 ---------------- */
{ id: "bio-02", course: "Biology", unit: 2, title: "Biochemistry: Macromolecules & Enzymes", standards: "HS-LS1-6",
  bigIdea: "Living things are built from four kinds of large molecules (macromolecules): carbohydrates, lipids, proteins, and nucleic acids. Each is made of smaller building blocks (monomers). Enzymes are proteins that speed up chemical reactions, and their shape is everything: if the shape changes, they stop working.",
  tips: "A table helps a lot: <b>macromolecule → monomer → job → example → elements</b>. For enzymes, use the “lock and key” picture: the substrate (key) fits the active site (lock). Anything that changes the lock’s shape (heat, wrong pH) stops the enzyme.",
  vocab: [
    ["carbohydrates", "Monomer: monosaccharide (glucose). Job: quick energy and structure (cellulose in plant cell walls). Elements: C, H, O."],
    ["lipids", "Made of fatty acids and glycerol. Jobs: long-term energy storage, cell membranes (phospholipids), insulation, hormones. Elements: mostly C, H, O."],
    ["proteins", "Monomer: amino acid (20 kinds). Jobs: enzymes, structure, transport, muscles, antibodies. Elements: C, H, O, N (some S)."],
    ["nucleic acids", "Monomer: nucleotide. DNA and RNA store and transmit genetic information. Elements: C, H, O, N, P."],
    ["enzyme", "A protein catalyst. Speeds up reactions by lowering activation energy. Not used up."],
    ["substrate / active site", "Substrate: the molecule the enzyme acts on. Active site: the pocket where the substrate fits."],
    ["denature", "When heat or pH changes an enzyme’s shape so it can no longer work."],
    ["optimal conditions", "The temperature and pH where an enzyme works best (about 37 °C for many human enzymes)."]
  ],
  steps: [
    { name: "Identifying a macromolecule", list: ["Look at the elements: N present → protein or nucleic acid. P present → nucleic acid (or phospholipid).", "Ends in “-ose”? → sugar (carbohydrate).", "Ends in “-ase”? → enzyme (protein).", "Fats, oils, waxes, steroids → lipids."] },
    { name: "Explaining an enzyme graph", list: ["Find the peak: that’s the optimal temperature or pH.", "Below optimal: molecules move slower, fewer collisions → slower reaction.", "Above optimal: the enzyme denatures → active site changes shape → reaction drops fast.", "Use the word “active site” and “shape” in the explanation."] }
  ],
  examples: [
    { q: "A molecule contains C, H, O, and N, and is made of a chain of 300 small units. What is it most likely, and what are the units?", steps: ["N rules out carbohydrates and most lipids.", "No P mentioned → probably not a nucleic acid.", "A long chain of units with N → protein."], answer: "A protein made of amino acids" },
    { q: "Amylase (from saliva) works best at pH 7. Explain why it stops working in the stomach (pH 2).", steps: ["Enzymes have an optimal pH.", "The acid changes the enzyme’s shape (denatures it).", "The active site no longer fits the substrate (starch)."], answer: "The low pH denatures amylase, changing its active site so starch can no longer bind, so the reaction stops." },
    { q: "Why is an enzyme still useful after a reaction?", steps: ["Enzymes are catalysts.", "They are not changed or used up by the reaction."], answer: "It is not used up, so it can be reused for many reactions." }
  ],
  mistakes: [
    ["Says high heat “kills” the enzyme.", "“Enzymes aren’t alive. What happens to their shape?” (they denature)"],
    ["Thinks enzymes are used up.", "“Is a catalyst changed by the reaction? No, it can work again.”"],
    ["Mixes up monomers (e.g., glucose for proteins).", "“Which molecule has nitrogen? Proteins are built from amino acids.”"],
    ["Says all lipids are bad fats.", "“What are cell membranes made of?” (phospholipids)"]
  ],
  ask: ["Which elements are in this molecule?", "What is the building block?", "Where is the peak on the graph? What does it mean?", "What happened to the enzyme’s shape?", "Is this the substrate or the enzyme?"],
  check: [
    { q: "Monomer of proteins?", a: "Amino acids" },
    { q: "What does “-ase” at the end of a word usually mean?", a: "It’s an enzyme" },
    { q: "Main job of carbohydrates?", a: "Quick energy (and structure in plants)" },
    { q: "What does denature mean?", a: "The protein’s shape changes, so it stops working" }
  ],
  visual: "BIOV_ENZ" },

/* ---------------- UNIT 3 ---------------- */
{ id: "bio-03", course: "Biology", unit: 3, title: "Cells: Structure, Organelles & Levels of Organization", standards: "HS-LS1-1, HS-LS1-2",
  bigIdea: "The cell is the basic unit of life. Prokaryotic cells (bacteria) are small and simple with no nucleus; eukaryotic cells (plants, animals, fungi) have a nucleus and organelles. Each organelle has a job, and together they work like a factory. Cells form tissues, tissues form organs, and organs form organ systems.",
  tips: "Use the <b>“cell as a factory (or school)”</b> analogy: nucleus = main office (instructions), ribosomes = workers making products (proteins), ER = hallways, Golgi = shipping, mitochondria = power plant. Have the student explain each organelle’s job in their own words, then compare plant vs. animal cells.",
  vocab: [
    ["cell theory", "All living things are made of cells; the cell is the basic unit of life; all cells come from existing cells."],
    ["prokaryote", "No nucleus or membrane-bound organelles. DNA floats in the cytoplasm. Example: bacteria."],
    ["eukaryote", "Has a nucleus and membrane-bound organelles. Examples: plants, animals, fungi, protists."],
    ["nucleus", "Holds the DNA and controls the cell."],
    ["ribosome", "Makes proteins. Found in ALL cells (prokaryotes too)."],
    ["endoplasmic reticulum (ER)", "Rough ER (with ribosomes) makes and moves proteins; smooth ER makes lipids."],
    ["Golgi apparatus", "Modifies, packages, and ships proteins."],
    ["mitochondria", "Cellular respiration: releases energy from food as ATP."],
    ["chloroplast", "Photosynthesis (plants and algae only)."],
    ["cell wall / central vacuole", "Plant cells: a rigid wall for support and a large vacuole that stores water."],
    ["levels of organization", "cell → tissue → organ → organ system → organism."]
  ],
  steps: [
    { name: "Comparing cell types", list: ["Is there a nucleus? No → prokaryote. Yes → eukaryote.", "Cell wall + chloroplasts + large central vacuole → plant.", "No cell wall, small vacuoles, centrioles → animal.", "All cells share: cell membrane, cytoplasm, ribosomes, DNA."] },
    { name: "Tracing how a protein is made and shipped", list: ["DNA instructions in the nucleus.", "Ribosome (on rough ER) builds the protein.", "ER moves it to the Golgi.", "Golgi packages it in a vesicle.", "Vesicle ships it to the membrane or out of the cell."] }
  ],
  examples: [
    { q: "A cell has a cell wall, ribosomes, and DNA, but no nucleus. What kind of cell is it?", steps: ["No nucleus → prokaryote.", "Cell wall doesn’t make it a plant: bacteria have walls too."], answer: "A prokaryotic cell (bacterium)" },
    { q: "Muscle cells have many more mitochondria than skin cells. Explain why.", steps: ["Mitochondria make ATP (usable energy).", "Muscles contract a lot and need lots of energy."], answer: "Muscle cells need a lot of energy for movement, so they have more mitochondria to make more ATP." },
    { q: "Put in order from smallest to largest: organ, cell, organism, tissue, organ system.", steps: ["Smallest living unit: cell.", "Similar cells working together: tissue.", "Tissues together: organ, then organs together: organ system."], answer: "cell → tissue → organ → organ system → organism" }
  ],
  mistakes: [
    ["Says plant cells don’t have mitochondria.", "“Plants need to release energy from sugar too. Where does that happen?”"],
    ["Says prokaryotes have no DNA.", "“They have DNA, just not inside a nucleus.”"],
    ["Mixes up cell wall and cell membrane.", "“Every cell has a membrane. Only some (plants, bacteria, fungi) also have a wall.”"],
    ["Lists organelles without their jobs.", "“What does it DO for the cell?”"]
  ],
  ask: ["Does this cell have a nucleus?", "What is that organelle’s job?", "Which organelles do plant cells have that animal cells don’t?", "Which cells would need more of this organelle?", "What level of organization is this?"],
  check: [
    { q: "Which organelle makes proteins?", a: "Ribosome" },
    { q: "Which organelle does photosynthesis?", a: "Chloroplast" },
    { q: "Two things ALL cells have?", a: "Any two: cell membrane, cytoplasm, ribosomes, DNA" }
  ],
  visual: "BIOV_CELL" },

/* ---------------- UNIT 4 ---------------- */
{ id: "bio-04", course: "Biology", unit: 4, title: "Cell Membrane, Transport & Homeostasis", standards: "HS-LS1-2, HS-LS1-3",
  bigIdea: "The cell membrane controls what goes in and out (it is selectively permeable). Passive transport (diffusion, osmosis) moves things from high to low concentration with no energy. Active transport uses energy (ATP) to move things from low to high. Keeping conditions inside stable, even when the outside changes, is called homeostasis.",
  tips: "For osmosis, teach one rule: <b>water moves toward the side with MORE solute (salt/sugar)</b>, like “water follows salt.” Then have the student predict whether a cell will swell, stay the same, or shrink. Drawing the cell with arrows for water helps every time.",
  vocab: [
    ["selectively permeable", "Lets some substances through but not others."],
    ["phospholipid bilayer", "Two layers of phospholipids: water-loving heads outside, water-fearing tails inside."],
    ["diffusion", "Molecules spread from high to low concentration. No energy."],
    ["osmosis", "Diffusion of WATER across a membrane."],
    ["facilitated diffusion", "Passive transport through a protein channel or carrier (high → low, no energy)."],
    ["active transport", "Moves substances from low → high concentration using ATP and protein pumps."],
    ["hypotonic / isotonic / hypertonic", "Describe the OUTSIDE solution. Hypotonic: less solute outside → water moves in, cell swells. Isotonic: equal → no net change. Hypertonic: more solute outside → water moves out, cell shrinks."],
    ["endocytosis / exocytosis", "Bringing large things in / sending things out using vesicles (uses energy)."],
    ["homeostasis", "Keeping a stable internal environment (temperature, blood sugar, water balance)."],
    ["negative feedback", "A response that reverses a change (sweating when hot, insulin when blood sugar is high)."]
  ],
  steps: [
    { name: "Predicting osmosis", list: ["Compare solute concentration inside vs. outside the cell.", "Water moves toward the HIGHER solute concentration.", "More solute outside (hypertonic) → water leaves → cell shrinks.", "Less solute outside (hypotonic) → water enters → cell swells (animal cells may burst; plant cells get firm).", "Equal (isotonic) → no net movement."] },
    { name: "Passive or active?", list: ["Which direction: high → low or low → high?", "High → low: passive (diffusion, osmosis, facilitated).", "Low → high: active (needs ATP and a pump).", "Big particle in a vesicle? Endo/exocytosis (active)."] }
  ],
  examples: [
    { q: "A red blood cell is placed in very salty water. What happens and why?", steps: ["Salty water has more solute outside → hypertonic.", "Water moves toward the higher solute: out of the cell.", "The cell loses water."], answer: "The cell shrinks because water moves out by osmosis into the hypertonic salt water." },
    { q: "Potato cores were placed in sucrose solutions. In 0% sucrose they gained mass; in 40% sucrose they lost mass. Explain.", steps: ["0%: pure water is hypotonic to the potato → water enters → mass increases.", "40%: hypertonic → water leaves → mass decreases.", "Somewhere between, the solution is isotonic (no change)."], answer: "Water moved by osmosis into the potato in the 0% solution and out of it in the 40% solution, toward the higher solute concentration." },
    { q: "Your body temperature rises during exercise. Describe how negative feedback returns it to normal.", steps: ["Change: temperature goes up.", "Sensors (in the skin/brain) detect it.", "Response: sweating and widening blood vessels release heat.", "Temperature returns to normal, and sweating stops."], answer: "Sweating and blood vessel dilation cool the body, reversing the rise: that’s negative feedback maintaining homeostasis." }
  ],
  mistakes: [
    ["Says salt moves into the cell to balance.", "“The membrane blocks salt. What CAN move across?” (water)"],
    ["Mixes up hypertonic and hypotonic.", "“Hyper = more (hyperactive). More solute outside → water goes out.”"],
    ["Says osmosis uses energy.", "“Is water going high → low? Then it’s passive.”"],
    ["Thinks molecules stop moving at equilibrium.", "“They keep moving, but equally in both directions. No NET change.”"]
  ],
  ask: ["Where is there more solute: inside or outside?", "Which way will water move?", "Is the substance moving from high to low or low to high?", "Does this need energy?", "What change is the body trying to reverse?"],
  check: [
    { q: "Osmosis is the diffusion of what?", a: "Water" },
    { q: "Cell in a hypotonic solution?", a: "Water moves in; the cell swells" },
    { q: "Which transport needs ATP?", a: "Active transport (and endo/exocytosis)" }
  ],
  visual: "BIOV_OSMO" },

/* ---------------- UNIT 5 ---------------- */
{ id: "bio-05", course: "Biology", unit: 5, title: "Energy in Cells: Photosynthesis & Cellular Respiration", standards: "HS-LS1-5, HS-LS1-7, HS-LS2-3, HS-LS2-5",
  bigIdea: "Photosynthesis captures light energy and stores it in glucose (in chloroplasts). Cellular respiration breaks glucose down to release that energy as ATP (in mitochondria). The two processes are opposites: the products of one are the reactants of the other. Plants do BOTH; animals do only respiration.",
  tips: "Have the student write the two equations stacked on top of each other so they see they’re reverses: <b>6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂</b> and <b>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP</b>. Then ask: “Where does the mass of a tree come from?” (mostly CO₂ from the air), which is a classic test question.",
  vocab: [
    ["photosynthesis", "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. Happens in chloroplasts."],
    ["chlorophyll", "Green pigment in chloroplasts that absorbs light."],
    ["light-dependent reactions", "In the thylakoids: use light to split water, release O₂, and make ATP and NADPH."],
    ["Calvin cycle", "In the stroma: uses ATP and NADPH to turn CO₂ into glucose (light-independent)."],
    ["cellular respiration", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP). Mostly in mitochondria."],
    ["stages of respiration", "Glycolysis (cytoplasm, 2 ATP) → Krebs cycle (mitochondria, 2 ATP) → electron transport chain (mitochondria, makes most of the ATP). Many textbooks give about 36–38 ATP total per glucose."],
    ["ATP", "The cell’s energy “currency.” Energy is released when a phosphate is removed (ATP → ADP)."],
    ["aerobic / anaerobic", "Aerobic uses O₂ (lots of ATP). Anaerobic (fermentation) doesn’t (only 2 ATP)."],
    ["fermentation", "Without O₂: lactic acid (muscles) or alcohol + CO₂ (yeast)."]
  ],
  steps: [
    { name: "Tracing matter and energy", list: ["Light energy → chemical energy in glucose (photosynthesis).", "Chemical energy in glucose → ATP (respiration).", "Carbon: CO₂ (air) → glucose → CO₂ (back to the air).", "Oxygen: released by photosynthesis, used by respiration.", "Energy flows one way; matter (atoms) cycles."] },
    { name: "Answering a lab question (e.g., Elodea, BTB, yeast)", list: ["Identify what’s being measured: O₂ bubbles, CO₂ (BTB turns yellow with CO₂), gas in a balloon.", "Ask which process makes or uses that gas.", "Light on a plant → photosynthesis > respiration → CO₂ used up.", "Dark → only respiration → CO₂ builds up."] }
  ],
  examples: [
    { q: "A plant in a sealed jar with BTB solution (blue) is put in the light. The BTB stays blue. A snail in another jar turns the BTB yellow. Explain.", steps: ["BTB turns yellow when CO₂ is added (acidic).", "Snail: only respiration → releases CO₂ → yellow.", "Plant in light: photosynthesis uses CO₂ faster than respiration makes it → no CO₂ buildup → stays blue."], answer: "The snail adds CO₂ by respiration; the plant in light removes CO₂ by photosynthesis." },
    { q: "Where does most of the mass of a tree come from?", steps: ["Not the soil: soil mass barely changes.", "Glucose (and then wood/cellulose) is built from carbon atoms.", "Those carbon atoms come from CO₂ in the air."], answer: "Carbon dioxide from the air (plus water), built into glucose by photosynthesis." },
    { q: "During a sprint, your muscles burn. Why?", steps: ["Muscles use O₂ faster than the blood can deliver it.", "Without enough O₂, cells switch to fermentation.", "Lactic acid fermentation makes a little ATP and lactic acid."], answer: "Lactic acid fermentation (anaerobic) when oxygen runs low." }
  ],
  mistakes: [
    ["Says plants do photosynthesis and animals do respiration.", "“Do plants need ATP too? Where do they get it?” (plants do both)"],
    ["Says plants get food from the soil.", "“Plants MAKE their food. What goes into photosynthesis?”"],
    ["Says respiration means breathing.", "“Cellular respiration happens in every cell. It’s how cells release energy from glucose.”"],
    ["Says energy is recycled.", "“Matter cycles, but energy flows one way and is lost as heat.”"]
  ],
  ask: ["What are the reactants and products?", "Which organelle does this happen in?", "Is oxygen available?", "Which gas is being measured, and which process makes it?", "Where did the carbon atoms come from?"],
  check: [
    { q: "Products of photosynthesis?", a: "Glucose and oxygen" },
    { q: "Where does cellular respiration mostly happen?", a: "Mitochondria" },
    { q: "Which makes more ATP: aerobic or anaerobic?", a: "Aerobic (about 36–38 ATP per glucose vs. 2 for fermentation)" }
  ],
  visual: "BIOV_PHOTO" },

/* ---------------- UNIT 6 ---------------- */
{ id: "bio-06", course: "Biology", unit: 6, title: "Cell Division: The Cell Cycle, Mitosis & Meiosis", standards: "HS-LS1-4, HS-LS3-2",
  bigIdea: "Mitosis makes two identical body cells for growth and repair. Meiosis makes four genetically different sex cells (gametes) with half the chromosomes, so when egg and sperm join, the baby has the right number. Cancer happens when the cell cycle’s controls stop working and cells divide out of control.",
  tips: "Use the phase mnemonic <b>PMAT</b> (Prophase, Metaphase, Anaphase, Telophase) and the hints: <b>Metaphase = Middle, Anaphase = Apart</b>. For mitosis vs. meiosis, a 2-column table (number of divisions, number of cells, identical?, chromosome number, purpose) answers most questions.",
  vocab: [
    ["cell cycle", "Interphase (G₁ growth, S DNA copied, G₂ prep) → mitosis → cytokinesis."],
    ["chromosome / chromatid", "A chromosome is a condensed DNA strand. After copying, it has two identical sister chromatids joined at the centromere."],
    ["prophase", "Chromosomes condense; nuclear membrane breaks down; spindle forms."],
    ["metaphase", "Chromosomes line up in the MIDDLE."],
    ["anaphase", "Sister chromatids pulled APART to opposite ends."],
    ["telophase & cytokinesis", "Two nuclei form; the cytoplasm divides → two cells."],
    ["diploid (2n) / haploid (n)", "Diploid: two sets of chromosomes (human body cells: 46). Haploid: one set (human gametes: 23)."],
    ["homologous chromosomes", "A matching pair, one from each parent."],
    ["crossing over", "Homologous chromosomes swap pieces in prophase I of meiosis → more variation."],
    ["cancer", "Uncontrolled cell division caused by mutations in genes that control the cell cycle."]
  ],
  steps: [
    { name: "Identifying a mitosis phase from a picture", list: ["Nucleus visible, chromosomes not visible → interphase.", "Chromosomes visible, scattered → prophase.", "Lined up in the middle → metaphase.", "Being pulled apart toward the poles → anaphase.", "Two nuclei forming, cell pinching → telophase/cytokinesis."] },
    { name: "Mitosis vs. meiosis", list: ["Mitosis: 1 division, 2 identical diploid cells, for growth/repair.", "Meiosis: 2 divisions, 4 different haploid cells, for making gametes.", "Variation in meiosis comes from crossing over and independent assortment."] }
  ],
  examples: [
    { q: "A cell with 20 chromosomes goes through mitosis. How many chromosomes are in each daughter cell? Through meiosis?", steps: ["Mitosis keeps the number the same: 20.", "Meiosis halves the number: 20 ÷ 2 = 10."], answer: "Mitosis: 20 each (2 cells). Meiosis: 10 each (4 cells)." },
    { q: "In an onion root tip, 80 cells are in interphase and 20 are dividing. What does this tell you?", steps: ["The percentage of cells in a phase reflects how long that phase takes.", "80 out of 100 = 80% in interphase."], answer: "Cells spend most of their time (about 80%) in interphase." },
    { q: "Why are siblings (except identical twins) different?", steps: ["Each gamete is made by meiosis.", "Crossing over and independent assortment shuffle the alleles.", "Different egg and sperm combine each time."], answer: "Meiosis makes genetically unique gametes, so each child gets a different combination of alleles." }
  ],
  mistakes: [
    ["Mixes up mitosis and meiosis.", "“Mitosis: My-toes (body cells). Meiosis: makes eggs and sperm.”"],
    ["Thinks DNA is copied during mitosis.", "“DNA is copied BEFORE, in the S phase of interphase.”"],
    ["Says meiosis makes 2 cells.", "“How many divisions in meiosis? Two → four cells.”"],
    ["Confuses chromosomes with chromatids when counting.", "“Count centromeres: each one is a chromosome.”"]
  ],
  ask: ["Where are the chromosomes in this picture?", "Is the goal growth or making gametes?", "How many divisions? How many cells at the end?", "Are the new cells identical to the parent?", "When was the DNA copied?"],
  check: [
    { q: "Phase where chromosomes line up in the middle?", a: "Metaphase" },
    { q: "Human gamete chromosome number?", a: "23 (haploid)" },
    { q: "What causes cancer at the cell level?", a: "Mutations that make cells divide uncontrollably" }
  ],
  visual: "BIOV_DIV" },

/* ---------------- UNIT 7 ---------------- */
{ id: "bio-07", course: "Biology", unit: 7, title: "DNA, RNA & Protein Synthesis", standards: "HS-LS1-1, HS-LS3-1, HS-LS3-2",
  bigIdea: "DNA holds the instructions for making proteins, and proteins determine traits. In transcription, a gene’s DNA is copied into mRNA (in the nucleus). In translation, ribosomes read the mRNA three bases at a time (codons) and link amino acids into a protein. A change in the DNA (mutation) can change the protein.",
  tips: "Have the student do every problem in a <b>three-row table: DNA → mRNA → amino acids</b>. Remind them: in RNA, U replaces T (A pairs with U). Then split the mRNA into groups of 3 with slashes before using the codon chart.",
  vocab: [
    ["DNA", "Double helix of nucleotides (sugar, phosphate, base). Bases: A–T, C–G."],
    ["RNA", "Single strand; sugar is ribose; base U instead of T (A–U, C–G)."],
    ["replication", "DNA copies itself before cell division (semi-conservative)."],
    ["transcription", "DNA → mRNA, in the nucleus."],
    ["translation", "mRNA → protein, at the ribosome."],
    ["codon", "Three mRNA bases that code for one amino acid. AUG = start (methionine). UAA, UAG, UGA = stop."],
    ["tRNA / anticodon", "tRNA carries an amino acid; its anticodon matches the mRNA codon."],
    ["gene", "A section of DNA that codes for a protein."],
    ["mutation", "A change in DNA. Point (substitution) may change one amino acid; frameshift (insertion/deletion) changes every codon after it."]
  ],
  steps: [
    { name: "DNA → protein", list: ["Write the DNA template strand.", "Transcribe: A→U, T→A, C→G, G→C.", "Split the mRNA into codons (groups of 3).", "Use the codon chart: first base (left), second (top), third (right).", "Stop at a stop codon."] },
    { name: "Analyzing a mutation", list: ["Compare the original and mutated DNA.", "One base swapped → substitution: check if the amino acid changed (could be silent, missense, or nonsense).", "Base added or removed → frameshift: re-split the codons; everything after changes.", "Explain the effect on the protein → effect on the trait."] }
  ],
  examples: [
    { q: "DNA template: TAC GGA TTC ACT. Write the mRNA and the amino acids.", steps: ["Transcribe each base: T→A, A→U, C→G, G→C.", "mRNA: AUG CCU AAG UGA.", "AUG = Met (start), CCU = Pro, AAG = Lys, UGA = stop."], answer: "mRNA AUG CCU AAG UGA → Met – Pro – Lys (stop)" },
    { q: "Template DNA TAC GGA TTC changes to TAC GGA TTT. Does the protein change?", steps: ["Original codon 3: TTC → AAG = Lys.", "Mutated: TTT → AAA = Lys.", "Same amino acid."], answer: "No: it’s a silent substitution mutation (Lys either way)." },
    { q: "Why is a deletion usually worse than a substitution?", steps: ["A deletion shifts the reading frame.", "Every codon after the deletion is read differently.", "Many amino acids change (or an early stop appears)."], answer: "It causes a frameshift that changes every amino acid after the mutation." }
  ],
  mistakes: [
    ["Uses T in mRNA.", "“RNA doesn’t have T. What pairs with A in RNA?” (U)"],
    ["Reads the codon chart with DNA instead of mRNA.", "“The chart is for mRNA codons. Transcribe first.”"],
    ["Says each base codes for an amino acid.", "“How many bases in a codon?” (3)"],
    ["Says transcription happens at the ribosome.", "“Where is the DNA? It can’t leave the nucleus, so transcription happens there.”"]
  ],
  ask: ["Which strand are you starting from?", "What pairs with A in RNA?", "Did you split it into codons of 3?", "Where does this step happen?", "Did the amino acid sequence change?"],
  check: [
    { q: "mRNA for DNA template CAT?", a: "GUA" },
    { q: "Where does translation happen?", a: "Ribosome" },
    { q: "Start codon?", a: "AUG (methionine)" }
  ],
  visual: "BIOV_DNA" },

/* ---------------- UNIT 8 ---------------- */
{ id: "bio-08", course: "Biology", unit: 8, title: "Genetics & Heredity: Punnett Squares, Patterns & Pedigrees", standards: "HS-LS3-1, HS-LS3-2, HS-LS3-3",
  bigIdea: "Traits are passed from parents to offspring through genes. Each person has two alleles for a gene (one from each parent). Punnett squares predict the probability of offspring genotypes and phenotypes. Not all traits follow simple dominant/recessive rules: some show incomplete dominance, codominance, or are sex-linked.",
  tips: "The 4 steps every time: <b>1) write the parents’ genotypes, 2) split each parent’s alleles on the sides, 3) fill the boxes, 4) count and turn into ratios or percents</b>. For non-Mendelian traits, have the student first write a key (e.g., RR = red, RW = pink, WW = white).",
  vocab: [
    ["gene / allele", "A gene is a section of DNA for a trait. Alleles are versions of the gene (B or b)."],
    ["dominant / recessive", "Dominant (capital) shows with one copy. Recessive (lowercase) shows only with two copies."],
    ["genotype / phenotype", "Genotype: the letters (Bb). Phenotype: the trait you see (brown eyes)."],
    ["homozygous / heterozygous", "Homozygous: same alleles (BB or bb). Heterozygous: different (Bb)."],
    ["incomplete dominance", "Blended phenotype: red × white → pink."],
    ["codominance", "Both alleles show fully: AB blood type, roan cattle (red and white hairs)."],
    ["multiple alleles", "More than two alleles exist in the population (blood types A, B, O)."],
    ["sex-linked trait", "Gene on the X chromosome. Males (XY) show recessive X traits more often (color blindness, hemophilia)."],
    ["pedigree", "A family tree for a trait. Squares = males, circles = females, shaded = has the trait."],
    ["polygenic trait", "Controlled by many genes (height, skin color) → wide range of phenotypes."]
  ],
  steps: [
    { name: "Monohybrid Punnett square", list: ["Write each parent’s genotype.", "Put one parent’s alleles across the top, the other’s down the side.", "Fill each box with one allele from the top and one from the side.", "Count genotypes (e.g., 1 BB : 2 Bb : 1 bb).", "Translate to phenotypes and percents (each box = 25%)."] },
    { name: "Sex-linked Punnett square", list: ["Write alleles on the X: Xᴮ, Xᵇ. Y has no allele.", "Mom: XᴮXᵇ etc. Dad: XᴮY or XᵇY.", "Fill the square.", "Answer separately for sons and daughters if asked."] },
    { name: "Reading a pedigree", list: ["Two unaffected parents with an affected child → recessive.", "Mostly males affected, passed through carrier mothers → likely X-linked recessive.", "Affected child always has an affected parent → likely dominant.", "Fill in genotypes starting with the shaded (homozygous recessive) people."] }
  ],
  examples: [
    { q: "Two heterozygous brown-eyed parents (Bb × Bb). What is the chance of a blue-eyed (bb) child?", steps: ["Top: B, b. Side: B, b.", "Boxes: BB, Bb, Bb, bb.", "bb appears in 1 of 4 boxes."], answer: "25% (genotype ratio 1 BB : 2 Bb : 1 bb; phenotype 3 brown : 1 blue)" },
    { q: "In snapdragons, red (RR) × white (WW) gives pink (RW). What do two pink plants produce?", steps: ["RW × RW.", "Boxes: RR, RW, RW, WW.", "Key: RR red, RW pink, WW white."], answer: "25% red, 50% pink, 25% white" },
    { q: "A carrier mother (XᴴXʰ) and a normal father (XᴴY). What is the chance a SON has hemophilia?", steps: ["Mom’s gametes: Xᴴ, Xʰ. Dad’s: Xᴴ, Y.", "Sons get Y from Dad: XᴴY or XʰY.", "1 of 2 sons is XʰY."], answer: "50% of sons (0% of daughters affected; 50% of daughters carriers)" },
    { q: "Mom has type A blood (IᴬIᴬ) and Dad is type AB (IᴬIᴮ). Can their child be type O?", steps: ["Type O needs ii.", "Neither parent has an i allele."], answer: "No. Children can be type A or type AB only." }
  ],
  mistakes: [
    ["Gives the ratio of genotypes when phenotypes were asked.", "“Is the question asking for letters or the trait you see?”"],
    ["Puts both of a parent’s alleles in one box on the side.", "“Each parent gives only ONE allele per gamete. Split them.”"],
    ["Gives Y chromosomes an allele.", "“The gene is on the X. The Y has nothing to write.”"],
    ["Thinks dominant means more common.", "“Dominant just means it shows with one copy. Polydactyly is dominant but rare.”"]
  ],
  ask: ["What are the parents’ genotypes?", "What alleles can each parent pass on?", "Genotype or phenotype?", "Is this trait simple dominant, blended, or both showing?", "Is the gene on the X chromosome?"],
  check: [
    { q: "Bb × bb: chance of bb?", a: "50%" },
    { q: "AB blood type is an example of…?", a: "Codominance" },
    { q: "Why are males more often color-blind?", a: "They have only one X, so one recessive allele shows" }
  ],
  visual: "BIOV_PUNNETT" },

/* ---------------- UNIT 9 ---------------- */
{ id: "bio-09", course: "Biology", unit: 9, title: "Evolution: Natural Selection & Evidence", standards: "HS-LS4-1 – HS-LS4-5",
  bigIdea: "Populations change over many generations through natural selection: individuals vary, some variations help survival and reproduction, and those individuals pass on more of their genes. Evidence for evolution comes from fossils, anatomy (homologous structures), embryos, and DNA. Populations evolve; individuals do not.",
  tips: "Use the <b>VIST</b> checklist for natural selection: <b>V</b>ariation, <b>I</b>nheritance, <b>S</b>election (some survive/reproduce more), <b>T</b>ime. A complete answer touches all four. Watch for the “need” mistake: organisms don’t change because they need to. The variation was already there.",
  vocab: [
    ["evolution", "Change in the inherited traits of a population over generations."],
    ["natural selection", "Individuals with helpful traits survive and reproduce more, so those traits become more common."],
    ["adaptation", "An inherited trait that helps an organism survive and reproduce in its environment."],
    ["fitness", "How well an organism survives AND reproduces (passes on genes)."],
    ["homologous structures", "Same basic structure, different function, from a common ancestor (human arm, bat wing, whale flipper)."],
    ["analogous structures", "Same function, different structure, no close common ancestor (bird wing vs. insect wing)."],
    ["vestigial structure", "Reduced structure with little or no function (whale hip bones)."],
    ["speciation", "Formation of a new species, often after populations are isolated (geographic, behavioral, temporal)."],
    ["antibiotic resistance", "Bacteria with resistance survive antibiotics and reproduce, so the population becomes resistant."],
    ["genetic drift / gene flow", "Drift: random changes in allele frequency (big effect in small populations). Gene flow: alleles moving between populations."]
  ],
  steps: [
    { name: "Explaining natural selection (VIST)", list: ["Variation: individuals differ in a trait (from mutations / sexual reproduction).", "Inheritance: the trait is genetic and passed down.", "Selection: in this environment, individuals with one version survive and reproduce more.", "Time: over many generations, that version becomes more common in the population."] },
    { name: "Using evidence", list: ["Fossils: show change over time and transitional forms.", "Homologous structures: shared ancestry.", "Embryology: similar early development.", "DNA/protein comparison: fewer differences → more closely related."] }
  ],
  examples: [
    { q: "Explain how a population of bacteria becomes resistant to an antibiotic.", steps: ["V: a few bacteria have a random mutation that makes them resistant.", "S: the antibiotic kills the non-resistant bacteria.", "I: the survivors reproduce and pass on the resistance gene.", "T: over many generations, most of the population is resistant."], answer: "Resistant bacteria survive and reproduce, so the resistance allele becomes more common in the population." },
    { q: "Species A and B differ by 3 amino acids in a protein; A and C differ by 15. Which are more closely related?", steps: ["Fewer differences → more recent common ancestor."], answer: "A and B are more closely related." },
    { q: "Peppered moths: before factories, most were light; after soot darkened trees, most were dark. Explain.", steps: ["Variation: light and dark moths existed.", "Dark trees: dark moths were camouflaged; birds ate more light moths.", "Dark moths survived and reproduced more.", "Over generations, the dark form became common."], answer: "Natural selection by bird predation favored the dark moths on soot-covered trees." }
  ],
  mistakes: [
    ["“The giraffes stretched their necks and passed it on.”", "“Can you pass on a trait you gained during your life? Where did the variation come from?”"],
    ["“The bacteria became resistant because they needed to.”", "“Did the bacteria choose? The mutation was already there by chance.”"],
    ["Says an individual evolves.", "“Can one organism change its genes? Populations evolve.”"],
    ["Survival of the fittest = strongest.", "“Fitness means survival AND reproduction. The best-camouflaged moth might be the fittest.”"]
  ],
  ask: ["What variation already existed?", "Which individuals survived and reproduced more? Why?", "Is the trait inherited?", "What happens over many generations?", "What does this piece of evidence show about common ancestry?"],
  check: [
    { q: "Bat wing and human arm are what kind of structures?", a: "Homologous" },
    { q: "Who evolves: individuals or populations?", a: "Populations" },
    { q: "What does VIST stand for?", a: "Variation, Inheritance, Selection, Time" }
  ],
  visual: "BIOV_EVO" },

/* ---------------- UNIT 10 ---------------- */
{ id: "bio-10", course: "Biology", unit: 10, title: "Ecology: Energy Flow, Food Webs & Matter Cycles", standards: "HS-LS2-3, HS-LS2-4, HS-LS2-5",
  bigIdea: "Energy enters most ecosystems as sunlight, is captured by producers, and flows through consumers. Only about 10% of the energy passes to the next level; the rest is used for life processes or lost as heat. Matter (carbon, nitrogen, water) is not lost: it cycles through living things and the environment.",
  tips: "Arrows in a food web point in the direction <b>energy flows: from the eaten to the eater</b> (grass → rabbit). For energy pyramid math, have the student multiply by 0.1 for each step UP the pyramid.",
  vocab: [
    ["producer (autotroph)", "Makes its own food (plants, algae) by photosynthesis."],
    ["consumer (heterotroph)", "Eats other organisms: herbivore, carnivore, omnivore."],
    ["decomposer", "Breaks down dead matter, returning nutrients to the soil (fungi, bacteria)."],
    ["trophic level", "Feeding level: producers (1st), primary consumers (2nd), secondary (3rd), tertiary (4th)."],
    ["food chain / food web", "Chain: one path of energy. Web: many connected chains."],
    ["10% rule", "About 10% of energy moves to the next trophic level; about 90% is used or lost as heat."],
    ["carbon cycle", "Photosynthesis removes CO₂; respiration, decomposition, and burning fossil fuels add CO₂."],
    ["nitrogen cycle", "Bacteria convert N₂ from the air into forms plants can use (nitrogen fixation)."],
    ["biomagnification", "Toxins (like DDT, mercury) become more concentrated at higher trophic levels."]
  ],
  steps: [
    { name: "Energy pyramid math", list: ["Start with the energy at the given level.", "Going UP one level: × 0.1.", "Going DOWN one level: × 10.", "Check: top levels should have much less energy."] },
    { name: "Predicting changes in a food web", list: ["Find the organism that changes.", "Follow arrows forward: what eats it? (those may decrease).", "Follow arrows backward: what does it eat? (those may increase).", "Consider competitors that share the same food."] }
  ],
  examples: [
    { q: "Producers in an ecosystem have 20,000 kcal of energy. How much reaches the secondary consumers?", steps: ["Producers → primary consumers: 20,000 × 0.1 = 2,000 kcal.", "Primary → secondary: 2,000 × 0.1 = 200 kcal."], answer: "About 200 kcal" },
    { q: "In a web where grass → rabbits → foxes and grass → mice → foxes, what happens if a disease kills most rabbits?", steps: ["Foxes lose a food source → fox population may decrease.", "Foxes eat more mice → mice may decrease.", "Less grazing → grass may increase."], answer: "Foxes likely decrease, mice may decrease from extra predation, and grass may increase." },
    { q: "How does burning fossil fuels affect the carbon cycle?", steps: ["Fossil fuels store carbon from ancient organisms.", "Burning releases that carbon as CO₂ much faster than it’s removed.", "More CO₂ in the atmosphere → increased greenhouse effect."], answer: "It moves stored carbon into the atmosphere as CO₂, increasing atmospheric CO₂ and contributing to climate change." }
  ],
  mistakes: [
    ["Draws arrows from predator to prey.", "“Arrows show energy flow. Does energy go from the fox to the rabbit or the rabbit to the fox?”"],
    ["Says energy is recycled by decomposers.", "“Decomposers recycle MATTER (nutrients). Energy is lost as heat.”"],
    ["Multiplies by 10 going up the pyramid.", "“Should a hawk level have more energy than the grass level? Only 10% moves up.”"],
    ["Leaves decomposers out of the cycle.", "“What happens to dead organisms? Who returns the nutrients?”"]
  ],
  ask: ["Which way does energy flow in this arrow?", "What trophic level is this organism?", "Going up or down the pyramid?", "What else eats this, and what does it eat?", "Is this question about energy or matter?"],
  check: [
    { q: "Primary consumers have 500 kcal. Tertiary consumers?", a: "5 kcal" },
    { q: "Two processes that add CO₂ to the air?", a: "Cellular respiration, decomposition, burning fossil fuels (any two)" },
    { q: "Where does most energy go at each level?", a: "Used for life processes and lost as heat" }
  ],
  visual: "BIOV_PYRAMID" },

/* ---------------- UNIT 11 ---------------- */
{ id: "bio-11", course: "Biology", unit: 11, title: "Populations, Biodiversity & Human Impact", standards: "HS-LS2-1, HS-LS2-2, HS-LS2-6, HS-LS2-7, HS-LS4-6",
  bigIdea: "Populations grow until limited by resources. The carrying capacity is the largest population an environment can support. Limiting factors (food, space, predators, disease) keep populations in check. Humans affect ecosystems through habitat loss, pollution, invasive species, and climate change, and biodiversity makes ecosystems more stable.",
  tips: "Have the student label any population graph with <b>exponential growth (J-curve), logistic growth (S-curve), and carrying capacity (K)</b>. For human-impact questions, use a cause → effect → solution chain, and push for a specific example.",
  vocab: [
    ["population", "All individuals of one species in one area."],
    ["exponential growth", "J-shaped curve: unlimited resources, growth speeds up."],
    ["logistic growth", "S-shaped curve: growth slows and levels off at the carrying capacity."],
    ["carrying capacity (K)", "The maximum population size an environment can support long-term."],
    ["density-dependent factor", "Effect depends on crowding: food, disease, competition, predation."],
    ["density-independent factor", "Affects populations regardless of size: natural disasters, weather."],
    ["biodiversity", "The variety of species (and genes, ecosystems) in an area. More biodiversity → more stable ecosystem."],
    ["invasive species", "A non-native species that spreads and harms the ecosystem (often has no natural predators)."],
    ["ecological succession", "Primary: starts on bare rock (pioneer species like lichens). Secondary: after a disturbance where soil remains (fire)."],
    ["keystone species", "A species with a large effect on its ecosystem (sea otters keep sea urchins in check, protecting kelp forests)."]
  ],
  steps: [
    { name: "Reading a population graph", list: ["Find where growth is fastest (steepest part).", "Find where it levels off → carrying capacity.", "Look for drops: what limiting factor could explain them?", "Predator-prey graphs: predator peaks come after prey peaks."] },
    { name: "Human impact question (cause → effect → solution)", list: ["Name the human activity specifically.", "Explain the effect on organisms or the ecosystem.", "Connect to biodiversity or stability.", "Propose a realistic solution and explain a trade-off."] }
  ],
  examples: [
    { q: "A deer population grows rapidly, then levels off around 800. What is 800, and what might limit it?", steps: ["Leveling off at a maximum → carrying capacity.", "Limiting factors: food, space, predators, disease."], answer: "800 is the carrying capacity; limited by food supply (or space, predators, disease)." },
    { q: "Why do predator populations rise and fall a little after prey populations?", steps: ["More prey → more food → predators reproduce more (takes time).", "More predators → prey decrease.", "Less prey → predators decrease, after a delay."], answer: "Predators depend on prey for food, so their numbers respond to prey numbers after a time lag." },
    { q: "Explain how an invasive species like zebra mussels can harm an ecosystem.", steps: ["Cause: introduced with no natural predators.", "Effect: population explodes, outcompetes native species for food (plankton).", "Result: native species decline → lower biodiversity."], answer: "With no predators, zebra mussels outcompete natives for food, reducing biodiversity and disrupting the food web." }
  ],
  mistakes: [
    ["Says a population will grow forever.", "“What would run out first? Every environment has a carrying capacity.”"],
    ["Mixes up density-dependent and independent factors.", "“Does crowding make it worse? Then it’s density-dependent.”"],
    ["Vague human-impact answers (“pollution is bad”).", "“What kind of pollution? Which organisms? What happens to them?”"],
    ["Thinks predators always wipe out prey.", "“What happens to predators as prey get scarce?”"]
  ],
  ask: ["Where does the graph level off? What is that called?", "What could be limiting this population?", "Does this factor depend on how crowded it is?", "What specific human activity is causing this?", "What would a solution cost or trade off?"],
  check: [
    { q: "S-shaped growth curve is called?", a: "Logistic growth" },
    { q: "Is a wildfire density-dependent or independent?", a: "Density-independent" },
    { q: "First organisms in primary succession?", a: "Pioneer species, like lichens and mosses" }
  ],
  visual: "BIOV_POP" }
);

/* ===== Biology visuals ===== */
(function () {
  const t = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="${(o && o.fs) || 12}" text-anchor="${(o && o.a) || "middle"}" font-weight="${o && o.b ? 700 : 400}" fill="${(o && o.c) || "#333"}">${s}</text>`;
  const ln = (x1, y1, x2, y2, c, w, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || "#333"}" stroke-width="${w || 2}"${d ? ' stroke-dasharray="5 4"' : ""}/>`;
  const rect = (x, y, w, h, f, s, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r ?? 10}" fill="${f || "#fff"}" stroke="${s || "#333"}" stroke-width="2"/>`;
  const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 9; return ln(x1, y1, x2, y2, c, 2.5) + `<polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)} ${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}" fill="${c || "#333"}"/>`; };
  const svg = (w, h, inner, alt) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${alt}" style="background:#fff;border-radius:12px;max-width:100%;height:auto">${inner}</svg>`;
  const note = s => `<p style="text-align:center;margin:6px 0 0;font-size:.9rem">${s}</p>`;
  const table = rows => `<table style="border-collapse:collapse;font-size:.92rem;max-width:560px">${rows.map((r, i) => `<tr>${r.map(c => `<${i ? "td" : "th"} style="border:1px solid #ccc;padding:6px 8px;text-align:left;vertical-align:top;background:${i ? "#fff" : "#f3f3f6"};color:#222">${c}</${i ? "td" : "th"}>`).join("")}</tr>`).join("")}</table>`;
  const BLUE = "#2b7de9", PINK = "#e8368f", ORANGE = "#e08a00", GREEN = "#1aa36f", PURPLE = "#8a54e0", RED = "#d0453a";
  /* simple x/y plot (axes at the bottom-left, not through 0) */
  const plot = (o) => {
    const W = o.w || 360, H = o.h || 240, L = 50, B = 40, T = 20, R = 16, [x0, x1] = o.x, [y0, y1] = o.y;
    const X = v => L + (v - x0) / (x1 - x0) * (W - L - R), Y = v => H - B - (v - y0) / (y1 - y0) * (H - B - T);
    let g = ln(L, T, L, H - B, "#333") + ln(L, H - B, W - R, H - B, "#333");
    (o.xt || []).forEach(v => g += ln(X(v), H - B, X(v), H - B + 5, "#333", 1) + t(X(v), H - B + 17, v, { fs: 10, c: "#555" }));
    (o.yt || []).forEach(v => g += ln(L - 5, Y(v), L, Y(v), "#333", 1) + t(L - 8, Y(v) + 4, v, { fs: 10, c: "#555", a: "end" }));
    g += t((L + W - R) / 2, H - 6, o.xl, { fs: 11, b: 1 }) + `<text x="14" y="${(T + H - B) / 2}" font-size="11" font-weight="700" fill="#333" text-anchor="middle" transform="rotate(-90 14 ${(T + H - B) / 2})">${o.yl}</text>`;
    (o.fns || []).forEach(F => { let d = "", on = false; for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240, y = F.f(x); if (y > y1 || y < y0) { on = false; continue; } d += (on ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); on = true; } g += `<path d="${d}" fill="none" stroke="${F.c || BLUE}" stroke-width="3"${F.dash ? ' stroke-dasharray="6 4"' : ""}/>`; });
    (o.extra || []).forEach(e => g += e(X, Y));
    return svg(W, H, g, o.alt);
  };

  const cell = (() => {
    let g = "";
    /* animal cell */
    g += `<ellipse cx="150" cy="140" rx="120" ry="100" fill="#fde9ef" stroke="#333" stroke-width="2.5"/>` + t(150, 26, "Animal cell", { b: 1, fs: 14 });
    g += `<circle cx="140" cy="135" r="32" fill="#d9c7f5" stroke="${PURPLE}" stroke-width="2"/>` + t(140, 139, "nucleus", { fs: 11, b: 1, c: PURPLE });
    g += `<ellipse cx="205" cy="95" rx="24" ry="12" fill="#ffd9a8" stroke="${ORANGE}" stroke-width="2"/>` + t(205, 122, "mitochondrion", { fs: 10, c: ORANGE });
    g += `<path d="M70 170 q15 -12 30 0 q15 12 30 0" fill="none" stroke="${BLUE}" stroke-width="3"/>` + t(100, 195, "ER / ribosomes", { fs: 10, c: BLUE });
    g += `<path d="M190 175 q15 -6 30 0 M193 183 q12 -5 24 0 M196 191 q9 -4 18 0" fill="none" stroke="${GREEN}" stroke-width="3"/>` + t(205, 210, "Golgi", { fs: 10, c: GREEN });
    g += t(150, 258, "cell membrane only", { fs: 11 });
    /* plant cell */
    g += rect(320, 30, 250, 220, "#e3f6ea", "#1d7a4a", 6) + `<rect x="328" y="38" width="234" height="204" rx="4" fill="#effaf2" stroke="#333" stroke-width="1.5"/>` + t(445, 22, "Plant cell", { b: 1, fs: 14 });
    g += rect(410, 70, 120, 120, "#cfe6ff", BLUE, 14) + t(470, 134, "central vacuole", { fs: 11, b: 1, c: BLUE });
    g += `<circle cx="370" cy="90" r="22" fill="#d9c7f5" stroke="${PURPLE}" stroke-width="2"/>` + t(370, 94, "nucleus", { fs: 10, b: 1, c: PURPLE });
    [[360, 160], [380, 215], [520, 220]].forEach(([x, y]) => g += `<ellipse cx="${x}" cy="${y}" rx="20" ry="10" fill="#7fd39a" stroke="#1d7a4a" stroke-width="2"/>`);
    g += t(360, 185, "chloroplast", { fs: 10, c: "#1d7a4a", b: 1 });
    g += `<ellipse cx="470" cy="215" rx="20" ry="9" fill="#ffd9a8" stroke="${ORANGE}" stroke-width="2"/>`;
    g += t(445, 268, "cell wall + membrane", { fs: 11 });
    return svg(600, 280, g, "simple animal cell and plant cell with labeled organelles") + note("Plant cells add a cell wall, chloroplasts, and a large central vacuole. Both have a nucleus, mitochondria, ribosomes, ER, Golgi, and a membrane.");
  })();

  const osmo = (() => {
    const box = (x, title, sub, r, arrows, col) => {
      let g = rect(x, 40, 170, 170, "#eef6ff", "#7aa7d9", 12) + t(x + 85, 26, title, { b: 1, fs: 13, c: col }) + t(x + 85, 232, sub, { fs: 11 });
      g += `<circle cx="${x + 85}" cy="125" r="${r}" fill="#f8c9cf" stroke="${RED}" stroke-width="2.5"/>`;
      arrows.forEach(([x1, y1, x2, y2]) => g += arrow(x + x1, y1, x + x2, y2, BLUE));
      return g;
    };
    let g = box(10, "Hypotonic outside", "water moves IN → swells", 52, [[15, 125, 28, 125], [155, 125, 142, 125], [85, 50, 85, 68]], BLUE);
    g += box(205, "Isotonic outside", "no net movement", 42, [[30, 125, 40, 125], [50, 125, 40, 125]], GREEN);
    g += box(400, "Hypertonic outside", "water moves OUT → shrinks", 30, [[60, 125, 25, 125], [110, 125, 145, 125], [85, 100, 85, 62]], RED);
    return svg(580, 245, g, "a red blood cell in hypotonic, isotonic and hypertonic solutions") + note("Water follows solute: it moves toward the side with MORE dissolved particles.");
  })();

  const photo = (() => {
    let g = rect(20, 70, 200, 110, "#e3f6ea", GREEN) + t(120, 100, "Photosynthesis", { b: 1, fs: 14, c: "#1d7a4a" }) + t(120, 122, "chloroplast", { fs: 11 }) + t(120, 146, "light energy → glucose", { fs: 11 });
    g += rect(360, 70, 200, 110, "#fff1df", ORANGE) + t(460, 100, "Cellular respiration", { b: 1, fs: 14, c: "#a35c00" }) + t(460, 122, "mitochondria", { fs: 11 }) + t(460, 146, "glucose → ATP (+ heat)", { fs: 11 });
    g += arrow(225, 95, 355, 95, GREEN) + t(290, 85, "C₆H₁₂O₆ + O₂", { b: 1, fs: 12, c: GREEN });
    g += arrow(355, 160, 225, 160, ORANGE) + t(290, 182, "CO₂ + H₂O", { b: 1, fs: 12, c: ORANGE });
    g += t(120, 40, "☀️ light in", { fs: 13, b: 1 }) + arrow(120, 46, 120, 66, "#c9a400") + t(460, 225, "ATP for the cell", { fs: 12, b: 1 }) + arrow(460, 184, 460, 210, PURPLE);
    return svg(580, 240, g, "photosynthesis and cellular respiration as a cycle") + note("The products of one are the reactants of the other. Matter cycles; energy flows in as light and out as heat.");
  })();

  const dna = (() => {
    const rows = [["DNA template", "TAC", "GGA", "TTC", "ACT", PURPLE], ["mRNA", "AUG", "CCU", "AAG", "UGA", BLUE], ["Amino acid", "Met (start)", "Pro", "Lys", "STOP", GREEN]];
    let g = "";
    rows.forEach((r, i) => { const y = 40 + i * 70; g += t(20, y + 24, r[0], { a: "start", b: 1, fs: 12, c: r[5] });
      for (let j = 1; j <= 4; j++) g += rect(120 + (j - 1) * 110, y, 96, 38, "#fff", r[5], 8) + t(168 + (j - 1) * 110, y + 24, r[j], { b: 1, fs: 13, c: r[5] });
      if (i < 2) g += arrow(300, y + 42, 300, y + 66, "#555") + t(310, y + 58, i ? "translation (ribosome)" : "transcription (nucleus)", { a: "start", fs: 11 }); });
    return svg(580, 250, g, "DNA template transcribed into mRNA and translated into amino acids") + note("In RNA, A pairs with U. Read mRNA three bases at a time (codons).");
  })();

  const punnett = (() => {
    const x = 120, y = 50, s = 80; let g = t(x + s, 22, "Bb × Bb", { b: 1, fs: 15 });
    g += t(x + s / 2, y - 8, "B", { b: 1, fs: 16, c: BLUE }) + t(x + 1.5 * s, y - 8, "b", { b: 1, fs: 16, c: BLUE }) + t(x - 16, y + s / 2 + 6, "B", { b: 1, fs: 16, c: PINK }) + t(x - 16, y + 1.5 * s + 6, "b", { b: 1, fs: 16, c: PINK });
    [["BB", 0, 0, "#ffe0b8"], ["Bb", 1, 0, "#ffe0b8"], ["Bb", 0, 1, "#ffe0b8"], ["bb", 1, 1, "#cfe6ff"]].forEach(([l, i, j, f]) => g += rect(x + i * s, y + j * s, s, s, f, "#333", 0) + t(x + i * s + s / 2, y + j * s + s / 2 + 7, l, { b: 1, fs: 20 }));
    g += t(330, 90, "Genotypes: 1 BB : 2 Bb : 1 bb", { a: "start", fs: 13 }) + t(330, 115, "Phenotypes: 3 brown : 1 blue", { a: "start", fs: 13 }) + t(330, 140, "Each box = 25%", { a: "start", fs: 13, b: 1 });
    return svg(560, 230, g, "Punnett square for two heterozygous parents");
  })();

  const pyramid = (() => {
    const lv = [["Producers", "10,000 kcal", GREEN, 440], ["Primary consumers", "1,000 kcal", "#7cbf3a", 340], ["Secondary consumers", "100 kcal", ORANGE, 240], ["Tertiary consumers", "10 kcal", RED, 140]];
    let g = "";
    lv.forEach(([n, e, c, w], i) => { const y = 210 - i * 50; g += `<rect x="${280 - w / 2}" y="${y}" width="${w}" height="44" fill="${c}" opacity=".85" rx="4"/>` + t(280, y + 19, n, { b: 1, fs: 12, c: "#fff" }) + t(280, y + 35, e, { fs: 11, c: "#fff" }); });
    g += arrow(520, 250, 520, 70, "#555") + t(530, 160, "× 0.1", { a: "start", b: 1 }) + t(530, 176, "each level", { a: "start", fs: 11 });
    return svg(600, 270, g, "energy pyramid showing 10 percent of energy passing to each higher level") + note("About 90% of the energy at each level is used for life processes or lost as heat.");
  })();

  const div = table([["", "Mitosis", "Meiosis"], ["Purpose", "Growth & repair", "Make gametes (egg, sperm)"], ["Divisions", "1", "2"], ["Cells made", "2", "4"], ["Chromosome number", "Same as parent (diploid, 46 in humans)", "Half (haploid, 23 in humans)"], ["Identical?", "Yes", "No (crossing over + independent assortment)"], ["Phases", "Prophase → Metaphase (middle) → Anaphase (apart) → Telophase", "PMAT twice (I and II)"]]);

  const V = {
    BIOV_VARS: table([["Part", "Question to ask", "Example (fertilizer & bean plants)"], ["Independent variable (x-axis)", "What did they change on purpose?", "Amount of fertilizer"], ["Dependent variable (y-axis)", "What did they measure?", "Plant height"], ["Controlled variables", "What stayed the same?", "Water, light, soil, pot size"], ["Control group", "Which group got no treatment?", "0 mL fertilizer"], ["CER", "Claim → Evidence (data) → Reasoning (science)", "“Plants with 20 mL grew 4 cm taller because…”"]]),
    BIOV_ENZ: plot({ x: [0, 80], y: [0, 100], xt: [0, 20, 40, 60, 80], yt: [0, 50, 100], xl: "Temperature (°C)", yl: "Enzyme activity", fns: [{ f: x => (x <= 37 ? 95 * Math.exp(-((x - 37) ** 2) / 500) : 95 * Math.exp(-((x - 37) ** 2) / 90)) }],
      extra: [(X, Y) => ln(X(37), Y(0), X(37), Y(95), PINK, 1.5, 1) + t(X(37), Y(98) - 2, "optimal ≈ 37 °C", { b: 1, fs: 11, c: PINK }) + t(X(66), Y(45), "denatured", { b: 1, fs: 11, c: RED }) + t(X(4), Y(80), "slow molecules", { fs: 11, c: BLUE, a: "start" })], alt: "enzyme activity rising to a peak at 37 degrees then dropping" }) + note("Activity rises with temperature until the optimum, then drops fast as the enzyme denatures."),
    BIOV_CELL: cell,
    BIOV_OSMO: osmo,
    BIOV_PHOTO: photo,
    BIOV_DIV: div,
    BIOV_DNA: dna,
    BIOV_PUNNETT: punnett,
    BIOV_EVO: plot({ x: [0, 10], y: [0, 1.1], xt: [], yt: [], xl: "Trait value (e.g., light → dark moth color)", yl: "Number of individuals", fns: [{ f: x => Math.exp(-((x - 3.5) ** 2) / 2), c: "#999", dash: 1 }, { f: x => Math.exp(-((x - 6.5) ** 2) / 2), c: PINK }],
      extra: [(X, Y) => t(X(3.5), Y(1.05), "before", { b: 1, fs: 11, c: "#777" }) + t(X(6.5), Y(1.05), "many generations later", { b: 1, fs: 11, c: PINK }) + arrow(X(4.3), Y(0.55), X(5.7), Y(0.55), "#555")], alt: "a bell curve of a trait shifting to the right over generations" }) + note("Directional selection: when darker individuals survive and reproduce more, the whole population’s average shifts."),
    BIOV_PYRAMID: pyramid,
    BIOV_POP: plot({ x: [0, 20], y: [0, 1000], xt: [0, 5, 10, 15, 20], yt: [0, 400, 800], xl: "Time (years)", yl: "Population size", fns: [{ f: x => 800 / (1 + 39 * Math.exp(-0.5 * x)), c: BLUE }, { f: x => 20 * Math.exp(0.5 * x), c: ORANGE, dash: 1 }],
      extra: [(X, Y) => ln(X(0), Y(800), X(20), Y(800), GREEN, 2, 1) + t(X(19.5), Y(800) - 6, "carrying capacity K = 800", { a: "end", b: 1, fs: 11, c: GREEN }) + t(X(7.4), Y(930), "exponential (J)", { a: "end", b: 1, fs: 11, c: ORANGE }) + t(X(13), Y(700), "logistic (S)", { a: "start", b: 1, fs: 11, c: BLUE })], alt: "exponential J curve and logistic S curve leveling off at carrying capacity" })
  };
  (window.TUTOR_UNITS || []).forEach(u => { if (u.course === "Biology" && V[u.visual]) u.visual = V[u.visual]; });
})();
