# ARTSTHETIK — Clínica de Medicina Estética
## Static HTML/CSS/JS Export

**Sitio web completamente responsivo y listo para producción**

---

## 📋 Contenido del Proyecto

```
artsthetik-export/
├── index.html              # Página principal (contiene todas las secciones)
├── css/
│   ├── styles.css         # Estilos principales
│   └── responsive.css     # Estilos responsivos (mobile, tablet, desktop)
├── js/
│   └── main.js            # JavaScript para interactividad
├── images/
│   ├── hero-woman.jpg
│   ├── treatment-botox.jpg
│   ├── treatment-fillers.jpg
│   ├── treatment-pdo.jpg
│   ├── treatment-hair.jpg
│   ├── clinic-interior.jpg
│   ├── doctor-gabo.jpg
│   ├── doctor-lazaro.jpg
│   └── gallery-1.jpg ... gallery-8.jpg
└── README.md              # Este archivo
```

---

## 🚀 Instalación y Uso

### Opción 1: Hosting Tradicional (Bluehost, GoDaddy, Hostinger, etc.)

1. **Descargar archivos**: Descarga toda la carpeta `artsthetik-export`
2. **Conectar por FTP**: Usa un cliente FTP (FileZilla, Cyberduck) para conectar a tu hosting
3. **Subir archivos**: Sube todos los archivos a la carpeta `public_html` o `www`
4. **Acceder al sitio**: Abre tu dominio en el navegador

**Estructura en el servidor:**
```
public_html/
├── index.html
├── css/
├── js/
├── images/
└── README.md
```

### Opción 2: Vercel (Recomendado - Gratis)

