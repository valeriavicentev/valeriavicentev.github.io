/* ============================================================
   SITE CONTENT
   Edit this file to update the whole site. You never need to
   touch the HTML: every page reads from here.

   Tips
   - Images: put files in /assets/img/ and write the path, e.g.
     image: "assets/img/huaylillas.jpg". Leave "" to show a
     placeholder frame.
   - Entries with  placeholder: true  show as "To be added".
     Replace the text and delete that line when ready.
   - formats can be any of: "text", "video", "data", "audio", "photo"
   ============================================================ */

window.SITE = {
  name: "Valeria Vicente Vásquez",
  shortName: "Valeria Vicente",
  role: "Investigative journalist",
  location: "Lima, Peru",
  // Value proposition (one or two lines)
  tagline:
    "Freelance journalist. I investigate socio-environmental conflicts, extractive industries, organized crime and politics in Peru and Latin America.",
  // Short description under the tagline
  intro:
    "I combine field reporting, data analysis and documentary storytelling to explain complex systems through the people who live them.",
  email: "valeria.vicentevasquez@gmail.com",
  cv: "", // e.g. "assets/cv-valeria-vicente.pdf"
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/valeria-alejandra-vicente-vasquez/" },
    { label: "Instagram", url: "https://www.instagram.com/valeriavicentev" },
    { label: "X", url: "https://x.com/valeriavicentev" },
    { label: "GitHub", url: "https://github.com/valeriavicentev" },
  ],
  publishedIn: ["El País", "Mongabay Latam", "El Foco", "Hildebrandt en sus trece"], // outlets for the "Published in" strip
};

/* ---------- Investigation axes ---------- */
window.AXES = [
  {
    id: "extractivism",
    title: "Extractivism & Territory",
    blurb:
      "Mining concessions, water, land and the communities who live where the resources are.",
  },
  {
    id: "organized-crime",
    title: "Organized Crime",
    blurb:
      "Illegal economies, the networks behind them and the people caught in between.",
  },
  {
    id: "power",
    title: "Power & Corruption",
    blurb:
      "Public works, contracts and decisions that move money away from the public interest.",
  },
];

