let productos = [];
let ventas = [];

document.addEventListener('DOMContentLoaded', function() {
    cargarProductos();
    cargarVentas();
    
    document.getElementById('productoForm').addEventListener('submit', guardarProducto);
    document.getElementById('ventaForm').addEventListener('submit', guardarVenta);
    document.getElementById('buscarForm').addEventListener('submit', buscarVentas);
    
    document.getElementById('cantidad').addEventListener('input', calcularDescuento);
});

async function cargarProductos() {
    try {
        const response = await fetch('productos_crud.php');
        productos = await response.json();
        mostrarProductos();
        actualizarSelectProductos();
    } catch (error) {
        console.error('Error al cargar productos:', error);
    }
}

function mostrarProductos() {
    const tbody = document.getElementById('productosTable');
    tbody.innerHTML = '';
    
    productos.forEach(producto => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>$${parseFloat(producto.precio).toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editarProducto(${producto.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${producto.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function actualizarSelectProductos() {
    const select = document.getElementById('producto');
    select.innerHTML = '<option value="">Seleccione un producto</option>';
    
    productos.forEach(producto => {
        const option = document.createElement('option');
        option.value = producto.id;
        option.textContent = `${producto.nombre} - $${parseFloat(producto.precio).toFixed(2)}`;
        select.appendChild(option);
    });
}

async function guardarProducto(e) {
    e.preventDefault();
    
    const id = document.getElementById('productoId').value;
    const nombre = document.getElementById('nombre').value;
    const precio = document.getElementById('precio').value;
    
    const producto = { nombre, precio };
    
    try {
        const url = id ? `productos_crud.php?id=${id}` : 'productos_crud.php';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(id ? { ...producto, id } : producto)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert(result.message);
            document.getElementById('productoForm').reset();
            document.getElementById('productoId').value = '';
            document.getElementById('btnProducto').innerHTML = '<i class="bi bi-plus-circle"></i> Agregar';
            cargarProductos();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al guardar producto');
    }
}

async function editarProducto(id) {
    try {
        const response = await fetch(`productos_crud.php?id=${id}`);
        const producto = await response.json();
        
        document.getElementById('productoId').value = producto.id;
        document.getElementById('nombre').value = producto.nombre;
        document.getElementById('precio').value = producto.precio;
        document.getElementById('btnProducto').innerHTML = '<i class="bi bi-pencil"></i> Actualizar';
        
        document.getElementById('nombre').focus();
    } catch (error) {
        console.error('Error:', error);
    }
}

async function eliminarProducto(id) {
    if (!confirm('¿Está seguro de eliminar este producto?')) return;
    
    try {
        const response = await fetch(`productos_crud.php?id=${id}`, { method: 'DELETE' });
        const result = await response.json();
        
        if (result.success) {
            alert(result.message);
            cargarProductos();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al eliminar producto');
    }
}

async function cargarVentas() {
    try {
        const response = await fetch('ventas_crud.php');
        ventas = await response.json();
        mostrarVentas();
    } catch (error) {
        console.error('Error al cargar ventas:', error);
    }
}

function mostrarVentas() {
    const tbody = document.getElementById('ventasTable');
    tbody.innerHTML = '';
    
    ventas.forEach(venta => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${venta.id}</td>
            <td>${venta.producto_nombre}</td>
            <td>${venta.cantidad}</td>
            <td>$${parseFloat(venta.precio_unitario).toFixed(2)}</td>
            <td>$${parseFloat(venta.subtotal).toFixed(2)}</td>
            <td>
                ${venta.descuento_porcentaje > 0 ? 
                    `<span class="discount-badge">${venta.descuento_porcentaje}%</span> $${parseFloat(venta.descuento).toFixed(2)}` : 
                    '$0.00'}
            </td>
            <td><strong>$${parseFloat(venta.total).toFixed(2)}</strong></td>
            <td>${new Date(venta.fecha_venta).toLocaleString()}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editarVenta(${venta.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarVenta(${venta.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function calcularDescuento() {
    const cantidad = parseInt(document.getElementById('cantidad').value) || 0;
    const descuentoInfo = document.getElementById('descuentoInfo');
    
    if (cantidad >= 100) {
        descuentoInfo.value = '50% de descuento';
        descuentoInfo.style.backgroundColor = '#d4edda';
        descuentoInfo.style.color = '#155724';
    } else if (cantidad >= 50) {
        descuentoInfo.value = '25% de descuento';
        descuentoInfo.style.backgroundColor = '#fff3cd';
        descuentoInfo.style.color = '#856404';
    } else {
        descuentoInfo.value = 'Sin descuento';
        descuentoInfo.style.backgroundColor = '#f8f9fa';
        descuentoInfo.style.color = '#6c757d';
    }
}

async function guardarVenta(e) {
    e.preventDefault();
    
    const id = document.getElementById('ventaId').value;
    const producto_id = document.getElementById('producto').value;
    const cantidad = document.getElementById('cantidad').value;
    
    if (!producto_id) {
        alert('Seleccione un producto');
        return;
    }
    
    const venta = { producto_id, cantidad };
    
    try {
        const url = id ? `ventas_crud.php?id=${id}` : 'ventas_crud.php';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(id ? { ...venta, id } : venta)
        });
        
        const result = await response.json();
        
        if (result.success) {
            const mensaje = id ? result.message : `${result.message} - Descuento aplicado: ${result.descuento_aplicado}`;
            alert(mensaje);
            document.getElementById('ventaForm').reset();
            document.getElementById('ventaId').value = '';
            document.getElementById('btnVenta').innerHTML = '<i class="bi bi-plus-circle"></i> Vender';
            calcularDescuento();
            cargarVentas();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al registrar venta');
    }
}

async function editarVenta(id) {
    try {
        const response = await fetch(`ventas_crud.php?id=${id}`);
        const venta = await response.json();
        
        document.getElementById('ventaId').value = venta.id;
        document.getElementById('producto').value = venta.producto_id;
        document.getElementById('cantidad').value = venta.cantidad;
        document.getElementById('btnVenta').innerHTML = '<i class="bi bi-pencil"></i> Actualizar';
        
        calcularDescuento();
        document.getElementById('producto').focus();
    } catch (error) {
        console.error('Error:', error);
    }
}

async function eliminarVenta(id) {
    if (!confirm('¿Está seguro de eliminar esta venta?')) return;
    
    try {
        const response = await fetch(`ventas_crud.php?id=${id}`, { method: 'DELETE' });
        const result = await response.json();
        
        if (result.success) {
            alert(result.message);
            cargarVentas();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al eliminar venta');
    }
}

async function buscarVentas(e) {
    e.preventDefault();
    
    const nombre_producto = document.getElementById('buscarNombre').value;
    const costo_min = document.getElementById('costoMin').value;
    const costo_max = document.getElementById('costoMax').value;
    
    try {
        const url = `buscar_ventas.php?nombre_producto=${encodeURIComponent(nombre_producto)}&costo_min=${costo_min}&costo_max=${costo_max}`;
        const response = await fetch(url);
        const ventasFiltradas = await response.json();
        
        mostrarResultadosBusqueda(ventasFiltradas);
    } catch (error) {
        console.error('Error:', error);
        alert('Error al buscar ventas');
    }
}

function mostrarResultadosBusqueda(ventasFiltradas) {
    const tbody = document.getElementById('buscarTable');
    tbody.innerHTML = '';
    
    if (ventasFiltradas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center">No se encontraron resultados</td></tr>';
        return;
    }
    
    ventasFiltradas.forEach(venta => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${venta.id}</td>
            <td>${venta.producto_nombre}</td>
            <td>${venta.cantidad}</td>
            <td>$${parseFloat(venta.precio_unitario).toFixed(2)}</td>
            <td>$${parseFloat(venta.subtotal).toFixed(2)}</td>
            <td>
                ${venta.descuento_porcentaje > 0 ? 
                    `<span class="discount-badge">${venta.descuento_porcentaje}%</span> $${parseFloat(venta.descuento).toFixed(2)}` : 
                    '$0.00'}
            </td>
            <td><strong>$${parseFloat(venta.total).toFixed(2)}</strong></td>
            <td>${new Date(venta.fecha_venta).toLocaleString()}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editarVentaDesdeBusqueda(${venta.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarVentaDesdeBusqueda(${venta.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function editarVentaDesdeBusqueda(id) {
    const buscarTab = document.getElementById('buscar-tab');
    const ventasTab = document.getElementById('ventas-tab');
    
    ventasTab.click();
    
    setTimeout(() => {
        editarVenta(id);
    }, 300);
}

async function eliminarVentaDesdeBusqueda(id) {
    if (!confirm('¿Está seguro de eliminar esta venta?')) return;
    
    try {
        const response = await fetch(`ventas_crud.php?id=${id}`, { method: 'DELETE' });
        const result = await response.json();
        
        if (result.success) {
            alert(result.message);
            buscarVentas(new Event('submit'));
            cargarVentas();
        } else {
            alert(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al eliminar venta');
    }
}
