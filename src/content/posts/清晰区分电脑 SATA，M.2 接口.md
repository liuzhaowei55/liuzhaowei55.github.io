---
title: "清晰区分电脑 SATA，M.2 接口"
description: "SATAⅠ速度为 1.5Gb/s SATAⅡ速度为 3.0Gb/s SATAⅢ速度为 6.0Gb/s PCIe 2.0 x2 速度为 10Gb/s PCIe 2.0 x4 速度为 "
pubDatetime: 2018-08-24T00:00:00+08:00
tags: ["解决方案"]
draft: false
slug: "清晰区分SATA，M.2接口"
---
## 总线标准

### SATA 标准
* SATAⅠ速度为 1.5Gb/s
* SATAⅡ速度为 3.0Gb/s
* SATAⅢ速度为 6.0Gb/s

### PCIe 标准
* PCIe 2.0 x2 速度为 10Gb/s
* PCIe 2.0 x4 速度为 20Gb/s
* PCIe 3.0 x2 速度为 16Gb/s
* PCIe 3.0 x4 速度为 32Gb/s

## 接口类型

* SATA 接口：支持 SATAⅠ、SATAⅡ、SATAⅢ 总线标准
* M.2 Socket 2/Type B：支持 PCIe X2 总线标准，可能兼容 SATA 总线标准
* M.2 Socket 3/Type M：支持 PCIe x4 总线标准，兼容 PCIe X2 总线标准，可能兼容 SATA 总线标准

## 常见硬盘对比

### SATA 接口

#### 希捷(SEAGATE)酷鱼系列 2TB 7200转 256M SATA3 台式机机械硬盘(ST2000DM008)
* 接口：SATA 接口
* 总线标准：SATAⅢ
* 读写速度：JD 没写~
* 链接：https://item.jd.com/6856662.html

#### 三星(SAMSUNG) 860 EVO 500G 2.5英寸 SATAIII 固态硬盘（MZ-76E500B）
* 接口：SATA 接口
* 总线标准：SATAⅢ
* 读写速度：连续读取不超过550MB/秒，连续写入不超过520MB/秒
* 链接：https://item.jd.com/6212482.html

### M.2 接口

#### 三星(SAMSUNG) 860 EVO 250G M.2 SATAIII 固态硬盘 （MZ-N6E250BW）
* 接口：M.2 Type B/M
* 总线标准：SATAⅢ
* 读写速度：连续读取不超过550MB/秒，连续写入不超过520MB/秒
* 链接：https://item.jd.com/6435501.html

#### 三星(SAMSUNG) 970 EVO 250G NVMe M.2 固态硬盘（MZ-V7E250BW）
* 接口：M.2 Type M
* 总线标准：PCIe Gen3.0 x4
* 读写速度：连续读取：不超过3400 MB/s，连续写入：不超过 1500 MB/s
* 链接：https://item.jd.com/7448051.html

#### 金士顿(Kingston) A1000系列 240G M.2 NVMe 固态硬盘
* 接口：M.2 Type B/M
* 总线标准：PCIe Gen3.0 x2
* 读写速度：连续读取不超过1500MB/秒，连续写入不超过800MB/秒
* 链接：https://item.jd.com/7408647.html

## 总结

* 现在常用的数据存储硬件接口分为两种 SATA 和 M.2 接口。其中 M.2 可分为 B 模式和 M 模式，区分点就是 B 模式防呆口在左侧，M 防呆口在右侧。
* 具体表现在主板上就是三种接口：SATA、M.2 Type B、M.2 Type M。
* 具体表现在存储设备上就是四中接口：SATA、M.2 Type B、M.2 Type B/M、M.2 Type M。
* 现售主板一般为 SATA（SATAⅢ） 和 M.2 Type M（PCIe x4） 接口，现售 SSD 一般为 SATA（SATAⅢ）、M.2 Type B/M（SATAⅢ/PCIe x2）、M.2 Type M（PCIe x4）接口。
* 大家在购买 M.2 接口的 SSD 时，一定要确定自己的主板接口类型，然后是接口是否同时兼容 PCIe 和 SATA 标准，不要最后为快递做贡献了。
* 如果 SSD 为了同时兼容 M.2 Type B 和 M.2 Type M 即接口为 M.2 Type B/M 形式，那么它插在M.2 Type M接口上时只能使用PCle x2的带宽。
