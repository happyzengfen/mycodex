from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Dict, List


DEFAULT_EVENTS = [
    {
        "id": "brunch-meetup",
        "title": "城市漫步与周末早午餐",
        "location": "上海·新天地集合",
        "start_time": "2024-08-17T10:00:00",
        "end_time": "2024-08-17T14:00:00",
        "description": "跟随城市达人探索周末的上海街区，收官是充满仪式感的早午餐。",
        "tags": ["城市探索", "美食"],
        "capacity": 20,
        "registrations": [],
    },
    {
        "id": "outdoor-yoga",
        "title": "外滩草地日出瑜伽",
        "location": "上海·外滩公园草坪",
        "start_time": "2024-08-18T06:30:00",
        "end_time": "2024-08-18T08:00:00",
        "description": "在黄浦江边迎着朝阳舒展身心，新手也能轻松参与。",
        "tags": ["运动", "疗愈"],
        "capacity": 30,
        "registrations": [],
    },
    {
        "id": "maker-workshop",
        "title": "创客手作工作坊：皮具小物",
        "location": "上海·愚园路创客空间",
        "start_time": "2024-08-18T13:30:00",
        "end_time": "2024-08-18T16:30:00",
        "description": "导师带领完成独一无二的皮具作品，适合情侣或好友一起体验。",
        "tags": ["手作", "限量"],
        "capacity": 12,
        "registrations": [],
    },
]


def load_events(path: Path) -> List[Dict[str, Any]]:
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        save_events(path, DEFAULT_EVENTS)
        return list(DEFAULT_EVENTS)

    with path.open("r", encoding="utf-8") as fh:
        try:
            data = json.load(fh)
        except json.JSONDecodeError:
            return list(DEFAULT_EVENTS)
    return data


def save_events(path: Path, events: List[Dict[str, Any]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as fh:
        json.dump(events, fh, ensure_ascii=False, indent=2)
