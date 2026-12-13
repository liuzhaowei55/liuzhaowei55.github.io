---
title: "Chrome 浏览器地址栏显示完整 URL"
description: "Chrome 76 及以下版本 显示 subdomains，即：www；设置为：Disabled chrome://flags/#omnibox-ui-hide-steady-st"
pubDatetime: 2020-06-13T21:57:00+08:00
tags: ["解决方案"]
draft: false
slug: "360"
---
## Chrome 76 及以下版本

1.  显示 subdomains，即：www；设置为：Disabled
    `chrome://flags/#omnibox-ui-hide-steady-state-url-trivial-subdomains`

## Chrome 78 及以下版本

1.  显示 URL Scheme，即：http://，https://；设置为：Disabled
    `chrome://flags/#omnibox-ui-hide-steady-state-url-scheme`

## Chrome 82 及以下版本

[Suspicious Site Reporter](https://chrome.google.com/webstore/detail/suspicious-site-reporter/jknemblkbdhdcpllfgbfekkdciegfboi)

这个是 Google 出品的一款上报可以网站的插件，安装这个插件可以解决 Chrome 79 版本之后地址栏无法显示 http://, https://, www 等前缀的问题。
参看这篇博文：[谈谈 Chrome 隐藏 https 和 www 那些事 | Sukka's Blog](https://blog.skk.moe/post/chrome-omnibox-www/)

## Chrome 83 及以后版本

1.  进入 chrome flag 设置页面，该选项设置为 Enable；
    `chrome://flags/#omnibox-context-menu-show-full-urls`
2.  在地址栏右键菜单中选择“总是显示完整网址”。
