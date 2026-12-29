// canopy: CommitCanopy for Omarchy Pulse (issue #28), an optional scene. (c) 2026 Marco Porro (x.com/MarcoPorro), MIT.
// A dark landscape with a crimson sunset: one tree per Git repo, a forest when there are several. The tree grows with
// the commits of the week, its limbs are the work, a green CI lights blossoms, a failed CI turns leaves red.
// An AI agent lights the tree it works on; waiting for you is an amber light, failed a red one.
// The shape of a tree comes from the repo's name, so the same repo always grows the same tree.
// Off unless you choose it: [pulse] scene = "canopy"
PulseScene.register("canopy", {
  init: function () { this.hit = []; this.seen = 0; this.flash = {}; },

  draw: function (g, t, st, box) {
    var C = PulseScene.rgba, M = PulseScene.mix, W = box.w, H = box.h, hz = box.horizon, self = this;
    var hex = function (h, d) { h = (h || d || "#888888").slice(1); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
    var th = st.theme || {};
    var bg = hex(th.bg, "#1a1b26"), fg = hex(th.fg, "#c0caf5"), ac = hex(th.accent, "#7aa2f7");
    var ok = hex(th.ok, "#9ece6a"), warn = hex(th.warn, "#e0af68"), crit = hex(th.crit, "#f7768e");
    var still = !!(st.ui && st.ui.motion === "reduced");
    var half = !!(st.ui && st.ui.quality === "half");
    var crimson = [190, 40, 60], leafRed = [176, 36, 52];
    this.hit = [];

    // the sunset sky and the sun, low over the mountains
    var sky = g.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, C(M(bg, [20, 8, 30], 0.6), 0.96));
    sky.addColorStop(0.7, C(M(bg, crimson, 0.45), 0.96));
    sky.addColorStop(1, C(M(bg, [240, 120, 70], 0.55), 0.96));
    g.fillStyle = sky; g.fillRect(0, 0, W, hz);
    var sx = W * 0.68, sy = hz * 0.72, sr = H * 0.09;
    var sun = g.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr * 2.2);
    sun.addColorStop(0, C([255, 150, 90], 0.9)); sun.addColorStop(0.45, C(crimson, 0.55)); sun.addColorStop(1, C(crimson, 0));
    g.fillStyle = sun; g.fillRect(sx - sr * 2.2, sy - sr * 2.2, sr * 4.4, sr * 4.4);
    g.fillStyle = C([255, 120, 80], 0.95); g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();

    // mountains
    for (var m = 0; m < 2; m++) {
      g.beginPath(); g.moveTo(0, hz);
      var base = hz - H * (m ? 0.06 : 0.13);
      for (var x = 0; x <= W; x += W / 24) {
        var k = Math.sin(x / W * (m ? 9 : 6) + m * 2) * 0.5 + Math.sin(x / W * 17 + m) * 0.2;
        g.lineTo(x, base - k * H * 0.05);
      }
      g.lineTo(W, hz); g.closePath();
      g.fillStyle = C(M(bg, crimson, m ? 0.12 : 0.22), 0.95); g.fill();
    }

    // the water under the horizon, with the sun's reflection
    var water = g.createLinearGradient(0, hz, 0, H);
    water.addColorStop(0, C(M(bg, crimson, 0.35), 0.96)); water.addColorStop(1, C(M(bg, [0, 0, 0], 0.5), 0.98));
    g.fillStyle = water; g.fillRect(0, hz, W, H - hz);
    for (var r = 0; r < (half ? 6 : 12); r++) {
      var ry = hz + (r + 1) * (H - hz) * 0.045, rw = sr * (1.6 - r * 0.08);
      var wob = still ? 0 : Math.sin(t * 0.8 + r) * W * 0.004;
      g.fillStyle = C([255, 130, 90], 0.28 * (1 - r / 13));
      g.fillRect(sx - rw / 2 + wob, ry, rw, Math.max(1, H / 700));
    }

    // a commit or a push lights its tree for a moment
    var repos = (st.git || []).slice(0, 6);
    (st.events || []).forEach(function (e) {
      if (e.t <= self.seen) return;
      self.seen = Math.max(self.seen, e.t);
      if (e.kind === "commit" || e.kind === "push") {
        repos.forEach(function (rp) { if (rp.name && String(e.text || "").indexOf(rp.name) === 0) self.flash[rp.name] = t; });
      }
    });

    // which tree each agent lights: by the repo named in its text, else spread over the forest
    var agents = st.agents || [], lit = {};
    agents.forEach(function (ag, i) {
      if (!repos.length) return;
      var idx = -1;
      repos.forEach(function (rp, j) { if (idx < 0 && rp.name && String(ag.text || "").indexOf(rp.name) >= 0) idx = j; });
      if (idx < 0) idx = i % repos.length;
      var lvl = { failed: 3, waiting: 2, working: 1 }[ag.state] || 0;
      lit[idx] = Math.max(lit[idx] || 0, lvl);
    });

    var n = Math.max(1, repos.length), ground = hz + (H - hz) * 0.62;
    var list = repos.length ? repos : [{ name: "", week: 0, ci: "" }];
    list.forEach(function (rp, i) {
      var cx = W * (0.5 + (i - (n - 1) / 2) * Math.min(0.26, 0.8 / n));
      var size = (n > 3 ? 0.7 : n > 1 ? 0.85 : 1) * H;
      self.tree(g, rp, cx, ground, size, t, still, half, { bg: bg, fg: fg, ac: ac, ok: ok, warn: warn, crit: crit, leaf: leafRed }, lit[i] || 0,
                self.flash[rp.name] != null ? Math.max(0, 1 - (t - self.flash[rp.name]) / 2.5) : 0);
    });

    if (st.away) { g.fillStyle = C(bg, 0.25); g.fillRect(0, 0, W, H); }
  },

  tree: function (g, rp, cx, gy, S, t, still, half, P, light, flash) {
    var C = PulseScene.rgba, M = PulseScene.mix;
    var name = rp.name || "pulse", seed = 7;
    for (var c = 0; c < name.length; c++) seed = (seed * 31 + name.charCodeAt(c)) % 2147483647;
    var rnd = PulseScene.rand(seed);
    var week = Math.max(0, +rp.week || 0), growth = Math.min(1, week / 40);   // 40 commits in a week: a full crown
    var trunkH = S * (0.16 + growth * 0.08), depth = half ? 4 : 5;
    var sway = still ? 0 : Math.sin(t * 0.6 + seed % 7) * 0.025;
    var bark = M(P.bg, [60, 30, 30], 0.6), leaves = [];
    var glow = light === 3 ? P.crit : light === 2 ? P.warn : light === 1 ? P.ac : null;

    if (glow) {   // the agent working on this repo lights its tree
      var pulse = still ? 0.35 : 0.25 + 0.15 * Math.sin(t * (light === 2 ? 3 : 1.5));
      var gl = g.createRadialGradient(cx, gy - trunkH * 1.6, 0, cx, gy - trunkH * 1.6, S * 0.3);
      gl.addColorStop(0, C(glow, pulse + 0.15)); gl.addColorStop(1, C(glow, 0));
      g.fillStyle = gl; g.fillRect(cx - S * 0.3, gy - trunkH * 1.6 - S * 0.3, S * 0.6, S * 0.6);
    }
    // reflection of the trunk in the water
    g.fillStyle = C(bark, 0.25); g.fillRect(cx - S * 0.008, gy, S * 0.016, trunkH * 0.8);

    var branch = function (x, y, ang, len, w, d) {
      var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      g.strokeStyle = C(bark, 0.95); g.lineWidth = Math.max(1, w); g.lineCap = "round";
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + len * 0.08, (y + y2) / 2, x2, y2); g.stroke();
      if (d <= 0) { leaves.push([x2, y2]); return; }
      var forks = d === depth - 1 ? 3 : 2;
      for (var f = 0; f < forks; f++) {
        var spread = 0.35 + rnd() * 0.35;
        branch(x2, y2, ang + (f - (forks - 1) / 2) * spread * 1.6 + sway + (rnd() - 0.5) * 0.2, len * (0.66 + rnd() * 0.1), w * 0.62, d - 1);
      }
    };
    branch(cx, gy, -Math.PI / 2 + sway, trunkH, S * 0.018, depth);

    // leaves: more of them as the week grows; red, or the CI colour at the tips
    var per = Math.round(2 + growth * (half ? 4 : 7));
    var ciCol = rp.ci === "fail" ? P.crit : null;
    leaves.forEach(function (p, i) {
      for (var k = 0; k < per; k++) {
        var a = rnd() * Math.PI * 2, dd = Math.sqrt(rnd()) * S * 0.035;
        var lx = p[0] + Math.cos(a) * dd, ly = p[1] + Math.sin(a) * dd * 0.8;
        var col = ciCol || (rp.ci === "ok" && k === 0 ? M(leafSafe(P), [255, 210, 220], 0.55) : leafSafe(P));
        g.fillStyle = C(M(col, P.bg, rnd() * 0.3), 0.85);
        g.beginPath(); g.ellipse(lx, ly, S * 0.009, S * 0.005, a, 0, Math.PI * 2); g.fill();
      }
    });
    if (flash > 0) {   // a new commit: a soft ring of light
      g.strokeStyle = C(P.fg, 0.5 * flash); g.lineWidth = Math.max(1, S / 500);
      g.beginPath(); g.arc(cx, gy - trunkH * 1.5, S * (0.12 + (1 - flash) * 0.12), 0, Math.PI * 2); g.stroke();
    }
    function leafSafe(Q) { return Q.leaf; }
    var label = (rp.name || "no repo yet") + (rp.name ? " · " + week + " commits this week" : "") +
      (rp.branch && rp.name ? " · " + rp.branch : "") + (rp.ci ? " · CI " + (rp.ci === "ok" ? "green" : rp.ci === "fail" ? "failed" : rp.ci) : "") +
      (rp.dirty ? " · " + rp.dirty + " changed" : "");
    this.hit.push([cx, gy - trunkH * 1.6, S * 0.22, label]);
  },

  click: function (x, y) {
    var best = null, bd = 1e9;
    (this.hit || []).forEach(function (h) { var d = Math.hypot(h[0] - x, h[1] - y); if (d < h[2] && d < bd) { bd = d; best = h[3]; } });
    return best;
  }
});
