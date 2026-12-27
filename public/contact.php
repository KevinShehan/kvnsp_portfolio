<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function finish(int $status): void {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) finish(413);
if (!empty($_POST['website'])) finish(422);
$fields = [];
foreach (['name'=>[2,80], 'email'=>[5,254], 'subject'=>[3,120], 'message'=>[10,2000]] as $key=>[$min,$max]) {
    $raw = $_POST[$key] ?? null;
    if (!is_string($raw) || str_contains($raw, "\0")) finish(422);
    if ($key !== 'message' && preg_match('/[\r\n]/', $raw)) finish(422);
    $value = trim($raw);
    $len = preg_match_all('/./us', $value);
    if (!$len || $len < $min || $len > $max) finish(422);
    $fields[$key] = $value;
}
$email = $fields['email'];
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/\p{L}/u',$fields['name'])) finish(422);
$path = sys_get_temp_dir().'/ks-contact-'.hash('sha256', __DIR__.($_SERVER['REMOTE_ADDR'] ?? 'local'));
$lock = @fopen($path, 'c+');
if (!$lock || !flock($lock, LOCK_EX)) finish(503);
if ((int)stream_get_contents($lock) > time()-60) finish(429);
rewind($lock);
ftruncate($lock,0);
fwrite($lock,(string) time());
fclose($lock);
$body = "From: ".$fields['name']."\nEmail: ".$email."\nSubject: ".$fields['subject']."\n\n".$fields['message'];
$headers = ['Reply-To'=>$email,'MIME-Version'=>'1.0','Content-Type'=>'text/plain; charset=UTF-8'];
try {
    $sent = function_exists('mail') && @mail('shperera.official@gmail.com','Kevin Shehan portfolio enquiry',wordwrap($body, 78),$headers);
} catch (Throwable $e) {
    $sent = false;
}
finish($sent ? 200 : 503);
