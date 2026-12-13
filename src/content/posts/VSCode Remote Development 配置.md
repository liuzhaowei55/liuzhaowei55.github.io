---
title: "VSCode Remote Development 配置"
description: "服务器：CentOS 7.4 服务器环境：宝塔环境 本地环境：macOS 10.15 在使用 VSCode 连接服务器的时候会卡在“opening remote”状态，服务器需要作"
pubDatetime: 2020-03-26T15:40:00+08:00
tags: ["解决方案"]
draft: false
slug: "318"
---
服务器：CentOS 7.4
服务器环境：宝塔环境

本地环境：macOS 10.15

在使用 VSCode 连接服务器的时候会卡在“opening remote”状态，服务器需要作出一些配置调整：

```
$ systemctl stop firewalld.service
$ systemctl disable firewalld.service
$ systemctl restart sshd
```
