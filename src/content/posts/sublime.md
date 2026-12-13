---
title: "sublime"
description: "Sublime Text 下载地址：http://www.sublimetext.com/ Sublime Text Package Control 安装地址：https://pa"
pubDatetime: 2017-09-14T00:00:00+08:00
tags: ["安装配置"]
draft: false
slug: "sublime"
---
Sublime Text 下载地址：[http://www.sublimetext.com/](http://www.sublimetext.com/)
Sublime Text Package Control 安装地址：[https://packagecontrol.io/](https://packagecontrol.io/)

1. 到 [https://download.sublimetext.com/Sublime%20Text%20Build%203126.dmg](https://download.sublimetext.com/Sublime%20Text%20Build%203126.dmg) 下载 sublime 3126 安装
2. 到 [https://packagecontrol.io/installation](https://packagecontrol.io/installation) 拷贝对应的package control 管理器代码
3. 打开sublime 使用快捷键  `CTRL+\` ` 出现控制台
4. 粘贴如下代码，回车安装

```python
import urllib.request,os,hashlib; h = 'df21e130d211cfc94d9b0905775a7c0f' + '1e3d39e33b79698005270310898eea76'; pf = 'Package Control.sublime-package'; ipp = sublime.installed_packages_path(); urllib.request.install_opener( urllib.request.build_opener( urllib.request.ProxyHandler()) ); by = urllib.request.urlopen( 'http://packagecontrol.io/' + pf.replace(' ', '%20')).read(); dh = hashlib.sha256(by).hexdigest(); print('Error validating download (got %s instead of %s), please try manual install' % (dh, h)) if dh != h else open(os.path.join( ipp, pf), 'wb' ).write(by)
```
5. 使用快捷键 `Ctrl + Shift + P` 输入 Install 点击回车
6. 输入:`ConvertToUTF8`,回车安装
7. 安装其他需要的插件，开始使用
---
常用插件
1. PHP 代码格式化
   phpfmt
2. 代码自动完成
   All Autocomplete
3. 编码转换
   ConvertToUTF8
4. git
   Git
5. git修改标识
   GitGutter
6. 侧边栏增强工具
   SideBarEnhancements
7. 括号匹配
   BracketHighlighter
8. 文件名自动完成
   AutoFileName

---
注：本软件可免费使用，无需购买，但并非免费软件，如有能力请赞助。
附：3065 版本 SN

```
----- BEGIN LICENSE -----
Andrew Weber
Single User License
EA7E-855605
813A03DD 5E4AD9E6 6C0EEB94 BC99798F
942194A6 02396E98 E62C9979 4BB979FE
91424C9D A45400BF F6747D88 2FB88078
90F5CC94 1CDC92DC 8457107A F151657B
1D22E383 A997F016 42397640 33F41CFC
E1D0AE85 A0BBD039 0E9C8D55 E1B89D5D
5CDB7036 E56DE1C0 EFCC0840 650CD3A6
B98FC99C 8FAC73EE D2B95564 DF450523
------ END LICENSE ------
```
