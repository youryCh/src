<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    echo json_encode(["error" => "Нет данных"]);
    http_response_code(400);
    exit;
}

$to = "SpecializedRepairCenter@yandex.ru";
$subject = "Новая запись на услугу с сайта";

if ($input['messageType'] === 'signup') {
    $message = "На сайте оставлена новая заявка:\n\n" .
               "Услуга: " . ($input['serviceType'] ?? 'Не указана') . "\n" .
               "Адрес: " . ($input['address'] ?? 'Не указан') . "\n" .
               "Имя: " . ($input['name'] ?? 'Не указан') . "\n" .
               "Телефон: " . ($input['phone'] ?? 'Не указан');
} else {
    $message = "На сайте оставлено сообщение:\n\n" .
               "Электронная почта: " . ($input['email'] ?? 'Не указана') . "\n" .
               "Имя: " . ($input['name'] ?? 'Не указан') . "\n" .
               "Сообщение: " . ($input['message'] ?? 'Не указан');
}

$headers = "From: no-reply@" . $_SERVER['HTTP_HOST'] . "\r\n" .
           "Reply-To: no-reply@" . $_SERVER['HTTP_HOST'] . "\r\n" .
           "Content-Type: text/plain; charset=utf-8\r\n" .
           "X-Mailer: PHP/" . phpversion();

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["success" => true]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Ошибка отправки почты сервером"]);
}
?>
