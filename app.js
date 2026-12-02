// ==========================================
// CATÁLOGO ORGANIZADO — MISCELÁNEA DON PACO (v4)
// Precios al público tomados de los catálogos proporcionados
// ==========================================
const STORE_WHATSAPP = "5214425833586";

const STORE_CATEGORIES = [
  {
    id: "sabritas",
    title: "Botanas Sabritas (Popular, Comparte, Familiar y Más)",
    items: [
      // Popular
      { id: "sab-rc-sal-57", name: "Sabritas RC Sal (57 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 15, desc: "57 g" },
      { id: "sab-rc-jalapeno-57", name: "Sabritas RC Jalapeño (57 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 12, desc: "57 g" },
      { id: "sab-rc-fh-57", name: "Sabritas RC FH (57 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 10, desc: "57 g" },
      { id: "sab-sal-45", name: "Sabritas Sal (45 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 18, desc: "45 g" },
      { id: "sab-crema-especias-42", name: "Sabritas Crema y especias (42 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 14, desc: "42 g" },
      { id: "sab-limon-42", name: "Sabritas Limón (42 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 14, desc: "42 g" },
      { id: "sab-fh-42", name: "Sabritas FH (42 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 12, desc: "42 g" },
      { id: "sab-adobadas-45", name: "Sabritas Adobadas (45 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 16, desc: "45 g" },
      { id: "sab-habanero-42", name: "Sabritas Habanero (42 g)", price: 22.00, subline: "Popular · Sabritas", stockStatus: "in-stock", stockQty: 9, desc: "42 g" },

      { id: "ruff-mc-jalapeno-42", name: "Mega Crunch Jalapeño (42 g)", price: 22.00, subline: "Popular · Ruffles", stockStatus: "in-stock", stockQty: 10, desc: "42 g" },
      { id: "ruff-mc-salsa-roja-42", name: "Mega Crunch Salsa Roja (42 g)", price: 22.00, subline: "Popular · Ruffles", stockStatus: "in-stock", stockQty: 10, desc: "42 g" },
      { id: "ruff-mc-fh-42", name: "Mega Crunch FH (42 g)", price: 22.00, subline: "Popular · Ruffles", stockStatus: "in-stock", stockQty: 8, desc: "42 g" },
      { id: "ruff-sal-48", name: "Ruffles Sal (48 g)", price: 22.00, subline: "Popular · Ruffles", stockStatus: "in-stock", stockQty: 14, desc: "48 g" },
      { id: "ruff-queso-48", name: "Ruffles Queso (48 g)", price: 22.00, subline: "Popular · Ruffles", stockStatus: "in-stock", stockQty: 15, desc: "48 g" },

      { id: "dor-nacho-58", name: "Doritos Nacho (58 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 16, desc: "58 g" },
      { id: "dor-incognita-58", name: "Doritos Incógnita (58 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 11, desc: "58 g" },
      { id: "dor-pizzerola-58", name: "Doritos Pizzerola (58 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 12, desc: "58 g" },
      { id: "dor-3d-50", name: "Doritos 3D (50 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 10, desc: "50 g" },
      { id: "dor-flamin-hot-58", name: "Doritos Flamin Hot (58 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 18, desc: "58 g" },
      { id: "dor-dinamita-70", name: "Doritos Dinamita (70 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 14, desc: "70 g" },
      { id: "dor-dinamita-fh-70", name: "Doritos Dinamita FH (70 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 12, desc: "70 g" },
      { id: "dor-diablo-58", name: "Doritos Diablo (58 g)", price: 22.00, subline: "Popular · Doritos", stockStatus: "in-stock", stockQty: 9, desc: "58 g" },

      { id: "tost-salsa-verde-62", name: "Tostitos Salsa Verde (62 g)", price: 22.00, subline: "Popular · Tostitos", stockStatus: "in-stock", stockQty: 10, desc: "62 g" },
      { id: "tost-fh-62", name: "Tostitos Flaming Hot (62 g)", price: 22.00, subline: "Popular · Tostitos", stockStatus: "in-stock", stockQty: 10, desc: "62 g" },

      { id: "frit-chile-limon-60", name: "Fritos Chile y Limón (60 g)", price: 20.00, subline: "Popular · Fritos", stockStatus: "in-stock", stockQty: 12, desc: "60 g" },
      { id: "frit-sal-60", name: "Fritos Sal (60 g)", price: 20.00, subline: "Popular · Fritos", stockStatus: "in-stock", stockQty: 12, desc: "60 g" },
      { id: "frit-chorizo-chipotle-60", name: "Fritos Chorizo y Chipotle (60 g)", price: 20.00, subline: "Popular · Fritos", stockStatus: "in-stock", stockQty: 9, desc: "60 g" },
      { id: "frit-fh-70", name: "Fritos Flaming Hot (70 g)", price: 20.00, subline: "Popular · Fritos", stockStatus: "in-stock", stockQty: 11, desc: "70 g" },

      { id: "cheet-torcidito-55", name: "Cheetos Torcidito (55 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 14, desc: "55 g" },
      { id: "cheet-fh-52", name: "Cheetos Flamin Hot (52 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 16, desc: "52 g" },
      { id: "cheet-nacho-58", name: "Cheetos Nacho (58 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 14, desc: "58 g" },
      { id: "cheet-bolita-46", name: "Cheetos Bolita (46 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 12, desc: "46 g" },
      { id: "cheet-colmillo-27", name: "Cheetos Colmillo (27 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 10, desc: "27 g" },
      { id: "cheet-palomitas-29", name: "Cheetos Palomitas (29 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 10, desc: "29 g" },
      { id: "cheet-poffs-44", name: "Cheetos Poffs (44 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 12, desc: "44 g" },
      { id: "cheet-puff-fh-42", name: "Cheetos Puff FH (42 g)", price: 18.00, subline: "Popular · Cheetos", stockStatus: "in-stock", stockQty: 11, desc: "42 g" },

      { id: "paket-botanero-81", name: "Paketaxo Botanero (81 g)", price: 25.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 10, desc: "81 g" },
      { id: "paket-mezcladito-81", name: "Paketaxo Mezcladito (81 g)", price: 25.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 10, desc: "81 g" },
      { id: "paket-xtra-fh-81", name: "Paketaxo Xtra FH (81 g)", price: 25.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 8, desc: "81 g" },
      { id: "paket-quexo-65", name: "Paketaxo Quexo (65 g)", price: 25.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 9, desc: "65 g" },
      { id: "churr-limon-70", name: "Churrumais Limón (70 g)", price: 18.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 15, desc: "70 g" },
      { id: "churr-fh-70", name: "Churrumais FH (70 g)", price: 18.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 14, desc: "70 g" },
      { id: "chicharron-cerdo-30", name: "Chicharrón de Cerdo (30 g)", price: 22.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "low-stock", stockQty: 4, desc: "30 g" },
      { id: "rancheritos-58", name: "Rancheritos (58 g)", price: 20.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 10, desc: "58 g" },
      { id: "crujitos-42", name: "Crujitos (42 g)", price: 20.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 12, desc: "42 g" },
      { id: "sabritones-60", name: "Sabritones (60 g)", price: 20.00, subline: "Popular · Paketaxo / Churrumais / Otros", stockStatus: "in-stock", stockQty: 11, desc: "60 g" },

      // Comparte
      { id: "comp-sab-sal-105", name: "Sabritas Sal Comparte (105 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 8, desc: "105 g" },
      { id: "comp-receta-crujiente-100", name: "Receta Crujiente Comparte (100 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 7, desc: "100 g" },
      { id: "comp-ruff-queso-145", name: "Ruffles Queso Comparte (145 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 8, desc: "145 g" },
      { id: "comp-dor-155", name: "Doritos Comparte (155 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 8, desc: "155 g" },
      { id: "comp-cheet-150", name: "Cheetos Comparte (150 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 7, desc: "150 g" },
      { id: "comp-frit-180", name: "Fritos Comparte (180 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 6, desc: "180 g" },
      { id: "comp-rancheritos-145", name: "Rancheritos Comparte (145 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 6, desc: "145 g" },
      { id: "comp-churrumais-200", name: "Churrumais Comparte (200 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 8, desc: "200 g" },
      { id: "comp-crujitos-130", name: "Crujitos Comparte (130 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 6, desc: "130 g" },
      { id: "comp-paketaxo-170", name: "Paketaxo Comparte (170 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 7, desc: "170 g" },
      { id: "comp-chicharron-70", name: "Chicharrón de Cerdo Comparte (70 g)", price: 42.00, subline: "Comparte", stockStatus: "low-stock", stockQty: 3, desc: "70 g" },
      { id: "comp-sabritones-165", name: "Sabritones Comparte (165 g)", price: 42.00, subline: "Comparte", stockStatus: "in-stock", stockQty: 6, desc: "165 g" },

      // Familiar
      { id: "fam-fritos-265", name: "Fritos Familiar (265 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 6, desc: "265 g" },
      { id: "fam-sab-sal-171", name: "Sabritas Sal Familiar (171 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 7, desc: "171 g" },
      { id: "fam-receta-crujiente-160", name: "Receta Crujiente Familiar (160 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 5, desc: "160 g" },
      { id: "fam-ruff-queso-200", name: "Ruffles Queso Familiar (200 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 6, desc: "200 g" },
      { id: "fam-dor-245", name: "Doritos Familiar (245 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 7, desc: "245 g" },
      { id: "fam-cheet-255", name: "Cheetos Familiar (255 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 6, desc: "255 g" },
      { id: "fam-paketaxo-215", name: "Paketaxo Familiar (215 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 5, desc: "215 g" },
      { id: "fam-sabritones-260", name: "Sabritones Familiar (260 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 6, desc: "260 g" },
      { id: "fam-chicharron-115", name: "Chicharrón de cerdo Familiar (115 g)", price: 61.00, subline: "Familiar", stockStatus: "low-stock", stockQty: 3, desc: "115 g" },
      { id: "fam-rancheritos-240", name: "Rancheritos Familiar (240 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 5, desc: "240 g" },
      { id: "fam-tostitos-sal-400", name: "Tostitos Sal Familiar (400 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 5, desc: "400 g" },
      { id: "fam-dor-dinamita-fh-200", name: "Dorito Dinamita FH Familiar (200 g)", price: 61.00, subline: "Familiar", stockStatus: "in-stock", stockQty: 6, desc: "200 g" },

      // Mixes, Bolzaza y Portafolio
      { id: "mix-doritos-90", name: "Doritos mix (90 g)", price: 25.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 9, desc: "90 g" },
      { id: "mix-ruffles-70", name: "Ruffles mix (70 g)", price: 25.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 8, desc: "70 g" },
      { id: "mix-cheetos-90", name: "Cheetos mix (90 g)", price: 25.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 8, desc: "90 g" },
      { id: "bolzaza-general", name: "Bolzaza", price: 26.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 10, desc: "Bolsa surtida" },
      { id: "port10-crujitos-fh-40", name: "Crujitos FH (40 g)", price: 10.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 14, desc: "Portafolio $10 · 40 g" },
      { id: "port10-cheetos-mix-41", name: "Cheetos mix (41 g)", price: 10.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 14, desc: "Portafolio $10 · 41 g" },
      { id: "port10-paketaxo-quexo-35", name: "Paketaxo Quexo (35 g)", price: 10.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 12, desc: "Portafolio $10 · 35 g" },
      { id: "port10-paketaxo-dark-44", name: "Paketaxo Dark (44 g)", price: 10.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 12, desc: "Portafolio $10 · 44 g" },
      { id: "port15-pizzerolas-41", name: "Pizzerolas (41 g)", price: 15.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 10, desc: "Portafolio $15 Retro · 41 g" },
      { id: "port15-quesabritas-40", name: "Quesabritas (40 g)", price: 15.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 10, desc: "Portafolio $15 Retro · 40 g" },
      { id: "port15-ruffles-buffalo-46", name: "Ruffles Buffalo (46 g)", price: 15.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 10, desc: "Portafolio $15 Retro · 46 g" },
      { id: "port15-rc-chiles-rojos-46", name: "RC Chiles rojos (46 g)", price: 15.00, subline: "Mixes, Bolzaza y Portafolio", stockStatus: "in-stock", stockQty: 9, desc: "Portafolio $15 Retro · 46 g" }
    ]
  },
  {
    id: "barcel",
    title: "Botanas Barcel (Papa, Maíz, Cacahuates, Mixes y Más)",
    items: [
      // Papa
      { id: "bar-papatinas-chilix-31", name: "Chip's Papatinas Chilix (31 g)", price: 18.00, subline: "Papa", stockStatus: "in-stock", stockQty: 12, desc: "31 g · Cód. 128377" },
      { id: "bar-papatinas-fuego-31", name: "Chip's Papatinas Fuego (31 g)", price: 18.00, subline: "Papa", stockStatus: "in-stock", stockQty: 12, desc: "31 g · Cód. 128378" },
      { id: "bar-chips-jalapeno-52", name: "Chip's Jalapeño (52 g)", price: 20.00, subline: "Papa", stockStatus: "in-stock", stockQty: 14, desc: "52 g · Cód. 515122" },
      { id: "bar-chips-fuego-52", name: "Chip's Fuego (52 g)", price: 20.00, subline: "Papa", stockStatus: "in-stock", stockQty: 14, desc: "52 g · Cód. 515120" },
      { id: "bar-chips-sal-52", name: "Chip's Sal (52 g)", price: 20.00, subline: "Papa", stockStatus: "in-stock", stockQty: 15, desc: "52 g · Cód. 515123" },
      { id: "bar-chips-fuego-42", name: "Chip's Fuego (42 g)", price: 15.00, subline: "Papa", stockStatus: "in-stock", stockQty: 10, desc: "42 g · Cód. 515365" },
      { id: "bar-chips-jalapeno-42", name: "Chip's Jalapeño (42 g)", price: 15.00, subline: "Papa", stockStatus: "in-stock", stockQty: 10, desc: "42 g · Cód. 515366" },
      { id: "bar-chips-sal-170", name: "Chip's Sal (170 g)", price: 60.00, subline: "Papa", stockStatus: "in-stock", stockQty: 6, desc: "170 g · Cód. 2530" },
      { id: "bar-chips-jalapeno-170", name: "Chip's Jalapeño (170 g)", price: 60.00, subline: "Papa", stockStatus: "in-stock", stockQty: 5, desc: "170 g · Cód. 800" },
      { id: "bar-chips-fuego-170", name: "Chip's Fuego (170 g)", price: 60.00, subline: "Papa", stockStatus: "in-stock", stockQty: 6, desc: "170 g · Cód. 31090" },
      { id: "bar-papas-sal-28", name: "Papas Barcel Sal (28 g)", price: 10.00, subline: "Papa", stockStatus: "in-stock", stockQty: 16, desc: "28 g · Cód. 514862" },
      { id: "bar-papas-adobado-28", name: "Papas Barcel Adobado (28 g)", price: 10.00, subline: "Papa", stockStatus: "in-stock", stockQty: 16, desc: "28 g · Cód. 514858" },
      { id: "bar-papas-sal-45", name: "Papas Barcel Sal (45 g)", price: 18.00, subline: "Papa", stockStatus: "in-stock", stockQty: 12, desc: "45 g · Cód. 514863" },
      { id: "bar-papas-adobado-45", name: "Papas Barcel Adobado (45 g)", price: 18.00, subline: "Papa", stockStatus: "in-stock", stockQty: 12, desc: "45 g · Cód. 514859" },
      { id: "bar-papas-toreadas-45", name: "Papas Barcel Toreadas (45 g)", price: 18.00, subline: "Papa", stockStatus: "in-stock", stockQty: 10, desc: "45 g · Cód. 514865" },
      { id: "bar-papas-toreadas-170", name: "Papas Barcel Toreadas (170 g)", price: 60.00, subline: "Papa", stockStatus: "in-stock", stockQty: 5, desc: "170 g · Cód. 128504" },
      { id: "bar-wapas-queso-52", name: "Wapas Nuevo Queso (52 g)", price: 18.00, subline: "Papa", stockStatus: "in-stock", stockQty: 11, desc: "52 g · Cód. 514903" },

      // Maíz
      { id: "bar-chipotles-65", name: "Chipotles (65 g)", price: 18.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 10, desc: "65 g · Cód. 514846" },
      { id: "bar-mini-runners-35", name: "Mini Runners (35 g)", price: 10.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 14, desc: "35 g · Cód. 516029" },
      { id: "bar-runners-72", name: "Runners (72 g)", price: 18.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 12, desc: "72 g · Cód. 514867" },
      { id: "bar-runners-fuego-72", name: "Runners Fuego (72 g)", price: 18.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 14, desc: "72 g · Cód. 514866" },
      { id: "bar-runners-blue-heat-72", name: "Runners Blue Heat (72 g)", price: 18.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 10, desc: "72 g · Cód. 514926" },
      { id: "bar-runners-limon-sal-72", name: "Runners Limón y Sal (72 g)", price: 18.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 11, desc: "72 g · Cód. 514929" },
      { id: "bar-runners-200", name: "Runners (200 g)", price: 42.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 6, desc: "200 g · Cód. 42126" },
      { id: "bar-tostachos-queso-jalapeno-75", name: "Tostachos Queso Jalapeño (75 g)", price: 18.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 9, desc: "75 g · Cód. 515451" },
      { id: "bar-mini-takis-fuego-35", name: "Mini Takis Fuego (35 g)", price: 10.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 15, desc: "35 g · Cód. 124270" },
      { id: "bar-takis-fajitas-70", name: "Takis Fajitas (70 g)", price: 20.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 12, desc: "70 g · Cód. 127571" },
      { id: "bar-takis-huakamole-70", name: "Takis Huakamole (70 g)", price: 20.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 12, desc: "70 g · Cód. 127575" },
      { id: "bar-takis-fuego-70", name: "Takis Fuego (70 g)", price: 20.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 20, desc: "70 g · Cód. 127802" },
      { id: "bar-takis-salsa-brava-70", name: "Takis Salsa Brava (70 g)", price: 20.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 10, desc: "70 g · Cód. 127577" },
      { id: "bar-takis-blue-heat-70", name: "Takis Blue Heat (70 g)", price: 20.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 14, desc: "70 g · Cód. 514913" },
      { id: "bar-takis-chile-limon-70", name: "Takis Chile Limón (70 g)", price: 20.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 11, desc: "70 g · Cód. 515405" },
      { id: "bar-takis-fuego-200", name: "Takis Fuego (200 g)", price: 50.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 7, desc: "200 g · Cód. 124824" },
      { id: "bar-takis-original-200", name: "Takis Original (200 g)", price: 50.00, subline: "Maíz", stockStatus: "in-stock", stockQty: 6, desc: "200 g · Cód. 126554" },

      // Cacahuates
      { id: "bar-hot-nuts-original-75", name: "Hot Nuts Original (75 g)", price: 20.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 12, desc: "75 g · Cód. 128192" },
      { id: "bar-hot-nuts-fuego-75", name: "Hot Nuts Fuego (75 g)", price: 20.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 12, desc: "75 g · Cód. 128193" },
      { id: "bar-hot-nuts-original-115", name: "Hot Nuts Original (115 g)", price: 25.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 8, desc: "115 g · Cód. 127114" },
      { id: "bar-hot-nuts-fuego-115", name: "Hot Nuts Fuego (115 g)", price: 25.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 8, desc: "115 g · Cód. 127111" },
      { id: "bar-golden-nuts-salados-78", name: "Golden Nuts Salados (78 g)", price: 20.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 10, desc: "78 g · Cód. 514949" },
      { id: "bar-golden-nuts-enchilado-78", name: "Golden Nuts Enchilado (78 g)", price: 20.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 10, desc: "78 g · Cód. 514950" },
      { id: "bar-golden-nuts-fuego-78", name: "Golden Nuts Fuego (78 g)", price: 20.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 10, desc: "78 g · Cód. 514976" },
      { id: "bar-golden-nuts-salados-110", name: "Golden Nuts Salados (110 g)", price: 25.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 7, desc: "110 g · Cód. 514854" },
      { id: "bar-golden-nuts-enchilado-110", name: "Golden Nuts Enchilado (110 g)", price: 25.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 7, desc: "110 g · Cód. 514853" },
      { id: "bar-golden-nuts-fuego-110", name: "Golden Nuts Fuego (110 g)", price: 25.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 7, desc: "110 g · Cód. 515007" },
      { id: "bar-kiyakis-60", name: "Kiyakis (60 g)", price: 15.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 11, desc: "60 g · Cód. 514855" },
      { id: "bar-kiyakis-120", name: "Kiyakis (120 g)", price: 20.00, subline: "Cacahuates", stockStatus: "in-stock", stockQty: 9, desc: "120 g · Cód. 127925" },

      // Mixes
      { id: "bar-big-mix-inglesa-limon-80", name: "Big Mix Inglesa Limón (80 g)", price: 22.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 10, desc: "80 g · Cód. 128432" },
      { id: "bar-big-mix-fuego-80", name: "Big Mix Fuego (80 g)", price: 22.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 12, desc: "80 g · Cód. 128431" },
      { id: "bar-big-mix-queso-80", name: "Big Mix Queso (80 g)", price: 22.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 10, desc: "80 g · Cód. 128430" },
      { id: "bar-big-mix-fuego-38", name: "Big Mix Fuego (38 g)", price: 10.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 14, desc: "38 g · Cód. 515363" },
      { id: "bar-big-mix-fuego-185", name: "Big Mix Fuego (185 g)", price: 40.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 6, desc: "185 g · Cód. 125030" },
      { id: "bar-big-mix-queso-185", name: "Big Mix Queso (185 g)", price: 40.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 6, desc: "185 g · Cód. 125031" },
      { id: "bar-takis-duoz-chips-sal-70", name: "Takis Duoz Chips Sal (70 g)", price: 20.00, subline: "Mixes", stockStatus: "in-stock", stockQty: 9, desc: "70 g · Cód. 514922" },
      { id: "bar-takis-duoz-pop-chilix-sandia-85", name: "Takis Duoz Pop Chilix Sandia (85 g)", price: 20.00, subline: "Mixes", stockStatus: "low-stock", stockQty: 3, desc: "85 g · Cód. 514719" },

      // Palomitas y EPC
      { id: "bar-karameladas-pop-45", name: "Karameladas Pop (45 g)", price: 10.00, subline: "Palomitas y EPC", stockStatus: "in-stock", stockQty: 12, desc: "45 g · Cód. 127923" },
      { id: "bar-pop-sens-queso-45", name: "Pop Sens Queso (45 g)", price: 18.00, subline: "Palomitas y EPC", stockStatus: "in-stock", stockQty: 9, desc: "45 g · Cód. 128450" },
      { id: "bar-karameladas-pop-110", name: "Karameladas Pop (110 g)", price: 18.00, subline: "Palomitas y EPC", stockStatus: "in-stock", stockQty: 8, desc: "110 g · Cód. 127924" },
      { id: "bar-chicharron-cerdo-30", name: "Chicharrón de Cerdo Barcel (30 g)", price: 18.00, subline: "Palomitas y EPC", stockStatus: "low-stock", stockQty: 4, desc: "30 g · Cód. 126312" },
      { id: "bar-chicharron-cerdo-70", name: "Chicharrón de Cerdo Barcel (70 g)", price: 40.00, subline: "Palomitas y EPC", stockStatus: "low-stock", stockQty: 3, desc: "70 g · Cód. 126950" },
      { id: "bar-valentones-fuego-60", name: "Valentones Fuego (60 g)", price: 18.00, subline: "Palomitas y EPC", stockStatus: "in-stock", stockQty: 10, desc: "60 g · Cód. 124543" },
      { id: "bar-valentones-175", name: "Valentones (175 g)", price: 40.00, subline: "Palomitas y EPC", stockStatus: "in-stock", stockQty: 6, desc: "175 g · Cód. 48205" },
      { id: "bar-valentones-fuego-175", name: "Valentones Fuego (175 g)", price: 40.00, subline: "Palomitas y EPC", stockStatus: "in-stock", stockQty: 6, desc: "175 g · Cód. 128715" }
    ]
  },
  {
    id: "pan-dulce",
    title: "Pan Dulce (Bimbo · Vigencia Noviembre 2026)",
    items: [
      { id: "pan-julita-cajeta-1p", name: "Julita Empanada Cajeta 1p", price: 8.00, wholesalePrice: 6.80, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 15, desc: "1 pieza" },
      { id: "pan-crossantines-choc-32g", name: "Crossantines Chocolate 32g", price: 7.00, wholesalePrice: 5.81, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 16, desc: "32 g" },
      { id: "pan-rebanadas", name: "Rebanadas", price: 10.00, wholesalePrice: 8.31, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 12, desc: "Pieza" },
      { id: "pan-hotkis-1p", name: "Hotkis 1p", price: 8.00, wholesalePrice: 6.64, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 14, desc: "1 pieza" },
      { id: "pan-concha-vainilla-1p-60g", name: "Concha Vainilla 1p 60g", price: 10.00, wholesalePrice: 8.31, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 18, desc: "1 pieza · 60 g" },
      { id: "pan-donitas-espolvoreadas-7p-52g", name: "Donitas Espolvoreadas 7p 52.5g", price: 10.00, wholesalePrice: 8.30, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 12, desc: "7 piezas · 52.5 g" },
      { id: "pan-mantecadas-vainilla-2p-62g", name: "Mantecadas Vainilla 2p 62.5g", price: 12.00, wholesalePrice: 9.96, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 14, desc: "2 piezas · 62.5 g" },
      { id: "pan-julita-cajeta-2p-80g", name: "Julita Empanada Cajeta 2p 80g", price: 12.00, wholesalePrice: 10.20, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "2 piezas · 80 g" },
      { id: "pan-mantechox-hersheys-2p", name: "Mantechox Hersheys 2p", price: 15.00, wholesalePrice: 12.45, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "2 piezas" },
      { id: "pan-little-bites-sorpresa", name: "Little Bites Sorpresa", price: 18.00, wholesalePrice: 14.94, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 8, desc: "Paquete" },
      { id: "pan-crossantines-choc-3p", name: "Crossantines Chocolate 3p", price: 18.00, wholesalePrice: 14.94, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 9, desc: "3 piezas" },
      { id: "pan-nito-1p", name: "Nito 1p", price: 20.00, wholesalePrice: 16.60, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 12, desc: "1 pieza" },
      { id: "pan-conchas-2p", name: "Conchas 2p", price: 20.00, wholesalePrice: 16.60, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 11, desc: "2 piezas" },
      { id: "pan-crossantines-minis-hersheys", name: "Crossantines Minis Hersheys", price: 20.00, wholesalePrice: 16.60, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 9, desc: "Paquete" },
      { id: "pan-rimbunuelos-6p", name: "Rimbuñuelos 6p", price: 22.00, wholesalePrice: 18.26, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 8, desc: "6 piezas" },
      { id: "pan-madalenas", name: "Madalenas", price: 22.00, wholesalePrice: 18.26, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 8, desc: "Paquete" },
      { id: "pan-donitas-espolvoreadas-8p", name: "Donitas Espolvoreadas 8p", price: 24.00, wholesalePrice: 19.92, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "8 piezas" },
      { id: "pan-donas-azucaradas-6p", name: "Donas Azucaradas 6p", price: 24.00, wholesalePrice: 19.92, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 9, desc: "6 piezas" },
      { id: "pan-panquecitos-gotas-choc-2p", name: "Panquecitos c/Gotas Chocolate 2p", price: 22.00, wholesalePrice: 18.26, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "2 piezas" },
      { id: "pan-variedad-roles-3p", name: "Variedad de Roles 3p", price: 24.00, wholesalePrice: 19.92, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 7, desc: "3 piezas" },
      { id: "pan-duo-nito-124g", name: "Dúo Nito 124g", price: 30.00, wholesalePrice: 25.20, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 8, desc: "124 g" },
      { id: "pan-mantecadas-variedad-6p", name: "Mantecadas Variedad 6p", price: 34.00, wholesalePrice: 28.22, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 7, desc: "6 piezas" },
      { id: "pan-panque-marmol-pasas-nuez", name: "Panqué Marmol, Pasas, Nuez", price: 44.00, wholesalePrice: 36.52, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 6, desc: "Pieza" },
      { id: "pan-roles-familiares", name: "Roles Familiares", price: 44.00, wholesalePrice: 36.52, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 6, desc: "Familiar" },
      { id: "pan-tiras-doraditas-58g", name: "Tiras Doraditas 58g", price: 10.00, wholesalePrice: 8.31, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 12, desc: "58 g" },
      { id: "pan-madalenas-cuadradas-1p-44g-tr", name: "Madalenas Cuadradas 1p 44g TR", price: 10.00, wholesalePrice: 8.31, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 14, desc: "1 pieza · 44 g TR" },
      { id: "pan-bigotes-chocolate", name: "Bigotes Chocolate", price: 18.00, wholesalePrice: 14.94, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "pan-div-en-tiras-doraditas", name: "Div. en Tiras Doraditas", price: 20.00, wholesalePrice: 16.60, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 9, desc: "Paquete" },
      { id: "pan-doraditas-nuez", name: "Doraditas Nuez", price: 20.00, wholesalePrice: 16.60, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 9, desc: "Paquete" },
      { id: "pan-cuernitos-2p-100g", name: "Cuernitos 2p 100g", price: 20.00, wholesalePrice: 16.60, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "2 piezas · 100 g" },
      { id: "pan-pachoncitos-2p", name: "Pachoncitos 2p", price: 22.00, wholesalePrice: 18.26, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "2 piezas" },
      { id: "pan-conchas-2p-pd", name: "Conchas 2p", price: 22.00, wholesalePrice: 18.26, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 10, desc: "2 piezas · Pan Dulce" },
      { id: "pan-mantecada-vainilla-3p-157g", name: "Mantecada Vainilla 3p 157.5g", price: 26.00, wholesalePrice: 21.58, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 8, desc: "3 piezas · 157.5 g" },
      { id: "pan-panque-casero-cp-235g", name: "Panque Casero CP 235g", price: 36.00, wholesalePrice: 29.88, subline: "Pan Dulce", stockStatus: "in-stock", stockQty: 7, desc: "235 g · CP" }
    ]
  },
  {
    id: "bebidas-lacteos",
    title: "Bebidas, Aguas, Refrescos y Lácteos",
    items: [
      // Aguas y Agua Mineral
      { id: "beb-ciel-mineral-600", name: "Ciel Mineralizada 600 ml", price: 19.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 16, desc: "600 ml Pet No Ret" },
      { id: "beb-ciel-mineral-175", name: "Ciel Mineralizada 1.75 L", price: 33.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 10, desc: "1.75 L Pet No Ret" },
      { id: "beb-topochico-15", name: "Topo Chico 1.5 L", price: 33.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 10, desc: "1.5 L Pet No Ret" },
      { id: "beb-ciel-mineral-2l", name: "Ciel Mineralizada 2 L", price: 31.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 8, desc: "2 L Pet No Ret" },
      { id: "beb-topochico-twist-600", name: "Topo Chico Twist 600 ml", price: 22.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 12, desc: "600 ml Pet No Ret" },
      { id: "beb-topochico-600", name: "Topo Chico 600 ml", price: 22.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 14, desc: "600 ml Pet No Ret" },
      { id: "beb-agua-ciel-5l", name: "Agua Ciel 5 L", price: 42.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 6, desc: "5 L" },
      { id: "beb-agua-ciel-10l", name: "Agua Ciel 10 L", price: 52.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 5, desc: "10 L" },
      { id: "beb-agua-ciel-600", name: "Agua Ciel 600 ml", price: 14.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 24, desc: "600 ml" },
      { id: "beb-agua-ciel-15", name: "Agua Ciel 1.5 L", price: 20.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 12, desc: "1.5 L" },
      { id: "beb-agua-ciel-2l", name: "Agua Ciel 2 L", price: 22.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 10, desc: "2 L" },
      { id: "beb-agua-ciel-1l", name: "Agua Ciel 1 L", price: 17.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 14, desc: "1 L" },
      { id: "beb-ciel-af-1l", name: "Agua Ciel Aguas Frescas 1 L", price: 20.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 10, desc: "1 L · Ciel AF" },
      { id: "beb-agua-ciel-garrafon-20l", name: "Agua Ciel Garrafón 20 L", price: 62.00, subline: "Aguas y Mineralizadas", stockStatus: "in-stock", stockQty: 8, desc: "20 L" },

      // Coca-Cola Light, Zero y Colas
      { id: "beb-coca-light-600", name: "Coca-Cola Light 600 ml", price: 21.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 14, desc: "600 ml Pet No Ret" },
      { id: "beb-coca-light-2l", name: "Coca-Cola Light 2 L", price: 46.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 6, desc: "2 L Pet No Ret" },
      { id: "beb-coca-light-1l", name: "Coca-Cola Light 1 L", price: 31.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 8, desc: "1 L Pet No Ret" },
      { id: "beb-coca-light-355-lata", name: "Coca-Cola Light 355 ml Lata", price: 23.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 12, desc: "355 ml Lata" },
      { id: "beb-coca-zero-600", name: "Coca-Cola Zero 600 ml", price: 21.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 18, desc: "600 ml Pet No Ret" },
      { id: "beb-coca-zero-355-lata", name: "Coca-Cola Zero 355 ml Lata", price: 23.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 12, desc: "355 ml Lata" },
      { id: "beb-coca-zero-175", name: "Coca-Cola Zero 1.75 L", price: 38.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 6, desc: "1.75 L Pet No Ret" },
      { id: "beb-coca-zero-300", name: "Coca-Cola Zero 300 ml", price: 13.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 14, desc: "300 ml Pet No Ret" },
      { id: "beb-coca-zero-355-pet", name: "Coca-Cola Zero 355 ml Pet", price: 10.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 15, desc: "355 ml Pet No Ret" },
      { id: "beb-coca-zero-2l", name: "Coca-Cola Zero 2 L", price: 28.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 7, desc: "2 L Pet No Ret" },
      { id: "beb-coca-zero-135", name: "Coca-Cola Zero 1.35 L", price: 20.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 8, desc: "1.35 L Pet No Ret" },
      { id: "beb-coca-zero-500", name: "Coca-Cola Zero 500 ml", price: 15.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 16, desc: "500 ml Pet No Ret" },
      { id: "beb-coca-zero-3l", name: "Coca-Cola Zero 3 L", price: 36.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 6, desc: "3 L Pet No Ret" },
      { id: "beb-cola-fam-225", name: "Cola Familiar 2.25 L", price: 54.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 8, desc: "2.25 L Pet No Ret" },
      { id: "beb-cola-fam-3l", name: "Cola Familiar 3 L", price: 54.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 7, desc: "3 L Pet No Ret" },
      { id: "beb-cola-fam-135", name: "Cola Familiar 1.35 L", price: 36.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 9, desc: "1.35 L Pet No Ret" },
      { id: "beb-cola-fam-175", name: "Cola Familiar 1.75 L", price: 41.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 8, desc: "1.75 L Pet No Ret" },
      { id: "beb-cola-ret-25", name: "Cola Retornable 2.5 L", price: 42.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 10, desc: "2.5 L Retornable" },
      { id: "beb-cola-ret-125", name: "Cola Retornable 1.25 L Vret", price: 28.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 10, desc: "1.25 L Vret" },
      { id: "beb-cola-ret-3l", name: "Cola Retornable 3 L", price: 42.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 8, desc: "3 L Retornable" },
      { id: "beb-cola-ret-2l", name: "Cola Retornable 2 L", price: 36.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 9, desc: "2 L Retornable" },
      { id: "beb-cola-per-600", name: "Cola Personal 600 ml", price: 22.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 20, desc: "600 ml Pet No Ret" },
      { id: "beb-cola-per-400", name: "Cola Personal 400 ml", price: 22.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 12, desc: "400 ml Pet No Ret" },
      { id: "beb-cola-per-235-vnr", name: "Cola Personal 235 ml VNR", price: 17.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 12, desc: "235 ml VNR" },
      { id: "beb-cola-per-250", name: "Cola Personal 250 ml", price: 17.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 14, desc: "250 ml Pet No Ret" },
      { id: "beb-cola-per-355-lata", name: "Cola Personal 355 ml Lata", price: 24.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 18, desc: "355 ml Lata" },
      { id: "beb-cola-per-200", name: "Cola Personal 200 ml", price: 10.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 15, desc: "200 ml Pet No Ret" },
      { id: "beb-cola-per-355-pet", name: "Cola Personal 355 ml Pet", price: 16.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 14, desc: "355 ml Pet No Ret" },
      { id: "beb-cola-per-500", name: "Cola Personal 500 ml", price: 20.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 16, desc: "500 ml Pet No Ret" },
      { id: "beb-cola-cafe-235-lata", name: "Coca-Cola Café 235 ml Lata", price: 23.00, subline: "Coca-Cola y Colas", stockStatus: "low-stock", stockQty: 4, desc: "235 ml Lata" },
      { id: "beb-cola-ret-235-vret", name: "Cola Personal Retornable 235 ml", price: 15.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 10, desc: "235 ml Vret" },
      { id: "beb-cola-ret-500-vret", name: "Cola Personal Retornable 500 ml", price: 17.00, subline: "Coca-Cola y Colas", stockStatus: "in-stock", stockQty: 10, desc: "500 ml Vret" },

      // Sabores, Fresca, Del Valle, Fuze Tea y Energéticos
      { id: "beb-sabores-2l", name: "Sabores 2 L", price: 35.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "2 L Pet No Ret" },
      { id: "beb-sabores-3l", name: "Sabores 3 L", price: 49.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 7, desc: "3 L Pet No Ret" },
      { id: "beb-sabores-15", name: "Sabores 1.5 L", price: 26.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 9, desc: "1.5 L Pet No Ret" },
      { id: "beb-fresca-sin-azucar-2l", name: "Fresca Sin Azúcar 2 L", price: 28.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "2 L Pet No Ret" },
      { id: "beb-del-valle-fizz-2l", name: "Del Valle Fizz 2 L", price: 27.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "2 L Pet No Ret" },
      { id: "beb-fresca-fusion-2l", name: "Fresca Fusión 2 L", price: 35.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "2 L Pet No Ret" },
      { id: "beb-sabores-600", name: "Sabores 600 ml", price: 20.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 16, desc: "600 ml Pet No Ret" },
      { id: "beb-sabores-light-600", name: "Sabores Light 600 ml", price: 19.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "600 ml Pet No Ret" },
      { id: "beb-fresca-fusion-235-lata", name: "Fresca Fusión 235 ml Lata", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "235 ml Lata" },
      { id: "beb-sabores-355-pet", name: "Sabores 355 ml", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 14, desc: "355 ml Pet No Ret" },
      { id: "beb-del-valle-fizz-600", name: "Del Valle Fizz 600 ml", price: 17.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "600 ml Pet No Ret" },
      { id: "beb-del-valle-fizz-235-lata", name: "Del Valle Fizz 235 ml Lata", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "235 ml Lata" },
      { id: "beb-fresca-fusion-600", name: "Fresca Fusión 600 ml", price: 20.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 11, desc: "600 ml Pet No Ret" },
      { id: "beb-sabores-sin-azucar-355", name: "Sabores Sin Azúcar 355 ml", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "355 ml Pet No Ret" },
      { id: "beb-sabores-mezcla-500", name: "Sabores Mezcla 500 ml", price: 16.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "500 ml" },
      { id: "beb-sabores-lata-235", name: "Sabores Lata 235 ml", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 14, desc: "235 ml Lata" },
      { id: "beb-topo-chico-adas-600", name: "Topo Chico Adas 600 ml", price: 21.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 9, desc: "600 ml Pet No Ret" },
      { id: "beb-sabores-250", name: "Sabores 250 ml", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "250 ml Pet" },
      { id: "beb-sabores-sin-azucar-300", name: "Sabores Sin Azúcar 300 ml PNR", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "300 ml PNR" },
      { id: "beb-ades-frutal-200", name: "Ades Frutal 200 ml", price: 16.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "200 ml" },
      { id: "beb-ades-frutal-946", name: "Ades Frutal 946 ml", price: 36.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 7, desc: "946 ml" },
      { id: "beb-ades-sin-azucar-esp-946", name: "Ades Sin Azúcar Especializada 946 ml", price: 46.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 5, desc: "946 ml" },
      { id: "beb-ades-sin-azucar-nat-946", name: "Ades Sin Azúcar Natural 946 ml", price: 38.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 6, desc: "946 ml" },
      { id: "beb-monster-473", name: "Monster 473 ml", price: 39.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "473 ml" },
      { id: "beb-predator-473", name: "Predator 473 ml", price: 22.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "473 ml" },
      { id: "beb-predator-400", name: "Predator 400 ml Pet No Ret", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "400 ml Pet No Ret" },
      { id: "beb-flashlyte-625", name: "Flashlyte 625 ml", price: 24.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 9, desc: "625 ml" },
      { id: "beb-fuze-tea-600", name: "Fuze Tea 600 ml", price: 25.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "600 ml" },
      { id: "beb-fuze-222-lata", name: "Fuze 222 ml Lata", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "222 ml Lata" },
      { id: "beb-fuze-zero-600", name: "Fuze Zero 600 ml", price: 25.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "600 ml" },
      { id: "beb-del-valle-generosa-413", name: "Del Valle Generosa 413 ml VNR", price: 22.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "413 ml VNR" },
      { id: "beb-del-valle-minibrick-250", name: "Del Valle Minibrick 250 ml TTPK", price: 15.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 14, desc: "250 ml TTPK" },
      { id: "beb-del-valle-453-lata", name: "Del Valle 453 ml Lata", price: 22.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "453 ml Lata" },
      { id: "beb-del-valle-1l", name: "Del Valle 1 L Pet No Ret", price: 35.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "1 L Pet No Ret" },
      { id: "beb-del-valle-botellin-237", name: "Del Valle Botellín 237 ml Pet No Ret", price: 13.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "237 ml Pet No Ret" },
      { id: "beb-del-valle-seleccion-500", name: "Del Valle Selección 500 ml Pet No Ret", price: 18.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "500 ml Pet No Ret" },
      { id: "beb-del-valle-seleccion-340-lata", name: "Del Valle Selección 340 ml Lata", price: 17.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "340 ml Lata" },
      { id: "beb-del-valle-junior-200", name: "Del Valle Junior 200 ml TTPK", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 14, desc: "200 ml TTPK" },
      { id: "beb-del-valle-946-ttpk", name: "Del Valle 946 ml TTPK", price: 32.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "946 ml TTPK" },
      { id: "beb-del-valle-frut-2l", name: "Del Valle Frut 2 L Pet No Ret", price: 35.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "2 L Pet No Ret" },
      { id: "beb-del-valle-frut-3l", name: "Del Valle Frut 3 L Pet No Ret", price: 49.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 6, desc: "3 L Pet No Ret" },
      { id: "beb-delaware-punch-2l", name: "Delaware Punch 2 L Pet No Ret", price: 35.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "2 L Pet No Ret" },
      { id: "beb-del-valle-frut-135", name: "Del Valle Frut 1.35 L Pet No Ret", price: 27.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "1.35 L Pet No Ret" },
      { id: "beb-delaware-punch-3l", name: "Delaware Punch 3 L Pet No Ret", price: 49.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 6, desc: "3 L Pet No Ret" },
      { id: "beb-del-valle-frut-600", name: "Del Valle Frut 600 ml Pet No Ret", price: 20.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "600 ml Pet No Ret" },
      { id: "beb-delaware-punch-250", name: "Delaware Punch 250 ml Pet No Ret", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "250 ml Pet No Ret" },
      { id: "beb-delaware-punch-600", name: "Delaware Punch 600 ml Pet No Ret", price: 20.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "600 ml Pet No Ret" },
      { id: "beb-frutsi-250", name: "Frutsi 250 ml Pet No Ret", price: 9.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 18, desc: "250 ml Pet No Ret" },
      { id: "beb-del-valle-frut-355", name: "Del Valle Frut 355 ml Pet No Ret", price: 14.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "355 ml Pet No Ret" },
      { id: "beb-del-valle-frut-250", name: "Del Valle Frut 250 ml Pet No Ret", price: 10.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 14, desc: "250 ml Pet No Ret" },
      { id: "beb-florida-7-500", name: "Florida 7 500 ml TTPK", price: 11.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "500 ml TTPK" },
      { id: "beb-powerade-500", name: "Powerade 500 ml", price: 26.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 12, desc: "500 ml" },
      { id: "beb-powerade-600", name: "Powerade 600 ml", price: 28.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "600 ml" },
      { id: "beb-powerade-1l", name: "Powerade 1 L", price: 35.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 8, desc: "1 L" },
      { id: "beb-powerade-zero-500", name: "Powerade Zero 500 ml", price: 15.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 10, desc: "500 ml" },
      { id: "beb-vitamin-water-500", name: "Vitamin Water 500 ml", price: 31.00, subline: "Sabores, Jugos y Tés", stockStatus: "in-stock", stockQty: 9, desc: "500 ml" },

      // Lácteos y Bebidas Preparadas
      { id: "beb-santa-clara-entera-1l", name: "Santa Clara Entera 1 L", price: 36.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 10, desc: "1 L" },
      { id: "beb-santa-clara-especializada-1l", name: "Santa Clara Especializada 1 L", price: 36.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 8, desc: "1 L" },
      { id: "beb-beyond-kids-250", name: "Beyond Kids 250 ml", price: 18.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 10, desc: "250 ml" },
      { id: "beb-santa-clara-saborizada-180", name: "Santa Clara Saborizada 180 ml", price: 15.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 14, desc: "180 ml" },
      { id: "beb-jack-daniels-trad-473", name: "Jack Daniel's Trad 473 ml Lata", price: 44.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 6, desc: "473 ml Lata" },
      { id: "beb-tch-drinks-473", name: "TCH Drinks Mexicanos 473 ml Lata", price: 32.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 8, desc: "473 ml Lata" },
      { id: "beb-mzc-tcdm-473", name: "MZC TCDM 473 ml Lata", price: 35.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 7, desc: "473 ml Lata" },
      { id: "beb-bacardi-coca-473", name: "Bacardí & Coca 473 ml Lata", price: 33.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 8, desc: "473 ml Lata" },
      { id: "beb-topo-chico-hard-selt-355", name: "Topo Chico Hard Selt 355 ml Lata", price: 23.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 8, desc: "355 ml Lata" },
      { id: "beb-jack-daniels-trad-350", name: "Jack Daniel's Trad 350 ml Lata", price: 34.00, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 6, desc: "350 ml Lata" },
      { id: "beb-leche-nito", name: "Leche Nito", price: 15.00, wholesalePrice: 12.45, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 14, desc: "Bebida láctea" },
      { id: "beb-leche-gansito-236ml", name: "Leche Gansito 236ml", price: 15.00, wholesalePrice: 12.45, subline: "Lácteos y Preparadas", stockStatus: "in-stock", stockQty: 14, desc: "236 ml · Bebida láctea" }
    ]
  },
  {
    id: "panes-bimbo",
    title: "Panes (Bimbo · Vigencia Noviembre 2026)",
    items: [
      { id: "pan-blanco-chico", name: "Pan Blanco Chico", price: 28.00, wholesalePrice: 23.24, subline: "Panes", stockStatus: "in-stock", stockQty: 12, desc: "Chico" },
      { id: "pan-mini-tostado-mantequilla-12p-115g", name: "Mini Tostado Mantequilla 12p 115g", price: 25.00, wholesalePrice: 20.75, subline: "Panes", stockStatus: "in-stock", stockQty: 10, desc: "12 piezas · 115 g" },
      { id: "pan-integral-chico", name: "Pan Integral Chico", price: 30.00, wholesalePrice: 24.90, subline: "Panes", stockStatus: "in-stock", stockQty: 10, desc: "Chico" },
      { id: "pan-empanizador-crujiente", name: "Empanizador Crujiente", price: 25.00, wholesalePrice: 20.75, subline: "Panes", stockStatus: "in-stock", stockQty: 10, desc: "Bolsa" },
      { id: "pan-molido-clasico", name: "Pan Molido Clasico", price: 25.00, wholesalePrice: 20.75, subline: "Panes", stockStatus: "in-stock", stockQty: 12, desc: "Clásico" },
      { id: "pan-tostado", name: "Pan Tostado", price: 35.00, wholesalePrice: 29.05, subline: "Panes", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "pan-tostado-doble-fibra", name: "Pan Tostado Doble Fibra", price: 38.00, wholesalePrice: 31.54, subline: "Panes", stockStatus: "in-stock", stockQty: 8, desc: "Doble Fibra" },
      { id: "pan-tostado-integral", name: "Pan Tostado Integral", price: 38.00, wholesalePrice: 31.54, subline: "Panes", stockStatus: "in-stock", stockQty: 8, desc: "Integral" },
      { id: "pan-tostado-brioche-14p-210g", name: "Tostado Brioche 14p 210g", price: 38.00, wholesalePrice: 31.54, subline: "Panes", stockStatus: "in-stock", stockQty: 8, desc: "14 piezas · 210 g" },
      { id: "pan-molido-clasico-400g", name: "Pan Molido Clasico 400g", price: 40.00, wholesalePrice: 33.20, subline: "Panes", stockStatus: "in-stock", stockQty: 9, desc: "400 g" },
      { id: "pan-medias-noches-8p", name: "Medias Noches 8p", price: 48.00, wholesalePrice: 39.84, subline: "Panes", stockStatus: "in-stock", stockQty: 10, desc: "8 piezas" },
      { id: "pan-blanco-grande", name: "Pan Blanco Grande", price: 52.00, wholesalePrice: 43.16, subline: "Panes", stockStatus: "in-stock", stockQty: 12, desc: "Grande" },
      { id: "pan-bimbollos-8p", name: "Bimbollos 8p", price: 52.00, wholesalePrice: 43.16, subline: "Panes", stockStatus: "in-stock", stockQty: 10, desc: "8 piezas" },
      { id: "pan-integral-grande-620g", name: "Pan Integral Grande 620g", price: 54.00, wholesalePrice: 44.82, subline: "Panes", stockStatus: "in-stock", stockQty: 9, desc: "Grande · 620 g" },
      { id: "pan-artesano-variedad", name: "Pan Artesano Variedad", price: 55.00, wholesalePrice: 45.65, subline: "Panes", stockStatus: "in-stock", stockQty: 8, desc: "Variedad" },
      { id: "pan-bimbollos-super-6p", name: "Bimbollos Súper 6p", price: 54.00, wholesalePrice: 44.82, subline: "Panes", stockStatus: "in-stock", stockQty: 9, desc: "6 piezas" },
      { id: "pan-bimbollos-parrillero-6p", name: "Bimbollos Parrillero 6p", price: 58.00, wholesalePrice: 48.14, subline: "Panes", stockStatus: "in-stock", stockQty: 8, desc: "6 piezas" },
      { id: "pan-linaza", name: "Pan Linaza", price: 64.00, wholesalePrice: 53.12, subline: "Panes", stockStatus: "in-stock", stockQty: 8, desc: "Bolsa" },
      { id: "pan-cero-cero-multigrano-y-cero-cero", name: "Pan Cero Cero Multigrano y Pan Cero Cero", price: 64.00, wholesalePrice: 53.12, subline: "Panes", stockStatus: "in-stock", stockQty: 7, desc: "Cero Cero" },
      { id: "pan-bollo-brioche-6p", name: "Bollo Brioche 6p", price: 65.00, wholesalePrice: 53.95, subline: "Panes", stockStatus: "in-stock", stockQty: 7, desc: "6 piezas" },
      { id: "pan-bollo-artesano-8p", name: "Bollo Artesano 8p", price: 68.00, wholesalePrice: 56.44, subline: "Panes", stockStatus: "in-stock", stockQty: 7, desc: "8 piezas" },
      { id: "pan-bimbollos-parrilleros-8p-688g", name: "Bimbollos Parrilleros 8p 688g", price: 74.00, wholesalePrice: 61.42, subline: "Panes", stockStatus: "in-stock", stockQty: 6, desc: "8 piezas · 688 g" },
      { id: "pan-bollo-super-12p", name: "Bollo Super 12p", price: 99.00, wholesalePrice: 82.17, subline: "Panes", stockStatus: "in-stock", stockQty: 6, desc: "12 piezas" },
      { id: "pan-bimbollos-parrilleros-12p-1032g", name: "Bimbollos Parrilleros 12p 1032g", price: 105.00, wholesalePrice: 87.15, subline: "Panes", stockStatus: "in-stock", stockQty: 5, desc: "12 piezas · 1032 g" },
      { id: "pan-molido-5kg", name: "Molido 5kg", price: 330.00, wholesalePrice: 273.90, subline: "Panes", stockStatus: "in-stock", stockQty: 4, desc: "5 kg" }
    ]
  },
  {
    id: "tortillas-tostadas-totopos",
    title: "Tortillas, Tostadas y Totopos",
    items: [
      { id: "tort-salsas-dh", name: "Salsas DH Mora/Arbol/Verde/Taquera", price: 22.00, wholesalePrice: 18.48, subline: "Tortillas", stockStatus: "in-stock", stockQty: 12, desc: "Salsas DH" },
      { id: "tort-harina-15p-225g", name: "Tortilla Harina 15p 225g", price: 15.00, wholesalePrice: 12.60, subline: "Tortillas", stockStatus: "in-stock", stockQty: 14, desc: "15 piezas · 225 g" },
      { id: "tort-hna-chihuahua-10p-535g-dh", name: "Tortilla Hna Chihuahua 10p 535g DH", price: 25.00, wholesalePrice: 21.00, subline: "Tortillas", stockStatus: "in-stock", stockQty: 10, desc: "10 piezas · 535 g DH" },
      { id: "tort-tortillinas-12p-tr", name: "Tortillinas 12p TR", price: 25.00, wholesalePrice: 20.75, subline: "Tortillas", stockStatus: "in-stock", stockQty: 12, desc: "12 piezas · TR" },
      { id: "tort-f19-20p-dh", name: "Tortilla F19 20p DH", price: 32.00, wholesalePrice: 26.88, subline: "Tortillas", stockStatus: "in-stock", stockQty: 9, desc: "20 piezas · DH" },
      { id: "tort-tortillinas-22p-tr", name: "Tortillinas 22p TR", price: 38.00, wholesalePrice: 31.54, subline: "Tortillas", stockStatus: "in-stock", stockQty: 8, desc: "22 piezas · TR" },
      { id: "tort-f15-mty-22p-418gdh", name: "Tortilla F15 Mty 22p 418gDH", price: 26.00, wholesalePrice: 21.84, subline: "Tortillas", stockStatus: "in-stock", stockQty: 10, desc: "22 piezas · 418 g DH" },
      { id: "tort-f12-30p-510g-dh", name: "Tortilla F12 30p 510g DH", price: 32.00, wholesalePrice: 26.88, subline: "Tortillas", stockStatus: "in-stock", stockQty: 9, desc: "30 piezas · 510 g DH" },
      { id: "tort-regias-30p-600g-bolsa-dh", name: "Tortilla Regias 30p 600g BOLSA DH", price: 35.00, wholesalePrice: 29.40, subline: "Tortillas", stockStatus: "in-stock", stockQty: 9, desc: "30 piezas · 600 g Bolsa DH" },
      { id: "tost-salmas-90g-sanissimo", name: "Salmas 90g Sanissimo", price: 24.00, wholesalePrice: 19.44, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 12, desc: "90 g · Sanissimo" },
      { id: "tost-clasica-18p-216g", name: "Tostada Clasica 18p 216g", price: 25.00, wholesalePrice: 20.25, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 10, desc: "18 piezas · 216 g" },
      { id: "tost-plana-15p-mr", name: "Tostada Plana 15p MR", price: 26.00, wholesalePrice: 21.32, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 10, desc: "15 piezas · MR" },
      { id: "tost-tostaditas-horneadas-20p-160g-san", name: "Tostaditas Horneadas 20p 160g SAN", price: 28.00, wholesalePrice: 22.68, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 9, desc: "20 piezas · 160 g SAN" },
      { id: "tost-totopos-280g-dh", name: "Totopos 280g DH", price: 30.00, wholesalePrice: 24.60, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 10, desc: "280 g · DH" },
      { id: "tost-flow-pack-salmas-8p", name: "Flow Pack Salmas 8p", price: 32.00, wholesalePrice: 25.92, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 10, desc: "8 piezas" },
      { id: "tost-salmas-144g-san", name: "Salmas 144g SAN", price: 32.00, wholesalePrice: 25.92, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 9, desc: "144 g · SAN" },
      { id: "tost-totopos-chilaquiles-280g-mr", name: "Totopos Chilaquiles 280g MR", price: 32.00, wholesalePrice: 26.24, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 10, desc: "280 g · MR" },
      { id: "tost-totopos-clasicos-200g-san", name: "Totopos Clasicos 200g SAN", price: 33.00, wholesalePrice: 26.73, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 10, desc: "200 g · SAN" },
      { id: "tost-ondulada-roja-mr", name: "Tostada Ondulada / Roja MR", price: 37.00, wholesalePrice: 30.34, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 8, desc: "MR" },
      { id: "tost-clasica-216g-sanissimo", name: "Tostada Clásica 216g Sanissimo", price: 38.00, wholesalePrice: 30.78, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 9, desc: "216 g · Sanissimo" },
      { id: "tost-kodyz-350g", name: "Tostada Kodyz 350g", price: 42.00, wholesalePrice: 34.44, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 7, desc: "350 g" },
      { id: "tost-totopo-1p-500g-bolsa-dh", name: "Totopo 1p 500g BOLSA DH", price: 48.00, wholesalePrice: 39.36, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 7, desc: "500 g · Bolsa DH" },
      { id: "tost-roja-50p-dh", name: "Tostada Roja 50p DH", price: 50.00, wholesalePrice: 41.00, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 6, desc: "50 piezas · DH" },
      { id: "tost-ajonjoli-1p-216g-bolsa-san", name: "Tostada con Ajonjoli 1p 216g BOLSA SAN", price: 30.00, wholesalePrice: 24.30, subline: "Tostadas y Totopos", stockStatus: "in-stock", stockQty: 9, desc: "216 g · Bolsa SAN" }
    ]
  },
  {
    id: "oroweat-wonder",
    title: "Oroweat y Wonder",
    items: [
      { id: "oro-thins-multigrano-255g", name: "Thins Multigrano 255g", price: 35.00, wholesalePrice: 28.70, subline: "Oroweat", stockStatus: "in-stock", stockQty: 8, desc: "255 g · Oroweat" },
      { id: "oro-pan-100-integral-680g", name: "Pan 100% Integral 680g", price: 80.00, wholesalePrice: 65.60, subline: "Oroweat", stockStatus: "in-stock", stockQty: 7, desc: "680 g · Oroweat" },
      { id: "oro-pan-12-granos-680g", name: "Pan 12 Granos 680g", price: 80.00, wholesalePrice: 65.60, subline: "Oroweat", stockStatus: "in-stock", stockQty: 7, desc: "680 g · Oroweat" },
      { id: "oro-pan-multigrano-680g", name: "Pan Multigrano 680g", price: 80.00, wholesalePrice: 65.60, subline: "Oroweat", stockStatus: "in-stock", stockQty: 7, desc: "680 g · Oroweat" },
      { id: "won-chocotorro", name: "Chocotorro", price: 15.00, wholesalePrice: 12.45, subline: "Wonder", stockStatus: "in-stock", stockQty: 14, desc: "Pieza · Wonder" },
      { id: "won-dalmata", name: "Dalmata", price: 15.00, wholesalePrice: 12.45, subline: "Wonder", stockStatus: "in-stock", stockQty: 14, desc: "Pieza · Wonder" },
      { id: "won-hot-dog-8p", name: "Hot Dog 8p", price: 48.00, wholesalePrice: 39.84, subline: "Wonder", stockStatus: "in-stock", stockQty: 9, desc: "8 piezas · Wonder" },
      { id: "won-super-pan-blanco-ajonjoli", name: "Super Pan Blanco con Ajonjolí", price: 54.00, wholesalePrice: 44.82, subline: "Wonder", stockStatus: "in-stock", stockQty: 9, desc: "Wonder" },
      { id: "won-pan-100-ajonjoli", name: "Pan 100% con Ajonjolí", price: 56.00, wholesalePrice: 46.48, subline: "Wonder", stockStatus: "in-stock", stockQty: 8, desc: "Wonder" },
      { id: "won-super-hot-dogs-8p-526", name: "Super Hot Dogs 8p 526", price: 58.00, wholesalePrice: 48.14, subline: "Wonder", stockStatus: "in-stock", stockQty: 8, desc: "8 piezas · 526" },
      { id: "won-super-bollos-8p", name: "Super Bollos 8p", price: 65.00, wholesalePrice: 53.95, subline: "Wonder", stockStatus: "in-stock", stockQty: 7, desc: "8 piezas · Wonder" }
    ]
  },
  {
    id: "barras-galletas-pasteles",
    title: "Barras, Galletas, Suandy, Gabi y Pasteles",
    items: [
      { id: "bar-bran-frut-fresa-pina", name: "Bran Frut Fresa y Piña", price: 10.00, wholesalePrice: 8.31, subline: "Barras", stockStatus: "in-stock", stockQty: 14, desc: "Barra" },
      { id: "bar-multigrano-nuez-linaza", name: "Barra Multigrano Nuez y Linaza", price: 12.00, wholesalePrice: 9.96, subline: "Barras", stockStatus: "in-stock", stockQty: 12, desc: "Barra" },
      { id: "bar-proteina-1p-40g-flow-bim", name: "Barra Proteina 1p 40g FLOW BIM", price: 15.00, wholesalePrice: 12.45, subline: "Barras", stockStatus: "in-stock", stockQty: 10, desc: "1 pieza · 40 g Flow Bim" },
      { id: "bar-fruitgrain-salvfresa-5pz-67g", name: "FRUITGRAIN SALVFRESA 5PZ 67G", price: 15.00, wholesalePrice: 12.45, subline: "Barras", stockStatus: "in-stock", stockQty: 10, desc: "5 piezas · 67 g" },

      { id: "gal-bon-o-bon-dpy", name: "Bon O Bon DPY", price: 6.00, wholesalePrice: 5.04, subline: "Galletas", stockStatus: "in-stock", stockQty: 20, desc: "DPY" },
      { id: "gal-canelitas-bites-57g", name: "Canelitas Bites 57g", price: 10.00, wholesalePrice: 8.40, subline: "Galletas", stockStatus: "in-stock", stockQty: 14, desc: "57 g" },
      { id: "gal-triki-trakes-bites-57g", name: "Triki Trakes Bites 57g", price: 10.00, wholesalePrice: 8.40, subline: "Galletas", stockStatus: "in-stock", stockQty: 14, desc: "57 g" },
      { id: "gal-rocko", name: "Rocko", price: 10.00, wholesalePrice: 8.40, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "Galleta" },
      { id: "gal-mini-barritas-fresa-4p-49g", name: "Mini Barritas Fresa 4p 49.3g", price: 10.00, wholesalePrice: 8.40, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "4 piezas · 49.3 g" },
      { id: "gal-bombonete-55g", name: "Bombonete 55g", price: 15.00, wholesalePrice: 12.60, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "55 g" },
      { id: "gal-barritas-fresa-pina", name: "Barritas Fresa y Piña", price: 15.00, wholesalePrice: 12.60, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "Paquete" },
      { id: "gal-lors", name: "Lors", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "gal-suavicremas-100g", name: "Suavicremas 100g", price: 15.00, wholesalePrice: 12.60, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "100 g" },
      { id: "gal-plativolos", name: "Plativolos", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "gal-triki-trakes", name: "Triki Trakes", price: 24.00, wholesalePrice: 20.16, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "gal-sponch", name: "Sponch", price: 24.00, wholesalePrice: 20.16, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "gal-principe-variedad", name: "Príncipe Variedad", price: 25.00, wholesalePrice: 21.00, subline: "Galletas", stockStatus: "in-stock", stockQty: 9, desc: "Variedad" },
      { id: "gal-canelitas-12p-120g", name: "Canelitas 12p 120g", price: 25.00, wholesalePrice: 21.00, subline: "Galletas", stockStatus: "in-stock", stockQty: 9, desc: "12 piezas · 120 g" },
      { id: "gal-polvorones-8p-148g", name: "Polvorones 8p 148g", price: 25.00, wholesalePrice: 21.00, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "8 piezas · 148 g" },
      { id: "gal-fruti-sponch-8p-124g", name: "Fruti Sponch 8p 124g", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "8 piezas · 124 g" },
      { id: "gal-maxi-tubos", name: "Maxi Tubos", price: 34.00, wholesalePrice: 28.56, subline: "Galletas", stockStatus: "in-stock", stockQty: 7, desc: "Tubo" },
      { id: "gal-mini-barritas-222g", name: "Mini Barritas 222g", price: 34.00, wholesalePrice: 28.56, subline: "Galletas", stockStatus: "in-stock", stockQty: 7, desc: "222 g" },
      { id: "gal-tubo-gansito-pinguino", name: "Tubo Galleta Gansito / Galleta Pingüino", price: 34.00, wholesalePrice: 28.56, subline: "Galletas", stockStatus: "in-stock", stockQty: 7, desc: "Tubo" },
      { id: "gal-deliciosas-vainilla-chocochispas-60g", name: "Deliciosas Vainilla y Chocochispas 60g", price: 10.00, wholesalePrice: 8.40, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "60 g" },
      { id: "gal-marias", name: "Marías", price: 18.00, wholesalePrice: 15.12, subline: "Galletas", stockStatus: "in-stock", stockQty: 11, desc: "Paquete" },
      { id: "gal-variedad-favoritas-155gr", name: "Variedad Favoritas 155gr", price: 15.00, wholesalePrice: 12.60, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "155 g" },
      { id: "gal-saladas", name: "Saladas", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 11, desc: "Paquete" },
      { id: "gal-deliciosas-vainilla-155g", name: "Deliciosas Vainilla 155g", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "155 g" },
      { id: "gal-canapinas-140g", name: "Canapinas 140g", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 9, desc: "140 g" },
      { id: "gal-deliciosas-chocochispas-155g", name: "Deliciosas Chocochispas 155g", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "155 g" },
      { id: "gal-animalitos-karamelo", name: "Animalitos Karamelo", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 10, desc: "Paquete" },
      { id: "gal-decanelas-rosquillas-1p-185g", name: "Decanelas Rosquillas 1p 185g", price: 24.00, wholesalePrice: 20.16, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "1 pieza · 185 g" },
      { id: "gal-magnas", name: "Magnas", price: 25.00, wholesalePrice: 21.00, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "Paquete" },
      { id: "gal-deliciosas-betunadas", name: "Deliciosas Betunadas", price: 28.00, wholesalePrice: 23.52, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "Paquete" },
      { id: "gal-deliciosas-chochitos", name: "Deliciosas Chochitos", price: 28.00, wholesalePrice: 23.52, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "Paquete" },
      { id: "gal-polvoroncito-1p-panera", name: "Polvoroncito 1p (Panera)", price: 2.00, wholesalePrice: 1.68, subline: "Galletas", stockStatus: "in-stock", stockQty: 25, desc: "1 pieza · Panera" },
      { id: "gal-pastitas-cuadradas-7p-54g", name: "Pastitas Cuadradas 7p 54g", price: 12.00, wholesalePrice: 10.08, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "7 piezas · 54 g" },
      { id: "gal-mini-polvoroncitos-5p-50g-tr", name: "Mini Polvoroncitos 5p 50g TIRA TR", price: 12.00, wholesalePrice: 10.08, subline: "Galletas", stockStatus: "in-stock", stockQty: 12, desc: "5 piezas · 50 g Tira TR" },
      { id: "gal-variedad-galletas-avena", name: "Variedad de Galletas Avena", price: 12.00, wholesalePrice: 10.08, subline: "Galletas", stockStatus: "in-stock", stockQty: 11, desc: "Avena" },
      { id: "gal-polvoroncitos-caseros-6p", name: "Polvoroncitos Caseros 6p", price: 18.00, wholesalePrice: 15.12, subline: "Galletas", stockStatus: "in-stock", stockQty: 9, desc: "6 piezas" },
      { id: "gal-tartinas-8p", name: "Tartinas 8p", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 9, desc: "8 piezas" },
      { id: "gal-deliciosas-vainilla-250g", name: "Deliciosas Vainilla 250g", price: 28.00, wholesalePrice: 23.52, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "250 g" },
      { id: "gal-deliciosas-chocochispas-250g", name: "Deliciosas Chocochispas 250g", price: 28.00, wholesalePrice: 23.52, subline: "Galletas", stockStatus: "in-stock", stockQty: 8, desc: "250 g" },
      { id: "gal-deliciosas-bombon-1p-170g", name: "Deliciosas Bombon 1p 170g", price: 30.00, wholesalePrice: 25.20, subline: "Galletas", stockStatus: "in-stock", stockQty: 7, desc: "1 pieza · 170 g" },
      { id: "gal-animalitos-chocolate-1p-160g", name: "Animalitos Chocolate 1p 160g", price: 20.00, wholesalePrice: 16.80, subline: "Galletas", stockStatus: "in-stock", stockQty: 9, desc: "1 pieza · 160 g" },

      { id: "qe-hit-moracoco-6p", name: "QE Hit MoraCoco 6p", price: 8.00, wholesalePrice: 6.72, subline: "Galletas Qé", stockStatus: "in-stock", stockQty: 14, desc: "6 piezas · Qé" },
      { id: "qe-choxs-6p-81g", name: "QE Choxs 6p 81g", price: 12.00, wholesalePrice: 10.08, subline: "Galletas Qé", stockStatus: "in-stock", stockQty: 11, desc: "6 piezas · 81 g · Qé" },
      { id: "qe-rosco-1p-48g", name: "Rosco 1p 48g QE", price: 12.00, wholesalePrice: 9.96, subline: "Galletas Qé", stockStatus: "in-stock", stockQty: 11, desc: "1 pieza · 48 g · Qé" },

      { id: "sua-pastisetas", name: "Pastisetas", price: 30.00, wholesalePrice: 25.20, subline: "Suandy", stockStatus: "in-stock", stockQty: 8, desc: "Suandy" },
      { id: "sua-pastisetas-s-azucar", name: "Pastisetas s/azúcar", price: 32.00, wholesalePrice: 26.88, subline: "Suandy", stockStatus: "in-stock", stockQty: 7, desc: "Sin azúcar · Suandy" },
      { id: "sua-pastisetas-chocolate", name: "Pastisetas Chocolate", price: 35.00, wholesalePrice: 29.40, subline: "Suandy", stockStatus: "in-stock", stockQty: 7, desc: "Chocolate · Suandy" },

      { id: "gab-besos-nuez-1p-60g", name: "Besos Nuez 1p 60g GBI", price: 10.00, wholesalePrice: 8.31, subline: "Gabi", stockStatus: "in-stock", stockQty: 12, desc: "1 pieza · 60 g · Gabi" },
      { id: "gab-besos-chocolate-1p-60g", name: "Besos Chocolate 1p 60g", price: 10.00, wholesalePrice: 8.31, subline: "Gabi", stockStatus: "in-stock", stockQty: 12, desc: "1 pieza · 60 g · Gabi" },
      { id: "gab-orejitas-mantequilla-71g", name: "Orejitas Mantequilla 71g", price: 14.00, wholesalePrice: 11.62, subline: "Gabi", stockStatus: "in-stock", stockQty: 10, desc: "71 g · Gabi" },
      { id: "gab-tartas-mix", name: "Tartas MIX", price: 22.00, wholesalePrice: 18.26, subline: "Gabi", stockStatus: "in-stock", stockQty: 9, desc: "Mix · Gabi" },
      { id: "gab-tarta-luxury", name: "Tarta Luxury", price: 24.00, wholesalePrice: 19.92, subline: "Gabi", stockStatus: "in-stock", stockQty: 8, desc: "Luxury · Gabi" },
      { id: "gab-panera-oreja-22p-180g", name: "Panera Oreja 22p 180g", price: 30.00, wholesalePrice: 24.90, subline: "Gabi", stockStatus: "in-stock", stockQty: 8, desc: "22 piezas · 180 g · Gabi" },
      { id: "gab-tartas-fresa-4p-73g", name: "Tartas Fresa 4p 73.4g GBI", price: 10.00, wholesalePrice: 8.31, subline: "Gabi", stockStatus: "in-stock", stockQty: 12, desc: "4 piezas · 73.4 g · Gabi" },

      { id: "pas-mini-choco-roles", name: "Mini Choco Roles", price: 8.00, wholesalePrice: 6.64, subline: "Pasteles", stockStatus: "in-stock", stockQty: 15, desc: "Mini · Pasteles" },
      { id: "pas-mini-gansito", name: "Mini Gansito", price: 8.00, wholesalePrice: 6.64, subline: "Pasteles", stockStatus: "in-stock", stockQty: 15, desc: "Mini · Pasteles" },
      { id: "pas-mini-pinguino", name: "Mini Pinguino", price: 8.00, wholesalePrice: 6.64, subline: "Pasteles", stockStatus: "in-stock", stockQty: 15, desc: "Mini · Pasteles" },
      { id: "pas-pastelito-bocadin-1p-40g", name: "Pastelito Bocadin 1p 40g", price: 8.00, wholesalePrice: 6.64, subline: "Pasteles", stockStatus: "in-stock", stockQty: 14, desc: "1 pieza · 40 g" },
      { id: "pas-pastelito-canelitas-1p-58g", name: "Pastelito Canelitas 1p 58g", price: 12.00, wholesalePrice: 9.96, subline: "Pasteles", stockStatus: "in-stock", stockQty: 12, desc: "1 pieza · 58 g" },
      { id: "pas-napolitano-con-pasas-1p-70g", name: "Napolitano con Pasas 1p 70g", price: 12.00, wholesalePrice: 9.96, subline: "Pasteles", stockStatus: "in-stock", stockQty: 12, desc: "1 pieza · 70 g" },
      { id: "pas-pastelito-hersheys-1p-40g", name: "Pastelito Hersheys 1p 40g", price: 14.00, wholesalePrice: 11.62, subline: "Pasteles", stockStatus: "in-stock", stockQty: 11, desc: "1 pieza · 40 g" },
      { id: "pas-gansito", name: "Gansito", price: 20.00, wholesalePrice: 16.60, subline: "Pasteles", stockStatus: "in-stock", stockQty: 12, desc: "Pieza" },
      { id: "pas-rollo-fresa", name: "Rollo Fresa", price: 18.00, wholesalePrice: 14.94, subline: "Pasteles", stockStatus: "in-stock", stockQty: 10, desc: "Pieza" },
      { id: "pas-submarinos-variedad", name: "Submarinos Variedad", price: 20.00, wholesalePrice: 16.60, subline: "Pasteles", stockStatus: "in-stock", stockQty: 10, desc: "Variedad" },
      { id: "pas-napolitano-duo", name: "Napolitano Duo", price: 25.00, wholesalePrice: 20.75, subline: "Pasteles", stockStatus: "in-stock", stockQty: 9, desc: "Dúo" },
      { id: "pas-choco-roles", name: "Choco Roles", price: 24.00, wholesalePrice: 19.92, subline: "Pasteles", stockStatus: "in-stock", stockQty: 9, desc: "Paquete" },
      { id: "pas-pinguinos-2p", name: "Pinguinos 2p", price: 24.00, wholesalePrice: 19.92, subline: "Pasteles", stockStatus: "in-stock", stockQty: 9, desc: "2 piezas" },
      { id: "pas-variedad-duo-mini-pay", name: "Variedad Dúo Mini Pay", price: 25.00, wholesalePrice: 20.75, subline: "Pasteles", stockStatus: "in-stock", stockQty: 8, desc: "Dúo Mini Pay" },
      { id: "pas-pinguinos-3p", name: "Pinguinos 3p", price: 30.00, wholesalePrice: 24.90, subline: "Pasteles", stockStatus: "in-stock", stockQty: 8, desc: "3 piezas" }
    ]
  },
];

const STORE_OFFERS = [
  {
    id: "combo-desayuno-pan",
    name: "Combo Desayuno y Café",
    price: 46.00,
    subline: "Combos",
    stockStatus: "in-stock",
    stockQty: 10,
    desc: "1 Santa Clara Entera 1 L + 1 Concha Vainilla 1p 60g"
  },
  {
    id: "combo-botanero-don-paco",
    name: "Combo Botanero Don Paco",
    price: 42.00,
    subline: "Combos",
    stockStatus: "in-stock",
    stockQty: 12,
    desc: "1 Takis Fuego 70 g + 1 Coca-Cola Zero 600 ml"
  }
];

const CATEGORY_META = {
  "Todas": { short: "Todo", icon: "🏪" },
  "sabritas": { short: "Sabritas", icon: "🥔" },
  "barcel": { short: "Barcel", icon: "🌶️" },
  "pan-dulce": { short: "Pan Dulce", icon: "🥐" },
  "bebidas-lacteos": { short: "Bebidas", icon: "🥤" },
  "panes-bimbo": { short: "Panes", icon: "🍞" },
  "tortillas-tostadas-totopos": { short: "Tortillas", icon: "🌮" },
  "oroweat-wonder": { short: "Oroweat/Wonder", icon: "🥪" },
  "barras-galletas-pasteles": { short: "Galletas/Pastel", icon: "🍪" }
};

let selectedCategoryId = "Todas";
let selectedSublineFilter = "Todas";
let globalSearchQuery = "";
let activeDetailItemId = null;

// Mapa plano de todos los productos (categorías + ofertas)
const ALL_ITEMS_MAP = new Map();
STORE_CATEGORIES.forEach(cat => {
  cat.items.forEach(item => {
    ALL_ITEMS_MAP.set(item.id, { ...item, categoryId: cat.id, categoryTitle: cat.title });
  });
});
STORE_OFFERS.forEach(offer => {
  ALL_ITEMS_MAP.set(offer.id, { ...offer, categoryId: "ofertas", categoryTitle: "Combos y Ofertas" });
});

function getCategoryEmoji(categoryId, subline = "") {
  const sub = subline.toLowerCase();
  if (sub.includes("pastel") || sub.includes("gansito")) return "🧁";
  if (sub.includes("galleta") || sub.includes("suandy") || sub.includes("gabi")) return "🍪";
  if (sub.includes("barra")) return "🌾";
  if (sub.includes("lácteo") || sub.includes("leche")) return "🥛";
  if (sub.includes("agua")) return "💧";
  if (sub.includes("tostada") || sub.includes("totopo")) return "🔺";
  if (sub.includes("tortilla")) return "🫓";
  if (sub.includes("cacahuate")) return "🥜";
  return (CATEGORY_META[categoryId] && CATEGORY_META[categoryId].icon) || "🛒";
}

function getStockMeta(item) {
  if (item.stockStatus === "out-stock" || item.stockQty <= 0) {
    return { label: "Agotado", css: "out-stock", available: false };
  }
  if (item.stockStatus === "low-stock" || item.stockQty <= 5) {
    return { label: `Pocas (${item.stockQty})`, css: "low-stock", available: true };
  }
  return { label: "En stock", css: "in-stock", available: true };
}

function switchSection(sectionId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${sectionId}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === sectionId);
  });

  if (sectionId === "catalogo") {
    renderCatalogView();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// BUSCADOR SUPERIOR GLOBAL
// ==========================================
function handleGlobalSearch(value) {
  globalSearchQuery = value.trim().toLowerCase();
  const clearBtn = document.getElementById("clearSearchBtn");
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", !globalSearchQuery);
  }

  // Si el usuario escribe en el buscador desde Inicio u Ofertas, saltar automáticamente a Catálogo
  const currentCatalog = document.getElementById("view-catalogo");
  if (globalSearchQuery && !currentCatalog.classList.contains("active")) {
    switchSection("catalogo");
  } else {
    renderCatalogView();
  }
}

function clearGlobalSearch() {
  const input = document.getElementById("globalSearchInput");
  if (input) input.value = "";
  globalSearchQuery = "";
  const clearBtn = document.getElementById("clearSearchBtn");
  if (clearBtn) clearBtn.classList.add("hidden");
  renderCatalogView();
}

// ==========================================
// CARRUSEL DE CATEGORÍAS Y SUBCATEGORÍAS
// ==========================================
function selectCategoryAndOpenCatalog(catId) {
  selectedCategoryId = catId;
  selectedSublineFilter = "Todas";
  switchSection("catalogo");
}

function renderCategoryCarousel(containerId, isCatalog) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const totalProducts = STORE_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);
  const tiles = [
    { id: "Todas", label: "Todo", icon: "🏪", count: `${totalProducts} prod.` },
    ...STORE_CATEGORIES.map(c => ({
      id: c.id,
      label: (CATEGORY_META[c.id] && CATEGORY_META[c.id].short) || c.title,
      icon: (CATEGORY_META[c.id] && CATEGORY_META[c.id].icon) || "📦",
      count: `${c.items.length} prod.`
    }))
  ];

  container.innerHTML = tiles
    .map(t => {
      const isActive = isCatalog && selectedCategoryId === t.id;
      return `
        <button type="button" class="cat-tile ${isActive ? "active" : ""}" onclick="selectCategoryAndOpenCatalog('${t.id}')">
          <div class="cat-tile-icon">${t.icon}</div>
          <div class="cat-tile-label">${t.label}</div>
          <div class="cat-tile-count">${t.count}</div>
        </button>
      `;
    })
    .join("");
}

function renderSublinePills() {
  const wrap = document.getElementById("sublinePillsWrap");
  if (!wrap) return;

  if (selectedCategoryId === "Todas") {
    wrap.innerHTML = "";
    return;
  }

  const cat = STORE_CATEGORIES.find(c => c.id === selectedCategoryId);
  if (!cat) {
    wrap.innerHTML = "";
    return;
  }

  const sublines = ["Todas", ...new Set(cat.items.map(i => i.subline).filter(Boolean))];
  if (sublines.length <= 2) {
    wrap.innerHTML = "";
    return;
  }

  wrap.innerHTML = sublines
    .map(sub => `
      <button
        type="button"
        class="pill ${selectedSublineFilter === sub ? "active" : ""}"
        onclick="selectSubline('${sub.replace(/'/g, "\\'")}')"
      >
        ${sub === "Todas" ? "Todas las subcategorías" : sub}
      </button>
    `)
    .join("");
}

function selectSubline(sub) {
  selectedSublineFilter = sub;
  renderCatalogView();
}

// ==========================================
// CONTROLES DE CANTIDAD INLINE (+ / - 1 +)
// ==========================================
function getCartItemQty(itemId) {
  const found = cart.find(c => c.key === itemId);
  return found ? found.qty : 0;
}

function renderInlineQtyControl(item) {
  const stock = getStockMeta(item);
  const qty = getCartItemQty(item.id);
  const safeName = item.name.replace(/'/g, "\\'");
  const safeSub = (item.subline || "").replace(/'/g, "\\'");

  if (!stock.available) {
    return `<button type="button" class="btn-quick-plus" disabled title="Agotado">×</button>`;
  }

  if (qty > 0) {
    return `
      <div class="quick-qty-control" onclick="event.stopPropagation()">
        <button type="button" class="quick-qty-btn" onclick="changeItemQtyById('${item.id}', -1)">−</button>
        <span class="quick-qty-val">${qty}</span>
        <button type="button" class="quick-qty-btn" onclick="addToCart('${item.id}', '${safeName}', ${item.price}, '${safeSub}', ${item.stockQty})">+</button>
      </div>
    `;
  }

  return `
    <button
      type="button"
      class="btn-quick-plus"
      title="Agregar al carrito"
      onclick="event.stopPropagation(); addToCart('${item.id}', '${safeName}', ${item.price}, '${safeSub}', ${item.stockQty})"
    >+</button>
  `;
}

// ==========================================
// TARJETAS DE PRODUCTO Y RENDER DE CATÁLOGO
// ==========================================
function renderProductCard(item) {
  const stock = getStockMeta(item);
  return `
    <div class="item-card ${!stock.available ? "out-of-stock" : ""}" onclick="openProductDetail('${item.id}')">
      <div class="item-info">
        <div class="item-title-row">
          <span class="item-title">${item.name}</span>
          <span class="stock-badge ${stock.css}">${stock.label}</span>
        </div>
        ${item.desc ? `<div class="item-meta">${item.desc}</div>` : ""}
        <div class="item-tap-hint">Ver detalles y similares ›</div>
      </div>
      <div class="item-actions">
        <span class="item-price">$${item.price.toFixed(2)}</span>
        ${renderInlineQtyControl(item)}
      </div>
    </div>
  `;
}

function renderMiniProductCard(item, closeCartBeforeOpen = false) {
  const emoji = getCategoryEmoji(item.categoryId, item.subline);
  const openAction = closeCartBeforeOpen
    ? `toggleCart(false); openProductDetail('${item.id}')`
    : `openProductDetail('${item.id}')`;

  return `
    <div class="mini-product-card" onclick="${openAction}">
      <div>
        <div class="mini-card-top">
          <span class="mini-card-emoji">${emoji}</span>
          <span class="mini-card-price">$${item.price.toFixed(2)}</span>
        </div>
        <div class="mini-card-title">${item.name}</div>
        <div class="mini-card-meta">${item.desc || item.subline || ""}</div>
      </div>
      <div class="mini-card-action">
        ${renderInlineQtyControl(item)}
      </div>
    </div>
  `;
}

function renderHomeFeatured() {
  const strip = document.getElementById("homeFeaturedStrip");
  if (!strip) return;

  const featuredIds = [
    "dor-flamin-hot-58",
    "bar-takis-fuego-70",
    "pan-concha-vainilla-1p-60g",
    "beb-cola-per-600",
    "pas-gansito",
    "beb-leche-nito",
    "gal-triki-trakes",
    "beb-agua-ciel-1l"
  ];
  const items = featuredIds.map(id => ALL_ITEMS_MAP.get(id)).filter(Boolean);
  strip.innerHTML = items.map(item => renderMiniProductCard(item)).join("");
}

function renderCatalogView() {
  renderCategoryCarousel("catalogCategoryCarousel", true);
  renderSublinePills();

  const container = document.getElementById("catalog-accordions");
  const headingEl = document.getElementById("catalogCurrentHeading");
  const countSubEl = document.getElementById("catalogCountSub");
  const onlyInStock = Boolean(document.getElementById("onlyInStockCheck")?.checked);

  if (!container) return;
  container.innerHTML = "";

  const categoriesToShow = selectedCategoryId === "Todas"
    ? STORE_CATEGORIES
    : STORE_CATEGORIES.filter(c => c.id === selectedCategoryId);

  if (headingEl) {
    if (globalSearchQuery) {
      headingEl.textContent = `RESULTADOS PARA "${globalSearchQuery.toUpperCase()}"`;
    } else if (selectedCategoryId === "Todas") {
      headingEl.textContent = "CATÁLOGO COMPLETO";
    } else {
      const catObj = STORE_CATEGORIES.find(c => c.id === selectedCategoryId);
      headingEl.textContent = catObj ? catObj.title.toUpperCase() : "CATÁLOGO";
    }
  }

  let totalMatched = 0;

  categoriesToShow.forEach((cat, idx) => {
    const filteredItems = cat.items.filter(item => {
      const stock = getStockMeta(item);
      if (onlyInStock && !stock.available) return false;
      if (selectedCategoryId !== "Todas" && selectedSublineFilter !== "Todas" && item.subline !== selectedSublineFilter) {
        return false;
      }
      if (!globalSearchQuery) return true;
      const haystack = `${item.name} ${item.desc || ""} ${item.subline || ""} ${cat.title}`.toLowerCase();
      return haystack.includes(globalSearchQuery);
    });

    if (filteredItems.length === 0) return;
    totalMatched += filteredItems.length;

    const groupedBySubline = [];
    const sublineMap = new Map();
    filteredItems.forEach(item => {
      const key = item.subline || cat.title;
      if (!sublineMap.has(key)) {
        const group = { subline: key, items: [] };
        sublineMap.set(key, group);
        groupedBySubline.push(group);
      }
      sublineMap.get(key).items.push(item);
    });

    const shouldOpen = idx === 0 || Boolean(globalSearchQuery) || selectedCategoryId !== "Todas";
    const bodyHTML = groupedBySubline
      .map(group => `
        <div class="subline-heading">${group.subline}</div>
        ${group.items.map(item => renderProductCard(item)).join("")}
      `)
      .join("");

    const acc = document.createElement("div");
    acc.className = `accordion-item ${shouldOpen ? "open" : ""}`;
    acc.id = `acc-${cat.id}`;

    acc.innerHTML = `
      <button type="button" class="accordion-header" onclick="toggleAccordion('acc-${cat.id}')">
        <span>${cat.title} (${filteredItems.length})</span>
        <span class="arrow">${shouldOpen ? "▲" : "▼"}</span>
      </button>
      <div class="accordion-body">${bodyHTML}</div>
    `;
    container.appendChild(acc);
  });

  if (countSubEl) {
    countSubEl.textContent = `${totalMatched} producto(s) disponibles · Toca un producto para ver detalles y similares`;
  }

  if (!container.innerHTML) {
    container.innerHTML = `<p class="empty-cart">No se encontraron productos con ese filtro o búsqueda.</p>`;
  }
}

function renderOffers() {
  const container = document.getElementById("offers-container");
  if (!container) return;
  container.innerHTML = STORE_OFFERS.map(offer => renderProductCard(offer)).join("");
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const isOpen = el.classList.toggle("open");
  const arrow = el.querySelector(".arrow");
  if (arrow) arrow.textContent = isOpen ? "▲" : "▼";
}

// ==========================================
// MODAL DETALLE DE PRODUCTO + ARTÍCULOS SIMILARES
// ==========================================
function getSimilarProducts(item, limit = 8) {
  const all = Array.from(ALL_ITEMS_MAP.values()).filter(p => p.id !== item.id && getStockMeta(p).available);
  // Prioridad 1: misma subcategoría
  const sameSubline = all.filter(p => p.subline && p.subline === item.subline);
  // Prioridad 2: misma categoría
  const sameCategory = all.filter(p => p.categoryId === item.categoryId && p.subline !== item.subline);
  return [...sameSubline, ...sameCategory].slice(0, limit);
}

function openProductDetail(itemId) {
  const item = ALL_ITEMS_MAP.get(itemId);
  if (!item) return;

  activeDetailItemId = itemId;
  const stock = getStockMeta(item);
  const emoji = getCategoryEmoji(item.categoryId, item.subline);
  const similares = getSimilarProducts(item, 8);

  const body = document.getElementById("productDetailBody");
  body.innerHTML = `
    <div class="detail-hero">
      <div class="detail-emoji-box">${emoji}</div>
      <div>
        <div class="item-title-row">
          <span class="stock-badge ${stock.css}">${stock.label}</span>
          <span class="detail-subline">${item.subline || item.categoryTitle}</span>
        </div>
        <h3 class="detail-title">${item.name}</h3>
        <p class="detail-subline">${item.desc || "Disponible para recoger en Miscelánea Don Paco"}</p>
      </div>
    </div>

    <div class="detail-price-bar">
      <div>
        <div class="detail-subline">Precio en tienda</div>
        <div class="detail-price-big">$${item.price.toFixed(2)}</div>
      </div>
      <div>
        ${renderInlineQtyControl(item)}
      </div>
    </div>

    ${
      similares.length > 0
        ? `
        <div class="similar-section">
          <h4>Artículos similares</h4>
          <div class="horizontal-product-strip">
            ${similares.map(sim => renderMiniProductCard(sim)).join("")}
          </div>
        </div>
      `
        : ""
    }
  `;

  document.getElementById("productDetailOverlay").classList.add("open");
  document.getElementById("productDetailModal").classList.add("open");
}

function closeProductDetail() {
  activeDetailItemId = null;
  document.getElementById("productDetailOverlay").classList.remove("open");
  document.getElementById("productDetailModal").classList.remove("open");
}

// ==========================================
// CARRITO DE COMPRAS + SUGERENCIAS "SEGÚN TU CARRITO"
// ==========================================
let cart = JSON.parse(localStorage.getItem("don_paco_cart") || "[]");

function refreshAllViews() {
  renderCart();
  renderHomeFeatured();
  renderOffers();
  if (document.getElementById("view-catalogo")?.classList.contains("active")) {
    renderCatalogView();
  }
  if (activeDetailItemId) {
    openProductDetail(activeDetailItemId);
  }
}

function saveCart() {
  localStorage.setItem("don_paco_cart", JSON.stringify(cart));
  refreshAllViews();
}

function addToCart(key, name, price, detail = "", maxStock = 99) {
  if (maxStock <= 0) {
    alert("Este producto está agotado por el momento.");
    return;
  }

  const existing = cart.find(item => item.key === key);
  if (existing) {
    if (existing.qty + 1 > maxStock) {
      alert(`Solo tenemos ${maxStock} pieza(s) disponible(s) en stock de este producto.`);
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ key, name, price, detail, qty: 1, maxStock });
  }
  saveCart();
}

function changeItemQtyById(key, delta) {
  const idx = cart.findIndex(item => item.key === key);
  if (idx === -1) return;
  updateQty(idx, delta);
}

function updateQty(index, delta) {
  const target = cart[index];
  const nextQty = target.qty + delta;
  if (nextQty > (target.maxStock || 99)) {
    alert(`Máximo disponible en stock: ${target.maxStock} pieza(s).`);
    return;
  }
  target.qty = nextQty;
  if (target.qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartOverlay").classList.toggle("open", open);
  if (open) {
    renderCartSuggestions();
  }
}

function getCartSuggestions(limit = 6) {
  const inCartIds = new Set(cart.map(c => c.key));
  const pool = Array.from(ALL_ITEMS_MAP.values()).filter(p => !inCartIds.has(p.id) && getStockMeta(p).available);

  if (cart.length === 0) {
    const defaultIds = ["beb-cola-per-600", "dor-flamin-hot-58", "pan-concha-vainilla-1p-60g", "pas-gansito", "beb-agua-ciel-1l", "gal-triki-trakes"];
    return defaultIds.map(id => ALL_ITEMS_MAP.get(id)).filter(Boolean);
  }

  // Detectar categorías presentes en el carrito para sugerir complementos
  const cartCategories = new Set();
  cart.forEach(c => {
    const meta = ALL_ITEMS_MAP.get(c.key);
    if (meta) cartCategories.add(meta.categoryId);
  });

  const complementaryCategoryOrder = [];
  if (!cartCategories.has("bebidas-lacteos")) complementaryCategoryOrder.push("bebidas-lacteos");
  if (!cartCategories.has("sabritas") && !cartCategories.has("barcel")) complementaryCategoryOrder.push("sabritas", "barcel");
  if (!cartCategories.has("pan-dulce") && !cartCategories.has("barras-galletas-pasteles")) complementaryCategoryOrder.push("pan-dulce", "barras-galletas-pasteles");

  const suggestions = [];
  complementaryCategoryOrder.forEach(catId => {
    const matches = pool.filter(p => p.categoryId === catId).slice(0, 2);
    suggestions.push(...matches);
  });

  if (suggestions.length < limit) {
    for (const p of pool) {
      if (!suggestions.some(s => s.id === p.id)) {
        suggestions.push(p);
      }
      if (suggestions.length >= limit) break;
    }
  }

  return suggestions.slice(0, limit);
}

function renderCartSuggestions() {
  const strip = document.getElementById("cartSuggestionsStrip");
  if (!strip) return;

  const suggestions = getCartSuggestions(6);
  strip.innerHTML = suggestions
    .map(item => {
      const safeName = item.name.replace(/'/g, "\\'");
      const safeSub = (item.subline || "").replace(/'/g, "\\'");
      const emoji = getCategoryEmoji(item.categoryId, item.subline);
      return `
        <div class="suggestion-card">
          <div>
            <div style="font-size:1.25rem;margin-bottom:3px;">${emoji}</div>
            <div class="suggestion-card-title">${item.name}</div>
          </div>
          <div class="suggestion-card-bottom">
            <span class="suggestion-card-price">$${item.price.toFixed(2)}</span>
            <button
              type="button"
              class="btn-quick-plus"
              style="width:28px;height:28px;font-size:1rem;"
              onclick="addToCart('${item.id}', '${safeName}', ${item.price}, '${safeSub}', ${item.stockQty})"
            >+</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotal");
  const bottomBar = document.getElementById("bottomCartBar");
  const bottomTitle = document.getElementById("bottomCartTitle");
  const bottomTotal = document.getElementById("bottomCartTotal");

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (totalEl) totalEl.textContent = `$${totalPrice.toFixed(2)}`;

  if (bottomBar) {
    bottomBar.classList.toggle("hidden", totalItems === 0);
    if (bottomTitle) {
      bottomTitle.textContent = `Ver el carrito · ${totalItems} ${totalItems === 1 ? "artículo" : "artículos"}`;
    }
    if (bottomTotal) {
      bottomTotal.textContent = `$${totalPrice.toFixed(2)}`;
    }
  }

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart">Tu lista está vacía. Agrega productos disponibles del catálogo.</p>`;
    renderCartSuggestions();
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${item.detail} · $${item.price.toFixed(2)} c/u</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${idx}, -1)">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");

  renderCartSuggestions();
}

function sendOrderWhatsApp() {
  if (cart.length === 0) {
    alert("Tu lista está vacía. Agrega al menos un producto.");
    return;
  }

  const name = document.getElementById("customerName").value.trim() || "Cliente";
  const payment = document.getElementById("paymentMethod").value;
  const notes = document.getElementById("orderNotes").value.trim();

  let total = 0;
  let message = `🏪 *NUEVO PEDIDO — MISCELÁNEA DON PACO*\n`;
  message += `👤 *Cliente:* ${name}\n`;
  message += `🛍️ *Entrega:* Pasar a recoger en tienda\n`;
  message += `💳 *Pago en mostrador:* ${payment}\n`;
  message += `\n*Productos apartados:*\n`;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    message += `• ${item.qty}x ${item.name} ($${subtotal.toFixed(2)})\n`;
  });

  message += `\n💰 *Total estimado:* $${total.toFixed(2)}`;
  if (notes) {
    message += `\n📝 *Notas:* ${notes}`;
  }

  const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ==========================================
// INICIALIZACIÓN Y REGISTRO PWA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderCategoryCarousel("homeCategoryCarousel", false);
  renderHomeFeatured();
  renderCatalogView();
  renderOffers();
  renderCart();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("PWA Miscelánea Don Paco v4 lista"))
      .catch((err) => console.error("Error al registrar Service Worker:", err));
  });
}
