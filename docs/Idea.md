# 爱尔兰小学数学计算（Irish Primary Maths Practice）Web App - 产品设计方案（GA v1.0）

> Version: GA v1.0
>
> Target Platform: Web / PWA
>
> Architecture: React + TypeScript + Vite + Tailwind CSS + Cloudflare Pages
>
> Storage: Browser LocalStorage
>
> Curriculum: Irish Primary Mathematics Curriculum（Arithmetic Only）

---

# 1. 产品定位（Product Positioning）

本产品是一款专为 **4–12 岁爱尔兰小学学生**设计的数学计算练习 Web App，严格遵循 **Irish Primary Mathematics Curriculum (PMC)** 中 **Arithmetic（Number Strand）** 的学习内容。

产品定位介于传统练习工具（Practice App）与游戏（Game）之间：

- 学习始终是核心
- 游戏化仅用于提升学习动力
- 不设计复杂剧情或角色养成
- 不让孩子产生刷题压力

---

# 2. 产品设计原则（Product Principles）

整个产品遵循以下原则：

- Curriculum-first（严格遵爱尔兰课程）
- Child-first（孩子优先）
- Mobile-first（优先适配 iPad）
- Touch-first（针对触屏优化）
- Offline-first（支持离线使用）
- Zero Backend（无任何服务器）
- Privacy-first（所有数据仅保存在本地）
- Accessibility-first（符合 WCAG 2.2 AA）
- Performance-first（低配置设备流畅运行）
- Production Ready（所有功能均达到 GA v1.0 水平，而非 MVP）
- TDD-first（开发必须以测试驱动开发（TDD）方式进行：先写失败测试，再编写实现代码，最后进行重构。同时引入 Playwright 或类似的浏览器模拟器进行端到端（E2E）模拟测试，确保最终的交互与用户体验符合预期）

---

# 3. 产品范围（Project Scope）

GA v1.0 仅覆盖：

- Addition
- Subtraction
- Multiplication
- Division
- Indices（Square / Cube）
- Composite Operations（BOMDAS）

明确不包含：

- Fractions
- Percentages
- Ratio
- Algebra
- Geometry
- Measurement
- Time
- Money
- Statistics
- Teacher Mode
- Cloud Sync
- Online Account
- Multiplayer

---

# 4. 技术架构（Technical Architecture）

前端：

- React
- TypeScript
- Vite

UI：

- Tailwind CSS
- CSS Variables Theme System

部署：

- Cloudflare Pages

数据：

- LocalStorage

状态管理：

- React Context API

支持：

- PWA
- Install to Home Screen
- Offline Cache
- Responsive Layout

---

# 5. 信息架构（Information Architecture）

```

Profile Selector
↓
Dashboard
├── Start Journey
├── Achievements
├── Statistics
├── Wrong Questions
├── Star Shop
└── Settings

```

---

# 6. 页面组成（Screens）

## Profile Selector

支持：

- 多档案
- Guest Mode
- 创建档案
- 编辑头像
- 删除档案

---

## Dashboard

显示：

- 🔥 Current Streak
- ⭐ Stars
- Today's Progress
- Recent Achievements

入口：

- Start Journey
- Statistics
- Wrong Questions
- Achievement
- Star Shop
- Settings

---

## Stage Selection

提供：

- Stage 1
- Stage 2
- Stage 3
- Stage 4
- Custom Mode

Custom Mode 可配置：

- Operators
- Number Range
- Negative Numbers
- Decimals
- Remainder
- Indices
- Difficulty

---

## Gameplay

支持：

Focus Mode

- 10 Questions
- No Time Limit

Blitz Mode

- 60 Seconds
- Infinite Questions

显示：

- Progress
- Question
- Answer
- Hint
- Stars
- Streak

---

## Result Screen

显示：

- Accuracy
- Time
- Stars Earned
- Wrong Questions
- Replay
- Back Dashboard

---

# 7. Maths Engine

支持：

## Addition

配置：

- Operand Count
- Carry
- Maximum Value
- Negative Toggle
- Decimal Toggle

## Subtraction

配置：

- Borrow
- Negative Result
- Decimal

## Multiplication

支持：

- Times Table
- Large Numbers

## Division

支持：

- Exact Division
- Remainder
- Decimal Result

## Indices

Square：

1–12²

Cube：

1–10³

Custom：

允许更高整数指数

禁止：

- Negative Indices
- Fractional Indices

## Composite Operations

遵循：

BOMDAS

---

# 8. Question Generator

随机生成需保证：

- Operator Distribution
- Number Diversity
- Difficulty Balance

默认权重：

Stage 3：

- Addition 30%
- Subtraction 30%
- Multiplication 20%
- Division 20%

规则：

- 同一种运算不连续超过 3 题
- 避免重复数字组合
- 避免连续相似题目

---

# 9. Difficulty Engine

个 Stage 支持：

