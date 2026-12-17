# 💧 FontaPro

**Gestión integral de fontanería, calefacción, energía solar térmica y obligaciones fiscales** para autónomos y pequeñas empresas de mantenimiento en España.

Aplicación web progresiva (PWA) de archivo único, diseñada para funcionar **sin conexión** en sótanos, garajes y zonas rurales, y adaptada a la normativa española: **CTE DB-HS4 / HS5 / HE4**, **RITE**, **RD 487/2022** (legionela), **Veri\*factu**, **RD 1619/2012** (libros de IVA) y **modelos 303 / 111 / 115 / 347 / 390**.

---

## ✨ Características

### 🧰 Avisos y partes de trabajo
- Avisos por tipo: particular, aseguradora, comunidad y urgencia.
- Partes con **fotos** (origen, reparación, daños), **medición de humedad** y **firma del cliente** en pantalla.
- Parte de siniestro para peritos de aseguradoras.
- Envío por **WhatsApp** y **email**.
- Mapa de urgencias con asignación al operario más cercano.

### 📐 Normativa y cálculos
- **CTE DB-HS4**: caudal simultáneo, diámetro de suministro y velocidad real.
- **CTE DB-HS5**: unidades de descarga y diámetro de ramal colector.
- **Calefacción**: carga térmica, radiadores por régimen, suelo radiante y vaso de expansión.
- **Checklists RITE** y **legionela (RD 487/2022)** con informes imprimibles.
- Memorias técnicas y certificados listos para Industria.

### ☀️ Energía solar térmica
- Demanda de ACS y **contribución solar mínima (DB-HE4)**.
- Dimensionado de captadores, acumulación, caudal y vaso de expansión.
- **Método f-chart** (Beckman, Klein y Duffie) con corrección por intercambiador.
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

### 💶 Fiscal · IVA (nuevo)
- **Compras y gastos**: registro de facturas recibidas con cuota automática, porcentaje de afectación, retención IRPF, marca de bien de inversión, **detección de duplicados** (NIF + número + fecha) e importación CSV.
- **Inmovilizado**: bienes de inversión con afectación inicial y actual, y regularización plurianual.
- **Liquidación 303**: devengado por tipo, soporte deducible, prorrata general (mínimo legal 30 %) o especial, regularización de inversiones y ajustes manuales (modificación de bases, ISP, intracomunitarias, importaciones, recargo de equivalencia, cuotas a compensar, deducción agraria).
- **Hoja de casillas 303**: importes asignados a las casillas del formulario vigente (1, 2, 4, 5, 7, 8, 10-15, 16-24, 28-41, 59, 60, **71**, 77, 110, 120-124, 150-152), con el número de casilla **editable** por si la Orden del ejercicio reordena el par base/cuota.
- **Veri\*factu**: recalcula la cadena SHA-256 del registro de emitidas y emite un certificado de integridad con la huella raíz del periodo.
- **Libros registro** de emitidas y recibidas (RD 1619/2012) imprimibles y exportables a CSV/XML.
- **Modelos 111 / 115** de retenciones y **347 / 390** de resumen anual.
- Historial de liquidaciones archivadas y copia de seguridad JSON independiente.

---

## 🚀 Instalación

### Opción A · Versión publicada (recomendada)
Abre la aplicación en el navegador y pulsa **«Instalar»** en la barra de direcciones:

```
https://tu-usuario.github.io/fontapro/
```

### Opción B · Ejecución local
1. Descarga el repositorio.
2. Abre `index.html` con Chrome, Edge o Firefox, o ejecuta `INICIAR.bat` en Windows.

> ⚠️ Con `file://` (doble clic) funcionan todos los módulos **excepto** cámara, micrófono y GPS, que el navegador bloquea por seguridad. Para tenerlos, sírvela por HTTPS o `localhost`.
>
> La verificación **Veri\*factu** sí funciona en `file://`: FontaPro incluye su propia implementación de SHA-256 y no depende de `crypto.subtle`, que exige contexto seguro.

---

## 🧭 Uso del módulo Fiscal

