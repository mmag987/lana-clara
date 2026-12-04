# Lana Clara · landing de la guía

Sitio estático en HTML, CSS y JavaScript. No necesita dependencias ni proceso de compilación. La página principal es `index.html`; el catálogo vive en `guias/` y los recursos en `assets/`.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio: `index.html`, `guias/`, `assets/`, `privacidad.html`, `robots.txt` y `sitemap.xml`.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/ (root)`, y guarda.
5. Espera a que Pages publique el sitio. Si usas dominio propio, configúralo en Pages y reemplaza `https://lanaclara.mx` en los metadatos, `robots.txt` y `sitemap.xml` por el dominio real.

## Publicar en Netlify

- Para publicar manualmente, arrastra esta carpeta al área de deploy de Netlify.
- Para conectar un repositorio, usa `outputs/lana-clara` como **Publish directory** si el repo contiene más cosas. Deja vacío el comando de build.
- Después del deploy, puedes configurar un dominio propio en **Domain management**. Actualiza entonces las URLs canónicas y de Open Graph en `index.html` y `guias/index.html`, además de `robots.txt` y `sitemap.xml`.

## Conectar el formulario gratis con Formspree

1. Crea un formulario en [Formspree](https://formspree.io/) y confirma el correo de destino.
2. Copia el endpoint que se ve como `https://formspree.io/f/xxxxxxxx`.
3. Abre `assets/js/main.js` y sustituye `REEMPLAZA_ID` en `FORM_ENDPOINT` por el identificador real. Ejemplo:

   ```js
   const FORM_ENDPOINT = "https://formspree.io/f/abcdnopq";
   ```

4. Publica de nuevo y haz un envío de prueba. Formspree debe recibir `name`, `email` y `consentimiento`; al responder correctamente, la página muestra el botón para descargar el PDF.

Si no configuras el endpoint, el formulario explica que falta conectarlo y no finge haber recibido los datos. Para usar Brevo o MailerLite habría que adaptar el envío en `assets/js/main.js` a su endpoint y método de integración.

## Antes de publicar

- **Aviso de privacidad:** abre `privacidad.html` y sustituye los campos entre corchetes por el nombre o razón social del responsable, su domicilio completo en México y un correo de privacidad que sí funcione. Verifica que las finalidades y la operación real del formulario coincidan. El aviso está marcado como incompleto hasta que completes esos datos.
- **Dominio y redes:** confirma que `lanaclara.mx` sea el dominio que vas a usar y que `@lanaclara.mx` apunte a la cuenta correcta. Cambia las URLs si hace falta.
- **Formulario:** completa el endpoint real antes de anunciar la landing. Los datos se envían a Formspree; revisa la configuración de privacidad y retención de ese proveedor.
- **PDF:** el recurso `assets/guia-10mil.pdf` ya está incluido y es el que se entrega después del envío.
- **Guías adicionales:** `guias/sal-de-deudas-90-dias/` y `guias/primera-inversion-1000/` comparten el endpoint de Formspree y entregan su PDF correspondiente desde `assets/`.
- **Guía de inversión:** incluye cifras de referencia con fecha de consulta. Las tasas, mínimos, comisiones, límites y requisitos están marcados `[VERIFICAR]` cuando pueden cambiar; revisa siempre la fuente oficial. El ejemplo de rendimiento compuesto es hipotético, no es una tasa vigente ni una promesa.
- **Guía de primer sueldo:** `guias/primer-sueldo/` comparte el endpoint de Formspree y entrega `assets/primer-sueldo.pdf`. El presupuesto de $12,000 es un ejemplo ficticio para explicar la regla 50/30/20, no una cifra salarial de referencia.
- **Guía de tarjeta:** `guias/tarjeta-a-tu-favor/` comparte el endpoint de Formspree y entrega `assets/tarjeta-a-tu-favor.pdf`. El ejemplo en pesos es hipotético; tasas, anualidades, comisiones y reglas de Buró/Meses Sin Intereses se deben verificar en fuentes oficiales.
- **Guía fiscal:** `guias/declaracion-anual-sat/` comparte el endpoint de Formspree y entrega `assets/declaracion-anual-sat.pdf`. Límites, requisitos, fechas y facilidades llevan `[VERIFICAR]`; confirma cada ejercicio en el SAT o con un contador.
- Las fuentes imprimibles están en `guias/sal-de-deudas-90-dias/`, `guias/primera-inversion-1000/`, `guias/primer-sueldo/`, `guias/declaracion-anual-sat/` y `guias/tarjeta-a-tu-favor/`; cada carpeta incluye su HTML y CSS. Para regenerar PDFs en un entorno con WeasyPrint:

```sh
weasyprint guias/sal-de-deudas-90-dias/guia-imprimible.html assets/sal-de-deudas-90-dias.pdf
weasyprint guias/primera-inversion-1000/guia-imprimible.html assets/primera-inversion-1000.pdf
weasyprint guias/primer-sueldo/guia-imprimible.html assets/primer-sueldo.pdf
weasyprint guias/declaracion-anual-sat/guia-imprimible.html assets/declaracion-anual-sat.pdf
weasyprint guias/tarjeta-a-tu-favor/guia-imprimible.html assets/tarjeta-a-tu-favor.pdf
```

## Estructura

```text
.
├── index.html
├── privacidad.html
├── guias/
│   ├── index.html
│   ├── sal-de-deudas-90-dias/
│   │   ├── index.html
│   │   ├── guia-imprimible.html
│   │   └── guia-print.css
│   ├── primera-inversion-1000/
│   │   ├── index.html
│   │   ├── guia-imprimible.html
│   │   └── guia-print.css
│   ├── primer-sueldo/
│   │   ├── index.html
│   │   ├── guia-imprimible.html
│   │   └── guia-print.css
│   ├── declaracion-anual-sat/
│   └── tarjeta-a-tu-favor/
│       ├── index.html
│       ├── guia-imprimible.html
│       └── guia-print.css
├── assets/
│   ├── favicon.svg
│   ├── guia-10mil.pdf
│   ├── guia-preview.svg
│   ├── sal-de-deudas-90-dias.pdf
│   ├── primera-inversion-1000.pdf
│   ├── primera-inversion-preview.svg
│   ├── og-primera-inversion.png
│   ├── primera-inversion.css
│   ├── primer-sueldo.pdf
│   ├── primer-sueldo-preview.svg
│   ├── og-primer-sueldo.png
│   ├── primer-sueldo.css
│   ├── tarjeta-a-tu-favor.pdf
│   ├── tarjeta-a-tu-favor-preview.svg
│   ├── og-tarjeta-a-tu-favor.png
│   ├── tarjeta-a-tu-favor.css
│   ├── declaracion-anual-sat.pdf
│   ├── declaracion-anual-preview.svg
│   ├── og-declaracion-anual.png
│   ├── declaracion-anual.css
│   ├── fonts/
│   │   ├── montserrat-regular.ttf
│   │   ├── montserrat-black.ttf
│   │   └── OFL.txt
│   ├── sal-de-deudas-preview.svg
│   ├── og-sal-de-deudas.png
│   ├── sal-de-deudas.css
│   ├── og-lana-clara.png
│   ├── styles.css
│   └── js/
│       └── main.js
├── robots.txt
└── sitemap.xml
```

Para agregar otra guía, crea una landing como `guias/nombre-de-guia/index.html`, añade su tarjeta a `guias/index.html` y guarda su PDF en `assets/` o en la carpeta de esa guía. Mantén rutas relativas para que funcione en GitHub Pages y Netlify.
