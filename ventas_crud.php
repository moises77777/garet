<?php
require 'conexion.php';

header('Content-Type: application/json');

function calcularDescuento($cantidad) {
    if ($cantidad >= 100) {
        return 50;
    } elseif ($cantidad >= 50) {
        return 25;
    }
    return 0;
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            $id = $_GET['id'];
            $sql = "SELECT v.*, p.nombre as producto_nombre FROM ventas v 
                   JOIN productos p ON v.producto_id = p.id WHERE v.id = $id";
            $result = $conn->query($sql);
            echo json_encode($result->fetch_assoc());
        } else {
            $sql = "SELECT v.*, p.nombre as producto_nombre FROM ventas v 
                   JOIN productos p ON v.producto_id = p.id ORDER BY v.id DESC";
            $result = $conn->query($sql);
            $ventas = array();
            while ($row = $result->fetch_assoc()) {
                $ventas[] = $row;
            }
            echo json_encode($ventas);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $producto_id = $data['producto_id'];
        $cantidad = $data['cantidad'];
        
        $sql = "SELECT precio FROM productos WHERE id = $producto_id";
        $result = $conn->query($sql);
        $producto = $result->fetch_assoc();
        $precio_unitario = $producto['precio'];
        
        $descuento_porcentaje = calcularDescuento($cantidad);
        $subtotal = $cantidad * $precio_unitario;
        $descuento = $subtotal * ($descuento_porcentaje / 100);
        $total = $subtotal - $descuento;
        
        $sql = "INSERT INTO ventas (producto_id, cantidad, precio_unitario, descuento_porcentaje, 
                subtotal, descuento, total) VALUES ($producto_id, $cantidad, $precio_unitario, 
                $descuento_porcentaje, $subtotal, $descuento, $total)";
        
        if ($conn->query($sql)) {
            echo json_encode([
                'success' => true, 
                'message' => 'Venta registrada',
                'descuento_aplicado' => $descuento_porcentaje . '%'
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al registrar venta']);
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $id = $data['id'];
        $producto_id = $data['producto_id'];
        $cantidad = $data['cantidad'];
        
        $sql = "SELECT precio FROM productos WHERE id = $producto_id";
        $result = $conn->query($sql);
        $producto = $result->fetch_assoc();
        $precio_unitario = $producto['precio'];
        
        $descuento_porcentaje = calcularDescuento($cantidad);
        $subtotal = $cantidad * $precio_unitario;
        $descuento = $subtotal * ($descuento_porcentaje / 100);
        $total = $subtotal - $descuento;
        
        $sql = "UPDATE ventas SET producto_id=$producto_id, cantidad=$cantidad, precio_unitario=$precio_unitario, 
                descuento_porcentaje=$descuento_porcentaje, subtotal=$subtotal, descuento=$descuento, total=$total 
                WHERE id=$id";
        
        if ($conn->query($sql)) {
            echo json_encode(['success' => true, 'message' => 'Venta actualizada']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar venta']);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        $sql = "DELETE FROM ventas WHERE id=$id";
        if ($conn->query($sql)) {
            echo json_encode(['success' => true, 'message' => 'Venta eliminada']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar venta']);
        }
        break;
}

$conn->close();
?>
