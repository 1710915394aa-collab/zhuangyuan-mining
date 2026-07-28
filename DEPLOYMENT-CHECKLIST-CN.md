# 中源科技网站上线清单

## 1. 上传代码

把部署压缩包解压后，将项目文件上传到 GitHub 仓库根目录。不要上传：

- `node_modules`
- `.next`
- `*.log`
- 旧版本 ZIP
- `.env.local`

## 2. 开通 Supabase 询盘数据库

1. 在 Supabase 创建项目。
2. 打开 **SQL Editor**。
3. 执行 `supabase/schema.sql` 的全部内容。
4. 在 **Project Settings > API** 获取 Project URL 和 service role key。

## 3. 配置 Vercel 环境变量

在 Vercel 项目 **Settings > Environment Variables** 中配置 Production：

```text
NEXT_PUBLIC_SITE_URL=https://www.zhongyuan-tech.shop
NEXT_PUBLIC_WHATSAPP_NUMBER=8613674067667
NEXT_PUBLIC_SALES_EMAIL=1710915394@qq.com
NEXT_PUBLIC_SUPABASE_URL=你的 Supabase Project URL
SUPABASE_SERVICE_ROLE_KEY=你的 Supabase service role key
```

`SUPABASE_SERVICE_ROLE_KEY` 只能放在 Vercel 环境变量中，不能上传到 GitHub。

建立企业邮箱后，把 `NEXT_PUBLIC_SALES_EMAIL` 改为真实可收信的域名邮箱，例如 `sales@zhongyuan-tech.shop`。邮箱尚未开通前不要提前替换。

## 4. 开启询盘通知

Telegram 通知需要配置：

```text
TELEGRAM_BOT_TOKEN=Telegram BotFather 创建的机器人 Token
TELEGRAM_CHAT_ID=接收询盘的 Chat ID
```

也可以使用现有 CRM 或自动化工具的 Webhook：

```text
INQUIRY_NOTIFICATION_WEBHOOK_URL=Webhook 地址
INQUIRY_NOTIFICATION_WEBHOOK_TOKEN=可选的 Bearer Token
```

数据库保存成功后，网站会返回询盘编号。通知发送失败不会删除已经保存的询盘。

## 5. 配置 Google 与广告像素

按需配置：

```text
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID=
NEXT_PUBLIC_GOOGLE_ADS_ID=
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=
```

像素只会在访客同意 Cookie 后加载。页脚可以重新打开 Cookie 设置。

## 6. 重新部署并验收

1. 在 Vercel 点击 Redeploy。
2. 打开 `https://www.zhongyuan-tech.shop/api/inquiries`。
3. 确认返回 `"configured": true`。
4. 从 `/en/contact` 提交一条真实测试询盘。
5. 在 Supabase `public.inquiries` 表确认新记录。
6. 确认 Telegram 或 Webhook 收到通知。
7. 确认表单显示询盘编号。
8. 在 Google Search Console 提交 `https://www.zhongyuan-tech.shop/sitemap.xml`。

## 7. 发布前业务检查

- 确认网站展示的 WhatsApp、Telegram、微信和地址正确。
- 确认当前批次、成色、价格有效期、运输和质保写入每一份形式发票。
- 不展示无法提供证据的客户名称、订单数量或发货案例。
- 上线前根据实际交易规则复核政策页面；网站政策不能替代具体订单合同。
