---
title: "Node & NPM 版本管理"
description: "##Node 版本管理 node有一个非常方便的版本管理模块 n 全局安装 npm install -g n 安装最新node版本 n stable 切换版本,然后可以从本地版本中"
pubDatetime: 2017-09-15T00:00:00+08:00
tags: ["安装配置"]
draft: false
slug: "Node-版本管理"
---
##Node 版本管理

node有一个非常方便的版本管理模块 `n`

全局安装
`npm install -g n`
安装最新node版本
`n stable`
切换版本,然后可以从本地版本中选择一个作为当前环境
`n`

##NPM 版本管理

升级 npm （官方推荐命令）
`npm i -g npm`

其他一些常用的命令

`npm -v`       #显示版本，检查npm 是否正确安装。
`npm install express`   #安装express模块
`npm install -g express`  #全局安装express模块
`npm list`         #列出已安装模块
`npm show express`     #显示模块详情
`npm update`        #升级当前目录下的项目的所有模块
`npm update express`    #升级当前目录下的项目的指定模块
`npm update -g express`  #升级全局安装的express模块
`npm uninstall express`  #删除指定的模块
