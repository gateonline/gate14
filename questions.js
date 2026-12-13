const questions = [

  // Q1 — MCQ — 1 MARK
  {
    question: "Which polymer is most likely to release hydrogen chloride (HCl) during thermal decomposition?",
    options: [
      "Polyethylene",
      "Polypropylene",
      "Polyvinyl chloride",
      "Polystyrene"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "PVC contains chlorine atoms in its repeating unit. Its thermal degradation initially involves dehydrochlorination, resulting in the release of HCl. This can cause corrosion and environmental problems."
  },

  // Q2 — MCQ — 1 MARK
  {
    question: "Feedstock recycling of poly(ethylene terephthalate) is carried out by [G-24]",
    options: [
      "Hydrogenation",
      "Dehydrogenation",
      "Hydrolysis",
      "Ozonation"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Feedstock recycling of PET involves chemically breaking down the polymer into useful chemical building blocks. PET is a polyester containing ester linkages. During hydrolysis, these ester bonds are broken using water. The reaction produces terephthalic acid (TPA) and ethylene glycol (EG)."
  },

  // Q3 — MCQ — 1 MARK
  {
    question: "Which of the following recycling processes involves the use of methanol to depolymerise PET?",
    options: [
      "Hydrolysis",
      "Glycolysis",
      "Methanolysis",
      "Pyrolysis"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Methanolysis uses methanol to break the ester linkages in PET. The major products are dimethyl terephthalate (DMT) and ethylene glycol."
  },

  // Q4 — MCQ — 1 MARK
  {
    question: "Pyrolysis of waste plastics is generally carried out in:",
    options: [
      "An oxygen-rich atmosphere",
      "The absence or near-absence of oxygen",
      "A highly humid atmosphere",
      "A strongly alkaline aqueous medium"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Pyrolysis is the thermal decomposition of organic materials in the absence or near-absence of oxygen. It can produce liquid hydrocarbons or pyrolysis oil, non-condensable gases and solid char. If sufficient oxygen is supplied, combustion occurs instead."
  },

  // Q5 — MCQ — 1 MARK
  {
    question: "Which technique is commonly used for identifying different polymer types based on their characteristic molecular vibrations?",
    options: [
      "X-ray diffraction",
      "FTIR spectroscopy",
      "Magnetic separation",
      "Centrifugation"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "FTIR (Fourier Transform Infrared Spectroscopy) identifies polymers using their characteristic infrared absorption bands. Examples include PE: characteristic CH₂ stretching and bending bands; PP: characteristic methyl-group absorption bands; PET: strong carbonyl (C=O) absorption; PVC: characteristic C–Cl-related absorption in the fingerprint region."
  },

  // Q6 — MCQ — 1 MARK
  {
    question: "Triboelectric separation is based on differences in:",
    options: [
      "Melting temperature",
      "Electrical charging behaviour",
      "Molecular weight",
      "Thermal conductivity"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "When two materials come into contact and separate, they can acquire different electrical charges due to electron transfer. The charged particles can then be separated using an electric field. This technique can be used to separate mixed plastic flakes."
  },

  // Q7 — MCQ — 1 MARK
  {
    question: "Which of the following is generally NOT a suitable method for separating PE and PP based solely on density?",
    options: [
      "Float-sink separation in water",
      "Density-based separation",
      "Near-infrared sorting",
      "Advanced selective-density separation"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Both PE and PP generally have densities below that of water, so both tend to float. Therefore, ordinary water float-sink separation cannot reliably distinguish them. NIR sorting or specialised density-based methods can be used."
  },

  // Q8 — MCQ — 1 MARK
  {
    question: "The principal limitation of mechanical recycling is that:",
    options: [
      "It always produces toxic gases",
      "Polymer properties may deteriorate after repeated processing",
      "It cannot process thermoplastics",
      "It always requires complete depolymerisation"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Mechanical recycling generally involves sorting, cleaning, shredding, melting and reprocessing. Repeated processing can cause chain degradation and loss of properties. Unlike chemical recycling, mechanical recycling does not normally convert the polymer back into its original monomers."
  },

  // Q9 — MCQ — 1 MARK
  {
    question: "Which of the following is considered a secondary microplastic source?",
    options: [
      "Plastic pellets used in manufacturing",
      "Microbeads intentionally added to products",
      "Breakdown of discarded plastic bottles",
      "Virgin resin granules"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Secondary microplastics form when larger plastic objects break down due to UV radiation, mechanical abrasion, weathering and other environmental processes. Primary microplastics are manufactured at small sizes or intentionally added to products."
  },

  // Q10 — MCQ — 1 MARK
  {
    question: "The term biodegradable polymer refers to a polymer that:",
    options: [
      "Dissolves completely in water",
      "Can be broken down by microorganisms under suitable conditions",
      "Can be melted repeatedly without degradation",
      "Always decomposes within a few days"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Biodegradation involves the breakdown of polymer structures by microorganisms or their enzymes into simpler substances. The rate depends on temperature, moisture, oxygen availability, microorganisms and polymer structure. Biodegradable does not necessarily mean rapidly degradable in the natural environment."
  },

  // Q11 — MCQ — 1 MARK
  {
    question: "Which of the following is a major environmental concern associated with uncontrolled plastic waste disposal?",
    options: [
      "Increased soil permeability in every case",
      "Microplastic formation and ecosystem contamination",
      "Complete conversion into harmless monomers",
      "Elimination of greenhouse gas emissions"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Plastic waste can fragment into microplastics and nanoplastics. These particles can enter soil, freshwater and marine ecosystems. Additives and associated contaminants may also contribute to environmental risks."
  },

  // Q12 — MCQ — 1 MARK
  {
    question: "Which analytical technique is particularly useful for determining the elemental composition of plastic waste?",
    options: [
      "EDS",
      "DSC",
      "DMA",
      "TGA"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Energy-dispersive X-ray spectroscopy (EDS) identifies elements based on their characteristic X-ray emissions. It can help detect elements such as chlorine in PVC or bromine in certain flame-retardant-containing plastics. EDS is an elemental analysis technique, not a direct method for identifying the complete polymer molecular structure."
  },

  // Q13 — MCQ — 1 MARK
  {
    question: "Differential scanning calorimetry (DSC) is useful for identifying polymers based on their:",
    options: [
      "Density alone",
      "Thermal transitions",
      "Electrical conductivity",
      "Surface roughness"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "DSC measures heat flow associated with thermal transitions. Important characteristics include glass transition temperature (Tg), melting temperature (Tm), crystallisation temperature (Tc), and enthalpy of melting and crystallisation. These properties help distinguish polymer types and assess crystallinity."
  },

  // Q14 — MCQ — 1 MARK
  {
    question: "Which technique is most appropriate for determining the thermal stability of a polymer by measuring mass loss with temperature?",
    options: [
      "FTIR",
      "TGA",
      "XRD",
      "SEM"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Thermogravimetric analysis (TGA) measures the change in sample mass as a function of temperature or time under a controlled atmosphere. It is used to determine thermal decomposition temperature, moisture and volatile content, filler and ash content, and degradation behaviour."
  },

  // Q15 — MCQ — 1 MARK
  {
    question: "A polymer mixture contains PE and PET. Which technique can separate these polymers based on their density difference?",
    options: [
      "Float-sink separation",
      "Magnetic separation",
      "Filtration alone",
      "Electrolysis"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "PE has a density below that of water, while PET has a density above it. Therefore, in a suitable water-based float-sink system, PE floats and PET sinks. This is one of the most common physical separation techniques in plastic recycling."
  },

  // Q16 — MCQ — 1 MARK
  {
    question: "Which of the following is the main purpose of washing plastic flakes before mechanical recycling?",
    options: [
      "Increase molecular weight",
      "Remove dirt, labels, adhesives and contaminants",
      "Convert thermoplastics into thermosets",
      "Increase the degree of polymerisation"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Washing improves the quality of recycled plastic by removing contaminants. It can reduce defects, discolouration and processing problems in the final product."
  },

  // Q17 — MCQ — 1 MARK
  {
    question: "Which of the following operations is generally performed first in a mechanical plastic recycling plant?",
    options: [
      "Polymerisation",
      "Sorting and collection",
      "Injection moulding",
      "Chemical depolymerisation"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "A typical mechanical recycling sequence is: Collection → Sorting → Washing → Shredding/granulation → Drying → Extrusion → Pelletisation → Product manufacturing. The exact sequence may vary depending on the type and condition of waste."
  },

  // Q18 — MCQ — 1 MARK
  {
    question: "The addition of antioxidants during polymer recycling primarily helps to:",
    options: [
      "Increase density",
      "Prevent or reduce oxidative degradation",
      "Increase chlorine content",
      "Promote chain scission"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Antioxidants inhibit oxidation during processing and service. They can interrupt free-radical reactions and reduce polymer degradation caused by heat and oxygen."
  },

  // Q19 — MCQ — 1 MARK
  {
    question: "Which of the following is most likely to cause hydrolytic degradation during melt processing?",
    options: [
      "Moisture in PET",
      "Nitrogen atmosphere",
      "Reduced processing temperature",
      "Absence of water"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "PET contains hydrolysable ester linkages. When moisture is present during high-temperature melt processing, ester bonds can break, reducing molecular weight and intrinsic viscosity. This is why PET flakes are dried before extrusion or injection moulding."
  },

  // Q20 — MCQ — 1 MARK
  {
    question: "Why is vacuum venting used during the extrusion of recycled plastics?",
    options: [
      "To increase polymer density",
      "To remove moisture, gases and volatile contaminants",
      "To increase the chlorine content",
      "To prevent melting"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Vacuum venting helps remove moisture, entrapped gases and volatile degradation products from molten polymer. This improves the quality and reduces defects in the recycled material."
  },

  // Q21 — MCQ — 2 MARKS
  {
    question: "Which of the following is a likely consequence of chain scission in a polymer?",
    options: [
      "Increase in molecular weight",
      "Decrease in molecular weight",
      "Formation of an infinite crosslinked network in every case",
      "Complete elimination of polymer degradation"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Chain scission breaks the polymer backbone into shorter chains. Consequences can include lower molecular weight, lower melt viscosity, reduced tensile strength and toughness, and changes in processability. Crosslinking can occur in some polymers and conditions, but it is a different degradation mechanism."
  },

  // Q22 — MCQ — 2 MARKS
  {
    question: "Which polymer is particularly susceptible to hydrolytic degradation during melt processing if it is not adequately dried?",
    options: [
      "PET",
      "PTFE",
      "Polyethylene",
      "Polypropylene"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "PET is a polyester with hydrolysable ester bonds. Moisture at high processing temperatures can break these bonds and reduce molecular weight. Polyamides and other moisture-sensitive polymers also require appropriate drying before processing."
  },

  // Q23 — MCQ — 2 MARKS
  {
    question: "Grinding of thermoset waste followed by its incorporation into a new polymer is an example of:",
    options: [
      "Mechanical recycling",
      "Monomer recovery",
      "Hydrolysis",
      "Methanolysis"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Thermoset waste can be ground into powder or particles and reused as fillers or reinforcement in new materials. This is a form of mechanical recycling, although the original thermoset network is not converted back into a melt-processable polymer."
  },

  // Q24 — MCQ — 2 MARKS
  {
    question: "Which of the following polymers contains ester linkages that can be cleaved by hydrolysis?",
    options: [
      "PET",
      "PE",
      "PP",
      "PTFE"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "PET is a polyester. Its repeating units contain ester linkages, which can be cleaved by hydrolysis. PE, PP and PTFE have carbon–carbon or carbon–fluorine backbones and do not undergo the same conventional ester hydrolysis reaction."
  },

  // Q25 — MCQ — 2 MARKS
  {
    question: "The chemical recycling of nylon-6 can recover which of the following monomers?",
    options: [
      "Ethylene glycol",
      "Caprolactam",
      "Terephthalic acid",
      "Styrene"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Nylon-6 can be depolymerised through suitable chemical or thermal routes to recover caprolactam, its cyclic monomer. Caprolactam can subsequently be used to manufacture nylon-6 again."
  },

  // Q26 — MCQ — 2 MARKS
  {
    question: "Which of the following is an example of solvolysis?",
    options: [
      "Breaking polymer chains using a suitable solvent and chemical reaction",
      "Grinding plastic into powder",
      "Melting plastic in an extruder",
      "Sorting plastic using a conveyor belt"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Solvolysis uses solvents, often with catalysts, heat or pressure, to break down polymer structures. It is particularly relevant to the recycling of certain thermosets and composites."
  },

  // Q27 — MCQ — 2 MARKS
  {
    question: "Which of the following is NOT a typical product of plastic pyrolysis?",
    options: [
      "Liquid hydrocarbons",
      "Non-condensable gases",
      "Char",
      "Pure polymer monomers in every case"
    ],
    answer: 3,
    type: "MCQ",
    marks: 2,
    explanation: "Pyrolysis produces a mixture of liquid, gaseous and solid products. The composition depends on the polymer, temperature, residence time and reactor conditions. It does not necessarily produce pure monomers."
  },

  // Q28 — MCQ — 2 MARKS
  {
    question: "Which ISO standard is commonly associated with the principles and framework of Life Cycle Assessment?",
    options: [
      "ISO 9001",
      "ISO 14001",
      "ISO 14040",
      "ISO 45001"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "ISO 14040 describes the principles and framework of LCA. ISO 14044 provides requirements and guidelines for conducting LCA. ISO 9001: Quality management. ISO 14001: Environmental management systems. ISO 45001: Occupational health and safety."
  },

  // Q29 — MCQ — 2 MARKS
  {
    question: "In LCA, allocation is required when:",
    options: [
      "A product system has multiple outputs or functions",
      "The polymer has no melting temperature",
      "The material is completely pure",
      "No energy is consumed"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Allocation is used to divide environmental burdens among multiple products or outputs from a process. For example, a recycling process may produce several valuable chemical products. The environmental impacts must be appropriately assigned among them."
  },

  // Q30 — MCQ — 2 MARKS
  {
    question: "Which of the following is an example of an environmental impact category in LCA?",
    options: [
      "Global warming potential",
      "Tensile strength",
      "Melt flow index",
      "Glass transition temperature"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Environmental impact categories include global warming potential, ozone depletion, acidification, eutrophication, photochemical ozone formation and resource depletion. Tensile strength, melt flow index and glass transition temperature are material properties, not environmental impact categories."
  },

  // Q31 — MCQ — 2 MARKS
  {
    question: "Match Column I with Column II.\n\nColumn I:\nA. Primary recycling\nB. Secondary recycling\nC. Tertiary recycling\nD. Quaternary recycling\n\nColumn II:\n1. Energy recovery\n2. Chemical conversion into feedstock\n3. Reprocessing relatively clean scrap into similar-quality products\n4. Mechanical recycling into products, often of lower or different quality",
    options: [
      "A–3, B–4, C–2, D–1",
      "A–4, B–3, C–1, D–2",
      "A–2, B–1, C–4, D–3",
      "A–1, B–2, C–3, D–4"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Primary recycling involves reprocessing relatively clean scrap into similar-quality products. Secondary recycling involves mechanical recycling into products that may be of lower or different quality. Tertiary recycling involves chemical conversion into feedstock. Quaternary recycling refers to energy recovery."
  },

  // Q32 — MCQ — 2 MARKS
  {
    question: "Match Column I with Column II.\n\nColumn I:\nA. Hydrolysis\nB. Glycolysis\nC. Methanolysis\nD. Solvolysis\n\nColumn II:\n1. Methanol\n2. Water\n3. Ethylene glycol\n4. Suitable solvent",
    options: [
      "A–2, B–3, C–1, D–4",
      "A–3, B–1, C–4, D–2",
      "A–1, B–2, C–3, D–4",
      "A–4, B–3, C–2, D–1"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Hydrolysis uses water, glycolysis uses ethylene glycol, methanolysis uses methanol, and solvolysis involves the use of a suitable solvent."
  },

  // Q33 — MCQ — 2 MARKS
  {
    question: "When comparing two packaging materials using LCA, which factor is most important for ensuring a fair comparison?",
    options: [
      "Same colour",
      "Same functional unit",
      "Same melting temperature",
      "Same molecular weight"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "A functional unit ensures that the two materials are compared based on the same service or function. For example, comparing the environmental impact of two bags requires considering the same quantity of goods carried and potentially the number of uses."
  }

];
