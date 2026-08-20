# 无线通信系统关键技术可视化平台

![无线通信系统关键技术可视化平台 UI 预览](./img/template.png)

## 中文版

面向 6G 网络的交互式无线通信系统可视化平台。项目通过模拟多小区、多用户移动通信场景，帮助研究人员、工程师和决策者直观理解波束成形、信道估计与小区切换等关键技术，并实时观察信噪比、传输速率、丢包率和信道预测误差等指标。

## 功能特性

- 动态展示多小区住宅社区场景中的基站（BS）与移动用户（UE）
- 通过 **Visualize** 控制启动或暂停用户移动与通信过程仿真
- 可调整基站和用户配置，观察拓扑关系变化
- 可视化展示通信链路、信号强度、阻塞状态和小区切换过程
- 实时更新通信性能指标曲线：
  - SNR 随时间变化
  - 传输速率随时间变化
  - 丢包率（PER）随时间变化
  - 信道预测 MSE 随时间变化
- 使用模块化 CSS 与 React Hooks/组件化结构实现响应式界面

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 前端框架 | React 16 |
| 图表 | Plotly.js、react-plotly.js |
| 样式 | CSS、Bootstrap、React-Bootstrap |
| 语言 | JavaScript、JSX、ES Module |
| 状态管理 | React Component State、Hooks |
| 构建工具 | Create React App（react-scripts） |

## 系统架构

```text
用户调整 BS/UE 参数
        ↓
React 状态更新
        ↓
Calculator 与通信仿真工具生成数据
        ↓
Simulation / Node / Line 渲染场景
        ↓
Plots 实时绘制性能指标
```

## 项目结构

```text
Yang_Final_year_project/
├── public/                         # 静态资源与 HTML 模板
├── src/
│   ├── App.js                      # 应用入口组件
│   ├── index.js                    # React 挂载入口
│   ├── index.css                   # 全局样式
│   ├── utils.mjs                   # 移动、功率、网格与指标计算工具
│   └── HandoffVisualizer/
│       ├── Handoff.jsx             # 可视化平台主页面与仿真控制
│       ├── Handoff.css              # 主页面样式
│       ├── Components/
│       │   ├── BootstrapNav.jsx     # 顶部导航
│       │   ├── ListBox.jsx          # 基站列表与配置
│       │   ├── ListBoxUE.jsx        # 用户列表与配置
│       │   ├── Simulation.jsx       # 场景仿真容器
│       │   ├── Node.jsx             # BS/UE 节点渲染
│       │   ├── Line.jsx             # 通信链路渲染
│       │   ├── Plots.jsx             # Plotly 指标图表
│       │   ├── Icons.jsx             # 图例
│       │   └── *.css                # 组件样式
│       └── img/                     # Logo、基站、箭头等 SVG 资源
├── package.json                     # 依赖与 npm 脚本
├── package-lock.json                # 锁定依赖版本
└── README.md                        # 项目说明
```

## 仿真模型与参数

| 参数 | 当前设定 |
| --- | --- |
| 场景 | 4 行 × 3 列，共 12 个住宅单元 |
| 街道宽度 | 20 m |
| 带宽 | 20 MHz |
| 发射功率 | 1 W |
| 噪声功率谱密度 | -174 dBm/Hz |
| 仿真步长 | 约 600 ms（前端动画定时器） |
| BS/UE 数量 | 可在界面中动态调整 |

核心指标和通信过程基于以下思路实现：

- 大尺度衰落采用 ITU-R P.1411 短距离户外传播场景思路，并叠加瑞利小尺度衰落
- 传输速率参考香农公式：`C = W · log₂(1 + SNR)`
- 丢包率根据 SNR 使用近似 PER 表达式模拟
- 信道预测误差用于展示信道估计质量，目标量级约为 -30 dB

> 本项目是用于教学、研究展示和交互式分析的仿真平台，不替代 3GPP 认证级链路级或系统级仿真工具。具体模型细节请以 `src/utils.mjs` 和各组件实现为准。

## 安装与运行

要求：Node.js 与 npm。进入项目根目录后执行：

```bash
npm install
npm start
```

