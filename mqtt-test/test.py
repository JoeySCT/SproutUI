#!/usr/bin/env python3
# Simple WebSocket test client to verify mqtt_ws_bridge is working
# Updated: allow large messages (e.g., base64-encoded images)

import asyncio
import websockets

WS_URL = "ws://192.168.0.204:8765/ws"

async def listen():
    print(f"Connecting to {WS_URL} ...")
    try:
        # Disable max_size limit so we can handle large frames (e.g. >1MB)
        async with websockets.connect(WS_URL, max_size=None) as ws:
            print("Connected! Listening for messages...")
            async for message in ws:
                # For very large binary/text payloads, you may want to avoid
                # printing the whole thing; here we limit preview length.
                preview = message if len(message) < 200 else message[:200] + "…"
                print("Received:", preview)
    except Exception as e:
        print("Connection failed:", e)

if __name__ == "__main__":
    asyncio.run(listen())
