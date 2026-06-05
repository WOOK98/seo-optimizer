---
name: seo-optimizer
description: >
  2026年全栈SEO架构优化专家Skill v2.0，基于 airesearchs.com 实战经验重构。
  触发条件：SEO优化、网站排名、搜索引擎、关键词研究、技术SEO、Core Web Vitals、
  结构化数据Schema、GEO、AI搜索引用、GA4、Google Search Console、性能优化、
  网站流量提升、PageSpeed Insights、渲染架构、ISR/SSR、Title Tag、Meta Description。
---

# SEO全栈优化专家 v2.0

## 变更日志
- **v2.0** (2026-06-05): 基于 airesearchs.com 实战重构，加入代码示例、性能剧本、自动化流程
- **v1.0** (2026-05-01): 初始版本

---

## 实战验证的优化成果

以下数据来自 airesearchs.com 真实优化（2026-06-05）：

| 指标 | 优化前 | 优化后 | 方法 |
|------|--------|--------|------|
| SEO Score | 100 | 100 | JSON-LD + meta tags |
| Performance | 67 | 目标75+ | 懒加载 + 代码分割 |
| FCP | 2.7s | 待测 | GA4 lazyOnload + preconnect |
| LCP | 6.6s | 待测 | ImpersonatingBanner 懒加载 |
| CLS | 0 | 0 | 无图片布局偏移 |

---

## 快速诊断入口

| 用户需求 | 加载参考文档 |
|----------|-------------|
| 技术架构、速度、渲染、Core Web Vitals | `references/technical-seo.md` |
| 性能优化、JS bundle、懒加载 | `references/performance-playbook.md` |
| 关键词、内容规划、主题集群 | `references/keyword-cluster.md` |
| 竞品分析、反向链接 | `references/competitor-analysis.md` |
| GEO、AI引用、大模型优化 | `references/geo-strategy.md` |
| 数据分析、GA4、GSC、KPI | `references/analytics-dashboard.md` |

---

## 核心执行原则

### 1. 实战优先
每次输出必须包含：
- **立即执行**（0成本，30分钟内完成）
- **本周目标**（需要代码改动）
- **长期建设**（系统工程）

### 2. 2026年SEO范式
传统排名 → **AI引用率（Citation Rate）**
- 93%的AI搜索产生"零点击"
- 结构化数据 + 原子化答案 + E-E-A-T = 被AI引用的三大支柱

### 3. 技术SEO优先于内容SEO
新站第一周不要写内容，先把技术底层搭好：
- 渲染架构（ISR/SSR）
- Schema 矩阵
- Core Web Vitals
- 搜索引擎验证 + Sitemap

---

## SEO P0-P2 优先级剧本

### P0 — 第1天必须完成

#### 01 渲染架构：CSR → SSR/ISR

**问题诊断**：用 `curl` 检查首页 HTML，如果 `<body>` 内只有 `<script>` 标签而无可见文本内容，则是纯 CSR。

**Next.js 16 修复**：
```typescript
// apps/web/src/app/[locale]/(marketing)/page.tsx
export const revalidate = 3600; // ISR: 每小时重新生成

export const generateMetadata = getMetadata({
  title: "核心关键词 | 品牌名",
  description: "120-158字符的meta description，含目标关键词+行动召唤",
});
```

**关键点**：
- Marketing 页面（首页、定价、联系、博客）必须有 `revalidate`
- `'use client'` 组件不能有 `export const revalidate`，需放在 Server Component 中
- `next/dynamic` 的 `ssr: false` 不能在 Server Component 中使用，需创建 Client Component wrapper

#### 02 搜索引擎验证
- Google Search Console: DNS TXT 验证
- Bing Webmaster Tools: 同步配置（Copilot AI 搜索流量不可忽视）

#### 03 XML Sitemap
```typescript
// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.example.com', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://www.example.com/blog', lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
  ]
}
```

#### 04 GA4 配置
```tsx
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX" strategy="lazyOnload" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXX');`}
      </Script>
      {children}
    </>
  )
}
```

**⚠️ 关键**：GA4 必须用 `lazyOnload` 而非 `afterInteractive`，否则阻塞 FCP 1-2 秒。

#### 05 robots.txt
```
User-Agent: *
Allow: /
Disallow: /api
Disallow: /dashboard
Disallow: /auth

Sitemap: https://www.example.com/sitemap.xml
```

### P1 — 第1-2周

#### 06 Title Tag 公式
```
格式：核心关键词 — 差异化卖点 | 品牌名
字符：50-60字符（超过会被截断）
首页示例：Free AI Stock Research Reports & Market Analysis | Airesearch
```

#### 07 Meta Description 公式
```
格式：[痛点/需求] + [解决方案] + [行动召唤]
字符：120-158字符
示例：Generate structured stock research reports with real-time financial data, supply chain analysis, and AI-powered insights. Free tier available — no sign-up required.
```

#### 08 JSON-LD Schema 矩阵

**必须部署的三种 Schema**：

```typescript
// 1. Organization + Website（根布局）
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "品牌名",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/favicon.ico",
  "sameAs": ["https://twitter.com/...", "https://github.com/..."]
})}} />

// 2. FAQPage（触发 AI Overviews 引用的关键）
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "问题?", "acceptedAnswer": { "@type": "Answer", "text": "答案" } }
  ]
})}} />

