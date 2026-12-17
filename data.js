// Plan de estudios: Ingeniería Mecatrónica, UNAL Bogotá (Acuerdo 6 de 2022)
// comp: F = Fundamentación, D = Disciplinar, L = Libre elección, E = Lengua extranjera, N = Nivelación (no suma créditos)

const COMPONENTES = {
  F: { nombre: "Fundamentación", meta: 56 },
  D: { nombre: "Disciplinar", meta: 87 },
  L: { nombre: "Libre elección", meta: 36 },
  E: { nombre: "Inglés", meta: 12 },
  N: { nombre: "Nivelación", meta: 0 }
};

const CREDITOS_PROGRAMA = 179; // sin lengua extranjera

const MALLA = [
  { semestre: 1, materias: [
    { id: "matbas", nombre: "Matemáticas Básicas", cr: 0, codigo: "1000001", comp: "N", grupo: "Nivelación" },
    { id: "calcdif", nombre: "Cálculo Diferencial", cr: 4, codigo: "1000004", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "progcomp", nombre: "Programación de Computadores", cr: 3, codigo: "2015734", comp: "F", grupo: "Informática y Herramientas de Ingeniería" },
    { id: "tallerelec", nombre: "Taller de Ingeniería Electrónica", cr: 2, codigo: "2016509", comp: "D", grupo: "Ingeniería Electrónica" },
    { id: "ids", nombre: "Ingeniería y Desarrollo Sostenible", cr: 3, codigo: "201765", comp: "D", grupo: "Investigación, Innovación y Desarrollo Tecnológico" },
    { id: "dibujo", nombre: "Dibujo Básico", cr: 3, codigo: "2015711", comp: "F", grupo: "Expresión Gráfica" },
    { id: "ingles1", nombre: "Inglés I", cr: 0, codigo: "", comp: "N", grupo: "Validado por examen" }
  ]},
  { semestre: 2, materias: [
    { id: "calcint", nombre: "Cálculo Integral", cr: 4, codigo: "1000005", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "algebra", nombre: "Álgebra Lineal", cr: 4, codigo: "1000003", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "fundmec", nombre: "Fundamentos de Mecánica", cr: 4, codigo: "1000019", comp: "F", grupo: "Física" },
    { id: "tecmec", nombre: "Tecnología Mecánica Básica", cr: 3, codigo: "2017278", comp: "D", grupo: "Ingeniería de Materiales y Procesos de Manufactura" },
    { id: "ingles2", nombre: "Inglés II", cr: 0, codigo: "", comp: "N", grupo: "Validado por examen" }
  ]},
  { semestre: 3, materias: [
    { id: "cvv", nombre: "Cálculo en Varias Variables", cr: 4, codigo: "1000006", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "probest", nombre: "Probabilidad y Estadística Fundamental", cr: 3, codigo: "1000013", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "fem", nombre: "Fundamentos de Electricidad y Magnetismo", cr: 4, codigo: "1000017", comp: "F", grupo: "Física" },
    { id: "circ1", nombre: "Circuitos Eléctricos I", cr: 3, codigo: "2016489", comp: "D", grupo: "Ingeniería Electrónica" },
    { id: "estatica", nombre: "Principios de Estática", cr: 3, codigo: "2016640", comp: "D", grupo: "Ingeniería de Diseño" },
    { id: "quimica", nombre: "Principios de Química", cr: 3, codigo: "1000024", comp: "F", grupo: "Química" },
    { id: "ingles3", nombre: "Inglés III", cr: 0, codigo: "", comp: "N", grupo: "Validado por examen" }
  ]},
  { semestre: 4, materias: [
    { id: "ecdif", nombre: "Ecuaciones Diferenciales", cr: 4, codigo: "1000007", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "poo", nombre: "Programación Orientada a Objetos", cr: 3, codigo: "2016375", comp: "D", grupo: "Ingeniería Informática" },
    { id: "elecan1", nombre: "Electrónica Análoga I", cr: 4, codigo: "2016495", comp: "D", grupo: "Ingeniería Electrónica" },
    { id: "dinamica", nombre: "Principios de Dinámica", cr: 3, codigo: "2017271", comp: "D", grupo: "Ingeniería de Diseño" },
    { id: "libre4a", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección", editable: true },
    { id: "libre4b", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección", editable: true },
    { id: "ingles4", nombre: "Inglés IV", cr: 0, codigo: "", comp: "N", grupo: "Validado por examen" }
  ]},
  { semestre: 5, materias: [
    { id: "varcomp", nombre: "Variable Compleja", cr: 4, codigo: "2015159", comp: "F", grupo: "Matemáticas, Probabilidad y Estadística" },
    { id: "optfis", nombre: "Optativa Física", cr: 3, codigo: "", comp: "F", grupo: "Física", editable: true, nota_cr: "3 o 4 créditos según la que elijas" },
    { id: "sys1", nombre: "Señales y Sistemas I", cr: 3, codigo: "2016506", comp: "D", grupo: "Automatización, Control y Robótica" },
    { id: "edatos", nombre: "Estructura de Datos", cr: 3, codigo: "2016699", comp: "D", grupo: "Ingeniería Informática" },
    { id: "resmat", nombre: "Resistencia de Materiales", cr: 3, codigo: "2017277", comp: "D", grupo: "Ingeniería de Diseño" },
    { id: "cim", nombre: "Ciencia e Ingeniería de Materiales", cr: 3, codigo: "2017256", comp: "D", grupo: "Ingeniería de Materiales y Procesos de Manufactura" }
  ]},
  { semestre: 6, materias: [
    { id: "ingeco", nombre: "Ingeniería Económica", cr: 3, codigo: "2015703", comp: "F", grupo: "Ciencias Económicas y Administrativas" },
    { id: "sys2", nombre: "Señales y Sistemas II", cr: 3, codigo: "2016507", comp: "D", grupo: "Automatización, Control y Robótica" },
    { id: "elecdig1", nombre: "Electrónica Digital I", cr: 4, codigo: "2016498", comp: "D", grupo: "Ingeniería Electrónica" },
    { id: "tpi", nombre: "Taller de Proyectos Interdisciplinarios", cr: 3, codigo: "2024045", comp: "D", grupo: "Investigación, Innovación y Desarrollo Tecnológico", req: "52 créditos aprobados" },
    { id: "dismec", nombre: "Diseño Mecatrónico", cr: 3, codigo: "2017282", comp: "D", grupo: "Ingeniería de Diseño" },
    { id: "optmat", nombre: "Optativa (Materiales y Procesos)", cr: 3, codigo: "2017273", comp: "D", grupo: "Ingeniería de Materiales y Procesos de Manufactura", editable: true }
  ]},
  { semestre: 7, materias: [
    { id: "opteco", nombre: "Optativa (Económicas y Administrativas)", cr: 3, codigo: "", comp: "F", grupo: "Ciencias Económicas y Administrativas", editable: true },
    { id: "control", nombre: "Control", cr: 4, codigo: "2016493", comp: "D", grupo: "Automatización, Control y Robótica" },
    { id: "sensores", nombre: "Sensores y Actuadores", cr: 3, codigo: "2017287", comp: "D", grupo: "Automatización, Control y Robótica" },
    { id: "redes", nombre: "Redes de Computadores", cr: 3, codigo: "2025967", comp: "D", grupo: "Ingeniería Informática" },
    { id: "micro1", nombre: "Microcontroladores I", cr: 3, codigo: "2016753", comp: "D", grupo: "Ingeniería Electrónica" },
    { id: "optinf", nombre: "Optativa (Informática y Herramientas)", cr: 3, codigo: "", comp: "F", grupo: "Informática y Herramientas de Ingeniería", editable: true }
  ]},
  { semestre: 8, materias: [
    { id: "robotica", nombre: "Robótica", cr: 3, codigo: "2017770", comp: "D", grupo: "Automatización, Control y Robótica" },
    { id: "optacr", nombre: "Optativa (Automatización, Control y Robótica)", cr: 3, codigo: "", comp: "D", grupo: "Automatización, Control y Robótica", editable: true },
    { id: "servo", nombre: "Servomecanismos", cr: 3, codigo: "2017288", comp: "D", grupo: "Ingeniería de Diseño" },
    { id: "libre8a", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true },
    { id: "libre8b", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true },
    { id: "libre8c", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true }
  ]},
  { semestre: 9, materias: [
    { id: "pai", nombre: "Proyecto Aplicado de Ingeniería", cr: 4, codigo: "2017275", comp: "D", grupo: "Investigación, Innovación y Desarrollo Tecnológico", req: "65 créditos aprobados" },
    { id: "apm", nombre: "Automatización de Procesos de Manufactura", cr: 3, codigo: "2017280", comp: "D", grupo: "Ingeniería de Materiales y Procesos de Manufactura" },
    { id: "libre9a", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true },
    { id: "libre9b", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true },
    { id: "libre9c", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true }
  ]},
  { semestre: 10, materias: [
    { id: "tg", nombre: "Trabajo de Grado", cr: 6, codigo: "2017297", comp: "D", grupo: "Investigación, Innovación y Desarrollo Tecnológico", req: "69 créditos aprobados" },
    { id: "libre10a", nombre: "Libre Elección", cr: 3, codigo: "", comp: "L", grupo: "Libre elección / Profundización", editable: true },
    { id: "libre10b", nombre: "Libre Elección", cr: 9, codigo: "", comp: "L", grupo: "Libre elección", editable: true }
  ]}
];

// Lo que ya tenías tachado en tu malla anterior (solo se usa la primera vez)
const APROBADAS_INICIALES = [
  "matbas", "calcdif", "progcomp", "tallerelec", "ids", "dibujo", "ingles1",
  "calcint", "algebra", "fundmec", "tecmec", "ingles2",
  "estatica", "ingles3", "poo", "ingles4"
];
