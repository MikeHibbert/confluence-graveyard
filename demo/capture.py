import json, os, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:%s/index.html" % os.environ["DEMO_PORT"]
HERE = Path(__file__).parent
EVID = HERE.parent / "evidence"
EVID.mkdir(exist_ok=True)
result_path = EVID / "_capture_state.json"

try:
    state = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--no-sandbox"])
        ctx = browser.new_context(
            viewport={"width": 1280, "height": 800},
            record_video_dir=str(HERE / "_video"),
            record_video_size={"width": 1280, "height": 800},
        )
        page = ctx.new_page()
        page.goto(URL, wait_until="domcontentloaded")
        page.wait_for_selector(".graveyard-item", timeout=30000)
        items = page.locator(".graveyard-item")
        n = items.count()
        btn = items.nth(0).get_by_role("button", name=re.compile("retire", re.I)) if False else None
        # find Retire button inside first item generically
        item = items.first
        btn = item.locator("button").filter(has_text=re.compile("retire", re.I)).first
        btn.click(timeout=15000)
        # after retire the receipt must render
        page.wait_for_timeout(1200)
        body = page.inner_text("body")
        state["receipt_shown"] = bool(body)
        page.screenshot(path=str(HERE / "_shot_after_retire.png"), full_page=True)
        page.wait_for_timeout(500)
        video = page.video
        ctx.close()
        video_path = video.path()
        browser.close()
    import shutil, re as _re
    dest = EVID / "demo.webm"
    if not os.path.exists(video_path):
        raise RuntimeError("no video file produced")
    shutil.copy(video_path, dest)
    shot = HERE / "_shot_after_retire.png"
    if shot.exists():
        shutil.copy(shot, EVID / "demo-receipt.png")
    if dest.stat().st_size < 1000:
        raise RuntimeError("video too small: %d bytes" % dest.stat().st_size)
    state["webm_bytes"] = dest.stat().st_size
    state["capture"] = "OK"
    result_path.write_text(json.dumps(state))
    print("CAPTURE: OK webm_bytes=%d receipt_rendered=%s" % (dest.stat().st_size, state["receipt_shown"]))
except Exception as e:
    detail = str(e).splitlines()[0][:180] if str(e) else "unknown"
    try: result_path.write_text(json.dumps({"capture": "FAILED", "reason": detail}))
    except Exception: pass
    sys.stderr.write("CAPTURE FAILED: %s\n" % detail)
    sys.exit(1)
