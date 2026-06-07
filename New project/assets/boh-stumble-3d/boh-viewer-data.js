window.BOHViewerData = (() => {
  const S = (n, m, t, s, r = [0, 0, 0]) => ({ n, sh: "sphere", m, t, s, r });
  const B = (n, m, t, s, r = [0, 0, 0]) => ({ n, sh: "box", m, t, s, r });

  function human(id, o) {
    const p = [
      S(`${id}_Body`, "primary", [0, 1.46, 0], [o.bx, o.by, o.bz]),
      B(`${id}_ChestBand`, "secondary", [0, 1.55, 0.52], [o.cx, 0.24, 0.10]),
      B(`${id}_Belt`, "accent", [0, 1.02, 0.54], [o.belt, 0.17, 0.10]),
      S(`${id}_Head`, "skin", [0, 2.62, 0.05], [o.hx, o.hy, o.hz]),
      S(`${id}_HairCap`, "hair", [0, o.hairY, -0.02], [o.hcx, o.hcy, o.hcz]),
      B(`${id}_Visor`, "accent_glow", [0, 2.57, 0.63], [o.vx, 0.11, 0.07]),
      S(`${id}_Arm_L`, "primary", [-0.84, 1.72, 0], [0.28, 0.82, 0.30], [0, 0, 18]),
      S(`${id}_Arm_R`, "primary", [0.84, 1.72, 0], [0.28, 0.82, 0.30], [0, 0, -18]),
      S(`${id}_Hand_L`, "skin", [-1.11, 1.03, 0.13], [0.19, 0.19, 0.19]),
      S(`${id}_Hand_R`, "skin", [1.11, 1.03, 0.13], [0.19, 0.19, 0.19]),
      S(`${id}_Leg_L`, "primary", [-0.38, 0.62, 0.02], [0.32, 0.83, 0.34], [0, 0, 4]),
      S(`${id}_Leg_R`, "primary", [0.38, 0.62, 0.02], [0.32, 0.83, 0.34], [0, 0, -4]),
      S(`${id}_Boot_L`, "boots", [-0.38, 0.13, 0.19], [0.39, 0.23, 0.52]),
      S(`${id}_Boot_R`, "boots", [0.38, 0.13, 0.19], [0.39, 0.23, 0.52])
    ];
    if (o.f) p.push(B(`${id}_HairFront`, o.f.m, o.f.t, o.f.s, o.f.r));
    if (o.hl) p.push(B(`${id}_HairLeft`, o.hl.m, o.hl.t, o.hl.s, o.hl.r));
    if (o.hr) p.push(B(`${id}_HairRight`, o.hr.m, o.hr.t, o.hr.s, o.hr.r));
    if (o.bp) p.push(B(`${id}_Backpack`, o.bp.m, o.bp.t, o.bp.s, o.bp.r));
    if (o.ant) p.push(B(`${id}_Antenna`, o.ant.m, o.ant.t, o.ant.s, o.ant.r));
    if (o.scarf) p.push(B(`${id}_Scarf`, o.scarf.m, o.scarf.t, o.scarf.s, o.scarf.r));
    if (o.mask) p.push(B(`${id}_Mask`, o.mask.m, o.mask.t, o.mask.s, o.mask.r));
    if (o.s1) p.push(B(`${id}_SwordBackA`, o.s1.m, o.s1.t, o.s1.s, o.s1.r));
    if (o.s2) p.push(B(`${id}_SwordBackB`, o.s2.m, o.s2.t, o.s2.s, o.s2.r));
    if (o.wh) p.push(B(`${id}_WeaponHandle`, o.wh.m, o.wh.t, o.wh.s, o.wh.r));
    if (o.wb) p.push(B(`${id}_WeaponBlade`, o.wb.m, o.wb.t, o.wb.s, o.wb.r));
    return p;
  }

  function robot(id, o) {
    const p = [
      S(`${id}_Body`, "primary", [0, o.by, 0], [o.bx, o.bs, o.bz]),
      B(`${id}_ChestPlate`, "secondary", [0, o.cy, 0.56], [o.cx, o.cs, 0.13]),
      B(`${id}_Core`, "accent_glow", [0, o.coreY, 0.67], [o.coreX, 0.10, 0.05]),
      S(`${id}_Head`, "primary", [0, o.hy, 0.05], [o.hx, o.hs, o.hz]),
      B(`${id}_FacePlate`, "secondary", [0, o.fy, 0.61], [o.fx, o.fs, 0.11]),
      B(`${id}_Visor`, "glow", [0, o.vy, 0.71], [o.vx, 0.10, 0.05]),
      S(`${id}_Arm_L`, "secondary", [-o.ax, o.ay, 0], [o.asx, o.asy, o.asz], [0, 0, o.aa]),
      S(`${id}_Arm_R`, "secondary", [o.ax, o.ay, 0], [o.asx, o.asy, o.asz], [0, 0, -o.aa]),
      S(`${id}_Leg_L`, "secondary", [-o.lx, o.ly, 0.02], [o.lsx, o.lsy, o.lsz], [0, 0, 4]),
      S(`${id}_Leg_R`, "secondary", [o.lx, o.ly, 0.02], [o.lsx, o.lsy, o.lsz], [0, 0, -4]),
      S(`${id}_Boot_L`, "boots", [-o.lx, 0.14, 0.20], [o.bsx, o.bsy, o.bsz]),
      S(`${id}_Boot_R`, "boots", [o.lx, 0.14, 0.20], [o.bsx, o.bsy, o.bsz])
    ];
    if (o.sl) p.push(B(`${id}_ShoulderLeft`, o.sl.m, o.sl.t, o.sl.s, o.sl.r));
    if (o.sr) p.push(B(`${id}_ShoulderRight`, o.sr.m, o.sr.t, o.sr.s, o.sr.r));
    if (o.bp) p.push(B(`${id}_Backpack`, o.bp.m, o.bp.t, o.bp.s, o.bp.r));
    if (o.w1) p.push(B(`${id}_WeaponBody`, o.w1.m, o.w1.t, o.w1.s, o.w1.r));
    if (o.w2) p.push(B(`${id}_WeaponTip`, o.w2.m, o.w2.t, o.w2.s, o.w2.r));
    if (o.ant) p.push(B(`${id}_Antenna`, o.ant.m, o.ant.t, o.ant.s, o.ant.r));
    return p;
  }

  const chars = {
    "Jack": {
      materials: { primary: "#ffffff", secondary: "#ef5267", accent: "#69d8ff", accent_glow: "#79e7ff", skin: "#f2c59b", hair: "#c23a7b", boots: "#ffffff", weapon: "#ffd76b", trim: "#101321" },
      parts: human("Jack", { bx: 1.23, by: 1.42, bz: 0.95, cx: 0.82, belt: 0.92, hx: 0.84, hy: 0.92, hz: 0.82, hairY: 2.93, hcx: 0.92, hcy: 0.34, hcz: 0.86, vx: 0.50, f: { m: "hair", t: [0, 3.13, 0.08], s: [0.18, 0.26, 0.28], r: [0, 0, 0] }, wh: { m: "trim", t: [1.22, 1.16, 0.12], s: [0.08, 0.54, 0.08], r: [0, 0, -12] }, wb: { m: "weapon", t: [1.34, 1.57, 0.16], s: [0.28, 0.24, 0.42], r: [0, 0, -12] } })
    },
    "Sarah": {
      materials: { primary: "#ffffff", secondary: "#ff6e8a", accent: "#ffdc6a", accent_glow: "#ff7dc4", skin: "#f4c5a1", hair: "#ff5ab6", boots: "#ffffff", weapon: "#dffcff", trim: "#111323" },
      parts: human("Sarah", { bx: 1.15, by: 1.38, bz: 0.92, cx: 0.74, belt: 0.84, hx: 0.82, hy: 0.90, hz: 0.80, hairY: 2.96, hcx: 0.86, hcy: 0.34, hcz: 0.80, vx: 0.56, hl: { m: "hair", t: [-0.56, 2.48, 0.04], s: [0.18, 0.54, 0.18], r: [0, 0, 12] }, hr: { m: "hair", t: [0.48, 2.44, 0.02], s: [0.12, 0.46, 0.12], r: [0, 0, -14] }, scarf: { m: "secondary", t: [0, 1.78, -0.50], s: [0.18, 0.44, 0.16], r: [26, 0, 0] }, wh: { m: "trim", t: [1.18, 1.18, 0.10], s: [0.06, 0.48, 0.06], r: [0, 0, -18] }, wb: { m: "weapon", t: [1.28, 1.52, 0.18], s: [0.10, 0.40, 0.12], r: [0, 0, -18] } })
    },
    "Lily": {
      materials: { primary: "#edf7ff", secondary: "#46a7ff", accent: "#ffd75d", accent_glow: "#8fe8ff", skin: "#f2c7a7", hair: "#ffbf58", boots: "#ffffff", weapon: "#89f2ff", trim: "#121526" },
      parts: human("Lily", { bx: 1.18, by: 1.40, bz: 0.93, cx: 0.80, belt: 0.88, hx: 0.82, hy: 0.90, hz: 0.80, hairY: 2.93, hcx: 0.88, hcy: 0.34, hcz: 0.82, vx: 0.60, f: { m: "hair", t: [0, 3.07, 0.12], s: [0.20, 0.18, 0.22], r: [0, 0, 0] }, bp: { m: "secondary", t: [0, 1.44, -0.56], s: [0.56, 0.62, 0.26], r: [0, 0, 0] }, ant: { m: "weapon", t: [0.18, 1.96, -0.52], s: [0.10, 0.18, 0.10], r: [0, 0, 0] }, wh: { m: "trim", t: [1.20, 1.16, 0.10], s: [0.08, 0.42, 0.08], r: [0, 0, -12] }, wb: { m: "weapon", t: [1.34, 1.45, 0.18], s: [0.28, 0.12, 0.20], r: [0, 0, -12] } })
    },
    "R.E.D": {
      materials: { primary: "#f3f6ff", secondary: "#ff506a", accent_glow: "#7deeff", glow: "#7deeff", boots: "#1a2037", weapon: "#9bedff", trim: "#101321" },
      parts: robot("RED", { by: 1.48, bx: 1.22, bs: 1.42, bz: 0.98, cy: 1.56, cx: 0.86, cs: 0.34, coreY: 1.26, coreX: 0.28, hy: 2.60, hx: 0.84, hs: 0.88, hz: 0.80, fy: 2.58, fx: 0.64, fs: 0.28, vy: 2.60, vx: 0.42, ax: 0.86, ay: 1.72, asx: 0.30, asy: 0.82, asz: 0.32, aa: 18, lx: 0.38, ly: 0.64, lsx: 0.34, lsy: 0.84, lsz: 0.36, bsx: 0.40, bsy: 0.23, bsz: 0.54, sl: { m: "primary", t: [-0.82, 1.98, 0.20], s: [0.24, 0.20, 0.28], r: [0, 0, 12] }, sr: { m: "primary", t: [0.82, 1.98, 0.20], s: [0.24, 0.20, 0.28], r: [0, 0, -12] }, w1: { m: "secondary", t: [1.20, 1.36, 0.18], s: [0.18, 0.42, 0.22], r: [0, 0, -10] }, w2: { m: "weapon", t: [1.44, 1.52, 0.26], s: [0.18, 0.14, 0.22], r: [0, 0, -10] } })
    },
    "Faitan": {
      materials: { primary: "#16223f", secondary: "#19d3c4", accent: "#ffffff", accent_glow: "#64fff0", skin: "#f3c7a4", hair: "#12213c", boots: "#0d1020", weapon: "#dfffff", trim: "#0d1020" },
      parts: human("Faitan", { bx: 1.16, by: 1.40, bz: 0.94, cx: 0.76, belt: 0.90, hx: 0.82, hy: 0.90, hz: 0.80, hairY: 2.94, hcx: 0.90, hcy: 0.42, hcz: 0.84, vx: 0.48, mask: { m: "secondary", t: [0, 2.36, 0.60], s: [0.56, 0.18, 0.08], r: [0, 0, 0] }, s1: { m: "weapon", t: [-0.18, 1.82, -0.42], s: [0.08, 0.88, 0.08], r: [0, 0, 36] }, s2: { m: "weapon", t: [0.18, 1.82, -0.42], s: [0.08, 0.88, 0.08], r: [0, 0, -36] }, wh: { m: "trim", t: [1.18, 1.14, 0.12], s: [0.06, 0.40, 0.06], r: [0, 0, -24] }, wb: { m: "weapon", t: [1.30, 1.44, 0.20], s: [0.08, 0.48, 0.08], r: [0, 0, -24] } })
    },
    "G.R.E.Y": {
      materials: { primary: "#bfc9db", secondary: "#6f7b95", accent_glow: "#dfe9ff", glow: "#dfe9ff", boots: "#0d1020", weapon: "#dfe9ff", trim: "#0f1321" },
      parts: robot("GREY", { by: 1.44, bx: 1.18, bs: 1.36, bz: 0.94, cy: 1.52, cx: 0.82, cs: 0.30, coreY: 1.26, coreX: 0.24, hy: 2.56, hx: 0.80, hs: 0.84, hz: 0.76, fy: 2.54, fx: 0.58, fs: 0.24, vy: 2.56, vx: 0.34, ax: 0.82, ay: 1.68, asx: 0.28, asy: 0.78, asz: 0.30, aa: 15, lx: 0.36, ly: 0.62, lsx: 0.31, lsy: 0.80, lsz: 0.34, bsx: 0.38, bsy: 0.22, bsz: 0.50, w1: { m: "trim", t: [1.10, 1.12, 0.12], s: [0.06, 0.34, 0.06], r: [0, 0, -12] }, w2: { m: "weapon", t: [1.22, 1.34, 0.16], s: [0.10, 0.20, 0.10], r: [0, 0, -12] } })
    },
    "B.L.A.C.K": {
      materials: { primary: "#1a2239", secondary: "#3d4b6d", accent_glow: "#7be0ff", glow: "#7be0ff", boots: "#090d18", weapon: "#dfe6ff", trim: "#0c0f1e" },
      parts: robot("BLACK", { by: 1.50, bx: 1.28, bs: 1.46, bz: 1.00, cy: 1.58, cx: 0.92, cs: 0.36, coreY: 1.28, coreX: 0.26, hy: 2.64, hx: 0.86, hs: 0.90, hz: 0.82, fy: 2.62, fx: 0.62, fs: 0.28, vy: 2.64, vx: 0.40, ax: 0.90, ay: 1.74, asx: 0.32, asy: 0.84, asz: 0.34, aa: 20, lx: 0.40, ly: 0.64, lsx: 0.34, lsy: 0.84, lsz: 0.36, bsx: 0.42, bsy: 0.24, bsz: 0.54, sl: { m: "primary", t: [-0.90, 2.02, 0.18], s: [0.28, 0.22, 0.30], r: [0, 0, 18] }, sr: { m: "primary", t: [0.90, 2.02, 0.18], s: [0.28, 0.22, 0.30], r: [0, 0, -18] }, w1: { m: "trim", t: [1.22, 1.18, 0.10], s: [0.08, 0.44, 0.08], r: [0, 0, -14] }, w2: { m: "weapon", t: [1.36, 1.52, 0.18], s: [0.12, 0.30, 0.14], r: [0, 0, -14] } })
    },
    "D.A.R.K": {
      materials: { primary: "#171f35", secondary: "#0d0f19", accent_glow: "#ff6c8c", glow: "#9af5ff", boots: "#04060c", weapon: "#7ef0ff", trim: "#05070f" },
      parts: robot("DARK", { by: 1.62, bx: 1.44, bs: 1.62, bz: 1.08, cy: 1.72, cx: 1.02, cs: 0.40, coreY: 1.38, coreX: 0.34, hy: 2.84, hx: 0.98, hs: 1.00, hz: 0.92, fy: 2.82, fx: 0.72, fs: 0.32, vy: 2.84, vx: 0.48, ax: 1.00, ay: 1.88, asx: 0.36, asy: 0.94, asz: 0.38, aa: 18, lx: 0.44, ly: 0.72, lsx: 0.38, lsy: 0.92, lsz: 0.40, bsx: 0.46, bsy: 0.26, bsz: 0.58, sl: { m: "primary", t: [-1.02, 2.18, 0.18], s: [0.34, 0.24, 0.34], r: [0, 0, 18] }, sr: { m: "primary", t: [1.02, 2.18, 0.18], s: [0.34, 0.24, 0.34], r: [0, 0, -18] }, bp: { m: "secondary", t: [0, 1.72, -0.62], s: [0.70, 0.70, 0.34], r: [0, 0, 0] }, w1: { m: "trim", t: [1.44, 1.62, 0.24], s: [0.28, 0.52, 0.34], r: [0, 0, -8] }, w2: { m: "weapon", t: [1.78, 1.76, 0.34], s: [0.24, 0.18, 0.28], r: [0, 0, -8] }, ant: { m: "accent_glow", t: [0, 2.24, -0.56], s: [0.14, 0.24, 0.14], r: [0, 0, 0] } })
    }
  };

  return { chars };
})();
