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
  direccion: "Freire 288, Illapel",
  mapa: "https://www.google.com/maps/search/?api=1&query=Freire+288+Illapel+Chile",
  instagram: "",   // usuario, sin @
  whatsapp: "56957422476",
  // Horario por día (0 = domingo … 6 = sábado). Día sin horario = cerrado. Se pueden poner varios tramos por día.
  horario: {
    1: [["08:30", "12:30"], ["16:00", "20:30"]],
    2: [["08:30", "12:30"], ["16:00", "20:30"]],
    3: [["08:30", "12:30"], ["16:00", "20:30"]],
    4: [["08:30", "12:30"], ["16:00", "20:30"]],
    5: [["08:30", "12:30"], ["16:00", "20:30"]],
  },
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
  t = String(t || "").toLowerCase();
  if (/prote/.test(t)) return "prote"; if (/carbo/.test(t)) return "carbo"; if (/verdura|vegetal/.test(t)) return "verdura";
  if (/fruta/.test(t)) return "fruta"; if (/l[aá]cteo/.test(t)) return "lacteo"; return null;
}


// ===================== DETALLE CALÓRICO =====================
// Valores aproximados por 100 g de alimento listo para comer (preparado/cocido),
// según tablas nutricionales de referencia. kcal, p = proteínas, c = carbohidratos, g = grasas (gramos).
// Ajústalos si la dueña tiene sus propios valores.
const INGREDIENTES = {
  // Verduras
  "Espinaca": { kcal: 23, p: 2.9, c: 3.6, g: 0.4 },
  "Rúcula": { kcal: 25, p: 2.6, c: 3.7, g: 0.7 },
  "Lechuga": { kcal: 15, p: 1.4, c: 2.9, g: 0.2 },
  "Zanahoria": { kcal: 41, p: 0.9, c: 9.6, g: 0.2 },
  "Pimentón": { kcal: 31, p: 1.0, c: 6.0, g: 0.3 },
  "Tomate": { kcal: 18, p: 0.9, c: 3.9, g: 0.2 },
  "Cebolla caramelizada": { kcal: 90, p: 1.0, c: 12, g: 4.5 },
  "Champiñones": { kcal: 26, p: 3.2, c: 4.5, g: 0.4 },
  "Zapallo italiano salteado": { kcal: 30, p: 1.2, c: 3.5, g: 1.5 },
  "Pepino": { kcal: 15, p: 0.7, c: 3.6, g: 0.1 },
  "Betarraga": { kcal: 43, p: 1.6, c: 10, g: 0.2 },
  // Proteínas
  "Pollo": { kcal: 165, p: 31, c: 0, g: 3.6 },
  "Huevo": { kcal: 155, p: 13, c: 1.1, g: 11 },
  "Carne roja": { kcal: 200, p: 27, c: 0, g: 10 },
  "Atún": { kcal: 116, p: 26, c: 0, g: 1 },
  "Proteína vegetal": { kcal: 144, p: 15.8, c: 3.5, g: 8.7 },
  "Pescado del día": { kcal: 105, p: 22, c: 0, g: 1.5 },
  "Mariscos surtidos": { kcal: 90, p: 17, c: 3, g: 1.5 },
  // Carbohidratos
  "Choclo": { kcal: 96, p: 3.4, c: 21, g: 1.5 },
  "Papa": { kcal: 87, p: 1.9, c: 20, g: 0.1 },
  "Habas": { kcal: 110, p: 7.6, c: 19.7, g: 0.4 },
  "Cuscús": { kcal: 112, p: 3.8, c: 23, g: 0.2 },
  "Quinoa": { kcal: 120, p: 4.4, c: 21.3, g: 1.9 },
  "Fideos de arroz": { kcal: 108, p: 1.8, c: 24, g: 0.2 },
  "Fideos integrales": { kcal: 124, p: 5.3, c: 26.5, g: 0.5 },
  // Frutas
  "Maracuyá": { kcal: 97, p: 2.2, c: 23, g: 0.7 },
  "Frutos rojos": { kcal: 50, p: 0.8, c: 12, g: 0.3 },
  "Manzana": { kcal: 52, p: 0.3, c: 14, g: 0.2 },
  "Naranja": { kcal: 47, p: 0.9, c: 12, g: 0.1 },
  // Panes
  "Pan molde integral": { kcal: 250, p: 12, c: 42, g: 3.5 },
  "Pan molde blanco": { kcal: 266, p: 8.9, c: 49, g: 3.3 },
  "Fajitas": { kcal: 300, p: 8, c: 50, g: 7.5 },
  // Ingredientes de sándwich
  "Mayonesa Kraft": { kcal: 700, p: 1, c: 0.6, g: 77 },
  "Hojas verdes": { kcal: 17, p: 1.4, c: 3, g: 0.2 },
  "Queso granulado": { kcal: 300, p: 22, c: 2.2, g: 22 },
  "Albahaca": { kcal: 23, p: 3.2, c: 2.7, g: 0.6 },
  "Jamón": { kcal: 130, p: 18, c: 2, g: 5.5 },
  "Jamón serrano": { kcal: 240, p: 31, c: 0.5, g: 13 },
  "Aceitunas": { kcal: 130, p: 1, c: 4, g: 13 },
  "Hummus": { kcal: 166, p: 7.9, c: 14, g: 9.6 },
  "Palta": { kcal: 160, p: 2, c: 8.5, g: 14.7 },
  "Pesto": { kcal: 430, p: 5, c: 6, g: 43 },
  "Semillas de sésamo": { kcal: 573, p: 17.7, c: 23, g: 49.7 },
  "Mantequilla": { kcal: 717, p: 0.9, c: 0.1, g: 81 },
  "Cebolla salteada": { kcal: 70, p: 1.1, c: 9, g: 3.5 },
  // Otros
  "Jugo del día": { kcal: 45, p: 0.5, c: 11, g: 0.1 },
};
// Gramos por unidad de un ingrediente cuando se elige como opción (ej. el pan)
const PORCION_INGREDIENTE = { "Pan molde integral": 60, "Pan molde blanco": 60, "Fajitas": 40 };
// Recetas fijas por producto (ingredientes que siempre lleva, en gramos). El nombre debe ser igual al de la carta.
// Porciones estándar: ajústalas con los gramos reales que usa la dueña.
const RECETAS = {
  "Proteico":   [["Mayonesa Kraft", 15], ["Pollo", 80], ["Hojas verdes", 20], ["Queso granulado", 30]],
  "Napolitano": [["Tomate", 40], ["Albahaca", 3], ["Jamón", 40], ["Queso granulado", 30], ["Aceitunas", 15]],
  "Veggie":     [["Hummus", 40], ["Palta", 50], ["Pesto", 15], ["Semillas de sésamo", 5]],
  "Surtido":    [["Jamón serrano", 40], ["Queso granulado", 30], ["Champiñones", 40], ["Mantequilla", 5], ["Aceitunas", 15]],
  "Recovery":   [["Pan molde blanco", 60], ["Mayonesa Kraft", 15], ["Carne roja", 100], ["Cebolla salteada", 30], ["Champiñones", 30], ["Queso granulado", 30]],
};
// Gramos por porción cuando el título de la opción no los dice (ej. "Verduras (elige 3)")
const PORCION_DEFECTO = { verdura: 50, fruta: 75, prote: 50, carbo: 150, otro: 50 };

