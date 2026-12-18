<?php
// Configuración del formulario PQR (fuera de public_html; no se publica en la web).
// Para enviar por SMTP de Hostinger, escribe la contraseña del buzón en 'smtp_pass'
// desde el Administrador de archivos de hPanel. Si queda vacía, se usa mail() del servidor.
return [
  'to'        => 'contacto@hotelroseliere.com',
  'from'      => 'contacto@hotelroseliere.com',
  'from_name' => 'Hotel Roseliere',
  'smtp_host' => 'smtp.hostinger.com',
  'smtp_port' => 465,
  'smtp_user' => 'contacto@hotelroseliere.com',
  'smtp_pass' => '',
];
