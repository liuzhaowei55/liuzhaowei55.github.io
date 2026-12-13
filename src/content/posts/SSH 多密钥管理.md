---
title: "SSH 多密钥管理"
description: "刚开始是 SSH 密钥登录服务器使用 AWS 的推荐方式： ssh -i keygen.pem user@hostname 后来上网查了一下管理多密钥管理的方法修改了本地 SSH "
pubDatetime: 2017-09-14T00:00:00+08:00
tags: ["安装配置"]
draft: false
slug: "SSH-多密钥管理"
---
刚开始是 SSH 密钥登录服务器使用 AWS 的推荐方式：
`ssh -i keygen.pem user@hostname`
后来上网查了一下管理多密钥管理的方法修改了本地 SSH 的 config 配置，现在可以这样登录：
`ssh hostname`
一下子简化了很多输入，下面是 config 配置：

```bash
touch ~/.ssh/config 
chmod 600 ~/.ssh/config
vim ~/.ssh/config
```
DEMO：

``` bash
Host www.moorper.com
  User centos
  Hostname 192.168.1.1
  IdentityFile keygen.pem
```
以后登录就可以用：
`ssh www.moorper.com`
