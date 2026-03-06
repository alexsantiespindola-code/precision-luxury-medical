# Guía de Integración con WordPress

## 3 Formas de Usar ARTSTHETIK con WordPress

---

## Opción 1: Tema Personalizado de WordPress (Recomendado)

Esta es la forma más profesional y mantenible.

### Paso 1: Preparar los Archivos

1. Crea una carpeta en tu servidor:
   ```
   wp-content/themes/artsthetik/
   ```

2. Copia todos los archivos del proyecto:
   ```
   wp-content/themes/artsthetik/
   ├── index.php (renombrado de index.html)
   ├── css/
   ├── js/
   ├── images/
   ├── style.css (nuevo)
   ├── functions.php (nuevo)
   └── screenshot.png (opcional)
   ```

### Paso 2: Convertir HTML a PHP

**Abre `index.html` y:**

1. **Renombra a `index.php`**

2. **Reemplaza la sección `<head>` con:**

```php
<?php
/**
 * Template Name: Artsthetik
 * Description: Clínica de Medicina Estética
 */
?>
<!DOCTYPE html>
<html lang="<?php language_attributes(); ?>">
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="ARTSTHETIK - Clínica de Medicina Estética en Puerto Vallarta">
    <title><?php bloginfo('name'); ?> — <?php bloginfo('description'); ?></title>
    
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
    <?php wp_body_open(); ?>
```

3. **Reemplaza el cierre `</body>` con:**

```php
    <?php wp_footer(); ?>
</body>
</html>
```

### Paso 3: Crear style.css

Crea un archivo `style.css` en la raíz del tema:

```css
/*
Theme Name: Artsthetik
Theme URI: https://artsthetik.com
Description: Clínica de Medicina Estética en Puerto Vallarta, México
Version: 1.0.0
Author: ARTSTHETIK
Author URI: https://artsthetik.com
License: GPL v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Text Domain: artsthetik
Domain Path: /languages
*/

/* Importar estilos principales */
@import url('css/styles.css');
@import url('css/responsive.css');

/* Estilos adicionales de WordPress */
body {
    margin: 0;
    padding: 0;
}

.wp-block-image img {
    max-width: 100%;
    height: auto;
}

.wp-block-button__link {
    background-color: #D4758A;
    color: white;
}
```

### Paso 4: Crear functions.php

Crea un archivo `functions.php`:

```php
<?php
/**
 * Artsthetik Theme Functions
 */

// Enqueue styles and scripts
function artsthetik_enqueue_assets() {
    // Enqueue main stylesheet
    wp_enqueue_style('artsthetik-style', get_stylesheet_uri());
    
    // Enqueue custom scripts
    wp_enqueue_script(
        'artsthetik-main',
        get_template_directory_uri() . '/js/main.js',
        array(),
        '1.0.0',
        true
    );
    
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list'));
}
add_action('wp_enqueue_scripts', 'artsthetik_enqueue_assets');

// Register navigation menus
function artsthetik_register_menus() {
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'artsthetik'),
        'footer' => __('Footer Menu', 'artsthetik'),
    ));
}
add_action('init', 'artsthetik_register_menus');

// Custom logo support
function artsthetik_custom_logo() {
    add_theme_support('custom-logo', array(
        'height' => 100,
        'width' => 300,
        'flex-height' => true,
        'flex-width' => true,
    ));
}
add_action('after_setup_theme', 'artsthetik_custom_logo');

// Remove WordPress admin bar for better design
add_filter('show_admin_bar', '__return_false');

// Custom excerpt length
function artsthetik_excerpt_length($length) {
    return 20;
}
add_filter('excerpt_length', 'artsthetik_excerpt_length');

// Sanitize custom options
function artsthetik_sanitize_text($input) {
    return wp_kses_post($input);
}
```

### Paso 5: Activar el Tema

1. Ve a **WordPress Admin → Apariencia → Temas**
2. Busca "Artsthetik"
3. Haz clic en **Activar**

---

## Opción 2: Página Estática en WordPress

Útil si quieres mantener WordPress pero con una página principal personalizada.

### Paso 1: Instalar Plugin

1. Ve a **Plugins → Añadir nuevo**
2. Busca "Code Snippets" o "Custom HTML"
3. Instala y activa

### Paso 2: Crear Página

1. Ve a **Páginas → Añadir nueva**
2. Título: "Inicio"
3. En el editor, haz clic en "Código HTML" (o "Custom HTML")

### Paso 3: Pegar Contenido

Copia todo el contenido de `index.html` (excepto `<html>`, `<head>` y `</html>`) y pégalo en la página.

### Paso 4: Configurar como Página de Inicio

1. Ve a **Configuración → Lectura**
2. Selecciona "Una página estática"
3. Elige la página "Inicio" que creaste

### Paso 5: Agregar CSS y JS

Opción A: Plugin "Simple Custom CSS and JS"
1. Instala el plugin
2. Ve a **Custom CSS and JS**
3. Pega el contenido de `css/styles.css` y `css/responsive.css`
4. Pega el contenido de `js/main.js`

