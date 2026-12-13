---
title: "vue-cli 项目 Eslint 配置"
description: "主页：https://eslint.vuejs.org/ 这个项目为所有的 vue 项目提供了统一的渐进的风格指南，我强烈推荐 vue 项目统一使用该样式。"
pubDatetime: 2019-08-22T13:49:00+08:00
tags: ["未分类"]
draft: false
slug: "vue-cli-项目-Eslint-配置"
---
## eslint-plugin-vue

主页：[https://eslint.vuejs.org/](https://eslint.vuejs.org/)

这个项目为所有的 `vue` 项目提供了统一的渐进的风格指南，我强烈推荐 `vue` 项目统一使用该样式。

## .eslintrc.js

```javascript
module.exports = {
  root: true,
  env: {
    node: true
  },
  extends: ["plugin:vue/essential", "@vue/prettier"],
  rules: {
    "no-console": process.env.NODE_ENV === "production" ? "error" : "off",
    "no-debugger": process.env.NODE_ENV === "production" ? "error" : "off"
  },
  parserOptions: {
    parser: "babel-eslint"
  }
};
```

## .prettierrc.js

``` javascript
module.exports = {
  printWidth: 120
};

```
