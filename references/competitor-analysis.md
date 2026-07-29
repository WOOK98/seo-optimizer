# 竞品SEO反向工程框架 — airesearchs.com

## 一、重新定义 airesearchs.com 的真实SEO竞争对手

**注意**：线下业务竞争对手 ≠ SEO竞争对手

| 关键词类别 | 实际SERP竞争者 |
|---|---|
| AI论文解读 | medium.com、towardsdatascience.com、the-decoder.com |
| AI工具对比 | techradar.com、pcmag.com、g2.com |
| 大模型测评 | lmsys.org/blog、Simon Willison博客、aitoolsdirectory.com |
| LLM技术教程 | huggingface.co/blog、paperswithcode.com |

> 🔍 **首要任务**：用Semrush/Ahrefs输入这些域名，找出它们在AI研究关键词上的重叠词集

---

## 二、三维差距分析框架

### 维度一：关键词覆盖差距（最高优先级）

**操作步骤**（Semrush Keyword Gap）：
1. 输入：airesearchs.com
2. 对比竞品：towardsdatascience.com、the-decoder.com、techradar.com
3. 筛选：竞品排名第1-10位，但 airesearchs.com 未排名或排名>100的词

**分析重点**：
- 若3个以上竞品都在某词排名，说明该词**有经过验证的商业价值**，是内容填补的优先目标
- 结合 NLP 工具（如 Google Cloud Natural Language API）分析竞品高排名文章中的"语义实体"
- 在新内容中补充竞品文章缺失的实体维度（人物、技术名词、案例），形成知识密度压制

### 维度二：反向链接截流

**操作步骤**（Ahrefs Link Intersect）：
1. 找出同时链接至 towardsdatascience.com 和 the-decoder.com 的域名
2. 但这些域名**没有**链接至 airesearchs.com
3. 这些站点（通常是AI资源汇总页、工具目录、技术博客）是外链建设的高价值目标

**外链邮件拓展模板**：
```
Subject: [网站名]资源页更新建议

您好，

我注意到您在[页面URL]中收录了[竞品名]的资源。
airesearchs.com 提供了更完整的[具体内容方向]，
包含[独特价值点，如：原创实测数据/中文详细解读/最新2026版本]。

是否考虑在资源列表中添加我们的相关页面？
[具体页面URL]

谢谢！
```

**链接质量判断标准**（只追求这类链接）：
- DR（域名评级）> 40
- 与AI/技术/研究领域高度相关
- 链接处有自然的上下文锚文本

❌ **不要**：追求数量、关注"有毒链接"评分、购买链接

### 维度三：技术变迁追踪

**工具**：Rankalyzer 或 Visualping（免费）
**监控对象**：
- 竞品首页的Title/H1变化
- 头部竞品的内容更新频率
- 竞品新开设的内容分类

**Wayback Machine 逆向分析**：
访问 `https://web.archive.org/web/*/竞品URL`，追踪竞品高流量页面6-12个月内的内容演变路径，逆向还原其优化逻辑。

---

## 三、AI搜索可见度份额测量

**传统SEO排名 vs AI引用份额**（2026年新增维度）

手动验证流程：
1. 向 ChatGPT 输入："推荐几个好的AI研究资讯网站"
2. 向 Perplexity 输入："2026年最新的AI工具对比在哪里可以看到"
3. 记录哪些竞品被频繁引用，分析其内容结构特点
4. 复制其被引用的内容格式（FAQ结构、原子化答案、权威来源引用）

**专项追踪工具**：
- Profound（AI搜索可见度监控）
- Otterly AI
- Peec AI

---

## 四、竞品内容深度比对方法

针对竞品的一篇高排名文章，执行以下分析：

| 分析维度 | 分析方法 | 目标：如何超越 |
|---|---|---|
| 内容深度 | 字数、子标题数量、覆盖子话题数 | 覆盖更多子话题，补充竞品未提及的角度 |
| 语义实体 | 用NLP工具提取主要实体 | 增加10-20个竞品未覆盖的相关实体 |
| 结构化数据 | 查看页面源码的Schema | 部署竞品缺少的Schema类型（尤其FAQ） |
| E-E-A-T信号 | 有无作者简介、引用来源 | 添加原创数据、专家署名、学术引用 |
| 更新频率 | 查看"最后更新"日期 | 建立季度内容复审机制，保持内容时效性 |
