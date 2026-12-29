"""Optional scenes for issue #28: canopy (CommitCanopy) and garage (BuildGarage). They are off unless
[pulse] scene names them, and the default scene stays sphere."""
import importlib.machinery
import importlib.util
import json
import shutil
import subprocess
import tomllib
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "extras/pulse/omarchy-pulse"
loader = importlib.machinery.SourceFileLoader("pulse_feat", str(path))
spec = importlib.util.spec_from_loader(loader.name, loader)
pulse = importlib.util.module_from_spec(spec)
loader.exec_module(pulse)
WEB = path.parent / "web"

HARNESS = r"""
const fs = require("fs");
let reg = null;
global.PulseScene = { register: (n, d) => { reg = [n, d]; }, rgba: (c, a) => "rgba(" + c.map(v => v | 0).join(",") + "," + a + ")",
  mix: (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), rand: (seed) => { let s = (Math.abs(seed | 0) % 2147483646) + 1; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; } };
eval(fs.readFileSync(process.argv[1], "utf8"));
let calls = 0; const texts = [];
const ctx = new Proxy({}, { get: (o, k) => {
  if (k === "createLinearGradient" || k === "createRadialGradient") return () => { calls++; return { addColorStop() {} }; };
  if (k === "fillText") return (s) => { calls++; texts.push(String(s)); };
  if (k === "measureText") return () => ({ width: 10 });
  return (...a) => { calls++; for (const v of a) if (typeof v === "number" && !isFinite(v)) throw new Error("bad number in " + String(k)); };
}, set: () => true });
const scene = reg[1]; scene.init(ctx, { w: 1920, h: 1080, scale: 1 });
const full = (o) => Object.assign({ t: 1000, sys: { cpu: 42, gpu: 17, ram: 63, disk: 71, rx: 50000, tx: 2000 },
  agents: [{ name: "claude", state: "working", since: 900, text: "repo-a" }, { name: "codex", state: "waiting", since: 800, text: "" },
           { name: "grok", state: "failed", since: 700, text: "" }, { name: "pi", state: "done", since: 600, text: "" }],
  git: [{ name: "repo-a", branch: "main", week: 23, dirty: 2, ci: "ok" }, { name: "repo-b", branch: "dev", week: 3, dirty: 0, ci: "fail" },
        { name: "repo-c", branch: "x", week: 0, ci: "run" }],
  events: [{ kind: "commit", text: "repo-a · fix", t: 990 }], ui: { motion: "full", quality: "full" }, theme: {} }, o || {});
const box = { w: 1920, h: 1080, horizon: 800 };
const out = { name: reg[0] };
for (const q of ["full", "half"]) for (const m of ["full", "reduced"]) for (let f = 0; f < 30; f++) scene.draw(ctx, 10 + f / 10, full({ ui: { motion: m, quality: q } }), box);
scene.draw(ctx, 20, full({ agents: [], git: [] }), box);          // nothing running
scene.draw(ctx, 21, {}, box);                                      // no data at all
scene.draw(ctx, 22, full({ privacy: true, away: true }), box);
scene.draw(ctx, 23, full(), { w: 800, h: 600, horizon: 430 });
out.calls = calls;
scene.draw(ctx, 24, full(), box);
const hits = (scene.hit || []).map(h => h[3]);
out.hits = hits;
out.clicks = (scene.hit || []).map(h => scene.click(h[0], h[1]));
out.miss = scene.click(5, 5);
// deterministic: the same repo draws the same picture
console.log(JSON.stringify(out));
"""


@unittest.skipUnless(shutil.which("node"), "node")
class FeatureSceneTests(unittest.TestCase):
    def run_scene(self, name):
        r = subprocess.run(["node", "-e", HARNESS, str(WEB / "scenes" / f"{name}.js")], capture_output=True, text=True, timeout=60)
        self.assertEqual(r.returncode, 0, r.stderr[-800:])
        return json.loads(r.stdout)

    def test_canopy_draws_and_answers_clicks(self):
        o = self.run_scene("canopy")
        self.assertEqual(o["name"], "canopy")
        self.assertGreater(o["calls"], 500)
        self.assertTrue(any(h.startswith("repo-a · 23 commits this week") and "CI green" in h for h in o["hits"]), o["hits"])
        self.assertTrue(any("CI failed" in h for h in o["hits"]), o["hits"])
        self.assertIn(o["clicks"][0], o["hits"])
        self.assertIsNone(o["miss"])

    def test_garage_draws_and_answers_clicks(self):
        o = self.run_scene("garage")
        self.assertEqual(o["name"], "garage")
        self.assertGreater(o["calls"], 300)
        self.assertTrue(any(h.startswith("claude · working") for h in o["hits"]), o["hits"])
        self.assertTrue(any(h.startswith("codex · waiting") for h in o["hits"]), o["hits"])
        self.assertTrue(any(h.startswith("CPU · 42%") for h in o["hits"]), o["hits"])
        self.assertIsNone(o["miss"])

    def test_scenes_pass_the_checks_and_are_optional(self):
        for name in ("canopy", "garage"):
            src = (WEB / "scenes" / f"{name}.js").read_text()
            self.assertEqual(pulse.scene_check(src)[0][0], "ok", name)
            self.assertTrue(str(pulse.scene_path(name)).endswith(f"web/scenes/{name}.js"))
        default = tomllib.loads((ROOT / "extras/pulse/pulse.toml").read_text())["pulse"]["scene"]
        self.assertEqual(default, "sphere")


if __name__ == "__main__":
    unittest.main()
