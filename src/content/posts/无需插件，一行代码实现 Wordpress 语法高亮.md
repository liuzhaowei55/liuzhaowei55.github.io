---
title: "无需插件，一行代码实现 Wordpress 语法高亮"
description: "本文的代码语法高亮插件使用 Google Code Prettify 。 首先贴出我们的语法高亮 Script 代码： 虽然说语法高亮我们不需要安装插件，但是我们需要安装一个额外的"
pubDatetime: 2019-12-06T11:18:00+08:00
tags: ["解决方案"]
draft: false
slug: "107"
---
本文的代码语法高亮插件使用 [Google Code Prettify](https://github.com/google/code-prettify)。

首先贴出我们的语法高亮 Script 代码：

```
<script src="https://cdn.jsdelivr.net/gh/google/code-prettify@master/loader/run_prettify.js"></script>
```

虽然说语法高亮我们不需要安装插件，但是我们需要安装一个额外的插件把这行代码嵌入到我们的每一个页面的 Footer 中，我们在插件中搜索并安装 [Header Footer Code Manager](https://wordpress.org/plugins/header-footer-code-manager/) 插件，然后将这段代码添加到 Footer 位置，就完成了我们的设置。

接下来就可以正常编辑我们的文章了，代码展示的地方我们选择“代码”区块，同时在区块高级设置中添加自定义类：`*prettyprint*`，然后预览我们的文章就可以看到效果了。
