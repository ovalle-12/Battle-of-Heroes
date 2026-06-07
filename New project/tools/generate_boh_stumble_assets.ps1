Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Hex4([string]$h) {
  $c = $h.TrimStart("#")
  @(
    [Math]::Round(([Convert]::ToInt32($c.Substring(0, 2), 16) / 255.0), 6),
    [Math]::Round(([Convert]::ToInt32($c.Substring(2, 2), 16) / 255.0), 6),
    [Math]::Round(([Convert]::ToInt32($c.Substring(4, 2), 16) / 255.0), 6),
    1.0
  )
}

function Quat([double]$xDeg, [double]$yDeg, [double]$zDeg) {
  $x = $xDeg * [Math]::PI / 180.0
  $y = $yDeg * [Math]::PI / 180.0
  $z = $zDeg * [Math]::PI / 180.0
  $cx = [Math]::Cos($x / 2.0); $sx = [Math]::Sin($x / 2.0)
  $cy = [Math]::Cos($y / 2.0); $sy = [Math]::Sin($y / 2.0)
  $cz = [Math]::Cos($z / 2.0); $sz = [Math]::Sin($z / 2.0)
  @(
    [Math]::Round((($sx * $cy * $cz) - ($cx * $sy * $sz)), 6),
    [Math]::Round((($cx * $sy * $cz) + ($sx * $cy * $sz)), 6),
    [Math]::Round((($cx * $cy * $sz) - ($sx * $sy * $cz)), 6),
    [Math]::Round((($cx * $cy * $cz) + ($sx * $sy * $sz)), 6)
  )
}

function Norm([double]$x, [double]$y, [double]$z) {
  $l = [Math]::Sqrt(($x * $x) + ($y * $y) + ($z * $z))
  if ($l -lt 0.00001) { return @(0.0, 1.0, 0.0) }
  @([Math]::Round(($x / $l), 6), [Math]::Round(($y / $l), 6), [Math]::Round(($z / $l), 6))
}

function SphereGeo([int]$seg = 18, [int]$rings = 10) {
  $p = [System.Collections.Generic.List[double]]::new()
  $n = [System.Collections.Generic.List[double]]::new()
  $i = [System.Collections.Generic.List[uint16]]::new()
  for ($r = 0; $r -le $rings; $r++) {
    $v = $r / $rings
    $th = $v * [Math]::PI
    $y = [Math]::Cos($th) * 0.5
    $rr = [Math]::Sin($th) * 0.5
    for ($s = 0; $s -le $seg; $s++) {
      $u = $s / $seg
      $ph = $u * [Math]::PI * 2.0
      $x = [Math]::Cos($ph) * $rr
      $z = [Math]::Sin($ph) * $rr
      $p.Add([Math]::Round($x, 6)); $p.Add([Math]::Round($y, 6)); $p.Add([Math]::Round($z, 6))
      $nn = Norm $x $y $z
      $n.Add($nn[0]); $n.Add($nn[1]); $n.Add($nn[2])
    }
  }
  $st = $seg + 1
  for ($r = 0; $r -lt $rings; $r++) {
    for ($s = 0; $s -lt $seg; $s++) {
      $a = [uint16](($r * $st) + $s); $b = [uint16]((($r + 1) * $st) + $s)
      $c = [uint16]((($r + 1) * $st) + $s + 1); $d = [uint16](($r * $st) + $s + 1)
      $i.Add($a); $i.Add($b); $i.Add($d); $i.Add($d); $i.Add($b); $i.Add($c)
    }
  }
  @{
    p = $p; n = $n; i = $i
    pmin = @(-0.5, -0.5, -0.5); pmax = @(0.5, 0.5, 0.5)
    nmin = @(-1.0, -1.0, -1.0); nmax = @(1.0, 1.0, 1.0)
    imin = 0; imax = [int]($p.Count / 3 - 1)
  }
}

