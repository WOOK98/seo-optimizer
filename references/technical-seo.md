# 技术SEO参考手册 — airesearchs.com

## 一、监控基建部署清单

### Google Search Console（GSC）
- [ ] DNS验证或HTML标签验证域名所有权
- [ ] 提交动态XML Sitemap（格式：`https://www.airesearchs.com/sitemap.xml`）
- [ ] 设置首选域名（www vs 非www）
- [ ] 检查移动端适配报告与索引覆盖率

### GA4 配置
- [ ] 创建 GA4 属性，部署 gtag.js 或 Google Tag Manager
- [ ] 在 GA4 中链接 GSC 数据（属性设置 → Search Console 链接）
- [ ] 配置核心转化事件（文章阅读完成率、外链点击、邮件订阅）
- [ ] 启用增强型测量（滚动深度、外链点击、站内搜索）

### Bing Webmaster Tools
- [ ] 提交 XML Sitemap
- [ ] 安装 Clarity（免费热力图，同时增强Bing信号）

---

## 二、渲染架构决策

### airesearchs.com 推荐方案：ISR（增量静态再生成）

**适用场景**：AI工具资讯/研究论文解读类内容站

```
用户请求 → CDN边缘缓存 → 返回预渲染HTML（超快）
                ↓ 后台
         新内容发布时静默重建特定页面
```

**技术实现**：
- Next.js 14+：`revalidate: 3600`（每小时重建）
- Astro：静态构建 + 增量更新
- 避免纯CSR（React SPA），爬虫无法抓取动态内容

### 2026年关键渲染规则
- 4xx/5xx页面会被移出渲染队列，必须确保所有URL返回正确的HTTP状态码
- 孤岛架构（Island Architecture）：仅激活必须交互的组件，减少JS体积

---

## 三、Core Web Vitals 优化指南

| 指标 | 目标值 | airesearchs.com 常见问题 | 修复方案 |
|---|---|---|---|
| **LCP** | < 2.5s | 首屏大图未优化 | 转换为WebP/AVIF，添加`loading="eager"` + `fetchpriority="high"` |
| **INP** | < 200ms | 第三方脚本阻塞主线程 | 延迟加载分析脚本，使用`defer`/`async` |
| **CLS** | < 0.1 | 图片无固定尺寸 | 所有`<img>`必须设定`width`和`height`属性 |

**诊断工具**：
- PageSpeed Insights：`https://pagespeed.web.dev/`
- Chrome DevTools → Lighthouse
- CrUX Dashboard（真实用户数据）

---

## 四、JSON-LD Schema 部署矩阵

### airesearchs.com 必须部署的Schema类型

#### 1. Article Schema（每篇文章页）
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "文章标题（含目标关键词）",
  "author": {
    "@type": "Person",
    "name": "作者名",
    "url": "https://www.airesearchs.com/about/作者名"
  },
  "datePublished": "2026-01-01",
  "dateModified": "2026-06-01",
  "publisher": {
    "@type": "Organization",
    "name": "AI Researchs",
    "logo": {"@type": "ImageObject", "url": "https://www.airesearchs.com/logo.png"}
  }
}
```

#### 2. FAQ Schema（每篇文章末尾添加3-5个问答）
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "什么是GPT-5的核心突破？",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "GPT-5在多模态推理能力上..."（40-60词原子化答案）
    }
  }]
}
```
> ⚡ FAQ Schema是触发Google AI Overviews和LLM直接引用的最核心技术手段

#### 3. BreadcrumbList Schema（所有内容页）
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "首页", "item": "https://www.airesearchs.com/"},
    {"@type": "ListItem", "position": 2, "name": "AI工具", "item": "https://www.airesearchs.com/tools/"},
    {"@type": "ListItem", "position": 3, "name": "当前页标题"}
  ]
}
```

---

## 五、URL结构规范

**推荐格式**：`/category/keyword-slug/`

示例：
- ✅ `/tools/chatgpt-vs-claude-2026/`
- ✅ `/research/llm-reasoning-benchmark/`
- ❌ `/p?id=123&cat=ai`（参数URL对SEO不友好）

**3次点击法则**：任何深层页面必须在3次点击内从主导航可达，避免孤岛页面。

---

## 六、On-Page SEO 合规清单

每个页面发布前检查：
- [ ] Title Tag：包含主关键词，50-60字符
- [ ] 唯一H1：精准概括页面核心主题
- [ ] Meta Description：120-158字符，包含CTA动词
- [ ] URL Slug：简短，含关键词，使用连字符分隔
- [ ] 首段100词内出现主关键词
- [ ] 图片 alt 属性：描述性文字，自然融入关键词
- [ ] 内部链接：至少链接至相关集群页/支柱页
