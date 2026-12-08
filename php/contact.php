<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

function respond(int $status, bool $success, string $message): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

// Answer CORS preflight requests (sent by browsers for JSON posts from another origin)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed');
}

// Load environment variables
$env = parse_ini_file(__DIR__ . '/.env');
if ($env === false || empty($env['SMTP_USERNAME']) || empty($env['SMTP_PASSWORD'])) {
    error_log('contact.php: missing or incomplete .env');
    respond(500, false, 'Our message service is unavailable right now. Please email info@jaramarket.com.');
}

// Get form data
$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    respond(400, false, 'Invalid request.');
}

// Which form sent this: the Contact page (default) or the Support page
$type = ($data['type'] ?? 'contact') === 'support' ? 'support' : 'contact';

// Field => [label, max length, required]
$fields = [
    'name'    => ['Name', 100, true],
    'email'   => ['Email', 254, true],
    'subject' => ['Subject', 150, true],
    'message' => ['Message', 5000, true],
];
if ($type === 'support') {
    $fields = [
        'name'    => $fields['name'],
        'email'   => $fields['email'],
        'topic'   => ['Topic', 60, true],
        'order'   => ['Order number', 60, false],
        'subject' => $fields['subject'],
        'message' => $fields['message'],
    ];
}

// Validate required fields and lengths
$clean = [];
foreach ($fields as $field => [$label, $max, $required]) {
    $value = isset($data[$field]) && is_string($data[$field]) ? trim($data[$field]) : '';
    if ($value === '' && $required) {
        respond(400, false, 'Please fill in the ' . strtolower($label) . ' field.');
    }
    if (mb_strlen($value) > $max) {
        respond(400, false, "The " . strtolower($label) . " field is too long (maximum $max characters).");
    }
    // Only the message may span several lines; the rest can end up in email headers
    if ($field !== 'message') {
        $value = preg_replace('/[\r\n]+/', ' ', $value);
    }
    $clean[$field] = $value;
}

if (!filter_var($clean['email'], FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'Please enter a valid email address.');
}

if ($type === 'support') {
    $recipient = $env['SUPPORT_EMAIL'] ?? 'support@jaramarket.com.ng';
    $heading   = 'New Support Request';
    $subject   = "Support Request [{$clean['topic']}]: {$clean['subject']}";
} else {
    $recipient = $env['RECIPIENT_EMAIL'] ?? 'info@jaramarket.com';
    $heading   = 'New Contact Form Submission';
    $subject   = 'Contact Form Submission: ' . $clean['subject'];
}

// Build the email body: one line per filled-in field, message last
$htmlRows = '';
$textRows = '';
foreach ($fields as $field => [$label]) {
    if ($field === 'message' || $clean[$field] === '') {
        continue;
    }
    $htmlRows .= '<p><strong>' . $label . ':</strong> ' . htmlspecialchars($clean[$field], ENT_QUOTES | ENT_HTML5, 'UTF-8') . "</p>\n";
    $textRows .= "$label: {$clean[$field]}\n";
}
$htmlMessage = nl2br(htmlspecialchars($clean['message'], ENT_QUOTES | ENT_HTML5, 'UTF-8'));

$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = $env['SMTP_HOST'] ?? 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = $env['SMTP_USERNAME'];
    $mail->Password   = $env['SMTP_PASSWORD'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = (int) ($env['SMTP_PORT'] ?? 587);
    $mail->CharSet    = 'UTF-8';

    // Set MAIL_DEBUG=1 in .env to write the SMTP conversation to the PHP error log
    if (!empty($env['MAIL_DEBUG'])) {
        $mail->SMTPDebug   = 2;
        $mail->Debugoutput = 'error_log';
    }

    // Send from our own mailbox; replies go to the visitor
    $mail->setFrom($env['SMTP_USERNAME'], 'JaraMarket Website');
    $mail->addReplyTo($clean['email'], $clean['name']);
    $mail->addAddress($recipient);

    // Content
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = "<h2>$heading</h2>\n$htmlRows<p><strong>Message:</strong><br>$htmlMessage</p>";
    $mail->AltBody = "$heading:\n\n{$textRows}\nMessage:\n{$clean['message']}";

    $mail->send();
    error_log("contact.php: $type message accepted by " . $mail->Host . ' for ' . implode(', ', array_keys($mail->getAllRecipientAddresses())) . ', Message-ID ' . $mail->getLastMessageID());
    respond(200, true, 'Message sent successfully');
} catch (Exception $e) {
    // Keep mail server details in the server log, not in the visitor's browser
    error_log('contact.php: mail failed: ' . $mail->ErrorInfo);
    respond(500, false, 'Your message could not be sent right now. Please try again later or email info@jaramarket.com.');
}
