WEBSHOP CHAIR - TIENDA DE SILLAS

DESCRIPCIÓN DEL PROYECTO

Este proyecto fue desarrollado como parte del curso de Angular – Módulo 1.
La aplicación fue creada utilizando Angular CLI, respetando la estructura
estándar del framework Angular.

El objetivo principal del proyecto es comprender el funcionamiento básico
de Angular y su evolución hacia el uso de servicios y pipes, manteniendo
una estructura clara y ordenada.

El proyecto representa una tienda simple de sillas con un catálogo de
productos y un carrito básico, conservando un diseño visual completo
con header y footer.


TAREAS:

El proyecto cumple con las consignas de dos trabajos prácticos del curso.

TRABAJO PRÁCTICO 1 – MÓDULO 1 – UNIDAD 1: CONOCIENDO ANGULAR

- Creación de un proyecto Angular utilizando Angular CLI.
- Comprensión de la estructura básica del framework.
- Uso de componentes y vistas.
- Uso de interpolación para mostrar datos en la plantilla.
- Uso de la carpeta assets para recursos externos.

TRABAJO PRÁCTICO 2 – MÓDULO 1 – UNIDAD 3: ANGULAR INTERMEDIO – SERVICIOS Y PIPES

- Implementación de servicios para centralizar la lógica de datos.
- Uso de inyección de dependencias tradicional.
- Uso de pipes estándar como currency y date.
- Creación de un pipe personalizado llamado descuento.
- Uso de directivas estructurales como ngIf y ngFor.


FUNCIONALIDADES PRINCIPALES

- Visualización de un catálogo de productos.
- Agregado de productos al carrito.
- Visualización de los productos agregados al carrito.
- Eliminación de productos del carrito.
- Aplicación de pipes para el formateo de precios.
- Aplicación de descuentos mediante un pipe personalizado.

El carrito se maneja de forma simple en memoria, sin persistencia ni lógica
compleja, ya que el objetivo del proyecto es académico.


ESTRUCTURA DEL PROYECTO

src
 └─ app
    ├─ pages
    │  ├─ home (catálogo de productos)
    │  └─ carrito (vista del carrito)
    ├─ services (servicios de productos y carrito)
    ├─ pipes (pipe personalizado de descuento)
    ├─ interfaces (interfaces de datos)
    ├─ shared (header y footer)
    └─ app.component (componente principal)

assets
 ├─ data (archivo JSON de productos)
 └─ imagenes (imágenes del proyecto)

styles.css (estilos globales)


INSTALACIÓN Y EJECUCIÓN

1. Clonar el repositorio
git clone URL_DEL_REPOSITORIO
cd webshop-chair

2. Instalar dependencias
npm install

3. Ejecutar la aplicación
ng serve

4. Abrir en el navegador
http://localhost:4200


AUTOR

Nombre: Gonzalo Vidal
Curso: Angular – Módulo 1
Unidades: Unidad 1 y Unidad 3


OBSERVACIONES

Este proyecto fue desarrollado con fines educativos.
No se utilizaron patrones avanzados ni librerías externas,
respetando las consignas académicas del curso.