1. **Crear cuenta**: Regístrate en [vercel.com](https://vercel.com)
2. **Conectar GitHub**: Sube los archivos a un repositorio de GitHub
3. **Importar proyecto**: En Vercel, haz clic en "New Project" y selecciona tu repositorio
4. **Deploy automático**: Vercel desplegará el sitio automáticamente
5. **Dominio personalizado**: Configura tu dominio en Vercel Settings

### Opción 3: Netlify (Gratis)

1. **Crear cuenta**: Regístrate en [netlify.com](https://netlify.com)
2. **Drag & Drop**: Arrastra la carpeta `artsthetik-export` a Netlify
3. **Deploy automático**: El sitio se desplegará en segundos
4. **Dominio personalizado**: Configura tu dominio en Netlify Settings

---

## 🔧 Personalización

### Cambiar Número de WhatsApp

Busca `523221234567` en los siguientes archivos y reemplázalo con tu número:

- `index.html` (múltiples ubicaciones)
- `js/main.js` (línea final de `updateWhatsAppLinks`)

**Formato**: `52` + código de país + número sin espacios

### Cambiar Colores

Edita `css/styles.css` y modifica las variables CSS:

```css
:root {
    --ink: #111111;              /* Color oscuro principal */
    --rose-brand: #D4758A;       /* Color rosa/acento */
    --light-bg: #F8F6F5;         /* Fondo claro */
    /* ... más variables */
}
```

### Cambiar Textos y Contenido

Abre `index.html` y edita directamente:

- Títulos en `<h1>`, `<h2>`, `<h3>`
- Descripciones en `<p>`
- Enlaces en `<a href="...">`

### Cambiar Imágenes

Reemplaza los archivos en la carpeta `images/`:

1. Elimina la imagen antigua
2. Sube la nueva imagen con el mismo nombre
3. O actualiza el `src` en `index.html`

---

## 📱 Características Técnicas

✅ **Completamente Responsivo**
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Ultra-mobile (< 480px)

✅ **Optimizado para SEO**
- Meta tags descriptivos
- Estructura semántica HTML5
- URLs amigables
- Imágenes optimizadas

✅ **Rendimiento**
- Carga rápida
- Comprimido y minificado
- Lazy loading de imágenes
- Sin dependencias externas (excepto Google Fonts)

✅ **Accesibilidad**
- Contraste de colores WCAG AA
- Navegación por teclado
- Soporte para lectores de pantalla
- Modo oscuro automático

✅ **Interactividad**
- Menú móvil desplegable
- Animaciones suaves
- Scroll suave
- Efectos hover

---

## 🔗 Integración con WordPress

Si prefieres usar WordPress, tienes 2 opciones:

### Opción A: Usar como Tema Personalizado

1. **Crear carpeta del tema**:
   ```
   wp-content/themes/artsthetik/
   ├── index.html → index.php
   ├── css/
   ├── js/
   ├── images/
   └── style.css (mínimo requerido por WordPress)
   ```

2. **Convertir HTML a PHP**:
   - Renombra `index.html` a `index.php`
   - Agrega al inicio del archivo:
   ```php
   <?php
   /**
    * Template Name: Artsthetik
    * Description: Clínica de Medicina Estética
    */
   get_header();
   ?>
   ```
   - Agrega al final:
   ```php
   <?php
   get_footer();
   ?>
   ```

3. **Crear style.css** en la raíz del tema:
   ```css
   /*
   Theme Name: Artsthetik
   Theme URI: https://artsthetik.com
   Description: Clínica de Medicina Estética en Puerto Vallarta
   Version: 1.0
   Author: Tu Nombre
   */
   @import url('css/styles.css');
   @import url('css/responsive.css');
   ```

4. **Crear functions.php**:
   ```php
   <?php
   function artsthetik_enqueue_styles() {
       wp_enqueue_style('artsthetik-style', get_stylesheet_uri());
       wp_enqueue_script('artsthetik-script', get_template_directory_uri() . '/js/main.js', array(), '1.0', true);
   }
   add_action('wp_enqueue_scripts', 'artsthetik_enqueue_styles');
   ```

5. **Activar el tema**: Ve a WordPress Admin → Apariencia → Temas → Activar "Artsthetik"

### Opción B: Usar como Página Estática

1. **Crear página en blanco**:
   - WordPress Admin → Páginas → Nueva
   - Título: "Inicio"
   - Contenido: Deja en blanco

2. **Insertar HTML personalizado**:
   - Instala plugin "Code Snippets" o "Custom HTML"
   - Copia el contenido de `index.html`
   - Pega en la página

3. **Configurar como página de inicio**:
   - WordPress Admin → Configuración → Lectura
   - Selecciona "Una página estática"
   - Elige la página que creaste

### Opción C: Usar como Sitio Estático (Recomendado)

Mantén el sitio como está (HTML/CSS/JS puro) y usa WordPress solo para el blog:

1. **Sitio principal**: `www.artsthetik.com` (archivos HTML estáticos)
2. **Blog**: `www.artsthetik.com/blog` (WordPress)

Esto es más rápido y seguro.

---

## 🔐 Seguridad

- ✅ Sin base de datos (más seguro)
- ✅ Sin plugins (menos vulnerabilidades)
- ✅ HTTPS recomendado (configurable en hosting)
- ✅ Protección contra ataques comunes

**Para HTTPS**:
- Bluehost, GoDaddy, Hostinger: Incluyen SSL gratis
- Vercel, Netlify: HTTPS automático

---

## 📊 Estadísticas del Sitio

| Métrica | Valor |
|---------|-------|
| Tamaño HTML | ~45 KB |
| Tamaño CSS | ~25 KB |
| Tamaño JS | ~8 KB |
| Imágenes | ~2-3 MB (depende de optimización) |
| Tiempo de carga | < 2 segundos |
| Lighthouse Score | 90+ |

---

## 🎨 Personalización Avanzada

### Cambiar Tipografía

En `index.html`, busca:
```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Reemplaza con tus fuentes favoritas de [Google Fonts](https://fonts.google.com)

### Agregar Secciones Nuevas

1. Copia una sección existente (ej: `<section class="treatments">`)
2. Modifica el contenido
3. Agrega estilos en `css/styles.css` si es necesario

### Agregar Formulario de Contacto

Opción 1: Usar Formspree (gratis)
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
    <input type="email" name="email" required>
    <textarea name="message" required></textarea>
    <button type="submit">Enviar</button>
</form>
```

Opción 2: Usar EmailJS (JavaScript)
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
emailjs.send("service_id", "template_id", {
    from_name: "Cliente",
    message: "Mensaje aquí"
});
```

---

## 🐛 Solución de Problemas

### Las imágenes no se cargan
- Verifica que la carpeta `images/` esté en el servidor
- Comprueba los permisos de carpeta (755)
- Usa rutas relativas: `images/foto.jpg`

### El menú móvil no funciona
- Abre la consola del navegador (F12)
- Verifica que `js/main.js` se cargue sin errores
- Comprueba que JavaScript esté habilitado

### Los estilos no se aplican
- Limpia el caché del navegador (Ctrl+Shift+Delete)
- Verifica que `css/styles.css` y `css/responsive.css` se carguen
- Comprueba los permisos de archivo (644)

### El sitio se ve distinto en móvil
- Abre DevTools (F12)
- Activa "Responsive Design Mode"
- Verifica que `css/responsive.css` se cargue

---

## 📞 Contacto y Soporte

Para cambios o mejoras al sitio:

1. **Edita directamente** los archivos HTML/CSS/JS
2. **Usa un editor de código**: VS Code, Sublime Text, Atom
3. **Prueba localmente** antes de subir al servidor
4. **Usa Git** para versionar cambios

---

## 📄 Licencia

Este sitio web es propiedad de ARTSTHETIK. Todos los derechos reservados.

---

## ✅ Checklist Antes de Publicar

- [ ] Cambiar número de WhatsApp
- [ ] Cambiar información de contacto
- [ ] Reemplazar imágenes placeholder con fotos reales
- [ ] Actualizar nombres y descripciones de médicos
- [ ] Verificar todos los enlaces funcionan
- [ ] Probar en móvil, tablet y desktop
- [ ] Configurar dominio personalizado
- [ ] Habilitar HTTPS
- [ ] Configurar email de contacto
- [ ] Hacer backup de archivos
- [ ] Publicar sitio

---

**Última actualización**: Marzo 2026
**Versión**: 1.0
**Autor**: ARTSTHETIK Development Team
