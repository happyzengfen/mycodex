# 周末活动策划微信小程序

一个帮助你策划与管理周末活动的微信小程序示例，包含 Python (Flask) 后端与小程序前端。

## 目录结构

```
├── backend/               # Flask 后端服务
│   ├── app.py             # API 入口
│   ├── storage.py         # JSON 数据读写逻辑
│   ├── data/events.json   # 初始活动示例数据
│   └── requirements.txt   # 后端依赖
└── miniprogram/           # 微信小程序源码
    ├── app.(js/json/wxss) # 小程序全局配置
    ├── config.js          # 后端地址配置
    ├── utils/api.js       # 与后端交互的封装
    └── pages/             # 首页、详情、发布页
```

## 后端运行指南

1. 创建并激活虚拟环境（可选）。
2. 安装依赖：

   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. 启动服务：

   ```bash
   python app.py
   ```

   服务默认运行在 `http://127.0.0.1:5000`，提供以下接口：

   | 方法 | 路径 | 说明 |
   | ---- | ---- | ---- |
   | GET  | `/api/events` | 获取活动列表，可用 `?tag=` 筛选 |
   | POST | `/api/events` | 创建活动 |
   | GET  | `/api/events/<id>` | 查看活动详情 |
   | POST | `/api/events/<id>/registrations` | 报名活动 |

## 小程序运行指南

1. 打开微信开发者工具，导入 `miniprogram` 目录。
2. 将“本地服务”代理到后端地址（默认 `http://127.0.0.1:5000`），或在 `miniprogram/app.js` 中修改 `baseUrl`。
3. 在开发者工具中点击编译预览即可体验：
   - 首页可浏览与筛选活动，并跳转至详情页。
   - 详情页支持在线报名，实时查看名额。
   - “发布活动”页面支持通过表单创建新的活动。

> 提示：示例数据保存在 `backend/data/events.json`，可根据需要自行修改。
