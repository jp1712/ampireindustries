<?php
header('Content-Type: application/json; charset=utf-8');

$receiving_email_address = 'ampireindustries@gmail.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['message' => 'Method not allowed.']);
  exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$message = trim($_POST['message'] ?? '');
$subject = trim($_POST['subject'] ?? 'Website enquiry from Ampire Industries');

if ($name === '' || $email === '' || $message === '') {
  http_response_code(400);
  echo json_encode(['message' => 'Please fill in your name, email, and message.']);
  exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['message' => 'Please enter a valid email address.']);
  exit;
}

$body = "Name: {$name}\n";
$body .= "Email: {$email}\n";
if ($phone !== '') {
  $body .= "Phone: {$phone}\n";
}
$body .= "\nMessage:\n{$message}\n";

$headers = [
  'From: ' . $name . ' <' . $email . '>',
  'Reply-To: ' . $email,
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: PHP/' . phpversion()
];

$sent = mail($receiving_email_address, $subject, $body, implode("\r\n", $headers));

if ($sent) {
  echo json_encode(['message' => 'Your message has been sent. Thank you!']);
  exit;
}

http_response_code(500);
echo json_encode(['message' => 'Submission failed. Please email us directly at ampireindustries@gmail.com']);
?>