/* ---------- Investigations (6–10) ---------- */
window.INVESTIGATIONS = [
  {
    id: "huaylillas",
    axis: "extractivism",
    featured: true,
    title:
      "Peruvian women farmers create an herbarium to protect medicinal plants threatened by mining",
    dek:
      "In Huaylillas, a high-Andean conservation site in La Libertad, 71 mining concessions overlap 98% of the protected area. Nine Quechua women answered by documenting 76 plant species.",
    outlet: "Mongabay Latam",
    year: 2026,
    date: "2026-12",
    formats: ["text", "video", "data"],
    role: "Reporter",
    image: "assets/img/huaylillas.jpg",
    imageCredit: "Photo: Alessandra Rozas / Mongabay Latam",
    gallery: [
      { src: "assets/img/huaylillas.jpg", caption: "", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-3.jpg", caption: "Women farmers from the Juan Velasco Alvarado community walked the surrounding mountains to write their herbarium.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-8.jpg", caption: "A group of women farmers looks out over the Huaylillas páramo, the conservation area where they live.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-11.jpg", caption: "At least 27 lagoons and other water bodies inside the conservation site supply the province of Sánchez Carrión.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-16.jpg", caption: "Margarita and Elva Polo review their record of medicinal plants and herbs. Together with other women they counted 76 species.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-18.jpg", caption: "The women of Juan Velasco Alvarado have preserved and passed down knowledge of medicinal plants for generations.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-archive.jpg", caption: "From the family archive of Margarita Polo: Margarita with her son, her sister and her mother.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-20.jpg", caption: "Farming is the community’s main livelihood, now threatened by the expansion of mining in the region.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
      { src: "assets/img/huaylillas-34.jpg", caption: "Some of the plants the women find in their territory are sold in Huamachuco, a town near the conservation area.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
    ],
    excerptLang: "es",
    excerpt: [
      "Yolanda Polo Campo recorre el páramo con facilidad. En este ecosistema de alta montaña, ubicado a más de 4200 metros sobre el nivel del mar, en la Sierra Norte de Perú, camina con rapidez mientras observa la tierra. Puede reconocer las hojas de una planta desde el primer vistazo, aún cuando se encuentran a varios metros de distancia. “Este es el chinchango (clinopodium nubigenum)”, dice sin dudar la agricultora quechua de 46 años. “Cuando lo preparamos en una infusión, podemos tomarlo y nos quita el dolor de los cólicos menstruales”, agrega.",
      "Desde niña, ha observado cómo su madre utiliza las plantas para aliviar los males del cuerpo. Juntas recorrieron las montañas que rodean al pico Huaylillas, un área de más de 17 000 hectáreas ubicada entre las provincias de Sánchez de Carrión y Santiago de Chuco, en el departamento de La Libertad. Ella le enseñó para qué sirve cada hoja, flor, rama y raíz que allí crece.",
      "En 2018, la zona fue declarada por el gobierno regional como sitio prioritario para la conservación de la diversidad biológica y patrimonio cultural, gracias a su riqueza hídrica, de flora y fauna. Pero Yolanda Polo teme que ahora todos los cerros, lagunas, ríos y campos de cultivo que conoce desaparezcan, ya que gran parte del territorio ha sido concesionado para la minería.",
      "En el subsuelo del Huaylillas, el Instituto Minero y Metalúrgico del Perú (INGEMMET) y el Gobierno Regional de La Libertad han otorgado al menos 71 concesiones que se encuentran vigentes. Según un análisis de los datos del Sistema de Información Geológico y Catastral Minero del Perú —realizado para este reportaje— los derechos mineros fueron entregados a 59 empresas y 12 personas naturales, y se superponen en más de 16 800 hectáreas con el área destinada para la conservación, es decir, cerca del 98 % de ese territorio. La zona colinda, además, con los dos grandes proyectos mineros de la región y los socavones -accesos subterráneos o túneles- ilegales también han proliferado en las zonas más altas de las montañas.",
    ],
    links: [
      { label: "Read the story", type: "text", url: "https://es.mongabay.com/2026/12/mujeres-campesinas-peru-crean-herbolario-proteger-plantas-medicinales-amenazadas-mineria/" },
      { label: "Watch the video", type: "video", url: "https://www.youtube.com/watch?v=HrT0cvfi95k" },
    ],
    caseFile: {
      question:
        "What is at stake in a regional conservation site when almost all of its subsoil has already been granted to mining?",
      method: [
        "Analysis of active mining rights in Peru's Geological and Mining Cadastre Information System (GEOCATMIN), cross-referenced with the boundaries of the Huaylillas conservation site.",
        "Geographic analysis cross-referencing the National Geographic Institute's (IGN) hydrography, the National Water Authority's (ANA) hydrographic units, the Comprehensive Registry for Mining Formalization (REINFO) and INGEMMET's Mining Rights and Cadastre System (SIDEMCAT), to map the rivers, streams, basins and informal miners inside the area.",
        "Field reporting in the Juan Velasco Alvarado peasant community, above 4,200 m.",
        "Interviews with farmers, a biologist, lawyers, the provincial mayor and the regional government; requests to the National Water Authority (ANA) and to the mining companies.",
      ],
      tools: ["GEOCATMIN mining cadastre", "IGN hydrography layers", "GIS mapping", "Spreadsheet analysis"],
      sources: [
        { label: "Huaylillas: concessions, REINFO and water — interactive map", type: "map", url: "https://claude.ai/artifact/XHuDvEV1RdsxXHhQDgtP5Z" },
      ],
      findings: [
        "71 active concessions, held by 59 companies and 12 individuals.",
        "Concessions overlap more than 16,800 ha — about 98% of the conservation site.",
        "27 lagoons, at least 5 rivers and 18 streams (≈56 km) feed the province's water supply.",
        "The National Water Authority has not yet delimited the headwaters inside the site.",
      ],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, data analysis" },
        { name: "Alessandra Rozas", role: "Photography, video" },
      ],
    },
  },
  {
    id: "morococha",
    axis: "extractivism",
    featured: true,
    title: "Morococha: a ghost town, or the cost of the energy transition in Peru",
    dek:
      "A copper open-pit mine in the Junín region relocated more than 5,000 residents in 2012 to expand its operations. But in the new town, too, lead and arsenic have been found at concentrations above permitted levels.",
    outlet: "El País — América Futura",
    year: 2026,
    date: "2026-09",
    formats: ["text", "photo"],
    role: "Reporter",
    image: "assets/img/morococha.jpg",
    imageCredit: "Photo: Alessandra Rozas",
    gallery: [
      { src: "assets/img/morococha.jpg", caption: "Yolit Alejo looks out over the open pit of the Toromocho mining project, in Morococha.", credit: "Photo: Alessandra Rozas" },
      { src: "assets/img/morococha-students.jpg", caption: "Two students walk through Nueva Morococha, on July 12.", credit: "Photo: Alessandra Rozas" },
      { src: "assets/img/morococha-view.jpg", caption: "View of the Toromocho mining project in Junín, Peru, on September 19.", credit: "Photo: Alessandra Rozas" },
      { src: "assets/img/morococha-elvis.jpg", caption: "Elvis Atachahua in Junín, in September.", credit: "Photo: Alessandra Rozas" },
      { src: "assets/img/morococha-plaza.jpg", caption: "The main square of Nueva Morococha, in Junín.", credit: "Photo: Alessandra Rozas" },
      { src: "assets/img/morococha-mine.jpg", caption: "The Toromocho mining project area, on September 19.", credit: "Photo: Alessandra Rozas" },
      { src: "assets/img/morococha-statue.jpg", caption: "Statue of a miner in Nueva Morococha.", credit: "Photo: Alessandra Rozas" },
    ],
    excerptLang: "es",
    excerpt: [
      "Al pie del acantilado, Elvis Atachahua Ursúa mira los escombros del lugar donde antes vivía. “Desde acá se puede ver dónde estaba mi casa exactamente. Ahora ya no existe, todo lo han destruido”, recuerda. Atachahua Ursúa, de 47 años, con el rostro cuarteado por el frío y la mirada cansada, vivía en la Antigua Morococha, un pueblo que desapareció a finales de 2025 para dar pase a la expansión del campamento minero Toromocho, uno de los proyectos de cobre más importantes del Perú.",
      "En la región Junín, ubicada en la sierra central del Perú, una zanja kilométrica corta la tierra a más de 4700 metros de altura. Se trata del proyecto “Toromocho”, una mina a tajo abierto que administra la empresa china Chinalco. Procesa 170 mil toneladas de roca mineralizada al día para extraer cobre. “Toromocho” genera el 8.5% de la producción nacional. Hace 15 años, Chinalco construyó una ciudad para reubicar a los más de 5 mil habitantes de Morococha, un pueblo ubicado a menos de 5 kilómetros de sus operaciones.",
      "La llamaron “Nueva Morococha”. En diciembre de 2025, las últimas 5 familias que se resistían a mudarse fueron desalojadas. Más de 200 agentes de Policía Nacional del Perú irrumpieron en sus casas por una medida cautelar que solicitó Chinalco al Poder Judicial. Los comuneros apenas si pudieron sacar algunos objetos personales. Videos que circularon luego por WhatsApp mostraban cómo las viviendas fueron demolidas. Antes del desalojo, vivieron por años entre escombros, sin acceso a luz ni agua y escuchando explosiones todos los días.",
      "Carlos Castro Torres, abogado de las familias de la Antigua Morococha, afirma que el desalojo fue irregular y que han interpuesto un proceso de amparo. En mayo último, el juez Jesús Santana Socualaya, quien autorizó el desalojo, solicitó al Ministerio Público que investigue a Chinalco por incumplir la prohibición expresa de no destruir las viviendas.",
    ],
    links: [
      { label: "Read the story", type: "text", url: "https://elpais.com/america-futura/2026-09-14/morococha-un-pueblo-fantasma-o-el-costo-de-la-transicion-energetica-en-peru.html" },
    ],
    caseFile: {
      question: "", method: [], tools: [], findings: [],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, writing" },
        { name: "Alessandra Rozas", role: "Photography" },
      ],
    },
  },
  {
    id: "andean-soils",
    axis: "extractivism",
    title: "The fight of Peruvian farmers to heal lands sickened by climate change",
    dek:
      "In the Cordillera Blanca of the Andes, a community combines ancestral and scientific knowledge to face the environmental and health problems caused by melting glaciers.",
    outlet: "El País — América Futura",
    year: 2024,
    date: "2024-10",
    formats: ["text", "photo"],
    role: "Reporter",
    image: "assets/img/andean-soils.jpg",
    imageCaption: "María Rodríguez Macedo sits in the sun by a branch of the Río Negro, in the Cordillera Blanca community, Peru.",
    imageCredit: "Photo: Luis Javier Maguiña",
    gallery: [
      { src: "assets/img/andean-soils.jpg", caption: "María Rodríguez Macedo sits in the sun by a branch of the Río Negro, in the Cordillera Blanca community, Peru.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/andean-soils-2.jpg", caption: "Farmer and community leader María Rodríguez walks with her mule after gathering firewood.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/andean-soils-3.jpg", caption: "María shows the reddish water that runs down the mountains into the rivers of Áncash, one of the consequences of melting glaciers.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/andean-soils-4.jpg", caption: "María Rodríguez Macedo with her family, in front of her home in the Cordillera Blanca community.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/andean-soils-5.jpg", caption: "Detail of a stream of the Río Negro, polluted with acidic water.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/andean-soils-6.jpg", caption: "Most of the time, the people of Cordillera Blanca work in the fields to provide for their homes.", credit: "Photo: Luis Javier Maguiña" },
    ],
    excerptLang: "es",
    excerpt: [
      "María Rodríguez Macedo tiene 54 años y hace cuatro enfermó de cáncer de estómago. Pese a que el dolor en sus entrañas dificulta sus labores diarias, parece que en ella habita una fuerza imparable. Se levanta antes del amanecer, surca la tierra sin descanso y, cuando hace falta, recorre más de 10 kilómetros para recoger leña. Además, es la líder de un comité local de comuneros y científicos que se ha propuesto enfrentar el deterioro que el cambio climático está provocando en su comunidad en la sierra peruana. Situada en la región de Áncash, a casi 4.000 metros de altura, los habitantes de esta zona de la Cordillera Blanca viven en una lucha constante contra un enemigo invisible que crece cada año. El aumento acelerado de la temperatura del planeta derrite los glaciares, destruye sus campos de cultivos e intoxica sus ríos.",
      "“Ahora los pastos están todos secos, antes no era así”, se lamenta la mujer parada al pie de uno de los montes que rodean su casa mientras mira el manto amarillo que lo cubre. Como otras 96 familias de la Cordillera Blanca, Rodríguez se sostiene económicamente con la agricultura y ganadería. Cultivan principalmente tubérculos y cereales.",
      "Una de las primeras señales de los efectos que la actividad humana está teniendo en la zona la sintieron en el Río Negro, que atraviesa la provincia de Olleros y abastece a cuatro poblados de unas 2.000 personas. Hace cerca de tres décadas, los habitantes comenzaron a notar cambios en su color. “Luego de lavar las telas, quedaban amarillentas. Parecían viejas, olían feo”, asegura Rodríguez. El agua se volvió naranja y ácida. Las truchas desaparecieron. El motivo, descubrirían después, era el drenaje del ácido de las rocas.",
      "Con el acelerado derretimiento de los glaciares de esta zona de los Andes, quedaron expuestas rocas congeladas por millones de años con altas concentraciones de sulfuros que, en contacto con el aire y el agua, generan un ácido que corroe las piedras y libera las partículas de metal. Así se forma un líquido rojizo que se escurre por las montañas hasta llegar a los ríos de Áncash. Es un fenómeno que el Instituto Nacional de Investigación en Glaciares y Ecosistemas de Montaña (Inaigem) ha confirmado en tres subcuencas de la región. El director de ecosistemas de montaña de ese organismo, Francisco Medina, asegura que las aguas no cumplen con los estándares de calidad ambiental.",
    ],
    links: [
      { label: "Read the story", type: "text", url: "https://elpais.com/america-futura/2024-10-12/la-lucha-de-los-campesinos-peruanos-para-sanar-sus-tierras-enfermas-por-el-cambio-climatico.html" },
    ],
    caseFile: {
      question: "", method: [], tools: [], findings: [],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, writing" },
        { name: "Luis Javier Maguiña", role: "Photography" },
      ],
    },
  },
  {
    id: "inca-canals",
    axis: "extractivism",
    title: "The farmers who tend Inca canals so Lima can drink, even in drought",
    dek:
      "A community in the Peruvian highlands leads an effort to withstand unpredictable rains and rising temperatures. Its work helps supply water to Peru's capital.",
    outlet: "El País — América Futura",
    year: 2025,
    date: "2025-02",
    formats: ["text", "photo"],
    role: "Reporter",
    image: "assets/img/inca-canals.jpg",
    imageCaption: "A woman takes part in the annual cleaning of the irrigation canals during La Champería, the Water Festival, in the community of San Pedro de Casta.",
    imageCredit: "Photo: Luis Javier Maguiña",
    gallery: [
      { src: "assets/img/inca-canals.jpg", caption: "A woman takes part in the annual cleaning of the irrigation canals during La Champería, the Water Festival, in the community of San Pedro de Casta.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/inca-canals-2.jpg", caption: "Amunas are pre-Hispanic irrigation canals that collect rainfall and glacial seepage high in the mountains to feed the rivers.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/inca-canals-3.jpg", caption: "Indigenous women of San Pedro sing the “hualinas”, ceremonial songs that honor water and rain.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/inca-canals-4.jpg", caption: "The highlands of San Pedro de Casta.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/inca-canals-5.jpg", caption: "A farmer from San Pedro de Casta clears stones from the irrigation canal that carries water from the rains and glaciers.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/inca-canals-6.jpg", caption: "Residents of San Pedro de Casta during the last celebration of La Champería, in October 2024.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/inca-canals-7.jpg", caption: "The peasant community of San Pedro de Casta.", credit: "Photo: Luis Javier Maguiña" },
    ],
    excerptLang: "es",
    excerpt: [
      "Desde que tiene memoria, para Catalina Olivares Corpus el inicio de la temporada de lluvias es sinónimo de abundancia, trabajo y prosperidad. “El agua es la vida”, dice la agricultora de 88 años que vive en San Pedro de Casta, una comunidad campesina de la sierra de la región de Lima, en Perú. Pero, cuando las sequías empezaron a prolongarse y el reservorio de agua ya no alcanzaba para abastecer a todos los hogares, entendió que el clima y el cielo estaban cambiando.",
      "Aunque es difícil establecer una fecha exacta, Catalina Olivares calcula que las lluvias en San Pedro de Casta se volvieron impredecibles hace 20 años. “El último invierno comenzó a finales de diciembre. A veces, llueve un mes y al siguiente ya no. A veces llegan en enero y al año siguiente en marzo”, asegura Olivares. En la comunidad campesina ubicada a 3.000 metros de altura, donde viven alrededor de 240 familias, el cambio climático ha deteriorado progresivamente los cultivos de tubérculos, plantas medicinales y frutas.",
      "Con el pasar de las décadas, Catalina Olivares se percató que la producción comenzó a disminuir. La cosecha de papa y habas, de las que dependía para alimentarse y eran su principal fuente de ingresos económicos, era cada año más escasa. “Vendíamos hasta 40 costales de habas en Lima y 25 costales de papas al mes. Los años van pasando y ahora ni un sol ganamos de la papa. Ya no vendemos nada. Solo hay para comer”, se lamenta la agricultora.",
      "El agua de las lluvias que almacenan los pozos municipales tampoco alcanza para abastecer a todos los hogares de la comunidad. Durante los meses de sequía, los grifos funcionan entre las 5 y las 10 de la mañana, y luego durante un par de horas más por la tarde. Los agricultores han establecido turnos para regar sus cultivos. Cada 20 días, un grupo de 10 comuneros accede a su ración de agua. No tienen acceso a agua potable, pues La Atarjea, la planta de tratamiento que provee a Lima, se encuentra varias millas río abajo.",
    ],
    links: [
      { label: "Read the story", type: "text", url: "https://elpais.com/america-futura/2025-02-06/los-campesinos-que-cuidan-los-canales-incas-para-que-lima-beba-incluso-cuando-hay-sequia.html" },
    ],
    caseFile: { method: [], team: [{ name: "Valeria Vicente Vásquez", role: "Reporting, writing" }, { name: "Luis Javier Maguiña", role: "Photography" }] },
  },
  {
    id: "awajun-potters",
    axis: "organized-crime",
    title: "The Awajún potters resisting illegal mining in the Peruvian Amazon",
    dek:
      "A group of Indigenous mothers and girls confront the advance of illegal mining through pottery. It is the way they have found to preserve their culture.",
    outlet: "El País — América Futura",
    year: 2025,
    date: "2025-09",
    formats: ["text", "photo"],
    role: "Reporter",
    image: "assets/img/awajun.jpg",
    imageCaption: "Maribel Chuin Tentes in the Awajún community of San Antonio.",
    imageCredit: "Photo: Luis Javier Maguiña",
    gallery: [
      { src: "assets/img/awajun.jpg", caption: "Maribel Chuin Tentes in the Awajún community of San Antonio.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/awajun-2.jpg", caption: "Mother potters of Cocoashi, an Awajún community in the Peruvian Amazon.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/awajun-3.jpg", caption: "Julia Apikai Kunchikuo, one of the most experienced master potters in her community.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/awajun-4.jpg", caption: "A piece of Awajún pottery.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/awajun-5.jpg", caption: "Mother potters of the Cenepa River, in the Peruvian Amazon.", credit: "Photo: Luis Javier Maguiña" },
      { src: "assets/img/awajun-6.jpg", caption: "In the Cenepa communities, mothers and daughters perfect the craft together.", credit: "Photo: Luis Javier Maguiña" },
    ],
    excerptLang: "es",
    excerpt: [
      "Heidi Wisum Ampam tenía ocho años cuando su madre utilizó un pincel hecho con su cabello para enseñarle a decorar las vajillas que moldeaba. Aprendió a dibujar lo que el pueblo Awajún, el segundo más grande de la Amazonía peruana, conocía tras siglos de convivir con el bosque: las escamas de la cola del armadillo, las entrañas transparentes del renacuajo y los patrones en las hojas de bijao.",
      "La adolescente vive en Cocoashi, una de las 80 comunidades awajún instaladas a orillas del río Cenepa, que surca la región del Amazonas y limita con el Ecuador. La zona se ha convertido en un enclave de la minería ilegal de oro en el país. Aunque es difícil establecer una fecha exacta, los comuneros de Cocoashi afirman que, desde 2018, los 38 kilómetros que recorre están plagados de dragas. Son balsas equipadas con motores de succión y mangueras que remueven el suelo para sacar el metal. Heidi Wisum se levanta y se acuesta todos los días escuchando a los motores rugir como monstruos.",
      "Pero el ruido no le asusta. Tampoco le impide ir los sábados por la mañana con su madre, Lelisa Ampam Apikai, a la escuela de las mujeres alfareras de su comunidad. Con la paciencia de un cirujano mezcla las cenizas del Yukuúku –un árbol endémico de la cuenca amazónica– con la arcilla. Aprendió a crear pinturas con las semillas del achiote y a pulir la cerámica con las piedras del río. Compró el uniforme escolar y sus cuadernos con lo que ganó vendiendo las piezas que moldeó. Sueña con estudiar en la universidad para ser profesora de inglés. No quiere trabajar con los mineros, así como sus primos y la mayoría de los jóvenes de su comunidad.",
      "Heidi Wisum es una de las 38 alumnas de la escuela que lideran las maestras ceramistas de Cocoashi. La iniciativa busca perpetuar el legado del pueblo awajún: los conocimientos sobre alfarería que se han transmitido por generaciones de madres a hijas. También es una labor que les brinda la posibilidad de generar ingresos económicos en una zona devastada por la minería ilegal. En los últimos 20 años, las mujeres alfareras han organizado otras ocho escuelas que se ubican a lo largo del río Cenepa.",
    ],
    links: [
      { label: "Read the story", type: "text", url: "https://elpais.com/america-futura/2025-09-27/las-ceramistas-awajun-que-resisten-a-la-mineria-ilegal-en-la-amazonia-peruana.html" },
    ],
    caseFile: {
      question: "", method: [], tools: [], findings: [],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, writing" },
        { name: "Luis Javier Maguiña", role: "Photography" },
      ],
    },
  },
  {
    id: "cartel-oxi-cusco",
    axis: "organized-crime",
    featured: true,
    title: "A member of the North Valley Cartel wins an S/ 8.4 million Works-for-Taxes project",
    dek:
      "A road project in San Jerónimo, Cusco, went to a consortium that includes Corporación Sudameris, managed by Colombian Tulio Pérez Arizabaleta, convicted in the United States in 2010 for belonging to the North Valley Cartel.",
    outlet: "El Foco",
    year: 2026,
    date: "2026-08",
    formats: ["text", "data"],
    role: "Reporter",
    image: "assets/img/oxi-cartel.jpg",
    imageCredit: "Cover: El Foco",
    excerptLang: "es",
    excerpt: [
      "Un contrato de 8.4 millones de soles para arreglar una avenida en Cusco terminó en manos de un consorcio conformado por empresas fantasma y un integrante de uno de los más grandes cárteles de droga de Sudamérica. La historia empieza en mayo de este año, cuando la Municipalidad Distrital de San Jerónimo, en Cusco, decidió usar el mecanismo de Obras por Impuestos (OXI) para arreglar las pistas y veredas de la avenida Los Rosales.",
      "El único postor fue el «Consorcio Conservador Los Rosales», conformado por Hastara Bank SA, un supuesto banco brasileño, y Corporación Sudameris SA. El contrato se firmó el último 18 de junio.",
      "Corporación Sudameris es administrada, desde septiembre de 2024, por el ciudadano colombiano Tulio Pérez Arizabaleta. La hoja de vida de Pérez sí que asusta.",
      "En 2010, Pérez Arizabaleta fue condenado en Estados Unidos por integrar el Cártel del Norte del Valle. Entre 1980 y 2008, el cártel fue una de las mafias colombianas de narcotráfico más grandes de América Latina y una de las principales exportadoras de cocaína hacia Estados Unidos.",
    ],
    links: [
      { label: "Read the investigation", type: "text", url: "https://elfoco.pe/2026/08/reportajes/miembro-del-cartel-del-norte-del-valle-gana-proyecto-de-s-8-4-millones/" },
    ],
    caseFile: {
      question:
        "Who is behind the only company that bid for a municipal Works-for-Taxes project in Cusco?",
      method: [
        "Review of the award record of the San Jerónimo municipality and the consortium that won it.",
        "Court documents from the U.S. Southern District of Florida and a complaint from Colombian prosecutors.",
        "Tax records (SUNAT), public registries and migration records of the companies and their managers.",
        "Visits to the companies' registered addresses and requests for comment to Pérez and ProInversión.",
      ],
      tools: ["U.S. court records", "SUNAT records", "Public registries (SUNARP)", "Field verification"],
      findings: [
        "The S/ 8.4 million project had a single bidder: the Los Rosales consortium of Hastara Bank and Corporación Sudameris.",
        "Sudameris reports three workers and a coworking address where staff did not recognize the company; Hastara Bank reports none.",
        "Pérez has managed Sudameris since September 2024 and entered Peru seven times.",
        "During the investigation, the municipality annulled the contract.",
      ],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting" },
        { name: "Renzo Estumbelo", role: "Research assistant" },
      ],
    },
  },
  {
    id: "contra-el-ambiente",
    axis: "power",
    title: "Against the environment: the timber business behind Willax's campaign",
    dek:
      "For a year and a half, the TV channel Willax attacked environmental groups, Indigenous leaders and the regional government of Madre de Dios. Behind the campaign: the timber business of its owner, Erasmo Wong.",
    outlet: "Hildebrandt en sus trece (print)",
    year: 2025,
    date: "2025-09",
    formats: ["text"],
    role: "Reporter",
    image: "assets/img/contra-spread.jpg",
    imageFit: "contain",
    imageCredit: "Print edition: Hildebrandt en sus trece, 12 Sep 2025, pp. 4–5",
    gallery: [
      { src: "assets/img/contra-spread.jpg", fit: "contain", caption: "The investigation as published in print.", credit: "Hildebrandt en sus trece, 12 Sep 2025, pp. 4–5" },
      { src: "assets/img/contra-map.jpg", caption: "The planned expansion of the Madre de Dios Territorial Reserve (in yellow) overlaps 14 timber concessions, one of them held by Maderacre.", credit: "Map: Hildebrandt en sus trece" },
    ],
    excerptLang: "es",
    excerpt: [
      "Erasmo Wong, acusado por los delitos de lavado de activos y organización criminal y próximo a ir a juicio oral, es un empresario todoterreno. Además de los restaurantes, malls, negocios azucareros y el canal Willax, también es dueño de Maderera Río Acre SAC (Maderacre). La firma se dedica a la extracción de madera de copaiba, guariuba y otras ocho especies en Madre de Dios.",
      "Maderacre administra 334,250 hectáreas de bosques y, según la Asociación de Exportadores (ADEX), es la cuarta mayor exportadora de madera del Perú. En los últimos cinco años, Maderacre ha enviado madera al exterior por un valor de USD 22.9 millones, según la plataforma de inteligencia comercial “Veritrade”.",
      "Wong es dueño de Maderacre desde el 2011, cuando se la compró a José Luis Canchaya Toledo. En ese entonces, el capital social de la compañía era de S/ 42,747. Con Wong a la cabeza, el capital de Maderacre subió a S/ 24 millones. Actualmente Erasmo Wong es el apoderado legal de la empresa y su hijo, Erasmo Wong Kongfook, el gerente general.",
      "En el 2022 Maderacre adquirió 49,556 hectáreas de bosques que pertenecían a una concesión de la empresa Maderera Río de Javeryra SAC, compañía del ciudadano chino Ji Wu Xiaodong, quien actualmente está con prisión domiciliaria. La Fiscalía Anticorrupción de Madre de Dios investiga a Ji Wu Xiaodong como parte de la organización criminal “Los hostiles de la Amazonía”, dedicada al tráfico y blanqueo de madera.",
    ],
    links: [
      { label: "Read the print edition (PDF)", type: "pdf", url: "assets/docs/contra-el-ambiente.pdf" },
    ],
    caseFile: {
      question:
        "Who profits from the media campaign against the expansion of a reserve for Indigenous peoples in isolation?",
      method: [
        "Geospatial analysis showed that the planned expansion of the Madre de Dios Territorial Reserve (in yellow) overlaps 14 forest concessions for timber extraction, including one held by Maderacre, Erasmo Wong's company.",
        "Review of 11 reports aired by the Willax program “Contra Corriente” and of who appeared in them as sources.",
        "Company records: capital increases, ownership and the 2022 purchase of 49,556 ha of concessions.",
        "Export data from the trade-intelligence platform Veritrade and rankings from the Exporters' Association (ADEX).",
        "Regional government, INDECOPI and prosecutors' files; requests for comment to Maderacre, Erasmo Wong and the program's director.",
      ],
      tools: ["Geospatial analysis (GIS)", "Forest concession maps", "Veritrade", "Public company registry", "Court & INDECOPI files"],
      findings: [
        "The reserve expansion overlaps 14 timber concessions; one belongs to Maderacre.",
        "Maderacre manages 334,250 ha of forest and is Peru's fourth-largest timber exporter (ADEX).",
        "It exported USD 22.9 million in timber over five years (Veritrade).",
        "In 2022 it bought 49,556 ha inside the area planned for the reserve, from a company whose owner is investigated for timber laundering.",
        "Willax's “Contra Corriente” aired 11 reports against environmental NGOs and Indigenous organizations.",
      ],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, geospatial analysis, writing" },
        { name: "César Zamalloa", role: "Photography" },
      ],
    },
  },
  {
    id: "oxi-shell-companies",
    axis: "power",
    featured: true,
    title: "Boluarte's government handed S/ 2,198 million in OXI projects to shell companies",
    dek:
      "130 Works-for-Taxes (OXI) projects went to 93 companies with no workers on payroll, warehouse offices or addresses that don't exist. Only 2 of the 130 projects signed under Boluarte have been completed.",
    outlet: "El Foco",
    year: 2025,
    date: "2025-10",
    formats: ["text", "data"],
    role: "Co-reporter · Data analysis",
    image: "assets/img/oxi.jpg",
    imageCredit: "Cover: El Foco",
    excerptLang: "es",
    excerpt: [
      "En su último mensaje a la nación, la presidenta Dina Boluarte dijo con bombos y platillos que durante su gobierno se entregaron S/ 6270 millones bajo la modalidad de Obras por Impuestos (OXI). Boluarte no precisó que, del monto que anunció, S/ 2198 millones fueron entregados a 93 empresas cascarón que se adjudicaron 130 proyectos OXI a nivel nacional.",
      "Las afortunadas empresas no registran trabajadores en planilla, están ubicadas en departamentos o tiendas que venden chips de celulares o, sencillamente, en direcciones que no existen. Para ganar los proyectos OXI, las empresas inyectaron miles de millones de soles de capital gracias a “bonos de reconstrucción” que en páginas web como Mercado Libre se venden a S/ 150.",
      "El mecanismo de obras por impuestos, llamadas popularmente OXI, fue creado en 2008 por el gobierno de Alan García para acelerar el desarrollo de infraestructuras en el país. Una empresa hace una obra de OXI a cambio de recibir un certificado con el monto invertido para descontarlo de su impuesto a la renta.",
      "El mecanismo marchaba bien hasta finales de 2022, cuando el actual Congreso modificó once artículos de la Ley OXI. Se extendió la cartera de proyectos a inversiones en seguridad, defensa y gestión de contingencias, y se autorizó además que los certificados de inversión OXI puedan venderse a otras empresas.",
    ],
    links: [
      { label: "Read the investigation", type: "text", url: "https://elfoco.pe/2025/10/especiales/gobierno-de-dina-boluarte-entrego-s-2198-millones-en-proyectos-oxi-a-empresas-cascaron/" },
    ],
    caseFile: {
      question:
        "Who actually received the Works-for-Taxes projects the government presented as a success?",
      method: [
        "Built a database of the OXI projects awarded by Proinversión and the companies behind them.",
        "Cross-referenced each company with tax records (SUNAT: workers on payroll, fiscal address), public registries (capital increases) and financial records.",
        "Visited registered addresses with a network of regional reporters in La Libertad, Arequipa, Ica, Cajamarca and Loreto.",
        "Interviews with specialists in public investment.",
      ],
      tools: ["Proinversión data", "SUNAT records", "Public registries (SUNARP)", "Spreadsheet analysis", "Datawrapper"],
      findings: [
        "S/ 2,198 million of the S/ 6,270 million in OXI projects went to 93 shell-like companies.",
        "Most of them inflated their capital with old “reconstruction bonds”.",
        "Only 2 of the 130 projects signed under Boluarte have been completed.",
        "Ica concentrated S/ 939 million in 16 projects.",
      ],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, data analysis" },
        { name: "Fabricio Cabrera Budén", role: "Reporting" },
        { name: "Eloy Marchán", role: "Editor" },
        { name: "Claudia Chávez, Zenaida Condori, Luis Amoretti, Bryan Agurto, Juan Rodríguez", role: "Regional reporting" },
        { name: "Samantha Guevara", role: "Audiovisual editing" },
        { name: "Juan Zapata, Miguel Vásquez Vicente", role: "Design" },
      ],
    },
  },
  {
    id: "loreto-disinformation",
    axis: "power",
    title: "The disinformation cartel in Loreto",
    dek:
      "Public officials, local media and oil and construction businessmen built a fake-news machine in the Amazon to deny the existence of isolated Indigenous peoples, smear Indigenous organizations and push extractive projects.",
    outlet: "El Foco",
    year: 2024,
    date: "2024-11",
    formats: ["text", "video", "data"],
    role: "Editor",
    image: "assets/img/loreto.jpg",
    imageCredit: "Cover: El Foco",
    funding:
      "Funded by the European Union through the project “Juntando fuerzas y voces por la defensa de las libertades fundamentales y la democracia plena para América Latina”.",
    excerptLang: "es",
    excerpt: [
      "“DONDE ESTÁN LAS ONGS VIVIDORAS EXTREMISTAS QUE VIVEN EL CUENTO DE LA CONSERVACIÓN SI ELLOS MISMOS HAN INCENDIADO LA AMAZONÍA (sic)”, exclama, casi como un grito, una publicación en Facebook de la Coordinadora por el Desarrollo Sostenible de Loreto (CDSL) del último 27 de septiembre.",
      "Pero cuando le pedimos a Christian Pinasco Montenegro, empresario y líder de la CDSL, que indique los nombres de las organizaciones que causaron los recientes incendios forestales en la selva peruana, evadió la respuesta. “Es tarea suya”, dijo.",
      "La CDSL es un colectivo de Iquitos, capital de la región Loreto, que suele mantener discursos radicales y acusatorios en sus redes sociales. En los últimos tres años, han dedicado casi un centenar de publicaciones en Facebook y X, y organizado foros con empresarios, congresistas y políticos para “promover” el desarrollo económico.",
      "La agenda de la CDSL es una sola: negar la presencia de los Pueblos Indígenas en Aislamiento y Contacto Inicial (PIACI) en Loreto, difamar a las organizaciones indígenas, debilitar el movimiento ambientalista local y promover las actividades extractivas en la región. Todo eso con la ayuda de una maquinaria mediática de desinformación.",
    ],
    links: [
      { label: "Read the investigation", type: "text", url: "https://elfoco.pe/2024/11/especiales/el-cartel-de-la-desinformacion-en-loreto/" },
      { label: "Watch the mini-documentary", type: "video", url: "https://www.youtube.com/watch?v=BumQ2GY4AQA" },
    ],
    caseFile: {
      question:
        "Who is behind the campaign denying isolated Indigenous peoples in Loreto — and what do they gain?",
      method: [
        "Two-month investigation into the network: systematic review of nearly a hundred Facebook and X posts and 17 statements from the Coordinadora por el Desarrollo Sostenible de Loreto (2022–2024).",
        "Company and public-procurement records of the network's leaders and the local media they own.",
        "Fact-checking of viral claims, such as NGOs causing the 2024 forest fires.",
        "Interviews with Indigenous leaders, researchers and the people targeted by the campaign.",
      ],
      tools: ["Social media monitoring", "Public procurement records", "Company registries", "Fact-checking", "Data visualization"],
      findings: [
        "The network's leader owns three local media outlets; his companies won S/ 13 million in public works.",
        "Between Nov 2022 and Mar 2024 the group issued 17 statements denying isolated peoples in Loreto.",
        "Serfor data contradicts the claim that NGOs caused the fires: 98% were caused by human activity for farming.",
      ],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Editor" },
        { name: "Gabriela Medrano", role: "Reporter" },
        { name: "Ricardo Dávila", role: "Reporter" },
        { name: "Alessandra Rozas", role: "Video editing, photography" },
        { name: "Leonardo Cucho", role: "Design, data visualization" },
      ],
    },
  },
  {
    id: "representation-week",
    axis: "power",
    title: "A week without oversight",
    dek:
      "Lima's members of Congress receive a monthly allowance for their “representation weeks”. Some used them for tourism or political campaigning; others stayed in their offices.",
    outlet: "El Foco",
    year: 2022,
    date: "2022-10",
    formats: ["text", "data"],
    role: "Co-reporter · Data analysis",
    image: "assets/img/semana.jpg",
    imageCredit: "Design: Fabiola Granda / El Foco",
    funding:
      "Produced within the Specialization Course in Journalism and Politics (PUCP, International IDEA and Fundación Gustavo Mohme Llona).",
    excerptLang: "es",
    excerpt: [
      "Cada semana de representación se ha convertido en un festín para los congresistas de Lima. Algunos las ven como una oportunidad para hacer turismo, visitar ferias o hacer campaña en contra del cambio constitucional. EL FOCO revisó los 291 informes presentados por los 33 parlamentarios de la capital y encontró que más de uno registra controversiales actividades financiadas con dinero de todos los peruanos.",
      "Entre septiembre de 2021 y agosto de 2022 se han realizado diez semanas de representación. Según la Cartilla de Información Administrativa del Congreso, cada parlamentario recibe mensualmente S/ 2 800 para costear sus actividades durante la semana de representación. Este monto es abonado en las cuentas bancarias de cada congresista para que “se acerquen, durante cinco días, a la ciudadanía y organizaciones sociales para conocer sus necesidades”.",
      "Hasta la fecha se ha desembolsado S/ 1.1 millones para financiar los gastos de los 33 congresistas que pertenecen a Lima Metropolitana. Es decir, cada parlamentario ya ha recibido S/ 33 600, monto equivalente a casi 32 sueldos mínimos. Pese a la suma, los parlamentarios no están obligados a rendir cuentas sobre cómo y en qué gastaron el dinero. A lo que sí están obligados es a presentar un informe sobre las actividades que realizaron.",
      "¿Quiénes son los congresistas que aprovecharon la semana de representación para hacer turismo fuera de la capital? El primer nombre que aparece es Kira Alcarraz, congresista que llegó al Legislativo por Somos Perú pero hoy está en la bancada de Integridad y Desarrollo, quien entre el 19 y 20 de mayo de este año visitó destinos turísticos en Arequipa e hizo la Ruta del Sillar.",
    ],
    links: [
      { label: "Read the investigation", type: "text", url: "https://elfoco.pe/2022/10/politica/semana-sin-fiscalizacion/" },
    ],
    caseFile: {
      question: "What do Lima's legislators actually do during their paid representation weeks?",
      method: [
        "We analyzed and systematized the 291 representation-week reports filed by the 33 members of Congress for Lima, covering ten representation weeks (September 2021 – August 2022).",
        "Cross-checked reported activities against the Congress visitor log and public sources.",
      ],
      tools: ["Congress transparency reports", "Visitor logs", "Spreadsheet analysis"],
      findings: [
        "Each legislator receives S/ 2,800 a month for representation weeks — about S/ 1.1 million paid to the 33 so far — with no obligation to account for the money.",
        "Some trips were tourism, including visits to Arequipa museums and Machu Picchu.",
        "Fujimorismo reported 73 activities; fewer than a third were in person.",
      ],
      team: [
        { name: "Valeria Vicente Vásquez", role: "Reporting, data analysis" },
        { name: "Ghiomara Rafaele", role: "Reporting" },
        { name: "Fabricio Cabrera", role: "Reporting" },
        { name: "Fabiola Granda", role: "Design" },
      ],
    },
  },
];

