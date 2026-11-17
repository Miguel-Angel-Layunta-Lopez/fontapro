# 💧 FontaPro

**Gestión integral de fontanería, calefacción y energía solar térmica** para autónomos y pequeñas empresas de mantenimiento en España.

Aplicación web progresiva (PWA) de archivo único, diseñada para funcionar **sin conexión** en sótanos, garajes y zonas rurales, y adaptada a la normativa española: **CTE DB-HS4 / HS5 / HE4**, **RITE**, **RD 487/2022** (legionela), **Veri\*factu** y **Facturae**.

---

## ✨ Características

### 🧰 Avisos y partes de trabajo
- Gestión de avisos por tipo: particular, aseguradora, comunidad y urgencia.
- Partes con **fotos** (origen, reparación y daños), **medición de humedad** y **firma del cliente** en pantalla.
- Generación de **parte de siniestro** para peritos de aseguradoras.
- Envío del parte por **WhatsApp** y **email**.
- Mapa de urgencias con asignación al operario más cercano.

### 📐 Normativa y cálculos
- **CTE DB-HS4**: caudal simultáneo, diámetro de suministro y velocidad real.
- **CTE DB-HS5**: unidades de descarga y diámetro de ramal colector.
- **Calefacción**: carga térmica, radiadores por régimen de temperaturas, suelo radiante y vaso de expansión.
- **Checklists RITE** y **legionela (RD 487/2022)** con informes imprimibles.
- **Memorias técnicas** y certificados listos para presentar ante Industria.

### ☀️ Energía solar térmica
- Demanda de ACS y **contribución solar mínima (DB-HE4)**.
- Dimensionado de captadores, acumulación, caudal y vaso de expansión.
- **Método f-chart** (Beckman, Klein y Duffie) con **corrección por intercambiador de carga**.
- **7 variantes** de instalación con esquemas hidráulicos vectoriales.
- Puesta en marcha, mantenimiento preventivo y estudio económico con amortización.

### 🚚 Almacén móvil
- Stock **por furgoneta** con traspaso entre vehículos.
- Catálogo de fontanería, calefacción y solar térmica.
- **Escáner de códigos de barras** con la cámara.
- Importación de tarifas de proveedor en **BC3 / FIEBDC-3 / CSV**.

### 🧾 Facturación y cobros
- Facturas con **IVA reducido del 10 %** para reformas en vivienda (materiales ≤ 40 %).
- **8 formas de pago**: Bizum, tarjeta, transferencia, efectivo, enlace de pago, PayPal, domiciliación y cheque.
- Registro **Veri\*factu** con huella encadenada (SHA-256) y QR de cotejo AEAT.
- Exportación a PDF mediante impresión del navegador.

---

## 🚀 Instalación

### Opción A · Usar la versión publicada (recomendada)

Abre la aplicación en tu navegador y pulsa **«Instalar»** en la barra de direcciones:

```
https://tu-usuario.github.io/fontapro/
```

### Opción B · Ejecutarla en local

1. Descarga el repositorio.
2. Abre `index.html` con Chrome, Edge o Firefox.

> ⚠️ Al abrirla con `file://` (doble clic) funcionan todos los módulos **excepto** la cámara, el micrófono y el GPS, que el navegador bloquea por seguridad. Para tenerlos, sírvela por HTTPS o `localhost`.

---

## 🛠️ Tecnología

| Componente | Detalle |
|---|---|
| **Frontend** | HTML5 + CSS3 + JavaScript (Vanilla ES6+) |
| **Estilos** | CSS autocontenido, sin dependencias externas |
| **Almacenamiento** | `localStorage` del navegador (sin servidor) |
| **Offline** | Service Worker con caché del *app shell* |
| **QR** | [qrcode](https://github.com/soldair/node-qrcode) vía CDN |
| **Arquitectura** | Archivo único, sin proceso de compilación |

---

## 📂 Estructura del proyecto

```
fontapro/
├── index.html      # Aplicación completa (UI + lógica)
├── manifest.json   # Manifiesto PWA
├── sw.js           # Service Worker (modo offline)
├── README.md
├── LICENSE
└── icons/          # Iconos de la aplicación
```

---

## 🔐 Privacidad

FontaPro **no envía datos a ningún servidor**. Toda la información (clientes, avisos, fotos, firmas y facturas) se guarda **únicamente en el dispositivo del usuario**, dentro del almacenamiento local del navegador.

Esto implica:
- No hay cuentas de usuario ni registro.
- No hay telemetría ni analítica.
- El usuario es el único responsable de sus datos y de sus copias de seguridad.

> 💡 Usa **Ajustes → Exportar copia** para guardar un respaldo en formato JSON.

---

## ⚠️ Aviso importante

Los cálculos y valores normativos incluidos son **orientativos y editables**. Antes de usarlos en un proyecto real, verifícalos con la **versión vigente** del CTE, del RITE y de la normativa autonómica aplicable, y contrasta los resultados con un cálculo profesional.

Las funciones de pago (Bizum, TPV, PayPal, enlaces de pago) y el registro Veri\*factu son **simulaciones de interfaz**: no realizan cobros reales ni constituyen por sí mismas un registro fiscal válido.

---

## 🗺️ Hoja de ruta

- [ ] Sincronización en la nube opcional
- [ ] Firma digital cualificada
- [ ] Integración real con pasarelas de pago
- [ ] Módulo fotovoltaico
- [ ] Informes de rentabilidad por técnico
- [ ] Aplicación de escritorio (Tauri)

---

## 👤 Autoría

**Miguel Ángel Layunta López**

---

## 📄 Licencia

Software propietario. **Todos los derechos reservados.**
Consulta el archivo [LICENSE](LICENSE) para conocer las condiciones de uso.
