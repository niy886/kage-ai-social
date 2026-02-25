# Kage（カゲ）- AI 分身社交 App

## 产品概述
「Kage」是一款面向日本市场的 AI 分身社交 App，让用户创建虚拟分身（Kage）代替自己进行社交，解决日本用户的"社交疲劳"和"启动成本过高"问题。

## 导航结构（更新后）
应用采用底部 Tab 导航，共设置 **3 个主 Tab**：

1. **みつける（Discover / 发现）** - 统一的发现和首页功能
   - Kage 活动报告信息流
   - 高相性用户推荐
   - 兴趣圈子浏览

2. **チャット（Chat / 聊天）** - 聊天功能
   - 「Kage対応中」（Kage 处理中）
   - 「あなた対応中」（你在处理中）

3. **マイページ（My Page / 个人中心）** - 个人设置
   - Kage 管理和自定义
   - 个人资料编辑
   - 应用设置

## 技术栈
- **前端**: React Native (跨平台 iOS/Android)
- **状态管理**: Zustand
- **导航**: React Navigation
- **UI 组件**: 自定义组件库 + React Native Paper
- **动画**: Reanimated (Kage 待机动画)
- **后端**: Node.js + NestJS
- **数据库**: PostgreSQL + Redis
- **LLM API**: OpenAI GPT-4o-mini + GPT-4o
- **推送**: FCM + APNs

## 开发进度
- [x] 项目初始化
- [x] Git 仓库创建
- [ ] 基础框架搭建
- [ ] Onboarding 流程开发
- [ ] 核心功能实现
- [ ] 测试和发布