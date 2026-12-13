---
title: "Sticky Footer"
description: "Links CSS秘密花园： Sticky footers Sticky Footer 本文致力于解决网页内容不满一屏时，Footer 无法驻留屏幕底部的问题。 下方示例代码来源："
pubDatetime: 2019-12-05T10:56:00+08:00
tags: ["解决方案"]
draft: false
slug: "70"
---
## Links

-   [CSS秘密花园： Sticky footers](https://www.w3cplus.com/css3/css-secrets/sticky-footers.html)
-   [Sticky Footer](https://philipwalton.github.io/solved-by-flexbox/demos/sticky-footer/)

本文致力于解决网页内容不满一屏时，Footer 无法驻留屏幕底部的问题。

下方示例代码来源：[CSS秘密花园： Sticky footers](https://www.w3cplus.com/css3/css-secrets/sticky-footers.html)

<iframe src="https://codesandbox.io/embed/great-cherry-r7y78?fontsize=14&amp;hidenavigation=1&amp;theme=dark" style="width:100%; height:500px; border:0; border-radius: 4px; overflow:hidden;" title="great-cherry-r7y78" allow="geolocation; microphone; camera; midi; vr; accelerometer; gyroscope; payment; ambient-light-sensor; encrypted-media; usb" sandbox="allow-modals allow-forms allow-popups allow-scripts allow-same-origin"></iframe>

最简 HTML 代码结构

```
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <header></header>
    <main>
      <h1>
        This is a static template, there is no bundler or bundling involved!
      </h1>
    </main>
    <footer>
      <div>®2019</div>
    </footer>
  </body>
</html>
```

最简 CSS 代码

```
body {
  display: flex;
  flex-flow: column;
  min-height: 100vh;
}
main {
  flex: 1;
}
```
