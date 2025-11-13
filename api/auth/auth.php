<?php
error_reporting(0);
session_start();

if(!isset($_SESSION["token"]) || $_SESSION["user_id"]==null){
    $_SESSION["token"] = false;
    echo json_encode(["token" => $_SESSION["token"]]);
}
else{
    echo json_encode(["token" => $_SESSION["token"], "user_id" => $_SESSION["user_id"], "user_name" => $_SESSION["user_name"]]);
}
?>