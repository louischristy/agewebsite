<?php
/*
 * Contact form handler for contact.html (runs on Bluehost's PHP).
 *
 * TO ACTIVATE: put the inbox that should receive enquiries in $recipient
 * below, commit and push. Until then the form shows a "not set up yet"
 * message and nothing is sent.
 *
 * Tip: Bluehost delivers best when $from_address is a mailbox on your own
 * domain (e.g. website@yourdomain.com). Create it in cPanel > Email Accounts.
 */
$recipient    = '';                       // e.g. 'info@alliancegreenenergy.ph'
$from_address = '';                       // e.g. 'website@alliancegreenenergy.ph'
$subject      = 'New enquiry from the AGE website';

function back($status) {
    header('Location: contact.html?form=' . $status . '#form-title', true, 303);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') back('error');

// Honeypot: real visitors never fill this hidden field.
if (!empty($_POST['website'])) back('sent');

if ($recipient === '' || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) back('notready');

function field($name, $max = 200) {
    $v = trim((string)($_POST[$name] ?? ''));
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}

$org     = field('organization');
$role    = field('role');
$region  = field('region');
$email   = field('email');
$message = field('message', 5000);

if ($org === '' || $role === '' || $region === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    back('invalid');
}

$body = "Organization: $org\nRole: $role\nRegion: $region\nEmail: $email\n\nMessage:\n$message\n";

$from    = $from_address !== '' ? $from_address : $recipient;
$headers = "From: AGE Website <$from>\r\n"
         . "Reply-To: $email\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

back(mail($recipient, $subject, $body, $headers) ? 'sent' : 'error');
