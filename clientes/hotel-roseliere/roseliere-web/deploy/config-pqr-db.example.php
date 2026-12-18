<?php
// Copia de ejemplo de /home/u165461641/domains/hotelroseliere.com/config/pqr-db.php (el real vive solo en el servidor, fuera de la web).
// Base de datos MySQL de las PQR (hPanel → Bases de datos → MySQL: u165461641_pqr). Las tablas se crean solas.
return [
  'host' => 'localhost',
  'name' => 'u165461641_pqr',
  'user' => 'u165461641_pqr',
  'pass' => 'LA_CONTRASEÑA_VA_SOLO_EN_EL_SERVIDOR',
  // Correos que pueden entrar a /pqr-admin/ (reciben un enlace de acceso de un solo uso)
  'admins' => ['contacto@hotelroseliere.com', 'felipemontoya@biban.co'],
];
