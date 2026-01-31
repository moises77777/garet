# Sistema de Gestión de Restaurante

Un sistema completo para la gestión de platillos y ventas con descuentos automáticos.

## Características

### 🍔 Gestión de Platillos
- CRUD completo (Crear, Leer, Actualizar, Eliminar)
- Campos: Nombre y Precio
- Validación de datos

### 🛒 Sistema de Ventas
- Selección de platillos desde menú
- Descuentos automáticos:
  - **50+ unidades**: 25% de descuento
  - **100+ unidades**: 50% de descuento
- Cálculo automático de subtotal, descuento y total

### 🔍 Búsqueda Avanzada
- Buscar ventas por nombre de platillo
- Filtrar por rango de costos (mínimo y máximo)
- CRUD de ventas desde la búsqueda

## Instalación

### Requisitos
- XAMPP (Apache + MySQL + PHP)
- Navegador web moderno

### Pasos de Instalación

1. **Iniciar XAMPP**
   - Inicia Apache y MySQL desde el panel de XAMPP

2. **Crear Base de Datos**
   - Abre phpMyAdmin (http://localhost/phpmyadmin)
   - Importa el archivo `database.sql`

3. **Colocar Archivos**
   - Copia todos los archivos a la carpeta `htdocs/tienda` de XAMPP

4. **Acceder al Sistema**
   - Abre tu navegador y ve a: `http://localhost/tienda`

## Estructura de Archivos

```
├── index.html          # Interfaz principal
├── conexion.php        # Conexión a MySQL
├── productos_crud.php  # API CRUD de productos
├── ventas_crud.php     # API CRUD de ventas
├── buscar_ventas.php   # Búsqueda de ventas
├── script.js          # Lógica JavaScript
├── database.sql       # Estructura de la base de datos
└── README.md          # Este archivo
```

## Uso del Sistema

### Gestión de Platillos
1. Ve a la pestaña "Comida"
2. Agrega nuevos platillos con nombre y precio
3. Edita o elimina platillos existentes

### Registro de Ventas
1. Ve a la pestaña "Ventas"
2. Selecciona un platillo del menú
3. Ingresa la cantidad
4. El sistema aplica descuentos automáticamente
5. Confirma la venta

### Búsqueda de Ventas
1. Ve a la pestaña "Buscar Ventas"
2. Ingresa el nombre del platillo (opcional)
3. Define rango de costos (opcional)
4. Haz clic en "Buscar"
5. Puedes editar o eliminar ventas desde aquí

## Estructura de la Base de Datos

### Tabla: productos
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `nombre` (VARCHAR(100))
- `precio` (DECIMAL(10,2))
- `fecha_creacion` (TIMESTAMP)

### Tabla: ventas
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `producto_id` (INT, FOREIGN KEY)
- `cantidad` (INT)
- `precio_unitario` (DECIMAL(10,2))
- `descuento_porcentaje` (DECIMAL(5,2))
- `subtotal` (DECIMAL(10,2))
- `descuento` (DECIMAL(10,2))
- `total` (DECIMAL(10,2))
- `fecha_venta` (TIMESTAMP)

## Tecnologías Utilizadas

- **Frontend**: HTML5, Bootstrap 5, JavaScript
- **Backend**: PHP 8+
- **Base de Datos**: MySQL
- **Estilos**: Bootstrap Icons
- **APIs**: RESTful con JSON

## Notas Importantes

- El sistema requiere que XAMPP esté funcionando correctamente
- Asegúrate de que los servicios de Apache y MySQL estén activos
- La base de datos se llama "tienda" por defecto
- Las credenciales de MySQL son las de XAMPP (root/sin contraseña)

## Soporte

Si encuentras algún problema:
1. Verifica que XAMPP esté funcionando
2. Confirma que la base de datos se importó correctamente
3. Revisa los permisos de los archivos
4. Verifica la configuración de Apache