function BoxGeo() {
  $faces = @(
    @{ n = @(0, 0, 1); v = @(@(-0.5, -0.5, 0.5), @(0.5, -0.5, 0.5), @(0.5, 0.5, 0.5), @(-0.5, 0.5, 0.5)) },
    @{ n = @(0, 0, -1); v = @(@(0.5, -0.5, -0.5), @(-0.5, -0.5, -0.5), @(-0.5, 0.5, -0.5), @(0.5, 0.5, -0.5)) },
    @{ n = @(-1, 0, 0); v = @(@(-0.5, -0.5, -0.5), @(-0.5, -0.5, 0.5), @(-0.5, 0.5, 0.5), @(-0.5, 0.5, -0.5)) },
    @{ n = @(1, 0, 0); v = @(@(0.5, -0.5, 0.5), @(0.5, -0.5, -0.5), @(0.5, 0.5, -0.5), @(0.5, 0.5, 0.5)) },
    @{ n = @(0, 1, 0); v = @(@(-0.5, 0.5, 0.5), @(0.5, 0.5, 0.5), @(0.5, 0.5, -0.5), @(-0.5, 0.5, -0.5)) },
    @{ n = @(0, -1, 0); v = @(@(-0.5, -0.5, -0.5), @(0.5, -0.5, -0.5), @(0.5, -0.5, 0.5), @(-0.5, -0.5, 0.5)) }
  )
  $p = [System.Collections.Generic.List[double]]::new()
  $n = [System.Collections.Generic.List[double]]::new()
  $i = [System.Collections.Generic.List[uint16]]::new()
  $idx = 0
  foreach ($f in $faces) {
    foreach ($v in $f.v) {
      $p.Add([double]$v[0]); $p.Add([double]$v[1]); $p.Add([double]$v[2])
      $n.Add([double]$f.n[0]); $n.Add([double]$f.n[1]); $n.Add([double]$f.n[2])
    }
    $i.Add([uint16]($idx + 0)); $i.Add([uint16]($idx + 1)); $i.Add([uint16]($idx + 2))
    $i.Add([uint16]($idx + 0)); $i.Add([uint16]($idx + 2)); $i.Add([uint16]($idx + 3))
    $idx += 4
  }
  @{
    p = $p; n = $n; i = $i
    pmin = @(-0.5, -0.5, -0.5); pmax = @(0.5, 0.5, 0.5)
    nmin = @(-1.0, -1.0, -1.0); nmax = @(1.0, 1.0, 1.0)
    imin = 0; imax = 23
  }
}

function S($name, $mat, $t, $s, $r = @(0, 0, 0)) { @{ n = $name; sh = "sphere"; m = $mat; t = $t; s = $s; r = $r } }
function B($name, $mat, $t, $s, $r = @(0, 0, 0)) { @{ n = $name; sh = "box"; m = $mat; t = $t; s = $s; r = $r } }

function AddFloat3($buf, $bvs, $acc, $vals, $min, $max, $name) {
  $bytes = [System.Collections.Generic.List[byte]]::new()
  foreach ($v in $vals) { foreach ($b in [BitConverter]::GetBytes([single]$v)) { $bytes.Add($b) } }
  while (($buf.Count % 4) -ne 0) { $buf.Add(0) }
  $off = $buf.Count
  foreach ($b in $bytes) { $buf.Add($b) }
  while (($buf.Count % 4) -ne 0) { $buf.Add(0) }
  $bvs += @{ buffer = 0; byteOffset = $off; byteLength = $bytes.Count; target = 34962 }
  $acc += @{ name = $name; bufferView = ($bvs.Count - 1); componentType = 5126; count = [int]($vals.Count / 3); type = "VEC3"; min = $min; max = $max }
  @{ bvs = $bvs; acc = $acc; idx = ($acc.Count - 1) }
}

function AddU16($buf, $bvs, $acc, $vals, $min, $max, $name) {
  $bytes = [System.Collections.Generic.List[byte]]::new()
  foreach ($v in $vals) { foreach ($b in [BitConverter]::GetBytes([uint16]$v)) { $bytes.Add($b) } }
  while (($buf.Count % 4) -ne 0) { $buf.Add(0) }
  $off = $buf.Count
  foreach ($b in $bytes) { $buf.Add($b) }
  while (($buf.Count % 4) -ne 0) { $buf.Add(0) }
  $bvs += @{ buffer = 0; byteOffset = $off; byteLength = $bytes.Count; target = 34963 }
  $acc += @{ name = $name; bufferView = ($bvs.Count - 1); componentType = 5123; count = $vals.Count; type = "SCALAR"; min = @($min); max = @($max) }
  @{ bvs = $bvs; acc = $acc; idx = ($acc.Count - 1) }
}

