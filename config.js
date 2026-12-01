// ===================== CONFIGURACIÓN KÓFFIT =====================
// 1) Pega aquí la URL del Apps Script desplegado (termina en /exec).
//    Si la dejas vacía, la app funciona en MODO DEMO (pedidos guardados solo en este navegador).
const API_URL = "https://script.google.com/macros/s/AKfycbwRU8wBUSZCfbpYodiEhzkcZUxTaQrvyTX6howtD_cOU8MLPe5KWVOX-6R96XTKivF1/exec";

// 2) Número de mesas (para el generador de QR)
const NUM_MESAS = 3;

// 3) Carta INICIAL. Después la dueña la edita desde el panel (pestaña "Carta") y se guarda en su planilla;
//    desde ese momento esta lista solo se usa como respaldo.
//    disponible:false oculta un producto sin borrarlo.
//    Texto entre **dobles asteriscos** se destaca en color café; entre ++dobles más++ en verde.
//    Colores por grupo de alimento: {prote:texto} {carbo:texto} {lacteo:texto} {fruta:texto} {verdura:texto} {azucar:texto} {lipido:texto}
//    opciones: lista de elecciones que el cliente debe hacer (ej. fruta y verdura). elegir: N para escoger varias.
const CARTA = [
  { cat: "Café", icono: "☕", items: [
    { id: "c1", nombre: "Espresso", precio: 2500 },
    { id: "c2", nombre: "Espresso doble", precio: 3500 },
    { id: "c3", nombre: "Latte macchiato", precio: 3500 },
    { id: "c4", nombre: "Cappuccino", precio: 3000 },
    { id: "c5", nombre: "Americano", precio: 2500 },
    { id: "c6", nombre: "Té", precio: 2000 },
    { id: "c7", nombre: "Café helado", precio: 4990 },
  ]},
  { cat: "Jugos naturales", icono: "🍊", desc: "{fruta:1 porción de fruta (75 g)} + {verdura:1 porción de verdura (75 g)}", items: [
    { id: "j1", nombre: "Jugo natural", precio: 5000, desc: "Elige tu fruta y tu verdura",
      opciones: [
        { titulo: "Fruta (75 g)", valores: ["Maracuyá", "Frutos rojos", "Manzana", "Naranja"] },
        { titulo: "Verdura (75 g)", valores: ["Zanahoria", "Betarraga", "Espinaca", "Pepino"] },
      ] },
    { id: "j2", nombre: "Jugo antiinflamatorio inmuno", precio: 5500 },
    { id: "j3", nombre: "Jugo antiinflamatorio verde", precio: 5500 },
    { id: "j7", nombre: "Limonada menta jengibre", precio: 4800 },
  ]},
  { cat: "Batidos proteicos", icono: "🥤", desc: "{lacteo:1 porción de lácteo}, agua o agua con gas + {prote:1 porción de proteína}", items: [
    { id: "j4", nombre: "Batido plátano", precio: 5000, opciones: [{ titulo: "Base", valores: ["Lácteo", "Agua", "Agua con gas"] }] },
    { id: "j5", nombre: "Batido plátano maracuyá", precio: 5500, opciones: [{ titulo: "Base", valores: ["Lácteo", "Agua", "Agua con gas"] }] },
    { id: "j6", nombre: "Batido frutos rojos", precio: 5990, opciones: [{ titulo: "Base", valores: ["Lácteo", "Agua", "Agua con gas"] }] },
  ]},
  { cat: "Almuerzos", icono: "🥗", desc: "{prote:Proteína} + {carbo:carbohidrato} + {verdura:vegetales}. **Todos incluyen jugo del día (150 ml)**", items: [
    { id: "a1", nombre: "Plato hipocalórico", precio: 6990, desc: "{verdura:3 verduras} + {prote:1 proteína (50 g)} + {carbo:1 carbohidrato (150 g)} + jugo del día 150 ml",
      opciones: [
        { titulo: "Verduras (elige 3)", elegir: 3, valores: ["Espinaca", "Rúcula", "Lechuga", "Zanahoria", "Pimentón", "Tomate", "Cebolla caramelizada", "Champiñones", "Zapallo italiano salteado", "Pepino"] },
        { titulo: "Proteína (50 g)", valores: ["Pollo", "Huevo", "Carne roja", "Atún", "Proteína vegetal"] },
        { titulo: "Carbohidrato (150 g)", valores: ["Choclo", "Papa", "Habas", "Cuscús", "Quinoa", "Fideos de arroz", "Fideos integrales"] },
      ] },
    { id: "a2", nombre: "Plato + Prote", precio: 10990, etiqueta: "Alto en proteína", desc: "{verdura:3 verduras} + {prote:3 porciones de proteína (150 g)} + {carbo:1 carbohidrato (150 g)} + jugo del día 150 ml",
      opciones: [
        { titulo: "Verduras (elige 3)", elegir: 3, valores: ["Espinaca", "Rúcula", "Lechuga", "Zanahoria", "Pimentón", "Tomate", "Cebolla caramelizada", "Champiñones", "Zapallo italiano salteado", "Pepino"] },
        { titulo: "Proteína (150 g)", valores: ["Pollo", "Huevo", "Carne roja", "Atún", "Proteína vegetal"] },
        { titulo: "Carbohidrato (150 g)", valores: ["Choclo", "Papa", "Habas", "Cuscús", "Quinoa", "Fideos de arroz", "Fideos integrales"] },
      ] },
    { id: "a3", nombre: "El Marino", precio: 13000, desc: "{verdura:3 verduras} + {prote:2 porciones de proteína marina (100 g)} + {carbo:1 carbohidrato (150 g)} + jugo del día 150 ml",
      opciones: [
        { titulo: "Verduras (elige 3)", elegir: 3, valores: ["Espinaca", "Rúcula", "Lechuga", "Zanahoria", "Pimentón", "Tomate", "Cebolla caramelizada", "Champiñones", "Zapallo italiano salteado", "Pepino"] },
        { titulo: "Proteína marina (100 g)", valores: ["Pescado del día", "Atún", "Mariscos surtidos"] },
        { titulo: "Carbohidrato (150 g)", valores: ["Choclo", "Papa", "Habas", "Cuscús", "Quinoa", "Fideos de arroz", "Fideos integrales"] },
      ] },
  ]},
  { cat: "Sándwiches", icono: "🥪", items: [
    { id: "s1", nombre: "Proteico", precio: 4500, desc: "{lipido:Mayonesa Kraft}, {prote:100 g de pollo}, {verdura:espinaca} y {lacteo:queso granulado}" },
    { id: "s2", nombre: "Napolitano", precio: 3900, desc: "{verdura:Tomate}, {verdura:albahaca}, {prote:jamón}, {lacteo:queso} y {lipido:aceitunas descarozadas}" },
    { id: "s3", nombre: "Veggie", precio: 5200, desc: "{prote:Hummus de legumbres}, {lipido:palta}, {lipido:pesto} y {lipido:semillas de sésamo}" },
    { id: "s4", nombre: "Surtido", precio: 5500, desc: "{prote:Jamón serrano}, {lacteo:queso granulado}, {verdura:champiñones} salteados en {lipido:mantequilla} y {lipido:aceitunas negras}" },
    { id: "s5", nombre: "Recovery", precio: 7000, desc: "{lipido:Mayonesa Kraft}, {prote:100 g de carne}, {verdura:cebolla salteada}, {verdura:champiñones} y {lacteo:queso granulado}" },
  ]},
  { cat: "Postres y dulces", icono: "🍰", items: [
    { id: "p1", nombre: "Pie de limón", precio: 4500 },
    { id: "p2", nombre: "Banana bread", precio: 2500 },
    { id: "p3", nombre: "Smoothie de fruta", precio: 4000 },
    { id: "p4", nombre: "Muffin de zapallo", precio: 2500 },
    { id: "p5", nombre: "Bombón proteico", precio: 2500 },
    { id: "p6", nombre: "Bombón proteico con proteína y creatina", precio: 5000 },
    { id: "p7", nombre: "Alfajor de maracuyá", precio: 3000 },
  ]},
  { cat: "Bebidas frías", icono: "🧊", items: [
    { id: "b1", nombre: "Agua Benedictino 500 ml", precio: 2000 },
    { id: "b2", nombre: "Bebida lata 350 ml", precio: 2000 },
    { id: "b3", nombre: "Jugo Del Valle 300 ml", precio: 2500 },
    { id: "b4", nombre: "Jugo Guallarauco 1 L", precio: 3500 },
    { id: "b5", nombre: "Monster Energy", precio: 2500 },
    { id: "b6", nombre: "Powerade", precio: 1500 },
  ]},
];