1. **Ajustes** → rellena titular, NIF, ejercicio y periodicidad. Comprueba en *Diagnóstico* que el número de facturas detectadas es mayor que 0; si no, indica el nombre exacto de la clave de almacenamiento.
2. **Compras** → registra las facturas recibidas del trimestre. Marca *Bien de inversión* en herramientas, maquinaria o vehículos.
3. **Inmovilizado** → da de alta los bienes con su afectación inicial y actual.
4. **IVA 303** → revisa el resultado de la **casilla 71** y completa los ajustes que no estén en los libros.
5. **Casillas 303** → imprime la hoja de transcripción y teclea los importes en la sede electrónica de la AEAT.
6. **Veri\*factu** → pulsa *Verificar cadena* para confirmar que el registro de emitidas no tiene huecos ni huellas divergentes.
7. **Libros / 111 / 347** → exporta o imprime para entregar a la asesoría.

### Plazos orientativos
| Modelo | Plazo |
|---|---|
| 303 trimestral (1T, 2T, 3T) | del 1 al 20 de abril, julio y octubre |
| 303 del 4T | del 1 al 30 de enero |
| 303 mensual | del 1 al 30 del mes siguiente |
| 390 resumen anual | del 1 al 30 de enero |
| 347 operaciones con terceros | del 1 al 28 de febrero |

---

## 🛠️ Tecnología

| Componente | Detalle |
|---|---|
| **Frontend** | HTML5 + CSS3 + JavaScript (Vanilla ES6+) |
| **Estilos** | CSS autocontenido, sin dependencias externas |
| **Almacenamiento** | `localStorage` del navegador (sin servidor) |
| **Offline** | Service Worker con caché del *app shell* |
| **QR** | generador propio sin dependencias |
| **SHA-256** | implementación propia en el módulo Fiscal (funciona sin HTTPS) |
| **PDF** | impresión del navegador con CSS de impresión |
| **Arquitectura** | archivo único, sin proceso de compilación |

---

## 📂 Estructura del proyecto

```
fontapro/
├── index.html      # Aplicación completa (UI + lógica + módulo Fiscal)
├── manifest.json   # Manifiesto PWA
├── sw.js           # Service Worker (modo offline)
├── INICIAR.bat     # Servidor local para Windows
├── README.md
├── LICENSE
└── icons/          # Iconos de la aplicación
```

El módulo Fiscal vive **dentro de `index.html`** como bloque autónomo (`<script id="fontapro-fiscal">`): se actualiza reemplazando ese bloque y no añade archivos ni librerías.

---

## 🔐 Privacidad

FontaPro **no envía datos a ningún servidor**. Toda la información (clientes, avisos, fotos, firmas, facturas y datos fiscales) se guarda **únicamente en el dispositivo del usuario**.

- No hay cuentas de usuario ni registro.
- No hay telemetría ni analítica.
- El módulo Fiscal escribe solo bajo el prefijo `fpfis:` y **no modifica** las claves de avisos, almacén o facturación.
- La verificación de huellas es de **solo lectura**: nunca reescribe el registro Veri\*factu.

> 💡 Usa **Ajustes → Exportar copia** para el respaldo global y **Fiscal → Ajustes → Exportar JSON** para el respaldo fiscal.

---

## ⚠️ Aviso importante

Los cálculos y valores normativos incluidos son **orientativos y editables**. Antes de usarlos en un proyecto real, verifícalos con la **versión vigente** del CTE, del RITE y de la normativa autonómica aplicable.

En materia fiscal:

- **Ningún PDF generado en local es una declaración válida para presentar.** Desde el ejercicio 2023 la AEAT suprimió la predeclaración en papel: el modelo 303 se presenta **solo por vía electrónica** con Cl@ve o certificado, y es la sede quien emite el justificante con código seguro de verificación (CSV).
- La hoja de casillas es una **herramienta de transcripción y comprobación**, no una autoliquidación.
- Los números de casilla, los porcentajes de prorrata y la regularización de bienes de inversión pueden variar con cada Orden anual: **el número de casilla es editable en pantalla** precisamente para eso.
- Las funciones de pago (Bizum, TPV, PayPal, enlaces) y el registro Veri\*factu son **simulaciones de interfaz**: no realizan cobros reales ni constituyen por sí mismas un registro fiscal válido.
- Para operaciones complejas (SII, OSS, prorrata especial, bienes de inversión con segregación) consulta con un asesor fiscal.

---

## 🗺️ Hoja de ruta

- [x] Módulo Fiscal: IVA 303 por casillas, libros registro, 111/115 y 347/390
- [x] Verificación de la cadena Veri\*factu con SHA-256 propio
- [ ] Exportación al formato oficial de libros registro de la AEAT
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