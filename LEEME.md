# Kóffit · Carta digital con pedidos por mesa

Archivos:
- index.html: la carta que abre el cliente al escanear (`?mesa=N`)
- panel.html: panel de pedidos para la dueña (tablet o celular en el mesón)
- qr.html: genera las tarjetas QR por mesa, listas para imprimir o guardar en PDF
- config.js: URL del backend, número de mesas y **la carta (precios y productos)**
- Code.gs: backend en Apps Script (los pedidos quedan en un Google Sheet)

## Puesta en marcha
1. Sube todo a un repo de GitHub y activa GitHub Pages.
2. Crea un Google Sheet, abre Extensiones → Apps Script y pega Code.gs. Cambia `PIN_PANEL` y ejecuta `setup`.
3. Implementa como Aplicación web (ejecutar como: Yo; acceso: cualquier persona) y pega la URL /exec en `API_URL` de config.js.
4. Abre `https://TU-USUARIO.github.io/REPO/qr.html` e imprime los QR. Genéralos desde la URL final, no desde una local.
5. Panel: `https://TU-USUARIO.github.io/REPO/panel.html` (entra con el PIN). Hay que tocar "Entrar" para que suene el aviso de pedidos nuevos.

Si `API_URL` está vacío, la app funciona en modo demo y guarda los pedidos solo en ese navegador.
