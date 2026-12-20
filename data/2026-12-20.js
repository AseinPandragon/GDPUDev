window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-20",
    "weekday": "星期日",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-20 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Xbox 为 Arkane 找到未具名买家，《漫威刀锋战士》得以完成并首发入库 Game Pass",
      "Unity 6000.7.1f1 与 7.0.0b1 同日推进；UE 5.9 开放下载，把智能体接进编辑器工具层",
      "OpenAI GPT-Live-1.2 加入全双工视频；Meta 开源 30B 的 Muse Glimmer 1.5，单卡可跑",
      "Steam 第 51 周上架 1161 款同比涨 178%；GGJ 2027 报名开启、Epic 再度冠名",
      "深蓝互动与莉莉丝放出 27 届引擎/渲染岗，游戏产业年会发布年度报告"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 正式版开放下载，Unreal MCP 自动随编辑器启动",
        "badge": "v5.9",
        "color": "#2563eb"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6000.7.1f1 与 7.0.0b1 双线推进，6.7 为主推 LTS",
        "badge": "v6.7 LTS",
        "color": "#0891b2"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 稳定版支持无窗口校验与导出，MCP 插件社区先行",
        "badge": "v4.8",
        "color": "#7c3aed"
      },
      {
        "name": "AI 工具",
        "type": "工具链",
        "status": "GPT-Live-1.2 全双工视频、Muse Glimmer 1.5 开源本地可跑",
        "badge": "HOT",
        "color": "#059669"
      }
    ]
  },
  "hero": {
    "id": "hero-arkane-buyer",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "头条观察",
    "title": "Arkane 六个月找买家：一次收购谈判，照见大厂\"卖studio 保项目\"的新逻辑",
    "summary": "Xbox 在与法国工会磋商四个月后，为里昂工作室 Arkane 找到未具名买家，使《漫威刀锋战士》得以完成并首发入库 Game Pass。此前育碧收购意向据报不再推进，工会批评 19 个月招聘冻结造成延误，反被当作剥离理由。这场持续半年的博弈，把\"保项目还是保团队\"的取舍摆到台前，对开发者判断雇主稳定性有直接参考价值。",
    "image": "https://assetsio.gnwcdn.com/arkane-logo.jpg?width=1200&height=630&fit=crop&enable=upscale",
    "source": "GamesIndustry.biz",
    "date": "2026-12-19",
    "url": "https://www.gamesindustry.biz/xbox-reportedly-finds-buyer-for-arkane-studios-following-consultation-period",
    "readTime": 7,
    "hotScore": 96,
    "tags": [
      "Xbox",
      "Arkane",
      "工作室剥离"
    ],
    "content": [
      {
        "title": "事件要点",
        "type": "list",
        "items": [
          "磋商始于 2026 年 7 月，10 月延长一个月寻找买家，原定 11 月 13 日结束",
          "买家未具名；育碧收购意向据报\"不太可能继续\"，微软也曾考虑管理层收购",
          "属 Xbox 7 月重组一部分，该轮裁员约 3200 人、涉及 20% 组织，五家内部工作室被剥离"
        ]
      },
      {
        "title": "观察判断",
        "type": "text",
        "text": "当\"找到买家\"成为让一款游戏活下去的前提，工作室的归属就不再只是资本新闻，而是项目能否完成的现实条件。对开发者来说，评估一份工作的稳定性，除了看项目本身，还得看母公司在收缩周期里把它放在哪一类资产清单上。"
      }
    ]
  },
  "items": [
    {
      "id": "en-unity671",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 6000.7.1f1 落地：2D 光照采样节点与 UPM 离线导出补位",
      "summary": "Unity 12 月 17 日发布 6000.7.1f1，为 Shader Graph 增加屏幕位置采样 2D 光照纹理节点，支持单通道实例化 XR；Package Manager 允许闭网环境导出无签名 UPM 包，并修复大量 2D 光照与 Tilemap 崩溃。",
      "source": "Unity 官方发布说明",
      "date": "2026-12-17",
      "url": "https://unity.com/releases/editor/whats-new/6000.7.1",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/b9385c095d1c8c58f48fc7d4fc8ae257395169c8-266x98.png",
      "badge": "6000.7.1f1",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Unity",
        "6.7 LTS",
        "Shader Graph"
      ],
      "content": [
        {
          "title": "本次更新要点",
          "type": "list",
          "items": [
            "新增 Sample Light Texture 节点，按屏幕位置采样 2D 光纹理，兼容单通道实例化 XR",
            "Package Manager 支持离线网络导出无签名 UPM 包",
            "修复 Sprite 切换法线贴图残留、Tilemap 非法碰撞体撤销崩溃等问题"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "LTS 分支把 XR 与离线出包这类工程细节持续打磨，说明引擎竞争已进入\"稳定交付\"阶段；团队选型时 Patch 密度比新特性数量更值得盯。"
        }
      ]
    },
    {
      "id": "en-unity7b1",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 7.0.0b1 公测：2339 条修复揭示新引擎重构规模",
      "summary": "Unity 7000.0.0b1 于 12 月 14 日进入 Beta，一次性列出 2339 条发布说明，覆盖 DX12 纹理释放、AnimationClip 采样崩溃、Tilemap 方向矩阵校验等底层修复，升级风险指标高于历史 Beta 均值。",
      "source": "Unity Releases",
      "date": "2026-12-14",
      "url": "https://unityreleases.com/releases/7000.0.0b1",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "badge": "7000.0.0b1 Beta",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Unity 7",
        "Beta",
        "DX12"
      ],
      "content": [
        {
          "title": "Beta 版关键点",
          "type": "list",
          "items": [
            "2339 条发布说明，修复量在 Beta 样本中处于高位",
            "DX12 修复 CreateExternalTexture 释放时的 use-after-free",
            "Tilemap 自定义方向矩阵非 TRS 时不再导致编辑器卡死"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "2339 条修复既是重构力度的证明，也是\"别急着上生产\"的提醒；建议个人项目先用 LTS，把 Unity 7 放在实验分支跑兼容性。"
        }
      ]
    },
    {
      "id": "en-ue59forum",
      "category": "engine",
      "subcategory": "引擎动态",
      "title": "UE 5.9 正式开放下载：智能体接进编辑器工具层",
      "summary": "Epic 12 月 11 日放出虚幻引擎 5.9，Unreal MCP 随编辑器自动启动并保持会话，Python API 扩展到音频、物理、Niagara、PCG 等环节；GaiA 插件引入 NVIDIA Kimodo 作为首个姿态生成器，Web 导出以实验特性回归。",
      "source": "Epic 开发者社区",
      "date": "2026-12-11",
      "url": "https://d1ap1mz92jnks1.cloudfront.net/t/unreal-engine-5-9-released/2880274",
      "image": "https://d3kjluh73b9h9o.cloudfront.net/optimized/4X/a/e/3/ae37f2d30084deded48e3ab36c5f95f188b8d7d5_2_1024x128.jpeg",
      "badge": "UE 5.9",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "Unreal Engine",
        "AI 工作流",
        "WebGPU"
      ],
      "content": [
        {
          "title": "5.9 核心变化",
          "type": "list",
          "items": [
            "Unreal Assistant 直连 Claude Code、Codex、Cursor、OpenCode",
            "GaiA 插件用文本提示或样条驱动 Sequencer 动画生成",
            "Web 导出基于 WebAssembly+WebGPU，需源码构建与 C++ 项目"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把智能体接进工具层而非加聊天窗口，是引擎交互范式的一次转向；但 iPhone 旧版 WebGPU 已知黑 UI 的坑，也提醒跨平台导出仍是实验阶段。"
        }
      ]
    },
    {
      "id": "en-ue6ga",
      "category": "engine",
      "subcategory": "引擎动态",
      "title": "UE 6 画面首曝与 6.7 LTS 路线：年末引擎叙事转向\"平台化\"",
      "summary": "年末盘点显示 Epic 已首曝虚幻引擎 6 画面，Unity 以 6.7 LTS 为主推稳定线、Unity 7 承接新特性；引擎厂商把网页、AI 与多端发布打包成平台能力，而非单一渲染版本迭代。",
      "source": "Unity Releases / 行业盘点",
      "date": "2026-12-17",
      "url": "https://unityreleases.com/",
      "image": "https://latent.tokyo/media/5b655a08-89c5-493c-b538-a2c21a7b9feb.png",
      "badge": "引擎路线",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "UE6",
        "Unity 6.7",
        "LTS"
      ],
      "content": [
        {
          "title": "年末引擎格局",
          "type": "list",
          "items": [
            "Unity 6.7 LTS 支持到 2028 年，主打实时 URP 光照与新 2D 物理",
            "Unity 7 系列以 CoreCLR、新图形样本为卖点",
            "Epic 以 UE 5.9 的实验性 Web 导出为 UE6 铺垫"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当三大引擎都把\"发布到多端\"写进主线，开发者真正要学的不再是某个 API，而是跨平台的构建与资产管理流程。"
        }
      ]
    },
    {
      "id": "en-godot48mcp",
      "category": "engine",
      "subcategory": "工具链",
      "title": "Godot 4.8 稳定版配 MCP 插件：AI 编辑场景进入可用期",
      "summary": "Godot 4.8 稳定版 12 月 10 日发布，内置 GDScript 语法检查与无窗口导出命令；开发者社区同期对比 Godot AI v4.6.2 与 Godai v0.5.0 两款 MIT 许可 MCP 插件，可让 Claude Code、Codex 直接创建场景与脚本。",
      "source": "LATENT",
      "date": "2026-12-17",
      "url": "https://latent.tokyo/en/articles/2026-12-17-ai-game-development-unity-unreal-godot",
      "image": "https://latent.tokyo/media/5b655a08-89c5-493c-b538-a2c21a7b9feb.png",
      "badge": "Godot 4.8",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Godot",
        "MCP",
        "GDScript"
      ],
      "content": [
        {
          "title": "4.8 与 MCP 要点",
          "type": "list",
          "items": [
            "--headless --check-only 可在无窗口下校验 GDScript 语法",
            "Godot AI 需 4.7+、Godai 最低 4.6，两者均标注不稳定",
            " Godot 基金会此前对 AI 集成持谨慎态度，贡献政策独立于游戏工具条款"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "插件生态跑在官方态度前面，这种\"社区先行\"是开源引擎的活力所在，也意味着生产使用前必须自己复测版本兼容。"
        }
      ]
    },
    {
      "id": "en-unity63",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 6000.3.31f1 补丁：Exynos 崩溃与动画采样问题收口",
      "summary": "Unity 12 月 17 日同步发布 6000.3.31f1，含 43 条修复，重点处理三星 Exynos 二次屏 PresentAllSurfaces 崩溃、遗留动画空属性名采样崩溃，以及 PlayableGraph 重导入后删除动画的编辑器崩溃。",
      "source": "Unity Releases",
      "date": "2026-12-17",
      "url": "https://unityreleases.com/releases/6000.3.31f1",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/b9385c095d1c8c58f48fc7d4fc8ae257395169c8-266x98.png",
      "badge": "6000.3.31f1",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "Unity",
        "6.3 LTS",
        "移动适配"
      ],
      "content": [
        {
          "title": "补丁修复重点",
          "type": "list",
          "items": [
            "修复 Exynos Xclipse GPU 上解绑副屏导致的 Android GLES 崩溃",
            "遗留 AnimationClip 空属性名不再触发采样崩溃",
            "PlayableGraph 中动画重导入后删除不再崩溃"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "一条补丁里三条崩溃都指向移动端与动画边界情况，说明稳定线的价值在于把长尾设备问题逐个填平，而不是堆功能。"
        }
      ]
    },
    {
      "id": "in-arkane",
      "category": "industry",
      "subcategory": "厂商动向",
      "title": "Arkane 找到接盘方：Xbox 剥离法国工作室的六个月博弈",
      "summary": "GamesIndustry.biz 报道，Xbox 在与法国工会磋商四个月后，为里昂工作室 Arkane 找到未具名买家，使其得以完成《漫威刀锋战士》并按首发入库 Game Pass；此前育碧收购意向被指\"不太可能继续\"，工会批评 19 个月招聘冻结造成延误反被当作关停理由。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-19",
      "url": "https://www.gamesindustry.biz/xbox-reportedly-finds-buyer-for-arkane-studios-following-consultation-period",
      "image": "https://assetsio.gnwcdn.com/arkane-logo.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "收购",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "Xbox",
        "Arkane",
        "工作室剥离"
      ],
      "content": [
        {
          "title": "事件脉络",
          "type": "list",
          "items": [
            "磋商始于 2026 年 7 月，10 月延长一个月寻找买家",
            "买家未具名，育碧收购意向据报不再推进",
            "属 Xbox 7 月宣布的 20% 重组、约 3200 人裁员的一部分"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "工作室被反复转手，最终受损的是项目节奏与团队士气；对开发者而言，雇主所有权变更已是生涯常态，关注项目稳定性比盯品牌更重要。"
        }
      ]
    },
    {
      "id": "in-closures",
      "category": "industry",
      "subcategory": "行业数据",
      "title": "四年关停 200 家工作室：抹掉 2200 年开发史",
      "summary": "社区资源 ASGC 创始人 Amir Satvat 统计，2022—2026 年全球超 200 家游戏工作室关停，89% 集中在欧美，平均存续 11 年、58 人；他据此估算行业损失逾 2200 年\"工作室存续年数\"，并把 2026 年裁员预测从 7500 上调至 14666 人。",
      "source": "GamesIndustry.biz / Hit Crit",
      "date": "2026-12-18",
      "url": "https://www.hitcrit.com/industry-business/studio-closures-have-wiped-out-more-than-2-200-years-of-game-development-history-300858",
      "image": "https://skyline.hi-rise.media/images/BDoeBBEssVja?v=1797741725",
      "badge": "行业数据",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "裁员",
        "工作室关停",
        "行业报告"
      ],
      "content": [
        {
          "title": "数据要点",
          "type": "list",
          "items": [
            "四年 200+ 家关停，对比 2017—2021 仅 58 家",
            "美国占 33%、加拿大 12%，亚洲 20 家约 10%",
            "新公司成立无法抵消成熟团队积累的组织经验损失"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "用\"存续年数\"而非岗位数衡量行业流失，把看不见的组织记忆损失摆上台面；这对做长线项目的小团队是一记警钟。"
        }
      ]
    },
    {
      "id": "in-yearreview",
      "category": "industry",
      "subcategory": "年度盘点",
      "title": "GI.biz 年度十三大：育碧瘦身、Meta 撤 VR、Godot 加速",
      "summary": "GamesIndustry.biz 年末回顾列出 2026 年十三条大事：育碧全年多轮关停与裁员、Meta 关闭三家 VR 工作室并将 Horizon 转向移动端；开源引擎 Godot 因《杀戮尖塔 2》等作品与 W4 Games 捐赠主机移植技术而被视为年度成功故事。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-18",
      "url": "https://www.gamesindustry.biz/the-11-biggest-games-industry-stories-of-2026-year-in-review",
      "image": "https://assetsio.gnwcdn.com/collage_1ZV5UQH.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "年度回顾",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "年度盘点",
        "育碧",
        "Godot"
      ],
      "content": [
        {
          "title": "盘点要点",
          "type": "list",
          "items": [
            "育碧全年裁员波及哈利法克斯、斯德哥尔摩、红lynx等多地",
            "Meta Reality Labs 上一财年经营亏损约 192 亿美元",
            "Godot 游戏在 Steam 年发布量约翻倍，7 月首次成为 GMTK Jam 最常用引擎"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把裁员潮与开源引擎崛起放在同一份年度清单里，恰好说明行业在收缩成本的同时也在换工具链；个人开发者迁移引擎的窗口正在打开。"
        }
      ]
    },
    {
      "id": "in-debt",
      "category": "industry",
      "subcategory": "资本观察",
      "title": "私募巨头债台与反 AI 民意：2026 埋下十年冲突线",
      "summary": "GamesIndustry.biz 年度评论指出，550 亿美元 EA 私有化留下约 200 亿美元债务、Skydance 收购华纳背负约 800 亿美元，资本方寄望 AI 兑现每年数亿美元节省；与此同时消费者对生成式 AI 的抵触加深，House House 披露 LLM 仅用于不足 0.1% 代码的排障。",
      "source": "GamesIndustry.biz / MyBigGaming",
      "date": "2026-12-19",
      "url": "https://mybiggaming.ge/index.php/en/article/2026-drew-the-battle-lines-for-the-industrys-next-decade",
      "image": "https://skyline.hi-rise.media/images/BDoeBBEssVja?v=1797741725",
      "badge": "资本观察",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 87,
      "tags": [
        "私募并购",
        "AI 争议",
        "行业趋势"
      ],
      "content": [
        {
          "title": "评论要点",
          "type": "list",
          "items": [
            "EA 交易为史上最大杠杆收购，BioWare 关闭与约 400 岗位流失已显现",
            "资本把 AI 当作偿债叙事，技术是否真能省钱存疑",
            "厂商把自动纠错到滤镜统称 AI，反而扩大用户反感面"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "债务逻辑逼着公司用 AI 讲故事，用户却在用脚投票；夹在中间的开发者，最好把\"AI 提效\"落到可核验的工程指标上。"
        }
      ]
    },
    {
      "id": "in-gamemaker",
      "category": "industry",
      "subcategory": "引擎商业",
      "title": "GameMaker 裁员换免费商用：小团队模式的成本账",
      "summary": "老牌独立引擎 GameMaker 本周确认裁员，把公司转型为 source-available 模式并计划商业使用免费；官方未披露裁撤人数，但表示将以更小核心团队继续 Nightly Beta 发布，并公布了 AI 辅助贡献指南。",
      "source": "Game Dev Wire",
      "date": "2026-12-18",
      "url": "https://gamedevwire.com/articles/gamemaker-cuts-staff-as-it-prepares-free-commercial-licence-shift",
      "image": "",
      "badge": "引擎商业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "GameMaker",
        "商业模式",
        "开源"
      ],
      "content": [
        {
          "title": "转型要点",
          "type": "list",
          "items": [
            "商业使用将免费，采 source-available 模式",
            "Nightly Beta 继续滚动发布",
            "发布 AI 辅助贡献指南，划清可接受工具边界"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "用免费许可换社区贡献来抵消缩编，是一场赌注；对依赖 GameMaker 的团队，观察新一年 Nightly 节奏比看许可条款更能判断引擎健康度。"
        }
      ]
    },
    {
      "id": "in-chinaannual",
      "category": "industry",
      "subcategory": "国内产业",
      "title": "2026 中国游戏产业年会闭幕：1978 个版号与 AI 成焦点",
      "summary": "12 月 16—20 日在上海西岸举办的中国游戏产业年会上，12 月 18 日发布《2026 中国游戏产业报告》，腾讯、网易、米哈游等 12 家企业高管分享；截至 12 月 6 日年内已发 1978 个版号，11 月单批 212 款创阶段新高。",
      "source": "品乐科技 / GameLook",
      "date": "2026-12-18",
      "url": "https://www.pinlekeji.com/news/2026-12-17-3-china-game-industry-annual-conference-2026.html",
      "image": "https://www.pinlekeji.com/images/article-china-game-industry-annual-conference-2026.png",
      "badge": "产业年会",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "产业年会",
        "版号",
        "AI"
      ],
      "content": [
        {
          "title": "年会要点",
          "type": "list",
          "items": [
            "主大会发布 2026 中国游戏产业报告",
            "分论坛覆盖 Unity 中国 AI 游戏开发、游戏 AI 人才等议题",
            "2025 年基数为销售收入 3507.89 亿元、用户 6.83 亿"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "版号供给提速与头部厂商新品储备互为印证，但真正的信号是 AI 与 IP 同时进入主论坛；对新人而言，产业关注点已从\"能不能做\"转向\"能否长红\"。"
        }
      ]
    },
    {
      "id": "ga-week51",
      "category": "games",
      "subcategory": "新游速览",
      "title": "Steam 第 51 周上架 1161 款：同比暴涨 178%",
      "summary": "Steam 2026 年第 51 周（12 月 14—20 日）上架或计划上架 1161 款游戏，其中 343 款带试玩，较去年同期 417 款增长 178%；最受期待的《Defilade》关注者逾 7.3 万。",
      "source": "PlayRecon",
      "date": "2026-12-19",
      "url": "https://app.playrecon.com/calendar/2026/week/51",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5246700/318c61bb0156ded3e25429d95f92d09a50b56f8c/header.jpg?t=1797346593",
      "badge": "周榜",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "Steam",
        "新游",
        "数据"
      ],
      "content": [
        {
          "title": "本周数据",
          "type": "list",
          "items": [
            "1161 款游戏中已上架 1141 款",
            "343 款提供可玩 Demo",
            "Defilade、Sandcastle、Galaxy Unwritten 位列关注度前三"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "供给量同比翻近两倍，说明发行门槛持续走低；对玩家是选择过剩，对开发者则是\"能被看见\"比\"能做出来\"更难。"
        }
      ]
    },
    {
      "id": "ga-netherwyn",
      "category": "games",
      "subcategory": "新游速览",
      "title": "Netherwyn 抢先体验：两人小队的 11 Boss 答卷",
      "summary": "两人工作室 Pyro Games 的 Roguelite《Netherwyn》12 月 19 日登陆 Steam 抢先体验，首发四名英雄、一张地图、11 个 Boss 与 50 余种敌人，支持最多四人在线合作；Demo 阶段的两英雄两 Boss 扩展为完整构筑系统。",
      "source": "AS Gaming",
      "date": "2026-12-19",
      "url": "https://asgaming.co.uk/netherwyn-early-access-launch",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2558300/261befc33963ca6ba87c40ebafcb9632a359e005/header.jpg?t=1797695549",
      "badge": "抢先体验",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Roguelite",
        "独立游戏",
        "合作"
      ],
      "content": [
        {
          "title": "首发内容",
          "type": "list",
          "items": [
            "四英雄各含两种专精，构筑核心是专精配对",
            "灵魂树、制作、坐骑与传说档案构成成长系统",
            "最低配置 8GB 内存、GTX 1050，预计 EA 持续约一年"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "两人团队用\" Boss 数量+专精组合\"撑起重玩价值的做法很务实；在 Steam 冬促窗口发布，也能看出小团队对曝光节奏的精打细算。"
        }
      ]
    },
    {
      "id": "ga-code-t3",
      "category": "games",
      "subcategory": "测试动态",
      "title": "国产硬核新游同日开测：代号 T3 与七界梦谭",
      "summary": "12 月 18 日两款国产 PC 新作开启限量测试：硬科幻机甲 PvE 刷宝射击《代号 T3》主打 Warframe 式机动配 Path of Exile 2 式天赋树；晚唐仙侠恐怖 MMORPG《七界梦谭》进行三天跨平台技术测试，以夺舍变形替代传统战法牧。",
      "source": "Next2P",
      "date": "2026-12-18",
      "url": "https://www.next2p.com/article/sci-fi-looter-code-t3-and-seven-realms-start-tests.html",
      "image": "https://www.next2p.com/media/uploads/2026/12/m10-china_pc_tests-cover.jpg",
      "badge": "限量测试",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "国产游戏",
        "机甲射击",
        "MMORPG"
      ],
      "content": [
        {
          "title": "测试看点",
          "type": "list",
          "items": [
            "代号 T3 引入四维空间区，机甲可在折叠空间中传送",
            "七界梦谭验证移动端性能与 PC 全平台进度互通",
            "两者均指向中重度 Build 深度与动作化战斗"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "用成熟玩法组合降低教育成本、再用一个独特机制做差异化，是国产中重度新游的常见路径；能否立住，要看测试反馈后的打磨速度。"
        }
      ]
    },
    {
      "id": "ga-machi",
      "category": "games",
      "subcategory": "AI 游戏",
      "title": "Awaiting Orders: Machi 把对话 AI 塞进本地游戏",
      "summary": "12 月 19 日在 Steam 发售的《Awaiting Orders: Machi》要求玩家只用麦克风指导新手 AI 智能体完成 18 项任务；搭档回复由本地 Qwen3.5 实时生成、语音由 VOICEVOX/Kokoro 合成，语音识别走本地 whisper，全程不连外部 AI 服务。",
      "source": "GameDB.ai",
      "date": "2026-12-19",
      "url": "https://gamedb.ai/games/5289010-awaiting-orders-machi",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2558300/261befc33963ca6ba87c40ebafcb9632a359e005/header.jpg?t=1797695549",
      "badge": "AI 游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "游戏 AI",
        "本地推理",
        "语音交互"
      ],
      "content": [
        {
          "title": "设计与披露",
          "type": "list",
          "items": [
            "对白与语音运行时生成，任务成败仍由游戏逻辑判定",
            "开发期用生成式 AI 做翻译、Logo、部分 3D 道具与音效",
            "设置敏感词过滤与预写台词兜底不当内容"
          ]
        },
        {
          "title": "观察判断",
          "type": "text",
          "text": "推理不联网、玩法逻辑与 AI 生成分离，是这类\"AI 作为玩法\"游戏少有的清醒设计；它把风险锁在体验层，而不是交给模型随机数。"
        }
      ]
    },
    {
      "id": "ga-galaxy",
      "category": "games",
      "subcategory": "新游速览",
      "title": "Galaxy Unwritten 发售：太空沙盒再加一块拼图",
      "summary": "Exopoint Initiative 的开放宇宙沙盒《Galaxy Unwritten》12 月 19 日登陆 Steam，玩家从一艘飞船起步，采矿、贸易、雇佣兵与海盗均可选择，并可搭建模块化工厂、管理舰队；游戏内置 Mod 工具鼓励社区扩展。",
      "source": "DoubleTap Games",
      "date": "2026-12-19",
      "url": "https://doubletapent.com/featured/galaxy-unwritten-launches-on-steam-offering-players-the-freedom-to-build-their-own-space-empire",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5489350/96e49bed59ab75c9d1f88c9aba551989a68b1039/header.jpg?t=1797623942",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "太空沙盒",
        "模拟经营",
        "Mod"
      ],
      "content": [
        {
          "title": "玩法构成",
          "type": "list",
          "items": [
            "程序化星系中自由选择成长路线",
            "模块化工厂、生产网络与舰队管理",
            "可自定义飞船武器并实现登船作战"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "在 X4、Starsector 等老牌主导的品类里，新作靠\"经济+战斗+Mod\"三件套切入；差异化够不够，最终取决于系统深度与更新耐力。"
        }
      ]
    },
    {
      "id": "ga-bloodrails",
      "category": "games",
      "subcategory": "新游速览",
      "title": "Blood Rails：把末日生存搬上装甲列车",
      "summary": "PlayerNexus 的第一人称生存游戏《Blood Rails》12 月 18—19 日发售，支持单人或最多五人合作：玩家给列车加装装甲、逐节建造车厢，穿越森林、沙漠与废弃村庄，声音会引来不同形态的亡者。",
      "source": "16p / Steam",
      "date": "2026-12-19",
      "url": "https://www.16p.com/1963385.html",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5558940/eadb5a303de0391483e67186406936e4e3b7abc8/header.jpg?t=1797577189",
      "badge": "发售",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "生存",
        "合作",
        "列车"
      ],
      "content": [
        {
          "title": "核心循环",
          "type": "list",
          "items": [
            "驾驶室真实操纵杆控制速度与惯性，燃料随里程消耗",
            "到站购买新车厢并建造路障、卧室、工坊与机枪位",
            "游荡者、奔跑者、攀爬者等敌人需不同应对"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把\"移动基地\"做成核心玩法，天然把探索、建造与防守缝进同一条时间线；这种强循环设计，比堆地图面积更能撑住长线体验。"
        }
      ]
    },
    {
      "id": "os-thehumanbox",
      "category": "opensource",
      "subcategory": "GitHub 精选",
      "title": "thehumanbox：在浏览器里养一部文明史",
      "summary": "Rust+WebAssembly 项目 thehumanbox 近期登上热榜，把文明沙盒完全放进浏览器：部落会自发发明语言、文化与战争，从石器时代演进到计算机时代，全部在本地设备运行，仓库已有约 200 星。",
      "source": "GitHub: 1homsi/thehumanbox",
      "date": "2026-12-18",
      "url": "https://github.com/1homsi/thehumanbox",
      "image": "https://opengraph.githubassets.com/1/1homsi/thehumanbox",
      "badge": "Rust",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "开源游戏",
        "文明模拟",
        "WebAssembly"
      ],
      "content": [
        {
          "title": "项目亮点",
          "type": "list",
          "items": [
            "纯浏览器运行，无需后端",
            "基于智能体模拟部落语言与冲突的涌现",
            "Rust+WASM 技术栈，数据留在本地"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把 emergent narrative 交给智能体而非脚本，是低成本做出\"活世界\"的路子；但涌现也意味着不可控，适合观察型作品而非强目标玩法。"
        }
      ]
    },
    {
      "id": "os-openannihilation",
      "category": "opensource",
      "subcategory": "GitHub 精选",
      "title": "open-annihilation：开源复刻经典 RTS《横扫千军》",
      "summary": "开源项目 open-annihilation 用 C++20 复刻原版《Total Annihilation》，支持 macOS、Windows、Linux、iPhone、iPad 与 Steam Deck，仓库约 126 星；目标是让老玩家在现役设备上重玩这款经典即时战略。",
      "source": "GitHub: open-annihilation/open-annihilation",
      "date": "2026-12-18",
      "url": "https://github.com/open-annihilation/open-annihilation",
      "image": "https://opengraph.githubassets.com/1/open-annihilation/open-annihilation",
      "badge": "C++",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 80,
      "tags": [
        "开源游戏",
        "RTS",
        "复刻"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "跨平台覆盖桌面、iOS 与 Steam Deck",
            "以原版游戏数据为基础重建引擎",
            "采用 C++20 编写"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "经典 RTS 的开源复刻既是情怀工程，也是学习老引擎架构的活教材；不过版权与兼容性边界，仍是这类项目必须长期面对的灰区。"
        }
      ]
    },
    {
      "id": "os-isorp",
      "category": "opensource",
      "subcategory": "GitHub 精选",
      "title": "iso-rpg-engine：WebGPU 实时光追的等距 RPG 引擎",
      "summary": "12 月 16 日新建的 iso-rpg-engine 三天涨到约 75 星，用 WebGPU+WGSL 做等距场景：地形光栅化与光线追踪光照、水面反射折射结合，用视角精灵渲染树木与动画角色，缓存反弹光照。",
      "source": "GitHub: SamG-Coder/iso-rpg-engine",
      "date": "2026-12-19",
      "url": "https://github.com/SamG-Coder/iso-rpg-engine",
      "image": "https://opengraph.githubassets.com/1/SamG-Coder/iso-rpg-engine",
      "badge": "WebGPU",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "开源引擎",
        "光追",
        "等距视角"
      ],
      "content": [
        {
          "title": "技术要点",
          "type": "list",
          "items": [
            "混合光栅化与路径追踪，缓存反弹光照",
            "水面反射与折射，动画角色用 impostor",
            "当前世界不流式加载、仅支持单一水位"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把光追带进浏览器等距视角，展示了 WebGPU 的表现力；限制写得很清楚，反而比\"万能引擎\"式宣传更值得研究者参考。"
        }
      ]
    },
    {
      "id": "os-sdl",
      "category": "opensource",
      "subcategory": "图形底层",
      "title": "SDL 3.4：跨平台游戏底层的三十年终极版",
      "summary": "Simple DirectMedia Layer 仓库近期维持约 1.7 万星，作为 C 语言跨平台底层库提供窗口、输入、音频与 GPU 渲染抽象；SDL 3 系列把渲染 API、GPU 驱动后端与输入子系统设计重写，是大量开源游戏与引擎的底座依赖。",
      "source": "GitHub: libsdl-org/SDL",
      "date": "2026-12-18",
      "url": "https://github.com/libsdl-org/SDL",
      "image": "https://opengraph.githubassets.com/1/libsdl-org/SDL",
      "badge": "C",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "SDL",
        "跨平台",
        "图形底层"
      ],
      "content": [
        {
          "title": "项目特点",
          "type": "list",
          "items": [
            "C 语言编写，覆盖窗口、输入、音频与 2D/3D GPU 渲染",
            "SDL 3 重写渲染 API 与 GPU 驱动后端",
            "被大量开源游戏、模拟器与引擎当作底层依赖"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "引擎之上换皮容易，底层抽象才是跨平台真正的硬骨头；读 SDL 的 GPU 后端设计，比追引擎版本号更能理解\"一次编写多端运行\"的代价。"
        }
      ]
    },
    {
      "id": "os-flax",
      "category": "opensource",
      "subcategory": "GitHub 精选",
      "title": "Flax Engine：C# 驱动的开源 3D 引擎持续更新",
      "summary": "Flax Engine 仓库约 7165 星，是一款跨平台开源 3D 引擎，提供 C# 脚本、可视化编辑器、物理与渲染管线，并支持 C++ 引擎源码定制；其 1.13 系列持续迭代，被视为 Unity 之外 C# 技术栈的重要开源选项。",
      "source": "GitHub: flaxengine/FlaxEngine",
      "date": "2026-12-18",
      "url": "https://github.com/flaxengine/FlaxEngine",
      "image": "https://opengraph.githubassets.com/1/flaxengine/FlaxEngine",
      "badge": "C#",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "开源引擎",
        "C#",
        "3D"
      ],
      "content": [
        {
          "title": "项目亮点",
          "type": "list",
          "items": [
            "C# 脚本配可视化编辑器，引擎源码为 C++ 可定制",
            "内置物理、渲染与后处理管线",
            "1.13 系列保持高频迭代"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "C# 技术栈在开源引擎里的选择不多，Flax 给了 Unity 用户一条可读源码的迁移路径；但要评估生态规模，别只看仓库星数。"
        }
      ]
    },
    {
      "id": "os-skillspector",
      "category": "opensource",
      "subcategory": "安全工具",
      "title": "NVIDIA SkillSpector：给 AI 智能体技能做安全扫描",
      "summary": "NVIDIA 开源的 SkillSpector 用于扫描 AI 智能体技能中的漏洞与恶意代码，可在本地运行、无需上传数据；近一周冲上 C++ 热榜，仓库约 3 万星，适用于把第三方 MCP 或技能接入前置审查。",
      "source": "GitHub: NVIDIA/skillspector",
      "date": "2026-12-19",
      "url": "https://github.com/NVIDIA/skillspector",
      "image": "https://opengraph.githubassets.com/1/NVIDIA/skillspector",
      "badge": "安全",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "AI 安全",
        "开源工具",
        "供应链"
      ],
      "content": [
        {
          "title": "能力要点",
          "type": "list",
          "items": [
            "检测技能包中的恶意代码与漏洞模式",
            "本地扫描，代码不外传",
            "面向 Claude、Cursor 等智能体生态"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "当智能体技能可以读写本机，\"装技能\"就等于装依赖；把供应链扫描前置，是团队采用 AI 工具时最容易被忽略的一道闸。"
        }
      ]
    },
    {
      "id": "tu-stepmix",
      "category": "tutorials",
      "subcategory": "着色器入门",
      "title": "ShaderBattle 用 step 与 lerp 讲清分支之外的着色器思维",
      "summary": "ShaderBattle 新课后半段聚焦 step() 与 lerp()：用 step(edge,x) 做硬开关、lerp(a,b,t) 做混合，把\"if x 过界则用颜色 B\"写成纯数学，并解释 GPU 核心锁定步进为何让分支变慢；课程覆盖 Unity URP、Unreal、Godot、WebGPU 等多语言版本。",
      "source": "ShaderBattle",
      "date": "2026-12-18",
      "url": "https://shaderbattle.com/learn/step-and-lerp",
      "image": "https://shaderbattle.com/img/og/step-mix.jpg?v=251848b5",
      "badge": "交互教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Shader",
        "GLSL",
        "GPU"
      ],
      "content": [
        {
          "title": "课程要点",
          "type": "list",
          "items": [
            "step 返回 0 或 1，作为硬切换",
            "lerp 在 0 到 1 间线性混合，作用于浮点与向量",
            "用数学替代 if，避免相邻线程等待"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把\"少写 if\"的硬件原因讲透，比背 API 更有价值；交互式匹配进度条也让抽象函数变得可感知，适合着色器第一课。"
        }
      ]
    },
    {
      "id": "tu-fullscreen",
      "category": "tutorials",
      "subcategory": "URP 实战",
      "title": "Unity 6 全屏 Shader Graph：给屏幕套一层自定义后处理",
      "summary": "葡语教程站 CursoGame.Dev 讲解 Unity 6 URP 下全屏 Shader Graph 的用法：把 Full Screen Pass Renderer Feature 挂到相机，以 URP Sample Buffer 取回画面，用点积加权亮度做灰度、用 Lerp 控制强度，并列出导致黑屏的常见错误。",
      "source": "CursoGame.Dev",
      "date": "2026-12-17",
      "url": "https://cursogame.dev/blog/unity-fullscreen-shader-graph",
      "image": "",
      "badge": "URP",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "Unity",
        "Shader Graph",
        "后处理"
      ],
      "content": [
        {
          "title": "教程要点",
          "type": "list",
          "items": [
            "创建 Fullscreen Shader Graph 并用 Renderer Feature 调用",
            "0.2126/0.7152/0.0722 为感知亮度权重",
            "死亡灰度、受伤红晕等效果可用 C# 控制 Amount"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "Volume 后处理覆盖不了的游戏专属效果，才值得上手全屏图；先判断需求能否用现成 Volume 解决，是省时间的第一步。"
        }
      ]
    },
    {
      "id": "tu-renderrabbit",
      "category": "tutorials",
      "subcategory": "图形基础",
      "title": "渲染兔子洞：用因果链重排图形学学习顺序",
      "summary": "个人技术站\"打个大柚子的兔子洞\"把渲染知识组织成一条因果链：先分清像素、片元、颜色与采样，再走顶点、三角形与插值，接着是坐标系矩阵、CPU 到 GPU 的提交，最后落到片元着色器、纹理与深度测试，并计划映射到 Cocos Creator 与 Unity。",
      "source": "fengzhouxuan.github.io",
      "date": "2026-12-18",
      "url": "https://fengzhouxuan.github.io/rabbit-holes/rendering",
      "image": "",
      "badge": "学习路线",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "渲染管线",
        "学习路线",
        "图形学"
      ],
      "content": [
        {
          "title": "结构特点",
          "type": "list",
          "items": [
            "每篇一句话说明该环节解决什么",
            "强调先明白目标再追数据如何变换",
            "用\"分层+封装\"作为贯穿母题"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "按因果而非术语表排序，是图形学入门少有的正确打开方式；把同一条链映射到不同引擎，也能帮学习者建立可迁移的心智模型。"
        }
      ]
    },
    {
      "id": "tu-unityshader",
      "category": "tutorials",
      "subcategory": "Shader 实战",
      "title": "Unity 2D 涟漪 Shader：UV 扰动与移动端的成本账",
      "summary": "CSDN 技术文拆解 2D 水波纹实现：围绕圆心距离、环带遮罩与时间包络动态偏移采样坐标，对比正弦环、法线贴图与遮罩驱动三种路径，并强调 Built-in 与 URP 差异、填充率预算与真机排查顺序。",
      "source": "CSDN 博客",
      "date": "2026-12-18",
      "url": "https://blog.csdn.net/weixin_28049429/article/details/172447642",
      "image": "",
      "badge": "Unity Shader",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 80,
      "tags": [
        "UV 扰动",
        "移动端",
        "2D"
      ],
      "content": [
        {
          "title": "实现要点",
          "type": "list",
          "items": [
            "用多频正弦波叠加按距离衰减模拟扩散",
            "CPU 逻辑几乎不占开销，压力集中在像素填充",
            "关注中心偏移、边缘拉伸与多涟漪参数串扰"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把\"静态美术如何获得动态反馈\"折成填充率成本，是选型的关键；想要真实水体厚度，这条路走不通，边界说清才算负责任。"
        }
      ]
    },
    {
      "id": "tu-godotcli",
      "category": "tutorials",
      "subcategory": "引擎文档",
      "title": "Godot 命令行教程：无窗口校验与批量导出",
      "summary": "Godot 官方文档的命令行教程覆盖在无窗口环境下检查 GDScript 语法、选择脚本与导出模板：`--headless --script --check-only` 做语法校验，配合 export preset 执行 `--export-release`，并可借助 LSP/DAP 接入外部编辑器。",
      "source": "Godot 官方文档",
      "date": "2026-12-17",
      "url": "https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html",
      "image": "",
      "badge": "Godot",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "Godot",
        "CLI",
        "自动化"
      ],
      "content": [
        {
          "title": "文档要点",
          "type": "list",
          "items": [
            "无窗口运行脚本并做语法检查",
            "用 export template 与 preset 批量导出",
            "外部编辑器可通过 LSP/DAP 补全与调试"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "命令行能力是把引擎接入 CI 与智能体流程的地基；想让 Claude 或 Codex 稳定改场景，先让它掌握这套可验证的 CLI。"
        }
      ]
    },
    {
      "id": "tu-nerual",
      "category": "tutorials",
      "subcategory": "性能分析",
      "title": "Unity 性能实战：从 Profiler 到 Draw Call 预算",
      "summary": "年末多篇 Unity 实战内容把性能分析落到流程：先定视觉参考与预算（粒子不超 150、Draw Call 不超 5、Overdraw 控制在两层内），再用 Profiler 看 CPU/GPU 耗时，超标优先砍粒子数与纹理尺寸，并用 MaterialPropertyBlock 做特效变体。",
      "source": "尧图网络 / 社区技术文",
      "date": "2026-12-18",
      "url": "http://m.nlpx.cn/news/136820",
      "image": "",
      "badge": "性能优化",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 79,
      "tags": [
        "Profiler",
        "Draw Call",
        "特效"
      ],
      "content": [
        {
          "title": "优化流程",
          "type": "list",
          "items": [
            "先定风格与性能预算再看实现",
            "特效与逻辑用事件驱动解耦，参数放 ScriptableObject",
            "MaterialPropertyBlock 让一个预制体产出多表现"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把预算数字前置，能避免\"效果做完才发现跑不动\"的返工；事件驱动解耦则让特效替换不牵动技能逻辑，是长期维护的关键。"
        }
      ]
    },
    {
      "id": "ai-gptlive",
      "category": "ai",
      "subcategory": "模型发布",
      "title": "OpenAI 推出 GPT-Live-1.2：语音模型长出\"眼睛\"",
      "summary": "OpenAI 12 月 18 日发布 GPT-Live-1.2，在实时语音基础上加入原生全双工视频，可同时听、说并查看摄像头或共享屏幕；它已成为 ChatGPT、Codex 与 Dots 默认语音模型，开发者可通过 API 调节 speech_eagerness 参数。",
      "source": "OpenAI 官方",
      "date": "2026-12-18",
      "url": "https://openai.com/index/introducing-gpt-live-1-2/",
      "image": "https://images.ctfassets.net/kftzwdyauwt9/6ovMGFKAgBbIuf1Mm3ScD0/1df26d1f3c8dad304b3451ec3dee6e3f/chatgpt-voice-cup-social.png?w=1200",
      "badge": "GPT-Live",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "OpenAI",
        "全双工",
        "多模态"
      ],
      "content": [
        {
          "title": "发布要点",
          "type": "list",
          "items": [
            "边听边看边回应，支持实时翻译与环境识别",
            "提供 11 种语言 41 种声音，新增普通话",
            "活跃会话每分钟 0.05 美元、开启视频 0.07 美元"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "交互从\"你说我听\"走向\"边看边做\"，对实时导览与故障排查类是真能力；但按分钟计费意味着\"常开耳朵\"要单独算成本账。"
        }
      ]
    },
    {
      "id": "ai-glimmer",
      "category": "ai",
      "subcategory": "模型发布",
      "title": "Meta 开源 Muse Glimmer 1.5：30B 稠密模型单卡可跑",
      "summary": "Meta 12 月 18 日发布 Muse Glimmer 1.5，300 亿参数稠密多模态模型采用 Apache 2.0 开放权重，单张消费级显卡或 32GB 内存 Mac 可离线运行；DeepSWE v1.1 得分从上一代 4.4% 升至 74.1%，并同步开源本地推理包 muse-inference。",
      "source": "Meta AI Research",
      "date": "2026-12-18",
      "url": "https://research.meta.ai/blog/muse-glimmer-1-5",
      "image": "https://www.primeintellect.ai/blog/intellect-4/cover.jpg?v=5bf0eea08ff0",
      "badge": "Muse Glimmer",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "Meta",
        "开源模型",
        "本地推理"
      ],
      "content": [
        {
          "title": "发布要点",
          "type": "list",
          "items": [
            "约 29.6B 参数，原生支持图像与视频输入",
            "INT4/NVFP4 量化版把百万 Token 上下文压进约 22GiB",
            "llama.cpp、ExecuTorch 支持本地跑，vLLM/SGLang 可规模化"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "参数不变、编程分数翻十几倍，说明后训练仍有巨大空间；把智能体塞进个人电脑，比继续堆参数更接近\"普及\"这件事。"
        }
      ]
    },
    {
      "id": "ai-intellect4",
      "category": "ai",
      "subcategory": "模型发布",
      "title": "Prime Intellect 开源 INTELLECT-4：284B MoE 主攻长程编码",
      "summary": "Prime Intellect 发布 INTELLECT-4，284B 总参数、13B 激活的 MoE 模型，原生按递归语言模型方式训练，主打长程编码与多智能体编排，1M 上下文、MIT 许可，权重已上 Hugging Face 并开源 prime-rl 等技术栈。",
      "source": "Prime Intellect",
      "date": "2026-12-19",
      "url": "https://www.primeintellect.ai/blog/intellect-4",
      "image": "https://www.primeintellect.ai/blog/intellect-4/cover.jpg?v=5bf0eea08ff0",
      "badge": "INTELLECT-4",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "开源模型",
        "MoE",
        "智能体编排"
      ],
      "content": [
        {
          "title": "技术要点",
          "type": "list",
          "items": [
            "基于 DeepSeek-V4-Flash 底座后训练",
            "RL 在 456 块 B200 上跑 1130 步、耗时 9.5 天",
            "Terminal-Bench 2.1 得分 81.0，Prime Agent 中免费使用"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把训练栈一起开源，比只放权重更有价值；长程编码与多智能体编排正是当下 agent 落地的难点，值得跟踪实测。"
        }
      ]
    },
    {
      "id": "ai-anthropic",
      "category": "ai",
      "subcategory": "安全策略",
      "title": "Anthropic 收紧 Claude：阻止涉及 LLM 预训练的研究请求",
      "summary": "据 AI 日报汇总，Anthropic 扩大 Claude 在 AI 研究方面的安全防护，从下一代 Opus 起阻止涉及预训练数据、分词器、架构、优化器等请求，被拦截时会回退到较早模型，并调整公开模型的训练方式以减缓其在 LLM 研发上的提升。",
      "source": "Anthropic Newsroom（AI 日报转述）",
      "date": "2026-12-19",
      "url": "https://www.anthropic.com/news",
      "image": "https://assets.claude.com/52556007ea87e96dcefad45982e60bb9b8af69e3.jpg?rect=0%2C0%2C1200%2C630&w=1200&h=630&fit=crop",
      "badge": "安全",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Anthropic",
        "模型安全",
        "算力治理"
      ],
      "content": [
        {
          "title": "措施要点",
          "type": "list",
          "items": [
            "限制 LLM 预训练与架构优化类请求",
            "内部研究模型不受该限制",
            "官方称意在限制\"算力倍增器\"扩散"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "头部实验室主动给自家模型的研究能力划红线，是能力治理的新样本；具体边界仍以后续官方全文为准，不宜当作已完全落地的定论。"
        }
      ]
    },
    {
      "id": "ai-deepseek",
      "category": "ai",
      "subcategory": "基础设施",
      "title": "DeepSeek 首公开 3FS 论文：KV 缓存命中率最高 97.6%",
      "summary": "DeepSeek 更新自研分布式文件系统 3FS 并首次公开 15 页论文：日均服务超 100 万亿 Token，集群合计存储约 1 EiB、读带宽峰值 10.8 TiB/s；生产实测 V4-Flash 的 KV 缓存平均命中率 95.0%、V4-Pro 达 97.6%。",
      "source": "DeepSeek（IT之家等转述）",
      "date": "2026-12-18",
      "url": "https://www.deepseek.com/",
      "image": "https://huggingface.co/front/thumbnails/blog.png",
      "badge": "3FS",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "DeepSeek",
        "KV 缓存",
        "推理成本"
      ],
      "content": [
        {
          "title": "论文要点",
          "type": "list",
          "items": [
            "约 100 PiB 专用于推理缓存，300 台 SSD 服务器组池",
            "单请求中位读延迟 14.7 毫秒",
            "命中率从 95% 提到 99%，测算可再省约 57% 输入成本"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "模型之外决定 AI 成本的，是缓存里命中了多少上下文；把存储系统写进公开论文，说明推理竞争已深入基础设施层。"
        }
      ]
    },
    {
      "id": "ai-olmo",
      "category": "ai",
      "subcategory": "开源模型",
      "title": "谷歌云与 Ai2 联合训练 Olmo：预训练算力省约七成",
      "summary": "谷歌云与艾伦人工智能研究所联合发布新一代开源模型 Olmo，混合专家架构总参数 726 亿、每 Token 激活 41 亿；用 3072 颗 TPU v4 在 17.8 天内完成 14 万亿 Token 训练，OlmoBaseEval 得 69.1 分，较稠密模型提高 7.7 分。",
      "source": "Unite.AI / 谷歌云",
      "date": "2026-12-18",
      "url": "https://blog.google/technology/research/",
      "image": "",
      "badge": "Olmo",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "开源模型",
        "训练效率",
        "TPU"
      ],
      "content": [
        {
          "title": "训练要点",
          "type": "list",
          "items": [
            "有效运行时间占比 96.3%",
            "混合注意力把 KV 缓存内存占用降低 34.7%",
            "预训练算力消耗较稠密模型减少约 70%"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "开源模型比的不只是分数，更是\"多少算力、多少天\"能追上闭源；训练效率的透明度，正在成为衡量开源贡献的新硬指标。"
        }
      ]
    },
    {
      "id": "co-ggj27",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "GGJ 2027 全球报名开启：1 月 25—31 日开赛",
      "summary": "Global Game Jam 官网宣布 2027 年报名开放，主赛 1 月 25—31 日、预热周 1 月 18—22 日；今年新增与迪拜影视游戏委员会合作的 Ignition Week（2026 年 12 月 7—11 日），站点仍在持续增加。",
      "source": "Global Game Jam 官网",
      "date": "2026-12-18",
      "url": "https://www.globalgamejam.org/news/global-game-jam-2027-jammer-registration-now-open",
      "image": "",
      "badge": "GGJ 2027",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Game Jam",
        "GGJ2027",
        "报名"
      ],
      "content": [
        {
          "title": "日程要点",
          "type": "list",
          "items": [
            "主赛 2027 年 1 月 25—31 日",
            "预热周 1 月 18—22 日",
            "Ignition Week 已于 2026 年 12 月 7—11 日举行"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "全球最大创作活动把预热拉长到一个月，给新手更多学习窗口；零基础同学可先在线找站点，不必等到开赛日才手忙脚乱。"
        }
      ]
    },
    {
      "id": "co-ggjepic",
      "category": "contest",
      "subcategory": "赛事·赞助",
      "title": "Epic 再度冠名 GGJ 2027：可用 UEFN 参赛并直发 Fortnite",
      "summary": "Epic Games 继续担任 Global Game Jam 2027 首席赞助商，参赛者可用 Unreal Editor for Fortnite 或 Unreal Engine 创作；官方新建 UEFN 专题页，提供 Student Bootcamp、Verse 基础等学习资源，并支持用 Unreal MCP 连接智能体辅助搭建。",
      "source": "Global Game Jam 官网",
      "date": "2026-12-17",
      "url": "https://globalgamejam.org/news/epic-games-returns-headline-sponsor-global-game-jam-2027",
      "image": "",
      "badge": "UEFN",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Game Jam",
        "UEFN",
        "Unreal MCP"
      ],
      "content": [
        {
          "title": "参赛要点",
          "type": "list",
          "items": [
            "作品可发布到 Fortnite 数亿玩家，第三方开发者分成已超 10 亿美元",
            "提供视频学习与 Setup 文档",
            "可通过 Unreal MCP 让智能体在项目中写代码、搭玩法"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把 Jam 作品直接对接发行平台，降低了\"做完就没下文\"的挫败感；对想练 UE 的同学，这是少有的低风险实战场。"
        }
      ]
    },
    {
      "id": "co-shenlan",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "深蓝互动 2027 校招：UE5 开放世界项目放引擎岗",
      "summary": "深蓝互动启动 2027 届校园招聘，面向 2026 年 9 月至 2027 年 8 月毕业生，技术类含引擎开发、U3D、移动端、Java 与测试；公司首作《重返未来：1999》运营三周年，UE5 全新开放世界项目已启动研发，工作地广州。",
      "source": "新疆大学就业网（企业公告）",
      "date": "2026-12-16",
      "url": "https://job.xju.edu.cn/Web/Home/Detail?RmETdAP6Lmsx08Q8_U-FZ3SKMH0lcG_X-EJ882BAq4o=.shtml",
      "image": "",
      "badge": "27 届校招",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "校招",
        "引擎开发",
        "UE5"
      ],
      "content": [
        {
          "title": "岗位信息",
          "type": "list",
          "items": [
            "技术类含引擎、U3D、移动端、Java、测试",
            "仅剩部分岗位在招，需尽快网申",
            "内推码 DShYcnKK"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "产品稳定运营后再开 UE5 开放世界新项目，对应届生是难得的\"从零参与\"机会；投引擎岗前，先把渲染与平台适配基础补齐。"
        }
      ]
    },
    {
      "id": "co-lili",
      "category": "contest",
      "subcategory": "招聘·实习",
      "title": "莉莉丝技术类校储实习开放：引擎岗攻渲染与性能",
      "summary": "莉莉丝 12 月 14 日开放技术类校招储备实习，面向 27 届与 28 届，岗位含客户端、引擎、服务器与算法；引擎实习生参与图形渲染、资源管理与基础工具建设，算法实习生将大模型用于角色决策与剧情交互，岗位实时刷新。",
      "source": "牛企直聘（莉莉丝游戏来源）",
      "date": "2026-12-14",
      "url": "https://campus.niuqizp.com/job-vkYNCz5LC.html",
      "image": "https://acc.niuqizp.com/post/coverpic/202612/lilisirezhaojishuleixiaozhaochubei_2cf72473.jpg",
      "badge": "27/28 届",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "实习",
        "引擎开发",
        "游戏 AI"
      ],
      "content": [
        {
          "title": "岗位信息",
          "type": "list",
          "items": [
            "引擎实习：图形渲染、资源管理、性能与平台适配",
            "算法实习：大模型用于角色决策与剧情交互",
            "每次最多投 2 个岗位，校储实习有转正名额"
          ]
        },
        {
          "title": "学习点评",
          "type": "text",
          "text": "把\"渲染工具链\"和\"游戏 AI\"同时写进实习岗，反映引擎岗位的技能边界正在扩张；低年级同学可用校储实习提前锁定入场券。"
        }
      ]
    }
  ]
};
