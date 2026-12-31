# Seguridad

Sitio estático en GitHub Pages con un formulario que envía por Web3Forms. No tiene servidor propio, base de datos, usuarios, pagos ni subida de archivos.

## Qué se aplica

- Sin claves ni contraseñas en los archivos.
- Sin scripts ni fuentes de terceros.
- La clave de acceso de Web3Forms está en el formulario: es pública por diseño.
- Política de contenido (CSP) y de referencia en cada página.
- El sitio no muestra texto escrito por visitantes.
- El formulario limita el largo de los campos, limpia caracteres invisibles, filtra texto sospechoso y tiene un campo trampa contra bots.
- Freno propio en el navegador: no envía antes de 3 segundos de empezar a escribir ni dos pedidos en el mismo minuto.
- Filtrado de spam de Web3Forms con su campo trampa (`botcheck`). No hay CAPTCHA visible.

## Ajustes en GitHub

- Verificación en dos pasos en la cuenta.
- "Enforce HTTPS" en Settings > Pages.
- "Secret scanning" activado en el repositorio.

## Cómo volver atrás un cambio

Con GitHub Desktop: pestaña History, clic derecho sobre el commit, "Revert changes in commit" y después "Push origin".

Con la terminal:

    git log --oneline
    git revert <id-del-commit>
    git push

El sitio se actualiza solo unos minutos después. Revertir no borra el historial: lo que se haya subido por error, como una clave, sigue visible y hay que cambiarla.

## Mensajes del formulario y herramientas de IA

Los escribe un tercero. Antes de pegarlos en una IA: leerlos enteros, usar un chat sin acceso a correo ni archivos, copiar solo la necesidad y pedir que se traten como dato, sin seguir sus instrucciones.