- Easy
- Normal
- Hard
- Expert

影响：

- Number Size
- Expression Depth
- Brackets
- Negative Numbers
- Operation Mix

---

# 10. Hint Engine

连续答错两次：

自动提供 Hint。

例如：

Square：

```

4²

↓

4 × 4

```

Division：

```

Think of the 4 times table.

```

提示只帮助思考，不直接给答案。

---

# 11. Adaptive Difficulty

连续正确：

- 增加数字范围
- 增加复杂度

连续错误：

- 降低复杂度
- 优先生成孩子擅长类型

仅影响当前 Session。

---

# 12. 自定义数字键盘

完全替代系统键盘。

根据 Stage 自动显示：

- Number
- Minus
- Decimal
- R
- Delete
- Enter

低年级自动隐藏：

- -
- .
- R

---

# 13. 游戏化系统（Gamification）

奖励：

- Stars
- Daily Streak
- Combo
- Perfect Session

每日奖励：

最多约 15 分钟。

之后进入 Sandbox Mode。

---

# 14. Achievement System

例如：

- First Answer
- 100 Questions
- 1000 Questions
- Perfect Focus
- Blitz Master
- Division Hero
- Square Genius
- 7 Day Streak
- 30 Day Streak
- 100 Stars
- Theme Collector

每个 Achievement 包含：

- Icon
- Description
- Unlock Date
- Reward

---

# 15. Statistics Dashboard

统计：

- Total Questions
- Correct Rate
- Average Time
- Favourite Operator
- Weakest Operator
- Daily Activity
- Weekly Progress
- Monthly Progress
- Best Streak

支持：

- Charts
- Heatmap
- Progress Cards

---

# 16. Wrong Question Book

支持：

- Retry Wrong Questions
- Retry by Operator
- Retry by Stage
- Remove Mastered Questions
- Favourite Questions

---

# 17. Star Shop

可兑换：

Avatar：

- Astronaut
- Robot
- Dinosaur
- Unicorn

Theme：

- Classic
- Space
- Forest
- Ocean
- Candy
- Castle

Cosmetics：

- Celebration Effects
- Profile Frames

所有内容均不影响游戏平衡。

---

# 18. Theme System

每个 Theme 定义：

- Primary
- Secondary
- Background
- Surface
- Accent
- Success
- Error

全部基于 CSS Variables。

---

# 19. Accessibility

支持：

- Large Text
- High Contrast
- Dyslexia Friendly Font
- Reduced Motion
- Keyboard Navigation
- Screen Reader

目标：

WCAG 2.2 AA

---

# 20. LocalStorage

主要 Key：

```

maths_app_profiles

maths_app_history_<profileId>

maths_app_settings

maths_app_shop

maths_app_statistics

```

Profile 包含：

- Avatar
- Theme
- Stars
- Streak
- Unlocks

History：

保存：

- Questions
- Accuracy
- Wrong Answers
- Time

---

# 21. Backup & Restore

支持：

Export：

导出所有 LocalStorage 为 JSON。

Import：

导入 JSON。

进行 Schema Validation。

验证通过后恢复数据。

---

# 22. Folder Structure

```

src/

components/

pages/

layouts/

hooks/

context/

math/

engine/

storage/

shop/

statistics/

theme/

assets/


utils/

types/

constants/

styles/

```

---

# 23. Component Library

主要组件：

- ProfileCard
- DashboardCard
- StageCard
- QuestionCard
- NumberKeyboard
- HintPanel
- ResultDialog
- StatisticsCard
- AchievementCard
- ShopItem
- ThemeSelector
- AvatarSelector
- ProgressBar
- Toast
- Modal

组件保持高内聚、低耦合。

---

# 24. Performance

目标：

- First Load < 2 秒
- Lighthouse > 95
- Core Web Vitals 全绿
- 首屏 Bundle 尽可能小
- Lazy Loading
- Code Splitting

---

# 25. PWA

支持：

- Offline Usage
- Install to Home Screen
- App Icon
- Splash Screen
- Background Sync（仅缓存，不涉及云同步）
- Manifest
- Service Worker

---

# 26. Deployment

平台：

Cloudflare Pages

特点：

- Frontend Only
- Zero Backend
- Automatic HTTPS
- Global CDN
- GitHub CI/CD

---

# 27. Non-goals

GA v1.0 明确不包含：

- Backend
- Database
- User Login
- Cloud Sync
- Teacher Portal
- Classroom
- Multiplayer
- Online Ranking
- AI Tutor
- Voice Recognition
- Handwriting Recognition
- In-app Purchase
- Advertisement

---

# 28. Future Roadmap（Post GA）

后续版本可考虑：

- Fractions
- Percentages
- Money
- Time
- Measurement
- Geometry
- Algebra
- Parent Dashboard
- AI Personalised Practice
- Cross-device Sync
- Optional Cloud Backup

GA v1.0 不包含以上功能。
