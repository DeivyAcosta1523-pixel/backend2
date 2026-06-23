# Sistema de Gestión Académica - Backend

Servidor backend básico construido con Node.js y Express.js como parte del proceso de aprendizaje de tecnologías del lado del servidor.

---

## Proceso de Configuración

### ¿Qué pasos realizaste desde la creación de la carpeta hasta la ejecución del servidor?

1. **Inicializar el proyecto con npm** — Se ejecutó `npm init -y` para generar el archivo `package.json` con valores por defecto.
2. **Instalar Express** — Se ejecutó `npm install express` para descargar el framework y agregarlo como dependencia en `package.json`.
3. **Crear el archivo principal** — Se escribió `app.js` con la configuración del servidor y las rutas solicitadas.
4. **Ejecutar el servidor** — Con `node app.js` se puso en funcionamiento el servidor en el puerto 3000.
5. **Verificar las rutas** — Se probaron los endpoints `/`, `/aprendices` y `/programas` usando `curl` para confirmar que respondían correctamente.

### ¿Qué función cumple el archivo package.json?

Es el archivo de configuración principal del proyecto Node.js. En él se definen:
- **Metadatos** del proyecto (nombre, versión, descripción, autor).
- **Dependencias** necesarias para que la aplicación funcione (como `express`).
- **Scripts** útiles para automatizar tareas (inicio, pruebas, etc.).
- **Punto de entrada** (`"main": "app.js"`) que indica cuál archivo ejecutar.

Sirve como el "manifiesto" del proyecto y permite que cualquier persona pueda reproducir el entorno con solo ejecutar `npm install`.

### ¿Qué ocurre al ejecutar npm install?

Node.js lee el archivo `package.json`, identifica todas las dependencias listadas en `"dependencies"` (y `"devDependencies"`), las descarga desde el registro público de npm y las coloca dentro de la carpeta `node_modules/`. Además, genera un archivo `package-lock.json` que bloquea las versiones exactas instaladas para garantizar reproducibilidad.

---

## Comprensión del Servidor

### ¿Qué significa que el servidor esté "escuchando" en un puerto?

Significa que el servidor tiene un proceso activo que monitorea constantemente ese puerto (3000) esperando peticiones HTTP entrantes. Es como tener una "puerta abierta" en una dirección específica de la computadora: cuando un cliente (navegador, curl, etc.) envía una solicitud a esa puerta, el servidor la captura, la procesa y devuelve una respuesta.

Internamente, el método `app.listen(PORT, callback)` crea un socket de red que se enlaza al puerto indicado y queda a la espera de conexiones TCP.

### ¿Qué sucede internamente cuando accedes a http://localhost:3000/?

1. El navegador realiza una petición HTTP GET hacia `localhost` (127.0.0.1) en el puerto 3000 con la ruta `/`.
2. Express recibe la petición y la pasa por su sistema de enrutamiento.
3. El manejador definido con `app.get('/', ...)` coincide con la ruta solicitada.
4. Express ejecuta la función callback, pasándole los objetos `req` (request) y `res` (response).
5. La función ejecuta `res.send('Bienvenido...')`, lo que genera una respuesta HTTP con código 200 y el texto como cuerpo.
6. Express envía esa respuesta de vuelta al navegador, que la renderiza en pantalla.

---

## Análisis de Rutas

### ¿Qué diferencia existe entre cada ruta creada?

Cada ruta está definida con un **path diferente** (`/`, `/aprendices`, `/programas`) y devuelve un **mensaje distinto** acorde al recurso que representa. El servidor usa el path de la URL para determinar qué lógica ejecutar y qué respuesta enviar. Esto permite organizar la funcionalidad del sistema en secciones lógicas separadas.

### ¿Qué papel cumplen los parámetros request y response?

- **`req` (request):** Contiene toda la información de la petición entrante: URL, método HTTP, cabeceras, parámetros de ruta y query, cuerpo de la solicitud, etc. Es la "entrada" del manejador.
- **`res` (response):** Es el objeto que permite construir y enviar la respuesta al cliente. A través de métodos como `res.send()`, `res.json()`, `res.status()`, etc., se define qué datos, código de estado y cabeceras se devuelven. Es la "salida" del manejador.

Son la interfaz fundamental entre el servidor y el cliente en cualquier aplicación Express.

---

## Reflexión Técnica

### ¿Qué dificultades encontraste?

No se presentaron dificultades significativas. El proceso fue directo: inicializar el proyecto, instalar Express y escribir el código del servidor. La única consideración fue asegurarse de que el puerto 3000 estuviera libre antes de ejecutar el servidor.

### ¿Qué aprendiste que no habías comprendido completamente en la parte teórica?

- La relación concreta entre `npm init`, `package.json` y `node_modules/». En teoría se entiende, pero al ejecutarlo se aprecia cómo un comando (`npm install`) transforma un archivo de configuración en una carpeta con decenas de dependencias reales.
- Cómo Express empareja las rutas con los controladores: no es magia, es un simple matching de strings contra el path de la URL.
- El flujo completo desde que el navegador hace una petición hasta que el servidor responde, pasando por el enrutamiento y el envío de la respuesta.

### ¿Por qué es importante estructurar bien un proyecto desde el inicio?

- **Escalabilidad:** Un proyecto ordenado permite añadir nuevas rutas, controladores y módulos sin desorden.
- **Colaboración:** Otros desarrolladores pueden entender rápidamente la estructura y contribuir sin confusiones.
- **Mantenibilidad:** Cuando surgen errores o hay que hacer cambios, es mucho más fácil localizar archivos y entender el flujo si todo está organizado desde el principio.
- **Buenas prácticas:** Refleja profesionalismo y prepara el proyecto para crecer sin necesidad de reestructuraciones costosas más adelante.

/
![alt text](image.png)

/aprendices
![alt text](image-1.png)

/programas
![alt text](image-2.png)

