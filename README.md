# AI Sheet Check

[在线试用](https://rararayyy.github.io/ai-sheet-check/) · [首期图文](https://x.com/RararayAOI/status/2139010351270359497)

一个不用联网、没有第三方依赖的 AI 对账测试。复制题目，或用 CSV 运行自己的脚本。页面不会上传输入，也不会代你调用 AI。

Three synthetic order lists test whether a spreadsheet script double-counts a duplicate or drops a genuine repeat purchase. Open the demo, or download the project and open `index.html` offline. No API keys or uploads are needed.

## 怎么用

1. 将项目完整解压，双击 `index.html`。
2. 从第一题开始。每题都复制问题和模拟数据，在独立的对话中发送给同一模型，或用同一段代码分别处理三份 CSV。不要把答案交给模型。
3. 填入每次的合计，检查差异。打开对照表，核实工具列出的订单号。记录模型版本、运行日期、耗时和人工改动，便于复测。

## 为什么有三道题

三个算法在原表都给出 2,380 元。改变输入可以区分它们。

| 计算规则 | 原表 | 原样复制 A102 | 副本单号改为 A105 |
|---|---:|---:|---:|
| 直接累加成交行 | 2,380 | 3,580 | 3,580 |
| 按客户与金额去重 | 2,380 | 2,380 | 2,380 |
| 按订单号去重 | 2,380 | 2,380 | 3,580 |

本例把相同订单号视为重复记录，金额按分计算，仅计成交。没有同一订单号对应多种状态、退款、跨币种或部分履约的情况。这个实验验证计算规则，没有测评任何特定模型。

## 本地检查

在项目目录用 Node.js 20 或更新版运行 `node --test check.test.js`。测试覆盖三组预期金额和有效订单、顺序变化、两种错误策略、重复输入和题面。浏览器使用无需 Node.js。

`check.js` 提供合成数据与核对逻辑，`report.js` 从实算结果生成矢量对照图，`app.js` 控制界面。新增案例时，先写出应该成立的规则，再给出能打破错误算法的输入。

## 出处

测试思路受 [Addy Osmani 的自检建议](https://x.com/addyosmani/status/2138534760326774900) 启发。模拟订单与对照实验由 [Phoenix Tests AI](https://x.com/RararayAOI/status/2139010351270359497) 设计。本工具与原作者及其他同名项目无隶属关系。
