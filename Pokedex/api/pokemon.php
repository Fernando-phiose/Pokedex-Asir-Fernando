<?php
include 'config.php';

// Recoger datos del navegador
$nombre = isset($_GET['nombre']) ? mysqli_real_escape_string($conexion, $_GET['nombre']) : '';
$tipoEspanol = isset($_GET['tipo']) ? $_GET['tipo'] : 'Todos';
$legendario = isset($_GET['legendario']) ? $_GET['legendario'] : '';

// Diccionario de traducción
$traducciones = [
    'Acero' => 'Steel', 'Agua' => 'Water', 'Bicho' => 'Bug', 'Dragón' => 'Dragon',
    'Eléctrico' => 'Electric', 'Hada' => 'Fairy', 'Lucha' => 'Fighting', 
    'Fuego' => 'Fire', 'Volador' => 'Flying', 'Fantasma' => 'Ghost', 
    'Planta' => 'Grass', 'Tierra' => 'Ground', 'Hielo' => 'Ice', 
    'Normal' => 'Normal', 'Veneno' => 'Poison', 'Psíquico' => 'Psychic', 
    'Roca' => 'Rock', 'Siniestro' => 'Dark'
];

$tipoIngles = isset($traducciones[$tipoEspanol]) ? $traducciones[$tipoEspanol] : 'Todos';

// Construcción de la consulta
$sql = "SELECT * FROM pokemon WHERE name LIKE '%$nombre%'";

if ($tipoIngles != 'Todos') {
    $sql .= " AND (type1 = '$tipoIngles' OR type2 = '$tipoIngles')";
}

if ($legendario !== '') {
    $sql .= " AND is_legendary = $legendario";
}

$resultado = mysqli_query($conexion, $sql);
$pokemons = [];

while ($fila = mysqli_fetch_assoc($resultado)) {
    $pokemons[] = $fila;
}

echo json_encode($pokemons);
?>