# Shuo Lu (卢硕) — Personal Academic Website

我的个人学术主页，部署于 GitHub Pages：https://shuolucs.github.io/

## 结构

```
index.html              # 页面骨架
assets/
  css/style.css         # 样式
  js/data.js            # 所有个人信息 / 论文 / 经历 / 荣誉 / 项目 / 新闻
  js/main.js            # 渲染逻辑与交互
  img/                  # 头像、照片
```

## 如何更新内容

只改 `assets/js/data.js` 即可，无需动 HTML/CSS/JS：

- `profile`：姓名、身份、邮箱、社交链接、bio、亮点。
- `research`：研究方向卡片。
- `publications`：论文列表（新增一篇复制一段 `{...}` 即可）。
- `experience`：教育 / 实习经历。
- `honors`：荣誉奖项。
- `projects`：开源项目 / 基准。
- `news`：新闻动态。
- `service`：学术服务（默认关闭）。

## 本地预览

```bash
cd code
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 部署

```bash
cd code
git add -A
git commit -m "Update site"
git push origin main
```

GitHub Pages 会自动从 `main` 分支根目录发布。
