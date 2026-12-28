<?php
/* BIM Professionals Community: the whole server in one file.
   Runs on any PHP 8.1+ hosting with SQLite (Hostinger included). No build step, no Composer.
   Every page talks to this file with JSON: api/index.php?a=<action>. */
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

$CFG = require __DIR__ . '/config.php';
const COOKIE = 'bpc_s';

/* ---------- what the client may store, and who may read it ---------- */
/* Shared collections. vis: public | moderated (hidden statuses only to owner and admins) | private (owner and admins) | owner | app (applicant, employer, admins) */
const KINDS = [
  'posts' => ['vis' => 'public', 'protect' => ['approved', 'rejected', 'pinned'], 'create' => ['approved' => false, 'rejected' => false]],
  'comments' => ['vis' => 'public', 'protect' => [], 'create' => []],
  'questions' => ['vis' => 'public', 'protect' => [], 'create' => []],
  'answers' => ['vis' => 'public', 'protect' => ['accepted'], 'create' => ['accepted' => false]],
  'groups' => ['vis' => 'moderated', 'protect' => ['status'], 'create' => ['status' => 'Pending review']],
  'companies' => ['vis' => 'public', 'protect' => ['verified', 'status'], 'create' => ['verified' => false, 'status' => 'Pending verification']],
  'jobs' => ['vis' => 'moderated', 'protect' => ['status', 'pending', 'verified'], 'create' => ['status' => 'Pending review', 'pending' => true]],
  'resources' => ['vis' => 'moderated', 'protect' => ['status'], 'create' => ['status' => 'Pending review']],
  'proposals' => ['vis' => 'moderated', 'protect' => ['status'], 'create' => ['status' => 'Pending review']],
  'applications' => ['vis' => 'app', 'protect' => ['status', 'history'], 'create' => ['status' => 'Applied']],
  'privacyRequests' => ['vis' => 'private', 'protect' => ['status'], 'create' => ['status' => 'Open']],
  'reports' => ['vis' => 'private', 'protect' => ['status'], 'create' => ['status' => 'Open']],
  'practical' => ['vis' => 'private', 'protect' => ['status', 'feedback'], 'create' => ['status' => 'Pending review']],
  'notes' => ['vis' => 'owner', 'protect' => [], 'create' => []],
  'contacts' => ['vis' => 'private', 'protect' => ['status'], 'create' => ['status' => 'Open']],
  /* agency: quote requests, delivery network applications, published projects */
  'quotes' => ['vis' => 'private', 'protect' => ['status', 'notes'], 'create' => ['status' => 'New']],
  'partners' => ['vis' => 'private', 'protect' => ['status', 'feedback'], 'create' => ['status' => 'Pending review']],
  'cases' => ['vis' => 'public', 'protect' => [], 'create' => [], 'admin' => true],
];
const HIDDEN = ['Pending review', 'Not approved', 'Rejected'];
/* per-member values that other members may read (after privacy filtering) */
const PUB = ['profile', 'portfolio', 'groups', 'followPeople', 'registered', 'attended', 'reacts', 'entries', 'accepted', 'attempts', 'privacy:employerSearch', 'privacy:scores'];
/* per-member values that others only see as totals */
const AGG = ['votes', 'pollVotes', 'chvotes', 'ratings', 'downloads', 'views'];
/* what administrators can read across all members, for analytics and reviews */
const ADMIN_KV = ['progress', 'attempts', 'usage:tools', 'savedJobs', 'activeDays', 'profile', 'portfolio', 'groups', 'registered', 'attended', 'entries', 'tutorialsDone'];

