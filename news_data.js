window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-21",
    "weekday": "星期一",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-21 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Bonfire 关闭/GameMaker 裁员/Quantic Dream 重组，年末行业收缩与 GTA6 创纪录支出形成反差",
      "Anthropic 开源 Rattle 验证语言，并给下一代 Opus 划下预训练研究红线",
      "NIB 1.3.1、Filament、melonJS、Coldwave 集中更新，WebGPU 与个人引擎成热点",
      "Godot 做旧 Shader 与 WebGL 性能复盘：零新增贴图、堆增长压到 0 B/s",
      "PlayCanvas×Minit Jam 今日截止，多益 27 届冬招主打客户端与引擎岗"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 开放下载，EULA 允许分发源码",
        "badge": "v5.9",
        "color": "#2563eb"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6.7 LTS 主推，Android XR 工具链补齐",
        "badge": "v6.7 LTS",
        "color": "#0891b2"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 稳定版，移动端渲染优化实践增多",
        "badge": "v4.8",
        "color": "#7c3aed"
      },
      {
        "name": "AI 工具",
        "type": "工具链",
        "status": "Rattle 验证语言开源，本地 MoE 推理集中爆发",
        "badge": "HOT",
        "color": "#059669"
      }
    ]
  },
  "hero": {
    "id": "hero-bonfire-close",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "头条观察",
    "title": "Bonfire 停摆、GameMaker 裁员：年末这轮收缩，把游戏行业的“中间层”挤得更薄",
    "summary": "Rob Pardo 的 Bonfire Studios 宣布关闭，《Arkheron》上线两月即停服并全额退款；同期 GameMaker 重组裁员、Quantic Dream 约 100 人受重组波及。一边是 GTA6 把美国 11 月游戏支出推到 71.4 亿美元的历史高位，一边是工具厂商与中小工作室接连收缩。头部爆款与中腰部生存状况的背离，正是年末最值得警惕的行业信号。",
    "image": "https://skyline.hi-rise.media/images/8tUi9CKDm5gk?v=1797742008",
    "source": "GamesIndustry.biz / Hit Crit",
    "date": "2026-12-19",
    "url": "https://www.hitcrit.com/industry-business/rob-pardo-s-bonfire-studios-to-close-as-arkheron-goes-offline-december-31-300847",
    "readTime": 8,
    "hotScore": 96,
    "tags": [
      "Bonfire",
      "GameMaker",
      "行业收缩"
    ],
    "content": [
      {
        "title": "本周关键信号",
        "type": "list",
        "items": [
          "Bonfire Studios 关闭，《Arkheron》12 月 31 日停服退款，明星制作人加 a16z/Riot 投资仍未撑过发行关",
          "GameMaker 以“更小核心团队”重组裁员，引擎工具厂商也为可持续商业模式让路",
          "Quantic Dream 重组波及约 100 人，GTA6 却把美国 11 月游戏支出推上 71.4 亿美元历史高位"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "爆款纪录与中小团队收缩并不矛盾，反而说明资源在向头部集中。对个人开发者，越低的工具成本、越可验证的玩法反馈，越能对冲这种不确定性：先用轻质工具把核心循环跑通，再谈规模。"
      }
    ]
  },
  "items": [
    {
      "id": "en-nib131",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "NIB 1.3.1 补齐桌面与可视化工具链，个人引擎也能做到 91 个本地 MCP 工具",
      "summary": "NIB 1.3.1 把 1.3.0 大版本与 Windows 桌面 nib://editor 启动、Ed25519 签名自动更新合并发布，19 个演示重建，新增 GPU 粒子 Forge 与场景健康评分。2D 运行时裁剪后仍在 200KB gzip 以内。个人项目把编辑器能力做到这个密度，值得关注其维护节奏。",
      "source": "GameDev.net",
      "date": "2026-12-13",
      "url": "https://gamedev.net/forums/topic/721044-nib-131-major-2d3d-engine-update-windows-desktop-2d3d-vite-sdks-19-rebuilt-demos",
      "image": "https://opengraph.githubassets.com/1/MooradXO/NIB-Editor",
      "badge": "v1.3.1",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "NIB",
        "WebGPU",
        "2D/3D引擎"
      ],
      "content": [
        {
          "title": "版本要点",
          "type": "list",
          "items": [
            "1.3.0 大版本与 Windows 桌面启动、签名自动更新合并",
            "新增 GPU Particle Forge（WGSL 计算着色 + CPU 回退）与 Scene Doctor 场景健康评分",
            "2D 运行时树摇后约 193KB gzip，提供 2D/3D 两套 Vite SDK 与 19 个重建演示"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把 91 个本地 MCP 工具、自动回滚检查点和可视化节点编辑器塞进个人引擎，说明工具链竞争已从渲染特性转向可验证的迭代体验；小团队选型时可以拿它的场景评分思路做自检。"
        }
      ]
    },
    {
      "id": "en-filament",
      "category": "engine",
      "subcategory": "渲染技术",
      "title": "Google Filament 持续迭代：物理实时渲染引擎覆盖 WebGPU 与移动端",
      "summary": "Filament 是 Google 维护的基于物理的实时渲染引擎，支持 Android、iOS、Windows、Linux、macOS、WebGPU 和 WebGL2，本周仍有代码提交。它把 PBR 材质、IBL 与后处理打包成跨平台运行库，适合需要在多端保持一致的团队。渲染底座统一，能省掉大量平台适配成本。",
      "source": "GitHub: google/filament",
      "date": "2026-12-18",
      "url": "https://github.com/google/filament",
      "image": "https://opengraph.githubassets.com/1/google/filament",
      "badge": "Apache-2.0",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Filament",
        "PBR",
        "跨平台"
      ],
      "content": [
        {
          "title": "技术要点",
          "type": "list",
          "items": [
            "基于物理的材质与图像基照明（IBL），统一桌面与移动端渲染质量",
            "覆盖 WebGPU/WebGL2，可在浏览器与原生应用间复用材质资产",
            "C++ 编写、Apache-2.0 许可，商用约束低"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当项目要同时铺 Web 与移动端，渲染管线的重复实现往往是隐性成本；用一个成熟 PBR 底座收口，比各端各写一套更可控。"
        }
      ]
    },
    {
      "id": "en-melonjs",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "melonJS 把 HTML5 引擎推进到 WebGPU 与 glTF 时代",
      "summary": "melonJS 是面向 JavaScript/TypeScript 的现代 HTML5 游戏引擎，提供 2D/3D、WebGL/WebGPU 渲染、内置物理、瓦片地图与 glTF 支持，本周仍活跃更新。对只想用浏览器交付、又需要比裸 Canvas 更多结构的团队，它是低门槛选项。Web 引擎正在把 3D 能力变成标配。",
      "source": "GitHub: melonjs/melonJS",
      "date": "2026-12-19",
      "url": "https://github.com/melonjs/melonJS",
      "image": "https://opengraph.githubassets.com/1/melonjs/melonJS",
      "badge": "MIT",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "melonJS",
        "HTML5",
        "WebGPU"
      ],
      "content": [
        {
          "title": "能力要点",
          "type": "list",
          "items": [
            "2D/3D 双模，WebGL/WebGPU 渲染后端可切换",
            "内置物理系统、瓦片地图与 WebAudio，减少拼装第三方库",
            "MIT 许可，适合从入门到商业的 Web 游戏"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "Web 引擎从纯 2D 走向 3D 与 glTF，意味着浏览器小游戏的表达上限在抬高；做技术选型时，把导出体积和 WebGPU 回退路径一起测。"
        }
      ]
    },
    {
      "id": "en-androidxr",
      "category": "engine",
      "subcategory": "XR 开发",
      "title": "Unity 发布 Android XR 电子书：一套 APK 覆盖 Galaxy XR 与 XREAL AURA",
      "summary": "Unity 与 Google 合作推出《Build XR with Unity: Android XR XREAL AURA》电子书，讲解基于 OpenXR 的 Android XR 移植、XR Interaction Toolkit、眼动手势输入，以及注视点渲染、Vulkan 二次采样、Application SpaceWarp 等移动端优化。单一 APK 可同时跑在两类设备上。XR 移植的门槛正在被工具链摊销。",
      "source": "GameDev.net",
      "date": "2026-12-16",
      "url": "https://gamedev.net/news/go/7805",
      "image": "",
      "badge": "XR",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Unity",
        "Android XR",
        "OpenXR"
      ],
      "content": [
        {
          "title": "核心内容",
          "type": "list",
          "items": [
            "Android XR 基于 OpenXR，Quest 项目可低成本移植，单一 APK 覆盖 Galaxy XR 与 XREAL AURA",
            "覆盖注视点渲染、Vulkan subsampling、Application SpaceWarp、late latching 等移动端优化",
            "Unity CLI 与 Pipeline 包让 AI 代理能直接驱动编辑器构建与排错"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当 XR 设备碎片化加剧，围绕 OpenXR 收敛工作流比逐个平台适配更划算；这本书的价值在于把优化手段按设备能力分层列出，便于按需取舍。"
        }
      ]
    },
    {
      "id": "en-ue-perf",
      "category": "engine",
      "subcategory": "性能优化",
      "title": "Unreal Engine 性能优化指南：先测量再动手，按线程瓶颈排优先级",
      "summary": "一份面向 Unreal 项目的性能优化指南把顺序写得很明确：先用 Unreal Insights 与 stat 命令判断瓶颈在游戏线程、渲染线程还是 GPU，再决定动 Nanite、Lumen、阴影还是 TSR。它同时给出把繁重 Blueprint Tick 迁到 C++、简化碰撞体、用 World Partition 流式加载、消除着色器与 PSO 编译卡顿等具体做法。先定位 bottleneck 再优化，是性能优化的通用纪律。",
      "source": "AI Game Developer",
      "date": "2026-11-29",
      "url": "https://ai-game.dev/zh-hans/blog/unreal-engine-performance-optimization",
      "image": "https://ai-game.dev/blog/unreal-engine-performance-optimization/hero-2.jpg",
      "badge": "优化指南",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 85,
      "tags": [
        "Unreal Engine",
        "Insights",
        "性能分析"
      ],
      "content": [
        {
          "title": "优化顺序",
          "type": "list",
          "items": [
            "用 stat fps / stat unit / stat unitgraph 找出 Frame、Game、Draw、GPU 中最大且接近 Frame 的那一项",
            "Game 高即 Tick、Blueprint、动画、物理、AI 受限；Draw 高即可见图元与动态阴影过多；GPU 高即 Lumen、阴影、后处理偏重",
            "把繁重 Blueprint Tick 移到 C++、简化碰撞、用 World Partition 流式加载，最后消除着色器与 PSO 编译卡顿"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "慢项目通常不是犯了一个大错，而是没人测量、精力花错线程；把“先 stat 再动手”写进团队规范，比堆优化技巧更能救命。"
        }
      ]
    },
    {
      "id": "en-godot-mobile",
      "category": "engine",
      "subcategory": "性能优化",
      "title": "Godot 4.3 移动端 60 FPS 实战：瓶颈多半在 draw call 与填充率",
      "summary": "一篇 Godot 移动端渲染优化实战指出，多数项目仍跑在 GLES3 而非 Vulkan，中端机冲 60 FPS 的关键是批量合并、降低纹理采样与烘焙光照。文章给出 MultiMesh、SDF 遮罩、720p 渲染再放大等具体做法，并附中端安卓机各技术成本对照。移动端优化的重点从“特效”回到“带宽”。",
      "source": "Gurdeep Singh",
      "date": "2026-12-15",
      "url": "https://www.gurdeep.net/blog/optimizing-godot-43-rendering-for-mobile-60-fps",
      "image": "",
      "badge": "60 FPS",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Godot",
        "移动端",
        "渲染优化"
      ],
      "content": [
        {
          "title": "优化清单",
          "type": "list",
          "items": [
            "先开 Profiler 看 GPU/Draw 条，swap buffers 高即填充率受限、Draw 高即状态切换过多",
            "用 MultiMesh 合并 500 个四边形为一次 draw call；移动端 GPU 偏爱 ALU、忌依赖纹理读取",
            "实时 Light2D 带阴影耗 4–8ms，烘焙 LightmapGI 仅约 0.5ms"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "“最快的纹理采样是删掉的那次”——移动 GPU 的带宽比算力更稀缺。把特效思路换成预算思路，先减 draw call 和采样，再谈画质。"
        }
      ]
    },
    {
      "id": "in-playtika",
      "category": "industry",
      "subcategory": "裁员与 AI",
      "title": "Playtika 再裁 15% 约 400 人：CEO 直言 AI 正重塑团队结构",
      "summary": "移动游戏公司 Playtika 宣布年内第二轮裁员，规模约 15%、涉及约 400 个岗位。CEO Robert Antokol 把原因归于 AI 工具与智能体成熟后重塑了运营方式，团队正朝更小、更敏捷、更自主的方向演进。同期 Moon Active 也计划裁减 200 人，多家厂商把 AI 效率写进了人员调整的理由。AI 与就业的关系，正从争论变成财报口径。",
      "source": "18183（引 CalcalisTech / PocketGamer.biz）",
      "date": "2026-12-11",
      "url": "https://news.18183.com/yxxw/202612/9247173.html",
      "image": "",
      "badge": "裁员",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "Playtika",
        "AI 冲击",
        "行业裁员"
      ],
      "content": [
        {
          "title": "事件要点",
          "type": "list",
          "items": [
            "Playtika 年内第二轮裁员约 15%、约 400 人，涉及多条产品线",
            "CEO 称几乎每名员工每天用 AI，先进能力整合进工作流后团队转向小规模自主单元",
            "Moon Active 计划裁 200 人，全年裁员 365 人；有发行商高管称不用 AI 者 18 个月内或出局"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "“AI 让小团队如虎添翼”还是“AI 成为削减岗位的借口”，两种叙事同时存在；对开发者而言，把 AI 当作可验证的效率工具而非裁员替身，才是可迁移的职业能力。"
        }
      ]
    },
    {
      "id": "in-gamemaker",
      "category": "industry",
      "subcategory": "引擎公司动态",
      "title": "GameMaker 重组裁员：老牌引擎转向“更小核心团队”求生存",
      "summary": "跨平台引擎 GameMaker 宣布调整商业模式并裁撤未披露数量的员工，负责人 Russell Kay 称行业“严峻挑战”使公司必须重组以求可持续。此前 GameMaker 已转为 source-available 模式，并宣布次世代运行时 GMRT 明年商用免费。工具厂商的降本，会直接传导到独立开发生态。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-18",
      "url": "https://gamesindustry.biz/gamemaker-announces-layoffs-to-provide-a-more-sustainable-future-for-its-cross-platform-engine",
      "image": "https://assetsio.gnwcdn.com/capsule_616x353-(1).jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "裁员",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "GameMaker",
        "引擎",
        "重组"
      ],
      "content": [
        {
          "title": "事件要点",
          "type": "list",
          "items": [
            "多名员工在 LinkedIn 披露被裁，涵盖内容、软件工程、QA 与社区岗位",
            "Kay 表示将以更小核心团队继续做产品与社区协作",
            "GameMaker 今年采用 Godot 的 AI 贡献指南，限制 AI 生成文本、PR 与资产"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "引擎公司从“功能竞赛”回到“可持续商业模式”，意味着依赖单一引擎的团队要把迁移成本算进风险清单；source-available 与免费运行时是它留住生态的两张牌。"
        }
      ]
    },
    {
      "id": "in-quantic",
      "category": "industry",
      "subcategory": "工作室重组",
      "title": "《星球大战：日蚀》团队受 Quantic Dream 重组波及，约 100 人受影响",
      "summary": "法国工会 STJV 透露，Quantic Dream 对《星球大战：日蚀》与《Spellcasters Chronicles》团队重组，约 100 名员工受到影响，部分岗位被裁。工作室称《日蚀》仍在按计划开发并拥有全部所需资源。被网易收购的老牌叙事工作室，仍在为产品线收缩买单。",
      "source": "Hit Crit / GamesIndustry.biz",
      "date": "2026-12-19",
      "url": "https://www.hitcrit.com/industry-business/star-wars-eclipse-staff-cut-in-quantic-dream-restructuring-french-union-says-301020",
      "image": "https://skyline.hi-rise.media/images/2DkNwE2q77ZZ?v=1797739817",
      "badge": "重组",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Quantic Dream",
        "星球大战",
        "网易"
      ],
      "content": [
        {
          "title": "事件要点",
          "type": "list",
          "items": [
            "重组始于年初，《Spellcasters Chronicles》5 月关停、6 月停服后启动",
            "工会称约 100 人受影响，具体裁员与转岗比例未披露",
            "Quantic Dream 2022 年被网易收购，《日蚀》2021 年公布后鲜有更新"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "大型 IP 项目周期长、不确定性高，团队规模随管线调整收缩已是常态；对求职者而言，看项目里程碑与资金稳定性比看 IP 名气更实际。"
        }
      ]
    },
    {
      "id": "in-yearreview",
      "category": "industry",
      "subcategory": "行业观察",
      "title": "GamesIndustry 年度复盘：私募债务并购与消费者反 AI 正走向对撞",
      "summary": "GamesIndustry.biz 发布 2026 十大行业故事与十年展望，指出两股趋势将在未来十年持续碰撞：Anchorage 资本与海湾主权基金以高杠杆并购 EA、华纳（EA 交易留下约 200 亿美元债务），以及玩家对生成式 AI 的普遍抵触。资本押注的 AI 降本，恰好撞上受众拒绝机器生成内容。并购叙事与玩家情绪的矛盾，会成为明年行业主线。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-20",
      "url": "https://www.gamesindustry.biz/2026-drew-the-battle-lines-for-the-industrys-next-decade-year-in-review",
      "image": "https://assetsio.gnwcdn.com/Ea-versus-no-ai.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "年度观察",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 92,
      "tags": [
        "行业趋势",
        "EA",
        "生成式AI"
      ],
      "content": [
        {
          "title": "核心判断",
          "type": "list",
          "items": [
            "EA 550 亿美元杠杆收购、BioWare 关闭与约 400 个岗位流失，被视作私募 playbook 首次用在头部游戏公司",
            "投资者押注 AI 节省 7 亿美元年成本来偿债，但高端玩家愿为“人为意图”付费、持续抵制机器生成的美术与配音",
            "Skydance 收购华纳让 NetherRealm、Rocksteady 进入 800 亿美元债务体系"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把“AI 降本”写进并购模型，与让玩家接受 AI 内容，是两件事。做内容判断时，越靠近付费意愿的一端，越不能只算成本账。"
        }
      ]
    },
    {
      "id": "in-sgc",
      "category": "industry",
      "subcategory": "展会活动",
      "title": "星图游戏嘉年华上海收官：300 余款游戏，主舞台把制作人和技术赛搬上台",
      "summary": "2026 星图游戏嘉年华 12 月 18—20 日在上海西岸收官，汇聚 300 余款游戏。主舞台安排《太吾绘卷》《影之刃零》等制作人分享，围绕创作思路、独立开发与 AI 工具应用展开，并设 Boss Rush、挑战赛与科普桌游展。展会正从“看”转向“玩”，给独立团队更直接的试错场。",
      "source": "腾讯新闻",
      "date": "2026-12-20",
      "url": "https://news.qq.com/rain/a/20261220A0CE8700",
      "image": "",
      "badge": "展会",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "星图嘉年华",
        "独立游戏",
        "上海"
      ],
      "content": [
        {
          "title": "活动看点",
          "type": "list",
          "items": [
            "三天汇聚 300 余款游戏，涵盖国产动作、中小团队原创、桌游与高校创作",
            "制作人分享聚焦独立开发经验与 AI 工具在创作中的应用",
            "《影之刃零》开放实机试玩并办挑战赛，官方用玩家停留点定位设计问题"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "线下试玩对初创团队最有价值的是“观察玩家在哪一步停下”，这种一手反馈比问卷更真实；展会把创作者扶持延伸到原型阶段，方向值得延续。"
        }
      ]
    },
    {
      "id": "in-henan",
      "category": "industry",
      "subcategory": "国内厂商",
      "title": "《河洛群侠传2》暂停开发：33 年老工作室坦言品质未达预期",
      "summary": "拥有 33 年历史的河洛工作室宣布暂停《河洛群侠传2》开发，称当前品质短期内无法达到预期，与其勉强交付不如停下调整策略。公开演示显示新作为 3D 开放世界，保留回合制与经脉功法系统，并加入装备套装、生活技能检定等。GameLook 认为高成本开放世界叠加 AI 抬高差异化门槛，风险正在上升。",
      "source": "GameLook",
      "date": "2026-12-19",
      "url": "https://www.gamelook.com.cn/",
      "image": "",
      "badge": "国产研发",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "河洛工作室",
        "开放世界",
        "国产游戏"
      ],
      "content": [
        {
          "title": "事件要点",
          "type": "list",
          "items": [
            "河洛工作室称品质短期难达预期，暂停开发并调整策略",
            "新作原规划 3D 开放世界，保留回合制战斗、经脉与功法熟练度",
            "玩家建议转向更小体量、完成度更高的武侠 CRPG，发挥叙事与世界观优势"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当 AI 把内容生产门槛压低，差异化要求反而更高；中小团队硬磕 3D 沙盒的性价比在下降，收窄到叙事与系统深度可能是更稳的选择。"
        }
      ]
    },
    {
      "id": "ai-rattle",
      "category": "ai",
      "subcategory": "AI 编程工具",
      "title": "Anthropic 开源 Rattle：让 AI 写的代码一路证明到 x86 字节",
      "summary": "Anthropic 于 12 月 17 日开源类 Rust 的依赖类型语言 Rattle，目标是端到端验证通用程序直至目标处理器上的可执行文件字节，默认内存安全并支持大型系统功能证明。仓库含 Rattle 编译器、AnTT 证明助手与 x86 形式化模型三件套，官方明确标注为研究预览、未经安全审计。语言设计正从“适配人类”转向“适配模型生成与机器验证”。",
      "source": "GitHub: anthropics/rattle",
      "date": "2026-12-17",
      "url": "https://github.com/anthropics/rattle",
      "image": "https://opengraph.githubassets.com/1/anthropics/rattle",
      "badge": "研究预览",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 93,
      "tags": [
        "Anthropic",
        "形式化验证",
        "Rattle"
      ],
      "content": [
        {
          "title": "核心事实",
          "type": "list",
          "items": [
            "12 月 17 日开源，Apache-2.0，官方标注研究预览、不维护、未审计、不可用于生产",
            "三件套：Rattle 语言与自举编译器、AnTT 依赖类型证明助手、x86 处理器与 Linux 形式化模型",
            "目标为 Debug 构建比 Rust 快 10 倍、增量编辑到二进制低于 100ms，均为设计目标而非已达成绩"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "Rattle 把“验证而非生成”当成新瓶颈的答案：当 AI 一天能合并三万次变更，逐行 Code Review 失效，用数学契约约束代码才有规模化可能。当前仍是研究预览，别急着上生产，但方向值得跟进。"
        }
      ]
    },
    {
      "id": "ai-safeguards",
      "category": "ai",
      "subcategory": "AI 安全",
      "title": "Anthropic 给 Claude 划红线：下一代 Opus 将拒绝预训练研究",
      "summary": "Anthropic 负责任扩展负责人 Sam McCandlish 宣布，从下一代 Opus 起，Claude 将默认拒绝协助 LLM 预训练研究（数据、分词器、架构、优化器与扩展），被拒任务会回退到早期模型；同时公司已调整公开模型的训练方式，放缓其在 AI 研究上的提升速度。内部研究模型不受此限。罕见有实验室主动限制自家模型的用途。",
      "source": "Anthropic 官方博客",
      "date": "2026-12-18",
      "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research",
      "image": "https://assets.claude.com/52556007ea87e96dcefad45982e60bb9b8af69e3.jpg?rect=0%2C0%2C1200%2C630&w=1200&h=630&fit=crop",
      "badge": "安全策略",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 91,
      "tags": [
        "Anthropic",
        "AI 安全",
        "Opus"
      ],
      "content": [
        {
          "title": "公告要点",
          "type": "list",
          "items": [
            "下一代 Opus 拒绝预训练研究，覆盖所有模型规模、默认对所有用户生效",
            "日常编码、非 LLM 机器学习与多数强化学习不在限制范围",
            "内部研究模型豁免，公司还推迟自身下一轮大规模预训练至少六周"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把“算力倍增器”当作风险来管控，说明头部实验室开始主动为能力扩张设闸；对开发者而言，自动化流程里要固定模型版本，别把一次拒绝误判成提示词写错。"
        }
      ]
    },
    {
      "id": "ai-conjectures",
      "category": "ai",
      "subcategory": "AI 科研",
      "title": "Anthropic 推出 Claude Conjectures：开放数万条生物假设并设 1 亿美元资助",
      "summary": "Anthropic 发布 Claude Conjectures，把 Claude 在公开科学数据中检索到的数万条候选发现整理成开放目录，并提供最高 1 亿美元资助，供科学家验证最有前景的生物学假设。项目延续了“AI 做科研从答题走向提出假设”的思路，但结论仍需人类实验证实。AI 生成假设的规模，正在超过人类验证能力。",
      "source": "Anthropic 官方",
      "date": "2026-12-17",
      "url": "https://www.anthropic.com/conjectures",
      "image": "https://assets.claude.com/cf14c0d1a64956bd9e98ebce5e1789946ed4b72b.jpg",
      "badge": "科研",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Anthropic",
        "AI for Science",
        "生物假设"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "Claude 在公开科学数据中搜索出数万条候选发现，精选后开放成目录",
            "提供最高 1 亿美元资助供科学家实验验证",
            "定位为“候选假设”，不代表已证实的科学结论"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当模型能批量产出待验证假设，瓶颈就从“想不出”转为“验不过来”；把资金投向验证环节，比继续堆生成量更接近科学方法本身。"
        }
      ]
    },
    {
      "id": "ai-armstd",
      "category": "ai",
      "subcategory": "AI 硬件",
      "title": "Anthropic 联合 Arm 扩展 Model Hardware Standard，让智能体操作更多物理设备",
      "summary": "Anthropic 宣布与 Arm、HHMI Janelia 合作扩展 Model Hardware Standard，让 AI 智能体能通过统一标准操作更多物理设备。该标准把硬件能力抽象成模型可调用的接口，减少为每台设备单独写适配的重复工作。智能体从操作软件走向操作硬件，接口标准化是前提。",
      "source": "Anthropic 官方博客",
      "date": "2026-12-16",
      "url": "https://www.anthropic.com/news/model-hardware-standard-arm",
      "image": "https://assets.claude.com/d21ec8a92c5f5f5fe61cfaa1dde688b9598de4e4.jpg",
      "badge": "硬件标准",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Anthropic",
        "Arm",
        "智能体"
      ],
      "content": [
        {
          "title": "合作要点",
          "type": "list",
          "items": [
            "与 Arm、HHMI Janelia 共同扩展 Model Hardware Standard 的设备覆盖范围",
            "把硬件能力抽象为模型可调用接口，降低逐设备适配成本",
            "延续 Anthropic 10 月向 Agentic AI Foundation 捐赠 Agent Skills 的开放路线"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "智能体要真正落地到实验室与产线，缺的往往不是模型能力，而是统一的硬件接口；标准之争会是下一阶段 AI 基础设施的关键战场。"
        }
      ]
    },
    {
      "id": "ai-strata",
      "category": "ai",
      "subcategory": "本地推理",
      "title": "Niko1221/Strata 登上周榜：消费级显卡本地跑大型 MoE 模型",
      "summary": "本周 GitHub C++ 周榜涨幅居首的 Strata 是一个本地运行大型 MoE 模型的推理引擎，提供桌面应用与兼容 OpenAI/Anthropic 的本地接口，创建两个月已获约 6.7 万星。同类还有面向 Blackwell 的 basalt 与苹果芯片的 splash。本地推理正在把“大模型”变成可自托管的组件。",
      "source": "GitHub: Niko1221/Strata",
      "date": "2026-12-21",
      "url": "https://github.com/Niko1221/Strata",
      "image": "https://opengraph.githubassets.com/1/Niko1221/Strata",
      "badge": "周榜第一",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "本地推理",
        "MoE",
        "C++"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "面向消费级显卡本地运行大型 MoE 模型，兼容 OpenAI/Anthropic 接口",
            "提供桌面应用，创建约两个月收获 6.7 万星，居 C++ 周榜前列",
            "同期 basalt 面向 Blackwell、splash 面向苹果芯片，本地推理赛道集中爆发"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当 30B 级模型能塞进单卡或 32GB 内存，“按 token 付费”就不再是唯一选择；对数据处理敏感的小团队，本地推理是可被重新评估的一条路。"
        }
      ]
    },
    {
      "id": "ai-briefing",
      "category": "ai",
      "subcategory": "模型动态",
      "title": "一周 AI 速览：实时多模态模型集中上线， labs 开始给智能体踩刹车",
      "summary": "12 月 20 日多份 AI 周报梳理出同一主线：OpenAI GPT-Live-1.2、Thinking Machines Inkling Interaction 与 Google Gemini 系列把“边看边听边说”的实时交互推向主流，Meta 开源 30B 的 Muse Glimmer 1.5；与此同时 Anthropic 限制预训练研究、OpenAI 公布智能体决策监督率仅约五成。能力与监督的落差成为焦点。",
      "source": "The Latent Daily",
      "date": "2026-12-20",
      "url": "https://thelatentdaily.com/digests/weekly-recap-2026-w51",
      "image": "https://latentdailyimages.blob.core.windows.net/images/og/digests/weekly-recap-2026-w51.png",
      "badge": "周报",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "GPT-Live",
        "Gemini",
        "Muse Glimmer"
      ],
      "content": [
        {
          "title": "本周要点",
          "type": "list",
          "items": [
            "实时多模态：GPT-Live-1.2 加入全双工视频，Inkling Interaction 并行分支执行智能体任务",
            "开源侧：Meta Muse Glimmer 1.5 为 30B Apache-2.0 模型，单张消费卡可跑",
            "治理侧：Anthropic 限制预训练研究，OpenAI 自测研究者仅约 51% 能识别智能体关键决策"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "模型越来越会“边看边做”，而人类对其决策的可见度反而在下降；把可观测性与审计日志当成功能而不是附属品，是这一周给开发者的共同提醒。"
        }
      ]
    },
    {
      "id": "os-coldwave",
      "category": "opensource",
      "subcategory": "开源引擎",
      "title": "Coldwave Engine：2D/3D 全可重放引擎，把确定性做进核心",
      "summary": "Coldwave-Engine/coldwave 是一门免费的 2D/3D 游戏引擎，主打“每次运行都完全可重放”，支持 Rust、C#、Luau、WebGPU 与 MCP，12 月 18 日创建后一周内收获十余星并进入热榜。确定性重放在对战与回放场景价值极高，把它做成引擎一等公民的思路值得关注。",
      "source": "GitHub: Coldwave-Engine/coldwave",
      "date": "2026-12-18",
      "url": "https://github.com/Coldwave-Engine/coldwave",
      "image": "https://opengraph.githubassets.com/1/Coldwave-Engine/coldwave",
      "badge": "新项目",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "Coldwave",
        "确定性",
        "WebGPU"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "免费 2D/3D 引擎，核心特性是每次运行完全可重放",
            "支持 Rust/C#/Luau 脚本、WebGPU 渲染与 MCP 智能体接入",
            "12 月 18 日创建，一周内进入热榜"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把确定性做成底层约束，比事后补回放系统更彻底；做竞技或需要可复现 Bug 的项目，可留意这类“重放优先”的引擎设计。"
        }
      ]
    },
    {
      "id": "os-estella",
      "category": "opensource",
      "subcategory": "开源引擎",
      "title": "Estella：把可视化编辑器做成 MCP 服务器的 2D/3D 引擎",
      "summary": "esengine/estella 是一套覆盖 2D/3D 的游戏引擎：TypeScript SDK 加 C++/WebAssembly 核心，配可视化编辑器，单个项目可部署到网页、桌面、微信小游戏与可玩广告，也支持原生 Android/iOS。仓库截至 12 月 20 日约 1360 星，其编辑器本身就是 MCP 服务器。引擎把编辑器直接暴露给智能体，正在成为新项目的默认设计。",
      "source": "GitHub: esengine/estella",
      "date": "2026-12-20",
      "url": "https://github.com/esengine/estella",
      "image": "https://repository-images.githubusercontent.com/1141663444/0d06e5de-905c-450e-ac65-fd7912b0e48d",
      "badge": "1.36k★",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "2D/3D 引擎",
        "MCP",
        "跨平台"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "TypeScript SDK + C++/WebAssembly 核心，配可视化编辑器与资源管线",
            "单项目可导出网页、桌面、微信小游戏、可玩广告与原生移动平台",
            "编辑器本身即 MCP 服务器，Apache-2.0 许可、约 1360 星"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "“编辑器即 MCP 服务器”把智能体接入从外挂变成默认能力；选型时留意其可视化编辑器源码未开放、Spine 集成需自带许可，别只看引擎本体的宽松协议。"
        }
      ]
    },
    {
      "id": "os-basalt",
      "category": "opensource",
      "subcategory": "AI 工具",
      "title": "basalt 与 splash：本地推理引擎集中攻占 Blackwell 与苹果芯片",
      "summary": "本周 GitHub C++ 周榜中，jesdga95/basalt 面向 NVIDIA Blackwell GPU 做本地大模型推理，可把 MoE 专家权重放到系统内存并提供 OpenAI/Anthropic 接口；incoai/splash 则面向苹果芯片 Mac 本地运行模型。两者创建仅两个月，星标已达数千。本地推理的硬件适配正在细化到具体芯片代际。",
      "source": "GitHub: jesdga95/basalt",
      "date": "2026-12-21",
      "url": "https://github.com/jesdga95/basalt",
      "image": "https://opengraph.githubassets.com/1/jesdga95/basalt",
      "badge": "周榜",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "basalt",
        "Blackwell",
        "本地推理"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "basalt 面向 Blackwell，将 MoE 专家权重放到系统内存，兼容 OpenAI/Anthropic 接口",
            "splash 面向苹果芯片 Mac 本地运行模型，同样提供兼容接口供编程 Agent 调用",
            "两者创建约两个月，本周 C++ 周榜涨幅居前"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "推理引擎开始按芯片代际分化优化，说明“本地跑大模型”已从概念进入榨取硬件细节的阶段；选型时按自己的显卡/芯片看对应项目，比追通用方案更实际。"
        }
      ]
    },
    {
      "id": "os-gdevelop",
      "category": "opensource",
      "subcategory": "开源引擎",
      "title": "GDevelop 冲上 3 万星：无代码引擎把 2D/3D/多人一起做",
      "summary": "开源跨平台引擎 GDevelop 本周 GitHub 星标突破 3 万，主打无代码的事件驱动开发，支持 iOS、Android、桌面与 Web 的 2D、3D 和多人游戏，并引入 AI 辅助创作。它的增长说明“降低门槛”仍是庞大需求。无代码与 AI 生成结合，正在把游戏原型制作推给更广的人群。",
      "source": "GitHub: 4ian/GDevelop",
      "date": "2026-12-19",
      "url": "https://github.com/4ian/GDevelop",
      "image": "https://opengraph.githubassets.com/1/4ian/GDevelop",
      "badge": "30k★",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "GDevelop",
        "无代码",
        "跨平台"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "事件驱动的无代码开发，覆盖 2D/3D/多人游戏",
            "一键导出移动、桌面与 Web，提供预编译安装包",
            "引入 AI 辅助创作，GitHub 星标突破 3 万"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "无代码引擎把“能不能做”变成“想不想做”，但真正决定成品质量的仍是设计；用它快速验证玩法，比纠结工具高低更划算。"
        }
      ]
    },
    {
      "id": "os-babylon",
      "category": "opensource",
      "subcategory": "开源引擎",
      "title": "Babylon.js 稳居 Web 图形引擎前列，WebGPU 生态持续加码",
      "summary": "Babylon.js 是微软系的 JavaScript 3D 引擎，基于 WebGL/WebGPU/WebXR 与 glTF 构建，本周仍是 GitHub 游戏标签下星标最高的项目之一（约 2.67 万）。它对 WebGPU 的早期支持与完整工具链，使其成为浏览器 3D 的主流选择。Web 图形引擎的竞争格局，正在 WebGPU 上重新洗牌。",
      "source": "GitHub: BabylonJS/Babylon.js",
      "date": "2026-12-18",
      "url": "https://github.com/babylonjs/Babylon.js",
      "image": "https://opengraph.githubassets.com/1/babylonjs/Babylon.js",
      "badge": "26.7k★",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "Babylon.js",
        "WebGPU",
        "3D 引擎"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "基于 WebGL/WebGPU/WebXR 与 glTF 的 Web 3D 渲染引擎",
            "提供 Inspector、Node Material 等完整工具链，社区资产丰富",
            "本周仍居 GitHub 游戏标签星标前列"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "浏览器 3D 要吃到 WebGPU 的性能红利，引擎层的抽象是关键；Babylon.js 与 Three.js 的双雄格局，对做 Web 项目的团队是好事。"
        }
      ]
    },
    {
      "id": "os-opend2k",
      "category": "opensource",
      "subcategory": "开源引擎",
      "title": "OpenD2K：用 C++20 与 SDL3 原生重建《沙丘2000》，支持 3D 模式与跨平台",
      "summary": "OpenD2K 是《沙丘2000》（1998）的原生开源重建，用 C++20 与 SDL3 逆向重写原版可执行文件逻辑，GPL-3.0 许可，0.0.7 版 12 月 19 日发布，覆盖 Windows、macOS、Linux、Android 与 iOS。它提供原版像素、增强 2D 与可旋转倾斜的 3D 三档画面，支持 DirectX 12、Vulkan、Metal 与 HDR。老游戏重建正在成为引擎工程的练兵场。",
      "source": "GitHub: OpenD2K/opend2k",
      "date": "2026-12-19",
      "url": "https://github.com/OpenD2K/opend2k",
      "image": "https://opengraph.githubassets.com/2954370d9ffa58cc8d5d6729e466bb09c21add74989c424256bc9103f6d88551/OpenD2K/opend2k",
      "badge": "GPL-3.0",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "逆向工程",
        "SDL3",
        "跨平台"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "C++20 + SDL3 逆向重建原版任务、经济、战斗与随机数行为，需自备游戏数据",
            "原版 / 增强 2D / 3D 三档画面，支持 DX12、Vulkan、Metal 与 HDR、昼夜循环",
            "12 月 19 日发布 0.0.7 版，覆盖桌面与移动五大平台"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "逆向重建老游戏是练引擎功底的好题目：既要复刻原始数值行为，又要重做渲染与平台适配；读它的实现比看通用教程更能理解“可复现玩法”的工程约束。"
        }
      ]
    },
    {
      "id": "tu-shader-weathering",
      "category": "tutorials",
      "subcategory": "着色器实战",
      "title": "Godot 做旧 Shader：零新增贴图给 3D 场景去塑料感",
      "summary": "一篇 Godot 中文实战讲解如何用程序化 Shader 给 3D 场景统一做旧：只用两三次轻量 2D 值噪声、零额外贴图采样，就能叠加木纹、墙角青苔并降饱和；关键技巧是先把世界坐标对质数取余，规避手机 mediump 精度导致的噪声马赛克。它对 MultiMeshInstance3D 同样适用。省贴图的同时也省了显存与带宽。",
      "source": "Terry L",
      "date": "2026-12-18",
      "url": "https://terryl.in/zh-tw/blog/godot-shader-weathering",
      "image": "",
      "badge": "Shader",
      "badgeType": "tutorials",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "Godot",
        "Shader",
        "移动端"
      ],
      "content": [
        {
          "title": "实战要点",
          "type": "list",
          "items": [
            "递归遍历 MeshInstance3D，把 StandardMaterial3D 转 ShaderMaterial 并跳过发光/半透明材质",
            "世界坐标先对质数取余再进噪声，避免 mediump 精度流失造成的马赛克",
            "两次轻量值噪声即可统一色温、降饱和、叠木纹与青苔，0 额外采样"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "程序化做旧的价值不止省美术工时：新增道具能一行代码融入世界观，且比多挂两张 2K 污渍图更省显存。做统一风格的项目，这套思路可复用。"
        }
      ]
    },
    {
      "id": "tu-shader-compile",
      "category": "tutorials",
      "subcategory": "图形基础",
      "title": "着色器编译为什么导致卡顿：从源码到 GPU 指令的一次讲清",
      "summary": "一篇图形基础长文解释着色器编译的来龙去脉：现代 3D 游戏会用成千上万个着色器，PC 端因硬件/驱动组合太多无法全部预编译，只能在加载或运行时编译，于是出现主菜单久等与游戏中卡顿。主机因硬件固定多为预编译。理解编译时机，才能对症优化首帧体验。",
      "source": "VoiceOfFuture / gamefyra",
      "date": "2026-12-16",
      "url": "https://gamefyra.com/detail/21267.html",
      "image": "",
      "badge": "图形基础",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 84,
      "tags": [
        "Shader",
        "编译",
        "卡顿"
      ],
      "content": [
        {
          "title": "核心概念",
          "type": "list",
          "items": [
            "着色器按顶点、几何、像素、计算等分类，现代游戏单帧会用数千个",
            "PC 端组合爆炸导致无法全预编译，加载/关卡切换时编译造成等待与卡顿",
            "主机硬件固定可预编译，PC 需靠变体裁剪、预编译缓存等手段缓解"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "面对首帧卡顿，先分清是“编译”还是“IO/上传”问题；对着色器变体做收敛和预热，通常比盲目降画质更有效。"
        }
      ]
    },
    {
      "id": "tu-unityshader",
      "category": "tutorials",
      "subcategory": "着色器入门",
      "title": "Unity Shader 入门：从画笔隐喻到 URP/HDRP 工程实践",
      "summary": "一篇中文长文系统讲解 Unity Shader 原理，涵盖 ShaderLab 与 HLSL 协作、顶点/片元着色器、URP/HDRP 管线适配、移动端性能优化与跨平台兼容，并用“心跳频率动态脉动 UI 遮罩”等例子说明为何Shader 在性能与表现力上不可替代。它是零基础到工程落地的结构化学路径。",
      "source": "CSDN 博客",
      "date": "2026-12-17",
      "url": "https://blog.csdn.net/weixin_32382335/article/details/172589868",
      "image": "",
      "badge": "入门",
      "badgeType": "tutorials",
      "readTime": 7,
      "hotScore": 83,
      "tags": [
        "Unity",
        "Shader",
        "URP"
      ],
      "content": [
        {
          "title": "内容结构",
          "type": "list",
          "items": [
            "ShaderLab 与 HLSL 分工、顶点/片元着色器核心应用",
            "URP/HDRP 适配策略与移动端性能优化方法",
            "含顶点位移、Lambert/Blinn-Phong 光照、法线贴图等可复用避坑清单"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "用“序列帧贴图在低端机卡成 PPT、Shader 实时算正弦波却稳如老狗”对照，能把性能直觉讲清楚；学 Shader 建议从具体效果倒推原理。"
        }
      ]
    },
    {
      "id": "tu-webgl-flow",
      "category": "tutorials",
      "subcategory": "性能优化",
      "title": "Unity WebGL 流光 Shader 与堆增长：两个真实项目的性能复盘",
      "summary": "除 Ochrebound 的 WebGL 优化复盘外，另一篇中文实战拆解流光效果 Shader 的数学模型：用 UV 剪切、frac 取模与 smoothstep 软边就能做可循环的条带，并封装成材质面板可调参数。两篇合看，一条讲美术效果、一条讲底层性能。把效果与开销一起算，才是完整的工程能力。",
      "source": "CSDN 博客",
      "date": "2026-12-17",
      "url": "https://blog.csdn.net/weixin_29000991/article/details/172607271",
      "image": "",
      "badge": "Shader",
      "badgeType": "tutorials",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "Unity",
        "WebGL",
        "流光"
      ],
      "content": [
        {
          "title": "技术要点",
          "type": "list",
          "items": [
            "把 UV 沿方向剪切、减时间取 frac 得到循环坐标，_FlowGap 控制条带密度",
            "用 smoothstep 做软边，遮罩塞进 Shader 可贴合任意轮廓",
            "同一套代码改参数即可变双向对流、呼吸闪动或跑马灯"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "流光这类高频 UI 效果用 Shader 零内存开销、GPU 并行计算，比序列帧省加载与包体；但也要注意 WebGL 端的分配，别让效果变成堆增长源头。"
        }
      ]
    },
    {
      "id": "tu-webgpu-pipeline",
      "category": "tutorials",
      "subcategory": "常青资源",
      "title": "WebGPU 渲染管线：从着色器模块到绘制调用的系统入口",
      "summary": "WebGPU 学习站的“渲染管线”章节把 GPU 如何把顶点变成像素拆成可运行的步骤：WGSL 源码先编译为 GPUShaderModule，再用 createRenderPipeline 绑定顶点与片元入口、图元拓扑和纹理格式，最后在绘制时绑定管线。它还特别提醒编译错误不会抛异常，要读 getCompilationInfo 才能拿到。把这条主线打通，WebGPU 的其余概念才有落点。",
      "source": "WebGPU 学习网站",
      "date": "2026-12-18",
      "url": "https://www.webgpu.net/guides/render-pipeline",
      "image": "https://www.webgpu.net/og.png",
      "badge": "常青",
      "badgeType": "tutorials",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "WebGPU",
        "WGSL",
        "渲染管线"
      ],
      "content": [
        {
          "title": "内容范围",
          "type": "list",
          "items": [
            "WGSL 编译为 GPUShaderModule，用 getCompilationInfo 捕获编译错误而非等待抛异常",
            "顶点与片元可放同一模块、用不同 entryPoint，layout:auto 由 @group/@binding 自动生成布局",
            "createRenderPipeline 指定 topology 与 target 格式，绘制时只绑定管线再 draw"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "WebGPU 把过去隐式发生的驱动行为显式暴露给开发者；按这条管线顺序学习，比零散看 API 文档更容易建立完整心智模型。"
        }
      ]
    },
    {
      "id": "ga-selbstversorger",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《Homestead – Old Ways》抢先体验：把 25 年农场经营做成可重放的人生模拟",
      "summary": "单人开发者 Andreas Amon 的叙事农场游戏《Selbstversorger》（Homestead – Old Ways）12 月 19 日进入抢先体验，用真实天气、干草、地窖与村民关系驱动上奥地利山区的自给生活。前五年已完整可玩，开发者设计“人走了农场还在”的长期循环。把系统模拟做进叙事，是独立游戏常见的以小博大打法。",
      "source": "Steam",
      "date": "2026-12-19",
      "url": "https://store.steampowered.com/app/5442120/Selbstversorger/",
      "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5442120/bca4a00f54203781b0dfbc791bec19f21d9d33f7/capsule_616x353.jpg?t=1797741441",
      "badge": "抢先体验",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "农场模拟",
        "叙事",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 19 日抢先体验，前五年内容完整，含四个岔路与村庄节庆",
            "以真实天气、干草收储、地窖与村民关系驱动自给生活",
            "完整版覆盖 25 年，第 6 年起电力、种子等逐步消失，考验生存规划"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "“先做完前五年、用玩家反馈校准难度”是抢先体验的稳妥用法；把一个长周期系统切成可验证的阶段，比一次性铺开 25 年更可控。"
        }
      ]
    },
    {
      "id": "ga-machi",
      "category": "games",
      "subcategory": "玩法设计",
      "title": "《待命特工：Machi》：全程用语音指挥 AI 同伴的谍战解谜",
      "summary": "trefun soft 的《Awaiting Orders: Machi》12 月 19 日发售，玩家不直接操控角色，而是用麦克风对新手 AI 特工 Machi 下达 18 项任务指令：拆弹、潜入、说服等。Machi 会听错、慌张、在同义词上较真，但不可逆操作前总会确认。把“语音”从交互噱头做成核心玩法，值得设计者拆解。",
      "source": "Steam",
      "date": "2026-12-19",
      "url": "https://store.steampowered.com/app/5289010/",
      "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5289010/5e8a3252af6e45126722c2e0236c1792877e6705/capsule_616x353.jpg?t=1797648126",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "语音交互",
        "谍战",
        "AI 同伴"
      ],
      "content": [
        {
          "title": "玩法要点",
          "type": "list",
          "items": [
            "玩家只看监控与手册，用语音指挥 Machi 观察、拆弹与潜入",
            "Machi 会误听、慌张，但剪线等不可逆动作前必先确认",
            "18 个任务围绕音量与措辞设计，通关解锁 14 个硬核任务"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把 AI 的“不完美”设计成角色性格而非 Bug，是让语音交互有温度的关键；这种“给指令—看反馈—再修正”的循环，天然适合教学类玩法。"
        }
      ]
    },
    {
      "id": "ga-coffee",
      "category": "games",
      "subcategory": "抢先体验",
      "title": "《The Price of Coffee》：像素 Roguelike 把“咖啡涨价”做成拳打老板的玩笑",
      "summary": "Limbopunk Studio 的《The Price of Coffee》12 月进入抢先体验，玩家扮演一位手臂粗壮的奶奶，认定黑帮与廉价咖啡factory 抬价，用拳头和偷来的武器闯过像素地牢。首发开放三层中的两层，计划约两个月后补齐升级、一两个 Boss、音乐、成就与结局。把日常吐槽做成动作循环，是低成本独游的取巧写法。",
      "source": "Steam",
      "date": "2026-12-20",
      "url": "https://store.steampowered.com/app/5630450/The_Price_of_Coffee/",
      "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5630450/8ff9d90129ad1ad9244725d2f24279a021208355/capsule_616x353.jpg?t=1797448437",
      "badge": "抢先体验",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "像素 Roguelike",
        "动作",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "像素动作 Roguelike，奶奶用拳击与偷来的武器对抗咖啡黑帮",
            "抢先体验开放三层中两层，含多种敌人、武器与升级",
            "计划 EA 约两个月，补齐升级、1–2 个 Boss、音乐、成就与正式结局"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把一个生活化槽点做成可重复的战斗循环，再明确写出 EA 两个月的边界与交付清单，是小团队管理玩家预期的务实做法。"
        }
      ]
    },
    {
      "id": "ga-severed",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《The Severed》：三人小队卡牌构筑 Roguelite，把连招做成全屏终结技",
      "summary": "Sinonome Studio 的《The Severed》12 月 19 日发售，是一款剧情驱动的卡牌构筑 Roguelite，玩家组建三人英雄小队、串接卡牌并在战场触发全屏终结演出。首发价 1.99 美元。用小体量做出“构筑 + 连招 + 终结技”的完整反馈链，是低价独游的典型打法。",
      "source": "WhatALaunch",
      "date": "2026-12-19",
      "url": "https://whatalaunch.com/game/the-severed",
      "image": "https://whatalaunch.com/api/og/game/the-severed?v=2",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 80,
      "tags": [
        "卡牌构筑",
        "Roguelite",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "剧情驱动的卡牌构筑 Roguelite，三人小队串接卡牌",
            "战斗触发全屏终结技演出，强化连招反馈",
            "12 月 19 日发售，首发价 1.99 美元"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "低价独游要想留住玩家，得在“每一次决策都有反馈”上做足；把终结演出当作连招奖励，是成本可控的正反馈设计。"
        }
      ]
    },
    {
      "id": "ga-heavens",
      "category": "games",
      "subcategory": "玩法设计",
      "title": "《修天》：把宗门经营、轮回传承与活江湖塞进一款国产独游",
      "summary": "N3XUS LABS 的《修天》（Cultivate the Heavens）12 月 19 日 Steam 上线，玩法是宗门经营模拟：招募 69 名各有道途与恩怨的弟子、升级 13 座建筑、经营洞府并与其他宗门结盟或开战。死亡即轮回，每世留下功绩。官方承诺后续更新免费、不出付费变强内容。",
      "source": "玩匠",
      "date": "2026-12-19",
      "url": "https://www.16p.com/1967234.html",
      "image": "",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "宗门经营",
        "轮回",
        "国产独游"
      ],
      "content": [
        {
          "title": "玩法要点",
          "type": "list",
          "items": [
            "从 69 名弟子中招募，各有道途、灵根、怪癖与恩怨，分派差事与升级建筑",
            "洞府种灵草、炼丹、锻装、孵灵兽，弟子可互相灌注烙印决定职业路线",
            "五个敌对宗门同步成长，死亡轮回保留功绩，承诺无付费变强"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把“灌注决定职业”做成不可复制的宗门差异，是系统设计上的巧思；用轮回承载长线成长，也让单局失败不至于清零。"
        }
      ]
    },
    {
      "id": "ga-zeropoint",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《Zero Point》：科幻生存建造把采集、基地与队友救援拧成一条主线",
      "summary": "Bloomery 的《Zero Point》计划 12 月在 Steam 开启抢先体验，玩家在陌生星球采矿、取水、种田，用资源制作装备、扩建基地，并在入夜前布好防线，同时带领三位受困好友寻找回家之路。它是单人科幻生存建造冒险，支持简体中文与离线游玩，开发者预计抢先体验至少持续一年。把生存循环绑进一条救援叙事，能给沙盒玩法补上目标感。",
      "source": "Steam",
      "date": "2026-12-20",
      "url": "https://store.steampowered.com/app/4496220/Zero_Point/",
      "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4496220/1a24d09b771daf5c60f227b21e83b96dc8f914c3/capsule_616x353.jpg?t=1797664376",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "生存建造",
        "科幻",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "在陌生星球采矿、汲取泉水、栽培作物，制作装备并扩建基地",
            "入夜前部署炮塔与陷阱，带领三位受困好友寻找回家方法",
            "单人科幻生存建造，支持简体中文与离线游玩，EA 预计至少一年"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "生存建造最怕目标漂移；用“带三位队友回家”把采集与防线串成主线，让重复的日常循环有了推进感，值得叙事设计借鉴。"
        }
      ]
    },
    {
      "id": "co-playcanvas",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "PlayCanvas × Minit Jam 今日截止：主题“Twist and Change”，奖金 1000 美元",
      "summary": "首届 PlayCanvas × Minit Game Jam 以“Twist and Change”为题，要求做一个不断改变规则的单一机制 HTML5 小游戏，作品提交于 12 月 21 日截止，玩家投票持续至 2027 年 1 月 4 日，1 月 7 日公布结果，奖池 1000 美元。赛事鼓励竖屏、手机端体验，适合短周期练手。",
      "source": "PlayCanvas 官方论坛",
      "date": "2026-12-21",
      "url": "https://forum.playcanvas.com/t/the-playcanvas-minit-jam-is-on/42983",
      "image": "https://forum-files-playcanvas-com.s3.dualstack.eu-west-1.amazonaws.com/optimized/3X/7/1/718c1645997e78e331a8ae46ca3eff115b903339_2_1024x1024.jpeg",
      "badge": "Jam",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "PlayCanvas",
        "Game Jam",
        "HTML5"
      ],
      "content": [
        {
          "title": "赛事信息",
          "type": "list",
          "items": [
            "主题 Twist and Change：围绕一个机制持续改变游戏规则",
            "提交截止 2026-12-21，投票至 2027-01-04，1 月 7 日公布结果",
            "奖池 1000 美元，设最佳游戏与五个玩家投票奖项"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "竖屏、单手、滑动切换的手机场景，逼着开发者在几秒内讲清玩法；用这种强约束练“一眼可懂”的设计，比自由发挥更能长功力。"
        }
      ]
    },
    {
      "id": "co-flowjam",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "Winter Flowjam 2027 定档 12/28—1/11，面向新手的两周创作赛",
      "summary": "Flowlab 社区公布 Winter Flowjam 2027：12 月 28 日开题、1 月 11 日截止，参赛者用 Flowlab 引擎在两周内完成一款游戏，主题开赛当天揭晓，前三名可获 100/50/25 美元 Steam 礼品卡。这是该社区第 15 届 Jam，定位新手友好、无引擎门槛。零基础同学可用它完成第一个完整作品。",
      "source": "Flowlab 社区",
      "date": "2026-12-20",
      "url": "https://community.flowlab.io/t/winter-flowjam-2027-win-a-steam-gift-card/47983/11",
      "image": "https://community.flowlab.io/uploads/default/original/3X/e/5/e58ca42ee7ef36172f4c7db009c6ea1b1c5532f1.png",
      "badge": "Jam",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 82,
      "tags": [
        "Flowjam",
        "Flowlab",
        "新手友好"
      ],
      "content": [
        {
          "title": "赛事信息",
          "type": "list",
          "items": [
            "2026-12-28 开题、2027-01-11 截止，主题开赛当天公布",
            "使用 Flowlab 引擎，浏览器 HTML 分享即可提交，免费账号可参加",
            "前三名获 100/50/25 美元 Steam 礼品卡"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "两周一个完整作品，对新手是最有效的训练闭环；把“做完”排在“做好”前面，先积累可展示的作品集。"
        }
      ]
    },
    {
      "id": "co-defold-gamemaker",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "Defold 与 GameMaker 联手办 1 月 Jam：两个引擎社区同台",
      "summary": "Defold 基金会 12 月 18 日宣布与 GameMaker 联合举办 Game Jam，1 月 18 日 12:00 GMT 开题、1 月 31 日 22:59 GMT 截止，随后一周社区投票。作品须用两款引擎之一制作并符合主题，规则明确禁止用生成式 AI 制作游戏内美术与音频。两个引擎各评出十名获奖者。这是对比两套引擎工作流的现成实验场。",
      "source": "Top Indie Finder",
      "date": "2026-12-20",
      "url": "https://topindiegamesfinder.com/news/2026-12-20-defold-gamemaker-jam-january-2027",
      "image": "https://topindiegamesfinder.com/assets/news-social/2026-12-20-defold-jam.jpg",
      "badge": "Jam",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "Defold",
        "GameMaker",
        "Game Jam"
      ],
      "content": [
        {
          "title": "赛事信息",
          "type": "list",
          "items": [
            "2027-01-18 开题、01-31 截止，itch.io 举办，主题开题时公布",
            "允许个人或团队、可多次提交，优先浏览器版本，禁用生成式 AI 制作美术/音频",
            "两个引擎各评十位获奖者，GameMaker 送专业授权、Defold 送 Steam 礼品卡"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "用同一个主题分别试两套引擎，能在可控成本下比较“改一个功能要多久、导出能不能跑在别人机器上”；这种一手体感比看评测更能指导选型。"
        }
      ]
    },
    {
      "id": "co-duoyi-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "多益网络 2027 届冬季补录开启：客户端与引擎岗主打图形学基础",
      "summary": "多益网络 2027 届校园招聘冬季补录已开启，投递截止 2027 年 1 月 3 日，面向 2026 年 8 月至 2027 年 7 月毕业生。岗位含游戏客户端、服务端、游戏引擎开发、AI 应用与算法等，客户端岗明确看重商业引擎熟悉度、图形学理论与渲染实践。程序类年薪约 15.5—30 万。想做引擎的同学可把这次补录当成窗口。",
      "source": "中国科学技术大学就业信息网",
      "date": "2026-12-15",
      "url": "https://job.ustc.edu.cn/Internship/list.aspx?itemid=323609",
      "image": "",
      "badge": "招聘·校招",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "多益网络",
        "27届校招",
        "引擎岗"
      ],
      "content": [
        {
          "title": "招聘要点",
          "type": "list",
          "items": [
            "冬季补录至 2027-01-03，面向 2027 届应届毕业生",
            "程序类含游戏客户端/服务端、引擎开发、AI 应用与算法，工作地点广州/武汉/杭州等",
            "客户端岗加分项为图形学理论、渲染实践与移动端开发经验"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "引擎岗把图形学与渲染实践写进加分项，说明校招考察正在从“会调 API”转向“懂底层原理”；准备时用一个能讲清架构的渲染项目，比背题更有效。"
        }
      ]
    }
  ]
};
