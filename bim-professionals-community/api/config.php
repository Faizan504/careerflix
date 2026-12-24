<?php
/* BIM Professionals Community: server settings.
   Change SETUP_CODE before you upload. You type it once on setup.html to create the first administrator. */
return [
  'SETUP_CODE' => 'bpc-1d4a3b809a3d',

  /* Where the database file lives. The default folder is protected by its own .htaccess.
     For extra safety on Hostinger you can point this outside public_html, for example:
     dirname(__DIR__, 2) . '/bpc-data/community-c58a1c7f286f8d7c.sqlite' */
  'DB_FILE' => __DIR__ . '/data/community-c58a1c7f286f8d7c.sqlite',

  /* Set to false to stop new sign-ups (existing members can still sign in). */
  'ALLOW_REGISTRATION' => true,

  /* How long a sign-in lasts, in days. */
  'SESSION_DAYS' => 30,
];
