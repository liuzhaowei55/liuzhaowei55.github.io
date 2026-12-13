---
title: "JSON 对象与字符串转换"
description: "一、JSON字符串转换为JSON对象 二、JSON对象转换为JSON字符串"
pubDatetime: 2018-09-06T00:00:00+08:00
tags: ["前端问题-解决方案"]
draft: false
slug: "JSON-对象与字符串转换"
---
一、JSON字符串转换为JSON对象

```js
var str = '{ "name": "cxh", "sex": "man" }'
var obj = JSON.parse(str)
```

二、JSON对象转换为JSON字符串

```js
var obj = { "name": "cxh", "sex": "man" }
var str = JSON.stringify(obj)
```