/* ---------- Data & code ---------- */
window.DATA_PROJECTS = [
  {
    id: "huaylillas-overlap",
    title: "Huaylillas: mining concessions vs. conservation",
    summary: "Spatial overlap between active mining rights and a regional conservation site, plus the water bodies inside it.",
    type: "Map · Spatial analysis",
    tools: ["GEOCATMIN", "GIS"],
    data: ["GEOCATMIN mining cadastre", "SIDEMCAT", "REINFO", "IGN hydrography", "ANA hydrographic units", "Regional ordinance boundaries"],
    repo: "", demo: "https://claude.ai/artifact/XHuDvEV1RdsxXHhQDgtP5Z", related: "huaylillas",
    image: "assets/img/huaylillas.jpg",
  },
  {
    id: "oxi-database",
    title: "OXI projects and the companies behind them",
    summary: "130 Works-for-Taxes projects cross-referenced with tax, registry and financial records of 93 companies.",
    type: "Database · Cross-referencing",
    tools: ["Spreadsheets", "Datawrapper"],
    data: ["Proinversión", "SUNAT", "SUNARP"],
    repo: "", demo: "", related: "oxi-shell-companies",
    image: "assets/img/oxi.jpg",
  },
  {
    id: "representation-reports",
    title: "291 representation-week reports",
    summary: "Systematization of every report filed by Lima's 33 legislators over ten representation weeks.",
    type: "Dataset · Systematization",
    tools: ["Spreadsheets"],
    data: ["Congress of Peru reports", "Visitor logs"],
    repo: "", demo: "", related: "representation-week",
    image: "assets/img/semana.jpg",
  },
  {
    id: "escaner-minero",
    title: "Escáner Minero: a search engine for Peru's mining companies",
    summary: "Search 232 mining companies by name or tax ID and get one file with what each produces, its operating units on a map, poverty in those districts, the canon its regions receive, OEFA sanctions, Works-for-Taxes projects and social conflicts. Gemini drafts a reporting brief using only that company's records.",
    type: "Web app · Python",
    tools: ["Python", "Streamlit", "Folium", "Gemini API"],
    data: ["MINEM", "INEI", "MEF", "OEFA", "ProInversión", "Ombudsman's Office conflict reports"],
    repo: "https://github.com/valeriavicentev/Python-intermedio/tree/main/trabajo_final",
    demo: "https://escaner-minero-peru.streamlit.app/", demoLabel: "Open the app",
    image: "assets/img/data-escaner.jpg",
  },
  {
    id: "el-nino-money",
    title: "Following El Niño's money (2023–2026)",
    summary: "Public procurement contracts (SEACE, in OCDS format) cross-referenced with public spending on the El Niño phenomenon: 202 contracts worth about S/ 449 million, 85% of them awarded by direct contracting.",
    type: "Dashboard · Data analysis",
    tools: ["Python", "D3.js", "Leaflet"],
    data: ["MEF", "SEACE / OECE (OCDS)", "Comptroller's Office (Infobras)", "El Peruano"],
    repo: "https://github.com/valeriavicentev/Python-intermedio/tree/main/tarea_3",
    demo: "https://claude.ai/artifact/BHvNkZQUgenTLRrfYoaou6", demoLabel: "Open the dashboard",
    image: "assets/img/data-el-nino.jpg",
  },
  {
    id: "mining-poverty",
    title: "Poverty in mining areas",
    summary: "A research agent built on Claude Code, with an MCP server for Central Reserve Bank (BCRP) data and four Skills that process the 2024 ENAHO household survey, to test whether the districts where metal mining is concentrated are poorer.",
    type: "AI agent · MCP · Survey analysis",
    tools: ["Python", "FastMCP", "Claude Code Skills", "GeoPandas"],
    data: ["BCRP", "INEI — ENAHO 2024", "MINEM mining units"],
    repo: "https://github.com/valeriavicentev/Python-intermedio/tree/main/tarea_4",
    demo: "",
    image: "assets/img/data-pobreza.jpg",
  },
  {
    id: "peru-wildfires",
    title: "Where Peru burned: wildfires, October 2026",
    summary: "Burned area measured with dNBR on Sentinel-2 imagery and cross-referenced with ESA WorldCover to see what burned. The fire in Chichas, Arequipa, burned 1,573 ha, mostly grassland. Plus a national map of heat spots.",
    type: "Satellite analysis · Map",
    tools: ["Python", "Rasterio", "GeoPandas", "Sentinel-2 (dNBR)"],
    data: ["NASA FIRMS (VIIRS)", "Copernicus Sentinel-2", "ESA WorldCover"],
    repo: "https://github.com/valeriavicentev/Python-intermedio/tree/main/Incendios_Peru",
    demo: "https://claude.ai/artifact/4GtcwpErweseFkVXx1MgCo", demoLabel: "Open the map",
    image: "assets/img/data-incendios.jpg",
  },
  {
    id: "public-safety-budget",
    title: "Regional spending on public safety",
    summary: "The budget of program 0030 (public safety) by regional government, consolidated across seven years (2020–2026) and animated to show how the ranking changes year by year.",
    type: "Animated chart · R",
    tools: ["R", "tidyverse", "gganimate"],
    data: ["MEF — Consulta Amigable"],
    repo: "", demo: "",
    image: "",
  },
];

