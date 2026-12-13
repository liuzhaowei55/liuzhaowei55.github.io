---
title: "MySQL-开发最佳实践"
description: "数据库的默认字符集：utf8mb4 数据库的默认校对规则：utf8mb4unicodeci 修改数据库的默认字符集和校对规则： 修改表的默认字符集和校对规则： 注意： MySQL "
pubDatetime: 2018-09-06T00:00:00+08:00
tags: ["XXX-快速入门系列"]
draft: false
slug: "MySQL-开发最佳实践"
---
# 字符集

数据库的默认字符集：`utf8mb4`
数据库的默认校对规则：`utf8mb4_unicode_ci`

修改数据库的默认字符集和校对规则：

```sql
ALTER DATABASE databse-name CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

修改表的默认字符集和校对规则：

```sql
ALTER TABLE table-name CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

注意：

* MySQL v5.7.7 以下版本的 varchar，char 的字符长度只能设置为 varchar(191) , char(191)。
