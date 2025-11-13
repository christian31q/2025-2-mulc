<?php
include_once "../conexion.php";

$data = json_decode(file_get_contents("php://input"));
$correo = $data->correo;
$password = $data->password;

$query = "SELECT * FROM usuario WHERE correo='$correo'";
$result = $conn->query($query);
if ($result->num_rows > 0) {
    $data = $result->fetch_assoc();
    if (password_verify($password, $data['password'])) {
        session_start();
        $_SESSION["token"] = true;
        $_SESSION["user_id"] = $data['id'];
        $_SESSION["user_name"] = $data['nombre'];
        echo json_encode(["status" => "success", "message" => "Inicio de sesión exitoso."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Contraseña incorrecta."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Usuario no encontrado."]);
}
?>