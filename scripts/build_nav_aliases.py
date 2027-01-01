"""Create real lowercase entry points in the root Pages site."""
from html import escape
from pathlib import Path

for alias, canonical in (
    ('webnav/index.html', '/WebNav/'),
    ('vidnav/index.html', '/VidNav/'),
    ('vidnav/channels.html', '/VidNav/channels.html'),
):
    output = Path('dist') / alias
    output.parent.mkdir(parents=True, exist_ok=True)
    target = escape(canonical, quote=True)
    output.write_text(f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>正在打开导航</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://frankwang98.asia{target}">
<script src="/assets/js/nav-aliases.js"></script>
<noscript><meta http-equiv="refresh" content="0; url={target}"></noscript>
</head>
<body><p>正在打开导航网站。<a href="{target}">点击继续 / Continue</a></p></body>
</html>
''', encoding='utf-8')
