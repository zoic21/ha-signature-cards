"""Populate Recorder in the isolated Signature test dashboard."""
import json
import os
import time
from urllib.request import Request, urlopen


def request(path, data=None):
    url = os.environ["HA_URL"].rstrip("/") + path
    headers = {"Authorization": "Bearer " + os.environ["HA_TOKEN"], "Content-Type": "application/json"}
    body = json.dumps(data).encode() if data is not None else None
    with urlopen(Request(url, data=body, headers=headers), timeout=30) as response:
        return json.load(response)


def set_number(entity, value):
    request("/api/services/input_number/set_value", {"entity_id": entity, "value": value})


def next_statistics_interval():
    # Recorder compiles finished five-minute intervals just after the boundary.
    time.sleep(300 - time.time() % 300 + 20)


def seed():
    meter = "input_number.qa_meter"
    value = float(request("/api/states/" + meter)["state"])
    for angle in (0, 90, 180, 270, 90):
        set_number("input_number.qa_direction", angle)
        time.sleep(1.05)
    print("Recording a baseline and a second sample in consecutive intervals...", flush=True)
    set_number(meter, value + 1)
    next_statistics_interval()
    set_number(meter, value + 2)
    next_statistics_interval()
    print("Direction history and energy counters ready.")


if __name__ == "__main__":
    seed()
