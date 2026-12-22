window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-23",
    "weekday": "星期三",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-23 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Anthropic 发布 Opus 5.6 与 Sonnet 5.6，Claude 3D Builds 进入 Beta，API 价格不变",
      "网易《Destiny: Rising》定档 2 月 21 日停服，1047 Games 转向 10 美元以下买断小游戏",
      "NVIDIA 开源 NitroGen 游戏基础模型，4 万小时千款游戏训练带来最高 52% 迁移提升",
      "Godot 4.8 将 C# 基线升至 .NET 10，Unity 官方 GPU 优化与 URP 瓶颈实验清单更新",
      "《Zodiaks》《DeckTerra》12 月 23 日发售，Unity 中国 2027 校招开放引擎与 AI Agent 岗"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "The Bus 12 月更新升级至 5.8，着色器编译与照明效率改善",
        "badge": "v5.8",
        "color": "#2563eb"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6.7 LTS 主推，官方更新 GPU 与移动端优化指南",
        "badge": "v6.7 LTS",
        "color": "#0891b2"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 稳定版要求 .NET 10，MCP 工具链同步适配",
        "badge": "v4.8",
        "color": "#7c3aed"
      },
      {
        "name": "AI 工具",
        "type": "工具链",
        "status": "Opus 5.6 与 3D Builds 上线，NitroGen 游戏基础模型开源",
        "badge": "HOT",
        "color": "#059669"
      }
    ]
  },
  "hero": {
    "id": "hero-claude-opus-56",
    "category": "ai",
    "categoryName": "AI前沿",
    "tag": "AI 前沿",
    "title": "Anthropic 发布 Opus 5.6 与 Sonnet 5.6：空间理解与代码能力同步上台阶，3D Builds 进入测试",
    "summary": "Anthropic 于 12 月 21 日推出 Claude Opus 5.6 与 Sonnet 5.6，API 定价维持上一代水平，Sonnet 5.6 成为免费用户默认模型。Opus 5.6 在 AA Intelligence Index v5.1 拿到 65 分，官方强调其在 3D 建模、模拟与前端视觉上的提升，并同步开放 Claude 3D Builds 测试。对游戏开发者来说，模型把「写代码—调工具—出可运行 3D 原型」的距离又压缩了一截。",
    "image": "https://assets.claude.com/a39e96880e09f416deea71dc0fb832b6be3aab3a.jpg",
    "source": "Anthropic 官方公告",
    "date": "2026-12-23",
    "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
    "readTime": 9,
    "hotScore": 96,
    "tags": [
      "Claude Opus 5.6",
      "Sonnet 5.6",
      "3D Builds",
      "软件工程"
    ],
    "content": [
      {
        "title": "官方确认的信息",
        "type": "list",
        "items": [
          "Opus 5.6 与 Sonnet 5.6 于 2026 年 12 月 21 日全平台上线，API 价格不变：Opus 5.6 每百万 Token 输入 4 美元、输出 20 美元；Sonnet 5.6 为 2 美元与 10 美元",
          "Opus 5.6 在 AA Intelligence Index v5.1 综合智能指数得 65 分，FrontierCode 2.0 Main 57.6%、Terminal-Bench 4.1 73.0%；Sonnet 5.6 成为 claude.ai 免费方案默认模型",
          "官方强调视觉与空间理解提升，覆盖 3D 模型生成、仿真与前端开发；两类模型同步进入 Claude Duet 智能体，Claude 3D Builds 以 Beta 形式向 Pro/Max/Ultra 用户开放",
          "知识截止时间为 2026 年 10 月，两款模型均以文本输出为主，可通过编写代码、调用 Blender 等工具生成视觉与 3D 结果"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "值得关注的不是榜单分数，而是「代码即创作介质」这条路径被再次验证：用程序加工具做物理仿真与可交互 3D 场景，比等待专用视频/3D 生成模型更可控、也更容易接进现有管线。对开发者而言，把模型当作能反复跑验证的协作者，同时保留对架构、手感与最终画面的审查权，才是稳妥用法。"
      }
    ]
  },
  "items": [
    {
      "id": "in-destiny-rising",
      "category": "industry",
      "subcategory": "产品停服",
      "title": "网易与 Bungie 合作的《Destiny: Rising》定档 2 月 21 日停服，上线不足两年",
      "summary": "网易研发、Bungie 授权的移动端服务型游戏《Destiny: Rising》已全平台下架并关闭充值与新注册，公告称将于 2027 年 2 月 21 日停止运营。第三方 AppMagic 估算其累计内购收入约 1400 万美元、下载 490 万次。IP 授权并不能替代长线内容供给。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-23",
      "url": "https://www.gamesindustry.biz/netease-live-service-title-destiny-rising-to-cease-operations-in-february-2027",
      "image": "https://assetsio.gnwcdn.com/destiny-rising_V6LnbB9.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "停服",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "网易",
        "Bungie",
        "长线运营"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "2024 年 10 月公布、2025 年 8 月登陆 Android 与 iOS，2027 年 2 月 21 日停服",
            "目前各平台已下架，游戏内货币购买与新用户注册同步关闭",
            "AppMagic 估算累计内购约 1400 万美元、下载量 490 万次（第三方估算，非官方财报数字）",
            "网易与 Bungie 的合作始于 2018 年，网易当时投资超 1 亿美元取得少数股权"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "大厂授权与成熟 IP 只能降低冷启动成本，留存的决定性变量仍是版本节奏与内容产能。立项阶段先把「停服成本」和长期内容预算算清，比开服时堆营销更现实。"
        }
      ]
    },
    {
      "id": "in-bleszinski-ai",
      "category": "industry",
      "subcategory": "开发者表态",
      "title": "《战争机器》主创称多数开发者已用 AI，却少有人公开承认",
      "summary": "Cliff Bleszinski 在 12 月 21 日的行业讨论中称，绝大多数开发者已经在使用 AI 工具，但「没人愿意承认」。他提议在作品与流程说明中使用「AI-assisted」标签做透明披露。工具普及与话语权之间的落差，正在变成团队管理问题。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-23",
      "url": "https://www.gamesindustry.biz/gears-of-war-creator-cliff-bleszinski-says-vast-majority-of-devs-are-using-ai-though-nobodys-willing-to-admit-theyre-doing-it",
      "image": "https://assetsio.gnwcdn.com/Screenshot-2026-12-21-134357.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "观点",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "AI 披露",
        "行业讨论",
        "制作流程"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Bleszinski 表示「绝大多数」开发者正在使用 AI，但公开承认者很少",
            "他主张用「AI-assisted」这类明确措辞披露 AI 在开发中的参与位置",
            "该表态发布于 12 月 21 日，属于个人观点而非行业统计口径"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "是否使用工具早已不是焦点，能不能说清用在了哪一环才是。团队内部建立一份简明的 AI 使用清单（资产、代码、测试各自标注），比事后争议更省事。"
        }
      ]
    },
    {
      "id": "in-1047-indie",
      "category": "industry",
      "subcategory": "工作室转型",
      "title": "《Splitgate》团队缩至约 25 人，放弃服务型射击转向 10 美元以下买断小游戏",
      "summary": "1047 Games 在复盘后公布下一步方向：停止开发竞技类服务型射击，转向「一次买断、永久拥有、多数低于 10 美元」的中小体量游戏，全部采用点对点联机、不设服务型路线图。团队从 90 人规模收缩到约 25 人。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-23",
      "url": "https://www.gamesindustry.biz/were-a-small-team-with-no-server-costs-we-dont-need-to-sell-millions-splitgate-dev-1047-games-abandons-live-service-titles-to-focus-on-budget-priced-indies",
      "image": "https://assetsio.gnwcdn.com/1047-games.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "转型",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "1047 Games",
        "独立游戏",
        "成本结构"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "新作定位为买断制、多数定价低于 10 美元，跨多种类型做原型",
            "全部采用 peer-to-peer 联机，没有长期服务型内容规划，也不依赖大玩家基数",
            "联合创始人复盘称此前无力承担 90 人团队薪资，当前规模约 25 人"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「无服务器成本」变成设计约束，反而换回了题材与玩法的试验空间。对中小团队来说，先定成本天花板再定玩法，往往比先画大饼更容易活下来。"
        }
      ]
    },
    {
      "id": "in-void-label",
      "category": "industry",
      "subcategory": "发行布局",
      "title": "《Ready or Not》开发商 Void Interactive 自设发行厂牌，首发衍生作",
      "summary": "Void Interactive 宣布成立发行厂牌，首款作品为衍生项目《Warrants: A Ready or Not Story》，并表示将为具有独特玩法与原创意向的团队提供资金与发行支持。开发者兼发行人的模式在 2026 年继续扩散。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-23",
      "url": "https://www.gamesindustry.biz/ready-or-not-dev-void-interactive-is-the-latest-indie-to-launch-a-publishing-label-starting-with-spinoff-warrants-a-ready-or-not-story",
      "image": "https://assetsio.gnwcdn.com/void-share.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "发行",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Void Interactive",
        "独立发行",
        "IP 衍生"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Void Interactive 推出自有发行厂牌，首个项目为《Warrants: A Ready or Not Story》",
            "官方表述称希望发掘「独特方法与原创想法」，并提供资金支持",
            "该消息由 GamesIndustry.biz 于 12 月 21 日报道"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "成熟工作室做发行，本质是把自己踩过的制作坑变成对后来者的筛选与辅导能力。对独立开发者而言，这类厂牌的试错容忍度通常高于传统发行商，值得纳入融资清单。"
        }
      ]
    },
    {
      "id": "in-jobs-roundup",
      "category": "industry",
      "subcategory": "人事变动",
      "title": "12 月游戏业人事盘点：Cyan Worlds 联合创始人 Rand Miller 退休，多名高管换岗",
      "summary": "GamesIndustry.biz 12 月人事汇总显示，《神秘岛》开发商 Cyan Worlds 联合创始人 Rand Miller 退休，Hannah Gamiel 出任联合工作室负责人兼 CEO；同期 Bethesda Softworks、育碧也有制作与创新高管调整。老一代创作者退场与管理层重组同步发生。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-23",
      "url": "https://www.gamesindustry.biz/jobs-roundup-december-2026-twin-harbour-interactive-appoints-philip-brook-as-ceo",
      "image": "https://assetsio.gnwcdn.com/Screenshot-2026-12-21-081024.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "人事",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Cyan Worlds",
        "管理层",
        "12月汇总"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Cyan Worlds 联合创始人 Rand Miller 退休，Hannah Gamiel 获任 CEO",
            "Michelle Bizzarro 加入 Bethesda Softworks 任制作高级副总裁，Yves Jacquier 出任育碧创新高级副总裁",
            "Twin Harbour Interactive 任命 Philip Brook 为首席执行官"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "人事变动往往比财报更早反映路线调整：创新与制作线同时补人，意味着下一阶段更看重可交付管线。求职时跟踪这些岗位流向，比只看招聘数量更能判断团队稳定性。"
        }
      ]
    },
    {
      "id": "in-year-in-numbers",
      "category": "industry",
      "subcategory": "年度数据",
      "title": "GamesIndustry.biz 发布 2026 数字年报：销售、营销与社区触达一张图盘点",
      "summary": "GamesIndustry.biz 于 12 月 22 日发布年度信息图「Year In Numbers 2026」，集中呈现全年销售、营销与社区触达的关键指标，作为年末行业复盘的一手汇总材料。年度数据适合用来校准预期，而不是替代具体项目分析。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-23",
      "url": "https://www.gamesindustry.biz/gamesindustrybiz-presents-the-year-in-numbers-2026-year-in-review",
      "image": "https://assetsio.gnwcdn.com/Untitled-Design-(3)_Hzmd5AH.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "年报",
      "badgeType": "business",
      "readTime": 4,
      "hotScore": 82,
      "tags": [
        "年度盘点",
        "行业数据",
        "营销"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "发布于 2026 年 12 月 22 日，形式为一页年度信息图",
            "覆盖销售、营销与社区触达三个维度的汇总指标",
            "属媒体年度整理，具体口径以原图与来源标注为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "做年度复盘时，把宏观数字当作背景板就好：它解释「市场变热还是变冷」，却解释不了「自己这款游戏为什么没转化」。把行业曲线和自家留存曲线并排看，结论才有行动价值。"
        }
      ]
    },
    {
      "id": "ai-nitrogen",
      "category": "ai",
      "subcategory": "游戏智能体",
      "title": "NVIDIA 开源 NitroGen 游戏基础模型：千款游戏 4 万小时训练，新环境成功率最高提升 52%",
      "summary": "NVIDIA 研究中心介绍基于 Isaac GR00T 架构的 NitroGen 通用游戏智能体基础模型，在超过 1000 款游戏、4 万小时交互数据上训练，数据、评测套件与模型权重已开源。在少量新环境样本条件下，相较此前方法性能提升最高 52%。",
      "source": "NVIDIA 研究中心",
      "date": "2026-12-23",
      "url": "https://blogs.nvidia.cn/?p=94481",
      "image": "https://blogs.nvidia.cn/wp-content/uploads/sites/20/2026/06/CVPR_blog_still-scaled-1-1680x945.png",
      "badge": "开源",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 94,
      "tags": [
        "NVIDIA",
        "NitroGen",
        "具身智能",
        "游戏 AI"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "基于 GR00T 架构，在超过 1000 款游戏、4 万小时交互中完成训练",
            "在动作角色扮演、平台跳跃、Roguelike 与开放世界等类型中评估战斗、导航与探索行为",
            "数据稀缺条件下性能较此前最先进方法提升最高 52%，模型与数据集已开源",
            "与 PixelDIT 双双入围 CVPR 最佳论文候选（4000 余篇入选论文中仅 15 篇）"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把游戏当成具身智能训练场，反过来也给 NPC 与自动化测试提供了新底座。更值得借鉴的是它从公开视频提取手柄动作的做法：数据获取成本一旦下降，小团队也能搭起自己的行为基线。"
        }
      ]
    },
    {
      "id": "ai-3d-builds",
      "category": "ai",
      "subcategory": "3D 创作工具",
      "title": "Claude 3D Builds 进入 Beta：对话生成可编辑、可做物理测试的 3D 模型",
      "summary": "Anthropic 12 月 21 日推出 Claude 3D Builds 测试版，用户用自然语言或照片、草图、CAD 文件描述物体，即可生成可反复修改的 3D 模型，并在模拟中做拉动、运动与应力估算，导出 STL/3MF/STEP 等格式。",
      "source": "Claude 官方文章",
      "date": "2026-12-23",
      "url": "https://claude.com/resources/articles/claude-3d-builds",
      "image": "",
      "badge": "Beta",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "Claude 3D Builds",
        "3D 建模",
        "CAD"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 21 日开启 Beta，面向 Pro、Max 与 Ultra 订阅用户",
            "支持文本描述、照片、草图或 CAD 文件起稿，可在对话中反复迭代尺寸与结构",
            "内置物理模拟与应力估算，可导出 STL、3MF 或 STEP 文件用于打印与后续 CAD 编辑",
            "官方提示应力估算仅作早期判断，承重与安全件仍需实物验证"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "从「生成一张概念图」到「生成一个能装配、能受力测试的零件」，AI 创作开始碰到工程约束。对做道具、周边或原型验证的开发者，这类工具最实用的位置是早期结构试错，而非替代正式建模。"
        }
      ]
    },
    {
      "id": "ai-deepseek-billing",
      "category": "ai",
      "subcategory": "商业模式",
      "title": "DeepSeek 首次向普通用户按量收费：不包月，价格参照 API 价目",
      "summary": "3DM 12 月 22 日整理显示，DeepSeek 将在网页与 App 端推出付费功能，默认免费、用完免费额度后由用户自行开启，按 Token 用量计费，单价参照 API 价目表，不采用订阅包月。长文档与高频编码用户的成本将首次变得具体。",
      "source": "3DM",
      "date": "2026-12-23",
      "url": "https://m.3dmgame.com/news/202612/3963882.html",
      "image": "",
      "badge": "收费",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "DeepSeek",
        "按量计费",
        "大模型成本"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "网页与 App 默认免费，免费额度用完后可自行切换至付费模式",
            "按量计费参考 API 价格：闲时 V4.1-Flash 每百万 Token 输入 1 元、输出 4 元，缓存命中输入 2 分钱，高峰时段翻倍",
            "11 月 16 日已收紧免费额度，11 月下旬开始在界面显示每轮对话 Token 与折算费用（估算未扣款）"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "按量计费把「随手多问一句」变成可感知的开销，反而逼出更好的工程习惯：明确上下文、控制重复输入、用缓存命中降成本。模型选型从此不只看分数，也要算单位任务成本。"
        }
      ]
    },
    {
      "id": "ai-levine-qa",
      "category": "ai",
      "subcategory": "制作人观点",
      "title": "《生化奇兵》主创 Ken Levine：AI 适合无头 QA 与 Bug 分流，创意判断仍需人把关",
      "summary": "《犹大》总监 Ken Levine 接受 IGN 采访时表示，AI 能替开发者跳过「极其繁琐」的测试与问题定位流程，但他不打算让 AI 参与创意决策，甚至要求工具在总结剧本时不要给建议。 QA 自动化与创作边界被划得相当清楚。",
      "source": "3DM（IGN 采访转述）",
      "date": "2026-12-23",
      "url": "https://m.3dmgame.com/news/202612/3963683.html",
      "image": "",
      "badge": "观点",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "Ken Levine",
        "无头测试",
        "QA"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "团队开发了无头模式运行游戏的测试系统，不渲染画面即可每小时跑 20 至 50 遍关卡",
            "AI 用于识别明确 Bug、生成报告、定位根因与分派修复任务",
            "Levine 明确表示 AI「永远没法判断」游戏好不好玩，要求总结剧本时不提供创意反馈"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "分支叙事游戏的组合爆炸本来就靠人力跑不完，把状态空间交给无头测试是实打实的提效。把「可验证的正确性」与「不可自动化的趣味性」分开，是当下最务实的 AI 落地边界。"
        }
      ]
    },
    {
      "id": "ai-ioi-workflow",
      "category": "ai",
      "subcategory": "工作室实践",
      "title": "IO Interactive 称《007：初露锋芒》全程零 AI，同时内部试验效率型工作流",
      "summary": "《杀手》系列开发商 IO Interactive 首席执行官 Hakan Abrak 表示，2026 年发售的《007：初露锋芒》全程未使用 AI、完全人工打造；工作室正研究用 AI 优化部分开发环节，但坚持作品必须注入灵魂与原创性。",
      "source": "3DM（IGN 采访转述）",
      "date": "2026-12-23",
      "url": "https://m.3dmgame.com/news/202612/3963681.html",
      "image": "",
      "badge": "观点",
      "badgeType": "ai",
      "readTime": 4,
      "hotScore": 84,
      "tags": [
        "IO Interactive",
        "007",
        "工作流"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Abrak 确认《007：初露锋芒》开发全程零 AI 介入，完全由人工打造",
            "工作室正在内部研发多种 AI 提效工作流方案，用于优化部分开发环节",
            "官方强调核心原则是所有作品都必须注入灵魂、保持原创"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「成品零 AI、流程试 AI」是大型工作室过渡期很典型的分法：既回应创作者与玩家的疑虑，又不放弃工具红利。把 AI 用在看不见的工程环节，比直接生成内容更容易被团队接受。"
        }
      ]
    },
    {
      "id": "ai-opus-system-card",
      "category": "ai",
      "subcategory": "安全评估",
      "title": "Anthropic 公布 Opus 5.6 / Sonnet 5.6 系统卡：网络能力达 Tier 1，生物风险分级收紧",
      "summary": "Anthropic 随模型发布系统卡，披露 Opus 5.6 在化学与生物风险上跨过 RSP 的 CB-2 阈值，因此延后发布直至防护达标；网络攻防能力被评为 Tier 1 但未达 Tier 2，并部署了分类器与回退机制。",
      "source": "Anthropic 官方系统卡",
      "date": "2026-12-23",
      "url": "https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card",
      "image": "",
      "badge": "系统卡",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 85,
      "tags": [
        "安全评估",
        "RSP",
        "模型治理"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "系统卡日期为 2026 年 12 月 21 日，覆盖 Opus 5.6 与 Sonnet 5.6",
            "Opus 5.6 被判定跨过 CB-2 阈值，Sonnet 5.6 为 CB-1；两款模型部署了双用途生物研究拦截机制",
            "网络能力达到 Frontier Compliance Framework Tier 1 但未达 Tier 2，Opus 5.6 在 CVE 重现内部评测为 91.2%",
            "两款模型知识截止时间为 2026 年 10 月，仅输出文本"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "能力曲线往上走的同时，发布门槛也被写成了可审计的分级流程。接入大模型做工具链时，留意厂商的回退策略与分类拦截范围，能减少业务被「误伤」时的排查成本。"
        }
      ]
    },
    {
      "id": "en-thebus-ue58",
      "category": "engine",
      "subcategory": "引擎升级",
      "title": "《The Bus》12 月更新升级到 UE 5.8，同步压缩多人联机位置同步流量",
      "summary": "Steam 官方公告显示，公交车模拟游戏《The Bus》12 月更新将引擎升级至 Unreal Engine 5.8，借助更快的着色器编译与更高效的照明方式优化渲染，同时减少行人与 AI 车辆位置数据的网络交换量。",
      "source": "Steam 官方公告",
      "date": "2026-12-23",
      "url": "https://store.steampowered.com/news/app/491540/view/712293936786312463?l=french&snr=1_5_9_",
      "image": "https://clan.fastly.steamstatic.com/images/38629408/159a7589ef0551cb7684749db52a21ad571f9265.png",
      "badge": "UE 5.8",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Unreal Engine 5.8",
        "多人联机",
        "着色器编译"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月更新从旧版本升级至 UE 5.8，目标是改善着色器编译与照明效率",
            "PC 多人模式减少行人及 AI 车辆位置数据交换，降低服务器与玩家连接负载",
            "PS5 与 Xbox Series X|S 遥测、Fernbus Simulator 车辆与变速箱重做仍在后续计划中"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把引擎升级与网络带宽优化放在同一次更新里，是服务型项目的典型做法：渲染省下的余量，往往要分给联网稳定性。做多人原型时，尽早测位置同步流量比后期再压缩更划算。"
        }
      ]
    },
    {
      "id": "en-godot-mcp",
      "category": "engine",
      "subcategory": "编辑器工具链",
      "title": "godot-editor-mcp 2026.12.11 稳定版支持 Godot 4.8：208 个工具与四档审批模式",
      "summary": "开源工具 godot-editor-mcp 发布 2026.12.11 版本，以 Godot 4.8-stable 作为验证目标，提供 29 类共 208 个工具，并引入 ask/default/auto/yolo 四档审批模式与变更回执，把 AI 智能体接入编辑器时的权限边界显式化。",
      "source": "godot-editor-mcp 变更日志",
      "date": "2026-12-23",
      "url": "https://hybridindie.github.io/godot-mcp/changelog.html",
      "image": "",
      "badge": "MCP",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Godot 4.8",
        "MCP",
        "AI 工具链"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "208 个工具覆盖 29 个类别，对 4.8-stable 标记为 validated，支持 4.4–4.7",
            "新增 ask/default/auto/yolo 审批模式，可用环境变量或命令行参数切换",
            "提供变更回执、可执行 next_call、未声明参数拒绝与撤销检查点等安全约束",
            "明确说明 PackedScene 元数据不属于 Godot 4.8，相关字段返回空对象"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「AI 能调哪些编辑器接口、何时需要人确认」做成可配置的策略，比一刀切禁用或放开都更实用。做引擎工具集成时，审批日志与撤销点应该和工具本身一起设计。"
        }
      ]
    },
    {
      "id": "en-egret-722",
      "category": "engine",
      "subcategory": "引擎更新",
      "title": "白鹭引擎重建版 7.2.2 修复 Canvas 选区间隙与蒙皮实例网格动画纹理回收",
      "summary": "开源仓库 cnedwin/Egret_rebuild 的发行记录显示，白鹭引擎 7.2.2 修复了 Canvas 两端对齐段落选区间隙与蒙皮实例网格动画纹理回收问题；7.2.0 则加入 engine.clock.setTimeScale、粒子径向/切向加速度与图集 WebP 支持。",
      "source": "GitHub: cnedwin/Egret_rebuild",
      "date": "2026-12-23",
      "url": "https://github.com/cnedwin/Egret_rebuild",
      "image": "https://opengraph.githubassets.com/1/cnedwin/Egret_rebuild",
      "badge": "v7.2.2",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Egret",
        "2D 引擎",
        "资源回收"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "7.2.2 修复 Canvas 两端对齐段落的选区间隙、蒙皮实例网格动画纹理回收",
            "7.2.0 引入 setTimeScale 统一控制缓动、计时器与序列，粒子支持径向与切向加速度",
            "渲染侧每个 2D 帧的顶点行与数据块各只写一次，图集页支持 WebP"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老引擎继续做细颗粒度维护，重点放在纹理回收与提交次数这类直接影响小游戏帧率的环节。维护期项目最怕「功能加得比回归测试快」，这类按版本整理的验证记录反而很有参考价值。"
        }
      ]
    },
    {
      "id": "en-godot-48-dotnet10",
      "category": "engine",
      "subcategory": "版本迁移",
      "title": "Godot 4.8 将 C# 基线升至 .NET 10，升级前需核对迁移指南与破坏性变更",
      "summary": "Godot 4.8 正式版发行说明指出，由于 .NET 8.0 已于 2026 年 11 月结束支持，4.8 要求 .NET 10；同时加入 Trail3D、Android SDK Manager、OpenXR Spatial Containers 与原生 visionOS XR 模块，400 位贡献者提交超 2000 次提交。",
      "source": "Godot Engine 官方",
      "date": "2026-12-23",
      "url": "https://godotengine.org/article/godot-4-8-putting-all-the-pieces-together",
      "image": "",
      "badge": ".NET 10",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Godot 4.8",
        ".NET 10",
        "Trail3D",
        "XR"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "C# 基线由 .NET 8.0 升至 .NET 10，原因是 .NET 8.0 于 2026 年 11 月终止支持",
            "新增 Trail3D 节点支持刀光与弹道拖尾，内置 Android SDK Manager 自动管理 SDK 与 Gradle 目录",
            "OpenXR Spatial Containers 与原生 visionOS XR 模块加入，支持手部追踪与眼动捏合",
            "400 位贡献者提交超过 2000 次提交，官方提醒升级前阅读迁移指南"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "引擎升级最容易翻车的往往不是新特性，而是运行时基线与已弃用接口。把「先建干净分支跑迁移指南、再逐项验证导出」写成固定清单，能省下大量临发布返工。"
        }
      ]
    },
    {
      "id": "en-castle-engine",
      "category": "engine",
      "subcategory": "开源引擎",
      "title": "Castle Engine：Pascal 编写的跨平台 2D/3D 引擎，内置可视化编辑器与 glTF 支持",
      "summary": "GitHub 仓库 castle-engine/castle-engine 提供基于现代 Pascal 的跨平台 2D/3D 引擎，覆盖桌面、移动、主机与 Web，内置可视化编辑器，支持 glTF、X3D 与 IFC 等格式，代码以简洁和快速编译为特点。",
      "source": "GitHub: castle-engine/castle-engine",
      "date": "2026-12-23",
      "url": "https://github.com/castle-engine/castle-engine",
      "image": "https://opengraph.githubassets.com/1/castle-engine/castle-engine",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "Pascal",
        "glTF",
        "跨平台"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "支持桌面、移动、主机与 Web 平台，附带可视化编辑器",
            "支持 glTF、X3D、IFC 等场景与模型格式",
            "使用现代 Pascal 编写，强调代码整洁与编译速度"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "在 Unity/Godot 之外看一眼小语种引擎，能反过来理解场景图、资源管线和编辑器架构的共性。选引擎时把「团队语言栈 + 目标平台导出」放在特性表之前，决策会清晰很多。"
        }
      ]
    },
    {
      "id": "en-lumix-engine",
      "category": "engine",
      "subcategory": "开源引擎",
      "title": "LumixEngine：面向现代图形 API 的 C++ 3D 引擎，近期持续维护",
      "summary": "GitHub 仓库 nem0/LumixEngine 是开源 C++ 3D 游戏引擎，面向现代渲染管线设计，仓库在 12 月 20 日仍有更新，适合希望通过阅读源码学习渲染架构与引擎模块划分的开发者。",
      "source": "GitHub: nem0/LumixEngine",
      "date": "2026-12-23",
      "url": "https://github.com/nem0/LumixEngine",
      "image": "https://opengraph.githubassets.com/1/nem0/LumixEngine",
      "badge": "源码",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "C++",
        "渲染架构",
        "引擎源码"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "C++ 编写的 3D 游戏引擎，重点在现代图形渲染能力",
            "仓库保持活跃维护，近期提交日期为 2026 年 12 月 20 日",
            "适合作为渲染与引擎子系统源码阅读样本"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "读引擎源码不必从最大的项目开始：挑一个模块（如资源加载或渲染队列）顺着调用链追到底，比泛览整仓更容易建立结构感。"
        }
      ]
    },
    {
      "id": "os-terrain3d",
      "category": "opensource",
      "subcategory": "Godot 插件",
      "title": "Terrain3D 登上 C++ 周榜：为 Godot 4 提供可雕刻、带 LOD 的大世界地形",
      "summary": "TokisanGames/Terrain3D 本周新增约 172 星，位列 GitHub C++ 周榜第九。项目为 Godot 4 提供可编辑的大世界地形系统，支持雕刻、纹理绘制与 LOD，总星标约 5.5k。",
      "source": "GitHub: TokisanGames/Terrain3D",
      "date": "2026-12-23",
      "url": "https://github.com/TokisanGames/Terrain3D",
      "image": "https://opengraph.githubassets.com/1/TokisanGames/Terrain3D",
      "badge": "周榜",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Godot 4",
        "地形",
        "LOD"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "本周新增约 172 星，C++ 周榜第 9 名，仓库约 5.5k 星",
            "支持地形雕刻、纹理绘制与 LOD，面向 Godot 4 大世界场景",
            "由 TokisanGames 维护，采用 C++ 扩展形式接入引擎"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "大世界项目的性能瓶颈往往先出现在地形分块与纹理混合上。用现成扩展先把地形跑起来，再把精力留给玩法与流送策略，比从零写高度图管线更省时间。"
        }
      ]
    },
    {
      "id": "os-ppsspp",
      "category": "opensource",
      "subcategory": "模拟器",
      "title": "PPSSPP 持续位居 C++ 热榜：跨五端运行 PSP 游戏与自制程序",
      "summary": "hrydgard/ppsspp 本周新增约 103 星，是支持 Android、Windows、macOS、Linux 与 iOS 的 PSP 模拟器，免 BIOS 即可运行 PSP 游戏与自制程序，仓库约 15.4k 星。",
      "source": "GitHub: hrydgard/ppsspp",
      "date": "2026-12-23",
      "url": "https://github.com/hrydgard/ppsspp",
      "image": "https://opengraph.githubassets.com/1/hrydgard/ppsspp",
      "badge": "模拟器",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "PPSSPP",
        "模拟器",
        "JIT"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "覆盖 Android、Windows、macOS、Linux 与 iOS 五个平台",
            "无需 BIOS 即可运行 PSP 游戏与自制程序，本周新增约 103 星",
            "仓库历史较长，是研究掌机模拟与图形兼容层的常见样本"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "模拟器是理解硬件管线与图形 API 差异的活教材：同一个渲染调用要在不同驱动上得到一致结果，很多优化技巧反过来也能用在移动端适配。"
        }
      ]
    },
    {
      "id": "os-manifold",
      "category": "opensource",
      "subcategory": "几何库",
      "title": "Manifold：保证流形输出的 C++ 网格布尔库，附带 Python 与 JS 绑定",
      "summary": "elalish/manifold 本周新增约 36 星，是面向 CAD、建模与网格处理的 C++ 几何库，提供保证流形输出的网格布尔运算，并附带 Python 与 JavaScript 绑定，适合程序化建模与 3D 打印管线。",
      "source": "GitHub: elalish/manifold",
      "date": "2026-12-23",
      "url": "https://github.com/elalish/manifold",
      "image": "https://opengraph.githubassets.com/1/elalish/manifold",
      "badge": "几何",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "网格布尔",
        "程序化建模",
        "C++"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "提供保证流形输出的网格布尔运算，减少破面与非流形边",
            "附带 Python 与 JavaScript 绑定，便于接入脚本与 Web 工具链",
            "本周新增约 36 星，面向 CAD、建模与网格处理场景"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "程序化生成关卡或道具时，布尔切割最怕产生不可靠拓扑导致后续光照与碰撞出错。把「输出必然流形」做成库级保证，能省掉大量边界修补代码。"
        }
      ]
    },
    {
      "id": "os-gnm",
      "category": "opensource",
      "subcategory": "3D 视觉",
      "title": "Google 开源 GNM：参数化三维头部模型与图像、视频拟合工具",
      "summary": "google/GNM 在 GitHub 趋势榜升至前列，提供参数化三维头部模型及图像、视频拟合工具，面向重建与动画研究，以 Python 为主，本周新增约 1826 星。",
      "source": "GitHub: google/GNM",
      "date": "2026-12-23",
      "url": "https://github.com/google/GNM",
      "image": "https://opengraph.githubassets.com/1/google/GNM",
      "badge": "趋势",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "Google",
        "3D 重建",
        "参数化模型"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "提供参数化三维头部模型，支持从图像与视频做拟合",
            "面向重建与动画研究，主力语言为 Python",
            "在 12 月 22 日 GitHub 趋势榜位列第二，单日新增约 1826 星"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "参数化模型把「从素材到可调角色」的流程压缩成拟合问题，对做虚拟形象与表情驱动的团队很有参考意义。拿到开源权重后，先核对授权范围与数据合规再进商业项目。"
        }
      ]
    },
    {
      "id": "os-wanxiang",
      "category": "opensource",
      "subcategory": "游戏数值内核",
      "title": "wanxiang-engine：零运行时依赖的放置/RPG 数值内核，与在运营产品逐数字对账",
      "summary": "pplmx/wanxiang-engine 是一套可配置的游戏基础数值内核，覆盖等级、属性、装备、副本、技能、炼制、资源账本与随机内容池，纯 ESM 加类型声明、零运行时依赖，当前版本 0.1.22，数值与一款在运营放置游戏逐数字对账。",
      "source": "GitHub: pplmx/wanxiang-engine",
      "date": "2026-12-23",
      "url": "https://github.com/pplmx/wanxiang-engine",
      "image": "https://opengraph.githubassets.com/1/pplmx/wanxiang-engine",
      "badge": "数值",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "数值系统",
        "ESM",
        "放置游戏"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "覆盖等级、属性、装备、副本、技能、炼制、资源账本与随机内容池",
            "零运行时依赖、纯 ESM + 类型声明，当前版本 0.1.22，尚未发布到 npm",
            "设计判据是「只有那部作品才需要的东西，不进库」，作品独有机制留在业务侧",
            "整套数值与一款在运营放置游戏逐数字对账"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「通用结构」和「单品玩法」划清边界，是游戏框架能不能复用的关键。用对账测试锁住默认行为，比一上来堆配置项更能保护既有玩家体验。"
        }
      ]
    },
    {
      "id": "os-mengto-skills",
      "category": "opensource",
      "subcategory": "创作技能集",
      "title": "MengTo/Skills 登上趋势榜：为编程智能体整理网页、游戏与影像创作方法",
      "summary": "MengTo/Skills 首次进入 GitHub 趋势榜前列，单日新增约 550 星，面向编程智能体整理网页、游戏与影像创作方法，配套效果参考与代码示例，以 HTML 为主，便于直接检索复用。",
      "source": "GitHub: MengTo/Skills",
      "date": "2026-12-23",
      "url": "https://github.com/MengTo/Skills",
      "image": "https://opengraph.githubassets.com/1/MengTo/Skills",
      "badge": "趋势",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Agent Skills",
        "游戏创作",
        "代码示例"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "为编程智能体组织网页、游戏与影像创作方法，附效果参考与可运行示例",
            "在 12 月 22 日 GitHub 趋势榜首次记录，新增约 550 星",
            "以 HTML 与示例代码为主，方便按效果反查实现思路"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把设计经验写成能被智能体检索的结构化技能，是个人知识沉淀的新形态。自己维护项目时也可以照这个思路：把可复用的判断标准与代码片段放在一起，而不是只存链接。"
        }
      ]
    },
    {
      "id": "tu-unity-shader-perf",
      "category": "tutorials",
      "subcategory": "着色器优化",
      "title": "Unity 6.0.4 官方着色器优化手册：用查找表替代复杂函数，移动端优先半精度",
      "summary": "Unity 官方文档「优化着色器」列出面向移动 GPU 的具体做法：用查找纹理替代 pow/log/sin，将计算从片元移到顶点，除世界坐标与纹理坐标外优先使用 half，避免片元 discard 与写入深度缓冲。",
      "source": "Unity 官方文档",
      "date": "2026-12-23",
      "url": "https://docs.unity3d.com/6000.4/Documentation//Manual/SL-ShaderPerformance.html",
      "image": "https://unity3d.com/files/images/ogimg.jpg",
      "badge": "官方文档",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Unity 6",
        "Shader",
        "移动端优化"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "用查找纹理替代 pow、log、sin 等开销较高的函数，优先使用内置 normalize/dot",
            "把计算从片元着色器移到顶点着色器，或改由 C# 预计算后传入",
            "除世界空间坐标与纹理坐标外使用 half，用 half(2.0) 类型转换而非 2.0h 后缀",
            "避免片元 discard、移动端 ColorMask 与向深度缓冲写入，以保留早期深度测试"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这些条目单看都很小，叠加在满屏粒子或半透明叠层上才是帧率差距。优化前先用 Frame Debugger 确认瓶颈在片元还是带宽，再逐条套用，避免盲改画质。"
        }
      ]
    },
    {
      "id": "tu-unity-gpu-opt",
      "category": "tutorials",
      "subcategory": "GPU 优化",
      "title": "Unity 官方 GPU 优化指南：SRP Batcher、遮挡剔除与异步计算的取舍清单",
      "summary": "Unity「管理 PC 和主机游戏的 GPU 使用情况」一文系统梳理批处理、剔除、动态分辨率、Render Objects 与 GPU Resident Drawer 等手段，并提醒在构建版本上以毫秒帧时间而非编辑器 FPS 作为基准。",
      "source": "Unity 官方最佳实践",
      "date": "2026-12-23",
      "url": "https://unity.com/how-to/gpu-optimization",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/4f9f9fafb382fa2455d3be83def2d39213df7c8f-768x381.jpg",
      "badge": "官方指南",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "SRP Batcher",
        "GPU",
        "性能分析"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "开启 SRP Batcher 让材质常量常驻 GPU，减少 SetPass 与状态切换",
            "用 RenderDoc 与渲染统计观察 SetPass、三角形与批处理数量，避免脚本访问 Renderer.material 打断合批",
            "建议用计算着色器替代几何着色器，按平台评估 GPU 遮挡剔除与异步计算",
            "编辑器内 FPS 不能代表构建表现，基准测试应看毫秒帧时间"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "指南最有价值的一句是「先测量再优化」：同一套 SRP Batcher 在 CPU 提交受限与带宽受限项目里的收益完全不同。建立固定场景的帧时间基线，比收藏技巧清单更实际。"
        }
      ]
    },
    {
      "id": "tu-unity-mobile-ta",
      "category": "tutorials",
      "subcategory": "技术美术",
      "title": "Unity 移动优化·技术美术篇：烘焙光照、光探针与减少透明过绘",
      "summary": "Unity 官方移动优化技巧第二部分从光照与材质角度给出建议：限制动态光源、烘焙静态光照、用光探针服务移动物体、减少反射探针，并优先使用半精度 Unlit Opaque 材质控制透明过绘。",
      "source": "Unity 官方最佳实践",
      "date": "2026-12-23",
      "url": "https://unity.com/how-to/mobile-game-optimization-tips-part-2",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/c2f43241c52021e2c673b7b03509e6f5e04867e0-768x381.jpg",
      "badge": "技术美术",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "移动端",
        "光照烘焙",
        "TA"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "静态几何体烘焙光照贴图，移动物体使用光探针，用光源层限制动态灯影响范围",
            "减少反射探针数量，采用低分辨率立方体贴图与压缩",
            "尽量用不透明材质替代大面积透明叠加，可用 RenderDoc 检查过绘",
            "人形骨架动画比通用骨架多消耗约 30%–50% CPU 时间，需按项目取舍"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "移动端帧率通常由「像素数 × 每像素成本」决定，光照与透明层是技术美术最容易发力的两处。把烘焙与过绘检查提前到美术验收环节，比上线前临时砍特效 smoother。"
        }
      ]
    },
    {
      "id": "tu-urp-perf-ch29",
      "category": "tutorials",
      "subcategory": "URP 实战",
      "title": "URP 渲染实战第 29 章：用「改一个变量看帧时间」定位四类渲染瓶颈",
      "summary": "中文教程《URP 渲染实战》第 29 章给出不依赖猜测的瓶颈实验：把 Render Scale 降到 0.5、关掉全屏后处理、替换 Unlit 材质、降低贴图 Mip 等级，分别对应片元/带宽、全屏 Pass、Shader ALU 与贴图带宽问题。",
      "source": "URP 渲染实战",
      "date": "2026-12-23",
      "url": "https://gametech.byte888.com/urp/zh-hant/c29.html",
      "image": "https://gametech.byte888.com/urp/img/ch19-final.jpg",
      "badge": "长文",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 91,
      "tags": [
        "URP",
        "Profiler",
        "TBDR",
        "性能实验"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "将渲染瓶颈拆成 CPU 提交、顶点、片元与带宽四类，各自给出常见诱因",
            "通过逐个改变量观察帧时间变化判断瓶颈，强调结论必须在目标设备 Development Build 上验证",
            "梳理 SRP Batcher、GPU Instancing、静态合批与动态合批的适用条件与优先级",
            "解释 TBDR 架构下切换 Render Target 的 Store/Load 代价与 Store Actions Optimization"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这套「单变量实验」比直接背优化口诀可靠得多，尤其适合从编辑器切到真机后现象完全变样的项目。把实验表格固化进团队性能排查文档，新人也能照着定位。"
        }
      ]
    },
    {
      "id": "tu-bookofshaders-01",
      "category": "tutorials",
      "subcategory": "Shader 入门",
      "title": "The Book of Shaders 第一章：从片元着色器与 GLSL 基础建立图形直觉",
      "summary": "The Book of Shaders 第一章以「什么是着色器」入手，带读者用 GLSL 写第一个片元着色器，通过颜色、坐标与时间变量建立对 GPU 并行计算的基本直觉，适合零基础开发者配合交互示例练习。",
      "source": "The Book of Shaders",
      "date": "2026-12-23",
      "url": "https://thebookofshaders.com/01/",
      "image": "",
      "badge": "入门",
      "badgeType": "tutorials",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "GLSL",
        "Shader",
        "零基础"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "以交互式示例讲解片元着色器的输入与输出",
            "从归一化坐标、颜色与时间变量开始，逐步建立 GPU 并行思维",
            "浏览器内即可运行和修改代码，无需配置引擎工程"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "学 Shader 最快的路径是「改一行参数看画面怎么变」，而不是先啃完整图形学教材。用这类交互教程打底，再回到 Unity/Godot 的材质节点，理解会顺很多。"
        }
      ]
    },
    {
      "id": "tu-catlike-rendering",
      "category": "tutorials",
      "subcategory": "Unity 渲染",
      "title": "Catlike Coding 渲染系列第一篇：从自定义着色器结构看懂 Unity 渲染流程",
      "summary": "Catlike Coding 的 Unity 渲染教程第一部分从 Surface Shader 与自定义 HLSL 结构出发，逐行拆解光照、材质属性与多平台编译差异，配套完整源码，适合想从「会调参数」进阶到「会写管线」的开发者。",
      "source": "Catlike Coding",
      "date": "2026-12-23",
      "url": "https://catlikecoding.com/unity/tutorials/rendering/part-1/",
      "image": "",
      "badge": "进阶",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 89,
      "tags": [
        "Unity",
        "HLSL",
        "自定义渲染"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "以可下载工程配合逐步代码讲解，覆盖自定义表面着色器与光照计算",
            "篇幅注重原理推导与多平台编译注意事项，非简单贴代码",
            "属于 Catlike Coding Unity 渲染系列的第一部分"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "想真正掌控 URP/HDRP 的自定义 Pass，迟早要读懂着色器变体与光照宏。跟着这类逐行拆解的教程重写一遍，比复制现成 Shader 资产更能建立排错能力。"
        }
      ]
    },
    {
      "id": "ga-zodiaks",
      "category": "games",
      "subcategory": "今日发售",
      "title": "《Zodiaks》12 月 23 日发售：200 多种被动叠加 14 种武器的星座幸存者玩法",
      "summary": "独立开发者 Frasstalaka 制作的动作幸存者游戏《Zodiaks》定档 12 月 23 日，围绕十二星座首领设计波次，提供 200 多种被动、14 种武器与 39 件首领圣物，支持键鼠与手柄，并披露音乐与部分视觉由 AI 生成。",
      "source": "Steam 商店页",
      "date": "2026-12-23",
      "url": "https://store.steampowered.com/app/5645850/Zodiaks/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5645850/b73abc203886e57de6c5e1b75b2dff5acd408da2/header.jpg?t=1797954648",
      "badge": "新发售",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Steam",
        "幸存者类",
        "AI 披露"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 23 日，开发者与发行商均为 Frasstalaka",
            "包含 200 多种被动、14 种武器与 39 件首领圣物，波次间可进商店强化",
            "支持单人、Steam 云与手柄，2027 年初规划新增被动与首领难度调整",
            "页面「AI 生成内容披露」注明音乐与部分视觉由 AI 生成"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "扣题的 AI 披露值得留意：把生成范围写清楚，玩家至少能预期内容构成。对独立开发者来说，构筑深度靠「被动 × 武器」的组合数，而可读性靠投射物与区域边界的视觉区分。"
        }
      ]
    },
    {
      "id": "ga-deckerra",
      "category": "games",
      "subcategory": "抢先体验",
      "title": "卡牌 4X《DeckTerra》12 月 23 日开启抢先体验：7 位领袖、70 余张卡牌",
      "summary": "由加拿大独立开发者 Murray Smith 制作、Blue Ocean Games 联合发行的《DeckTerra》定档 12 月 23 日进入抢先体验，把卡牌构筑与 4X 策略结合，首版包含 7 位领袖、70 多张卡牌、15 座奇观与 30 种特色单位。",
      "source": "Steam 商店页",
      "date": "2026-12-23",
      "url": "https://store.steampowered.com/app/3760980/DeckTerra/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3760980/99fba03fb0f3324551948e063fd8a80f33be1346/header.jpg?t=1797960107",
      "badge": "EA",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "4X",
        "卡牌构筑",
        "抢先体验"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 23 日，抢先体验版本可从远古时代玩至文艺复兴时代",
            "含 7 位可选领袖、70 多张卡牌、15 座奇观、30 种特色单位与 4 条宗教升级路线",
            "程序生成地图，支持单人与多人，开发者计划通过 Discord 与 Steam 讨论区收集反馈"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「抽到的卡」直接绑定到文明发展路线，是降低 4X 上手门槛的巧思：玩家不必先背完整科技树，先围绕手牌做决策即可。EA 阶段把反馈入口写清楚，也利于后续平衡。"
        }
      ]
    },
    {
      "id": "ga-snow-loathing",
      "category": "games",
      "subcategory": "双人合作",
      "title": "《Snow and Loathing》：雪原房车公路Trip，把驾驶、清窗与卡牌塞进双人合作",
      "summary": "LuN 开发的《Snow and Loathing》于 12 月 21 日发售，支持单人与双人合作。玩家驾驶一辆旧房车穿越雪原，需要除雪、清挡风玻璃、推车脱困，在车内听电台、打牌，越往前环境越诡异。",
      "source": "Steam 商店页",
      "date": "2026-12-23",
      "url": "https://store.steampowered.com/app/5465260/Snow_and_Loathing/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5465260/62ec1741b65355e15872d1dc0e829fee549ba032/header.jpg?t=1797906802",
      "badge": "合作",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "双人合作",
        "公路",
        "氛围叙事"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "2026 年 12 月 21 日发售，支持单人、在线/局域网合作与共享分屏",
            "可自定义动物角色，核心循环包含寻燃料、清理车窗、推车与车内卡牌互动",
            "由 LuN 独立开发与发行，暂无繁体中文支持"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「车内安全区」与「车外严寒」做成节奏对比，用低强度协作替代对抗，是合作小品很讨巧的结构。命名空间与共用屏幕下的交互冲突，值得做联机原型时提前验证。"
        }
      ]
    },
    {
      "id": "ga-mortal-shell2",
      "category": "games",
      "subcategory": "销量里程碑",
      "title": "《致命躯壳2》发售约四个月销量破 100 万，Steam 七折促销同步开启",
      "summary": "《致命躯壳2》官方 12 月 22 日宣布销量突破 100 万份。该作于 8 月 20 日发售，Steam 累计至少 2.2 万条评测、总体「特别好评」；10 月 20 日免费更新「Rotten Autumn」新增 15 座地牢与拍照模式。",
      "source": "3DM",
      "date": "2026-12-23",
      "url": "https://m.3dmgame.com/news/202612/3963881.html",
      "image": "",
      "badge": "百万",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "动作 RPG",
        "销量",
        "免费更新"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 22 日官方宣布销量突破 100 万份，发售日为 2026 年 8 月 20 日",
            "Steam 版七折，PS5 与 Xbox Series X|S 版七五折",
            "Steam 至少 2.2 万条玩家评测，总体评价「特别好评」",
            "10 月 20 日免费更新新增 15 座地牢与拍照模式，2027 年仍有更新计划"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "8 具可附身躯壳构成差异化战斗，再靠免费更新补齐地牢内容量，是中等体量动作游戏延长生命周期的常见打法。发售四个月破百万说明「核心手感 + 稳定更新」比堆首发体量更可持续。"
        }
      ]
    },
    {
      "id": "ga-qijie",
      "category": "games",
      "subcategory": "定档",
      "title": "东方仙诡 MMO《七界梦谭》定档 2027 年 1 月 8 日公测",
      "summary": "3DM 12 月 23 日消息，东方仙诡题材 MMO《七界梦谭》定档 2027 年 1 月 8 日开启公测，成为 2027 年开年首批上线的大型 MMO 产品之一。",
      "source": "3DM",
      "date": "2026-12-23",
      "url": "https://m.3dmgame.com/news/202612/3963884.html",
      "image": "",
      "badge": "定档",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 82,
      "tags": [
        "MMO",
        "公测",
        "国产"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "2027 年 1 月 8 日开启公测",
            "题材为东方仙诡，定位为 MMO 产品",
            "消息由 3DM 于 12 月 23 日发布"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "开年档期扎堆上线，服务器容量与首月内容排期会直接决定口碑曲线。对 MMO 团队来说，公测日期定下来之后，压力测试与回滚预案比宣传物料更关键。"
        }
      ]
    },
    {
      "id": "ga-dune-npc",
      "category": "games",
      "subcategory": "版本规划",
      "title": "《沙丘：觉醒》计划 2027 年初加入 NPC 伙伴与进阶职业解锁",
      "summary": "3DM 12 月 23 日消息，生存 MMO《沙丘：觉醒》计划在 2027 年初加入 NPC 伙伴系统，并允许玩家解锁进阶职业。把单人陪伴与职业成长引入多人生存框架，是降低长线流失的一种思路。",
      "source": "3DM",
      "date": "2026-12-23",
      "url": "https://m.3dmgame.com/news/202612/3963880.html",
      "image": "",
      "badge": "路线图",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 81,
      "tags": [
        "沙丘：觉醒",
        "NPC 伙伴",
        "版本规划"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "计划在 2027 年初加入 NPC 伙伴",
            "同步开放进阶职业解锁路径",
            "属于后续版本规划，具体日期以官方后续公告为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "多人生存游戏常因「组队门槛」流失独狼玩家，NPC 伙伴能把 solo 体验补成完整循环。设计时要小心别让伙伴代劳核心采集与战斗，否则经济与难度曲线会被悄悄改写。"
        }
      ]
    },
    {
      "id": "co-tripothon",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "Tripothon S1.5 Game Jam 12 月 31 日开题：用 AI 3D 工具做 3–15 分钟可玩开篇",
      "summary": "Tripo AI 主办的月度线上 Game Jam「Tripothon S1.5: Chapter Zero」将于 2026 年 12 月 31 日至 2027 年 1 月 31 日举行，个人或 2–5 人团队均可参加，需交付 3–15 分钟可玩开篇章节，总冠军奖金 1 万美元。",
      "source": "DevHunt / itch.io",
      "date": "2026-12-23",
      "url": "https://devhunt.org/hackathons/event/tripothon-s1-5-game-jam-chapter-zero",
      "image": "https://devhunt.org/api/og/page/hackathons",
      "badge": "Jam",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "Game Jam",
        "AI 3D",
        "奖金"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "赛程：2026 年 12 月 31 日至 2027 年 1 月 31 日，全程线上",
            "要求用 Tripo AI 3D 工具制作 3–15 分钟可玩开场章节，可单人报名或 2–5 人组队",
            "总冠军 10000 美元，亚军 8000 美元、季军 5000 美元，另设赛道与特别奖"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "限时「开篇章节」比要求做完整游戏更适合 Jam：范围可控，又能练会场景搭建、节奏控制与首屏引导。想练 AI 3D 资产管线的新生，可以从这类有明确交付长度的比赛入手。"
        }
      ]
    },
    {
      "id": "co-winter-melonjam",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "Winter MelonJam 2026 元旦开赛：72 小时三档分组，每款作品都有专业反馈",
      "summary": "Cupertino Game Dev Club 主办的 Winter MelonJam 2026 定档 2027 年 1 月 1–4 日，线上 72 小时，分新手、进阶与高手三个组别，由专业评审提供奖项与逐作反馈。",
      "source": "DevHunt / itch.io",
      "date": "2026-12-23",
      "url": "https://devhunt.org/hackathons/event/winter-melonjam-2026",
      "image": "https://devhunt.org/api/og/page/hackathons",
      "badge": "Jam",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 83,
      "tags": [
        "Game Jam",
        "新手友好",
        "72 小时"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "赛程：2027 年 1 月 1–4 日，线上 72 小时",
            "设 novice、intermediate、advanced 三组，便于不同基础参赛者同场竞争",
            "由专业评审打分，每款提交作品都能获得反馈"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「每作都有反馈」对第一次参赛的人比奖杯更有用。新手组存在的意义，是让人把 72 小时花在跑通一个完整循环，而不是被老手作品劝退。"
        }
      ]
    },
    {
      "id": "co-unity-china-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "Unity 中国 2027 校招在招：引擎研发、小游戏 WebGPU 与 AI Coding Agent 方向",
      "summary": "Unity 中国招聘页显示，2027 校招开放游戏引擎研发工程师、AI Agent 软件/算法工程师与大模型后训练等岗位，涉及 CoreCLR、小游戏 WebGPU 多线程、跨平台统一渲染管线与 Unity 游戏开发 Coding Agent 等具体课题。",
      "source": "Unity 中国招聘官网",
      "date": "2026-12-23",
      "url": "https://recruiting.unity.cn/982864/",
      "image": "",
      "badge": "校招",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Unity 中国",
        "2027 校招",
        "引擎开发",
        "AI Agent"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "游戏引擎研发工程师（职位 ID A220524）：北京、广州、上海等 4 城，涉及 CoreCLR、小游戏 WebGPU、多线程绘制与 HDRP 统一渲染管线",
            "AI Agent 软件/算法与大模型后训练岗位：上海、北京、天津，围绕 Unity Editor 与 3D 场景构建长程开发智能体",
            "面向 2027 届毕业生，具体岗位与流程以官网当前展示为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "岗位描述把技术栈写得很具体，正好可以当一份「引擎与工具链学习地图」来读：想进引擎组，先补齐多线程、渲染管线与脚本运行时三块基础；想做 AI Agent，则要把工程评测与工具调用一起练。"
        }
      ]
    },
    {
      "id": "co-pirate-jam20",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "Pirate Software Game Jam 20 定档 1 月 17–31 日：社区投票选题，需交浏览器构建与 GDD",
      "summary": "Pirate Software 第 20 届 itch.io Game Jam 将于 2027 年 1 月 17–31 日举行，主题由社区投票决定，参赛作品需同时提交浏览器可玩版本与游戏设计文档（GDD），为期两周。",
      "source": "DevHunt / itch.io",
      "date": "2026-12-23",
      "url": "https://devhunt.org/hackathons/event/pirate-software-game-jam-20",
      "image": "https://devhunt.org/api/og/page/hackathons",
      "badge": "Jam",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 82,
      "tags": [
        "Game Jam",
        "GDD",
        "Web 构建"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "赛程：2027 年 1 月 17–31 日，为期两周",
            "主题由社区投票产生，面向 itch.io 提交",
            "每件作品需包含浏览器构建与一份游戏设计文档"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 GDD 和浏览器构建列为硬门槛，等于逼参赛者同时练「说清设计」与「交付可运行版本」。这两项恰好是校园项目最容易缺的环节。"
        }
      ]
    }
  ]
};
