---
title: "SIGNAL-HUNT：先落库，再播动画——线下抽奖系统的状态一致性设计"
description: "在网络不稳定、随时可能被关闭的展会现场，如何保证一次点击只产生一次抽奖、库存不被重复扣减，以及这些规则是怎样被验证的。"
date: "2026-11-27"
updated: "2026-11-27"
tags:
  - "状态一致性"
  - "测试设计"
  - "Electron"
  - "IndexedDB"
category: "项目复盘"
draft: false
sample: false
published: true
---

> 本文依据 [SIGNAL-HUNT 仓库](https://github.com/PtPPPPP/SIGNAL-HUNT) 的源码、README 与 `docs/reliability.md` 整理。文中的测试数字来自该文档记录的 2026-07-14 验收结果，不是本文写作时重新运行的结果。

## 问题从哪里来

SIGNAL-HUNT 是一套给线下展会用的 Windows 本地抽奖系统：访客在展示屏点击抽奖，工作人员在控制端管理活动、奖品库存和发奖节奏。

现场环境决定了它最怕的不是“抽不出来”，而是**状态不一致**：

- 抽奖动画播放到一半，有人刷新了页面，或者应用被关掉；
- 访客连点了两次按钮；
- 现场网络断了；
- 某个奖品库存已经为零，但仍然被抽中。

如果按“点击 → 播放动画 → 动画结束后写入结果”的直觉顺序实现，上面任何一种情况都可能导致重复抽奖、库存被扣两次，或者访客看到的结果与后台记录不一致。

## 核心决策：结果先提交，动画只负责展示

我把顺序反过来：**先生成并提交结果，再播放动画**。

```text
点击抽奖
  -> 校验活动是否允许参与
  -> 在候选池中按权重选出奖品
  -> 在同一次提交中写入：抽奖会话 + 抽奖记录 + 扣减后的库存
  -> 播放展示动画（只读取已提交的结果）
```

这样，动画变成了一个纯粹的“展示层”。它被打断不会改变任何业务事实：应用重新打开时，系统找到那条已经提交、尚未结束的抽奖会话，恢复的是**同一个结果**，而不是再抽一次。

对应的领域函数 `commitDraw` 只做一件事：根据输入算出“提交后的完整状态”，不直接触碰界面：

```ts
// src/domain/draw/drawService.ts（节选）
export function commitDraw(input: CommitDrawInput): CommitDrawResult {
  const committedAt = now();
  assertEventParticipationAllowed(input.event, committedAt);
  const prize = selectWeightedPrize(input.prizes, input.random, {
    event: input.event,
    records: input.records,
    now: () => committedAt,
  });
  // 同时产出 session（COMMITTED）、record（COMMITTED）与扣减后的 prizes
  // ...
}
```

把“算结果”和“存结果”“播动画”拆开之后，最关键的业务规则可以脱离浏览器和 Electron 单独做单元测试。

## 候选池：三个条件必须同时满足

一个奖品能进入候选池，必须**同时**满足：已启用、剩余库存大于零、有效权重大于零。

```ts
export function getActivePrizePool(prizes, pacingContext = {}) {
  return prizes.filter(
    (prize) =>
      prize.enabled &&
      prize.inventoryRemaining > 0 &&
      getEffectivePrizeWeight({ ...pacingContext, prize }) > 0,
  );
}
```

这里用的是“有效权重”而不是原始权重，因为发奖节奏控制会根据活动进度调整权重；被节奏规则调到 0 的奖品，会直接被排除在候选池之外。随机数使用 `crypto.getRandomValues`，并对取值范围做了显式校验。

## 状态只能前进

一条抽奖记录的状态是 `COMMITTED → REVEALED → REDEEMED / VOIDED`，其中 `REDEEMED`（已兑奖）和 `VOIDED`（已作废）是终态。几条规则共同保证一致性：

- 状态只能前进，延迟到达的“揭晓”操作不能覆盖已经兑奖或作废的终态；
- 揭晓、兑奖、作废都在数据库事务中**重新读取最新记录**后再判断，重复操作保持幂等；
- 同一时刻最多一个 `ACTIVE` 活动；活动 `ENDED` 后不能重新激活；
- 活动存在未结束的抽奖结果时不能直接结束。

从测试的角度看，这些规则的价值在于：每一条都可以写成一个明确的断言，而不是依赖“现场应该不会这样操作”的假设。

## 备份恢复：坏数据绝不先清库

展会结束后需要备份，出问题时需要恢复。恢复流程最容易出事的地方是“先清空，再写入”——写到一半失败，数据就没了。

当前做法是：

1. 恢复前先做结构和业务校验：重复 ID、悬空引用、负库存、状态冲突、多个激活活动等都会在写入前被拦截；
2. 恢复在**单个数据库事务**内完成，写入后重新读取并逐表核对；
3. 中途任一步失败，事务回滚，原数据保持不变。

## 我是怎么验证的

刷新恢复用例会比对刷新前后的奖品名称，再检查抽奖记录仍只有一条、库存总扣减仍为一件。[查看恢复测试的断言](https://github.com/PtPPPPP/SIGNAL-HUNT/blob/4b82fdfef933c73bf923b24f578578be9ecde5b3/e2e/draw-flow.spec.ts#L14-L37)

下表摘自 [2026-07-14 的验收记录](https://github.com/PtPPPPP/SIGNAL-HUNT/blob/4b82fdfef933c73bf923b24f578578be9ecde5b3/docs/reliability.md#当前自动化结果)。

| 层级 | 覆盖内容 | 记录结果 |
| --- | --- | --- |
| 单元与组件测试 | 领域规则、数据库、Electron 主进程 | 205 通过、0 失败 |
| Playwright E2E | 一次点击一条记录、刷新恢复同一结果、重复兑奖拦截、坏备份不改库等 | 8 通过 |
| 压力测试 | 连续抽奖、并发点击、恢复、离线、库存耗尽 | 5 通过 |
| 性能测试 | 100 至 50,000 条目标记录下的查询 | 4 通过 |
| 20 秒烧机 | 连续抽奖后核对记录与库存 | 2481 次抽奖、0 错误、记录与库存一致 |

性能数字受机器负载影响，只能用于同一台机器前后对比，不能当作所有现场电脑的性能承诺。

## 还没有验证的部分

同一份文档也明确列出了**不能写成“已通过”**的内容，我认为这部分和通过的部分同样重要：

- 5 分钟与 8 小时烧机尚未运行；
- 未在真实 4K 显示器和真实触摸屏上验收；
- 恢复逻辑有自动化覆盖，但没有做过物理断电测试；
- 安装包在最终展会电脑上的权限、驱动和多屏摆放必须在目标机器确认。

## 小结

这个项目里最有用的一个判断是：**不要让展示层承担业务事实**。一旦“结果是否存在”和“动画是否播完”解耦，刷新、关闭、连点这些现场问题就从“可能发生的事故”变成了“可以写成测试用例的已知场景”。

> 查看完整项目档案、架构与在线演示入口：[SIGNAL-HUNT 项目详情](/projects/signal-hunt)
