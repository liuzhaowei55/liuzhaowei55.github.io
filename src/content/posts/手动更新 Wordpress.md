---
title: "手动更新 Wordpress"
description: "Wordpress 在版本升级时经常会遇到 429 Too Many Requests 错误，这时需要我们手动升级，过程非常简单，只需要两步。 第一步 下载最新版本的安装包： 点击"
pubDatetime: 2020-04-04T20:25:00+08:00
tags: ["默认分类"]
draft: false
slug: "329"
---
Wordpress 在版本升级时经常会遇到 ***429 Too Many Requests*** 错误，这时需要我们手动升级，过程非常简单，只需要两步。

**第一步**

下载最新版本的安装包：[点击下载最新中文压缩包](https://cn.wordpress.org/latest-zh_CN.zip)
解压并删除其中的 ***wp-content*** 文件夹，其他的文件上传覆盖掉服务器上的文件。

**第二步**

访问 ***https://你的域名/wp-admin/upgrade.php*** 这个页面，按照说明升级数据库，至此升级完成。

最后说明，升级之前一定要***备份网站***，***备份数据库***，切记。
