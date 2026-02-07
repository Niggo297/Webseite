<?php
// Nur JavaScript zurückgeben, wenn es eine GET-Anfrage ist
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    header('Content-Type: text/javascript; charset=UTF-8');
    echo '
    function setupContactForm() {
        const form = document.getElementById("contactForm");
        if (!form) return;

        if (form.getAttribute("data-initialized") === "true") {
            console.log("Formular wurde bereits in send_mail.php initialisiert, überspringe...");
            return;
        }
        form.setAttribute("data-initialized", "true");

        let statusElement = document.getElementById("formStatus");
        if (!statusElement) {
            statusElement = document.createElement("div");
            statusElement.id = "formStatus";
            statusElement.style.display = "none";
            statusElement.style.marginBottom = "20px";
            statusElement.style.padding = "10px";
            statusElement.style.borderRadius = "4px";
            form.parentNode.insertBefore(statusElement, form);
        }

        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const submitBtn = form.querySelector("button[type=\'submit\']");
            if (submitBtn) submitBtn.disabled = true;

            showStatus("Nachricht wird gesendet... / Message is being sent...", "info");

            fetch(form.action, {
                method: "POST",
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                if (data.includes("erfolgreich") || data.includes("successfully")) {
                    showStatus("Ihre Nachricht wurde erfolgreich gesendet. / Your message has been successfully sent.", "success");
                    form.reset();
                } else {
                    let errorMsg = data;
                    const parser = new DOMParser();
                    const htmlDoc = parser.parseFromString(data, "text/html");
                    const pElement = htmlDoc.querySelector("p");
                    if (pElement) {
                        errorMsg = pElement.textContent;
                    }
                    showStatus(errorMsg || "Ein Fehler ist aufgetreten. / An error occurred.", "error");
                }
                if (submitBtn) submitBtn.disabled = false;
            })
            .catch(error => {
                showStatus("Beim Senden ist ein Fehler aufgetreten. / An error occurred while sending.", "error");
                if (submitBtn) submitBtn.disabled = false;
            });
        });
    }

    function showStatus(message, type) {
        const statusElement = document.getElementById("formStatus");
        if (!statusElement) return;
        statusElement.textContent = message;
        statusElement.style.display = "block";

        if (type === "success") {
            statusElement.style.backgroundColor = "#e8f5e9";
            statusElement.style.color = "#2e7d32";
            statusElement.style.borderLeft = "4px solid #4CAF50";
        } else if (type === "error") {
            statusElement.style.backgroundColor = "#ffebee";
            statusElement.style.color = "#c62828";
            statusElement.style.borderLeft = "4px solid #f44336";
        } else {
            statusElement.style.backgroundColor = "#e3f2fd";
            statusElement.style.color = "#1565c0";
            statusElement.style.borderLeft = "4px solid #2196F3";
        }

        if (type === "success") {
            setTimeout(() => {
                statusElement.style.opacity = "0";
                statusElement.style.transition = "opacity 1s ease";
                setTimeout(() => {
                    statusElement.style.display = "none";
                    statusElement.style.opacity = "1";
                }, 1000);
            }, 5000);
        }
    }

    document.addEventListener("DOMContentLoaded", setupContactForm);
    ';
    exit;
}

// Fehlerberichterstattung deaktivieren
error_reporting(0);
ini_set('display_errors', 0);

// Sicherheitsheader
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Strict-Transport-Security: max-age=31536000; includeSubDomains');
header('Referrer-Policy: strict-origin-when-cross-origin');

session_start();

// Rate Limiting
$rate_limit = 3;
$time_window = 3600;
$ip = filter_var($_SERVER['REMOTE_ADDR'], FILTER_VALIDATE_IP);

if (isset($_SESSION['last_submission'])) {
    $time_diff = time() - $_SESSION['last_submission'];
    if ($time_diff < $time_window) {
        $_SESSION['submission_count'] = isset($_SESSION['submission_count']) ? $_SESSION['submission_count'] + 1 : 1;
        if ($_SESSION['submission_count'] > $rate_limit) {
            http_response_code(429);
            header('Content-Type: text/html; charset=UTF-8');
            echo '<p>Zu viele Anfragen. Bitte warten Sie eine Weile. / Too many requests. Please wait a while.</p>';
            exit;
        }
    } else {
        $_SESSION['submission_count'] = 1;
    }
}

$to = "kontakt@nikolerch-dev.de";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p>Nur POST-Anfragen sind erlaubt. / Only POST requests are allowed.</p>';
    exit;
}

$name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name']), ENT_QUOTES, 'UTF-8') : '';
$email = isset($_POST['email']) ? filter_var($_POST['email'], FILTER_SANITIZE_EMAIL) : '';
$subject = isset($_POST['subject']) ? htmlspecialchars(trim($_POST['subject']), ENT_QUOTES, 'UTF-8') : '';
$message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message']), ENT_QUOTES, 'UTF-8') : '';
$honeypot = $_POST['website'] ?? '';

if (!empty($honeypot)) {
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p>Ihre Nachricht wurde erfolgreich gesendet. / Your message has been successfully sent.</p>';
    exit;
}

if (empty($name) || empty($email) || empty($subject) || empty($message)) {
    http_response_code(400);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p>Bitte füllen Sie alle Felder aus. / Please fill in all fields.</p>';
    exit;
}

if (strlen($name) > 100 || strlen($subject) > 200 || strlen($message) > 5000) {
    http_response_code(400);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p>Die Eingaben überschreiten die maximal erlaubte Länge. / The input exceeds the maximum allowed length.</p>';
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p>Bitte geben Sie eine gültige E-Mail-Adresse ein. / Please enter a valid email address.</p>';
    exit;
}

$headers = "From: Contact Form <$to>\r\n";
$headers .= "Reply-To: " . filter_var($email, FILTER_VALIDATE_EMAIL) . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "X-IP: " . $ip . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$formattedMessage = "Name: $name\n";
$formattedMessage .= "E-Mail: $email\n";
$formattedMessage .= "IP-Adresse: $ip\n";
$formattedMessage .= "Zeitstempel: " . date('Y-m-d H:i:s') . "\n\n";
$formattedMessage .= "Nachricht:\n$message";

try {
    $mailSent = mail($to, $subject, $formattedMessage, $headers);

    if ($mailSent) {
        $_SESSION['last_submission'] = time();
        header('Content-Type: text/html; charset=UTF-8');
        echo '<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Erfolg / Success</title>
    <style>
        .success-message {
            color: green;
            background-color: #e8f5e9;
            border-left: 4px solid #4CAF50;
            padding: 10px;
            margin-bottom: 15px;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div class="success-message">
        <p>Ihre Nachricht wurde erfolgreich gesendet. / Your message has been successfully sent.</p>
    </div>

    <script>
        window.onload = function() {
            if (window.parent && window.parent !== window) {
                var contactForm = window.parent.document.getElementById("contactForm");
                if (contactForm) {
                    var successDiv = document.createElement("div");
                    successDiv.className = "success-message";
                    successDiv.innerHTML = "<p>Ihre Nachricht wurde erfolgreich gesendet. / Your message has been successfully sent.</p>";
                    contactForm.insertBefore(successDiv, contactForm.firstChild);
                    contactForm.reset();
                }
            } else {
                document.body.style.background = "transparent";
            }
        };
    </script>
</body>
</html>';
    } else {
        throw new Exception('Mail konnte nicht gesendet werden.');
    }
} catch (Exception $e) {
    http_response_code(500);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p>Beim Senden der Nachricht ist ein Fehler aufgetreten. / An error occurred while sending the message.</p>';
}
?>
