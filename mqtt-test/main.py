#!/usr/bin/env python3
"""

MQTT → WebSocket bridge for browsers
- MQTT broker: 192.168.0.202:1883 (TCP), no auth
- Subscribes: sensors/rotator/#
- Serves WS endpoint: ws://<this-pi-ip>:8765/ws
Every MQTT message triggers a WebSocket broadcast.
"""

import asyncio
import json
import signal
from datetime import datetime
from typing import Set

import paho.mqtt.client as mqtt
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import PlainTextResponse

# --- MQTT config (your original settings) ---
BROKER_HOST = "192.168.0.202"
BROKER_PORT = 1883
TRANSPORT   = "tcp"                # tcp | websockets
TOPIC       = "sensors/rotator/#"
QOS         = 0
KEEPALIVE   = 60

def now():
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# --- FastAPI app + WS plumbing ---
app = FastAPI()
_clients: Set[asyncio.Queue] = set()
_loop: asyncio.AbstractEventLoop | None = None

@app.get("/health", response_class=PlainTextResponse)
async def health():
    return "ok"

@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket):
    """Each client gets a queue; we push MQTT messages into all queues."""
    await ws.accept()
    q: asyncio.Queue[str] = asyncio.Queue(maxsize=200)
    _clients.add(q)
    print(f"[{now()}] [WS] Client connected. total={len(_clients)}")
    try:
        await ws.send_text(json.dumps({"event": "hello", "topic": TOPIC}))
        while True:
            msg = await q.get()
            await ws.send_text(msg)
    except WebSocketDisconnect:
        pass
    finally:
        _clients.discard(q)
        print(f"[{now()}] [WS] Client disconnected. total={len(_clients)}")

# --- MQTT handlers (broadcast to WS clients on every message) ---
def _broadcast_to_ws(outbound: str):
    """Thread-safe fan-out from MQTT thread to all client queues."""
    if _loop is None:
        return
    for q in list(_clients):
        _loop.call_soon_threadsafe(lambda _q=q, _m=outbound: _q.put_nowait(_m))

def _on_connect(client, userdata, flags, rc, properties=None):
    print(f"[{now()}] [MQTT] Connected rc={rc} ({mqtt.error_string(rc)})")
    if rc == 0:
        client.subscribe(TOPIC, qos=QOS)
        print(f"[{now()}] [MQTT] Subscribed '{TOPIC}' QoS={QOS}")

def _on_message(client, userdata, msg):
    payload = msg.payload
    ts_ms = int(datetime.now().timestamp() * 1000)

    # Prefer JSON
    try:
        text = payload.decode("utf-8", errors="strict")
        parsed = json.loads(text)
        outbound = json.dumps({"topic": msg.topic, "data": parsed, "ts": ts_ms})
        print(f"[{now()}] [MQTT] {msg.topic} ({len(payload)}b) -> JSON")
        _broadcast_to_ws(outbound)
        return
    except Exception:
        pass

    # Try UTF-8 text (len-limited)
    try:
        text = payload.decode("utf-8", errors="replace")
        if len(text) > 500:
            text = text[:500] + "…"
        outbound = json.dumps({"topic": msg.topic, "data": text, "ts": ts_ms})
        print(f"[{now()}] [MQTT] {msg.topic} ({len(payload)}b) -> TEXT")
        _broadcast_to_ws(outbound)
        return
    except Exception:
        pass

    # Binary preview
    hex_preview = " ".join(f"{b:02x}" for b in payload[:32])
    outbound = json.dumps({
        "topic": msg.topic,
        "data": {"binary_preview": hex_preview, "length": len(payload)},
        "ts": ts_ms
    })
    print(f"[{now()}] [MQTT] {msg.topic} ({len(payload)}b) -> BINARY")
    _broadcast_to_ws(outbound)

def _on_disconnect(client, userdata, rc, properties=None):
    print(f"[{now()}] [MQTT] Disconnected rc={rc} ({mqtt.error_string(rc)})")

@app.on_event("startup")
async def on_startup():
    """Start MQTT client in its own thread; capture the asyncio loop for fan-out."""
    global _loop
    _loop = asyncio.get_running_loop()

    client = mqtt.Client(client_id="piB-ws-bridge", transport=TRANSPORT)
    client.on_connect = _on_connect
    client.on_message = _on_message
    client.on_disconnect = _on_disconnect

    print(f"[{now()}] [MQTT] Connecting to {BROKER_HOST}:{BROKER_PORT} via {TRANSPORT}…")
    client.connect(BROKER_HOST, BROKER_PORT, KEEPALIVE)
    client.loop_start()
    app.state.mqtt = client

@app.on_event("shutdown")
async def on_shutdown():
    client: mqtt.Client = app.state.mqtt
    client.loop_stop()
    client.disconnect()
    print(f"[{now()}] [MQTT] Stopped.")

def main():
    # Allow CTRL+C to stop uvicorn cleanly when run as a script
    def _sig_handler(sig, frame):
        raise KeyboardInterrupt()
    signal.signal(signal.SIGINT, _sig_handler)
    signal.signal(signal.SIGTERM, _sig_handler)

    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8765,
        # ↑ increase WS message size limit to ~10 MB
        ws_max_size=10 * 1024 * 1024,
        # optional niceties:
        # ws_ping_interval=20,
        # ws_ping_timeout=20,
    )

if __name__ == "__main__":
    main()