// Información del local (se muestra en la portada y el pie de la carta). Deja "" lo que no quieras mostrar.
const INFO = {
  lugar: "Centro Deportivo Impulso",
  direccion: "",   // ej: "Av. Siempre Viva 123, Illapel"
  mapa: "",        // link de Google Maps
  instagram: "",   // usuario, sin @
  whatsapp: "",    // ej: "56912345678"
  // Horario por día (0 = domingo … 6 = sábado). Día sin horario = cerrado. Vacío = no se muestra "Abierto/Cerrado".
  horario: {},     // ej: { 1: ["08:00", "20:00"], 2: ["08:00", "20:00"], 6: ["09:00", "14:00"] }
};

// Colores por grupo de alimento (los pidió la dueña)
const GRUPOS = {
  prote:   { color: "#D9731A", nombre: "Proteínas" },
  carbo:   { color: "#7B3FA0", nombre: "Carbohidratos" },
  lacteo:  { color: "#1E1E1E", nombre: "Lácteos" },
  fruta:   { color: "#D6457F", nombre: "Frutas" },
  verdura: { color: "#3C8A35", nombre: "Verduras" },
  azucar:  { color: "#D0342C", nombre: "Azúcar" },
  lipido:  { color: "#1597AE", nombre: "Lípidos" },
};
const escHTML = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Convierte las marcas de color en HTML
function formatear(s){
  return escHTML(s)
    .replace(/\{(prote|carbo|lacteo|fruta|verdura|azucar|lipido):([^}]+)\}/g, (_, g, t) => `<span class="gr" style="color:${GRUPOS[g].color}">${t}</span>`)
    .replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>')
    .replace(/\+\+(.+?)\+\+/g, '<span class="hl2">$1</span>');
}
// Color automático para títulos de opciones (Proteína, Verduras, Fruta, Carbohidrato…)
function grupoDeTitulo(t){
  t = t.toLowerCase();
  if (/prote/.test(t)) return "prote"; if (/carbo/.test(t)) return "carbo"; if (/verdura|vegetal/.test(t)) return "verdura";
  if (/fruta/.test(t)) return "fruta"; if (/l[aá]cteo/.test(t)) return "lacteo"; return null;
}

