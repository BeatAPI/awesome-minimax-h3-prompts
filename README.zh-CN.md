# Awesome MiniMax H3 Prompts

这是由 [BeatAPI](https://beatapi.io) 维护的 MiniMax H3 制作级提示词开源仓库。

**[浏览在线 Prompt Gallery](https://beatapi.io/zh/minimax-h3-prompts)** ·
**[使用 MiniMax H3 API](https://beatapi.io/zh/minimax-h3-api)** ·
**[提交 Prompt](https://github.com/BeatAPI/awesome-minimax-h3-prompts/issues/new?template=prompt.yml)**

## 为什么做这个仓库

MiniMax H3 可以同时理解文本、图片、视频和音频，因此高质量 Prompt
不只是写一段画面描述。每条可复用内容都应该说明：

1. 每个参考素材负责什么；
2. 哪些身份、产品、文字或版式不能改变；
3. 每个时间节点发生什么；
4. 镜头与转场如何运动；
5. 需要预防哪些具体失败。

仓库会把作者与验证状态写清楚。没有可公开的输入和输出证据时，
可复制模板不会被包装成“已实测案例”。

## 已核验真实案例

现有 550 个案例都已回查 X：原帖明确提到 MiniMax H3 并附带生成视频；
完整 Prompt 位于同帖（341 条）或同一作者的回复（209 条）。下面列出
11 条代表案例，完整清单见[分页与分类目录](./prompts/README.md)、[`prompts/catalog.json`](./prompts/catalog.json)
和[英文 README Gallery](./README.md)：

- [无线电员守住撤离桥](https://x.com/Diplomeme/status/2082770042630943156)
- [公园巨型锦鲤意外](https://x.com/underwoodxie96/status/2082747838782386563)
- [现代战争 FPS 实机画面](https://x.com/Just_sharon7/status/2083064417798025721)
- [1980 年代开源家庭喜剧](https://x.com/BrentLynch/status/2083020024340693185)
- [RadiantGlo 护肤广告](https://x.com/AIwithJessica/status/2083013658230317082)
- [奢华香水商业片](https://x.com/CaliraVal/status/2083059583308751079)
- [圣家堂 FPV 穿越](https://x.com/Diplomeme/status/2083056488122380671)
- [NOVA X 手机 TVC](https://x.com/UrMeer289/status/2083048872566575568)
- [训练后健身房 Vlog](https://x.com/doctorwasif/status/2083048782581858681)
- [温室红茶异世界动画](https://x.com/haruuraeadss/status/2082798959014064531)
- [Lilia Astra 预告片头](https://x.com/haruuraeadss/status/2082945363431080299)

案例视频通过 BeatAPI CDN 以 WebM 展示；仓库保留作者署名与原始 X 链接，
相关权利仍归原作者。

## 验证状态

- `source-verified`：已经核验原始公开来源和作者。
- `output-verified`：可以公开输入、设置和输出证据。

这些状态描述的是证据，不是审美评分。

## 如何投稿

使用 [GitHub 投稿表单](https://github.com/BeatAPI/awesome-minimax-h3-prompts/issues/new?template=prompt.yml)，
提供完整 Prompt、来源、作者、参考素材职责和真实验证状态。不要上传没有权利公开的媒体。

审核路径：

```text
GitHub Issue → 来源与权利审核 → 数据验证 → 网站 Gallery
```

具体规则与下架流程见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 边界

[MiniMax 官方视频生成文档](https://platform.minimax.io/docs/guides/video-generation)
是模型能力与限制的事实来源。正式制作上传器前请重新核对实时文档。

BeatAPI 目前提供 MiniMax H3 API；模型 ID、请求格式、价格与素材要求应以
[实时 API 页面](https://beatapi.io/zh/minimax-h3-api)和文档为准。仓库中的
「来源已核验」不表示 BeatAPI 已用自有输入独立复现每个案例输出。

## 本地验证

```bash
npm test
```

## 更多 BeatAPI 开源项目

- [depth-video-studio](https://github.com/BeatAPI/depth-video-studio) — 在浏览器里把任意视频转成深度图、姿态骨架与 478 点人脸云（运动控制输入）
- [deepseek-harness-visual-handbook](https://github.com/BeatAPI/deepseek-harness-visual-handbook) — 103 页来源锁定的 DeepSeek Harness 可视化手册
- [codex-deepseek-worker](https://github.com/BeatAPI/codex-deepseek-worker) — 把 DeepSeek V4 Flash/Pro 接成 Codex 原生 worker
- [awesome-readme-studio](https://github.com/BeatAPI/awesome-readme-studio) — 生成美观、可信 README 的 Agent Skill
- [awesome-seedance-2-5-prompts](https://github.com/BeatAPI/awesome-seedance-2-5-prompts) — 本目录的 Seedance 2.5 版本

BeatAPI API 官方集成：[beatapi-examples](https://github.com/BeatAPI/beatapi-examples) · [beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [beatapi-skill](https://github.com/BeatAPI/beatapi-skill) · [beatapi-codex-plugin](https://github.com/BeatAPI/beatapi-codex-plugin)

---

## 许可

BeatAPI 编写的文档使用 [CC BY 4.0](./LICENSE.md)，验证代码使用同文件中的
MIT 条款。第三方 Prompt、媒体、姓名与来源帖子仍归原权利人所有。

## 下一代追踪：Claude Opus 5.6

- **官方 API 页面：** [BeatAPI Claude Opus 5.6 API](https://beatapi.io/claude-opus-5-6-api) — 上线进度追踪与统一 API 入口
- **官网交互式画廊：** [BeatAPI Claude Opus 5.6 Prompts](https://beatapi.io/claude-opus-5-6-prompts) — 可视化案例与社区线索追踪
- **开源视频与代码画廊：** [BeatAPI/awesome-opus-5-6-videos](https://github.com/BeatAPI/awesome-opus-5-6-videos) — 纯 Claude Opus 5.6 WebGPU、Three.js 与 SVG 演示
- **API 开发起步包：** [BeatAPI/claude-opus-5-6-api](https://github.com/BeatAPI/claude-opus-5-6-api) — Python / Node.js / TypeScript / cURL 开箱即用

## 现已上线 BeatAPI：Muse Video 2（$0.01/秒）与 Muse Image 2（$0.008/张）

- **Muse Video 2 API（$0.01/秒 · 对比 Meta 官价省 87.5%）：** [beatapi.io/muse-video-2-api](https://beatapi.io/muse-video-2-api)（[API 文档](https://docs.beatapi.io/api-reference/video-api/muse-video-2)） — 4–30 秒 720p 原生同步音频，支持 1–10 张 `reference_images`
- **Muse Image 2 API（$0.008/张 全画幅同价）：** [beatapi.io/muse-image-2-api](https://beatapi.io/muse-image-2-api)（[API 文档](https://docs.beatapi.io/api-reference/image-api/muse-image-2)） — 高清生图与多轮 `images` 精准编辑
- **开源画廊与 API 起步包：** [BeatAPI/awesome-muse-video-2-prompts](https://github.com/BeatAPI/awesome-muse-video-2-prompts) · [BeatAPI/muse-video-2-api](https://github.com/BeatAPI/muse-video-2-api)
- **ComfyUI 自定义节点：** [BeatAPI/comfyui-muse-video-2](https://github.com/BeatAPI/comfyui-muse-video-2) — Muse Image 2 -> Muse Video 2 多图参考链路

## 即将上线 BeatAPI：Seedance 2.6 与 Seedance 2.6 Flash

- **官方 API 页面：** [BeatAPI Seedance 2.6 API](https://beatapi.io/seedance-2.6-api) — 2026-12-16 火山引擎 FORCE 正式官宣（最高 45 秒与 70 路参考，官方 API 即将上线）
- **提示词画廊与现网基线：** [BeatAPI/awesome-seedance-2-6-prompts](https://github.com/BeatAPI/awesome-seedance-2-6-prompts) — Seedance 2.6 实测案例 + Seedance 2.5 / HappyWan 现网基线
- **API 起步包与 PyPI CLI：** [BeatAPI/seedance-2-6-api](https://github.com/BeatAPI/seedance-2-6-api) — Day-1 探测工具（`beatapi-seedance-2-6`）与 Python / Node.js / TypeScript / cURL 示例
- **MCP 服务器与 n8n 节点：** [BeatAPI/seedance-2-6-mcp](https://github.com/BeatAPI/seedance-2-6-mcp) · [BeatAPI/n8n-nodes-seedance-2-6](https://github.com/BeatAPI/n8n-nodes-seedance-2-6)
