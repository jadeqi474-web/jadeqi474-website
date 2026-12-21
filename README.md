# JADE QI — Personal Website

Jade Qi 的个人主页，纯 HTML / CSS / JavaScript 单页站，无框架、无后端。
部署目标：GitHub 仓库 `jadeqi474-website` + Cloudflare Pages，域名 `jadeqi474.cv`。

## 结构

```text
jadeqi474-website/
├── index.html        # 单页四板块：About / Projects / Studio / Contact
├── style.css         # 深色科技风，响应式
├── script.js         # 导航高亮 + 滚动淡入
├── assets/
│   ├── images/
│   └── icons/        # favicon.svg
└── README.md
```

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## Cloudflare Pages 配置（部署时）

| 配置 | 值 |
|---|---|
| Framework preset | None |
| Production branch | main |
| Build command | `exit 0` |
| Build output directory | `.` |
| Root directory | `/` |

先验 `*.pages.dev` 地址，再绑定 `jadeqi474.cv` 与 `www.jadeqi474.cv`。

## 内容原则

- 不放学校详细地址、手机号、证件等隐私；不公开私人社交账号。
- 项目状态如实标注（开发中 / 已实现 / 计划中），不夸大。
- 商务邮箱待域名邮件转发配置完成后展示。