function Human($id, $o) {
  $p = @(
    (S "${id}_Body" "primary" @(0, 1.46, 0) @($o.bx, $o.by, $o.bz)),
    (B "${id}_ChestBand" "secondary" @(0, 1.55, 0.52) @($o.cx, 0.24, 0.10)),
    (B "${id}_Belt" "accent" @(0, 1.02, 0.54) @($o.belt, 0.17, 0.10)),
    (S "${id}_Head" "skin" @(0, 2.62, 0.05) @($o.hx, $o.hy, $o.hz)),
    (S "${id}_HairCap" "hair" @(0, $o.hairY, -0.02) @($o.hcx, $o.hcy, $o.hcz)),
    (B "${id}_Visor" "accent_glow" @(0, 2.57, 0.63) @($o.vx, 0.11, 0.07)),
    (S "${id}_Arm_L" "primary" @(-0.84, 1.72, 0) @(0.28, 0.82, 0.30) @(0, 0, 18)),
    (S "${id}_Arm_R" "primary" @(0.84, 1.72, 0) @(0.28, 0.82, 0.30) @(0, 0, -18)),
    (S "${id}_Hand_L" "skin" @(-1.11, 1.03, 0.13) @(0.19, 0.19, 0.19)),
    (S "${id}_Hand_R" "skin" @(1.11, 1.03, 0.13) @(0.19, 0.19, 0.19)),
    (S "${id}_Leg_L" "primary" @(-0.38, 0.62, 0.02) @(0.32, 0.83, 0.34) @(0, 0, 4)),
    (S "${id}_Leg_R" "primary" @(0.38, 0.62, 0.02) @(0.32, 0.83, 0.34) @(0, 0, -4)),
    (S "${id}_Boot_L" "boots" @(-0.38, 0.13, 0.19) @(0.39, 0.23, 0.52)),
    (S "${id}_Boot_R" "boots" @(0.38, 0.13, 0.19) @(0.39, 0.23, 0.52))
  )
  foreach ($k in @("f", "hl", "hr", "bp", "ant", "scarf", "mask", "s1", "s2", "wh", "wb")) {
    if (-not $o.ContainsKey($k)) { continue }
    $cfg = $o[$k]
    $nm = switch ($k) { "f" { "HairFront" } "hl" { "HairLeft" } "hr" { "HairRight" } "bp" { "Backpack" } "ant" { "Antenna" } "scarf" { "Scarf" } "mask" { "Mask" } "s1" { "SwordBackA" } "s2" { "SwordBackB" } "wh" { "WeaponHandle" } default { "WeaponBlade" } }
    $p += (B "${id}_$nm" $cfg.m $cfg.t $cfg.s $cfg.r)
  }
  $p
}

function Robot($id, $o) {
  $p = @(
    (S "${id}_Body" "primary" @(0, $o.by, 0) @($o.bx, $o.bs, $o.bz)),
    (B "${id}_ChestPlate" "secondary" @(0, $o.cy, 0.56) @($o.cx, $o.cs, 0.13)),
    (B "${id}_Core" "accent_glow" @(0, $o.coreY, 0.67) @($o.coreX, 0.10, 0.05)),
    (S "${id}_Head" "primary" @(0, $o.hy, 0.05) @($o.hx, $o.hs, $o.hz)),
    (B "${id}_FacePlate" "secondary" @(0, $o.fy, 0.61) @($o.fx, $o.fs, 0.11)),
    (B "${id}_Visor" "glow" @(0, $o.vy, 0.71) @($o.vx, 0.10, 0.05)),
    (S "${id}_Arm_L" "secondary" @(-$o.ax, $o.ay, 0) @($o.asx, $o.asy, $o.asz) @(0, 0, $o.aa)),
    (S "${id}_Arm_R" "secondary" @($o.ax, $o.ay, 0) @($o.asx, $o.asy, $o.asz) @(0, 0, -$o.aa)),
    (S "${id}_Leg_L" "secondary" @(-$o.lx, $o.ly, 0.02) @($o.lsx, $o.lsy, $o.lsz) @(0, 0, 4)),
    (S "${id}_Leg_R" "secondary" @($o.lx, $o.ly, 0.02) @($o.lsx, $o.lsy, $o.lsz) @(0, 0, -4)),
    (S "${id}_Boot_L" "boots" @(-$o.lx, 0.14, 0.20) @($o.bsx, $o.bsy, $o.bsz)),
    (S "${id}_Boot_R" "boots" @($o.lx, 0.14, 0.20) @($o.bsx, $o.bsy, $o.bsz))
  )
  foreach ($k in @("sl", "sr", "bp", "w1", "w2", "ant")) {
    if (-not $o.ContainsKey($k)) { continue }
    $cfg = $o[$k]
    $nm = switch ($k) { "sl" { "ShoulderLeft" } "sr" { "ShoulderRight" } "bp" { "Backpack" } "w1" { "WeaponBody" } "w2" { "WeaponTip" } default { "Antenna" } }
    $p += (B "${id}_$nm" $cfg.m $cfg.t $cfg.s $cfg.r)
  }
  $p
}

