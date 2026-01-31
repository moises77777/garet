<?php
require 'conexion.php';

echo "<h2>Prueba de Conexión</h2>";

if ($conn->connect_error) {
    echo "<p style='color: red;'>Error de conexión: " . $conn->connect_error . "</p>";
} else {
    echo "<p style='color: green;'>Conexión exitosa</p>";
    
    // Verificar si la base de datos existe
    $result = $conn->query("SHOW DATABASES LIKE 'tienda'");
    if ($result->num_rows > 0) {
        echo "<p style='color: green;'>Base de datos 'tienda' encontrada</p>";
        
        // Verificar si la tabla productos existe
        $result = $conn->query("SHOW TABLES LIKE 'productos'");
        if ($result->num_rows > 0) {
            echo "<p style='color: green;'>Tabla 'productos' encontrada</p>";
            
            // Contar productos
            $result = $conn->query("SELECT COUNT(*) as total FROM productos");
            $row = $result->fetch_assoc();
            echo "<p>Total de platillos: " . $row['total'] . "</p>";
            
            // Mostrar primeros 5 productos
            $result = $conn->query("SELECT * FROM productos LIMIT 5");
            echo "<h3>Primeros platillos:</h3>";
            echo "<table border='1'>";
            echo "<tr><th>ID</th><th>Nombre</th><th>Precio</th></tr>";
            while ($row = $result->fetch_assoc()) {
                echo "<tr><td>" . $row['id'] . "</td><td>" . $row['nombre'] . "</td><td>$" . $row['precio'] . "</td></tr>";
            }
            echo "</table>";
        } else {
            echo "<p style='color: red;'>Tabla 'productos' NO encontrada</p>";
        }
    } else {
        echo "<p style='color: red;'>Base de datos 'tienda' NO encontrada</p>";
    }
}

$conn->close();
?>
