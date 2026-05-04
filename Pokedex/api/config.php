<?php
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = ""; 
$db   = "pokedex_tarea"; // Verifica que se llame así en phpMyAdmin

$conexion = mysqli_connect($host, $user, $pass, $db);

if (!$conexion) {
    die(json_encode(["error" => "Error de conexión: " . mysqli_connect_error()]));
}
?>