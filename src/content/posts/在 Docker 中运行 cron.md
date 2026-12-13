---
title: "在 Docker 中运行 cron"
description: "很简单，其实就是要把 cron 服务放到前台来运行，不然会容器运行完会退出"
pubDatetime: 2018-09-06T00:00:00+08:00
tags: ["Docker"]
draft: false
slug: "在Docker中运行cron"
---
```yml
version: "3.3"

services:
  cron:
    restart: always
    image: alpine
    command: crond -f
```

很简单，其实就是要把 cron 服务放到前台来运行，不然会容器运行完会退出
