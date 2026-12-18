# Cata Café by Miuriel — Sitio Web Oficial (ES / EN)

Sitio estático bilingüe de alto rendimiento preparado para **GitHub + Netlify** y dominio **`catacafebymiuriel.com.ar`**, sin dependencias ni mantenimiento mensual de servidores.

## Estructura del proyecto

```text
catacafe-web/
├── index.html                  # Portada Español (/)
├── carta/index.html            # Carta Digital Español (/carta/) -> ideal para QR de mesas
├── catering/index.html         # Catering y eventos a cargo de Miuriel (/catering/)
├── catas/index.html            # Catas de café — Próximamente 2027 (/catas/)
├── membresia/index.html        # Membresía — Próximamente 2027 (/membresia/)
├── en/index.html               # Portada Inglés (/en/)
├── en/menu/index.html          # Carta Digital Inglés (/en/menu/) -> ideal para QR en inglés
├── en/catering/index.html      # Catering & Events led by Miuriel (/en/catering/)
├── en/tastings/index.html      # Coffee Tastings — Coming Soon 2027 (/en/tastings/)
├── en/membership/index.html    # Membership — Coming Soon 2027 (/en/membership/)
├── 404.html                    # Página de error bilingüe
├── data/
│   ├── menu.json               # ÚNICO archivo de carta y precios (ES + EN) + interruptor mostrarPrecios
│   └── site.json               # Horarios, aviso de feriados, monto mínimo WiFi 4h y banner de novedades
├── css/styles.css              # Sistema visual editorial (#002744, #1E3F32, #F8F5EE, #EDE6D8)
├── js/app.js                   # Lógica de carta, filtros, FAQs y sincronización con site.json
├── assets/
│   ├── logos/                  # Logos oficiales con fondo transparente + favicon botánico
│   ├── img/                    # Fotografías reales optimizadas y recortadas sin bandas negras
│   └── video/                  # Video real de extracción de espresso
├── netlify.toml                # Cabeceras de seguridad y caché optimizada
├── robots.txt                  # Reglas de indexación
└── sitemap.xml                 # Mapa bilingüe con hreflang para Google Search Console
```

---

## 1. Cómo subir a GitHub y publicar en Netlify (costo $0/mes)

1. **Cuenta principal de Cata Café:** Crear una cuenta gratuita en [GitHub](https://github.com/) y otra en [Netlify](https://www.netlify.com/) usando el **correo oficial de Cata Café** (titularidad 100 % del negocio).
2. **Crear repositorio:** En GitHub, crear un repositorio nuevo (puede ser privado), por ejemplo `catacafe-web`, y subir todo el contenido descomprimido de esta carpeta (que `index.html` quede en la raíz del repositorio).
3. **Conectar Netlify:** En Netlify → *Add new site* → *Import an existing project* → *GitHub* → elegir `catacafe-web` → dejar *Build command* vacío y *Publish directory* en `.` → clic en **Deploy site**.
4. **Acceso para Alan, Miuriel e Iván (sin pagar usuarios en Netlify):** En GitHub → *Settings* → *Collaborators* → agregar las cuentas gratuitas personales de cada uno. Cuando cualquiera de los tres edite `data/menu.json` o `data/site.json` desde GitHub (ícono del lápiz → *Commit changes*), Netlify republica la web automáticamente en menos de 30 segundos.
5. **Conectar el dominio `catacafebymiuriel.com.ar`:**
   - Registrar `catacafebymiuriel.com.ar` en [NIC Argentina](https://nic.ar/) a nombre de Cata Café.
   - En Netlify → *Domain management* → *Add custom domain* → escribir `catacafebymiuriel.com.ar`.
   - Configurar los DNS que indica Netlify en NIC Argentina y activar el certificado HTTPS gratuito (Let's Encrypt) desde Netlify.

---

## 2. Cómo administrar la web en el día a día

### Ocultar o mostrar todos los precios al instante
Abrí `data/menu.json` en GitHub y cambiá la primera línea:
- Para **mostrar precios**: `"mostrarPrecios": true,`
- Para **ocultar precios temporalmente**: `"mostrarPrecios": false,`

### Actualizar precios o productos de la carta
Editá `data/menu.json`. Cada producto tiene:
- `nombre_es` / `nombre_en`
- `desc_es` / `desc_en`
- `precio` (número entero sin puntos ni signo `$`, por ejemplo `6800` → se muestra automáticamente como `$ 6.800` en ambos idiomas)

### Actualizar horarios, monto de WiFi 4 horas o publicar un aviso de novedad/feriado
Editá `data/site.json`:
- `horarios`: modificá las franjas horarias.
- `wifi.consumoMinimo4h`: cambiá `13500` por el nuevo valor (se actualiza solo en español e inglés).
- `avisoEspecial`: para mostrar una franja discreta arriba de toda la web (por ejemplo, *"Este lunes feriado abrimos de 9 a 14 hs"*), cambiá `"activo": true` y completá `es` y `en`. Para quitarlo, volvé a `"activo": false`.

### Reemplazar o sumar fotografías nuevas
Solo reemplazá el archivo en `assets/img/` conservando el mismo nombre (recomendado formato `.jpg` optimizado, ancho máximo 1400 px):
- Portada principal: `assets/img/hero-tarta-merengue.jpg`
- Foto del equipo: `assets/img/equipo-cata.jpg`
- Fachada del local: `assets/img/fachada-local.jpg`
- Barra Gaggia (cuando la repitas sin repasadores): `assets/img/barra-gaggia.jpg`
- Cafés calientes (Cat. 6 pendiente): podés guardar la foto como `assets/img/cafe-caliente.jpg` y sumar un cuarto mosaico o reemplazar `assets/img/cafe-iced-latte.jpg`.

---

## 3. Recomendación para los QR de las mesas

Cuando el dominio esté activo, reemplazá los QR que hoy apuntan a Canva por:
- **QR Español:** `https://catacafebymiuriel.com.ar/carta/`
- **QR Inglés:** `https://catacafebymiuriel.com.ar/en/menu/`
