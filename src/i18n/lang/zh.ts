import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "全部文章",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享",
    tagLabel: "标签",
    backToTop: "回到顶部",
    tableOfContents: "目录",
    goBack: "返回",
    editPage: "编辑本文",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    socialLinks: "社交链接",
    featured: "置顶",
    recentPosts: "最近更新",
    allPosts: "全部文章",
  },
  footer: {
    copyright: "版权",
    allRightsReserved: "保留所有权利。",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "该标签下的全部文章",

    tagsTitle: "标签",
    tagsDesc: "文章中出现过的所有标签。",

    postsTitle: "全部文章",
    postsDesc: "按时间倒序，从 2017 年至今。",

    archivesTitle: "归档",
    archivesDesc: "按年份排列的全部文章。",

    searchTitle: "搜索",
    searchDesc: "在全部文章中检索……",
  },
  a11y: {
    skipToContent: "跳到正文",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换主题",
    searchPlaceholder: "搜索文章……",
    noResults: "没有找到结果",
    goToPreviousPage: "上一页",
    goToNextPage: "下一页",
  },
  notFound: {
    title: "404 找不到页面",
    message: "页面不存在",
    goHome: "回到首页",
  },
} satisfies UIStrings;