// ===================== API compartida (no tocar) =====================
const DEMO = !API_URL;
const clp = n => "$" + Math.round(n).toLocaleString("es-CL");

const Api = {
  async enviarPedido(p) {
    if (DEMO) {
      const all = JSON.parse(localStorage.getItem("koffit_pedidos") || "[]");
      const id = (all.length ? Math.max(...all.map(x => x.id)) : 0) + 1;
      all.push({ ...p, id, fecha: new Date().toISOString(), estado: "nuevo" });
      localStorage.setItem("koffit_pedidos", JSON.stringify(all));
      return { ok: true, id };
    }
    const r = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "pedido", ...p }) });
    return r.json();
  },
  async listar(pin) {
    if (DEMO) return { ok: true, pedidos: JSON.parse(localStorage.getItem("koffit_pedidos") || "[]") };
    const r = await fetch(`${API_URL}?action=listar&pin=${encodeURIComponent(pin)}`);
    return r.json();
  },
  async reporte(pin, desde, hasta) {
    if (DEMO) {
      const all = JSON.parse(localStorage.getItem("koffit_pedidos") || "[]");
      return { ok: true, pedidos: all.filter(p => new Date(p.fecha) >= desde && new Date(p.fecha) < hasta),
        costos: JSON.parse(localStorage.getItem("koffit_costos") || "{}") };
    }
    const r = await fetch(`${API_URL}?action=reporte&pin=${encodeURIComponent(pin)}&desde=${desde.toISOString()}&hasta=${hasta.toISOString()}`);
    return r.json();
  },
  async guardarCostos(pin, costos) {
    if (DEMO) {
      const c = JSON.parse(localStorage.getItem("koffit_costos") || "{}");
      localStorage.setItem("koffit_costos", JSON.stringify({ ...c, ...costos }));
      return { ok: true };
    }
    const r = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "costos", pin, costos }) });
    return r.json();
  },
  async carta() {
    if (DEMO) return JSON.parse(localStorage.getItem("koffit_carta") || "null");
    const r = await (await fetch(`${API_URL}?action=carta`)).json();
    return r.ok ? r.carta : null;
  },
  async guardarCarta(pin, carta) {
    if (DEMO) { localStorage.setItem("koffit_carta", JSON.stringify(carta)); return { ok: true }; }
    const r = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "guardarCarta", pin, carta }) });
    return r.json();
  },
  async subirFoto(pin, dataUrl) {
    if (DEMO) return { ok: true, url: dataUrl };
    const r = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "foto", pin, data: dataUrl.split(",")[1] }) });
    return r.json();
  },
  async estado(pin, id, estado) {
    if (DEMO) {
      const all = JSON.parse(localStorage.getItem("koffit_pedidos") || "[]");
      const p = all.find(x => x.id == id); if (p) p.estado = estado;
      localStorage.setItem("koffit_pedidos", JSON.stringify(all));
      return { ok: true };
    }
    const r = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "estado", pin, id, estado }) });
    return r.json();
  },
};