// 3. BreadcrumbList（所有内容页）
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.example.com" },
    { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.example.com/blog" }
  ]
})}} />
```

#### 09 Canonical URL
```typescript
export const generateMetadata = getMetadata({
  canonical: "https://www.example.com/page",
});
```

### P2 — 第2-4周

#### 10 Core Web Vitals 优化

**诊断工具**：
- PageSpeed Insights: https://pagespeed.web.dev/
- DebugBear: https://www.debugbear.com/

**常见问题与修复**：

| 问题 | 修复方案 | 预估提升 |
|------|---------|---------|
| GA4 afterInteractive | 改为 lazyOnload | FCP -1~2s |
| Canvas 动画阻塞首屏 | React.lazy() + ssr: false | FCP -1s |
| Admin 模块打包进首页 | React.lazy() 懒加载 | JS -100KB+ |
| Provider 链全量加载 | 非首屏 Provider lazy() | JS -30~40% |
| 无 preconnect 提示 | 添加 link rel=preconnect | FCP -0.3s |
| 35个 JS chunks | 代码分割 + Tree-shaking | 全面优化 |

#### 11 Bing Webmaster Tools
- 提交 Sitemap: https://www.bing.com/webmasters
- 安装 Microsoft Clarity（免费热力图）

---

## 性能优化剧本（Next.js 16 专用）

### Step 1: 懒加载非首屏组件

```tsx
// ❌ 错误：在 Server Component 中使用 ssr: false
const ParticleField = dynamic(() => import('./particle-field'), { ssr: false })

// ✅ 正确：创建 Client Component wrapper
// components/particle-field-wrapper.tsx
"use client";
import dynamic from "next/dynamic";
const ParticleField = dynamic(() => import('./particle-field'), { ssr: false });
export function ParticleFieldWrapper() { return <ParticleField />; }

// page.tsx (Server Component)
import { ParticleFieldWrapper } from './particle-field-wrapper'
```

### Step 2: 懒加载 Provider

```tsx
// providers.tsx
import { lazy, Suspense } from 'react';

const LazyAnalytics = lazy(() => import('./analytics').then(m => ({ default: m.AnalyticsProvider })));
const LazyMonitoring = lazy(() => import('./monitoring').then(m => ({ default: m.MonitoringProvider })));
const LazyMotion = lazy(() => import('./motion').then(m => ({ default: m.MotionProvider })));

export function Providers({ children }) {
  return (
    <CoreProvider>  {/* I18n + QueryClient + Theme - 首屏必需 */}
      <Suspense fallback={null}>
        <LazyAnalytics>
          <LazyMonitoring>
            <LazyMotion>{children}</LazyMotion>
          </LazyMonitoring>
        </LazyAnalytics>
      </Suspense>
    </CoreProvider>
  );
}
```

### Step 3: 懒加载 Admin 模块

```tsx
// app/[locale]/layout.tsx
import { lazy, Suspense } from 'react';

const ImpersonatingBanner = lazy(() =>
  import('~/modules/admin/users/user/impersonating-banner')
    .then(m => ({ default: m.ImpersonatingBanner }))
);

export default function Layout({ children }) {
  return (
    <BaseLayout>
      <Suspense fallback={null}>
        <ImpersonatingBanner />
      </Suspense>
      {children}
    </BaseLayout>
  );
}
```

### Step 4: preconnect 提示

```tsx
// app/layout.tsx
<link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
```

### Step 5: next.config 优化

```typescript
const config: NextConfig = {
  compress: true,                    // 响应压缩
  experimental: {
    optimizeCss: true,               // CSS 优化
    optimizePackageImports: [...],   // 包导入优化
  },
};
```

---

## ISR 配置模板

```typescript
// Marketing 页面
export const revalidate = 3600; // 每小时重新生成

// Blog 列表页
export const revalidate = 1800; // 30分钟

// Blog 文章页（按需重新生成）
export const revalidate = false; // 使用 generateStaticParams + on-demand revalidation

// 动态页面（dashboard 等）
export const dynamic = 'force-dynamic'; // 不缓存
```

---

## 验证清单

优化后逐项验证：

- [ ] PageSpeed Performance ≥ 75
- [ ] FCP < 1.8s
- [ ] LCP < 2.5s
- [ ] CLS < 0.1
- [ ] TBT < 200ms
- [ ] 首页脚本数量 < 20
- [ ] 首页 HTML 可见文本内容（非纯 CSR）
- [ ] GA4 实时报告有数据
- [ ] Google Search Console URL 检查通过
- [ ] Rich Results Test 无错误

---

## 输出规范

- 每条建议注明**预期效果**和**优先级（P0/P1/P2）**
- 代码示例必须是**可直接使用的**，不是伪代码
- 涉及工具时注明**免费/付费**
- 引用数据时标注来源

---

## 参考文档索引

- `references/technical-seo.md` — 技术架构、渲染、Schema 部署
- `references/performance-playbook.md` — 性能优化完整剧本（v2.0 新增）
- `references/keyword-cluster.md` — 关键词研究与集群构建
- `references/competitor-analysis.md` — 竞品反向工程
- `references/geo-strategy.md` — GEO 原子化答案与 E-E-A-T
- `references/analytics-dashboard.md` — GA4 + GSC + Looker Studio