/* ---------- Audiovisual ---------- */
window.AUDIOVISUAL = [
  {
    id: "huaylillas-video",
    title: "The herbarium of Huaylillas",
    summary: "Women farmers in the Peruvian highlands map the medicinal plants that mining could erase.",
    outlet: "Mongabay Latam",
    year: 2026,
    duration: "",
    youtubeId: "HrT0cvfi95k",
    poster: "assets/img/huaylillas.jpg",
    url: "https://www.youtube.com/watch?v=HrT0cvfi95k",
    myWork: "Describe your work on this piece: what you researched, wrote and produced.", // TODO
    myRoles: ["Research", "Reporting"], // TODO: e.g. "Producer", "Script"
    credits: [
      { name: "Valeria Vicente Vásquez", role: "Research, reporting" }, // TODO
      { name: "Alessandra Rozas", role: "Camera, photography" }, // TODO: confirm
    ],
  },
  {
    id: "loreto-minidoc",
    title: "The disinformation cartel in Loreto",
    summary: "A mini-documentary on the network of officials, local media and businessmen spreading fake news against Indigenous peoples in the Amazon.",
    outlet: "El Foco",
    year: 2024,
    duration: "",
    youtubeId: "BumQ2GY4AQA",
    poster: "assets/img/loreto.jpg",
    url: "https://www.youtube.com/watch?v=BumQ2GY4AQA",
    myWork: "I edited the investigation and coordinated the reporting team. Add here your work on the script or production.", // TODO
    myRoles: ["Editor"],
    credits: [
      { name: "Valeria Vicente Vásquez", role: "Editor" },
      { name: "Gabriela Medrano", role: "Reporter" },
      { name: "Ricardo Dávila", role: "Reporter" },
      { name: "Alessandra Rozas", role: "Video editing, photography" },
      { name: "Leonardo Cucho", role: "Design, data visualization" },
    ],
    funding: "Funded by the European Union.",
  },
];

