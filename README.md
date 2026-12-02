# La Taza Bonita

## Descripción

La Taza Bonita es una aplicación móvil de cafetería desarrollada
con Ionic y Angular como trabajo práctico de Programación VI.

La aplicación permite consultar un menú de productos, filtrar
por categorías, seleccionar cantidades, realizar una simulación
de pedido y consultar las sucursales con sus horarios de atención.

## Desarrollado por

Leticia Caje

## Tecnologías utilizadas

- Ionic Angular 9.0.14
- Angular 22.3.0
- TypeScript
- HTML
- SCSS
- Node.js 24.22.1
- Capacitor 8.6.3
- Git y GitHub

## Funcionalidades

### Menú

- Listado de 12 productos.
- Carga de datos desde un archivo JSON local.
- Filtro por categorías.
- Imágenes y descripción de cada producto.
- Precios expresados en guaraníes.
- Selección de cantidades.
- Indicador de carga y mensaje de error.

### Pedido

- Visualización de los productos seleccionados.
- Aumento y disminución de cantidades.
- Cálculo de subtotales y total.
- Opción para vaciar el pedido.
- Confirmación del pedido mediante una alerta.

### Sucursales

- Listado de tres sucursales.
- Información de ubicación.
- Horarios de atención.
- Información desplegable mediante acordeones.

## Componentes de Ionic utilizados

- ion-segment
- ion-card
- ion-button
- ion-badge
- ion-alert
- ion-accordion
- ion-spinner
- ion-tabs
- ion-item
- ion-label

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/LeticiaCaje/la-taza-bonita.git
```

Ingresar a la carpeta del proyecto:

```bash
cd la-taza-bonita
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
ionic serve
```

## Compilación

Para compilar el proyecto se utiliza:

```bash
npm run build
```

## Fuente de datos

Los productos se encuentran en el archivo:

src/assets/data/menu.json

La ruta del archivo se configura en los environments
de desarrollo y producción.

Se utiliza MenuService para obtener los productos y
PedidoService para gestionar los pedidos.

## Pruebas realizadas

- Carga de los productos.
- Filtro por categorías.
- Selección de cantidades.
- Cálculo del total del pedido.
- Confirmación del pedido.
- Consulta de sucursales y horarios.
- Indicador de carga.
- Manejo de errores.
- Adaptación a pantallas de celulares.

## Capturas de pantalla

### 1. Menú de productos

Listado de productos con imágenes, descripciones y precios.

![Menu](capturas/01-menu.png)

### 2. Filtro por categorías

Visualización de los productos según la categoría seleccionada.

![Filtro](capturas/02-filtro.png)

### 3. Pedido

Productos seleccionados, cantidades, subtotales y total del pedido.

![Pedido](capturas/03-pedido.png)

### 4. Confirmación del pedido

Alerta que permite confirmar o cancelar el pedido.

![Confirmacion](capturas/04-confirmacion.png)

### 5. Pedido confirmado

Mensaje de agradecimiento al finalizar el pedido.

![Pedido confirmado](capturas/05-pedido-confirmado.png)

### 6. Sucursales

Información de las sucursales, ubicaciones y horarios de atención.

![Sucursales](capturas/06-sucursales.png)

## Créditos de imágenes

Las fotografías de los productos fueron obtenidas mediante
búsquedas en Google Imágenes y seleccionadas para ilustrar
el menú de la cafetería.

El proyecto tiene fines educativos y no comerciales.

Las fuentes originales y las licencias de las fotografías
están pendientes de verificación.

## Observaciones

La aplicación fue desarrollada con fines educativos.
Los productos, precios y sucursales son datos de demostración.
La confirmación del pedido es una simulación local.