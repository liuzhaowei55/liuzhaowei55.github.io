---
title: "HTML 开发中必然会用到的技术"
description: "HTML5 ★ BOILERPLATE Homepage ｜ GitHub HTML5 Boilerplate helps you build fast , robust , an"
pubDatetime: 2019-12-05T12:19:00+08:00
tags: ["项目开发最佳实践"]
draft: false
slug: "86"
---
## **HTML5 ★ BOILERPLATE**

[Homepage](https://html5boilerplate.com/)｜[GitHub](https://github.com/h5bp/html5-boilerplate)

> HTML5 Boilerplate helps you build **fast**, **robust**, and **adaptable** web apps or sites. Kick-start your project with the combined knowledge and effort of 100s of developers, all in one little package.
>
> [https://html5boilerplate.com/](https://html5boilerplate.com/)

## Normalize.css

[Homepage](https://necolas.github.io/normalize.css/)｜[GitHub](https://github.com/necolas/normalize.css)

> [Normalize.css](https://github.com/necolas/normalize.css/) makes browsers render all elements more consistently and in line with modern standards. It precisely targets only the styles that need normalizing.
>
> [https://necolas.github.io/normalize.css/](https://necolas.github.io/normalize.css/)

## 网页自适应

这段代码来自于[淘宝触屏版](https://h5.m.taobao.com/)，主要是为了解决 H5 页面自适应不同大小手机屏幕的问题，区别于“响应式网页”

```
! function (g, f) {
    var k = f.documentElement,
        j = g.devicePixelRatio || 1;

    function c() {
        var a = k.clientWidth / 3.75;
        k.style.fontSize = a + "px"
    }
    if (function g() {
        f.body ? f.body.style.fontSize = "16px" : f.addEventListener("DOMContentLoaded", g)
    }(), c(), g.addEventListener("resize", c), g.addEventListener("pageshow", function (a) {
        a.persisted && c()
    }), 2 <= j) {
        var h = f.createElement("body"),
            b = f.createElement("div");
        b.style.border = ".5px solid transparent", h.appendChild(b), k.appendChild(h), 1 === b.offsetHeight && k.classList.add("hairlines"), k.removeChild(h)
    }
}(window, document);
```