/* ---------- About ---------- */
window.ABOUT = {
  portrait: "", // e.g. "assets/img/portrait.jpg"
  bio: [
    "I'm a journalist based in Perú. I cover socio-environmental conflicts, extractive industries, organized crime and politics. I specialize in storytelling, data analysis and programming.",
    "My work has been published in El País América, Hildebrandt en sus trece, Mongabay Latam, La República and El Foco. I believe in journalism as a tool to explain complex issues.",
  ],
  bioEs: [
    "Periodista. Cubro conflictos socioambientales, industrias extractivas, crimen organizado y cuestiones políticas. Me especializo en storytelling, análisis de datos y programación.",
    "Mi trabajo ha sido publicado en El País América, el semanario Hildebrandt en sus trece, Mongabay Latam, el diario La República y el portal digital El Foco. Creo en el periodismo como una herramienta para explicar problemas complejos e incidir en el debate público.",
  ],
  focus: [
    "Socio-environmental conflicts",
    "Extractive industries",
    "Organized crime",
    "Politics & public spending",
  ],
  skills: [
    "Investigative & field reporting",
    "Data analysis & mapping",
    "Programming (Python, Git)", // TODO: adjust
    "Documentary storytelling",
  ],
  experience: [
    {
      year: "2025–2026",
      text: "Communications team, Instituto Prensa y Sociedad (IPYS). Organization and production of the Latin American Investigative Journalism Conference (COLPIN). Project management with international partners to promote freedom of expression in Peru and Latin America.",
    },
    { year: "2024–2026", text: "Contributor to El País (América Futura), Mongabay Latam, Hildebrandt en sus trece and the digital outlet El Foco." },
    { year: "2022–2024", text: "Editorial coordinator, Hildebrandt en sus trece (political newsweekly)." },
  ],
  recognition: [
    // { year: "2026", text: "Award or grant name — organization" },
  ],
  languages: ["Spanish (native)", "English"], // TODO
};

/* ---------- Work with me ---------- */
window.SERVICES = [
  {
    title: "Investigative reporting",
    text: "Long-form investigations on extractive industries, organized crime and public spending in Peru, from pitch to publication.",
  },
  {
    title: "Data analysis & mapping",
    text: "Cleaning, cross-referencing and mapping public records — mining cadastres, contracts, budgets — with reproducible code.",
  },
  {
    title: "Documentary production",
    text: "Research, scripting and field production for short documentaries and video stories.",
  },
  {
    title: "Field production in Peru",
    text: "Access, logistics and reporting support for international teams working in the Andes and the Amazon.",
  },
];
