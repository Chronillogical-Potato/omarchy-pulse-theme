"""Audit fixes: source processes stop with their shell, a chatty stderr does not block a stream, and the city
name typed at install is written as valid TOML."""
import importlib.machinery
import importlib.util
import json
import os
import shutil
import subprocess
import tempfile
import time
import tomllib
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INSTALL = ROOT / "extras/install-live"


def load_pulse(home: Path):
    os.environ["HOME"] = str(home)
    os.environ["XDG_CONFIG_HOME"] = str(home / ".config")
    path = ROOT / "extras/pulse/omarchy-pulse"
    loader = importlib.machinery.SourceFileLoader("pulse_audit", str(path))
    spec = importlib.util.spec_from_loader(loader.name, loader)
    mod = importlib.util.module_from_spec(spec)
    loader.exec_module(mod)
    return mod


def running(marker: str) -> int:
    out = subprocess.run(["pgrep", "-fc", marker], capture_output=True, text=True).stdout.strip()
    return int(out or 0)


class SourceProcessTests(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.old = {k: os.environ.get(k) for k in ("HOME", "XDG_CONFIG_HOME")}
        self.pulse = load_pulse(self.tmp)
        self.marker = f"pulse_audit_{os.getpid()}_{id(self)}"
        self.sleeper = self.tmp / self.marker
        shutil.copy("/bin/sleep", self.sleeper)
        self.addCleanup(subprocess.run, ["pkill", "-f", self.marker])
        self.cfg = self.pulse.CONF_DIR
        self.cfg.mkdir(parents=True, exist_ok=True)

    def tearDown(self):
        for k, v in self.old.items():
            if v is None:
                os.environ.pop(k, None)
            else:
                os.environ[k] = v

    def write(self, text):
        (self.cfg / "pulse.toml").write_text(text)
        time.sleep(0.05)

    def wait_for(self, n, secs=5):
        end = time.time() + secs
        while time.time() < end:
            if running(self.marker) == n:
                return True
            time.sleep(0.1)
        return False

    def test_reload_stops_what_a_stream_started(self):
        self.write(f'[[source]]\nname = "s"\nstream = "{self.sleeper} 600; true"\n')
        hub = self.pulse.Hub()
        hub.reload(force=True)
        self.assertTrue(self.wait_for(2), "the stream did not start")
        for i in range(2):
            self.write(f'[[source]]\nname = "s"\nstream = "{self.sleeper} 600; true"\n# {i}\n')
            hub.reload()
            time.sleep(1.2)
        hub.gen += 1   # stop the last generation too
        for p in list(hub.procs):
            hub.stop_group(p)
        self.assertTrue(self.wait_for(0), f"{running(self.marker)} stream children left behind")

    def test_command_timeout_stops_what_the_command_started(self):
        self.write(f'[[source]]\nname = "c"\ncommand = "{self.sleeper} 300; true"\ntimeout = 1\nevery = 1\n')
        hub = self.pulse.Hub()
        hub.reload(force=True)
        time.sleep(5)
        hub.gen += 1
        self.assertEqual(running(self.marker), 0, "children of a timed-out command are still running")

    def test_command_result_is_unchanged(self):
        hub = self.pulse.Hub()
        r = hub.run_command({"command": "echo out; echo err >&2; exit 3"})
        self.assertEqual((r.returncode, r.stdout, r.stderr), (3, b"out\n", b"err\n"))

    def test_stream_with_a_lot_of_stderr_keeps_going(self):
        stream = 'i=0; while [ $i -lt 4000 ]; do echo line$i; echo "warning padding padding padding padding padding padding" >&2; i=$((i+1)); done; sleep 300'
        self.write('[[source]]\nname = "s"\ntype = "text"\nstream = ' + json.dumps(stream) + "\n")
        hub = self.pulse.Hub()
        hub.reload(force=True)
        time.sleep(6)
        hub.gen += 1
        for p in list(hub.procs):
            hub.stop_group(p)
        text = str((hub.widgets.get("s") or {}).get("data"))
        self.assertIn("line3999", text, text)

    def test_finished_streams_are_not_kept(self):
        self.write('[[source]]\nname = "s"\nstream = "echo tick"\n')
        hub = self.pulse.Hub()
        hub.reload(force=True)
        time.sleep(8)
        hub.gen += 1
        self.assertLessEqual(len(hub.procs), 1, hub.procs)


class CityNameTests(unittest.TestCase):
    def city(self, name):
        tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, tmp, True)
        (tmp / "pulse.toml").write_text('city = ""\n')
        src = INSTALL.read_text()
        start = src.index("  # a city name goes")
        end = src.index("  fi\n", start) + len("  fi\n")
        script = 'city="$1"; cfg_dir="$2"\n' + src[start:end]
        subprocess.run(["bash", "-c", script, "_", name, str(tmp)], check=True)
        return tomllib.loads((tmp / "pulse.toml").read_text())["city"]

    def test_plain_name(self):
        self.assertEqual(self.city("Milano"), "Milano")

    def test_ampersand_backslash_and_quote(self):
        self.assertEqual(self.city("A&B"), "A&B")
        self.assertEqual(self.city("C:\\Users"), "C:\\Users")
        self.assertEqual(self.city('Say "hi"'), 'Say "hi"')


if __name__ == "__main__":
    unittest.main()
