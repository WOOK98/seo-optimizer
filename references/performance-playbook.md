# 性能优化完整剧本 — Next.js 16 + Turbopack

## 诊断流程

### 1. PageSpeed Insights 跑分
```
https://pagespeed.web.dev/analysis?url=https://www.yoursite.com
```

### 2. 检查 HTML 输出
```bash
# 检查脚本数量
curl -s https://www.yoursite.com | grep -c 'src="/_next/static/chunks/'

# 检查是否有可见文本内容（非纯 CSR）
curl -s https://www.yoursite.com | grep -o '<h1[^>]*>[^<]*</h1>'

# 检查第三方脚本
curl -s https://www.yoursite.com | grep -o 'src="https://[^"]*"'
```

### 3. 检查 Bundle 大小
```bash
# 本地构建后检查
ls -la .next/static/chunks/*.js | awk '{print $5, $9}' | sort -rn | head -20
```

---

## 优化清单（按优先级）

### P0: 阻塞渲染的脚本

| 脚本 | 问题 | 修复 |
|------|------|------|
| GA4 gtag.js | afterInteractive 阻塞 FCP | 改为 `lazyOnload` |
| Google Fonts | 外部加载阻塞渲染 | 用 `next/font/google` |
| Canvas 动画 | SSR 时加载 | `dynamic(() => import(...), { ssr: false })` |

### P1: Bundle 过大

| 问题 | 修复 | 预估效果 |
|------|------|---------|
| Admin 模块打包进首页 | `React.lazy()` + `Suspense` | -100KB+ |
| Provider 链全量加载 | 非首屏 Provider lazy | -30~40% JS |
| motion/react 首屏加载 | lazy import | -50KB |
| PostHog/analytics 首屏 | lazy import | -30KB |

### P2: 资源提示

```tsx
// preconnect
<link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

// preload 关键资源
<link rel="preload" href="/fonts/custom.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
```

---

## Next.js 16 专用技巧

### Server Component 中不能做的事

```tsx
// ❌ 错误：Server Component 中使用 ssr: false
const Comp = dynamic(() => import('./comp'), { ssr: false });

// ❌ 错误：Server Component 中使用 React.lazy
const Comp = lazy(() => import('./comp'));

// ✅ 正确：创建 Client Component wrapper
// wrapper.tsx
"use client";
import dynamic from "next/dynamic";
const Comp = dynamic(() => import('./comp'), { ssr: false });
export function CompWrapper() { return <Comp />; }

// page.tsx (Server Component)
import { CompWrapper } from './wrapper';
```

### 懒加载 Provider 模式

```tsx
// providers.tsx
"use client";
import { lazy, Suspense, memo } from 'react';

// 首屏必需的 Provider（同步加载）
import { I18nProvider } from '@workspace/i18n';
import { QueryClientProvider } from './query';
import { ThemeProvider } from './theme';

// 非首屏 Provider（懒加载）
const LazyAnalytics = lazy(() =>
  import('./analytics').then(m => ({ default: m.AnalyticsProvider }))
);
const LazyMonitoring = lazy(() =>
  import('./monitoring').then(m => ({ default: m.MonitoringProvider }))
);
const LazyMotion = lazy(() =>
  import('./motion').then(m => ({ default: m.MotionProvider }))
);

export const Providers = memo(({ children, locale }) => (
  <I18nProvider locale={locale}>
    <QueryClientProvider>
      <ThemeProvider>
        <Suspense fallback={null}>
          <LazyAnalytics>
            <LazyMonitoring>
              <LazyMotion>{children}</LazyMotion>
            </LazyMonitoring>
          </LazyAnalytics>
        </Suspense>
      </ThemeProvider>
    </QueryClientProvider>
  </I18nProvider>
));
```

### 懒加载 Admin 模块

```tsx
// layout.tsx
import { lazy, Suspense } from 'react';

const AdminBanner = lazy(() =>
  import('~/modules/admin/banner').then(m => ({ default: m.AdminBanner }))
);

export default function Layout({ children }) {
  return (
    <html>
      <body>
        <Suspense fallback={null}>
          <AdminBanner />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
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
