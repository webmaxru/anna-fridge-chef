import json, subprocess, sys, pathlib
P = pathlib.Path(__file__).parent.parent / "executas/fridge-chef/fridge_chef_plugin.py"

def call(items):
    req = {"jsonrpc": "2.0", "id": 1, "method": "invoke",
           "params": {"tool": "normalize_ingredients", "arguments": {"items": items}}}
    out = subprocess.run([sys.executable, str(P)], input=json.dumps(req) + "\n", capture_output=True, text=True).stdout
    return json.loads(out)["result"]["data"]["items"]

def test_dedupe_and_trim():
    assert call(["Egg", " egg ", "spinach", ""]) == ["Egg", "spinach"]

def test_cap():
    assert len(call([f"item{i}" for i in range(100)])) == 60