function ExportGltf($c, [string]$outDir) {
  $buf = [System.Collections.Generic.List[byte]]::new(); $bvs = @(); $acc = @()
  $sg = SphereGeo; $bg = BoxGeo
  $a = AddFloat3 $buf $bvs $acc $sg.p $sg.pmin $sg.pmax "Sphere_Positions"; $bvs = $a.bvs; $acc = $a.acc; $sp = $a.idx
  $a = AddFloat3 $buf $bvs $acc $sg.n $sg.nmin $sg.nmax "Sphere_Normals"; $bvs = $a.bvs; $acc = $a.acc; $sn = $a.idx
  $a = AddU16 $buf $bvs $acc $sg.i $sg.imin $sg.imax "Sphere_Indices"; $bvs = $a.bvs; $acc = $a.acc; $si = $a.idx
  $a = AddFloat3 $buf $bvs $acc $bg.p $bg.pmin $bg.pmax "Box_Positions"; $bvs = $a.bvs; $acc = $a.acc; $bp = $a.idx
  $a = AddFloat3 $buf $bvs $acc $bg.n $bg.nmin $bg.nmax "Box_Normals"; $bvs = $a.bvs; $acc = $a.acc; $bn = $a.idx
  $a = AddU16 $buf $bvs $acc $bg.i $bg.imin $bg.imax "Box_Indices"; $bvs = $a.bvs; $acc = $a.acc; $bi = $a.idx
  $mats = @(); $mi = @{}
  foreach ($kv in $c.mats.GetEnumerator()) {
    $m = @{ name = $kv.Key; pbrMetallicRoughness = @{ baseColorFactor = (Hex4 $kv.Value.c); metallicFactor = $kv.Value.m; roughnessFactor = $kv.Value.r } }
    if ($kv.Value.ContainsKey("e")) { $m.emissiveFactor = (Hex4 $kv.Value.e)[0..2] }
    $mats += $m; $mi[$kv.Key] = $mats.Count - 1
  }
  $meshes = @(); $mx = @{}
  foreach ($part in $c.parts) {
    $k = "$($part.sh)|$($part.m)"; if ($mx.ContainsKey($k)) { continue }
    $isSphere = $part.sh -eq "sphere"
    $meshes += @{
      name = "$($c.id)_$k"
      primitives = @(@{
        attributes = @{ POSITION = $(if ($isSphere) { $sp } else { $bp }); NORMAL = $(if ($isSphere) { $sn } else { $bn }) }
        indices = $(if ($isSphere) { $si } else { $bi })
        material = $mi[$part.m]
      })
    }
    $mx[$k] = $meshes.Count - 1
  }
  $nodes = @(@{ name = $c.id; extras = @{ source = "Battle of Heroes"; style = "party-runner-chibi"; title = $c.title }; children = @() })
  $kids = @()
  foreach ($part in $c.parts) {
    $node = @{ name = $part.n; mesh = $mx["$($part.sh)|$($part.m)"]; translation = $part.t; scale = $part.s }
    if (($part.r[0] -ne 0) -or ($part.r[1] -ne 0) -or ($part.r[2] -ne 0)) { $node.rotation = Quat $part.r[0] $part.r[1] $part.r[2] }
    $nodes += $node; $kids += $nodes.Count - 1
  }
  $nodes[0].children = $kids
  $gltf = @{
    asset = @{ version = "2.0"; generator = "Codex BOH Stumble Pack" }
    scene = 0
    scenes = @(@{ name = $c.id; nodes = @(0) })
    nodes = $nodes; meshes = $meshes; materials = $mats; accessors = $acc; bufferViews = $bvs
    buffers = @(@{ uri = "$($c.base).bin"; byteLength = $buf.Count })
  }
  [IO.File]::WriteAllBytes((Join-Path $outDir "$($c.base).bin"), $buf.ToArray())
  [IO.File]::WriteAllText((Join-Path $outDir "$($c.base).gltf"), ($gltf | ConvertTo-Json -Depth 15), [Text.UTF8Encoding]::new($false))
}

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root "assets\\boh-stumble-3d"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$chars = @(
  @{
    id = "Jack"; base = "jack_stumble_3d"; title = "Asalto de choque"
    mats = @{
      primary = @{ c = "#ffffff"; m = 0.04; r = 0.86 }; secondary = @{ c = "#ef5267"; m = 0.08; r = 0.72 }
      accent = @{ c = "#69d8ff"; m = 0.12; r = 0.45 }; accent_glow = @{ c = "#69d8ff"; m = 0.05; r = 0.30; e = "#79e7ff" }
      skin = @{ c = "#f2c59b"; m = 0.0; r = 0.96 }; hair = @{ c = "#c23a7b"; m = 0.02; r = 0.74 }
      boots = @{ c = "#ffffff"; m = 0.12; r = 0.44 }; weapon = @{ c = "#ffd76b"; m = 0.28; r = 0.33 }
      trim = @{ c = "#101321"; m = 0.12; r = 0.42 }
    }
    parts = (Human "Jack" @{
      bx = 1.23; by = 1.42; bz = 0.95; cx = 0.82; belt = 0.92; hx = 0.84; hy = 0.92; hz = 0.82
      hairY = 2.93; hcx = 0.92; hcy = 0.34; hcz = 0.86; vx = 0.50
      f = @{ m = "hair"; t = @(0, 3.13, 0.08); s = @(0.18, 0.26, 0.28); r = @(0, 0, 0) }
      wh = @{ m = "trim"; t = @(1.22, 1.16, 0.12); s = @(0.08, 0.54, 0.08); r = @(0, 0, -12) }
      wb = @{ m = "weapon"; t = @(1.34, 1.57, 0.16); s = @(0.28, 0.24, 0.42); r = @(0, 0, -12) }
    })
  },
  @{
    id = "Sarah"; base = "sarah_stumble_3d"; title = "Cazadora de plasma"
    mats = @{
      primary = @{ c = "#ffffff"; m = 0.03; r = 0.88 }; secondary = @{ c = "#ff6e8a"; m = 0.08; r = 0.72 }
      accent = @{ c = "#ffdc6a"; m = 0.18; r = 0.38 }; accent_glow = @{ c = "#ffdc6a"; m = 0.08; r = 0.26; e = "#ff7dc4" }
      skin = @{ c = "#f4c5a1"; m = 0.0; r = 0.96 }; hair = @{ c = "#ff5ab6"; m = 0.03; r = 0.72 }
      boots = @{ c = "#ffffff"; m = 0.12; r = 0.44 }; weapon = @{ c = "#dffcff"; m = 0.20; r = 0.22 }
      trim = @{ c = "#111323"; m = 0.12; r = 0.42 }
    }
    parts = (Human "Sarah" @{
      bx = 1.15; by = 1.38; bz = 0.92; cx = 0.74; belt = 0.84; hx = 0.82; hy = 0.90; hz = 0.80
      hairY = 2.96; hcx = 0.86; hcy = 0.34; hcz = 0.80; vx = 0.56
      hl = @{ m = "hair"; t = @(-0.56, 2.48, 0.04); s = @(0.18, 0.54, 0.18); r = @(0, 0, 12) }
      hr = @{ m = "hair"; t = @(0.48, 2.44, 0.02); s = @(0.12, 0.46, 0.12); r = @(0, 0, -14) }
      scarf = @{ m = "secondary"; t = @(0, 1.78, -0.50); s = @(0.18, 0.44, 0.16); r = @(26, 0, 0) }
      wh = @{ m = "trim"; t = @(1.18, 1.18, 0.10); s = @(0.06, 0.48, 0.06); r = @(0, 0, -18) }
      wb = @{ m = "weapon"; t = @(1.28, 1.52, 0.18); s = @(0.10, 0.40, 0.12); r = @(0, 0, -18) }
    })
  },
  @{
    id = "Lily"; base = "lily_stumble_3d"; title = "Ingeniera tactica"
    mats = @{
      primary = @{ c = "#edf7ff"; m = 0.04; r = 0.84 }; secondary = @{ c = "#46a7ff"; m = 0.18; r = 0.40 }
      accent = @{ c = "#ffd75d"; m = 0.22; r = 0.35 }; accent_glow = @{ c = "#ffd75d"; m = 0.08; r = 0.26; e = "#8fe8ff" }
      skin = @{ c = "#f2c7a7"; m = 0.0; r = 0.96 }; hair = @{ c = "#ffbf58"; m = 0.04; r = 0.70 }
      boots = @{ c = "#ffffff"; m = 0.12; r = 0.42 }; weapon = @{ c = "#89f2ff"; m = 0.18; r = 0.24; e = "#8fe8ff" }
      trim = @{ c = "#121526"; m = 0.12; r = 0.42 }
    }
    parts = (Human "Lily" @{
      bx = 1.18; by = 1.40; bz = 0.93; cx = 0.80; belt = 0.88; hx = 0.82; hy = 0.90; hz = 0.80
      hairY = 2.93; hcx = 0.88; hcy = 0.34; hcz = 0.82; vx = 0.60
      f = @{ m = "hair"; t = @(0, 3.07, 0.12); s = @(0.20, 0.18, 0.22); r = @(0, 0, 0) }
      bp = @{ m = "secondary"; t = @(0, 1.44, -0.56); s = @(0.56, 0.62, 0.26); r = @(0, 0, 0) }
      ant = @{ m = "weapon"; t = @(0.18, 1.96, -0.52); s = @(0.10, 0.18, 0.10); r = @(0, 0, 0) }
      wh = @{ m = "trim"; t = @(1.20, 1.16, 0.10); s = @(0.08, 0.42, 0.08); r = @(0, 0, -12) }
      wb = @{ m = "weapon"; t = @(1.34, 1.45, 0.18); s = @(0.28, 0.12, 0.20); r = @(0, 0, -12) }
    })
  },
  @{
    id = "R.E.D"; base = "red_stumble_3d"; title = "Droide de asalto"
    mats = @{
      primary = @{ c = "#f3f6ff"; m = 0.30; r = 0.30 }; secondary = @{ c = "#ff506a"; m = 0.34; r = 0.26 }
      accent_glow = @{ c = "#9bedff"; m = 0.08; r = 0.20; e = "#7deeff" }; glow = @{ c = "#9bedff"; m = 0.08; r = 0.18; e = "#7deeff" }
      boots = @{ c = "#1a2037"; m = 0.42; r = 0.22 }; weapon = @{ c = "#9bedff"; m = 0.28; r = 0.18; e = "#7deeff" }
      trim = @{ c = "#101321"; m = 0.34; r = 0.24 }
    }
    parts = (Robot "RED" @{
      by = 1.48; bx = 1.22; bs = 1.42; bz = 0.98; cy = 1.56; cx = 0.86; cs = 0.34; coreY = 1.26; coreX = 0.28
      hy = 2.60; hx = 0.84; hs = 0.88; hz = 0.80; fy = 2.58; fx = 0.64; fs = 0.28; vy = 2.60; vx = 0.42
      ax = 0.86; ay = 1.72; asx = 0.30; asy = 0.82; asz = 0.32; aa = 18; lx = 0.38; ly = 0.64; lsx = 0.34; lsy = 0.84; lsz = 0.36
      bsx = 0.40; bsy = 0.23; bsz = 0.54
      sl = @{ m = "primary"; t = @(-0.82, 1.98, 0.20); s = @(0.24, 0.20, 0.28); r = @(0, 0, 12) }
      sr = @{ m = "primary"; t = @(0.82, 1.98, 0.20); s = @(0.24, 0.20, 0.28); r = @(0, 0, -12) }
      w1 = @{ m = "secondary"; t = @(1.20, 1.36, 0.18); s = @(0.18, 0.42, 0.22); r = @(0, 0, -10) }
      w2 = @{ m = "weapon"; t = @(1.44, 1.52, 0.26); s = @(0.18, 0.14, 0.22); r = @(0, 0, -10) }
    })
  },
  @{
    id = "Faitan"; base = "faitan_stumble_3d"; title = "Ninja de doble filo"
    mats = @{
      primary = @{ c = "#16223f"; m = 0.12; r = 0.62 }; secondary = @{ c = "#19d3c4"; m = 0.18; r = 0.34 }
      accent = @{ c = "#ffffff"; m = 0.10; r = 0.38 }; accent_glow = @{ c = "#64fff0"; m = 0.06; r = 0.20; e = "#64fff0" }
      skin = @{ c = "#f3c7a4"; m = 0.0; r = 0.96 }; hair = @{ c = "#12213c"; m = 0.08; r = 0.58 }
      boots = @{ c = "#0d1020"; m = 0.18; r = 0.32 }; weapon = @{ c = "#dfffff"; m = 0.28; r = 0.16 }
      trim = @{ c = "#0d1020"; m = 0.14; r = 0.30 }
    }
    parts = (Human "Faitan" @{
      bx = 1.16; by = 1.40; bz = 0.94; cx = 0.76; belt = 0.90; hx = 0.82; hy = 0.90; hz = 0.80
      hairY = 2.94; hcx = 0.90; hcy = 0.42; hcz = 0.84; vx = 0.48
      mask = @{ m = "secondary"; t = @(0, 2.36, 0.60); s = @(0.56, 0.18, 0.08); r = @(0, 0, 0) }
      s1 = @{ m = "weapon"; t = @(-0.18, 1.82, -0.42); s = @(0.08, 0.88, 0.08); r = @(0, 0, 36) }
      s2 = @{ m = "weapon"; t = @(0.18, 1.82, -0.42); s = @(0.08, 0.88, 0.08); r = @(0, 0, -36) }
      wh = @{ m = "trim"; t = @(1.18, 1.14, 0.12); s = @(0.06, 0.40, 0.06); r = @(0, 0, -24) }
      wb = @{ m = "weapon"; t = @(1.30, 1.44, 0.20); s = @(0.08, 0.48, 0.08); r = @(0, 0, -24) }
    })
  },
  @{
    id = "G.R.E.Y"; base = "grey_stumble_3d"; title = "Droide de practica"
    mats = @{
      primary = @{ c = "#bfc9db"; m = 0.26; r = 0.36 }; secondary = @{ c = "#6f7b95"; m = 0.32; r = 0.26 }
      accent_glow = @{ c = "#dfe9ff"; m = 0.08; r = 0.20; e = "#dfe9ff" }; glow = @{ c = "#dfe9ff"; m = 0.08; r = 0.16; e = "#dfe9ff" }
      boots = @{ c = "#0d1020"; m = 0.32; r = 0.24 }; weapon = @{ c = "#dfe9ff"; m = 0.26; r = 0.18 }
      trim = @{ c = "#0f1321"; m = 0.30; r = 0.24 }
    }
    parts = (Robot "GREY" @{
      by = 1.44; bx = 1.18; bs = 1.36; bz = 0.94; cy = 1.52; cx = 0.82; cs = 0.30; coreY = 1.26; coreX = 0.24
      hy = 2.56; hx = 0.80; hs = 0.84; hz = 0.76; fy = 2.54; fx = 0.58; fs = 0.24; vy = 2.56; vx = 0.34
      ax = 0.82; ay = 1.68; asx = 0.28; asy = 0.78; asz = 0.30; aa = 15; lx = 0.36; ly = 0.62; lsx = 0.31; lsy = 0.80; lsz = 0.34
      bsx = 0.38; bsy = 0.22; bsz = 0.50
      w1 = @{ m = "trim"; t = @(1.10, 1.12, 0.12); s = @(0.06, 0.34, 0.06); r = @(0, 0, -12) }
      w2 = @{ m = "weapon"; t = @(1.22, 1.34, 0.16); s = @(0.10, 0.20, 0.10); r = @(0, 0, -12) }
    })
  },
  @{
    id = "B.L.A.C.K"; base = "black_stumble_3d"; title = "Droide malvado"
    mats = @{
      primary = @{ c = "#1a2239"; m = 0.34; r = 0.24 }; secondary = @{ c = "#3d4b6d"; m = 0.40; r = 0.22 }
      accent_glow = @{ c = "#f3f7ff"; m = 0.08; r = 0.20; e = "#7be0ff" }; glow = @{ c = "#7be0ff"; m = 0.08; r = 0.16; e = "#7be0ff" }
      boots = @{ c = "#090d18"; m = 0.40; r = 0.20 }; weapon = @{ c = "#dfe6ff"; m = 0.28; r = 0.18 }
      trim = @{ c = "#0c0f1e"; m = 0.40; r = 0.22 }
    }
    parts = (Robot "BLACK" @{
      by = 1.50; bx = 1.28; bs = 1.46; bz = 1.00; cy = 1.58; cx = 0.92; cs = 0.36; coreY = 1.28; coreX = 0.26
      hy = 2.64; hx = 0.86; hs = 0.90; hz = 0.82; fy = 2.62; fx = 0.62; fs = 0.28; vy = 2.64; vx = 0.40
      ax = 0.90; ay = 1.74; asx = 0.32; asy = 0.84; asz = 0.34; aa = 20; lx = 0.40; ly = 0.64; lsx = 0.34; lsy = 0.84; lsz = 0.36
      bsx = 0.42; bsy = 0.24; bsz = 0.54
      sl = @{ m = "primary"; t = @(-0.90, 2.02, 0.18); s = @(0.28, 0.22, 0.30); r = @(0, 0, 18) }
      sr = @{ m = "primary"; t = @(0.90, 2.02, 0.18); s = @(0.28, 0.22, 0.30); r = @(0, 0, -18) }
      w1 = @{ m = "trim"; t = @(1.22, 1.18, 0.10); s = @(0.08, 0.44, 0.08); r = @(0, 0, -14) }
      w2 = @{ m = "weapon"; t = @(1.36, 1.52, 0.18); s = @(0.12, 0.30, 0.14); r = @(0, 0, -14) }
    })
  },
  @{
    id = "D.A.R.K"; base = "dark_stumble_3d"; title = "Miniboss de asedio"
    mats = @{
      primary = @{ c = "#171f35"; m = 0.34; r = 0.24 }; secondary = @{ c = "#0d0f19"; m = 0.42; r = 0.20 }
      accent_glow = @{ c = "#ff6c8c"; m = 0.08; r = 0.18; e = "#9af5ff" }; glow = @{ c = "#7ef0ff"; m = 0.08; r = 0.16; e = "#9af5ff" }
      boots = @{ c = "#04060c"; m = 0.44; r = 0.18 }; weapon = @{ c = "#7ef0ff"; m = 0.30; r = 0.16; e = "#9af5ff" }
      trim = @{ c = "#05070f"; m = 0.42; r = 0.20 }
    }
    parts = (Robot "DARK" @{
      by = 1.62; bx = 1.44; bs = 1.62; bz = 1.08; cy = 1.72; cx = 1.02; cs = 0.40; coreY = 1.38; coreX = 0.34
      hy = 2.84; hx = 0.98; hs = 1.00; hz = 0.92; fy = 2.82; fx = 0.72; fs = 0.32; vy = 2.84; vx = 0.48
      ax = 1.00; ay = 1.88; asx = 0.36; asy = 0.94; asz = 0.38; aa = 18; lx = 0.44; ly = 0.72; lsx = 0.38; lsy = 0.92; lsz = 0.40
      bsx = 0.46; bsy = 0.26; bsz = 0.58
      sl = @{ m = "primary"; t = @(-1.02, 2.18, 0.18); s = @(0.34, 0.24, 0.34); r = @(0, 0, 18) }
      sr = @{ m = "primary"; t = @(1.02, 2.18, 0.18); s = @(0.34, 0.24, 0.34); r = @(0, 0, -18) }
      bp = @{ m = "secondary"; t = @(0, 1.72, -0.62); s = @(0.70, 0.70, 0.34); r = @(0, 0, 0) }
      w1 = @{ m = "trim"; t = @(1.44, 1.62, 0.24); s = @(0.28, 0.52, 0.34); r = @(0, 0, -8) }
      w2 = @{ m = "weapon"; t = @(1.78, 1.76, 0.34); s = @(0.24, 0.18, 0.28); r = @(0, 0, -8) }
      ant = @{ m = "accent_glow"; t = @(0, 2.24, -0.56); s = @(0.14, 0.24, 0.14); r = @(0, 0, 0) }
    })
  }
)

foreach ($c in $chars) { ExportGltf $c $outDir }
$manifest = @{ pack = "Battle of Heroes Stumble 3D Pack"; format = "glTF 2.0"; orientation = "+Y up, +Z forward"; style = "party-runner-chibi"; characters = @() }
foreach ($c in $chars) { $manifest.characters += @{ id = $c.id; title = $c.title; gltf = "$($c.base).gltf"; bin = "$($c.base).bin" } }
[IO.File]::WriteAllText((Join-Path $outDir "pack-manifest.json"), ($manifest | ConvertTo-Json -Depth 8), [Text.UTF8Encoding]::new($false))
