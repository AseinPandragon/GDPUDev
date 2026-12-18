window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-19",
    "weekday": "星期六",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-19 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "谷歌发布 Gemini Helium：默认设置追平上代最高分、输出 token 少四成，25 个代理协同测 3D 游戏修四处 bug",
      "Paradox 被曝将生成式 AI 定为「公司方向」；TGA 2026 全球直播观看 2.05 亿次、同比涨 20%",
      "《GTA6》发售三周仍占玩家 55% 游戏时间；任天堂 1 月起整治误导性与低质量 eShop 游戏",
      "Epic 用代理集群七天把 UE5.9 搬进浏览器与 iPhone；Unity 中国 Codely 每天发版、接入 7 款国产大模型",
      "网易互娱与米哈游 2027 校招放出引擎、图形开发岗；GGJ 2027 站点注册 12 月 1 日开放"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 稳定版把 Web 列为目标平台，官方披露用代理集群七天完成浏览器与 iPhone 移植",
        "badge": "5.9",
        "color": "#0f172a"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "7.0 首个公测版推进；URP 官方性能清单细化到 MSAA 与 SRP Batcher 逐项取舍",
        "badge": "7.0 β",
        "color": "#1d4ed8"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 正式版落地；生态内 AI 工具 fennara-godot-ai 支持 MCP 与原生聊天窗口",
        "badge": "4.8",
        "color": "#0891b2"
      },
      {
        "name": "Construct",
        "type": "引擎",
        "status": "r515 加入可选 3D 碰撞与视线检查，导入导出支持 JPEG XL",
        "badge": "r515",
        "color": "#7c3aed"
      },
      {
        "name": "Cocos / Defold",
        "type": "引擎",
        "status": "Defold 1.14.2 将 DX12 设为 Windows 默认、Vulkan 为 Linux 默认",
        "badge": "稳定",
        "color": "#059669"
      }
    ]
  },
  "hero": {
    "id": "hero-gemini-helium",
    "category": "ai",
    "categoryName": "AI前沿",
    "tag": "AI 大模型",
    "title": "谷歌 Gemini Helium 把「更聪明」变成「更省钱」：默认设置追平上代最高分，输出 token 少四成",
    "summary": "谷歌 12 月 18 日正式发布 Gemini Helium，接替 Gemini 4 Hydrogen。定价维持每百万输入 1.5 美元、输出 7.5 美元不变，但默认推理强度下智能得分就能追平上代最高分，输出 token 减少 40% 以上；中等强度下部分编程任务成本降 20%~30%。官方案例中，Neon 调度 25 个 Helium 代理对一款 3D 游戏做测试、修复四处 bug 并复测。把成本压在代理架构的总账上，才是这次发布真正的信号。",
    "image": "https://image.cls.cn/images/20261219/wU45TPe5ez_1920x1063.png",
    "source": "财联社 / Google AI Studio 官方更新日志",
    "date": "2026-12-18",
    "url": "https://www.cls.cn/detail/2566662",
    "readTime": "9分钟",
    "hotScore": 96,
    "tags": [
      "Gemini Helium",
      "AI代理",
      "编程成本"
    ],
    "content": [
      {
        "title": "发布要点",
        "type": "list",
        "items": [
          "12 月 18 日在 Google AI Studio 与 Gemini API 免费及付费层正式可用，支持 Interactions API 与 generateContent",
          "统一 1M token 上下文，五档思考强度，默认 high，新增 AUTO 视频处理模式",
          "定价维持 $1.50/$7.50 每百万 token，与 Hydrogen 持平，低于 GPT-6.2 Sol 与 Claude Sonnet 5.5 的 $2/$10",
          "默认设置智能得分追平 Hydrogen 最高分，输出 token 减少 40% 以上"
        ]
      },
      {
        "title": "对个人开发者的启发",
        "type": "text",
        "text": "谷歌展示的案例比参数表更值得注意：Neon 作为调度者调动 25 个 Helium 代理，对一款 3D 游戏做测试、汇总报告、修复四处 bug 并复测确认。当代理数量成为常态，「单个 token 便宜」不如「完成任务的总 token 少」重要。做游戏 AI 工具的团队，应把评测重点从模型榜单分数转向单位任务的完成成本。"
      }
    ]
  },
  "items": [
    {
      "id": "en-agent-swarm-web",
      "category": "engine",
      "subcategory": "引擎前沿",
      "title": "Epic 用 Claude Code 代理集群七天把虚幻 5.9 搬进浏览器与 iPhone",
      "summary": "Epic 披露把虚幻引擎 5.9 移植到桌面浏览器与 iPhone 的幕后：一小队工程师各自运行成组 Claude Code 代理，从分支切分到发布只花七天。这条工程记录的价值不在炫技，而在展示代理集群如何压缩跨平台移植的重复劳动。",
      "source": "Unreal Engine 官方博客",
      "date": "2026-12-09",
      "url": "https://www.unrealengine.com/news/how-we-shipped-unreal-engine-5-9-for-the-web-with-an-agent-swarm",
      "image": "",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": "8分钟",
      "hotScore": 90,
      "tags": [
        "Unreal Engine 5.9",
        "WebAssembly",
        "AI代理"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "一支小团队用代理集群在七天内完成 UE5.9 的浏览器与 iPhone 移植",
            "每位工程师运行成组 Claude Code 代理，覆盖分支切分到发布全流程",
            "Web 目标平台随 UE5.9 稳定版一起提供"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "真正值得借鉴的是流程拆分：把移植这类边界清晰、可并行的任务交给代理集群，人类工程师保留架构判断与验收。跨平台工作量的瓶颈正在从写代码转向任务划分。"
        }
      ]
    },
    {
      "id": "en-construct-r515",
      "category": "engine",
      "subcategory": "引擎前沿",
      "title": "Construct 3 r515 把可选 3D 碰撞与视线检查放进无代码引擎",
      "summary": "Construct 3 发布 r515，新增可 opt-in 的 3D 碰撞与 3D 视线判定，导入导出支持 JPEG XL，并改进形变目标。无代码引擎开始补上 3D 基础能力，说明轻量工具与完整引擎的边界正在模糊。",
      "source": "Indie Tooling",
      "date": "2026-12-14",
      "url": "https://indietooling.com/posts/construct-3-r515-3d-collisions",
      "image": "https://indietooling.com/_astro/construct-3-r515-3d-collisions.O4UR4Ugb_Z1vQgfj.jpg",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": "6分钟",
      "hotScore": 84,
      "tags": [
        "Construct 3",
        "3D碰撞",
        "JPEG XL"
      ],
      "content": [
        {
          "title": "版本要点",
          "type": "list",
          "items": [
            "新增可选 3D 碰撞与 3D 视线检查",
            "导入导出支持 JPEG XL 格式",
            "形变目标（morph target）相关改进"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 3D 能力做成可选项而非默认，是照顾 2D 用户性能的务实做法。对想快速验证玩法的学生团队，这类渐进式升级比一次重构更友好。"
        }
      ]
    },
    {
      "id": "en-unreal-fest-2027",
      "category": "engine",
      "subcategory": "引擎前沿",
      "title": "Unreal Fest 2027 定档西雅图，演讲提案征集开放",
      "summary": "Epic 宣布 Unreal Fest 2027 将于 2027 年 6 月重返西雅图，并开放演讲提案征集。作为 UE 生态一年一度的技术聚会，议题征集往往提前半年透露引擎下一阶段的重点方向。",
      "source": "Unreal Engine 官方活动",
      "date": "2026-12-17",
      "url": "https://www.unrealengine.com/events/apply-to-present-at-unreal-fest-seattle-2027",
      "image": "",
      "badge": "活动",
      "badgeType": "event",
      "readTime": "5分钟",
      "hotScore": 82,
      "tags": [
        "Unreal Fest",
        "西雅图",
        "技术演讲"
      ],
      "content": [
        {
          "title": "已知信息",
          "type": "list",
          "items": [
            "Unreal Fest 2027 定于 2027 年 6 月在西雅图举办",
            "演讲提案征集已开放，面向社区开发者"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "提案征集是低成本观察引擎路线图的窗口：去年被采纳的题目往往对应下一版本的重点工具。学生团队可关注往届议题，倒推该学哪块能力。"
        }
      ]
    },
    {
      "id": "en-dasher-ue",
      "category": "engine",
      "subcategory": "引擎前沿",
      "title": "Brown Bag Films 全程用虚幻引擎制作《Dasher》，实时流程进入动画特别节目",
      "summary": "Epic 展示 Disney Junior 与 Disney+ 特别节目《Dasher》的全流程：从关键帧动画到评审协作，Brown Bag Films 完全在虚幻引擎中完成。这提供了实时管线在动画制作中落地的完整案例。",
      "source": "Unreal Engine 官方聚焦",
      "date": "2026-12-18",
      "url": "https://www.unrealengine.com/spotlights/on-dasher-inside-brown-bag-films-all-in-unreal-engine-pipeline",
      "image": "",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": "7分钟",
      "hotScore": 85,
      "tags": [
        "虚幻引擎",
        "实时动画",
        "Sequencer"
      ],
      "content": [
        {
          "title": "制作要点",
          "type": "list",
          "items": [
            "全流程在虚幻引擎内完成，包含关键帧动画",
            "转向实时管线改变了评审、协作与创意实验的方式",
            "面向 Disney Junior 与 Disney+ 播出的特别节目"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "实时管线的真正收益在评审环节：导演能当场看到结果，而非等待离线渲染。游戏开发者关注的 Sequencer 工具，正在影视侧获得同源验证。"
        }
      ]
    },
    {
      "id": "en-ue-dec-learning",
      "category": "engine",
      "subcategory": "引擎前沿",
      "title": "Epic 十二月免费课程上线：Unreal Canvas、WebAssembly 与高斯泼溅",
      "summary": "Epic 放出十二月学习内容，覆盖 UE 5.9 的 Unreal Canvas、WebAssembly 构建、Verse 与蓝图对比、大型开放世界搭建以及高斯泼溅（Gaussian Splats）入门，均为免费。",
      "source": "Unreal Engine 官方学习",
      "date": "2026-12-18",
      "url": "https://www.unrealengine.com/learning/december-epic-learning-content-unreal-canvas-gaussian-splats-and-more",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "6分钟",
      "hotScore": 83,
      "tags": [
        "Unreal Canvas",
        "高斯泼溅",
        "WebAssembly"
      ],
      "content": [
        {
          "title": "课程覆盖",
          "type": "list",
          "items": [
            "UE 5.9 的 Unreal Canvas 与 WebAssembly 构建",
            "Verse 与蓝图的对比讲解",
            "大型开放世界搭建与高斯泼溅入门"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "官方课程把新特性按场景打包，比零散文档更适合建立整体认知。想跟进 5.9 的开发者，从这批免费内容入手比读发行说明效率高。"
        }
      ]
    },
    {
      "id": "in-paradox-ai",
      "category": "industry",
      "subcategory": "厂商动向",
      "title": "Paradox 被曝将生成式 AI 定为「公司方向」，要求员工说明用与不用的地方",
      "summary": "据 GamesIndustry.biz 报道，Paradox Interactive 新政策把生成式 AI 定为「公司方向而非个人选择」，员工需能展示 AI 在自身工作中的位置，并解释哪些环节没有使用。这是大厂把 AI 使用从可选推向制度化的标志性案例。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-18",
      "url": "https://www.gamesindustry.biz/paradox-interactive-reportedly-makes-generative-ai-a-company-direction-not-a-personal-choice-with-new-policy-mandating-its-use",
      "image": "https://assetsio.gnwcdn.com/paradox-interactive-logo.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "6分钟",
      "hotScore": 92,
      "tags": [
        "Paradox",
        "生成式AI",
        "公司政策"
      ],
      "content": [
        {
          "title": "报道要点",
          "type": "list",
          "items": [
            "新政策据称要求员工展示 AI 在工作中的使用位置",
            "同时需解释哪些环节未使用 AI",
            "被定位为「公司方向，而非个人选择」"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "强制使用与工会的 AI 护栏条款形成鲜明对照，说明行业尚未就 AI 边界达成共识。对求职者而言，了解目标公司的 AI 政策正在变成与薪酬同等重要的判断项。"
        }
      ]
    },
    {
      "id": "in-tga-205m",
      "category": "industry",
      "subcategory": "行业数据",
      "title": "TGA 2026 全球直播观看 2.05 亿次，同比涨 20%",
      "summary": "The Game Awards 2026 全球直播观看量达 2.05 亿次，较去年增长 20%；西方观众直播观看上涨 32%，峰值超过 570 万人。游戏颁奖礼正在成为与电竞赛事同量级的全球内容事件。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-18",
      "url": "https://www.gamesindustry.biz/the-game-awards-2026-attracts-205-million-global-livestreams-up-20-from-last-years-figures",
      "image": "https://assetsio.gnwcdn.com/Screenshot-2026-12-18-091445.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "5分钟",
      "hotScore": 91,
      "tags": [
        "TGA 2026",
        "直播数据",
        "行业观察"
      ],
      "content": [
        {
          "title": "数据要点",
          "type": "list",
          "items": [
            "全球直播观看量 2.05 亿次，同比增长 20%",
            "西方观众直播观看上涨 32%",
            "峰值观看人数超过 570 万"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "颁奖礼流量已成宣发必争之地：入选名单公布后的愿望单增量，比奖项本身更能反映商业价值。小团队可把节奏对齐这类节点，而非在嘉宾席位上竞争。"
        }
      ]
    },
    {
      "id": "in-gta55",
      "category": "industry",
      "subcategory": "行业数据",
      "title": "发售三周后《GTA6》仍占玩家 55% 游戏时间，竞品仅恢复四成",
      "summary": "咨询机构 Open World 的后续研究显示，《GTA6》发售三周后仍占据玩家 55% 的游戏时间；同期竞品平均只恢复到发售前时长的 44%。头部产品对注意力的虹吸效应远超常规档期波动。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-18",
      "url": "https://www.gamesindustry.biz/gta-6-still-accounts-for-55-of-players-gaming-time-three-weeks-after-launch-according-to-new-data",
      "image": "https://assetsio.gnwcdn.com/gta-6-cal-hampton-jason-duval.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "6分钟",
      "hotScore": 93,
      "tags": [
        "GTA6",
        "玩家时长",
        "市场数据"
      ],
      "content": [
        {
          "title": "研究要点",
          "type": "list",
          "items": [
            "发售三周后《GTA6》仍占玩家 55% 游戏时间",
            "竞品平均恢复到发售前时长的 44%",
            "同一机构此前已跟踪发售前后的时长变化"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "55% 意味着同期上线的新作实际在与一个「超级应用」抢时间。中小团队更现实的策略是错峰，或把玩法做成与头部产品互补的短时体验。"
        }
      ]
    },
    {
      "id": "in-moon-active",
      "category": "industry",
      "subcategory": "厂商动向",
      "title": "《Coin Master》开发商 Moon Active 再裁 200 人，年内累计约 365 人",
      "summary": "据 GamesIndustry.biz 报道，以色列手游厂商 Moon Active 在创纪录营收之年仍裁减约 200 个岗位，为今年第三轮裁员，全年累计约 365 人。营收高点与裁员并行，反映手游行业对成本效率的持续挤压。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-14",
      "url": "https://www.gamesindustry.biz/coin-master-developer-moon-active-reportedly-cutting-200-jobs-despite-record-revenue-year",
      "image": "https://assetsio.gnwcdn.com/coin%20master%20free%20spins.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "5分钟",
      "hotScore": 88,
      "tags": [
        "Moon Active",
        "裁员",
        "手游行业"
      ],
      "content": [
        {
          "title": "报道要点",
          "type": "list",
          "items": [
            "本轮裁员约 200 人，为今年第三次",
            "2026 年累计裁员约 365 人",
            "发生在公司营收创纪录的年份"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「业绩好仍裁员」说明买量驱动型手游的利润率压力与营收规模脱钩。对想进入手游团队的新人，判断标准应是项目管线稳定性，而非公司账面收入。"
        }
      ]
    },
    {
      "id": "in-halo-lead",
      "category": "industry",
      "subcategory": "厂商动向",
      "title": "Halo Studios 负责人 Pierre Hintze 离任，两名高管接任联合主管",
      "summary": "微软 Halo Studios 负责人 Pierre Hintze 离任，执行制作人 Damon Conn 与运营总监 Angela Hession 被任命为联合主管。同时，Halo 老将 CJ Cowan 加入微软新收购的 Methodical Games，担任新作叙事设计总监。核心团队换血是长线 IP 重启期的高频信号。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-17",
      "url": "https://www.gamesindustry.biz/pierre-hintze-exits-halo-studios-exec-producer-damon-conn-and-director-of-operations-angela-hession-appointed-as-co-heads",
      "image": "https://assetsio.gnwcdn.com/Halo-Studios-Logo.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "5分钟",
      "hotScore": 84,
      "tags": [
        "Halo Studios",
        "微软",
        "人事变动"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Pierre Hintze 卸任 Halo Studios 负责人",
            "Damon Conn 与 Angela Hession 出任联合主管",
            "CJ Cowan 加入 Methodical Games 任新作叙事设计总监"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "经典 IP 重启往往先换指挥再换打法，人事调整比宣称的方向更能说明真实优先级。跟踪一个长线项目，负责人变动是比预告片更可靠的观察点。"
        }
      ]
    },
    {
      "id": "in-tga-wishlist",
      "category": "industry",
      "subcategory": "行业数据",
      "title": "GameDiscoverCo：TGA 后《巫师 4》愿望单涨 145 万，新 IP 指引更值钱",
      "summary": "GameDiscoverCo 统计显示，The Game Awards 2026 之后《巫师 4》Steam 愿望单增加 145 万，《星球大战：旧共和国武士》等既有品牌受带动最明显；Judas 与 Exodus 则是曝光度最高的全新 IP。颁奖礼的流量正更多流向已有认知度的品牌。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-16",
      "url": "https://www.gamesindustry.biz/gamediscoverco-witcher-4-star-wars-kotor-and-other-existing-brands-experienced-most-impact-from-the-game-awards",
      "image": "https://assetsio.gnwcdn.com/witcher4.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "5分钟",
      "hotScore": 85,
      "tags": [
        "TGA 2026",
        "愿望单",
        "GameDiscoverCo"
      ],
      "content": [
        {
          "title": "数据要点",
          "type": "list",
          "items": [
            "《巫师 4》预告片带动 Steam 愿望单增加 145 万",
            "《星球大战：旧共和国武士》等老牌 IP 受关注最多",
            "Judas 与 Exodus 为本届曝光度最高的新 IP"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同样一次曝光，老 IP 的转化效率远高于新面孔。小团队若想借势大型展会，先把已知元素讲清楚，再谈创新，比一上来抛出全新概念更易积累愿望单。"
        }
      ]
    },
    {
      "id": "in-gta-minecraft",
      "category": "industry",
      "subcategory": "行业数据",
      "title": "Ampere：11 月有 230 万《我的世界》玩家转向《GTA6》且未回流",
      "summary": "Ampere Analysis 报告显示，2026 年 11 月约 230 万《我的世界》玩家转向《GTA6》，且当月未回流。《GTA6》成为从长青沙盒游戏中吸走用户最多的新作。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-17",
      "url": "https://www.gamesindustry.biz/gta-6-stole-the-most-players-from-minecraft",
      "image": "https://assetsio.gnwcdn.com/collage-maker-(1).png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": "5分钟",
      "hotScore": 89,
      "tags": [
        "GTA6",
        "Minecraft",
        "用户迁移"
      ],
      "content": [
        {
          "title": "报告要点",
          "type": "list",
          "items": [
            "11 月约 230 万《我的世界》玩家转向《GTA6》",
            "这批用户在当月没有回流",
            "《GTA6》是吸走该游戏用户最多的大作"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "长青产品并非免疫于头部新作，只是流失更分散。做长线运营的团队应把「新作上线窗口」当成常规风险，提前准备回归激励。"
        }
      ]
    },
    {
      "id": "ga-genesis",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《不一样的合成：生生不息》12 月 18 日发售，350 张卡牌合出星辰大海",
      "summary": "国产独立游戏《不一样的合成：生生不息》12 月 18 日登陆 Steam。从水、风、土、石四张牌起步，玩家可探索 350 多种卡牌与 500 多种做法，把聚落发展到智能城市并发射火箭，愿望单此前已破 5000。",
      "source": "Steam 商店",
      "date": "2026-12-18",
      "url": "https://store.steampowered.com/app/4989850/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4989850/b76240f9a3fc9ed1840f85edd087a8a43168ffa0/header.jpg?t=1797543188",
      "badge": "新游",
      "badgeType": "game",
      "readTime": "6分钟",
      "hotScore": 84,
      "tags": [
        "独立游戏",
        "合成玩法",
        "国产"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 18 日发售，首发一周 -10%",
            "350+ 卡牌、500+ 做法，100+ 项科技",
            "支持 13 种语言与 Steam 创意工坊"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把生产链自动化做成合成玩法的核心循环，是降低策略游戏上手门槛的有效设计。小团队用系统深度而非美术堆料建立差异化，值得借鉴。"
        }
      ]
    },
    {
      "id": "ga-lichlords",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《Lich Lords》抢先体验：洛夫克拉夫特风格的巫妖类魂 Roguelite",
      "summary": "《Lich Lords》12 月 18 日进入抢先体验。玩家扮演失去记忆的巫妖，在万物皆欲置其于死地的世界中打造装备组合，对抗巫妖与恐怖怪物。类魂手感与 Roguelite 构筑的叠加是今年独立游戏的高频组合。",
      "source": "Steam 商店",
      "date": "2026-12-18",
      "url": "https://store.steampowered.com/app/3555440/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3555440/405a1aaa4b3f7f18995eb84e3c6799060384bf1a/header.jpg?t=1797508325",
      "badge": "新游",
      "badgeType": "game",
      "readTime": "5分钟",
      "hotScore": 82,
      "tags": [
        "Roguelite",
        "类魂",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 18 日开启抢先体验",
            "洛夫克拉夫特风格的迷宫探索",
            "打造致命装备组合的构筑玩法"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "类魂战斗加 Roguelite 随机化已成为成熟配方，真正的差异点在装备组合的深度。做同类产品时，先想清楚 build 空间再谈美术风格。"
        }
      ]
    },
    {
      "id": "ga-antmill",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《Ant Mill Inc》把蚁群养成做成黑暗增量模拟",
      "summary": "《Ant Mill Inc》12 月 18 日发售，支持中文。这是一款黑暗风格的即时增量式蚁群游戏：喂养蚁巢、壮大蚁群、吞噬世界，在收集食物与升级巢穴中面对远古饥饿。增量玩法与殖民模拟的结合正在成为小体量产品的新宠。",
      "source": "Steam 商店",
      "date": "2026-12-18",
      "url": "https://store.steampowered.com/app/3399660/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3399660/8fb96b1c1cb40a304579f16de9d58a844a840653/header.jpg?t=1797615105",
      "badge": "新游",
      "badgeType": "game",
      "readTime": "5分钟",
      "hotScore": 80,
      "tags": [
        "增量游戏",
        "殖民模拟",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 18 日发售，支持中文",
            "黑暗风格即时增量玩法",
            "喂养蚁巢、升级、发现诡异供品"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "增量游戏的核心是真数增长的节奏设计，蚁群题材天然契合「个体汇聚成整体」的叙事。题材与机制的自我一致性，往往比画面更决定留存。"
        }
      ]
    },
    {
      "id": "ga-dragonup",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《Dragon Up! Together》用双龙协作把平台跳跃做成解谜",
      "summary": "《Dragon Up! Together》12 月 18 日发售，是一款 3D 平台解谜在线合作游戏。玩家可独自操控小龙与幼龙，也能与朋友组队，结合小龙的技艺与幼龙的强悍力量跨越挑战，同时要避免两条龙同时坠落。",
      "source": "Steam 商店",
      "date": "2026-12-18",
      "url": "https://store.steampowered.com/app/4772980/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4772980/7eeaea0c66bbc5184af5c8887c9195441db8032b/header.jpg?t=1797606116",
      "badge": "新游",
      "badgeType": "game",
      "readTime": "5分钟",
      "hotScore": 79,
      "tags": [
        "在线合作",
        "平台解谜",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 18 日发售",
            "3D 平台跳跃与在线合作",
            "双角色能力互补与同步约束"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用「两个角色不能同时坠落」这类简单规则制造协作张力，是低成本高效果的关卡设计。合作玩法的乐趣来自互相牵制，而非单纯分工。"
        }
      ]
    },
    {
      "id": "ga-galaxyunwritten",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《Galaxy Unwritten》把 AI 与太空飞行沙盒结合",
      "summary": "《Galaxy Unwritten》12 月 18 日发售，标签包含人工智能、太空模拟、飞行与沙盒。作为当日 Steam 上架的热门作品之一，它延续了用程序化生成构建可探索宇宙的思路。",
      "source": "Steam 商店",
      "date": "2026-12-18",
      "url": "https://store.steampowered.com/app/5489350/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5489350/96e49bed59ab75c9d1f88c9aba551989a68b1039/header.jpg?t=1797623942",
      "badge": "新游",
      "badgeType": "game",
      "readTime": "5分钟",
      "hotScore": 78,
      "tags": [
        "太空模拟",
        "沙盒",
        "AI"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 18 日发售",
            "融合人工智能与太空模拟标签",
            "飞行与沙盒探索为核心玩法"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "太空沙盒的关键在生成内容的可交互密度，而非星系数量。把 AI 用于生成可玩结构而非背景贴图，才能避免宇宙空旷化。"
        }
      ]
    },
    {
      "id": "ga-endofmagic",
      "category": "games",
      "subcategory": "新游速览",
      "title": "《The End of Magic》以 AI 生成内容做俯视角魔法动作冒险",
      "summary": "《The End of Magic》12 月 18 日发售，是一款俯视角动作冒险游戏，标签明确标注 AI 生成内容。玩家施展法术对抗敌人、打破障碍并拉动远处杠杆，法力耗尽时改用权杖。",
      "source": "Steam 商店",
      "date": "2026-12-18",
      "url": "https://store.steampowered.com/app/5448020/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5448020/c7efbd42f0a26ff7ca8ef506d9ff09fd07d19c90/header.jpg?t=1797537221",
      "badge": "新游",
      "badgeType": "game",
      "readTime": "5分钟",
      "hotScore": 77,
      "tags": [
        "动作冒险",
        "AI生成内容",
        "独立游戏"
      ],
      "content": [
        {
          "title": "游戏要点",
          "type": "list",
          "items": [
            "12 月 18 日发售，暂无中文",
            "俯视角动作冒险",
            "法术与权杖双模式切换"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "商店页主动标注 AI 生成内容，反映平台披露要求正在落地。玩家对 AI 素材的态度分化，透明标注反而比遮掩更利于建立信任。"
        }
      ]
    },
    {
      "id": "os-fennara",
      "category": "opensource",
      "subcategory": "开源宝库",
      "title": "fennara-godot-ai 把 MCP 与原生聊天窗口带进 Godot",
      "summary": "GitHub 新项目 fennara-godot-ai 为 Godot 提供 AI 聊天与智能体工具，同时支持 MCP 协议与内置原生聊天窗口。引擎内 AI 助手正从通用 IDE 插件走向与场景深度耦合的专用工具。",
      "source": "GitHub: fennaraOfficial/fennara-godot-ai",
      "date": "2026-12-18",
      "url": "https://github.com/fennaraOfficial/fennara-godot-ai",
      "image": "https://opengraph.githubassets.com/1/fennaraOfficial/fennara-godot-ai",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": "6分钟",
      "hotScore": 86,
      "tags": [
        "Godot",
        "MCP",
        "AI工具"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "为 Godot 提供 AI 聊天与智能体工具",
            "支持 MCP 协议",
            "内置原生聊天窗口"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "双通道设计（MCP＋原生窗口）照顾了不同工作流：前者接外部智能体，后者降低新手门槛。Godot 生态的 AI 工具正在快速补齐。"
        }
      ]
    },
    {
      "id": "os-ohmygame",
      "category": "opensource",
      "subcategory": "开源宝库",
      "title": "ohmygame 开源「一人 AI 游戏工作室」，把制作能力装进单一应用",
      "summary": "GitHub 新项目 WhiteTowerAI/ohmygame 定位开源 AI 游戏工作室，把游戏画布、素材生成与代码辅助集中到一个应用，采用 Bring Your Own Key 模式。等项目把完整创作链路打包，工具竞争的焦点正从单点能力转向整合体验。",
      "source": "GitHub: WhiteTowerAI/ohmygame",
      "date": "2026-12-18",
      "url": "https://github.com/WhiteTowerAI/ohmygame",
      "image": "https://opengraph.githubassets.com/1/WhiteTowerAI/ohmygame",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": "6分钟",
      "hotScore": 84,
      "tags": [
        "AI游戏",
        "开源工具",
        "一人工作室"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "把游戏画布与 AI 创作能力整合到单一应用",
            "采用自带密钥（BYOK）模式",
            "面向个人开发者的一人工作室定位"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "工具链的整合度正在取代单点能力成为差异化关键。对个人开发者来说，减少在多个工具间搬运素材的摩擦，比某个功能的参数领先更有实际价值。"
        }
      ]
    },
    {
      "id": "os-gameworld",
      "category": "opensource",
      "subcategory": "开源宝库",
      "title": "GameWorld 用 34 款网页游戏与 170 项任务评测多模态游戏智能体",
      "summary": "GitHub 项目 GameWorld 是面向多模态游戏智能体的基准：在 34 款浏览器游戏中设置 170 项任务，以最终游戏状态而非主观 opinion 打分。这类可复现评测正在替代「看着像」的主观判断。",
      "source": "GitHub: gameworld-project/GameWorld",
      "date": "2026-12-18",
      "url": "https://github.com/gameworld-project/GameWorld",
      "image": "https://opengraph.githubassets.com/1/gameworld-project/GameWorld",
      "badge": "开源",
      "badgeType": "ai",
      "readTime": "6分钟",
      "hotScore": 87,
      "tags": [
        "AI评测",
        "游戏智能体",
        "基准"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "覆盖 34 款浏览器游戏、170 项任务",
            "以最终游戏状态作为评分依据",
            "面向多模态智能体与 vLLM 评测场景"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用可验证的游戏状态打分，比让模型自评或人工观感更可靠。做游戏 AI 的团队可借鉴这种「结果可判定」的评测设计思路。"
        }
      ]
    },
    {
      "id": "os-autopilot",
      "category": "opensource",
      "subcategory": "开源宝库",
      "title": "Autopilot 做持续学习的实时试玩系统，支持 UE5、Unity 6 与 Godot 4",
      "summary": "GitHub 项目 Autopilot 是一套可持续学习的实时试玩系统：安装进游戏工程后，它会探索关卡、测试玩法并逐轮改进自己的试玩策略，支持 Unreal Engine 5、Unity 6 与 Godot 4。",
      "source": "GitHub: ramenvr/autopilot",
      "date": "2026-12-18",
      "url": "https://github.com/ramenvr/autopilot",
      "image": "https://opengraph.githubassets.com/1/ramenvr/autopilot",
      "badge": "开源",
      "badgeType": "ai",
      "readTime": "7分钟",
      "hotScore": 89,
      "tags": [
        "自动试玩",
        "QA",
        "游戏智能体"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "可持续学习的实时试玩系统",
            "自动探索关卡并测试玩法",
            "支持 UE5、Unity 6、Godot 4 三大引擎"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 QA 从脚本回归推进到「智能体持续试玩」，能覆盖人工测不到的边界路径。对人力紧张的学生团队，这类工具的价值高于一次性演示。"
        }
      ]
    },
    {
      "id": "os-cinetic",
      "category": "opensource",
      "subcategory": "开源宝库",
      "title": "cinetic 用代码生成电影级发布预告片",
      "summary": "GitHub 项目 Leonxlnx/cinetic 主打「用代码导演电影级发布影片与动态设计」，基于 Remotion 与编码智能体工作流。把发布物料纳入版本控制，正在成为技术团队的低成本实践。",
      "source": "GitHub: Leonxlnx/cinetic",
      "date": "2026-12-16",
      "url": "https://github.com/Leonxlnx/cinetic",
      "image": "https://opengraph.githubassets.com/1/Leonxlnx/cinetic",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": "5分钟",
      "hotScore": 81,
      "tags": [
        "Remotion",
        "动态设计",
        "发布物料"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "用代码生成电影级发布影片",
            "基于 Remotion 等动态设计工具",
            "面向编码智能体工作流"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把宣传片做成可复现的代码资产，意味着改一处文案不必重剪整片。游戏团队做版本预告时，这种工程化思路能省下大量重复劳动。"
        }
      ]
    },
    {
      "id": "os-gemini-skills",
      "category": "opensource",
      "subcategory": "开源宝库",
      "title": "Google 官方发布 gemini-skills，规范 Gemini API 与智能体交互技能",
      "summary": "Google 在 GitHub 开源 google-gemini/gemini-skills，收录面向 Gemini API、SDK 以及模型与智能体交互的技能集。官方技能库的出现，说明「技能包」正在成为模型能力的标准分发格式。",
      "source": "GitHub: google-gemini/gemini-skills",
      "date": "2026-12-18",
      "url": "https://github.com/google-gemini/gemini-skills",
      "image": "https://opengraph.githubassets.com/1/google-gemini/gemini-skills",
      "badge": "开源",
      "badgeType": "ai",
      "readTime": "6分钟",
      "hotScore": 85,
      "tags": [
        "Gemini",
        "技能包",
        "官方开源"
      ],
      "content": [
        {
          "title": "项目要点",
          "type": "list",
          "items": [
            "Google 官方维护的技能集合",
            "覆盖 Gemini API 与 SDK 使用",
            "包含模型与智能体交互模式"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "官方技能库是学习 API 最佳实践的一手材料，比二手教程更贴近真实调用约定。想做 AI 游戏工具的开发者应优先读这类源。"
        }
      ]
    },
    {
      "id": "tu-urp-perf",
      "category": "tutorials",
      "subcategory": "实战教程",
      "title": "Unity URP 性能配置官方清单：从 MSAA 到 SRP Batcher 的逐项取舍",
      "summary": "Unity 官方 6000.1 文档给出 URP 性能配置清单：降低或关闭 MSAA、禁用 Terrain Holes、启用 SRP Batcher、移动端关闭 LOD Cross Fade、把 Additional Lights 设为 Disabled 或 Per Vertex。逐项对应明确的带宽或 CPU 开销。",
      "source": "Unity 官方文档",
      "date": "2026-12-18",
      "url": "https://docs.unity3d.com/6000.1/Documentation/Manual/urp/configure-for-better-performance.html",
      "image": "https://unity3d.com/files/images/ogimg.jpg",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "8分钟",
      "hotScore": 88,
      "tags": [
        "Unity",
        "URP",
        "性能优化"
      ],
      "content": [
        {
          "title": "清单要点",
          "type": "list",
          "items": [
            "降低或关闭 MSAA 以减少带宽拷贝",
            "启用 SRP Batcher 降低绘制调用开销",
            "移动端关闭 LOD Cross Fade 避免 alpha 测试",
            "附加光源设为 Disabled 或 Per Vertex"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这份清单的价值在于把每个开关的成本讲清楚，而不是笼统说「优化性能」。新手应逐项在目标机型上验证，别照搬桌面端配置。"
        }
      ]
    },
    {
      "id": "tu-profiling-budget",
      "category": "tutorials",
      "subcategory": "实战教程",
      "title": "面向 Godot、Unity、Unreal 的性能分诊与预算表",
      "summary": "开源技能库 awesome-gamedev-agent-skills 中的性能章节给出跨引擎框架：先用 CPU/GPU 分诊确定瓶颈，再按对象池、批处理、分配与 GC、资产预算逐层处理，并附桌面与移动的贴图、三角面、绘制调用参考值。",
      "source": "GitHub: gamedev-skills/awesome-gamedev-agent-skills",
      "date": "2026-12-18",
      "url": "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
      "image": "https://opengraph.githubassets.com/1/gamedev-skills/awesome-gamedev-agent-skills",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "9分钟",
      "hotScore": 90,
      "tags": [
        "性能分析",
        "GPU分诊",
        "资产预算"
      ],
      "content": [
        {
          "title": "框架要点",
          "type": "list",
          "items": [
            "先比较 CPU 帧时与 GPU 帧时确定瓶颈方向",
            "高频短命对象用对象池预分配",
            "相同网格用 GPU Instancing 或 MultiMesh",
            "移动端贴图预算 1024–2048，绘制调用控制在数百级"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「先分诊再动手」是这份资料最值得记住的一条：GPU 受限时优化 C# 不会提升帧率。把预算写成硬指标，比事后救火更有效。"
        }
      ]
    },
    {
      "id": "tu-cowork-perf",
      "category": "tutorials",
      "subcategory": "实战教程",
      "title": "游戏性能优化完整指南：诊断框架与快速清单",
      "summary": "GitHub 项目 CoWork-OS 的游戏性能指南整理了四步诊断框架（CPU、GPU、内存、I/O 瓶颈）、目标帧时预算（60fps 为 16.67ms）以及渲染、贴图、着色器、遮挡剔除的具体做法。",
      "source": "GitHub: CoWork-OS/CoWork-OS",
      "date": "2026-12-18",
      "url": "https://github.com/CoWork-OS/CoWork-OS",
      "image": "https://opengraph.githubassets.com/1/CoWork-OS/CoWork-OS",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "8分钟",
      "hotScore": 85,
      "tags": [
        "性能优化",
        "帧时预算",
        "遮挡剔除"
      ],
      "content": [
        {
          "title": "指南要点",
          "type": "list",
          "items": [
            "四类瓶颈：CPU、GPU、内存、I/O",
            "目标帧时 60fps = 16.67ms",
            "静态批处理与 GPU 实例化降低绘制调用",
            "按平台设定贴图分辨率与压缩格式"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把帧时换算成毫秒预算，能让优化目标从「流畅」变成可测量数字。学生项目尤其应尽早建立这种量化习惯。"
        }
      ]
    },
    {
      "id": "tu-mdn-games",
      "category": "tutorials",
      "subcategory": "实战教程",
      "title": "MDN Game Development：浏览器游戏开发的系统入口",
      "summary": "MDN 的游戏开发专区提供从 2D 画布、WebGL 到 WebRTC 多人游戏的系统教程，并强调可访问性与跨平台发布。作为常青学习资源，它适合补全浏览器游戏的技术地图。",
      "source": "MDN Web Docs",
      "date": "2026-12-18",
      "url": "https://developer.mozilla.org/en-US/docs/Games",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "7分钟",
      "hotScore": 80,
      "tags": [
        "MDN",
        "Web游戏",
        "常青资源"
      ],
      "content": [
        {
          "title": "资源要点",
          "type": "list",
          "items": [
            "覆盖 Canvas、WebGL 与 WebAudio 基础",
            "含 2D 与 3D 游戏的实现路径",
            "强调可访问性与跨平台部署"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "浏览器游戏的知识体系在 MDN 上最成体系，且不受框架版本更替影响。想做小游戏快速验证想法，从这里起步比追框架更高效。"
        }
      ]
    },
    {
      "id": "tu-graphics-frontier",
      "category": "tutorials",
      "subcategory": "实战教程",
      "title": "图形学顶会落地样本：从「计算画面」到「计算世界」",
      "summary": "GameLook 梳理 SIGGRAPH Asia 2026 上腾讯游戏公共技术线的分享：Motus AI 攻坚角色动画全链路，MagicLomix 与 MagicDawn 探索 AI 原生 3DGS 引擎，ARC Lab 深挖视觉世界模型与三维空间记忆。",
      "source": "GameLook",
      "date": "2026-12-18",
      "url": "http://www.gamelook.com.cn/2026/12/608246",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "9分钟",
      "hotScore": 87,
      "tags": [
        "SIGGRAPH",
        "3DGS",
        "世界模型"
      ],
      "content": [
        {
          "title": "技术线索",
          "type": "list",
          "items": [
            "Motus AI 覆盖角色动画生产与实时交互",
            "MagicLomix 探索 AI 原生 3DGS 引擎",
            "ARC Lab 研究视觉世界模型与三维空间记忆"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "前沿图形学的落地标准不是单帧逼真度，而是能否进入可编辑、可迭代的生产管线。理解这条判据，比追具体论文更能判断技术成熟度。"
        }
      ]
    },
    {
      "id": "tu-shader-perf",
      "category": "tutorials",
      "subcategory": "实战教程",
      "title": "Unity 着色器运行时性能：先搬计算到顶点，再谈精度压缩",
      "summary": "Unity 文档建议：把计算从像素着色器移到顶点着色器或脚本，Cg/HLSL 中尽量使用 half 与 fixed 精度，世界坐标与纹理坐标保留 float，并谨慎使用 alpha 测试以免在 PowerVR 架构上变慢。",
      "source": "Unity 官方文档",
      "date": "2026-12-18",
      "url": "https://docs.unity3d.com/2021.1/Documentation/Manual/SL-ShaderPerformance.html",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": "8分钟",
      "hotScore": 83,
      "tags": [
        "Shader",
        "移动GPU",
        "精度"
      ],
      "content": [
        {
          "title": "优化要点",
          "type": "list",
          "items": [
            "把计算从像素着色器移到顶点或脚本",
            "世界坐标与 UV 用 float，其余从 half 起步",
            "PowerVR 架构上 alpha 测试代价高"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "精度选择与硬件强相关：桌面 GPU 常把 float/half 一视同仁，移动端才真正节省功耗。任何结论都要回到目标机型实测。"
        }
      ]
    },
    {
      "id": "ai-glm54",
      "category": "ai",
      "subcategory": "AI前沿",
      "title": "智谱 GLM-5.4 换 Loop Transformer：700 亿参数对标 2~3T 模型",
      "summary": "在 2026 中国游戏产业年会上，智谱高级副总裁吴玮杰介绍 GLM-5.4：换用 Loop Transformer 架构并加入视觉理解后，以 700 多亿参数实现对标 2~3T 模型的编程体感，在视觉复刻与长程任务上表现突出。",
      "source": "GameLook",
      "date": "2026-12-17",
      "url": "http://www.gamelook.com.cn/2026/12/608936",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": "8分钟",
      "hotScore": 92,
      "tags": [
        "GLM-5.4",
        "Loop Transformer",
        "游戏研发"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "GLM-5.4 采用 Loop Transformer 架构",
            "700 多亿参数对标 2~3T 模型编程体感",
            "加入视觉理解，强调视觉 Coding 与长程任务"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "参数规模不再是唯一竞争维度，架构与训练目标正在改变性价比曲线。对预算有限的游戏团队，这类中等规模模型的落地价值更高。"
        }
      ]
    },
    {
      "id": "ai-codely",
      "category": "ai",
      "subcategory": "AI前沿",
      "title": "Unity 中国 Codely 每天发一个版本，已接入 7 款国产大模型",
      "summary": "Unity 中国 AI 产研负责人顾申华在产业年会披露：8 月发布的 Coding Agent Codely 已接入 7 款主流国产大模型，基本每天发一个版本，覆盖项目管理、代码开发、资产生成、引擎操作、自动试玩到云端发行。",
      "source": "GameLook",
      "date": "2026-12-17",
      "url": "http://www.gamelook.com.cn/2026/12/608929",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": "8分钟",
      "hotScore": 91,
      "tags": [
        "Unity",
        "Codely",
        "Coding Agent"
      ],
      "content": [
        {
          "title": "实践要点",
          "type": "list",
          "items": [
            "Codely 接入 7 款主流国产大模型",
            "保持每日发版的高频迭代节奏",
            "覆盖工程、资产、试玩与云端发行全链路"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "让模型理解工程、引擎反馈真实状态、多个代理并行协作，是 AI 真正进入生产管线的三个前提。缺任一环都停留在演示层面。"
        }
      ]
    },
    {
      "id": "ai-gptlive12",
      "category": "ai",
      "subcategory": "AI前沿",
      "title": "OpenAI 推出 GPT-Live-1.2：全双工视频走进 API",
      "summary": "OpenAI 于 12 月 18 日推出 GPT-Live-1.2，在语音对话中可同时接收实时摄像头画面或共享屏幕，采用全双工架构实现「听、说、看」并行，并通过 API 开放给开发者构建实时交互智能体。",
      "source": "Unite.AI / AIBriefs",
      "date": "2026-12-18",
      "url": "https://unite.ai/zh-cn/series/artificial-intelligence",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": "7分钟",
      "hotScore": 90,
      "tags": [
        "GPT-Live-1.2",
        "全双工",
        "实时视觉"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "12 月 18 日发布，成为多档套餐默认语音模型",
            "支持语音对话中接收实时摄像头与屏幕画面",
            "通过 OpenAI API 开放全双工视频"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "实时视频输入让智能体从「看一张图」走向「看一段过程」。游戏 NPC 若要理解玩家操作上下文，这类连续感知能力是关键基础设施。"
        }
      ]
    },
    {
      "id": "ai-coze-turbo",
      "category": "ai",
      "subcategory": "AI前沿",
      "title": "火山方舟上架 Coze 2.2 Turbo：Coding 与 Agent 双线增强，游戏开发场景已验证",
      "summary": "火山方舟 12 月模型公告显示，字节跳动上架 Coze 系列首款模型 coze-2-2-turbo：面向企业生产场景，在 Coding 与 Agent 两条主线同步增强，Token 效率进一步提升。官方称已在全栈开发、游戏开发、芯片开发等工程场景完成客户验证。",
      "source": "火山方舟官方文档",
      "date": "2026-12-18",
      "url": "https://ark.volcengine.com/docs/model-release-announcement",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": "7分钟",
      "hotScore": 87,
      "tags": [
        "Coze 2.2 Turbo",
        "火山方舟",
        "Coding Agent"
      ],
      "content": [
        {
          "title": "模型要点",
          "type": "list",
          "items": [
            "Coze 系列首款模型，coze-2-2-turbo-261215",
            "Coding 与 Agent 双主线增强，Token 效率提升",
            "官方称已在全栈、游戏与芯片开发场景验证"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把游戏开发列为已验证场景，说明模型厂商开始按垂直行业交付而非通用跑分。选型时应看目标场景的实测表现，而不是榜单综合分。"
        }
      ]
    },
    {
      "id": "ai-game-model-rank",
      "category": "ai",
      "subcategory": "AI前沿",
      "title": "游戏开发模型榜：GPT-6.3 Astra 领跑，开源模型挤进前十",
      "summary": "AgentKernel 12 月 18 日更新的游戏开发模型榜显示，GPT-6.3 Astra 以 1650 Elo 居首，Claude Fable 5.2 与 Claude Opus 5.5 紧随其后；Thinking Machines 的开源模型 Inkling 2 Small 以 1393 分进入第六。",
      "source": "AgentKernel",
      "date": "2026-12-18",
      "url": "https://www.agentkernel.si/best-ai/game-development",
      "image": "https://www.agentkernel.si/og.png",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": "6分钟",
      "hotScore": 86,
      "tags": [
        "模型排名",
        "游戏开发",
        "开源模型"
      ],
      "content": [
        {
          "title": "榜单要点",
          "type": "list",
          "items": [
            "GPT-6.3 Astra 1650 Elo 居首",
            "Claude Fable 5.2、Opus 5.5 分列二三位",
            "开源 Inkling 2 Small 以 1393 分进入第六"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "榜单采用结果 Elo 而非参数对比，更贴近实际产出质量。开源模型进入前十，意味着预算有限的团队也有了可用的高性价比选项。"
        }
      ]
    },
    {
      "id": "ai-enterprise-token",
      "category": "ai",
      "subcategory": "AI前沿",
      "title": "OpenAI 企业报告：智能体产品输出 Token 占比半年从 38% 升至 76%",
      "summary": "OpenAI 企业 AI 展望报告显示，截至 2026 年 11 月底，ChatGPT Work、Codex 等智能体产品产生的输出 Token 占企业客户相关产品总输出的 76%，六个月前为 38%，一年前仅 3%。所研究行业中该比例均超过 50%，制造业达 82%。",
      "source": "新华网（云南网转载）",
      "date": "2026-12-18",
      "url": "https://news.yunnan.cn/system/2026/12/18/034224117.shtml",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": "6分钟",
      "hotScore": 86,
      "tags": [
        "OpenAI",
        "企业应用",
        "Token占比"
      ],
      "content": [
        {
          "title": "报告要点",
          "type": "list",
          "items": [
            "智能体产品输出 Token 占比达 76%，六个月前为 38%",
            "所研究行业该比例均超过 50%，制造业 82%",
            "金融与保险业为 62%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Token 占比的跃升说明企业负载正从「人问模型答」转向「智能体连续执行」。做游戏工具链时，要按智能体高频调用来设计成本与接口，而不是按人工点击估算。"
        }
      ]
    },
    {
      "id": "co-netease-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "网易互娱 2027 届秋招开放：引擎、图形开发与技术美术岗位在列",
      "summary": "网易互娱 2027 届校园招聘持续进行，面向 2027 届毕业生，广州、杭州、上海多地可选。技术方向开放游戏引擎研发、图形开发、技术美术（PCG 向）、客户端与服务端研发、AI Agent 等岗位。",
      "source": "高校就业网（网易互娱招聘公告）",
      "date": "2026-12-18",
      "url": "https://cqu.cqbys.com/campus/view/id/733453",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": "6分钟",
      "hotScore": 85,
      "tags": [
        "网易互娱",
        "2027校招",
        "引擎图形岗"
      ],
      "content": [
        {
          "title": "岗位要点",
          "type": "list",
          "items": [
            "面向 2027 届海内外应届毕业生",
            "技术类含引擎、图形学、客户端、服务端、AI 算法",
            "美术类含原画、3D 建模、特效、技术美术"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "引擎与图形岗连续多届出现在头部厂商校招名单里，说明底层能力仍是稀缺项。学生在校期间打磨一个可演示的渲染或工具项目，比堆砌实习数量更有说服力。"
        }
      ]
    },
    {
      "id": "co-mihoyo-render",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "米哈游 2027 校招游戏渲染开发岗：C++ 与现代图形 API 是硬门槛",
      "summary": "米哈游 2027 校招放出「游戏渲染开发」岗位，面向 2026 年 9 月至 2027 年 8 月毕业生，工作地上海。职责覆盖光照、阴影、后处理等引擎核心渲染模块，要求熟悉 DirectX、Vulkan 或 OpenGL 至少一种图形 API 与 Shader 语言。",
      "source": "牛客网（米哈游校招信息）",
      "date": "2026-12-18",
      "url": "https://m.nowcoder.com/feed/main/detail/a0c30ec8a5c743e181e83ec2c70b1d79",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": "6分钟",
      "hotScore": 84,
      "tags": [
        "米哈游",
        "渲染开发",
        "校招"
      ],
      "content": [
        {
          "title": "岗位要点",
          "type": "list",
          "items": [
            "负责引擎核心渲染模块开发与维护",
            "实现光照、阴影、后处理等全局效果",
            "要求 C++ 基础与至少一种现代图形 API"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把图形 API 与 Shader 写成明确门槛，说明校招筛选更看基础而非项目包装。想冲渲染岗的学生，应尽早用 Vulkan 或 DirectX 做出可展示的小型渲染器。"
        }
      ]
    },
    {
      "id": "co-jibite-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "吉比特 & 雷霆游戏 2027 秋招上新：客户端开发等技术岗在投",
      "summary": "吉比特与雷霆游戏 2027 秋招放出新岗位，包含技术中台客户端开发工程师，工作地深圳与厦门。公司旗下《问道》《一念逍遥》《杖剑传说》等产品持续运营，面向 27 届应届毕业生开放。",
      "source": "高校就业网（吉比特招聘公告）",
      "date": "2026-12-10",
      "url": "https://ejob.dhu.edu.cn/single/2026/12/10/2612101023555241085819111514160682210002.html",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": "5分钟",
      "hotScore": 80,
      "tags": [
        "吉比特",
        "雷霆游戏",
        "2027校招"
      ],
      "content": [
        {
          "title": "岗位要点",
          "type": "list",
          "items": [
            "新增技术中台客户端开发工程师等岗位",
            "工作地深圳、厦门",
            "面向 2027 届应届毕业生"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "成熟产品线公司持续放出技术岗，说明长线运营同样需要稳定工程投入。求职时别只盯新项目，能持续迭代的存量产品更能积累工程经验。"
        }
      ]
    },
    {
      "id": "co-mixjam-shibuya",
      "category": "contest",
      "subcategory": "赛事日历",
      "title": "MIxJAM SHIBUYA 开放参展申请：2027 年 2—3 月举办，1 月 17 日截止",
      "summary": "MIXI Global Investments 与 Skeleton Crew Studio 于 12 月 17 日开放 MIxJAM SHIBUYA 参展申请，活动 2027 年 2 月至 3 月举办，主会场 3 月 20 日在东京涩谷，报名免费、1 月 17 日截止，个人与至多五人团队均可参加。",
      "source": "Yomimono（据 4Gamer.net）",
      "date": "2026-12-17",
      "url": "https://yomimono.id/mixjam-shibuya-opens-exhibitor-applications-for-february-2027-indie-festival",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": "6分钟",
      "hotScore": 79,
      "tags": [
        "MIxJAM",
        "独立游戏展",
        "东京涩谷"
      ],
      "content": [
        {
          "title": "赛程信息",
          "type": "list",
          "items": [
            "2026 年 12 月 17 日开放参展申请",
            "报名 2027 年 1 月 17 日截止，免费",
            "主文化节 2027 年 3 月 20 日在东京涩谷举办"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这类活动把两个月的准备期与主展同等看重，入场门槛在过程而非成品。新手团队可把参展当作外部 deadline，用展示倒逼作品完成度。"
        }
      ]
    }
  ]
};