// ===================== PROMOCIONES (lógica compartida) =====================
const hoyStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const promoVigente = p => p.activa !== false && (!p.desde || hoyStr() >= p.desde) && (!p.hasta || hoyStr() <= p.hasta);
// items: [{nombre, cant, precio}], cats: {nombreProducto: categoría}
function calcDescuento(promo, items, cats){
  if (!promo) return 0;
  const base = items.reduce((a, i) => a + (!promo.cat || cats[i.nombre] === promo.cat ? i.cant * i.precio : 0), 0);
  const total = items.reduce((a, i) => a + i.cant * i.precio, 0);
  if (!base || (promo.minimo && total < Number(promo.minimo))) return 0;
  const d = promo.tipo === "$" ? Number(promo.valor) || 0 : Math.round(base * (Number(promo.valor) || 0) / 100);
  return Math.min(base, Math.max(0, d));
}
const textoDescuento = p => p.tipo === "$" ? `$${Number(p.valor || 0).toLocaleString("es-CL")} de descuento` : `${p.valor || 0}% de descuento`;

// ===================== API compartida (no tocar) =====================
const DEMO = !API_URL;
const clp = n => "$" + Math.round(n).toLocaleString("es-CL");

const Api = {
  async enviarPedido(p) {
    if (DEMO) {
      const all = JSON.parse(localStorage.getItem("koffit_pedidos") || "[]");
      const id = (all.length ? Math.max(...all.map(x => x.id)) : 0) + 1;
      const pr = p.codigo ? JSON.parse(localStorage.getItem("koffit_promos") || "[]").find(x => x.codigo && x.codigo.toUpperCase() === p.codigo.toUpperCase() && promoVigente(x)) : null;
      const descuento = pr ? calcDescuento(pr, p.items, p._cats || {}) : 0;
      const total = p.items.reduce((a, i) => a + i.cant * i.precio, 0) - descuento;
      const { _cats, ...limpio } = p;
      all.push({ ...limpio, id, total, descuento, codigo: descuento ? pr.codigo.toUpperCase() : "", fecha: new Date().toISOString(), estado: "nuevo" });
      localStorage.setItem("koffit_pedidos", JSON.stringify(all));
      return { ok: true, id, total, descuento };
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
  async promos(pin) {
    if (DEMO) { const l = JSON.parse(localStorage.getItem("koffit_promos") || "[]"); return pin ? l : l.filter(promoVigente); }
    const r = await (await fetch(`${API_URL}?action=promos${pin ? "&pin=" + encodeURIComponent(pin) : ""}`)).json();
    return r.ok ? r.promos : [];
  },
  async guardarPromos(pin, promos) {
    if (DEMO) { localStorage.setItem("koffit_promos", JSON.stringify(promos)); return { ok: true }; }
    const r = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "guardarPromos", pin, promos }) });
    return r.json();
  },
  async validar(codigo) {
    if (DEMO) {
      const p = JSON.parse(localStorage.getItem("koffit_promos") || "[]").find(x => x.codigo && x.codigo.toUpperCase() === codigo.trim().toUpperCase() && promoVigente(x));
      return p ? { ok: true, promo: p } : { ok: false, error: "Código no válido o vencido" };
    }
    const r = await fetch(`${API_URL}?action=validar&codigo=${encodeURIComponent(codigo)}`);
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
