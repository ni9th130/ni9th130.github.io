import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'ni9th 的博客',
  description: '前端开发 · AI 应用方向 —— 开发笔记与学习记录',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/hello' }
    ],
    sidebar: [
      {
        text: '文章',
        items: [
          { text: '博客上线：为什么开始写', link: '/posts/hello' },
          { text: 'Agent 学习路线（施工中）', link: '/posts/agent-roadmap' }
        ]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/ni9th130' }],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' }
  }
})