/* ---------- helpers ---------- */
function out($data, int $code = 200): never { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
function fail(string $msg, int $code = 400): never { out(['ok' => false, 'error' => $msg], $code); }
function ms(): int { return (int) round(microtime(true) * 1000); }
function rid(string $p): string { return $p . bin2hex(random_bytes(5)); }
function input(): array {
  $raw = file_get_contents('php://input', false, null, 0, 6 * 1024 * 1024);
  if ($raw === '' || $raw === false) return [];
  $j = json_decode($raw, true);
  if (!is_array($j)) fail('Bad request body.');
  return $j;
}
function str($v, int $max = 200): string { $s = trim((string) ($v ?? '')); return mb_substr($s, 0, $max); }

function db(): PDO {
  static $pdo = null; global $CFG;
  if ($pdo) return $pdo;
  $file = $CFG['DB_FILE']; $dir = dirname($file);
  if (!is_dir($dir) && !@mkdir($dir, 0750, true)) fail('The server cannot create the data folder ' . basename($dir) . '. Check folder permissions.', 500);
  if (!is_writable($dir)) fail('The data folder is not writable. Set its permission to 750 or 755 in the Hostinger file manager.', 500);
  $guard = $dir . '/.htaccess';
  if (!file_exists($guard)) @file_put_contents($guard, "Require all denied\nDeny from all\n");
  if (!file_exists($dir . '/index.html')) @file_put_contents($dir . '/index.html', '');
  $pdo = new PDO('sqlite:' . $file, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $pdo->exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;');
  $pdo->exec('CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, pass TEXT NOT NULL, name TEXT NOT NULL, role TEXT NOT NULL DEFAULT "member", status TEXT NOT NULL DEFAULT "Active", verified INTEGER NOT NULL DEFAULT 0, disc TEXT, country TEXT, city TEXT, stage TEXT, created INTEGER, last INTEGER);
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, uid TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS kv (uid TEXT NOT NULL, k TEXT NOT NULL, v TEXT NOT NULL, updated INTEGER, PRIMARY KEY (uid, k));
    CREATE TABLE IF NOT EXISTS items (kind TEXT NOT NULL, id TEXT NOT NULL, owner TEXT NOT NULL, data TEXT NOT NULL, created INTEGER, updated INTEGER, PRIMARY KEY (kind, id));
    CREATE INDEX IF NOT EXISTS items_owner ON items (owner);
    CREATE TABLE IF NOT EXISTS msgs (id INTEGER PRIMARY KEY AUTOINCREMENT, sender TEXT NOT NULL, recip TEXT NOT NULL, body TEXT NOT NULL, ts INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS msgs_pair ON msgs (sender, recip);
    CREATE TABLE IF NOT EXISTS globals (k TEXT PRIMARY KEY, v TEXT NOT NULL, updated INTEGER);
    CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS hits (ip TEXT NOT NULL, act TEXT NOT NULL, ts INTEGER NOT NULL);');
  return $pdo;
}
function q(string $sql, array $p = []): PDOStatement { $s = db()->prepare($sql); $s->execute($p); return $s; }
function rev(): int { $r = q('SELECT v FROM meta WHERE k = "rev"')->fetchColumn(); return $r === false ? 0 : (int) $r; }
function bump(): void { q('INSERT INTO meta (k, v) VALUES ("rev", "1") ON CONFLICT(k) DO UPDATE SET v = CAST(v AS INTEGER) + 1'); }
function limit(string $act, int $max, int $secs): void {
  $ip = $_SERVER['REMOTE_ADDR'] ?? '0';
  q('DELETE FROM hits WHERE ts < ?', [time() - 3600]);
  $n = (int) q('SELECT COUNT(*) FROM hits WHERE ip = ? AND act = ? AND ts > ?', [$ip, $act, time() - $secs])->fetchColumn();
  if ($n >= $max) fail('Too many attempts. Wait a few minutes and try again.', 429);
  q('INSERT INTO hits (ip, act, ts) VALUES (?, ?, ?)', [$ip, $act, time()]);
}

/* ---------- sessions ---------- */
function https(): bool { return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https'); }
function setCookie_(string $val, int $exp): void {
  setcookie(COOKIE, $val, ['expires' => $exp, 'path' => '/', 'secure' => https(), 'httponly' => true, 'samesite' => 'Lax']);
}
function startSession(string $uid): void {
  global $CFG; $tok = bin2hex(random_bytes(32)); $exp = time() + 86400 * (int) $CFG['SESSION_DAYS'];
  q('INSERT INTO sessions (token, uid, expires) VALUES (?, ?, ?)', [hash('sha256', $tok), $uid, $exp]);
  setCookie_($tok, $exp);
}
function viewer(): ?array {
  static $u = false; if ($u !== false) return $u;
  $tok = $_COOKIE[COOKIE] ?? ''; $u = null;
  if (!preg_match('/^[a-f0-9]{64}$/', $tok)) return null;
  $row = q('SELECT u.* FROM sessions s JOIN users u ON u.id = s.uid WHERE s.token = ? AND s.expires > ?', [hash('sha256', $tok), time()])->fetch();
  if ($row) { $u = $row; if ((int) $row['last'] < time() - 300) q('UPDATE users SET last = ? WHERE id = ?', [time(), $row['id']]); }
  return $u;
}
function needUser(): array { $u = viewer(); if (!$u) fail('Sign in first.', 401); return $u; }
function isAdmin(?array $u): bool { return $u && in_array($u['role'], ['admin', 'moderator'], true); }
function memberStatus(string $uid): string {
  $m = json_decode((string) (q('SELECT v FROM globals WHERE k = "admin:members"')->fetchColumn() ?: '{}'), true);
  $s = is_array($m) && isset($m[$uid]) ? json_encode($m[$uid]) : '';
  $row = q('SELECT status FROM users WHERE id = ?', [$uid])->fetchColumn();
  if ($row === 'Suspended' || stripos($s, 'Suspended') !== false) return 'Suspended';
  if ($row === 'Restricted' || stripos($s, 'Restricted') !== false) return 'Restricted';
  return 'Active';
}
function publicUser(array $u): array {
  return ['id' => $u['id'], 'name' => $u['name'], 'disc' => $u['disc'], 'country' => $u['country'], 'city' => $u['city'], 'stage' => $u['stage'], 'role' => $u['role'], 'verified' => (bool) $u['verified'], 'joined' => (int) $u['created'] * 1000];
}

/* ---------- reading ---------- */
function kvOf(string $uid, string $k, $d = null) { $v = q('SELECT v FROM kv WHERE uid = ? AND k = ?', [$uid, $k])->fetchColumn(); return $v === false ? $d : json_decode($v, true); }
function item(string $kind, string $id): ?array { $r = q('SELECT * FROM items WHERE kind = ? AND id = ?', [$kind, $id])->fetch(); if (!$r) return null; $r['data'] = json_decode($r['data'], true); return $r; }
function hiddenStatus($d): bool { return is_array($d) && in_array($d['status'] ?? '', HIDDEN, true); }

/* profile sections a member keeps private are removed before anyone else sees them */
function filterProfile($p): ?array {
  if (!is_array($p) || empty($p['public'])) return null;
  $pv = is_array($p['privacy'] ?? null) ? $p['privacy'] : [];
  $drop = ['contact' => ['cemail', 'phone'], 'career' => ['salary', 'targetRoles', 'targetCountries', 'workModel', 'open', 'noticePeriod', 'relocate'], 'resume' => ['resume', 'cv'], 'projects' => ['projects'], 'software' => ['swl', 'software'], 'knowledge' => ['knowledge'], 'skills' => ['skills', 'certs', 'edu'], 'portfolio' => ['portfolio'], 'professional' => ['role', 'exp', 'expSet', 'employer']];
  foreach ($drop as $sec => $fields) if (empty($pv[$sec])) foreach ($fields as $f) unset($p[$f]);
  /* contact details, when a member shares them, are shown to signed-in members only */
  if (!viewer()) unset($p['cemail'], $p['phone']);
  return $p;
}

function state(?array $u): array {
  $me = $u['id'] ?? null; $admin = isAdmin($u);
  $out = ['ok' => true, 'rev' => rev(), 'me' => null, 'kv' => new stdClass(), 'items' => [], 'pub' => [], 'agg' => [], 'globals' => new stdClass(), 'members' => [], 'msgs' => []];
  $users = q('SELECT * FROM users')->fetchAll();
  $byId = []; foreach ($users as $x) $byId[$x['id']] = $x;
  if ($u) {
    $out['me'] = publicUser($u) + ['email' => $u['email'], 'status' => memberStatus($me)];
    $kv = []; foreach (q('SELECT k, v FROM kv WHERE uid = ?', [$me]) as $r) $kv[$r['k']] = json_decode($r['v'], true);
    $out['kv'] = $kv ?: new stdClass();
  }
  /* jobs and companies decide who can read applications */
  $coOwner = []; foreach (q('SELECT id, owner FROM items WHERE kind = "companies"') as $r) $coOwner[$r['id']] = $r['owner'];
  $jobCo = []; foreach (q('SELECT id, data FROM items WHERE kind = "jobs"') as $r) { $d = json_decode($r['data'], true); $jobCo[$r['id']] = $d['co'] ?? ''; }
  foreach (KINDS as $kind => $pol) $out['items'][$kind] = [];
  foreach (q('SELECT kind, id, owner, data FROM items ORDER BY created DESC') as $r) {
    $kind = $r['kind']; if (!isset(KINDS[$kind])) continue;
    $own = $me !== null && $r['owner'] === $me; $d = json_decode($r['data'], true);
    $vis = KINDS[$kind]['vis'];
    $ok = match ($vis) {
      'public' => true,
      'moderated' => $own || $admin || !hiddenStatus($d),
      'private' => $own || $admin,
      'owner' => $own,
      'app' => $own || $admin || ($me !== null && ($coOwner[$jobCo[$d['job'] ?? ''] ?? ''] ?? null) === $me),
    };
    if (!$ok) continue;
    if (isset($byId[$r['owner']]) && memberStatus($r['owner']) === 'Suspended' && !$own && !$admin && $vis !== 'app') continue;
    $out['items'][$kind][] = ['id' => $r['id'], 'owner' => $r['owner'], 'd' => $d];
  }
  /* what other members chose to share */
  $in = implode(',', array_fill(0, count(PUB), '?'));
  $scores = [];
  foreach (q('SELECT uid, v FROM kv WHERE k = "privacy:scores"') as $r) $scores[$r['uid']] = (bool) json_decode($r['v'], true);
  foreach (q("SELECT uid, k, v FROM kv WHERE k IN ($in)", PUB) as $r) {
    if ($r['uid'] === $me || !isset($byId[$r['uid']])) continue;
    $v = json_decode($r['v'], true);
    if ($r['k'] === 'profile') { $v = filterProfile($v); if ($v === null) continue; }
    if ($r['k'] === 'portfolio') { $v = array_values(array_filter(is_array($v) ? $v : [], fn($x) => is_array($x) && !empty($x['consent']) && ($x['vis'] ?? '') === 'public')); }
    if ($r['k'] === 'attempts' && empty($scores[$r['uid']])) continue;
    $out['pub'][$r['k']][$r['uid']] = $v;
  }
  /* totals from other members: votes, ratings, downloads, views */
  $in = implode(',', array_fill(0, count(AGG), '?'));
  foreach (q("SELECT uid, k, v FROM kv WHERE k IN ($in)", AGG) as $r) {
    if ($r['uid'] === $me) continue;
    $m = json_decode($r['v'], true); if (!is_array($m)) continue;
    foreach ($m as $t => $val) {
      if ($val === null || $val === 0 || $val === '') continue;
      $k = $r['k'];
      if ($k === 'downloads' || $k === 'views') { $out['agg'][$k][$t] = ($out['agg'][$k][$t] ?? 0) + (int) $val; }
      elseif ($k === 'ratings') { $c = $out['agg'][$k][$t] ?? ['sum' => 0, 'n' => 0]; $c['sum'] += (float) $val; $c['n']++; $out['agg'][$k][$t] = $c; }
      else { $key = is_scalar($val) ? (string) $val : json_encode($val); $out['agg'][$k][$t][$key] = ($out['agg'][$k][$t][$key] ?? 0) + 1; }
    }
  }
  $g = []; foreach (q('SELECT k, v FROM globals') as $r) $g[$r['k']] = json_decode($r['v'], true);
  $out['globals'] = $g ?: new stdClass();
  foreach ($users as $x) if ($x['id'] !== $me) $out['members'][] = publicUser($x) + ['suspended' => memberStatus($x['id']) === 'Suspended'];
  if ($me) $out['msgs'] = q('SELECT id, sender, recip, body, ts FROM msgs WHERE sender = ? OR recip = ? ORDER BY id DESC LIMIT 800', [$me, $me])->fetchAll();
  $out['pub'] = $out['pub'] ?: new stdClass(); $out['agg'] = $out['agg'] ?: new stdClass();
  if ($admin) {
    $out['adm'] = ['users' => array_map(fn($x) => publicUser($x) + ['email' => $x['email'], 'status' => memberStatus($x['id']), 'last' => (int) $x['last'] * 1000], $users), 'kv' => new stdClass(), 'msgCount' => (int) q('SELECT COUNT(*) FROM msgs')->fetchColumn()];
    $in = implode(',', array_fill(0, count(ADMIN_KV), '?')); $akv = [];
    foreach (q("SELECT uid, k, v FROM kv WHERE k IN ($in)", ADMIN_KV) as $r) $akv[$r['k']][$r['uid']] = json_decode($r['v'], true);
    $out['adm']['kv'] = $akv ?: new stdClass();
  }
  return $out;
}

/* ---------- notifications made by the server ---------- */
function note(string $to, string $kind, string $text, string $href = ''): void {
  if (!q('SELECT 1 FROM users WHERE id = ?', [$to])->fetchColumn()) return;
  $pref = kvOf($to, 'notePrefs', []);
  if (is_array($pref) && isset($pref[$kind]['app']) && $pref[$kind]['app'] === false) return;
  $id = rid('n-');
  q('INSERT INTO items (kind, id, owner, data, created, updated) VALUES ("notes", ?, ?, ?, ?, ?)', [$id, $to, json_encode(['id' => $id, 'kind' => $kind, 'text' => mb_substr($text, 0, 300), 'href' => $href, 'ts' => ms(), 'read' => false, 'by' => $to], JSON_UNESCAPED_UNICODE), time(), time()]);
}
function title($d): string { return mb_substr((string) ($d['title'] ?? $d['name'] ?? $d['type'] ?? ''), 0, 80); }

/* ---------- writing ---------- */
function opKv(array $u, array $op): void {
  $k = str($op['k'] ?? '', 60);
  if (!preg_match('/^[a-zA-Z][\w:.-]{0,59}$/', $k) || str_starts_with($k, 'admin:') || str_starts_with($k, 'my:') || in_array($k, ['user', 'account', 'examples', 'notes', 'applications', 'reports', 'practical', 'privacyRequests'], true)) throw new Exception('That value cannot be stored: ' . $k);
  $json = json_encode($op['v'] ?? null, JSON_UNESCAPED_UNICODE);
  if (strlen($json) > 1500000) throw new Exception('That is too large to save.');
  $old = kvOf($u['id'], $k);
  if (($op['v'] ?? null) === null) q('DELETE FROM kv WHERE uid = ? AND k = ?', [$u['id'], $k]);
  else q('INSERT INTO kv (uid, k, v, updated) VALUES (?, ?, ?, ?) ON CONFLICT(uid, k) DO UPDATE SET v = excluded.v, updated = excluded.updated', [$u['id'], $k, $json, time()]);
  $new = $op['v'] ?? null;
  if (($k === 'followPeople' || $k === 'ws:requests') && is_array($new)) {
    foreach (array_diff(array_filter($new, 'is_string'), is_array($old) ? $old : []) as $t) {
      if ($t === $u['id']) continue;
      if ($k === 'followPeople') note($t, 'community', $u['name'] . ' started following you.', 'member.html?u=' . $u['id']);
      else note($t, 'jobs', $u['name'] . ' (employer workspace) would like to contact you about a role. Reply in Messages if you want to share your details.', 'messages.html?to=' . $u['id']);
    }
  }
}
/* the same rule as clean() in app.js: pick-list fields never carry markup, links are http(s) or relative */
function scrub($v, $k = '') {
  if (is_array($v)) { $o = []; foreach ($v as $kk => $x) $o[$kk] = scrub($x, is_int($kk) ? $k : (string) $kk); return $o; }
  if (!is_string($v)) return $v;
  if (preg_match('/^(mode|level|type|mono|ftype|software|kind|cur|per|cat|status|stage|lvl|topic|workModel|sw|ver|year|role|vis)$/', $k)) return str_replace(['<', '>', '"', "'", '`', '&', '\\'], '', $v);
  if (preg_match('/(url|link|href|website|site|portfolio|img|image|shot|^web)$/i', $k) && $v !== '' && !preg_match('#^(https?:|mailto:|data:image/(png|jpe?g|gif|webp);|[\w./?=&%-]+$|\#)#i', $v)) return '';
  return $v;
}
function opPut(array $u, array $op, string $status): void {
  $kind = (string) ($op['kind'] ?? ''); $id = str($op['id'] ?? '', 120); $d = $op['d'] ?? null;
  if (is_array($d)) $d = scrub($d);
  if (!isset(KINDS[$kind]) || !preg_match('/^[\w:.-]{1,120}$/', $id) || !is_array($d)) throw new Exception('Unknown item.');
  $json = json_encode($d, JSON_UNESCAPED_UNICODE); if (strlen($json) > 2500000) throw new Exception('That item is too large. Use a smaller image.');
  $pol = KINDS[$kind]; $admin = isAdmin($u); $old = item($kind, $id); $me = $u['id'];
  if (!empty($pol['admin']) && !$admin) throw new Exception('Only administrators can publish projects.');
  if ($kind === 'partners' && !$old && q('SELECT 1 FROM items WHERE kind = "partners" AND owner = ? AND json_extract(data, "$.status") IN ("Pending review", "Approved")', [$me])->fetchColumn()) throw new Exception('You already have an application in review or approved.');
  if ($status === 'Restricted' && !$old && in_array($kind, ['posts', 'comments', 'questions', 'answers', 'groups', 'resources', 'jobs'], true)) throw new Exception('Your account is restricted, so you cannot post right now.');
  if (!$old) {
    if (!$admin) foreach ($pol['create'] as $f => $v) $d[$f] = $v;
    if ($kind === 'applications' && !empty($d['history'])) $d['history'] = [['s' => 'Applied', 'ts' => ms()]];
    $d['by'] = $me;
    q('INSERT INTO items (kind, id, owner, data, created, updated) VALUES (?, ?, ?, ?, ?, ?)', [$kind, $id, $me, json_encode($d, JSON_UNESCAPED_UNICODE), time(), time()]);
    /* tell the people this concerns */
    if ($kind === 'answers' && ($qq = item('questions', (string) ($d['q'] ?? '')))) { if ($qq['owner'] !== $me) note($qq['owner'], 'community', $u['name'] . ' answered your question "' . title($qq['data']) . '".', 'question.html?id=' . $qq['id']); }
    if ($kind === 'comments' && ($pp = item('posts', (string) ($d['post'] ?? '')))) { if ($pp['owner'] !== $me) note($pp['owner'], 'community', $u['name'] . ' commented on your post.', 'feed.html#' . $pp['id']); }
    if ($kind === 'applications' && ($jj = item('jobs', (string) ($d['job'] ?? ''))) && ($cc = item('companies', (string) ($jj['data']['co'] ?? '')))) note($cc['owner'], 'jobs', $u['name'] . ' applied for ' . title($jj['data']) . '.', 'workspace.html#applicants');
    if (in_array($kind, ['groups', 'jobs', 'resources', 'proposals', 'companies', 'practical', 'reports', 'privacyRequests', 'partners'], true) && !$admin) {
      foreach (q('SELECT id FROM users WHERE role IN ("admin", "moderator")')->fetchAll(PDO::FETCH_COLUMN) as $a) if ($a !== $me) note($a, 'account', 'New in the review queue: ' . ['groups' => 'group', 'partners' => 'delivery network application', 'quotes' => 'quote request', 'jobs' => 'job', 'resources' => 'resource', 'proposals' => 'event proposal', 'companies' => 'company', 'practical' => 'practical assessment', 'reports' => 'report', 'privacyRequests' => 'privacy request'][$kind] . (title($d) ? ' "' . title($d) . '"' : '') . '.', 'admin.html');
    }
    return;
  }
  $own = $old['owner'] === $me; $prev = $old['data'];
  if ($admin) { $nd = $d; }
  elseif ($own) {
    $nd = $d;
    foreach ($pol['protect'] as $f) { if (array_key_exists($f, $prev)) $nd[$f] = $prev[$f]; else unset($nd[$f]); }
    if ($kind === 'jobs' && ($d['status'] ?? '') === 'Closed') { $nd['status'] = 'Closed'; $nd['closed'] = true; }
    if ($kind === 'applications' && ($d['status'] ?? '') === 'Withdrawn') { $nd['status'] = 'Withdrawn'; $nd['history'] = is_array($d['history'] ?? null) ? $d['history'] : ($prev['history'] ?? []); }
  } elseif ($kind === 'applications' && ($jj = item('jobs', (string) ($prev['job'] ?? ''))) && ($cc = item('companies', (string) ($jj['data']['co'] ?? ''))) && $cc['owner'] === $me) {
    $nd = $prev; foreach (['status', 'history', 'u'] as $f) if (array_key_exists($f, $d)) $nd[$f] = $d[$f];
  } else throw new Exception('You can only change your own items.');
  $nd['by'] = $old['owner'];
  q('UPDATE items SET data = ?, updated = ? WHERE kind = ? AND id = ?', [json_encode($nd, JSON_UNESCAPED_UNICODE), time(), $kind, $id]);
  /* status changes made by someone else reach the owner */
  if (!$own) {
    $was = (string) ($prev['status'] ?? ''); $now = (string) ($nd['status'] ?? '');
    $label = ['groups' => 'group', 'partners' => 'delivery network application', 'quotes' => 'quote request', 'jobs' => 'job', 'resources' => 'resource', 'proposals' => 'event proposal', 'companies' => 'company', 'practical' => 'practical assessment', 'privacyRequests' => 'privacy request', 'posts' => 'tutorial', 'applications' => 'application'][$kind] ?? '';
    $nk = ['partners' => 'account', 'quotes' => 'account', 'jobs' => 'jobs', 'companies' => 'jobs', 'applications' => 'jobs', 'practical' => 'learning', 'resources' => 'learning', 'proposals' => 'events', 'privacyRequests' => 'account'][$kind] ?? 'community';
    $href = ['partners' => 'partners.html', 'quotes' => 'quote.html#mine', 'jobs' => 'workspace.html#jobs', 'companies' => 'workspace.html', 'applications' => 'my-jobs.html', 'practical' => 'assessments.html', 'resources' => 'resources.html', 'proposals' => 'events.html', 'privacyRequests' => 'settings.html#data', 'groups' => 'groups.html', 'posts' => 'feed.html'][$kind] ?? '';
    $subj = $prev;
    if ($kind === 'applications') { $jx = item('jobs', (string) ($prev['job'] ?? '')); $subj = $jx ? $jx['data'] : []; }
    if ($label && $old['owner'] !== 'visitor' && $now !== '' && $now !== $was) note($old['owner'], $nk, 'Your ' . $label . (title($subj) !== '' ? ' "' . title($subj) . '"' : '') . ' is now: ' . $now . '.', $href);
    if ($kind === 'companies' && empty($prev['verified']) && !empty($nd['verified'])) note($old['owner'], 'jobs', 'Your company "' . title($prev) . '" is verified. Roles you post can now be approved.', 'workspace.html');
    if ($kind === 'posts' && empty($prev['approved']) && !empty($nd['approved'])) note($old['owner'], 'community', 'Your tutorial "' . title($prev) . '" was approved.', 'feed.html#' . $id);
  }
}
function opDel(array $u, array $op): void {
  $kind = (string) ($op['kind'] ?? ''); $id = str($op['id'] ?? '', 120);
  $old = item($kind, $id); if (!$old) return;
  if ($old['owner'] !== $u['id'] && !isAdmin($u)) throw new Exception('You can only delete your own items.');
  q('DELETE FROM items WHERE kind = ? AND id = ?', [$kind, $id]);
}
function opMsg(array $u, array $op): void {
  $to = str($op['to'] ?? '', 64); $body = str($op['body'] ?? '', 2000);
  if ($to === '' || $body === '' || $to === $u['id']) throw new Exception('Empty message.');
  $bl = kvOf($to, 'blocked', []);
  if (is_array($bl) && in_array($u['id'], $bl, true)) return; /* blocked: dropped without telling the sender */
  $recent = q('SELECT COUNT(*) FROM msgs WHERE sender = ? AND recip = ? AND ts > ?', [$u['id'], $to, ms() - 600000])->fetchColumn();
  q('INSERT INTO msgs (sender, recip, body, ts) VALUES (?, ?, ?, ?)', [$u['id'], $to, $body, ms()]);
  if (!$recent) note($to, 'community', 'New message from ' . $u['name'] . '.', 'messages.html?to=' . $u['id']);
}
function opGlob(array $u, array $op): void {
  if (!isAdmin($u)) throw new Exception('Only administrators can change that.');
  $k = str($op['k'] ?? '', 60); if (!preg_match('/^admin:[\w:.-]{1,50}$/', $k)) throw new Exception('Unknown setting.');
  $json = json_encode($op['v'] ?? null, JSON_UNESCAPED_UNICODE); if (strlen($json) > 1000000) throw new Exception('Too large.');
  q('INSERT INTO globals (k, v, updated) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, updated = excluded.updated', [$k, $json, time()]);
}
function opMe(array $u, array $op): void {
  $f = []; foreach (['name' => 80, 'disc' => 10, 'country' => 60, 'city' => 60, 'stage' => 40] as $k => $m) if (isset($op[$k])) $f[$k] = str($op[$k], $m);
  if (isset($f['name']) && $f['name'] === '') unset($f['name']);
  if (!$f) return;
  $set = implode(', ', array_map(fn($k) => "$k = ?", array_keys($f)));
  q("UPDATE users SET $set WHERE id = ?", array_merge(array_values($f), [$u['id']]));
}

/* ---------- routes ---------- */
$a = $_GET['a'] ?? 'state';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'POST' && ($_SERVER['HTTP_X_BPC'] ?? '') !== '1') fail('Missing request header.', 403);
if ($method !== 'POST' && !in_array($a, ['state', 'rev', 'health'], true)) fail('Use POST.', 405);

try {
  switch ($a) {
    case 'health':
      $dir = dirname($CFG['DB_FILE']);
      $checks = ['php' => PHP_VERSION, 'phpOk' => version_compare(PHP_VERSION, '8.1.0', '>='), 'sqlite' => extension_loaded('pdo_sqlite'), 'writable' => (is_dir($dir) && is_writable($dir)) || (!is_dir($dir) && is_writable(dirname($dir))), 'https' => https(), 'codeSet' => $CFG['SETUP_CODE'] !== '__SETUP_CODE__' && strlen($CFG['SETUP_CODE']) >= 8];
      $checks['admin'] = $checks['sqlite'] && $checks['writable'] ? (bool) q('SELECT 1 FROM users WHERE role = "admin" LIMIT 1')->fetchColumn() : false;
      $checks['members'] = $checks['admin'] ? (int) q('SELECT COUNT(*) FROM users')->fetchColumn() : 0;
      out(['ok' => true, 'checks' => $checks, 'registration' => (bool) $CFG['ALLOW_REGISTRATION']]);
    case 'rev':
      $u = viewer(); out(['ok' => true, 'rev' => rev(), 'me' => $u['id'] ?? null]);
    case 'state':
      out(state(viewer()));
    case 'setup':
      $in = input(); limit('setup', 8, 900);
      if ($CFG['SETUP_CODE'] === '__SETUP_CODE__' || strlen($CFG['SETUP_CODE']) < 8) fail('Set SETUP_CODE in api/config.php first (at least 8 characters).');
      if (!hash_equals($CFG['SETUP_CODE'], (string) ($in['code'] ?? ''))) fail('That setup code does not match api/config.php.', 403);
      if (q('SELECT 1 FROM users WHERE role = "admin" LIMIT 1')->fetchColumn()) fail('An administrator already exists. Sign in instead.', 409);
      $in['role'] = 'admin';
      // fall through to register
    case 'register':
      $in = $in ?? input(); limit('register', 10, 900);
      if ($a === 'register' && !$CFG['ALLOW_REGISTRATION']) fail('New sign-ups are closed at the moment.', 403);
      $email = strtolower(str($in['email'] ?? '', 160)); $name = str($in['name'] ?? '', 80); $pass = (string) ($in['password'] ?? '');
      if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Enter a valid email address.');
      if ($name === '') fail('Enter your name.');
      if (strlen($pass) < 8 || strlen($pass) > 200) fail('Use a password of at least 8 characters.');
      if (q('SELECT 1 FROM users WHERE email = ?', [$email])->fetchColumn()) fail('That email already has an account. Sign in instead.', 409);
      $id = rid('u'); $role = ($a === 'setup') ? 'admin' : 'member';
      q('INSERT INTO users (id, email, pass, name, role, status, verified, disc, country, city, stage, created, last) VALUES (?, ?, ?, ?, ?, "Active", ?, ?, ?, ?, ?, ?, ?)', [$id, $email, password_hash($pass, PASSWORD_DEFAULT), $name, $role, $role === 'admin' ? 1 : 0, str($in['disc'] ?? 'crd', 10), str($in['country'] ?? '', 60), str($in['city'] ?? '', 60), str($in['stage'] ?? '', 40), time(), time()]);
      if ($role === 'member') note($id, 'account', 'Welcome to BIM Professionals Community. An administrator verifies new accounts; until then everything works, but your profile shows as unverified.', 'settings.html#account');
      startSession($id); bump();
      out(['ok' => true, 'id' => $id]);
    case 'login':
      $in = input(); limit('login', 12, 600);
      $u = q('SELECT * FROM users WHERE email = ?', [strtolower(str($in['email'] ?? '', 160))])->fetch();
      if (!$u || !password_verify((string) ($in['password'] ?? ''), $u['pass'])) fail('Email or password is wrong.', 401);
      if (memberStatus($u['id']) === 'Suspended') fail('This account is suspended. Contact the moderators.', 403);
      if (password_needs_rehash($u['pass'], PASSWORD_DEFAULT)) q('UPDATE users SET pass = ? WHERE id = ?', [password_hash((string) $in['password'], PASSWORD_DEFAULT), $u['id']]);
      startSession($u['id']); q('UPDATE users SET last = ? WHERE id = ?', [time(), $u['id']]);
      out(['ok' => true, 'id' => $u['id']]);
    case 'contact':
      $in = input(); limit('contact', 6, 3600); $u = viewer();
      $d = ['topic' => str($in['topic'] ?? '', 40), 'name' => str($in['name'] ?? '', 80), 'email' => str($in['email'] ?? '', 160), 'msg' => str($in['msg'] ?? '', 4000), 'extra' => str($in['extra'] ?? '', 200), 'ts' => ms(), 'status' => 'Open'];
      if ($d['name'] === '' || !filter_var($d['email'], FILTER_VALIDATE_EMAIL) || mb_strlen($d['msg']) < 20) fail('Add your name, a valid email and a message of at least 20 characters.');
      $id = rid('ct-'); $d['id'] = $id; $d['by'] = $u['id'] ?? 'visitor';
      q('INSERT INTO items (kind, id, owner, data, created, updated) VALUES ("contacts", ?, ?, ?, ?, ?)', [$id, $u['id'] ?? 'visitor', json_encode($d, JSON_UNESCAPED_UNICODE), time(), time()]);
      foreach (q('SELECT id FROM users WHERE role IN ("admin", "moderator")')->fetchAll(PDO::FETCH_COLUMN) as $a) note($a, 'account', 'New contact message from ' . $d['name'] . ' (' . $d['topic'] . ').', 'admin.html#inbox');
      bump(); out(['ok' => true]);
    case 'quote':
      $in = input(); limit('quote', 8, 3600); $u = viewer();
      $list = fn($v, $n) => array_values(array_slice(array_map(fn($x) => str($x, 60), array_filter(is_array($v) ? $v : [], 'is_string')), 0, $n));
      $d = ['services' => $list($in['services'] ?? [], 12), 'inputs' => $list($in['inputs'] ?? [], 10), 'model' => str($in['model'] ?? '', 30), 'title' => str($in['project'] ?? '', 120), 'sector' => str($in['sector'] ?? '', 60),
        'location' => str($in['location'] ?? '', 120), 'stage' => str($in['stage'] ?? '', 40), 'area' => str($in['area'] ?? '', 40), 'lod' => str($in['lod'] ?? '', 40), 'standard' => str($in['standard'] ?? '', 60),
        'start' => str($in['start'] ?? '', 20), 'deadline' => str($in['deadline'] ?? '', 20), 'budget' => str($in['budget'] ?? '', 40), 'msg' => str($in['msg'] ?? '', 5000),
        'name' => str($in['name'] ?? '', 80), 'company' => str($in['company'] ?? '', 120), 'email' => str($in['email'] ?? '', 160), 'phone' => str($in['phone'] ?? '', 40), 'nda' => !empty($in['nda']), 'ts' => ms(), 'status' => 'New'];
      if (!$d['services']) fail('Choose at least one service.');
      if ($d['name'] === '' || !filter_var($d['email'], FILTER_VALIDATE_EMAIL)) fail('Add your name and a valid email so we can send the proposal.');
      if (mb_strlen($d['msg']) < 20) fail('Describe the project in at least 20 characters.');
      $d = scrub($d); $id = rid('qt-'); $d['id'] = $id; $d['by'] = $u['id'] ?? 'visitor'; $d['status'] = 'New'; $d['ts'] = ms();
      q('INSERT INTO items (kind, id, owner, data, created, updated) VALUES ("quotes", ?, ?, ?, ?, ?)', [$id, $u['id'] ?? 'visitor', json_encode($d, JSON_UNESCAPED_UNICODE), time(), time()]);
      foreach (q('SELECT id FROM users WHERE role IN ("admin", "moderator")')->fetchAll(PDO::FETCH_COLUMN) as $a) note($a, 'account', 'New quote request from ' . $d['name'] . ($d['company'] !== '' ? ' (' . $d['company'] . ')' : '') . ': ' . implode(', ', $d['services']) . '.', 'admin.html#quotes');
      bump(); out(['ok' => true, 'id' => $id]);
    case 'logout':
      $tok = $_COOKIE[COOKIE] ?? ''; if ($tok) q('DELETE FROM sessions WHERE token = ?', [hash('sha256', $tok)]);
      setCookie_('', time() - 3600); out(['ok' => true]);
    case 'password':
      $u = needUser(); $in = input(); limit('password', 8, 600);
      if (!password_verify((string) ($in['old'] ?? ''), $u['pass'])) fail('Your current password is wrong.', 403);
      if (strlen((string) ($in['new'] ?? '')) < 8) fail('Use a new password of at least 8 characters.');
      q('UPDATE users SET pass = ? WHERE id = ?', [password_hash((string) $in['new'], PASSWORD_DEFAULT), $u['id']]);
      out(['ok' => true]);
    case 'sync':
      $u = needUser(); $in = input(); $st = memberStatus($u['id']);
      if ($st === 'Suspended') fail('This account is suspended.', 403);
      $ops = is_array($in['ops'] ?? null) ? array_slice($in['ops'], 0, 200) : [];
      $errors = [];
      db()->beginTransaction();
      foreach ($ops as $i => $op) {
        try {
          match ($op['t'] ?? '') { 'kv' => opKv($u, $op), 'put' => opPut($u, $op, $st), 'del' => opDel($u, $op), 'msg' => opMsg($u, $op), 'glob' => opGlob($u, $op), 'me' => opMe($u, $op), default => throw new Exception('Unknown change.') };
        } catch (Exception $e) { $errors[] = ['i' => $i, 'error' => $e->getMessage()]; }
      }
      if (count($errors) < count($ops)) bump();
      db()->commit();
      out(['ok' => true, 'rev' => rev(), 'errors' => $errors]);
    case 'admin-user':
      $u = needUser(); if (!isAdmin($u)) fail('Administrators only.', 403); $in = input();
      $t = q('SELECT * FROM users WHERE id = ?', [str($in['id'] ?? '', 40)])->fetch(); if (!$t) fail('No such member.', 404);
      $op = (string) ($in['op'] ?? '');
      if ($op === 'verify') { q('UPDATE users SET verified = ? WHERE id = ?', [empty($in['value']) ? 0 : 1, $t['id']]); if (!empty($in['value'])) note($t['id'], 'account', 'Your account is verified.', 'settings.html#account'); }
      elseif ($op === 'status') { $v = in_array($in['value'] ?? '', ['Active', 'Restricted', 'Suspended'], true) ? $in['value'] : 'Active'; if ($t['id'] === $u['id']) fail('You cannot change your own status.'); q('UPDATE users SET status = ? WHERE id = ?', [$v, $t['id']]); if ($v === 'Suspended') q('DELETE FROM sessions WHERE uid = ?', [$t['id']]); }
      elseif ($op === 'role') { if ($u['role'] !== 'admin') fail('Only full administrators can change roles.', 403); if ($t['id'] === $u['id']) fail('You cannot change your own role.'); $v = in_array($in['value'] ?? '', ['member', 'moderator', 'admin'], true) ? $in['value'] : 'member'; q('UPDATE users SET role = ? WHERE id = ?', [$v, $t['id']]); }
      elseif ($op === 'password') { $p = (string) ($in['value'] ?? ''); if (strlen($p) < 8) fail('Use at least 8 characters.'); q('UPDATE users SET pass = ? WHERE id = ?', [password_hash($p, PASSWORD_DEFAULT), $t['id']]); q('DELETE FROM sessions WHERE uid = ?', [$t['id']]); }
      else fail('Unknown action.');
      bump(); out(['ok' => true]);
    case 'delete-account':
      $u = needUser(); $in = input();
      if (!password_verify((string) ($in['password'] ?? ''), $u['pass'])) fail('Your password is wrong.', 403);
      if ($u['role'] === 'admin' && (int) q('SELECT COUNT(*) FROM users WHERE role = "admin"')->fetchColumn() < 2) fail('You are the only administrator. Make someone else an administrator first.');
      db()->beginTransaction();
      if (($in['keep'] ?? '') === 'anon') {
        foreach (q('SELECT kind, id, data FROM items WHERE owner = ? AND kind IN ("posts", "comments", "questions", "answers")', [$u['id']])->fetchAll() as $r) { $d = json_decode($r['data'], true); $d['by'] = 'deleted'; q('UPDATE items SET owner = "deleted", data = ? WHERE kind = ? AND id = ?', [json_encode($d, JSON_UNESCAPED_UNICODE), $r['kind'], $r['id']]); }
      }
      q('DELETE FROM items WHERE owner = ?', [$u['id']]); q('DELETE FROM kv WHERE uid = ?', [$u['id']]);
      q('DELETE FROM msgs WHERE sender = ? OR recip = ?', [$u['id'], $u['id']]); q('DELETE FROM sessions WHERE uid = ?', [$u['id']]); q('DELETE FROM users WHERE id = ?', [$u['id']]);
      bump(); db()->commit(); setCookie_('', time() - 3600); out(['ok' => true]);
    default:
      fail('Unknown action.', 404);
  }
} catch (PDOException $e) {
  if (db()->inTransaction()) db()->rollBack();
  error_log('BPC: ' . $e->getMessage());
  fail('The database is busy or unavailable. Try again in a moment.', 500);
}
