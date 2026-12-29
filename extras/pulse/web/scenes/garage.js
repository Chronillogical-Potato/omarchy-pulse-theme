// garage: BuildGarage for Omarchy Pulse (issue #28), an optional scene. (c) 2026 Marco Porro (x.com/MarcoPorro), MIT.
// A dark workshop with warm work lights and a red accent: your PC is a coupe on a lift (no brand, no logo), the AI
// agents are mechanics in overalls. Working: the mechanic leans on the car with a tool. Idle: stands by with a
// clipboard. Waiting for you: an amber lamp. Failed: a red lamp. Done: a short green flash.
// The instrument cluster on the bench shows CPU as engine load, GPU, RAM, disk and network.
// A repo's CI: green, running (amber) or failed (red) on the board on the back wall.
// Off unless you choose it: [pulse] scene = "garage"
PulseScene.register("garage", {
  init: function () { this.hit = []; this.doneAt = {}; this.prev = {}; },

  rr: function (g, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  },

  // a thick limb from (x1, y1) to (x2, y2)
  limb: function (g, x1, y1, x2, y2, w, col) {
    g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round";
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  },

  draw: function (g, t, st, box) {
    var C = PulseScene.rgba, M = PulseScene.mix, W = box.w, H = box.h, hz = box.horizon, self = this;
    var hex = function (h, d) { h = (h || d || "#888888").slice(1); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
    var th = st.theme || {};
    var bg = hex(th.bg, "#111116"), fg = hex(th.fg, "#d0d0d8");
    var ok = hex(th.ok, "#9ece6a"), warn = hex(th.warn, "#e0af68"), crit = hex(th.crit, "#f7768e");
    var still = !!(st.ui && st.ui.motion === "reduced");
    var half = !!(st.ui && st.ui.quality === "half");
    var red = [206, 44, 56], warm = [255, 214, 160], steel = [120, 126, 140], sys = st.sys || {};
    var ink = [10, 10, 13];
    this.hit = [];

    // ---- the workshop: back wall with panels, a red LED strip under the ceiling, warm work lights
    var wall = g.createLinearGradient(0, 0, 0, hz);
    wall.addColorStop(0, C(M(bg, ink, 0.7), 1)); wall.addColorStop(0.55, C(M(bg, [34, 32, 40], 0.45), 1));
    wall.addColorStop(1, C(M(bg, [26, 22, 28], 0.5), 1));
    g.fillStyle = wall; g.fillRect(0, 0, W, hz);
    if (!half) {   // wall panels
      g.strokeStyle = C([255, 255, 255], 0.035); g.lineWidth = 1;
      for (var px = 0; px <= W; px += W / 12) { g.beginPath(); g.moveTo(px, H * 0.05); g.lineTo(px, hz); g.stroke(); }
      for (var py = H * 0.05; py < hz; py += H * 0.11) { g.beginPath(); g.moveTo(0, py); g.lineTo(W, py); g.stroke(); }
    }
    // ceiling beam and the red strip
    g.fillStyle = C(M(bg, ink, 0.85), 1); g.fillRect(0, 0, W, H * 0.045);
    g.fillStyle = C(red, 0.9); g.fillRect(W * 0.06, H * 0.045, W * 0.88, Math.max(2, H / 360));
    var strip = g.createLinearGradient(0, H * 0.045, 0, H * 0.3);
    strip.addColorStop(0, C(red, 0.22)); strip.addColorStop(1, C(red, 0));
    g.fillStyle = strip; g.fillRect(W * 0.04, H * 0.045, W * 0.92, H * 0.26);
    // two hanging work lamps with warm cones
    [0.27, 0.73].forEach(function (fx) {
      var x = fx * W, y = H * 0.13;
      g.strokeStyle = C(steel, 0.5); g.lineWidth = Math.max(1, H / 700);
      g.beginPath(); g.moveTo(x, H * 0.045); g.lineTo(x, y - H * 0.012); g.stroke();
      var cone = g.createLinearGradient(0, y, 0, hz + (H - hz) * 0.5);
      cone.addColorStop(0, C(warm, half ? 0.07 : 0.11)); cone.addColorStop(1, C(warm, 0));
      g.fillStyle = cone; g.beginPath(); g.moveTo(x - W * 0.012, y); g.lineTo(x + W * 0.012, y);
      g.lineTo(x + W * 0.17, hz + (H - hz) * 0.55); g.lineTo(x - W * 0.17, hz + (H - hz) * 0.55); g.closePath(); g.fill();
      g.fillStyle = C([46, 48, 56], 1); g.beginPath(); g.moveTo(x - W * 0.006, y - H * 0.012);
      g.lineTo(x + W * 0.006, y - H * 0.012); g.lineTo(x + W * 0.02, y + H * 0.012); g.lineTo(x - W * 0.02, y + H * 0.012); g.closePath(); g.fill();
      g.fillStyle = C(warm, 0.95); g.fillRect(x - W * 0.017, y + H * 0.011, W * 0.034, Math.max(1.5, H / 500));
    });

    // ---- left wall: a tool board with hanging tools
    var tbx = W * 0.045, tby = hz * 0.3, tbw = W * 0.13, tbh = hz * 0.46;
    g.fillStyle = C(M(bg, [70, 60, 52], 0.35), 1); self.rr(g, tbx, tby, tbw, tbh, H * 0.006); g.fill();
    g.strokeStyle = C(steel, 0.35); g.lineWidth = Math.max(1, H / 700); g.stroke();
    if (!half) {
      g.fillStyle = C(ink, 0.35);
      for (var hx = tbx + tbw * 0.08; hx < tbx + tbw * 0.95; hx += tbw * 0.09)
        for (var hy = tby + tbh * 0.08; hy < tby + tbh * 0.95; hy += tbh * 0.1) { g.beginPath(); g.arc(hx, hy, H * 0.0018, 0, Math.PI * 2); g.fill(); }
    }
    var tool = C([176, 180, 190], 0.85);
    for (var k = 0; k < 4; k++) {   // wrenches
      var wx = tbx + tbw * (0.16 + k * 0.17), wy = tby + tbh * 0.16, wl = tbh * (0.42 + (k % 2) * 0.12);
      self.limb(g, wx, wy, wx, wy + wl, Math.max(2, W * 0.0035), tool);
      g.strokeStyle = tool; g.lineWidth = Math.max(1.5, W * 0.0022); g.beginPath(); g.arc(wx, wy, W * 0.005, Math.PI * 0.25, Math.PI * 1.75); g.stroke();
    }
    for (var d = 0; d < 3; d++) {   // screwdrivers
      var dx = tbx + tbw * (0.25 + d * 0.22), dy = tby + tbh * 0.66;
      g.fillStyle = C(d === 1 ? red : [220, 150, 60], 0.9); self.rr(g, dx - W * 0.004, dy, W * 0.008, tbh * 0.12, W * 0.003); g.fill();
      self.limb(g, dx, dy + tbh * 0.12, dx, dy + tbh * 0.28, Math.max(1.5, W * 0.0018), tool);
    }

    // ---- right wall: a shelf with boxes and oil cans, and a tool cabinet
    var shx = W * 0.83, shy = hz * 0.36;
    g.fillStyle = C(M(bg, steel, 0.3), 1); g.fillRect(shx, shy, W * 0.13, Math.max(2, H / 300));
    [[0.01, 0.035, 0.07, [150, 110, 70]], [0.05, 0.03, 0.05, [90, 96, 110]], [0.088, 0.022, 0.09, red]].forEach(function (b) {
      g.fillStyle = C(b[3], 0.85); self.rr(g, shx + W * b[0], shy - H * b[2], W * b[1], H * b[2], H * 0.003); g.fill();
    });
    var cabx = W * 0.85, caby = hz - H * 0.2, cabw = W * 0.1, cabh = H * 0.2;
    var cab = g.createLinearGradient(cabx, 0, cabx + cabw, 0);
    cab.addColorStop(0, C(M(red, ink, 0.35), 1)); cab.addColorStop(0.5, C(M(red, ink, 0.15), 1)); cab.addColorStop(1, C(M(red, ink, 0.5), 1));
    g.fillStyle = cab; self.rr(g, cabx, caby, cabw, cabh, H * 0.005); g.fill();
    for (var dr = 0; dr < 5; dr++) {
      var dy2 = caby + cabh * (0.06 + dr * 0.185);
      g.strokeStyle = C(ink, 0.6); g.lineWidth = 1; g.strokeRect(cabx + cabw * 0.06, dy2, cabw * 0.88, cabh * 0.15);
      g.fillStyle = C([210, 212, 220], 0.8); g.fillRect(cabx + cabw * 0.38, dy2 + cabh * 0.06, cabw * 0.24, Math.max(1.5, H / 600));
    }

    // ---- the CI board on the back wall: one lamp and a name per repo
    var repos = (st.git || []).slice(0, 6);
    if (repos.length) {
      var bw = Math.max(W * 0.2, repos.length * W * 0.052 + W * 0.02), bh = H * 0.13, bx = W * 0.5 - bw / 2, by = hz * 0.3;
      g.fillStyle = C([0, 0, 0], 0.35); self.rr(g, bx + 3, by + 4, bw, bh, H * 0.008); g.fill();
      g.fillStyle = C(M(bg, [40, 42, 52], 0.55), 1); self.rr(g, bx, by, bw, bh, H * 0.008); g.fill();
      g.strokeStyle = C(steel, 0.45); g.lineWidth = Math.max(1, H / 700); g.stroke();
      g.fillStyle = C(fg, 0.55); g.font = Math.round(H * 0.013) + "px monospace"; g.textAlign = "center";
      g.fillText("CI", W * 0.5, by + bh * 0.24);
      repos.forEach(function (rp, i) {
        var x = W * 0.5 + (i - (repos.length - 1) / 2) * ((bw - W * 0.03) / Math.max(1, repos.length));
        var ly = by + bh * 0.52;
        var col = rp.ci === "fail" ? crit : rp.ci === "run" ? warn : rp.ci === "ok" ? ok : M(fg, bg, 0.6);
        var a = rp.ci === "run" && !still ? 0.55 + 0.4 * Math.sin(t * 4) : 0.95;
        if (!half) { var gl = g.createRadialGradient(x, ly, 0, x, ly, H * 0.03); gl.addColorStop(0, C(col, 0.45 * a)); gl.addColorStop(1, C(col, 0)); g.fillStyle = gl; g.fillRect(x - H * 0.03, ly - H * 0.03, H * 0.06, H * 0.06); }
        g.fillStyle = C(ink, 1); g.beginPath(); g.arc(x, ly, H * 0.012, 0, Math.PI * 2); g.fill();
        g.fillStyle = C(col, a); g.beginPath(); g.arc(x, ly, H * 0.0085, 0, Math.PI * 2); g.fill();
        g.fillStyle = C([255, 255, 255], 0.35 * a); g.beginPath(); g.arc(x - H * 0.0025, ly - H * 0.0025, H * 0.0025, 0, Math.PI * 2); g.fill();
        var nm = String(rp.name || "repo"); if (nm.length > 9) nm = nm.slice(0, 8) + "…";
        g.fillStyle = C(fg, 0.7); g.font = Math.round(H * 0.012) + "px monospace"; g.fillText(nm, x, by + bh * 0.86);
        self.hit.push([x, ly, H * 0.03, (rp.name || "a repo") + (rp.branch ? " · " + rp.branch : "") + (rp.ci ? " · CI " + (rp.ci === "ok" ? "green" : rp.ci === "fail" ? "failed" : rp.ci) : "")]);
      });
    }

    // ---- the floor, with a perspective grid and the lift
    var floor = g.createLinearGradient(0, hz, 0, H);
    floor.addColorStop(0, C(M(bg, [52, 52, 60], 0.42), 1)); floor.addColorStop(1, C(M(bg, ink, 0.75), 1));
    g.fillStyle = floor; g.fillRect(0, hz, W, H - hz);
    g.fillStyle = C(red, 0.35); g.fillRect(0, hz - Math.max(1, H / 500), W, Math.max(1.5, H / 420));   // skirting strip
    if (!half) {
      g.strokeStyle = C([255, 255, 255], 0.045); g.lineWidth = 1;
      for (var gx = -6; gx <= 18; gx++) { g.beginPath(); g.moveTo(W * 0.5 + (gx - 6) * W * 0.045, hz); g.lineTo(W * 0.5 + (gx - 6) * W * 0.16, H); g.stroke(); }
      for (var gi = 1; gi <= 6; gi++) { var fy = hz + (H - hz) * Math.pow(gi / 6, 1.7); g.beginPath(); g.moveTo(0, fy); g.lineTo(W, fy); g.stroke(); }
    }

    var cx = W * 0.5, L = W * 0.34, hgt = H * 0.13;
    var liftTop = hz + (H - hz) * 0.56, gy = liftTop - hgt * 0.02;   // the car stands on the lift platform
    // lift posts and platform
    [cx - L * 0.62, cx + L * 0.62].forEach(function (x) {
      var post = g.createLinearGradient(x - W * 0.008, 0, x + W * 0.008, 0);
      post.addColorStop(0, C([40, 70, 120], 1)); post.addColorStop(0.5, C([70, 110, 170], 1)); post.addColorStop(1, C([26, 46, 84], 1));
      g.fillStyle = post; g.fillRect(x - W * 0.008, hz * 0.62, W * 0.016, liftTop + H * 0.05 - hz * 0.62);
      g.fillStyle = C([20, 34, 64], 1); g.fillRect(x - W * 0.014, liftTop + H * 0.05, W * 0.028, H * 0.012);
    });
    var plat = g.createLinearGradient(0, liftTop, 0, liftTop + H * 0.022);
    plat.addColorStop(0, C([92, 98, 112], 1)); plat.addColorStop(1, C([40, 42, 50], 1));
    g.fillStyle = C([0, 0, 0], 0.45); g.beginPath(); g.ellipse(cx, liftTop + H * 0.075, L * 0.78, H * 0.018, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = plat; self.rr(g, cx - L * 0.7, liftTop, L * 1.4, H * 0.02, H * 0.004); g.fill();
    g.fillStyle = C([230, 180, 50], 0.8);   // hazard marks on the platform edge
    for (var hm = 0; hm < 14; hm++) g.fillRect(cx - L * 0.68 + hm * L * 0.1, liftTop + H * 0.013, L * 0.045, H * 0.005);

    // ---- the coupe, side view, nose to the right
    var spot = g.createRadialGradient(cx, gy - hgt * 0.4, L * 0.05, cx, gy - hgt * 0.4, L * 0.75);
    spot.addColorStop(0, C(warm, 0.1)); spot.addColorStop(1, C(warm, 0));
    g.fillStyle = spot; g.fillRect(cx - L * 0.75, gy - hgt * 1.6, L * 1.5, hgt * 2);
    var wr = hgt * 0.31, wy0 = gy - wr * 0.92, wax = [cx - L * 0.3, cx + L * 0.31];
    var paint = [172, 30, 42];
    var body = g.createLinearGradient(0, gy - hgt * 1.05, 0, gy);
    body.addColorStop(0, C(M(paint, [255, 255, 255], 0.28), 1)); body.addColorStop(0.35, C(paint, 1));
    body.addColorStop(0.75, C(M(paint, ink, 0.35), 1)); body.addColorStop(1, C(M(paint, ink, 0.62), 1));
    g.fillStyle = body; g.beginPath();
    g.moveTo(cx - L * 0.5, gy - hgt * 0.2);                                                    // rear bumper bottom
    g.quadraticCurveTo(cx - L * 0.515, gy - hgt * 0.5, cx - L * 0.47, gy - hgt * 0.56);          // rear bumper
    g.quadraticCurveTo(cx - L * 0.4, gy - hgt * 0.64, cx - L * 0.27, gy - hgt * 0.66);           // trunk
    g.quadraticCurveTo(cx - L * 0.17, gy - hgt * 1.04, cx - L * 0.02, gy - hgt * 1.06);          // rear window slope to roof
    g.quadraticCurveTo(cx + L * 0.12, gy - hgt * 1.06, cx + L * 0.22, gy - hgt * 0.72);          // roof to windshield
    g.quadraticCurveTo(cx + L * 0.3, gy - hgt * 0.66, cx + L * 0.42, gy - hgt * 0.62);           // hood
    g.quadraticCurveTo(cx + L * 0.5, gy - hgt * 0.58, cx + L * 0.505, gy - hgt * 0.42);          // nose
    g.quadraticCurveTo(cx + L * 0.51, gy - hgt * 0.2, cx + L * 0.47, gy - hgt * 0.16);           // front bumper
    g.lineTo(cx - L * 0.47, gy - hgt * 0.16);
    g.closePath(); g.fill();
    // wheel arches cut into the body
    wax.forEach(function (x) {
      g.fillStyle = C(ink, 1); g.beginPath(); g.arc(x, wy0, wr * 1.2, Math.PI, 0); g.closePath(); g.fill();
    });
    // lower skirt
    g.fillStyle = C(ink, 0.55); g.fillRect(cx - L * 0.2, gy - hgt * 0.24, L * 0.41, hgt * 0.08);
    // glass: rear quarter, door window, with a reflection
    var glass = g.createLinearGradient(0, gy - hgt * 1.02, 0, gy - hgt * 0.66);
    glass.addColorStop(0, C([150, 180, 210], 0.85)); glass.addColorStop(1, C([30, 40, 60], 0.95));
    g.fillStyle = glass; g.beginPath();
    g.moveTo(cx - L * 0.235, gy - hgt * 0.69); g.quadraticCurveTo(cx - L * 0.15, gy - hgt * 0.99, cx - L * 0.02, gy - hgt * 1.0);
    g.lineTo(cx + L * 0.085, gy - hgt * 1.0); g.quadraticCurveTo(cx + L * 0.15, gy - hgt * 0.98, cx + L * 0.2, gy - hgt * 0.71);
    g.closePath(); g.fill();
    g.strokeStyle = C([20, 20, 26], 0.9); g.lineWidth = Math.max(1.5, H / 450);
    g.beginPath(); g.moveTo(cx + L * 0.03, gy - hgt * 1.0); g.lineTo(cx + L * 0.02, gy - hgt * 0.69); g.stroke();   // B pillar
    if (!half) {
      g.fillStyle = C([255, 255, 255], 0.22); g.beginPath();
      g.moveTo(cx - L * 0.12, gy - hgt * 0.98); g.lineTo(cx - L * 0.06, gy - hgt * 0.98); g.lineTo(cx - L * 0.15, gy - hgt * 0.7); g.lineTo(cx - L * 0.2, gy - hgt * 0.7); g.closePath(); g.fill();
      // body highlight and door lines
      g.strokeStyle = C([255, 255, 255], 0.28); g.lineWidth = Math.max(1, H / 600);
      g.beginPath(); g.moveTo(cx - L * 0.44, gy - hgt * 0.5); g.quadraticCurveTo(cx, gy - hgt * 0.56, cx + L * 0.47, gy - hgt * 0.47); g.stroke();
      g.strokeStyle = C(ink, 0.55); g.lineWidth = Math.max(1, H / 800);
      g.beginPath(); g.moveTo(cx + L * 0.02, gy - hgt * 0.68); g.lineTo(cx + L * 0.0, gy - hgt * 0.2); g.stroke();
      g.beginPath(); g.moveTo(cx - L * 0.25, gy - hgt * 0.66); g.lineTo(cx - L * 0.26, gy - hgt * 0.2); g.stroke();
      g.fillStyle = C([220, 222, 230], 0.9); self.rr(g, cx - L * 0.06, gy - hgt * 0.62, L * 0.035, hgt * 0.025, hgt * 0.01); g.fill();   // handle
    }
    // mirror
    g.fillStyle = C(M(paint, ink, 0.2), 1); self.rr(g, cx + L * 0.2, gy - hgt * 0.74, L * 0.035, hgt * 0.07, hgt * 0.02); g.fill();
    // lights
    g.fillStyle = C([255, 244, 220], 0.95); g.beginPath(); g.moveTo(cx + L * 0.455, gy - hgt * 0.52); g.lineTo(cx + L * 0.5, gy - hgt * 0.5);
    g.lineTo(cx + L * 0.5, gy - hgt * 0.42); g.lineTo(cx + L * 0.455, gy - hgt * 0.43); g.closePath(); g.fill();
    g.fillStyle = C([255, 60, 60], 0.95); g.fillRect(cx - L * 0.5, gy - hgt * 0.52, L * 0.03, hgt * 0.07);
    g.fillStyle = C(ink, 0.8); g.fillRect(cx + L * 0.47, gy - hgt * 0.3, L * 0.035, hgt * 0.06);   // intake
    // wheels: tire, rim, spokes, hub
    wax.forEach(function (x) {
      g.fillStyle = C([14, 14, 16], 1); g.beginPath(); g.arc(x, wy0, wr, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C([40, 40, 46], 1); g.lineWidth = wr * 0.08; g.beginPath(); g.arc(x, wy0, wr * 0.95, 0, Math.PI * 2); g.stroke();
      var rim = g.createRadialGradient(x - wr * 0.2, wy0 - wr * 0.2, wr * 0.05, x, wy0, wr * 0.66);
      rim.addColorStop(0, C([210, 214, 222], 1)); rim.addColorStop(1, C([90, 94, 104], 1));
      g.fillStyle = rim; g.beginPath(); g.arc(x, wy0, wr * 0.64, 0, Math.PI * 2); g.fill();
      g.fillStyle = C([24, 24, 28], 1);
      var spokes = half ? 5 : 5, spin = still ? 0 : 0;
      for (var sp = 0; sp < spokes; sp++) {
        var a0 = spin + sp * Math.PI * 2 / spokes;
        g.beginPath(); g.moveTo(x + Math.cos(a0 - 0.28) * wr * 0.16, wy0 + Math.sin(a0 - 0.28) * wr * 0.16);
        g.lineTo(x + Math.cos(a0 - 0.16) * wr * 0.6, wy0 + Math.sin(a0 - 0.16) * wr * 0.6);
        g.lineTo(x + Math.cos(a0 + 0.16) * wr * 0.6, wy0 + Math.sin(a0 + 0.16) * wr * 0.6);
        g.lineTo(x + Math.cos(a0 + 0.28) * wr * 0.16, wy0 + Math.sin(a0 + 0.28) * wr * 0.16); g.closePath(); g.fill();
      }
      g.fillStyle = C([170, 174, 184], 1); g.beginPath(); g.arc(x, wy0, wr * 0.14, 0, Math.PI * 2); g.fill();
    });

    // ---- the mechanics: one per agent
    var agents = (st.agents || []).slice(0, 6);
    var mh = H * 0.2, labels = [];
    agents.forEach(function (ag, i) {
      var side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
      var x = cx + side * L * (0.8 + row * 0.17), y = liftTop + H * 0.035 + row * H * 0.035;
      var key = ag.name || "#" + i, state = ag.state || "idle";
      if (self.prev[key] !== undefined && self.prev[key] !== "done" && state === "done") self.doneAt[key] = t;
      self.prev[key] = state;
      self.mechanic(g, x, y, mh, side, state, t, i, still, half, { fg: fg, bg: bg, ok: ok, warn: warn, crit: crit, red: red });
      var done = self.doneAt[key] != null ? 1 - (t - self.doneAt[key]) / 2 : 0;
      if (done > 0) { g.strokeStyle = C(ok, 0.8 * done); g.lineWidth = Math.max(1.5, H / 450); g.beginPath(); g.arc(x, y - mh * 0.55, mh * (0.55 + (1 - done) * 0.35), 0, Math.PI * 2); g.stroke(); }
      var mins = Math.max(0, Math.round(((st.t || Date.now() / 1000) - (ag.since || st.t || Date.now() / 1000)) / 60));
      self.hit.push([x, y - mh * 0.5, mh * 0.55, (ag.name || "an agent") + " · " + state + (ag.text && !st.privacy ? " · " + ag.text : "") + (mins ? " · " + mins + " min" : "")]);
      // the name goes under the feet, where no arm, wrench or clipboard can cover it (drawn after every mechanic)
      var nm = String(ag.name || "");
      if (nm && !st.privacy && state !== "gone") labels.push([x, y, nm.slice(0, 8)]);
    });
    labels.forEach(function (lb) {
      var fs = Math.round(mh * 0.075), text = lb[2];
      g.font = fs + "px monospace"; g.textAlign = "center";
      var tw = g.measureText(text).width, base = lb[1] + fs * 1.35, padX = fs * 0.45, padY = fs * 0.3;
      g.fillStyle = C([8, 8, 12], 0.7);
      self.rr(g, lb[0] - tw / 2 - padX, base - fs - padY + fs * 0.12, tw + padX * 2, fs + padY * 2, fs * 0.35); g.fill();
      g.fillStyle = C([255, 255, 255], 0.9);
      g.fillText(text, lb[0], base);
    });

    // ---- the instrument cluster on a bench at the bottom: CPU as engine load, GPU, RAM, disk, network
    var gauges = [["CPU", sys.cpu], ["GPU", sys.gpu], ["RAM", sys.ram], ["DISK", sys.disk]];
    var gw = W * 0.046, panelW = gw * 7.2, panelH = H * 0.105, px0 = W * 0.5 - panelW / 2, py0 = H - panelH - H * 0.012;
    g.fillStyle = C([0, 0, 0], 0.35); self.rr(g, px0 + 3, py0 + 4, panelW, panelH, H * 0.014); g.fill();
    var pnl = g.createLinearGradient(0, py0, 0, py0 + panelH);
    pnl.addColorStop(0, C([44, 46, 56], 1)); pnl.addColorStop(1, C([18, 18, 22], 1));
    g.fillStyle = pnl; self.rr(g, px0, py0, panelW, panelH, H * 0.014); g.fill();
    g.strokeStyle = C(steel, 0.5); g.lineWidth = Math.max(1, H / 700); g.stroke();
    var gyy = py0 + panelH * 0.56, gr = gw * 0.44;
    gauges.forEach(function (gg, i) {
      var x = px0 + panelW * (0.12 + i * 0.19), v = gg[1] == null ? null : Math.max(0, Math.min(100, +gg[1]));
      g.fillStyle = C([8, 8, 10], 1); g.beginPath(); g.arc(x, gyy, gr * 1.12, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C(steel, 0.7); g.lineWidth = Math.max(1.5, H / 500); g.beginPath(); g.arc(x, gyy, gr * 1.12, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = C(fg, 0.16); g.lineWidth = Math.max(2, H / 330);
      g.beginPath(); g.arc(x, gyy, gr * 0.86, Math.PI * 0.75, Math.PI * 2.25); g.stroke();
      if (!half) {
        g.strokeStyle = C(fg, 0.45); g.lineWidth = 1;
        for (var tk = 0; tk <= 8; tk++) {
          var ta = Math.PI * (0.75 + 1.5 * tk / 8);
          g.beginPath(); g.moveTo(x + Math.cos(ta) * gr * 0.72, gyy + Math.sin(ta) * gr * 0.72); g.lineTo(x + Math.cos(ta) * gr * 0.8, gyy + Math.sin(ta) * gr * 0.8); g.stroke();
        }
      }
      if (v != null) {
        var col = v >= 90 ? crit : v >= 75 ? warn : [236, 92, 92];
        g.strokeStyle = C(col, 0.95); g.lineWidth = Math.max(2, H / 330);
        g.beginPath(); g.arc(x, gyy, gr * 0.86, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * v / 100)); g.stroke();
        var na = Math.PI * (0.75 + 1.5 * v / 100);
        self.limb(g, x, gyy, x + Math.cos(na) * gr * 0.66, gyy + Math.sin(na) * gr * 0.66, Math.max(1.5, H / 600), C([245, 245, 250], 0.95));
        g.fillStyle = C(red, 1); g.beginPath(); g.arc(x, gyy, gr * 0.1, 0, Math.PI * 2); g.fill();
      }
      g.textAlign = "center";
      g.fillStyle = C(fg, 0.95); g.font = "bold " + Math.round(gr * 0.42) + "px monospace";
      if (v != null) g.fillText(Math.round(v), x, gyy + gr * 0.62);
      g.fillStyle = C(fg, 0.7); g.font = Math.round(H * 0.0125) + "px monospace";
      g.fillText(gg[0], x, py0 + panelH * 0.93);
      self.hit.push([x, gyy, gr * 1.2, gg[0] + (v == null ? " · n/a" : " · " + Math.round(v) + "%")]);
    });
    var net = (sys.rx || 0) + (sys.tx || 0), nx = px0 + panelW * 0.875;
    for (var b = 0; b < 5; b++) {   // network: bars that light with traffic
      var on = net > Math.pow(10, 2.5 + b * 1.2);
      g.fillStyle = C(on ? [236, 92, 92] : fg, on ? 0.95 : 0.18);
      g.fillRect(nx + b * gw * 0.13, gyy + gr * 0.7 - b * gr * 0.28, gw * 0.085, gr * 0.25 + b * gr * 0.28);
    }
    g.fillStyle = C(fg, 0.85); g.font = Math.round(H * 0.0125) + "px monospace"; g.textAlign = "center";
    g.fillText("NET", nx + gw * 0.28, py0 + panelH * 0.93);
    if (st.away) { g.fillStyle = C(bg, 0.3); g.fillRect(0, 0, W, H); }
  },

  // a mechanic in overalls. side: -1 stands left of the car (faces right), 1 stands right (faces left).
  mechanic: function (g, x, y, h, side, state, t, i, still, half, P) {
    var C = PulseScene.rgba, M = PulseScene.mix, self = this;
    var gone = state === "gone", alpha = gone ? 0.35 : 1;
    var skin = [226, 184, 150], suit = [52, 84, 140], suitDark = [34, 56, 100], shirt = [200, 204, 214];
    var cap = P.red, boot = [28, 24, 22], f = -side;   // f: direction towards the car
    var lean = state === "working" ? h * 0.05 : 0;
    var bob = state === "working" && !still ? Math.sin(t * 6 + i) * h * 0.012 : 0;
    g.save(); g.globalAlpha = alpha;
    g.fillStyle = C([0, 0, 0], 0.35); g.beginPath(); g.ellipse(x, y + h * 0.005, h * 0.2, h * 0.025, 0, 0, Math.PI * 2); g.fill();
    // legs and boots
    var hipY = y - h * 0.46;
    [-1, 1].forEach(function (s) {
      var lx = x + s * h * 0.055;
      self.limb(g, lx, hipY, lx + s * h * 0.015, y - h * 0.05, h * 0.085, C(suitDark, 1));
      g.fillStyle = C(boot, 1); self.rr(g, lx + s * h * 0.015 - h * 0.055 + (s > 0 ? h * 0.02 : -h * 0.02), y - h * 0.06, h * 0.12, h * 0.06, h * 0.02); g.fill();
    });
    // torso: shirt, then overalls with straps
    var tx = x + f * lean, shY = y - h * 0.8 + bob;
    g.fillStyle = C(shirt, 1); self.rr(g, tx - h * 0.13, shY, h * 0.26, h * 0.2, h * 0.05); g.fill();
    g.fillStyle = C(suit, 1); self.rr(g, x - h * 0.125, hipY - h * 0.2, h * 0.25, h * 0.24, h * 0.03); g.fill();
    g.fillStyle = C(suit, 1); self.rr(g, tx - h * 0.1, shY + h * 0.1, h * 0.2, h * 0.17, h * 0.02); g.fill();
    g.fillStyle = C(suitDark, 1); g.fillRect(tx - h * 0.1, hipY - h * 0.2, h * 0.2, h * 0.025);   // waist seam
    [-1, 1].forEach(function (s) { self.limb(g, tx + s * h * 0.06, shY + h * 0.02, tx + s * h * 0.07, shY + h * 0.12, h * 0.025, C(suit, 1)); });
    g.fillStyle = C([220, 180, 80], 1); [-1, 1].forEach(function (s) { g.beginPath(); g.arc(tx + s * h * 0.065, shY + h * 0.12, h * 0.012, 0, Math.PI * 2); g.fill(); });
    // arms
    var armW = h * 0.07, shoulderY = shY + h * 0.06;
    var hand;
    if (state === "working") {
      // near arm reaches to the car with a wrench, moving a little
      hand = [tx + f * h * 0.3, shoulderY + h * 0.2 + bob * 2];
      self.limb(g, tx + f * h * 0.1, shoulderY, tx + f * h * 0.2, shoulderY + h * 0.14, armW, C(shirt, 1));
      self.limb(g, tx + f * h * 0.2, shoulderY + h * 0.14, hand[0], hand[1], armW * 0.9, C(skin, 1));
      self.limb(g, tx - f * h * 0.1, shoulderY, tx - f * h * 0.13, shoulderY + h * 0.24, armW, C(shirt, 1));
      g.fillStyle = C(skin, 1); g.beginPath(); g.arc(tx - f * h * 0.13, shoulderY + h * 0.25, h * 0.035, 0, Math.PI * 2); g.fill();
      // wrench
      var wa = f > 0 ? -0.6 : Math.PI + 0.6;
      self.limb(g, hand[0], hand[1], hand[0] + Math.cos(wa) * h * 0.16, hand[1] + Math.sin(wa) * h * 0.16, h * 0.025, C([190, 194, 204], 1));
      g.strokeStyle = C([190, 194, 204], 1); g.lineWidth = h * 0.018; g.beginPath(); g.arc(hand[0] + Math.cos(wa) * h * 0.18, hand[1] + Math.sin(wa) * h * 0.18, h * 0.03, wa + 0.8, wa + 5.4); g.stroke();
      g.fillStyle = C(skin, 1); g.beginPath(); g.arc(hand[0], hand[1], h * 0.038, 0, Math.PI * 2); g.fill();
    } else {
      // arms down; idle holds a clipboard in front
      self.limb(g, tx - h * 0.11, shoulderY, tx - h * 0.14, shoulderY + h * 0.25, armW, C(shirt, 1));
      self.limb(g, tx + h * 0.11, shoulderY, tx + h * 0.14, shoulderY + h * 0.25, armW, C(shirt, 1));
      g.fillStyle = C(skin, 1);
      g.beginPath(); g.arc(tx - h * 0.14, shoulderY + h * 0.27, h * 0.035, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(tx + h * 0.14, shoulderY + h * 0.27, h * 0.035, 0, Math.PI * 2); g.fill();
      if (state === "idle" || state === "done") {
        g.fillStyle = C([150, 110, 70], 1); self.rr(g, tx - h * 0.08, shoulderY + h * 0.2, h * 0.16, h * 0.2, h * 0.01); g.fill();
        g.fillStyle = C([240, 240, 236], 1); g.fillRect(tx - h * 0.065, shoulderY + h * 0.22, h * 0.13, h * 0.17);
        g.fillStyle = C([120, 120, 130], 1); g.fillRect(tx - h * 0.025, shoulderY + h * 0.19, h * 0.05, h * 0.025);
        if (!half) { g.fillStyle = C([150, 150, 160], 1); for (var ln = 0; ln < 3; ln++) g.fillRect(tx - h * 0.05, shoulderY + h * (0.26 + ln * 0.04), h * 0.1, h * 0.008); }
        g.fillStyle = C(skin, 1); [-1, 1].forEach(function (s) { g.beginPath(); g.arc(tx + s * h * 0.085, shoulderY + h * 0.3, h * 0.032, 0, Math.PI * 2); g.fill(); });
      }
    }
    // neck, head, ears, cap
    var hx = tx + f * lean * 0.6, hy = shY - h * 0.1;
    g.fillStyle = C(skin, 1); g.fillRect(hx - h * 0.03, shY - h * 0.04, h * 0.06, h * 0.06);
    g.beginPath(); g.arc(hx, hy, h * 0.085, 0, Math.PI * 2); g.fill();
    g.fillStyle = C([60, 44, 36], 1); g.beginPath(); g.arc(hx - f * h * 0.03, hy - h * 0.02, h * 0.08, Math.PI * 0.9, Math.PI * 1.7); g.fill();
    if (!half) { g.fillStyle = C([40, 30, 30], 0.9); g.beginPath(); g.arc(hx + f * h * 0.04, hy + h * 0.005, h * 0.009, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = C(cap, 1); g.beginPath(); g.arc(hx, hy - h * 0.025, h * 0.09, Math.PI, 0); g.closePath(); g.fill();
    g.fillStyle = C(M(cap, [0, 0, 0], 0.25), 1); self.rr(g, f > 0 ? hx : hx - h * 0.15, hy - h * 0.035, h * 0.15, h * 0.022, h * 0.01); g.fill();
    g.restore();
    // status lamp above the head
    var lamp = state === "failed" ? P.crit : state === "waiting" ? P.warn : null;
    if (lamp) {
      var ly = hy - h * 0.24, bl = still ? 0.85 : 0.55 + 0.4 * Math.sin(t * (state === "failed" ? 5 : 3));
      var lg = g.createRadialGradient(hx, ly, 0, hx, ly, h * 0.2);
      lg.addColorStop(0, C(lamp, 0.7 * bl)); lg.addColorStop(1, C(lamp, 0));
      g.fillStyle = lg; g.fillRect(hx - h * 0.2, ly - h * 0.2, h * 0.4, h * 0.4);
      g.fillStyle = C([30, 30, 36], 1); self.rr(g, hx - h * 0.035, ly + h * 0.03, h * 0.07, h * 0.03, h * 0.008); g.fill();
      g.fillStyle = C(lamp, bl); self.rr(g, hx - h * 0.03, ly - h * 0.04, h * 0.06, h * 0.075, h * 0.025); g.fill();
      g.fillStyle = C([255, 255, 255], 0.45 * bl); g.beginPath(); g.arc(hx - h * 0.01, ly - h * 0.015, h * 0.009, 0, Math.PI * 2); g.fill();
    }
  },

  click: function (x, y) {
    var best = null, bd = 1e9;
    (this.hit || []).forEach(function (h) { var d = Math.hypot(h[0] - x, h[1] - y); if (d < h[2] * 1.5 && d < bd) { bd = d; best = h[3]; } });
    return best;
  }
});
