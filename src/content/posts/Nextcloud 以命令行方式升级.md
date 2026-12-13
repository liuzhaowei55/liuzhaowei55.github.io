---
title: "Nextcloud 以命令行方式升级"
description: "使用基于命令行的更新程序 说明 Nextcloud 不可以跨版本升级，必须一个版本挨一个版本的升上去，建议使用静默升级的命令进行操作。 步骤 软件升级 sudo -u www-da"
pubDatetime: 2021-07-01T22:25:00+08:00
tags: ["解决方案"]
draft: false
slug: "422"
---
-   [使用基于命令行的更新程序](https://docs.nextcloud.com/server/latest/admin_manual/maintenance/update.html#using-the-command-line-based-updater "https://docs.nextcloud.com/server/latest/admin_manual/maintenance/update.html#using-the-command-line-based-updater")

## 说明

Nextcloud 不可以跨版本升级，必须一个版本挨一个版本的升上去，建议使用静默升级的命令进行操作。

## 步骤

1.  软件升级
    `sudo -u www-data php /var/www/nextcloud/updater/updater.phar`
2.  数据升级
    `sudo -u www-data php /var/www/nextcloud/occ upgrade`
3.  退出维护模式
    `sudo -u www-data php /var/www/nextcloud/occ maintenance:model --off`

## 静默升级

```
sudo -u www-data php /var/www/nextcloud/updater/updater.phar --no-interaction
```
