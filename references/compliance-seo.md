# 合规SEO与侵权/规避内容风控

适用场景：Google Search Console 移除通知、Merchant Center/Ads 拒登、版权投诉、仿冒投诉、规避版权保护措施、破解/灰产/监管商品、平台条款敏感商品。

## 优先级

P0：先降风险，再优化排名。被政策分类器命中的页面，继续堆关键词会扩大风险面。

P1：把页面从“功能教程/获取内容”改成“合规销售/规格说明/购买前须知”。

P2：建立全站内容守门清单，防止 FAQ、alt、schema、博客、产品页互相打架。

## 快速扫描词

英文高风险词：

- piracy, pirated, warez, torrent
- ROM, XCI, NSP
- crack, hack, jailbreak
- bypass, unlock, circumvent, circumvention
- DRM, encryption, decrypt
- unauthorized
- download games, dumped files, backup files

中文高风险词：

- 破解、绕过、规避、解锁、盗版
- 下载游戏、免费游戏、游戏资源
- ROM、XCI、NSP、dump、转储
- 解密、密钥、证书、绕过检测

注意：否定句也会形成词共现风险，例如 “not for piracy” 仍然包含 piracy。优先使用 “lawful use / applicable law / platform terms / third-party content” 等中性表达。

## 安全改写框架

### 页面定位

从：

- “how to copy / dump / access games”
- “backup games”
- “download firmware/software to run games”

改为：

- “hardware accessory”
- “collection-management”
- “preservation, testing, organization”
- “compatibility notes”
- “package contents”
- “purchase checklist”
- “responsible use notice”

### 安全SEO标题

```
[Brand/Product] — [Hardware Type] Accessory | [Store]
```

示例：

```
Mig Flash V2 — Switch Cartridge Accessory
Mig Flash Dumper — USB-C Cartridge Reader
```

### 安全Meta Description

```
Shop [Product], a [hardware type] for lawful personal collection workflows
with compatible cartridges you own. No games or software licenses included.
```

## 页面必须包含

- 包装清单：明确包含/不包含什么。
- 合法用途：preservation, organization, testing, collection-management。
- 权利边界：不包含游戏、软件许可证、受版权保护材料。
- 用户责任：遵守当地法律、平台条款、原始介质所有权要求。
- 兼容性边界：系统更新、硬件版本、区域政策可能变化。

## 页面必须避免

- 逐步教程：尤其是指导复制、读取、转换、访问受保护内容。
- 文件格式与资源词堆叠：ROM/XCI/NSP/keys/certificates。
- “规避/绕过/破解”类词，即使是否定句。
- 暗示可获得第三方内容、下载内容、共享内容。
- 结构化数据里重复高风险描述。

## GSC 移除通知处理流程

1. 记录通知日期、政策类型、受影响 URL。
2. 立即改写 live 页面：title、meta description、H1/H2、正文、FAQ、alt、schema。
3. 确认 Shopify/Shop app/AMP/缓存 URL 同步了新内容。
4. 用 Search Console URL Inspection 请求重新抓取。
5. 如果通知允许申诉，提交简短说明：
   - 已删除可能被误解的教程型和规避型措辞。
   - 页面现在仅说明硬件、包装清单、兼容性和合法使用边界。
   - 页面明确不包含游戏、软件许可证或受版权保护材料。

## 输出模板

每次处理高风险SEO页面时，最终报告应包含：

- 修改了哪些 URL。
- 删除/替换了哪些风险表达。
- 保留了哪些 SEO 关键词。
- 复扫结果。
- 下一步：重新抓取、复审、监控排名与收录。
