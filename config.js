// ===================== CONFIGURACIÓN KÓFFIT =====================
// 1) Pega aquí la URL del Apps Script desplegado (termina en /exec).
//    Si la dejas vacía, la app funciona en MODO DEMO (pedidos guardados solo en este navegador).
const API_URL = "https://script.google.com/macros/s/AKfycbwRU8wBUSZCfbpYodiEhzkcZUxTaQrvyTX6howtD_cOU8MLPe5KWVOX-6R96XTKivF1/exec";

// 2) Número de mesas (para el generador de QR)
const NUM_MESAS = 10;

// 3) Carta. Para cambiar precios o productos, edita esta lista.
//    disponible:false oculta un producto sin borrarlo.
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
  { cat: "Jugos y batidos", icono: "🥤", items: [
    { id: "j1", nombre: "Jugo natural", precio: 4500 },
    { id: "j2", nombre: "Jugo antiinflamatorio inmuno", precio: 5500 },
    { id: "j3", nombre: "Jugo antiinflamatorio verde", precio: 5500 },
    { id: "j4", nombre: "Batido plátano", precio: 5000 },
    { id: "j5", nombre: "Batido plátano maracuyá", precio: 5500 },
    { id: "j6", nombre: "Batido frutos rojos", precio: 5990 },
    { id: "j7", nombre: "Limonada menta jengibre", precio: 4800 },
  ]},
  { cat: "Sándwiches", icono: "🥪", items: [
    { id: "s1", nombre: "Proteico", precio: 4500, desc: "Mayonesa Kraft, 100 g de pollo, espinaca y queso granulado" },
    { id: "s2", nombre: "Napolitano", precio: 3900, desc: "Tomate, albahaca, jamón, queso y aceitunas descarozadas" },
    { id: "s3", nombre: "Veggie", precio: 5200, desc: "Hummus de legumbres, palta, pesto y semillas de sésamo" },
    { id: "s4", nombre: "Surtido", precio: 5500, desc: "Jamón serrano, queso granulado, champiñones salteados en mantequilla y aceitunas negras" },
    { id: "s5", nombre: "Recovery", precio: 7000, desc: "Mayonesa Kraft, 100 g de carne, cebolla salteada, champiñones y queso granulado" },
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
