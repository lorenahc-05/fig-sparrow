// ============================================================
// SOS — recetas para los días de "no quiero pensar"
//
// OJO: de momento son EJEMPLOS. Cuando estén las recetas buenas se
// sustituyen las de cada franja, con este mismo formato:
// { id, name, minutes, kcal, protein, ingredients[{name, amount}], steps[] }
// El id no puede repetirse.
// ============================================================

// Cada franja empieza en "from" (hora, incluida) y acaba donde empieza
// la siguiente. La cena cruza la medianoche: de 20:00 a 03:00.
const SOS_SLOTS = [
  { key: "desayuno", label: "Desayuno / almuerzo", from: 3,  hours: "03:00 – 13:00" },
  { key: "comida",   label: "Comida",              from: 13, hours: "13:00 – 17:00" },
  { key: "merienda", label: "Merienda",            from: 17, hours: "17:00 – 20:00" },
  { key: "cena",     label: "Cena",                from: 20, hours: "20:00 – 03:00" },
];

const SOS_RECIPES = {
  desayuno: [
    {
      id: "yogur-avena-fruta",
      name: "Bol de yogur, avena y fruta",
      minutes: 5,
      kcal: 300,
      protein: 22,
      ingredients: [
        { name: "Yogur griego proteico", amount: "200 g" },
        { name: "Avena", amount: "30 g" },
        { name: "Plátano", amount: "1/2 ud" },
        { name: "Canela", amount: "al gusto" },
      ],
      steps: [
        "Echa el yogur en un bol.",
        "Añade la avena por encima.",
        "Corta el medio plátano en rodajas y ponlo encima.",
        "Espolvorea canela y a comer.",
      ],
    },
    {
      id: "tostada-huevo",
      name: "Tostada con huevo y tomate",
      minutes: 10,
      kcal: 290,
      protein: 18,
      ingredients: [
        { name: "Pan integral", amount: "1 rebanada (40 g)" },
        { name: "Huevos", amount: "2 ud" },
        { name: "Tomate", amount: "1/2 ud" },
        { name: "Sal y orégano", amount: "al gusto" },
      ],
      steps: [
        "Pon el pan a tostar.",
        "Calienta una sartén antiadherente a fuego medio.",
        "Casca los 2 huevos y remueve hasta que cuajen.",
        "Ralla o corta el tomate y ponlo sobre la tostada.",
        "Pon el huevo encima, sal y orégano.",
      ],
    },
    {
      id: "batido-proteico",
      name: "Batido rápido",
      minutes: 4,
      kcal: 270,
      protein: 25,
      ingredients: [
        { name: "Leche semidesnatada", amount: "250 ml" },
        { name: "Queso fresco batido", amount: "150 g" },
        { name: "Fresas", amount: "100 g" },
      ],
      steps: [
        "Lava las fresas y quítales las hojas.",
        "Mete todo en la batidora.",
        "Bate 1 minuto y sirve.",
      ],
    },
  ],
  comida: [
    {
      id: "arroz-pollo-verduras",
      name: "Arroz con pollo y verduras",
      minutes: 15,
      kcal: 480,
      protein: 38,
      ingredients: [
        { name: "Pechuga de pollo", amount: "140 g" },
        { name: "Vasito de arroz", amount: "1/2 ud (60 g)" },
        { name: "Verduras para saltear", amount: "200 g" },
        { name: "Aceite de oliva", amount: "1 cucharadita" },
      ],
      steps: [
        "Corta el pollo en tiras y salpiméntalo.",
        "Calienta el aceite en una sartén y dora el pollo 5 min.",
        "Añade las verduras y saltea 6 min más.",
        "Calienta el arroz 1 min en el microondas.",
        "Mézclalo todo en la sartén y sirve.",
      ],
    },
    {
      id: "pasta-atun",
      name: "Pasta con atún y tomate",
      minutes: 15,
      kcal: 500,
      protein: 35,
      ingredients: [
        { name: "Pasta integral", amount: "60 g" },
        { name: "Atún al natural", amount: "2 latas" },
        { name: "Tomate triturado", amount: "150 g" },
        { name: "Orégano", amount: "al gusto" },
      ],
      steps: [
        "Pon agua con sal a hervir.",
        "Cuece la pasta el tiempo que ponga el paquete.",
        "Mientras, calienta el tomate con orégano en una sartén.",
        "Escurre el atún y añádelo al tomate.",
        "Escurre la pasta, mézclala con la salsa y sirve.",
      ],
    },
    {
      id: "ensalada-legumbres",
      name: "Ensalada de garbanzos y huevo",
      minutes: 12,
      kcal: 430,
      protein: 30,
      ingredients: [
        { name: "Garbanzos cocidos", amount: "150 g" },
        { name: "Huevo cocido", amount: "1 ud" },
        { name: "Atún al natural", amount: "1 lata" },
        { name: "Tomate y pepino", amount: "200 g" },
        { name: "Aceite de oliva", amount: "1 cucharadita" },
      ],
      steps: [
        "Pon el huevo a cocer 10 min.",
        "Lava y escurre los garbanzos.",
        "Trocea el tomate y el pepino.",
        "Junta en un bol los garbanzos, la verdura y el atún.",
        "Añade el huevo en cuartos, aliña y sirve.",
      ],
    },
  ],
  merienda: [
    {
      id: "tortitas-arroz-pavo",
      name: "Tortitas de arroz con queso y pavo",
      minutes: 5,
      kcal: 220,
      protein: 18,
      ingredients: [
        { name: "Tortitas de arroz", amount: "2 ud" },
        { name: "Queso fresco untable light", amount: "40 g" },
        { name: "Pechuga de pavo", amount: "60 g" },
      ],
      steps: [
        "Unta las tortitas con el queso.",
        "Pon el pavo por encima.",
        "Listo, sin más.",
      ],
    },
    {
      id: "yogur-nueces",
      name: "Yogur proteico con nueces",
      minutes: 3,
      kcal: 230,
      protein: 20,
      ingredients: [
        { name: "Yogur proteico", amount: "1 ud" },
        { name: "Nueces", amount: "15 g" },
        { name: "Arándanos", amount: "60 g" },
      ],
      steps: [
        "Echa el yogur en un bol.",
        "Trocea las nueces con la mano.",
        "Añade nueces y arándanos por encima.",
      ],
    },
    {
      id: "manzana-requeson",
      name: "Manzana con requesón y canela",
      minutes: 5,
      kcal: 210,
      protein: 16,
      ingredients: [
        { name: "Manzana", amount: "1 ud" },
        { name: "Requesón", amount: "120 g" },
        { name: "Canela", amount: "al gusto" },
      ],
      steps: [
        "Lava la manzana y córtala en gajos.",
        "Pon el requesón en un bol pequeño.",
        "Espolvorea canela y moja los gajos.",
      ],
    },
  ],
  cena: [
    {
      id: "tortilla-espinacas",
      name: "Tortilla de espinacas y queso",
      minutes: 10,
      kcal: 360,
      protein: 31,
      ingredients: [
        { name: "Huevos", amount: "2 ud" },
        { name: "Claras", amount: "100 g" },
        { name: "Espinacas", amount: "100 g" },
        { name: "Queso light rallado", amount: "25 g" },
      ],
      steps: [
        "Saltea las espinacas 2 min en una sartén antiadherente.",
        "Bate los huevos con las claras y una pizca de sal.",
        "Vierte sobre las espinacas a fuego medio-bajo.",
        "Pon el queso, dobla la tortilla y espera 1 min.",
      ],
    },
    {
      id: "merluza-microondas",
      name: "Merluza con verduras al microondas",
      minutes: 12,
      kcal: 360,
      protein: 33,
      ingredients: [
        { name: "Lomos de merluza", amount: "180 g" },
        { name: "Verduras al vapor", amount: "250 g" },
        { name: "Aceite de oliva", amount: "2 cucharaditas" },
        { name: "Limón y pimentón", amount: "al gusto" },
      ],
      steps: [
        "Pon las verduras en un recipiente apto para microondas.",
        "Coloca la merluza encima con sal y pimentón.",
        "Tapa y cocina 5-6 min a máxima potencia.",
        "Aliña con el aceite y el limón.",
      ],
    },
    {
      id: "wrap-pollo",
      name: "Wrap de pollo y ensalada",
      minutes: 10,
      kcal: 400,
      protein: 32,
      ingredients: [
        { name: "Tortilla de trigo integral", amount: "1 ud" },
        { name: "Pollo en tiras", amount: "120 g" },
        { name: "Lechuga y tomate", amount: "100 g" },
        { name: "Salsa de yogur", amount: "30 g" },
      ],
      steps: [
        "Calienta el pollo en la sartén 3-4 min.",
        "Calienta la tortilla 20 segundos por cada lado.",
        "Pon la salsa, la lechuga, el tomate y el pollo.",
        "Enrolla apretando y córtalo por la mitad.",
      ],
    },
  ],
};