Opción B: Agregar a functions.php del tema actual
```php
function artsthetik_custom_styles() {
    wp_enqueue_style('artsthetik-custom', get_template_directory_uri() . '/css/artsthetik.css');
    wp_enqueue_script('artsthetik-custom', get_template_directory_uri() . '/js/artsthetik.js', array(), '1.0', true);
}
add_action('wp_enqueue_scripts', 'artsthetik_custom_styles');
```

---

## Opción 3: Sitio Estático + Blog en WordPress

La mejor opción para rendimiento y seguridad.

### Estructura

```
www.artsthetik.com/          ← Sitio estático (archivos HTML/CSS/JS)
www.artsthetik.com/blog/     ← WordPress (blog y noticias)
```

### Paso 1: Sitio Principal (HTML Estático)

1. Sube todos los archivos a `public_html/` o `www/`
2. Tu sitio principal será completamente estático

### Paso 2: Blog en Subcarpeta

1. Crea carpeta `public_html/blog/`
2. Instala WordPress en esa carpeta
3. Configura WordPress para que funcione en `/blog/`

### Paso 3: Vincular desde Sitio Principal

En `index.html`, agrega un enlace al blog:

```html
<a href="/blog/" class="btn btn-outline">Leer Blog →</a>
```

### Ventajas

- ✅ Sitio principal ultra rápido (sin base de datos)
- ✅ Blog con todas las funciones de WordPress
- ✅ Mejor SEO
- ✅ Más seguro
- ✅ Fácil de mantener

---

## Configuración de Dominio

### Si usas Opción 1 o 2 (WordPress completo)

1. **Instalar WordPress** en tu hosting
2. **Configurar dominio** en tu registrador
3. **Apuntar DNS** al servidor de hosting
4. **Instalar SSL** (HTTPS)

### Si usas Opción 3 (Sitio estático + blog)

1. **Sitio principal**: Sube archivos HTML a `public_html/`
2. **Blog**: Instala WordPress en `public_html/blog/`
3. **Dominio**: Apunta a `public_html/`

---

## Plugins Recomendados

Si usas WordPress, instala estos plugins:

| Plugin | Función |
|--------|---------|
| **Yoast SEO** | Optimización SEO |
| **Akismet** | Protección contra spam |
| **WP Super Cache** | Caché para velocidad |
| **Wordfence** | Seguridad |
| **Contact Form 7** | Formularios de contacto |
| **WP Mail SMTP** | Emails confiables |
| **Elementor** | Constructor de páginas (opcional) |

---

## Cambios Necesarios para WordPress

### 1. Rutas de Imágenes

**HTML original:**
```html
<img src="images/hero-woman.jpg" alt="...">
```

**WordPress:**
```html
<img src="<?php echo get_template_directory_uri(); ?>/images/hero-woman.jpg" alt="...">
```

### 2. Enlaces Internos

**HTML original:**
```html
<a href="#treatments">Tratamientos</a>
```

**WordPress:**
```html
<a href="<?php echo home_url('/'); ?>#treatments">Tratamientos</a>
```

### 3. Actualizar WhatsApp

En `functions.php`:
```php
function get_whatsapp_link() {
    $phone = '523221234567'; // Cambiar aquí
    $message = urlencode('Hola, me gustaría agendar una consulta en Artsthetik.');
    return "https://wa.me/{$phone}?text={$message}";
}
```

Luego en `index.php`:
```html
<a href="<?php echo get_whatsapp_link(); ?>" target="_blank">
    Contactar por WhatsApp
</a>
```

---

## Checklist de Instalación

- [ ] Crear carpeta del tema
- [ ] Copiar archivos
- [ ] Renombrar `index.html` a `index.php`
- [ ] Crear `style.css`
- [ ] Crear `functions.php`
- [ ] Actualizar rutas de imágenes
- [ ] Actualizar enlaces internos
- [ ] Cambiar número de WhatsApp
- [ ] Activar tema en WordPress
- [ ] Probar en navegador
- [ ] Verificar responsive
- [ ] Configurar HTTPS
- [ ] Hacer backup

---

## Solución de Problemas

### El tema no aparece en WordPress

**Solución:**
1. Verifica que `style.css` esté en la raíz del tema
2. Verifica que tenga el header correcto
3. Limpia caché de WordPress
4. Recarga la página de temas

### Las imágenes no se cargan

**Solución:**
1. Verifica que la carpeta `images/` esté en el tema
2. Usa `get_template_directory_uri()` para las rutas
3. Comprueba permisos de carpeta (755)

### Los estilos no se aplican

**Solución:**
1. Limpia caché (si usas plugin de caché)
2. Verifica que `wp_enqueue_style()` esté en `functions.php`
3. Comprueba que `css/styles.css` exista

### El menú no funciona

**Solución:**
1. Verifica que `wp_enqueue_script()` esté en `functions.php`
2. Comprueba que `js/main.js` se cargue
3. Abre consola (F12) para ver errores

---

## Recursos Útiles

- [WordPress Theme Development](https://developer.wordpress.org/themes/)
- [WordPress Hooks Reference](https://developer.wordpress.org/plugins/hooks/)
- [WordPress Coding Standards](https://developer.wordpress.org/coding-standards/)

---

**Última actualización**: Marzo 2026
**Versión**: 1.0
