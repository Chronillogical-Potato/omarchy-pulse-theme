// garage: BuildGarage for Omarchy Pulse (issue #28), an optional scene. (c) 2026 Marco Porro (x.com/MarcoPorro), MIT.
// A dark workshop with red accent light: your PC is a coupe (no brand, no logo), the AI agents are mechanics.
// Working: the mechanic works at the car. Idle: stands by. Waiting for you: an amber light. Failed: a red light.
// Done: a short green flash. The instrument cluster shows CPU as engine load, GPU, RAM, disk and network.
// A repo's CI: green, running (amber) or failed (red) on the board behind the car.
// Off unless you choose it: [pulse] scene = "garage"
PulseScene.register("garage", {
  init: function () { this.hit = []; this.doneAt = {}; this.prev = {}; },

  draw: function (g, t, st, box) {
    var C = PulseScene.rgba, M = PulseScene.mix, W = box.w, H = box.h, hz = box.horizon, self = this;
    var hex = function (h, d) { h = (h || d || "#888888").slice(1); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
    var th = st.theme || {};
    var bg = hex(th.bg, "#111116"), fg = hex(th.fg, "#d0d0d8"), ac = hex(th.accent, "#e5484d");
    var ok = hex(th.ok, "#9ece6a"), warn = hex(th.warn, "#e0af68"), crit = hex(th.crit, "#f7768e");
    var still = !!(st.ui && st.ui.motion === "reduced");
    var half = !!(st.ui && st.ui.quality === "half");
    var red = [214, 40, 52], sys = st.sys || {};
    this.hit = [];

    // the workshop: dark wall, red strip lights, floor
    var wall = g.createLinearGradient(0, 0, 0, hz);
    wall.addColorStop(0, C(M(bg, [0, 0, 0], 0.55), 0.98)); wall.addColorStop(1, C(M(bg, red, 0.08), 0.98));
    g.fillStyle = wall; g.fillRect(0, 0, W, hz);
    for (var s = 0; s < 3; s++) {
      var lx = W * (0.2 + s * 0.3);
      g.fillStyle = C(red, 0.75); g.fillRect(lx - W * 0.08, H * 0.06, W * 0.16, Math.max(2, H / 300));
      var lg = g.createLinearGradient(0, H * 0.06, 0, hz * 0.7);
      lg.addColorStop(0, C(red, 0.16)); lg.addColorStop(1, C(red, 0));
      g.fillStyle = lg; g.fillRect(lx - W * 0.1, H * 0.06, W * 0.2, hz * 0.64);
    }
    var floor = g.createLinearGradient(0, hz, 0, H);
    floor.addColorStop(0, C(M(bg, [40, 40, 46], 0.4), 0.98)); floor.addColorStop(1, C(M(bg, [0, 0, 0], 0.6), 0.98));
    g.fillStyle = floor; g.fillRect(0, hz, W, H - hz);

    // the CI board: one lamp per repo
    var repos = (st.git || []).slice(0, 6), bx = W * 0.5, by = hz * 0.42;
    repos.forEach(function (rp, i) {
      var x = bx + (i - (repos.length - 1) / 2) * W * 0.045;
      var col = rp.ci === "fail" ? crit : rp.ci === "run" ? warn : rp.ci === "ok" ? ok : M(fg, bg, 0.6);
      var a = rp.ci === "run" && !still ? 0.55 + 0.4 * Math.sin(t * 4) : 0.9;
      g.fillStyle = C(col, a); g.beginPath(); g.arc(x, by, H * 0.009, 0, Math.PI * 2); g.fill();
      self.hit.push([x, by, H * 0.02, (rp.name || "a repo") + (rp.branch ? " · " + rp.branch : "") + (rp.ci ? " · CI " + (rp.ci === "ok" ? "green" : rp.ci === "fail" ? "failed" : rp.ci) : "")]);
    });

    // the coupe, side view, in the middle of the floor
    var cx = W * 0.5, gy = hz + (H - hz) * 0.66, L = W * 0.3, hgt = H * 0.11;
    var spot = g.createRadialGradient(cx, gy, L * 0.1, cx, gy, L * 0.7);
    spot.addColorStop(0, C(red, 0.22)); spot.addColorStop(1, C(red, 0));
    g.fillStyle = spot; g.fillRect(cx - L * 0.7, gy - L * 0.5, L * 1.4, L * 0.7);
    g.fillStyle = C([0, 0, 0], 0.45); g.beginPath(); g.ellipse(cx, gy + hgt * 0.05, L * 0.55, hgt * 0.16, 0, 0, Math.PI * 2); g.fill();
    var body = g.createLinearGradient(0, gy - hgt, 0, gy);
    body.addColorStop(0, C([58, 58, 66], 1)); body.addColorStop(0.5, C([22, 22, 26], 1)); body.addColorStop(1, C([8, 8, 10], 1));
    g.fillStyle = body; g.beginPath();
    g.moveTo(cx - L * 0.5, gy - hgt * 0.15);
    g.lineTo(cx - L * 0.48, gy - hgt * 0.42);
    g.quadraticCurveTo(cx - L * 0.36, gy - hgt * 0.52, cx - L * 0.22, gy - hgt * 0.56);
    g.quadraticCurveTo(cx - L * 0.08, gy - hgt * 1.02, cx + L * 0.1, gy - hgt * 1.0);
    g.quadraticCurveTo(cx + L * 0.26, gy - hgt * 0.96, cx + L * 0.34, gy - hgt * 0.5);
    g.quadraticCurveTo(cx + L * 0.48, gy - hgt * 0.46, cx + L * 0.5, gy - hgt * 0.3);
    g.lineTo(cx + L * 0.5, gy - hgt * 0.12);
    g.closePath(); g.fill();
    g.strokeStyle = C(red, 0.55); g.lineWidth = Math.max(1, H / 600); g.stroke();   // the red accent line
    g.fillStyle = C(M(bg, ac, 0.25), 0.9); g.beginPath();   // windows
    g.moveTo(cx - L * 0.19, gy - hgt * 0.58); g.quadraticCurveTo(cx - L * 0.06, gy - hgt * 0.94, cx + L * 0.09, gy - hgt * 0.92);
    g.quadraticCurveTo(cx + L * 0.22, gy - hgt * 0.88, cx + L * 0.29, gy - hgt * 0.54); g.closePath(); g.fill();
    [-0.31, 0.31].forEach(function (wx) {   // wheels
      var x = cx + L * wx, rr = hgt * 0.3;
      g.fillStyle = C([6, 6, 8], 1); g.beginPath(); g.arc(x, gy - rr * 0.6, rr, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C([120, 120, 130], 0.8); g.lineWidth = Math.max(1, rr * 0.12); g.beginPath(); g.arc(x, gy - rr * 0.6, rr * 0.55, 0, Math.PI * 2); g.stroke();
    });
    g.fillStyle = C([255, 230, 210], 0.9); g.fillRect(cx + L * 0.47, gy - hgt * 0.4, L * 0.03, hgt * 0.08);   // headlight
    g.fillStyle = C(red, 0.95); g.fillRect(cx - L * 0.5, gy - hgt * 0.4, L * 0.025, hgt * 0.07);              // tail light

    // the mechanics: one per agent
    var agents = (st.agents || []).slice(0, 6), nA = agents.length;
    agents.forEach(function (ag, i) {
      var side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
      var x = cx + side * L * (0.56 + row * 0.13), y = gy + row * H * 0.01;
      var key = ag.name || "#" + i, state = ag.state || "idle";
      if (self.prev[key] !== undefined && self.prev[key] !== "done" && state === "done") self.doneAt[key] = t;
      self.prev[key] = state;
      var gone = state === "gone";
      var bob = state === "working" && !still ? Math.sin(t * 8 + i) * H * 0.006 : 0;
      var mh = H * 0.075, col = gone ? M(fg, bg, 0.7) : M(fg, bg, 0.25);
      g.strokeStyle = C(col, gone ? 0.4 : 0.95); g.fillStyle = C(col, gone ? 0.4 : 0.95); g.lineWidth = Math.max(2, H / 260); g.lineCap = "round";
      g.beginPath(); g.arc(x, y - mh + bob, mh * 0.16, 0, Math.PI * 2); g.fill();                  // head
      g.beginPath(); g.moveTo(x, y - mh * 0.8 + bob); g.lineTo(x, y - mh * 0.38); g.stroke();       // body
      g.beginPath(); g.moveTo(x, y - mh * 0.38); g.lineTo(x - mh * 0.14, y); g.moveTo(x, y - mh * 0.38); g.lineTo(x + mh * 0.14, y); g.stroke();   // legs
      g.beginPath(); g.moveTo(x, y - mh * 0.72 + bob);                                              // arms
      if (state === "working") { g.lineTo(x - side * mh * 0.42, y - mh * 0.55 + bob * 2); }
      else { g.lineTo(x - mh * 0.2, y - mh * 0.45); g.moveTo(x, y - mh * 0.72 + bob); g.lineTo(x + mh * 0.2, y - mh * 0.45); }
      g.stroke();
      var lamp = state === "failed" ? crit : state === "waiting" ? warn : null;
      if (lamp) {
        var bl = still ? 0.8 : 0.5 + 0.45 * Math.sin(t * (state === "failed" ? 5 : 3));
        var lg2 = g.createRadialGradient(x, y - mh * 1.3, 0, x, y - mh * 1.3, mh * 0.5);
        lg2.addColorStop(0, C(lamp, bl)); lg2.addColorStop(1, C(lamp, 0));
        g.fillStyle = lg2; g.fillRect(x - mh * 0.5, y - mh * 1.8, mh, mh);
      }
      var done = self.doneAt[key] != null ? 1 - (t - self.doneAt[key]) / 2 : 0;
      if (done > 0) { g.strokeStyle = C(ok, 0.8 * done); g.lineWidth = Math.max(1, H / 500); g.beginPath(); g.arc(x, y - mh * 0.5, mh * (0.6 + (1 - done) * 0.5), 0, Math.PI * 2); g.stroke(); }
      var mins = Math.max(0, Math.round(((st.t || Date.now() / 1000) - (ag.since || st.t || Date.now() / 1000)) / 60));
      self.hit.push([x, y - mh * 0.5, mh * 0.8, (ag.name || "an agent") + " · " + state + (ag.text && !st.privacy ? " · " + ag.text : "") + (mins ? " · " + mins + " min" : "")]);
    });
    if (!nA) {   // nobody in the workshop: still a nice picture
      g.fillStyle = C(fg, 0.0);
    }

    // the instrument cluster: CPU as engine load, GPU, RAM, disk, network
    var gauges = [["CPU", sys.cpu], ["GPU", sys.gpu], ["RAM", sys.ram], ["DISK", sys.disk]];
    var gw = W * 0.05, gx0 = W * 0.5 - gw * 2.1, gyy = H * 0.955;
    gauges.forEach(function (gg, i) {
      var x = gx0 + i * gw * 1.4, v = gg[1] == null ? null : Math.max(0, Math.min(100, +gg[1]));
      g.strokeStyle = C(fg, 0.18); g.lineWidth = Math.max(2, H / 300);
      g.beginPath(); g.arc(x, gyy, gw * 0.42, Math.PI * 0.8, Math.PI * 2.2); g.stroke();
      if (v != null) {
        g.strokeStyle = C(v >= 90 ? crit : v >= 75 ? warn : red, 0.95);
        g.beginPath(); g.arc(x, gyy, gw * 0.42, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * v / 100)); g.stroke();
      }
      g.fillStyle = C(fg, 0.8); g.font = Math.round(H * 0.014) + "px monospace"; g.textAlign = "center";
      g.fillText(gg[0] + (v == null ? "" : " " + Math.round(v) + "%"), x, gyy + gw * 0.2);
      self.hit.push([x, gyy, gw * 0.5, gg[0] + (v == null ? " · n/a" : " · " + Math.round(v) + "%")]);
    });
    var net = (sys.rx || 0) + (sys.tx || 0), nx = gx0 + 4 * gw * 1.4;
    for (var b = 0; b < 4; b++) {   // network: bars that light with traffic
      var on = net > Math.pow(10, 3 + b * 1.5);
      g.fillStyle = C(on ? red : fg, on ? 0.9 : 0.2);
      g.fillRect(nx + b * gw * 0.12, gyy + gw * 0.1 - b * gw * 0.08, gw * 0.08, gw * 0.1 + b * gw * 0.08);
    }
    if (!half && st.away) { g.fillStyle = C(bg, 0.3); g.fillRect(0, 0, W, H); }
  },

  click: function (x, y) {
    var best = null, bd = 1e9;
    (this.hit || []).forEach(function (h) { var d = Math.hypot(h[0] - x, h[1] - y); if (d < h[2] * 1.5 && d < bd) { bd = d; best = h[3]; } });
    return best;
  }
});
