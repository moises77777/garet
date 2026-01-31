<?php
require 'conexion.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            $id = $_GET['id'];
            $sql = "SELECT * FROM productos WHERE id = $id";
            $result = $conn->query($sql);
            echo json_encode($result->fetch_assoc());
        } else {
            $sql = "SELECT * FROM productos ORDER BY id DESC";
            $result = $conn->query($sql);
            $productos = array();
            while ($row = $result->fetch_assoc()) {
                $productos[] = $row;
            }
            echo json_encode($productos);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $nombre = $data['nombre'];
        $precio = $data['precio'];
        
        $sql = "INSERT INTO productos (nombre, precio) VALUES ('$nombre', $precio)";
        if ($conn->query($sql)) {
            echo json_encode(['success' => true, 'message' => 'Producto creado']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear producto']);
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $id = $data['id'];
        $nombre = $data['nombre'];
        $precio = $data['precio'];
        
        $sql = "UPDATE productos SET nombre='$nombre', precio=$precio WHERE id=$id";
        if ($conn->query($sql)) {
            echo json_encode(['success' => true, 'message' => 'Producto actualizado']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar producto']);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        $sql = "DELETE FROM productos WHERE id=$id";
        if ($conn->query($sql)) {
            echo json_encode(['success' => true, 'message' => 'Producto eliminado']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar producto']);
        }
        break;
}

$conn->close();
?>
