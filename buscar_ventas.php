<?php
require 'conexion.php';

header('Content-Type: application/json');

$nombre_producto = $_GET['nombre_producto'] ?? '';
$costo_min = $_GET['costo_min'] ?? 0;
$costo_max = $_GET['costo_max'] ?? 999999;

$sql = "SELECT v.*, p.nombre as producto_nombre FROM ventas v 
        JOIN productos p ON v.producto_id = p.id 
        WHERE p.nombre LIKE '%$nombre_producto%' 
        AND v.total BETWEEN $costo_min AND $costo_max
        ORDER BY v.fecha_venta DESC";

$result = $conn->query($sql);
$ventas = array();
while ($row = $result->fetch_assoc()) {
    $ventas[] = $row;
}

echo json_encode($ventas);
$conn->close();
?>
