<?php
$host = "localhost";
$port = "3308";
$user = "root";
$password = "";
$db = "tienda";

$conn = new mysqli($host, $user, $password, $db, $port);

if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}
$conn->set_charset("utf8");
?>
