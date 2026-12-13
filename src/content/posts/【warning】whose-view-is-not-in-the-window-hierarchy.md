---
title: "【warning】whose-view-is-not-in-the-window-hierarchy"
description: "一般弹窗无法弹窗的话，修改弹窗的调用位置，放在界面加载之后"
pubDatetime: 2018-09-06T00:00:00+08:00
tags: ["swift 随手记"]
draft: false
slug: "【warning】whose-view-is-not-in-the-window-hierarchy"
---
一般弹窗无法弹窗的话，修改弹窗的调用位置，放在界面加载之后
```
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(true)
        
            let alertController:UIAlertController = UIAlertController(title: "无法定位",message: "修改定位设置",preferredStyle: .alert)
            
            let OKAction = UIAlertAction(title: "OK", style: .default) { (action) in
                // ...
            }
            alertController.addAction(OKAction)
            self.present(alertController, animated: true, completion: nil)
    }
```