开发服务器启动后，访问 [http://localhost:3000](http://localhost:3000)。

构建生产版本：

```bash
npm run build
```

运行测试：

```bash
npm test
```

## 使用说明

1. 启动开发服务器并打开浏览器页面。
2. 在左侧配置基站和移动用户列表。
3. 点击 **Visualize** 开始或暂停动态仿真。
4. 观察场景中的用户移动、服务基站变化、通信链路和指标图表。
5. 调整节点配置后重新观察不同网络条件下的通信表现。

## 已有测试与评估记录

项目资料中记录的用户体验评分和性能结果如下，具体结果会受浏览器、设备和场景配置影响：

| 评价维度 | 得分（5 分制） |
| --- | ---: |
| 界面友好度 | 4.2 |
| 技术呈现深度 | 4.5 |
| 计算可靠性 | 3.8 |

- 记录的渲染延迟：3.8 ms
- 配置时间相比传统工具减少：78%
- 城市场景仿真准确度：约 85%
- GPU 利用率：低于 35%

## 未来工作

- 集成 RIS（智能反射面）可视化与基于 LSTM 的异常检测
- 使用 WebAssembly 加速大规模仿真并支持多人协作
- 对齐 3GPP TR 38.901 Release 18 信道模型
- 增加可重复实验、数据导出和更完整的自动化测试

## 参考文献

1. ITU-R P.1411-12，短距离户外无线电传播模型
2. Jiang W., Schotten H. D., *Deep learning for fading channel prediction*, IEEE OJCOMS, 2020
3. Innok A. et al., *Angular beamforming for MIMO systems*, IEEE TVT, 2009
4. 3GPP TR 38.901，*Study on channel model for frequencies from 0.5 to 100 GHz*



---

## English Version

An interactive visualization platform for key technologies in 5G wireless communication systems. By simulating a multi-cell, multi-user mobile communication environment, the platform helps researchers, engineers, and decision-makers understand beamforming, channel estimation, and cell handover while monitoring key indicators such as SNR, transmission rate, packet error rate, and channel prediction error in real time.

### Features

- Dynamically display base stations (BSs) and mobile user equipment (UEs) in a multi-cell residential scenario
- Start or pause the user mobility and communication simulation with **Visualize**
- Configure BS and UE settings and observe topology changes
- Visualize communication links, signal strength, blockage status, and handover processes
- Update real-time performance charts for SNR, transmission rate, packet error rate (PER), and channel prediction MSE
- Provide a responsive, component-based interface built with React and modular CSS

### Technology Stack

| Category | Technology |
| --- | --- |
| Front-end framework | React 16 |
| Charts | Plotly.js, react-plotly.js |
| Styling | CSS, Bootstrap, React-Bootstrap |
| Languages | JavaScript, JSX, ES Modules |
| State management | React component state and Hooks |
| Build tool | Create React App (`react-scripts`) |

### Architecture

```text
User adjusts BS/UE parameters
        ↓
React state update
        ↓
Calculator and communication simulation utilities generate data
        ↓
Simulation / Node / Line render the scenario
        ↓
Plots render real-time performance metrics
```

### Project Structure

```text
Yang_Final_year_project/
├── public/                         # Static assets and HTML template
├── src/
│   ├── App.js                      # Application root component
│   ├── index.js                    # React mounting entry point
│   ├── index.css                   # Global styles
│   ├── utils.mjs                   # Mobility, power, grid, and metric calculations
│   └── HandoffVisualizer/
│       ├── Handoff.jsx             # Main visualization page and simulation controls
│       ├── Handoff.css              # Main page styles
│       ├── Components/
│       │   ├── BootstrapNav.jsx     # Top navigation
│       │   ├── ListBox.jsx          # Base station list and configuration
│       │   ├── ListBoxUE.jsx        # User equipment list and configuration
│       │   ├── Simulation.jsx       # Scenario simulation container
│       │   ├── Node.jsx             # BS/UE node rendering
│       │   ├── Line.jsx             # Communication link rendering
│       │   ├── Plots.jsx             # Plotly metric charts
│       │   ├── Icons.jsx             # Legend
│       │   └── *.css                # Component styles
│       └── img/                     # Logo, base station, and arrow SVG assets
├── package.json                     # Dependencies and npm scripts
├── package-lock.json                # Locked dependency versions
└── README.md                        # Project documentation
```

### Simulation Model and Parameters

| Parameter | Current setting |
| --- | --- |
| Scenario | 4 rows × 3 columns, 12 residential units |
| Street width | 20 m |
| Bandwidth | 20 MHz |
| Transmit power | 1 W |
| Noise power spectral density | -174 dBm/Hz |
| Simulation step | Approximately 600 ms (front-end timer) |
| Number of BSs/UEs | Dynamically configurable in the interface |

The communication process and key metrics follow these principles:

- Large-scale fading follows the ITU-R P.1411 short-range outdoor propagation approach with added Rayleigh small-scale fading
- Transmission rate follows the Shannon formula: `C = W · log₂(1 + SNR)`
- Packet error rate is approximated as a function of SNR
- Channel prediction error illustrates channel estimation quality, with a target order of approximately -30 dB

> This project is intended for teaching, research demonstrations, and interactive analysis. It is not a replacement for a 3GPP-certified link-level or system-level simulator. Refer to `src/utils.mjs` and the component implementations for the actual model details.

### Installation and Usage

Requirements: Node.js and npm. From the project root, run:

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in a browser.

To create a production build:

```bash
npm run build
```

To run tests:

```bash
npm test
```

1. Start the development server and open the web page.
2. Configure the BS and UE lists on the left side.
3. Click **Visualize** to start or pause the dynamic simulation.
4. Observe user mobility, serving-cell changes, communication links, and metric charts.
5. Adjust the node configuration to compare different network conditions.

### Evaluation Records

| Evaluation dimension | Score (out of 5) |
| --- | ---: |
| Interface friendliness | 4.2 |
| Technical presentation depth | 4.5 |
| Calculation reliability | 3.8 |

- Recorded rendering latency: 3.8 ms
- Configuration time reduction compared with traditional tools: 78%
- Urban scenario simulation accuracy: approximately 85%
- GPU utilization: below 35%

### Future Work

- Add RIS (Reconfigurable Intelligent Surface) visualization and LSTM-based anomaly detection
- Use WebAssembly to accelerate large-scale simulations and support collaborative operation
- Align the channel model with 3GPP TR 38.901 Release 18
- Add reproducible experiments, data export, and more comprehensive automated tests

### References

1. ITU-R P.1411-12, *Propagation data and prediction methods for the planning of short-range outdoor radiocommunication systems*
2. Jiang W. and Schotten H. D., *Deep learning for fading channel prediction*, IEEE OJCOMS, 2020
3. Innok A. et al., *Angular beamforming for MIMO systems*, IEEE TVT, 2009
4. 3GPP TR 38.901, *Study on channel model for frequencies from 0.5 to 100 GHz*


©️BUPT_Mint-Green  
All rights reserved.
