window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-01",
    "weekday": "星期二",
    "title": "GDPUDev 个人数字创作展示・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-01 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Yager 提交破产预告申请，腾讯自 2021 年起持有多数股权",
      "Gemini 4 Carbon/Argon 12 月 1 日价格翻倍，Gemini 2.5 请求静默改道",
      "12 月至少 35 款新游上线、18 款在测，头部档期挤在 10/14/17/24 日",
      "Unity 7 定档 12 月 Beta，Godot 4.8 升级清单提示 C# 需 .NET 10",
      "Reddit 每日游戏黑客松 3.5 万美元奖池 12 月 8 日截稿"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "Unity 7 计划 12 月进入 Beta，CoreCLR 默认、MCP 可选接入",
        "badge": "7 beta",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.8 项目升级案例增多，PCG 递归子图教程配套完整工程",
        "badge": "5.8",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 RC 1 特性锁定，升级清单提示 .NET 10 与内部类继承变更",
        "badge": "4.8 RC1",
        "color": "#478cbf"
      },
      {
        "name": "Defold / Others",
        "type": "引擎",
        "status": "Spartan 放出 11/29 构建，ThreeRT 用 Rust+wgpu 做实时路径追踪",
        "badge": "生态更新",
        "color": "#ff9800"
      }
    ]
  },
  "hero": {
    "id": "hero-yager-insolvency",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "德国老牌工作室 Yager 提交破产预告申请，腾讯自 2021 年起为大股东",
    "summary": "德国游戏工作室 Yager Development 已向有关部门提交破产预告申请，这家 26 年历史的工作室由腾讯自 2021 年起持有多数股权。其代表作包括《特殊行动：一线生机》，近年参与《死亡岛 2》《Outriders》及腾讯旗下 Funcom 的《沙丘：觉醒》联合开发，2023 年自研游戏《The Cycle: Frontier》停运后持续收缩。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-01-hero-yager.jpg",
    "source": "腾讯新闻・IT 时代网",
    "date": "2026-12-01",
    "url": "https://news.qq.com/rain/a/20261201A017ZX00",
    "readTime": 7,
    "hotScore": 98,
    "tags": [
      "Yager",
      "破产预告",
      "腾讯",
      "沙丘：觉醒"
    ],
    "content": [
      {
        "title": "关键事实",
        "type": "list",
        "items": [
          "Yager 已向德国有关部门提交破产预告申请，尚不等于完成破产清算。",
          "腾讯游戏自 2021 年起持有该工作室多数股权。",
          "工作室 2012 年为 2K 开发《特殊行动：一线生机》，2015 年因项目愿景分歧退出《死亡岛 2》。",
          "近期工作为腾讯旗下 Funcom 联合开发《沙丘：觉醒》，该项目自 2022 年启动。"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "老牌工作室的收缩往往不是单点失败，而是自研项目停运、外包订单减少与大厂内部资源重配叠加的结果；对开发者而言，把技术积累沉淀到可迁移的工具与作品集，比绑定单一项目更稳。"
      }
    ]
  },
  "items": [
    {
      "id": "in-quantic-layoff",
      "category": "industry",
      "subcategory": "厂商动向",
      "badge": "Quantic Dream",
      "badgeType": "business",
      "tag": "Quantic Dream",
      "title": "Quantic Dream 年底重组裁撤约百岗，《星球大战：日蚀》视效主管 12 月 1 日离职",
      "summary": "Quantic Dream 在巴黎与蒙特利尔办公室执行裁员计划，涉及 QA、工具等部门约 100 个岗位；参与《星球大战：日蚀》五年的视效主管 Florent Ducasse 12 月 1 日结束任期。项目方称开发继续，但公开信息已近五年未更新。",
      "image": "https://technewsreel.com/og/quantic-dream-cuts-100-jobs-impacting-star-wars-eclipse-development.png",
      "source": "TechNewsReel（ Bespin Bulletin / IGN 线索）",
      "date": "2026-12-01",
      "url": "https://technewsreel.com/gaming/quantic-dream-cuts-100-jobs-impacting-star-wars-eclipse-development",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "Quantic Dream",
        "裁员",
        "星战日蚀"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "裁员覆盖 QA、工具等多个部门，巴黎与蒙特利尔两地在列；第三方统计规模约 100 人。",
            "直接诱因是服务型游戏《施法者编年史》取消后的资源重配，此前项目曾靠它筹资。",
            "视效负责人岗位变动属项目关键岗位流失，官方仍称《日蚀》按计划推进。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "大型叙事项目的工期高度依赖少数资深岗位，核心人员流失往往比裁员数字更能说明风险；做长期项目时把关键能力沉淀到工具链，比押注个人更稳。"
        }
      ]
    },
    {
      "id": "in-dec35",
      "category": "industry",
      "subcategory": "产品排期",
      "badge": "12 月新游",
      "badgeType": "business",
      "tag": "12 月新游",
      "title": "12 月至少 35 款新游扎堆上线，另有 18 款处于测试或明年初面世",
      "summary": "游戏陀螺统计 12 月国内至少 35 款手游与 PC 新品上线、18 款在测：腾讯《异人之下》定档 12 月 17 日预约破 4800 万，米哈游《星布谷地》12 月 4 日，乐元素《白银之城》12 月 14 日；10、14、17、24 日形成密集节点。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-01-dec35.jpg",
      "source": "游戏陀螺（腾讯新闻转载）",
      "date": "2026-12-01",
      "url": "https://news.qq.com/rain/a/20261130A0E6VI00",
      "readTime": 7,
      "hotScore": 93,
      "tags": [
        "新游排期",
        "异人之下",
        "星布谷地"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "SLG 以《新三国：荣耀再起》《三国志：王道天下》等多款产品成为最拥挤赛道。",
            "《异人之下》把 PVP 从养成数值中剥离，收费集中在外观，研发周期超过四年。",
            "腾讯本月还有《弧光猎人》《天堂：血统》等多款产品进入测试。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "档期扎堆说明年末流量争夺已经白热化，中小团队把上线窗口错开头部作品，仍是成本最低的排期策略。"
        }
      ]
    },
    {
      "id": "in-layoff-index",
      "category": "industry",
      "subcategory": "行业数据",
      "badge": "裁员指数",
      "badgeType": "business",
      "tag": "裁员指数",
      "title": "全球游戏业裁员指数更新：近 12 个月约 2800 人，同比放大近四倍",
      "summary": "Global Layoff Index 更新至 12 月 1 日：2020 年以来 44 轮裁员累计约 11611 个岗位，过去 12 个月约 2800 个，较上一年增加 393%。Unity 以 7 轮 3199 人居首，Epic、EA 分列其后。",
      "image": "",
      "source": "Global Layoff Index",
      "date": "2026-12-01",
      "url": "https://gosivl.com/industries/gaming-layoffs",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "裁员",
        "行业数据",
        "Unity"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "统计口径为公开可查的 44 轮裁员，覆盖 17 家被跟踪公司。",
            "近 12 个月人数占历史总量约四分之一，且同比增幅达 393%。",
            "按公司排序 Unity 3199、Epic 2870、EA 2350，头部集中明显。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "第三方指数只能看趋势不能当审计口径，但“头部集中、同比放大”的方向值得中小团队在招人节奏上保持谨慎。"
        }
      ]
    },
    {
      "id": "in-shortgun-funding",
      "category": "industry",
      "subcategory": "投融资",
      "badge": "印度工作室",
      "badgeType": "business",
      "tag": "印度工作室",
      "title": "孟买工作室 Shortgun Games 获 1% 股权融资，估值约 25 亿卢比",
      "summary": "印度天使投资人 Vinod Dugar 以约 25 亿卢比估值买入孟买工作室 Shortgun Games 1% 股权，与演员 Mahesh Babu 同轮进入。两位 24 岁创始人主攻 PC 与主机原创 IP，旗舰项目为动作冒险《Project Takedown》。",
      "image": "",
      "source": "Economic Times",
      "date": "2026-12-01",
      "url": "https://m.economictimes.com/industry/media/entertainment/vinod-dugar-acquires-1-stake-in-shortgun-games-at-rs-250-crore-valuation/amp_articleshow/136306799.cms",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "投融资",
        "印度市场",
        "主机游戏"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "投资方 Dugar 有 25 年商业经验，参与过 55 家以上初创企业投资。",
            "工作室成立于 2026 年，由 Jeet Chandan 与 Vidhit Mehta 两位 24 岁创始人领导。",
            "产品路线瞄准 PC/PS5/Xbox Series X|S 的国际化原创 IP，而非本地手游。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "印度团队跳过手游红海直接做买断制主机 IP 是高风险尝试，但对同样想做出海产品的团队有参考价值。"
        }
      ]
    },
    {
      "id": "in-embers-ue58",
      "category": "industry",
      "subcategory": "技术迁移",
      "badge": "UE 5.8",
      "badgeType": "business",
      "tag": "UE 5.8",
      "title": "免费 MMORPG《Embers of the Uncrowned》升级 UE 5.8，同步适配 Steam Deck",
      "summary": "开发团队在 11 月 26 日视频展示中把客户端升级到 Unreal Engine 5.8，接入 DLSS、FSR、XeSS、TSR 与手柄支持，并加入早期 Steam Deck 兼容；12 月 4 日开启新一轮试玩，配套愿望单与解谜活动持续到 12 月 3 日。",
      "image": "https://mmochronicles.com/uploads/Screenshot_2026_11_26_081041_b7d058b819.png",
      "source": "MMO Chronicles",
      "date": "2026-12-01",
      "url": "https://mmochronicles.com/en/news/embers-of-the-uncrowned-mount-event-code-hunt-and-ue-5-8-overhaul",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "UE5.8",
        "Steam Deck",
        "升级"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "升级同时带来 WASD/鼠标即时切换、硬目标锁定轮廓与取消闪避后摇等战斗调整。",
            "地面拾取从强制自动入包改为实体掉落，稀有物品配独立音效。",
            "愿望单验证与四段式兑换码活动均设 12 月 3 日截止。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "引擎大版本升级往往连带输入、拾取与 HUD 重做，把升级窗口与测试活动绑在一起是降低返工成本的务实做法。"
        }
      ]
    },
    {
      "id": "in-sandbox",
      "category": "industry",
      "subcategory": "平台生态",
      "badge": "The Sandbox",
      "badgeType": "business",
      "tag": "The Sandbox",
      "title": "The Sandbox Studio 面向全部用户开放，五个月测试期积累 230 款可玩作品",
      "summary": "The Sandbox 宣布 AI 辅助游戏创作工具 Studio 于 12 月 1 日前后向公众开放，五个月测试期已有 230 多款作品。创作者可用文字描述让 AI 生成含核心循环、菜单、音效与重开选项的首版；玩家通过浏览器链接即可试玩，无需客户端或钱包。",
      "image": "https://coinmag.org/og/cover/the-sandbox-studio-opens-to-all-on-dec-1-with-230-games-from-early-creators?jpg",
      "source": "CoinMag",
      "date": "2026-12-01",
      "url": "https://coinmag.org/news/the-sandbox-studio-opens-to-all-on-dec-1-with-230-games-from-early-creators",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "AI 创作",
        "UGC 平台",
        "The Sandbox"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "11 月更新加入专用服务器实时多人、匹配与跨设备移动。",
            "AI 助手会记录决策过程，方便创作者回溯并继续调整。",
            "内购货币 Silicon 的创作者佣金促销价为每单位 0.007 美元，至 2027 年 2 月 28 日。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 AI 生成首版与浏览器即玩结合，省掉下载和钱包门槛；但平台货币与佣金规则复杂，学习其创作流程即可，不必卷入交易层面。"
        }
      ]
    },
    {
      "id": "ga-hela-launch",
      "category": "games",
      "subcategory": "新游发售",
      "badge": "Hela",
      "badgeType": "game",
      "tag": "Hela",
      "title": "四人多平台合作冒险《Hela：鼠鼠奇旅》12 月 1 日正式发售",
      "summary": "Windup Games 开发、Knights Peak 全球发行的《Hela：鼠鼠奇旅》12 月 1 日在 Steam 与 Epic 推出数字版，支持最多四人跨平台联机与本地分屏。玩家扮演女巫的小老鼠使魔，用青蛙背包跳跃、滑翔并解谜；单人可用灰影系统召唤魔法分身协作。",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3161310/a158a359eb6d430e5017bc1b02b4faa4bbea7d0d/capsule_616x353.jpg?t=1796004328",
      "source": "Steam 商店（appid 3161310）",
      "date": "2026-12-01",
      "url": "https://store.steampowered.com/app/3161310/",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "Hela",
        "合作冒险",
        "12月发售"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Steam 商店页 appid 3161310，头图经 appdetails 与带 Referer 请求核验可用。",
            "完整剧情在单人、本地分屏与在线合作模式下均可体验。",
            "场景原型取自瑞典北部自然风貌，日常物品在老鼠视角下变成大型障碍。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用“视角缩放”把 everyday 物件重做成关卡，是低成本建立辨识度的设计；单人灰影系统则解决了合作解谜在离线时的可玩性缺口。"
        }
      ]
    },
    {
      "id": "ga-pistolcat",
      "category": "games",
      "subcategory": "新游发售",
      "badge": "Pistol Cat",
      "badgeType": "game",
      "tag": "Pistol Cat",
      "title": "物理沙盒《Pistol Cat》12 月 1 日登陆 Steam，首周九折",
      "summary": "MorphLand 开发的《Pistol Cat》12 月 1 日在 Steam 发售，定价 9.99 美元、首周九折。玩家操控持枪猫咪在有车辆、商店与 NPC 日常作息的小镇里破坏、收集灵魂与金钱，支持本机双人分屏与十种语言。",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4701810/9b1a9d698e8315fb0fea272f973ca5bc2d26e701/capsule_616x353.jpg?t=1795046846",
      "source": "Steam 商店（appid 4701810）",
      "date": "2026-12-01",
      "url": "https://store.steampowered.com/app/4701810/",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Pistol Cat",
        "物理沙盒",
        "独立游戏"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "开发者自述目标是“加入物理机制、非常蠢的动物森友会，再给猫一把枪”。",
            "任务非线性的收集、运送、破坏与耕种并存，另有数十处隐藏秘密。",
            "支持完整手柄、Steam 成就、云存档与 Remote Play Together。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把沙盒破坏与温馨小镇并置，靠反差制造传播点；小体量项目先把一个机制做到可玩再扩展任务，比堆系统更有效。"
        }
      ]
    },
    {
      "id": "ga-aft-fear",
      "category": "games",
      "subcategory": "新游发售",
      "badge": "恐应研式",
      "badgeType": "game",
      "tag": "恐应研式",
      "title": "恐怖喜剧《恐应研式 恐惧诊断》12 月 1 日发售，关卡按恐惧组合生成",
      "summary": "日本 Hinan Games 的第一人称恐怖喜剧《恐应研式 恐惧诊断》12 月 1 日 17:00 在 Steam 发售，Windows/Mac 双平台，首发八折至 12 月 8 日。游戏先让玩家做恐惧诊断，再把高处、虫子、幽灵乃至办事排队等恐惧组合进专属实验场，官方称组合超过 200 万种。",
      "image": "https://images.ludens.com.tw/uploads/images/wp-content/uploads/2026/11/iaft-fear-diagnosis-key-art.jpg",
      "source": "Ludens Media",
      "date": "2026-12-01",
      "url": "https://www.ludens.com.tw/iaft-fear-diagnosis-steam-release-december-1",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "恐惧诊断",
        "程序生成",
        "Steam"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "试玩版 10 月 21 日上线，至 11 月 23 日完成诊断超过 7700 次、愿望清单破 5800。",
            "正式版收录蜘蛛、小丑、尖锐物与巨型建筑等全部恐惧类型。",
            "商店页声明部分 3D 模型、贴图、文本与译制使用 AI，运行时不生成内容。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把玩家输入变成关卡参数，比固定地图更容易形成“我的故事”；同时把 AI 使用范围写进商店声明，是可参考的合规做法。"
        }
      ]
    },
    {
      "id": "ga-youandme",
      "category": "games",
      "subcategory": "网页游戏",
      "badge": "You & Me",
      "badgeType": "game",
      "tag": "You & Me",
      "title": "韩国独立团队自研 WebGL 网页 3D RPG《You & Me: Level Up》12 月 1 日全球上线",
      "summary": "JENGA 开发的免费暗黑奇幻动作 RPG《You & Me: Level Up》12 月 1 日全球推出，支持 18 种语言。游戏使用团队自研、基于 WebGL 2 的网页 3D 引擎，浏览器打开即玩、边玩边加载区域；网页与 Android 共用服务器和账号，键鼠、触屏、手柄均可操作。",
      "image": "https://images.ludens.com.tw/uploads/images/wp-content/uploads/2026/11/you-and-me-level-up-luna-venice.jpg",
      "source": "Ludens Media",
      "date": "2026-12-01",
      "url": "https://www.ludens.com.tw/you-and-me-level-up-blood-moon-oath-global-launch-december-1",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "WebGL2",
        "网页3D",
        "自研引擎"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "八个职业各有技能树、转职与终极技，队伍最多 10 人、血盟副本最多 8 人。",
            "内置聊天与语音消息自动翻译，支持不同国家玩家同服组队交易。",
            "12 月 1—3 日上市活动提供经验 1.5 倍、掉落与金币 1.3 倍。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "自研 WebGL 引擎换来的免安装与跨端续玩，是小团队争夺轻量用户的有效切入口；自动翻译则把多语言运营成本压进系统里。"
        }
      ]
    },
    {
      "id": "ga-arc-raid",
      "category": "games",
      "subcategory": "测试",
      "badge": "弧光猎人",
      "badgeType": "game",
      "tag": "弧光猎人",
      "title": "《弧光猎人》国服 12 月 1 日开启“同频测试”，PC 端限量删档",
      "summary": "Embark Studios 与腾讯联合开发、腾讯代理的第三人称 PvEvP 撤离射击《弧光猎人》国服 12 月 1 日 10:00 开服，PC 端限量、删档、不付费，11 月 27 日已开放预下载。国服加入安保协议、分流匹配与叛变标红等信任机制改造。",
      "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1808500/header.jpg",
      "source": "GameRes 游资网",
      "date": "2026-12-01",
      "url": "https://www.gameres.com/901203735.html",
      "readTime": 6,
      "hotScore": 94,
      "tags": [
        "ARC Raiders",
        "撤离射击",
        "国服测试"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "GameRes 统计 11 月 30 日至 12 月 6 日共 26 款游戏开测，弧光猎人排在 12 月 1 日首位。",
            "安保协议提供默认友好场次，主动叛变需长前摇且天线全图闪红。",
            "分流匹配按近期行为倾向与携带装备分组，减少 PVE 与 PVP 玩家错配。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“背刺”从零成本战术改成有前摇、有标记的行为，是在用规则设计玩家间的信任；这套机制能否成立，比枪手感更值得在测试期观察。"
        }
      ]
    },
    {
      "id": "ga-ratata",
      "category": "games",
      "subcategory": "独立游戏",
      "badge": "啦嗒铛",
      "badgeType": "game",
      "tag": "啦嗒铛",
      "title": "节奏 Roguelike《啦嗒铛》12 月 1 日公开新 PV，1.3.0 更新瞄准头目战",
      "summary": "Ratata Arts 开发的《啦嗒铛》截至 10 月 15 日全球累计销量突破 20 万份，12 月 1 日在 INDIE Live Expo 2026.12.1 的 INDIE Waves 环节公开新宣传视频，Steam 版同步开启 75 折至 12 月 8 日。",
      "image": "",
      "source": "3DM 游戏网",
      "date": "2026-12-01",
      "url": "https://www.3dmgame.com/news/202611/3961657.html",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "啦嗒铛",
        "INDIE Live Expo",
        "独立游戏"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "1.3.0 更新计划随 Steam 冬季特卖在 12 月中旬上线，重点调整头目战难度。",
            "开发团队把修复卡关与多人联机 Bug、提升稳定性列为最高优先级。",
            "GOG 与 Nintendo Switch 版本仍在开发中。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把新 PV、折扣与版本更新排在同一周，是独立游戏低成本拉回关注度的常见节奏；真正留住玩家的仍是卡关与联机体验的修复。"
        }
      ]
    },
    {
      "id": "en-unity7",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "Unity 7",
      "badgeType": "engine",
      "tag": "Unity 7",
      "title": "Unity 7 定调“不破坏旧项目”：CoreCLR 成默认后端，AI 接入走可选 MCP",
      "summary": "Unity 7 在 2026 年 12 月进入 Beta、2027 年初计划正式发布。核心承诺是项目、技能与代码延续到新版本；CoreCLR 成为默认脚本后端，Surface Cache GI 替代部分烘焙流程，CLI 与公开 API 支持外部工具协作，MCP 让编码智能体接入但不强制使用。",
      "image": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F4tibzkgsd30opzjjqe4y.png",
      "source": "TeckDeck（转述 dev.to 原文）",
      "date": "2026-12-01",
      "url": "https://teckdeck.io/posts/unity-7-arrives-with-a-promise-not-to-break-your-project-and-a-careful-line-on-ai",
      "readTime": 7,
      "hotScore": 95,
      "tags": [
        "Unity 7",
        "CoreCLR",
        "MCP"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "官方路线图指向 2026 年 12 月 Beta、2027 年第一季度正式版，日期尚未最终确认。",
            "CLI 支持外部工具与智能体调用，但不引入强制运行时费用。",
            "Surface Cache GI 与向量工具带来新的变现与渲染路径。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "“升级不重构”比任何新特性都更能降低老项目门槛；AI 以可选协议接入而非内嵌收费，也是对之前定价风波的一次修正。"
        }
      ]
    },
    {
      "id": "en-spartan",
      "category": "engine",
      "subcategory": "引擎版本",
      "badge": "Spartan",
      "badgeType": "engine",
      "tag": "Spartan",
      "title": "开源引擎 Spartan 放出 11 月 29 日新构建，路径追踪路线持续推进",
      "summary": "Spartan Engine 仓库在 11 月 29 日更新版本分支 2026.11.29.23.12，11 月 30 日被引擎数据库收录为最新发布。该项目强调实时前沿渲染方案，近期版本加入参考级路径追踪渲染路径，MIT 许可、源码与构建产物完全开放。",
      "image": "https://opengraph.githubassets.com/1/PanosK92/SpartanEngine",
      "source": "GitHub: PanosK92/SpartanEngine",
      "date": "2026-12-01",
      "url": "https://github.com/PanosK92/SpartanEngine/releases/tag/2026.11.29.23.12",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Spartan",
        "路径追踪",
        "开源引擎"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "版本号采用日期时间戳形式 2026.11.29.23.12，便于按构建日期追踪。",
            "项目定位为小型、完全免费的 3D 实时渲染实验平台。",
            "11 月 28 日的版本已包含参考级路径追踪渲染路径，本轮为后续迭代。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "以日期戳发布高频构建，让渲染实验能被快速复现；想研究实时光追落地细节，这类仓库比稳定版更适合读源码。"
        }
      ]
    },
    {
      "id": "en-threert",
      "category": "engine",
      "subcategory": "图形渲染",
      "badge": "ThreeRT",
      "badgeType": "engine",
      "tag": "ThreeRT",
      "title": "ThreeRT 用 Rust + wgpu 做实时路径追踪，保留 three.js 风格 API",
      "summary": "开源项目 meshy-dev/ThreeRT 以 Rust 与 wgpu 实现硬件光线追踪的实时路径追踪器，场景与玩法包沿用 TypeScript 接口，让熟悉 three.js 的开发者可平滑迁移。仓库约 765 星、MIT 许可，主打全局光照、体素与 WebGPU 场景。",
      "image": "https://opengraph.githubassets.com/1/meshy-dev/ThreeRT",
      "source": "GitHub: meshy-dev/ThreeRT",
      "date": "2026-12-01",
      "url": "https://github.com/meshy-dev/ThreeRT",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "ThreeRT",
        "WebGPU",
        "路径追踪"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "底层为 Rust + wgpu，上层以 TypeScript 包提供场景与玩法 API。",
            "主题覆盖实时渲染、路径追踪、全局光照、体素与 WebGPU。",
            "仓库 MIT 许可、约 765 星，仍处早期阶段。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 three.js 的使用习惯保留下来、把渲染内核换成 Rust/wgpu，是图形项目降低迁移成本的典型思路，值得关注其 API 稳定性。"
        }
      ]
    },
    {
      "id": "en-godot48",
      "category": "engine",
      "subcategory": "引擎版本",
      "badge": "Godot 4.8",
      "badgeType": "engine",
      "tag": "Godot 4.8",
      "title": "Godot 4.8 RC 1 新 API 逐条实测：无分配物理查询与自动缩放文本可用",
      "summary": "Godot Learning 在 RC 1 构建上逐条运行 GDScript 示例：Trail3D、FuzzySearch、可自动缩放的 Label、复用结果对象的物理查询、mip 级纹理流送，以及主屏改为可浮动 Dock。稳定版日期未公布，4.7.2 仍是当前稳定版。",
      "image": "https://godotlearning.com/blog/godot-4-8-whats-new/cover.jpg",
      "source": "Godot Learning",
      "date": "2026-12-01",
      "url": "https://godotlearning.com/blog/godot-4-8-whats-new",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "Godot 4.8",
        "GDScript",
        "渲染"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "示例用 Engine.get_version_info() 在代码中判断 4.8 及以上版本。",
            "2D/3D/Script 等主屏成为普通 Dock，游戏视图默认嵌入主窗口。",
            "物理查询改为复用类型化结果对象，减少每次调用的字典分配。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "RC 阶段读“可执行示例”比读特性列表更有价值：能直接看出哪些 API 已稳定、哪些编辑器习惯需要重学。"
        }
      ]
    },
    {
      "id": "en-unity6010",
      "category": "engine",
      "subcategory": "版本说明",
      "badge": "Unity 6.6",
      "badgeType": "engine",
      "tag": "Unity 6.6",
      "title": "Unity 6000.6.10f1 发布说明：89 条变更、零破坏性改动",
      "summary": "Unity Releases 收录 6000.6.10f1 的逐条解析：11 月 19 日发布、对应变更集 40e81493c67d，共 89 条发布说明；破坏性变更与 API 变更为 0，已知阻断项约 5.6%，升级风险评分 54。",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "source": "Unity Releases",
      "date": "2026-12-01",
      "url": "https://unityreleases.com/releases/6000.6.10f1",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Unity 6.6",
        "发布说明",
        "升级评估"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "页面把 89 条说明按阻断项、API 变更、安全修复与包更新分桶。",
            "破坏性变更与 API 变更计数均为 0，适合作为保守升级目标。",
            "该版本处于 Update/Supported 通道，位于 11f1 之前一档。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "升级前先看“破坏面”而非功能列表：零 API 变更的补丁版本，往往比追新版本更适合生产分支。"
        }
      ]
    },
    {
      "id": "en-godot-upgrade",
      "category": "engine",
      "subcategory": "升级清单",
      "badge": "Godot 4.8",
      "badgeType": "engine",
      "tag": "Godot 4.8",
      "title": "Godot 4.8 升级清单：C# 需 .NET 10，内部类继承与注释写法要改",
      "summary": "Godot Learning 在 RC 1 上整理升级检查表：C# 项目最低要求升到 .NET 10；GDScript 禁止类继承自身嵌套类；三引号字符串当注释会触发独立表达式警告；4.8 新建项目默认忽略失焦窗口的手柄输入，mbedTLS 升到 4.1 后需重测网络。",
      "image": "https://godotlearning.com/blog/godot-4-8-whats-new/cover.jpg",
      "source": "Godot Learning",
      "date": "2026-12-01",
      "url": "https://godotlearning.com/blog/godot-4-8-upgrade-checklist",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Godot 4.8",
        ".NET 10",
        "升级踩坑"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "建议先在副本或版本控制分支升级，并保留一份 4.7.2 导出做对比。",
            "把引擎升级与插件、GDExtension 更新拆成两步，便于定位问题来源。",
            "把警告当错误的项目会因三引号注释写法无法加载。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“升级清单”当验收表逐项勾，比一次性全量升级更可控——尤其是 CI 机器上的 SDK 版本，最容易成为漏网点。"
        }
      ]
    },
    {
      "id": "os-orca",
      "category": "opensource",
      "subcategory": "AI 工具",
      "badge": "orca",
      "badgeType": "ai",
      "tag": "orca",
      "title": "stablyai/orca 单日新增约 1837 星，登顶 AI 代理工具日增榜",
      "summary": "Git Network 12 月 1 日榜单显示，stablyai/orca 以约 1836.9 星/日位列代理工具日增第一；同期 shogunakatsukiremedy/capri-ai-desktop 约 1747.9 星/日，pingdotgg/t3code 约 1564.6 星/日。榜单基于近 7 天星标增量统计。",
      "image": "https://opengraph.githubassets.com/1/stablyai/orca",
      "source": "GitHub: stablyai/orca（Git Network 榜单）",
      "date": "2026-12-01",
      "url": "https://github.com/stablyai/orca",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "GitHub 热榜",
        "AI Agent",
        "orca"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "统计口径为 GitHub 每日新增星标，短历史项目会产生较高日均读数。",
            "同日 security 与 video/game creation 两个主题分别吸引 10211 与 10668 星/日。",
            "仓库本身仍在早期迭代，星标增速不等于产品成熟度。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "热榜适合发现新工具，不适合直接做技术选型；先看 README 与 issue 活跃度，再决定是否接进自己的工作流。"
        }
      ]
    },
    {
      "id": "os-t3code",
      "category": "opensource",
      "subcategory": "AI 工具",
      "badge": "t3code",
      "badgeType": "ai",
      "tag": "t3code",
      "title": "pingdotgg/t3code 日增约 1565 星，成为编码代理赛道新热点",
      "summary": "Git Network 12 月 1 日统计中，pingdotgg/t3code 以约 1564.6 星/日位列代理工具第三，并与 typescript-sdk、tanstack 主题共同形成约 18324.5 星/日的技术圈层。仓库由 pingdotgg 团队维护，属近期上升最快的一批项目。",
      "image": "https://opengraph.githubassets.com/1/pingdotgg/t3code",
      "source": "GitHub: pingdotgg/t3code（Git Network 榜单）",
      "date": "2026-12-01",
      "url": "https://github.com/pingdotgg/t3code",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "t3code",
        "编码代理",
        "TypeScript"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "日增星标约 1564.6，位列当日代理工具第三。",
            "所在主题圈层（ai-agents / typescript-sdk / tanstack）合计约 18324.5 星/日。",
            "榜单数据采样于 12 月 1 日凌晨，短周期波动较大。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同一主题里多个仓库同时上升，通常说明工具链正在形成组合而非单点竞争；观察它们如何互相调用，比单独追星更有用。"
        }
      ]
    },
    {
      "id": "os-rust-anything",
      "category": "opensource",
      "subcategory": "Rust 工具",
      "badge": "rust-anything",
      "badgeType": "engine",
      "tag": "rust-anything",
      "title": "erkamyaman/rust-anything 冲到约 1.19 万星，Rust 迁移工具热度上升",
      "summary": "Git Network 12 月 1 日报告显示，11 月 16 日创建的 erkamyaman/rust-anything 已累计约 11910 星、日均约 488.1 星；同期的 EL4CTEO/fast-anything 约 5062 星、日均约 327.6 星，Rust 迁移类工具成为新焦点。",
      "image": "https://repository-images.githubusercontent.com/1459971684/45485be8-dd9b-4caa-9e29-35dbccff7519",
      "source": "GitHub: erkamyaman/rust-anything（Git Network 榜单）",
      "date": "2026-12-01",
      "url": "https://github.com/erkamyaman/rust-anything",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Rust",
        "迁移工具",
        "GitHub 热榜"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "仓库创建于 11 月 16 日，不到两周累计约 1.19 万星。",
            "日均新增约 488 星，处在 Rust 迁移工具话题前列。",
            "榜单为第三方星标追踪，未计入取消星标。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把已有项目迁到 Rust 的工具突然密集出现，反映性能与内存安全诉求正在外溢；但迁移收益要用基准测试说话，别为语言切换而切换。"
        }
      ]
    },
    {
      "id": "os-artex",
      "category": "opensource",
      "subcategory": "安全代理",
      "badge": "ARTEX",
      "badgeType": "ai",
      "tag": "ARTEX",
      "title": "BaaRai/ARTEX 单日约 1376 星，安全代理主题持续升温",
      "summary": "Git Network 12 月 1 日数据显示，BaaRai/ARTEX 以约 1375.6 星/日挤进安全代理赛道前列；elementalsouls/Claude-BugHunter 同期约 1523 星/日、周增约 11133 星，安全主题整体约 10211.3 星/日。",
      "image": "https://opengraph.githubassets.com/1/BaaRai/ARTEX",
      "source": "GitHub: BaaRai/ARTEX（Git Network 榜单）",
      "date": "2026-12-01",
      "url": "https://github.com/BaaRai/ARTEX",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "安全代理",
        "AI Agent",
        "ARTEX"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "ARTEX 日均新增约 1375.6 星，为安全主题代表项目之一。",
            "同主题 BugHunter 周增约 11133 星，说明代码审查类代理需求集中。",
            "安全代理输出需人工复核，不能当最终判据。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "代理做代码审计的价值在于覆盖面，不在于结论权威；把报告当线索、由人确认修复，才不会引入新的风险。"
        }
      ]
    },
    {
      "id": "os-unreal-lua",
      "category": "opensource",
      "subcategory": "引擎工具",
      "badge": "UE Lua Toolkit",
      "badgeType": "engine",
      "tag": "UE Lua Toolkit",
      "title": "Unreal Engine Lua Modding Toolkit 开源：把 mod 加载、Lua 脚本与 SDK 生成合在一起",
      "summary": "wispbyte8777/unreal-engine-lua-modding-toolkit 于 11 月 29 日创建，MIT 许可、C++ 实现，面向 Windows 上的 UE4/UE5 修改与调试：提供 mod 加载器、Lua 脚本框架、SDK 头生成与运行时对象检视，24 小时内约 278 星。",
      "image": "https://repository-images.githubusercontent.com/1476575809/58bf7647-eb82-4550-b4f1-87fe8e3ec665",
      "source": "GitHub: wispbyte8777/unreal-engine-lua-modding-toolkit",
      "date": "2026-12-01",
      "url": "https://github.com/wispbyte8777/unreal-engine-lua-modding-toolkit",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Unreal Engine",
        "Lua",
        "工具链"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "支持 Lua 与 C++ 编写 mod，并可加载自定义蓝图。",
            "运行时检视与 SDK 生成把原本需要命令行的流程图形化。",
            "仓库 11 月 29 日创建、11 月 30 日进入 Rising 榜第 9 位。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 SDK 生成与运行时检视整合进一个框架，说明 mod 工具链正在工程化；学习其对象访问思路，对自研编辑器插件也有帮助。"
        }
      ]
    },
    {
      "id": "os-goudengine",
      "category": "opensource",
      "subcategory": "开源引擎",
      "badge": "GoudEngine",
      "badgeType": "engine",
      "tag": "GoudEngine",
      "title": "GoudEngine 用 Rust 写 OpenGL 引擎，SDK 覆盖 C#/TS/Python/Lua 等语言",
      "summary": "aram-devdocs/goudengine 是 MIT 许可的 Alpha 阶段 OpenGL 游戏引擎，核心用 Rust 编写，并编译出面向 C/C#、TypeScript、Python、Lua、Swift、Kotlin、Go 与 Rust 的 SDK，目标平台覆盖桌面与 Web。仓库 11 月 30 日仍在持续更新。",
      "image": "https://opengraph.githubassets.com/1/aram-devdocs/GoudEngine",
      "source": "GitHub: aram-devdocs/goudengine",
      "date": "2026-12-01",
      "url": "https://github.com/aram-devdocs/goudengine",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Rust",
        "OpenGL",
        "多语言 SDK"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "引擎核心为 Rust，SDK 覆盖九种以上语言绑定。",
            "项目处于 ALPHA，接口与稳定性尚未承诺。",
            "仓库附带 AI 编码工具配置（Claude Code / Cursor / Gemini）。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "多语言绑定能让不同背景的开发者共用一套渲染核心，但 Alpha 阶段更适合做技术验证，不宜直接承载生产项目。"
        }
      ]
    },
    {
      "id": "tu-pcg-dungeon",
      "category": "tutorials",
      "subcategory": "UE 教程",
      "badge": "PCG 地牢",
      "badgeType": "engine",
      "tag": "PCG 地牢",
      "title": "Epic 官方教程：在 UE 5.8 里用递归 PCG 子图生成分层地牢",
      "summary": "Epic 开发者社区教程用 5.8.4 演示完全在 PCG 图内生成的地下城：递归子图调用自身逐层扩张，用 Get Subgraph Depth 限制层数，Self Pruning 避免房间重叠，并用蓝图自定义 PCG 节点（Point Processor Simple）计算每间房的门。附带 24 个房间模板与完成工程。",
      "image": "https://img.edc-cdn.net/imgproxy/i0C01-xeLpH6Ycr5QQuXjhcNHssbWf40NmN20gHoCDQ/filename:edc_thumbnail_titulo_en_640.png/resizing_type:fill/width:640/height:640/aHR0cHM6Ly9kMWl2N2RiNDR5aGd4bi5jbG91ZGZyb250Lm5ldC9pbWFnZXMvNjJjMWUzNDgtYTVlZi00OGM0LWFmZWYtOWQ3OTRhNjQzMzAwL2VkY190aHVtYm5haWxfdGl0dWxvX2VuXzY0MC5wbmc",
      "source": "Epic 开发者社区",
      "date": "2026-12-01",
      "url": "https://dev.epicgames.com/community/learning/tutorials/6GYn2/unreal-engine-recursive-dungeons-in-pcg-english",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "UE5.8",
        "PCG",
        "程序化生成"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "房间模板遵循三规则：填满 2000×2000 单元、门在边中点、零旋转时基准朝 +X。",
            "换种子即得不同地牢，从入口到每个房间恰好一条路径。",
            "移动 PCG Volume 会改变入口种子，旋转必须按 90 度步进。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "递归子图 + 显式深度上限，是把“生成无限内容”约束成可控工程的关键；先把房间规则写死，再谈随机性。"
        }
      ]
    },
    {
      "id": "tu-level-design",
      "category": "tutorials",
      "subcategory": "UE 教程",
      "badge": "关卡设计",
      "badgeType": "engine",
      "tag": "关卡设计",
      "title": "Epic 社区关卡设计实战：从 LDD、平面图到 Blockout 的完整动线",
      "summary": "Epic 开发者社区中文教程串起关卡设计流程：构思、写关卡设计文档（LDD）、收集参考与画平面图，再用 Modeling Tools 搭高低精度 Blockout，定义摄像机、初始光照、建筑元素、家具、NPC 与阻挡体积，在进入美术制作前验证想法。",
      "image": "https://img.edc-cdn.net/imgproxy/XDyZswZxmuWs6mBpuHM7AC5QMqF6LdMd7_1M5OQoq5k/filename:imagen-de-chatgpt-25-nov-2026-09_09_31-a-m.png/resizing_type:fill/width:640/height:640/aHR0cHM6Ly9kMWl2N2RiNDR5aGd4bi5jbG91ZGZyb250Lm5ldC9pbWFnZXMvMDBmMWY1NjUtZTU0Ni00N2M4LWI2N2EtN2ViOTkzODE3ZDAyL2ltYWdlbi1kZS1jaGF0Z3B0LTI1LW5vdi0yMDI2LTA5XzA5XzMxLWEtbS5wbmc",
      "source": "Epic 开发者社区",
      "date": "2026-12-01",
      "url": "https://dev.epicgames.com/community/learning/tutorials/vyq67/unreal-engine",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "关卡设计",
        "Blockout",
        "LDD"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "教程强调在美术介入前用灰盒验证空间与摄像机视角。",
            "原生 Modeling Tools 即可完成空间构建与初始光照设定。",
            "阻挡体积与可交互物在 Blockout 阶段一并规划。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 LDD 与灰盒放在同一条动线上，能减少“美术做完才发现不好玩”的返工；新手最该先练的是这一步。"
        }
      ]
    },
    {
      "id": "tu-ue-beginner",
      "category": "tutorials",
      "subcategory": "入门教程",
      "badge": "UE 入门",
      "badgeType": "engine",
      "tag": "UE 入门",
      "title": "Unreal Engine 零基础教程：从安装到第一个蓝图可玩场景",
      "summary": "GameDev Academy 的免费入门教程从下载启动器、创建 Epic 账号开始，带读者建空白项目，认识视口、大纲、细节面板与内容抽屉，再用基础形体搭灯柱并用蓝图改变按 Play 后的行为，适合完全没接触过引擎的读者。",
      "image": "https://gamedevacademy.org/wp-content/uploads/2026/11/image-184.jpg",
      "source": "GameDev Academy",
      "date": "2026-12-01",
      "url": "https://gamedevacademy.org/unreal-engine-for-beginners-tutorial",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "UE 入门",
        "蓝图",
        "零基础"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "教程提示引擎安装可能超过 20GB，建议在专用目录管理多个项目。",
            "区分大纲（找 Actor）、视口（操作场景）与细节面板（改属性）三种视图职责。",
            "可下载配套工程文件对照学习。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "零基础教程的价值在“先做出一个能跑的东西”，把按钮认知留给后续；一上来就啃渲染管线最容易劝退。"
        }
      ]
    },
    {
      "id": "tu-android-unity",
      "category": "tutorials",
      "subcategory": "性能教程",
      "badge": "Android + Unity",
      "badgeType": "engine",
      "tag": "Android + Unity",
      "title": "Android 官方 Unity 指南：字符串分配、对象池与 Addressables 的移动优化清单",
      "summary": "Android Developers 的 Unity 入门页给出移动端性能清单：C# 字符串比较与 JSON 配置会频繁分配内存，长文本处理改用 StringBuilder；用对象池替代运行时 Instantiate 并把预热摊到多帧；资源交付用 Play Asset Delivery 与 Addressables 取代 Resources 目录。",
      "image": "https://developer.android.com/static/images/social/games-dev-center.jpg",
      "source": "Android Developers",
      "date": "2026-12-01",
      "url": "https://developer.android.com/games/engines/unity/start-in-unity",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Android",
        "Unity",
        "内存优化"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "建议复用 YieldInstruction 实例，避免每次等待都 new 一个对象。",
            "用 Memory Advice API 的红/黄/绿灯信号判断运行时内存压力。",
            "ScriptableObject 适合跨场景数据与编辑器期修改，优先于默认 JSON。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "移动端卡顿大多来自分配与瞬时实例化，这份清单可直接转成 code review 检查项，比泛泛谈“性能优化”实用得多。"
        }
      ]
    },
    {
      "id": "tu-ue-interp",
      "category": "tutorials",
      "subcategory": "技术文章",
      "badge": "UE 插值",
      "badgeType": "engine",
      "tag": "UE 插值",
      "title": "UE 动画插值实战：Lerp、FInterpTo 与曲线资产该怎么选",
      "summary": "中文技术长文梳理 UE 动画插值的取舍：FInterpTo 的 DeltaTime 必须稳定，网络同步时 InterpSpeed 过大反而会冲向过期位置并回拉；敏感场景可切 FInterpConstantTo 或设最大插值距离直接传送；多阶段动画节奏则交给 Timeline 与曲线资产。",
      "image": "",
      "source": "编程知识（hqwc.cn）",
      "date": "2026-12-01",
      "url": "http://www.hqwc.cn/a/279028.html",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "UE",
        "插值",
        "网络同步"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "网络同步案例把 InterpSpeed 与更新频率关联，并设置最大插值距离。",
            "Timeline 可把可视化曲线输出接给 Lerp 的 Alpha 或材质参数。",
            "文中记录了位置同步“抖动”的复现与修正过程。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "插值不是越快越好：在网络环境里，承认“该传送就传送”比强行平滑更能保住手感。"
        }
      ]
    },
    {
      "id": "tu-niagara-data",
      "category": "tutorials",
      "subcategory": "技术文章",
      "badge": "Niagara",
      "badgeType": "engine",
      "tag": "Niagara",
      "title": "Niagara 数据驱动特效：用 User Parameter 解耦特效与玩法逻辑",
      "summary": "中文实战文章拆解 Niagara 的参数化思路：把变量标记为 User Parameter 后，蓝图可用 Set Niagara Variable 从外部驱动颜色与强度，一个特效资产复用到多种玩法；外部数据可用共享内存或本地 UDP 推送，避免高频 HTTP 握手拖慢实时调参。",
      "image": "",
      "source": "编程知识（hqwc.cn）",
      "date": "2026-12-01",
      "url": "http://www.hqwc.cn/news/2032591.html",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Niagara",
        "粒子",
        "数据驱动"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Emitter Handle 可定位指定发射器，参数名大小写与空格必须完全一致。",
            "案例用 Python 轮询行情并归一化，再经本地 UDP 送入 UE。",
            "参数失配时粒子不会有明确报错，表现为“数值没驱动到”。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把特效行为从数据源解耦，是复用资产的关键；而“无报错但没效果”的坑，正说明参数命名规范要写进团队约定。"
        }
      ]
    },
    {
      "id": "ai-gemini-price",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "Gemini 4",
      "badgeType": "ai",
      "tag": "Gemini 4",
      "title": "Gemini 4 Carbon/Argon 12 月 1 日起价格翻倍：输入 2→4 美元、输出 10→20 美元",
      "summary": "Google 定价页显示，Gemini 4 Carbon 与 Argon 标准付费档自 12 月 1 日起从每百万输入 token 2 美元、输出 10 美元调整为 4 美元与 20 美元；上下文缓存同步从 0.10 涨到 0.20 美元，批处理从 1/5 涨到 2/10 美元，两款均仅支持隐式缓存。",
      "image": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto/https%3A%2F%2Fwww.nilesharma.space%2Fblog%2Fcovers%2Fgemini-api-pricing.webp",
      "source": "DEV Community（核对 Google 定价页）",
      "date": "2026-12-01",
      "url": "https://dev.to/nilesharma0108/gemini-api-pricing-in-2026-gemini-4-carbon-doubles-dec-1-plus-flash-free-tier-and-batch-rates-50ni",
      "readTime": 7,
      "hotScore": 96,
      "tags": [
        "Gemini 4",
        "API 定价",
        "成本"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Carbon 与 Argon 输入/输出同价，但 Argon 每轮消耗 token 更少。",
            "思考 token 计入输出计费，预算估算不能只算可见回复。",
            "两款模型都不在免费层，显式缓存方式不支持。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同等单价下“更省 token”的模型实际更便宜；把缓存、批处理与思考 token 一起算进成本模型，才是可复用的估算方式。"
        }
      ]
    },
    {
      "id": "ai-gemini-reroute",
      "category": "ai",
      "subcategory": "API 变更",
      "badge": "Gemini 2.5",
      "badgeType": "ai",
      "tag": "Gemini 2.5",
      "title": "12 月 1 日起 Gemini 2.5 请求静默改道到 3.8 Flash / 3.5 Flash-Lite",
      "summary": "Google AI Studio 更新日志显示，自 12 月 1 日起发往 gemini-2.5-pro 的请求由 gemini-3.8-flash 应答，gemini-2.5-flash 由 gemini-3.5-flash-lite 应答，不返回错误但按实际模型计费。同时 thinking_level 取代 thinking_budget，temperature/top_p 等采样参数被忽略。",
      "image": "https://dotsbot.co/api/media/file/gemini-4-carbon-key-art-a-translucent-crystal-beside-the-gemini-4-carbon-logo-on-1200x630.jpg",
      "source": "DotsBot（引 Google 更新日志）",
      "date": "2026-12-01",
      "url": "https://dotsbot.co/guides/gemini-api-carbon-argon-prices-double-gemini-2-5-models-reroute",
      "readTime": 7,
      "hotScore": 95,
      "tags": [
        "Gemini 2.5",
        "API 迁移",
        "静默改道"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "请求仍返回 200，代码里的模型字符串不变，但账单按新模型计。",
            "Function calling 需带 call_id 与 name，预填模型轮次会返回 400。",
            "gemini-omni-1.1-flash 的改道日期为 12 月 3 日。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "“不报错的变更”最危险：把模型字符串与参数校验写进启动自检，比等到账单异常再排查省事得多。"
        }
      ]
    },
    {
      "id": "ai-gemini31pro",
      "category": "ai",
      "subcategory": "模型条目",
      "badge": "Gemini 3.1 Pro",
      "badgeType": "ai",
      "tag": "Gemini 3.1 Pro",
      "title": "模型库收录 Gemini 3.1 Pro Preview：百万上下文、65K 输出",
      "summary": "模型信息站 12 月 1 日更新的条目显示，google/gemini-3.1-pro-preview 支持 100 万 token 上下文与 6.5 万 token 最大输出，输入模态覆盖文本、图像、文件、音频与视频；提示词不超过 20 万 token 时输入 2 美元、输出 12 美元每百万 token。",
      "image": "https://zicq.com/_assets/zicq-og.3b4b2b9f95.png",
      "source": "ZICQ 模型库",
      "date": "2026-12-01",
      "url": "https://zicq.com/zh/models/google--gemini-3.1-pro-preview",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Gemini 3.1 Pro",
        "长上下文",
        "多模态"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "上下文窗口 100 万 token，最大输出 65K token。",
            "提示词超过 20 万 token 时单价升至 4/18 美元每百万 token。",
            "条目为第三方模型库聚合信息，实际能力以官方说明为准。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "长上下文不等于长记忆：把检索与摘要做在前面，仍比把整库塞进提示词更可控。"
        }
      ]
    },
    {
      "id": "ai-jabali",
      "category": "ai",
      "subcategory": "AI 游戏工具",
      "badge": "Jabali",
      "badgeType": "ai",
      "tag": "Jabali",
      "title": "Jabali 把 AI 游戏生成做成版本化项目：改跳跃手感不覆盖上一个可玩版本",
      "summary": "工具目录收录的 Jabali Studio 主打“持续迭代”而非一次性生成：AI 制作人 Bali 先搭出可玩 v0.1，后续新关卡、角色与对白会沿用项目视觉规则，改动以版本号保存；脚本可检视编辑，并可在手机、平板与桌面上试玩后发布链接。",
      "image": "https://www.aitoolnet.com/uploadfile/202611/f58f6cb1f5f0d2.png",
      "source": "AI Tool Net（工具目录）",
      "date": "2026-12-01",
      "url": "https://www.aitoolnet.com/jabali-ai-game-maker",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "AI 游戏生成",
        "版本管理",
        "Jabali"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "首次生成包含核心循环、控制、首个房间、敌人与战利品。",
            "项目规则会复用视觉规范与对白语气，减少新内容与旧设定割裂。",
            "工具方还将在 12 月 4—6 日举办浏览器创作 Game Jam。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“版本化”和“项目规则”做进生成工具，说明 AI 游戏创作正从玩具走向工程；是否真能守住一致性，还要看实际项目。"
        }
      ]
    },
    {
      "id": "ai-rea7",
      "category": "ai",
      "subcategory": "开源代理",
      "badge": "rea 7.0.0",
      "badgeType": "ai",
      "tag": "rea 7.0.0",
      "title": "morluto/rea 发布 7.0.0，11 月 30 日加入代理工具发布潮",
      "summary": "Git Network 12 月 1 日统计显示，morluto/rea 于 11 月 30 日发布 rea-agents-7.0.0；同日 n8n-io/n8n 发布 2.49.9，NousResearch/hermes-agent 于 11 月 28 日发布 0.23.5，farion1231/cc-switch 于 11 月 29 日更新 v4.0.45。",
      "image": "https://repository-images.githubusercontent.com/1209966933/1a3fef9a-be4b-41f4-8830-a94c0e8288cc",
      "source": "GitHub: morluto/rea releases",
      "date": "2026-12-01",
      "url": "https://github.com/morluto/rea/releases/tag/rea-agents-7.0.0",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "rea",
        "AI Agent",
        "版本发布"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "7.0.0 为大版本号更新，发布时间为 11 月 30 日。",
            "同期发布集中在工作流与代理框架，反映工具链迭代密度。",
            "发布信息来自第三方 GitHub 星标追踪，细节以 release note 为准。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同一周多个代理框架同步发版，说明生态仍在快速试错；升级前先读 breaking changes，别让代理链在版本切换中失联。"
        }
      ]
    },
    {
      "id": "ai-hermes",
      "category": "ai",
      "subcategory": "开源代理",
      "badge": "Hermes Agent",
      "badgeType": "ai",
      "tag": "Hermes Agent",
      "title": "NousResearch/hermes-agent 发布 v0.23.5，开放权重代理继续迭代",
      "summary": "NousResearch 于 11 月 28 日发布 hermes-agent v0.23.5，被 Git Network 列入 12 月 1 日值得关注的代理工具发布清单。项目延续开放权重路线，与同期 rea 7.0.0、n8n 2.49.9 一同构成本周的代理工具更新潮。",
      "image": "https://opengraph.githubassets.com/1/NousResearch/hermes-agent",
      "source": "GitHub: NousResearch/hermes-agent releases",
      "date": "2026-12-01",
      "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5",
      "readTime": 6,
      "hotScore": 81,
      "tags": [
        "Hermes Agent",
        "开放权重",
        "AI Agent"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "版本 v0.23.5 发布日期为 11 月 28 日。",
            "项目仓库以开放权重与研究用途代理为主要方向。",
            "具体变更条目以 GitHub release 页面为准。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "开放权重代理让本地实验成为可能，但要把它接入生产工作流，仍需自己补齐权限隔离与日志审计。"
        }
      ]
    },
    {
      "id": "co-reddit-jam",
      "category": "contest",
      "subcategory": "线上黑客松",
      "badge": "Reddit GOTD",
      "badgeType": "event",
      "tag": "Reddit GOTD",
      "title": "Reddit Game of the Day 黑客松 3.5 万美元奖池，12 月 8 日截稿",
      "summary": "Devpost 上的 Reddit Game of the Day Hackathon 2026 面向全球开发者，参赛者用 Devvit Web 在 Reddit 帖内做小而可重复的每日游戏，可使用 React、Phaser、three.js 或 Godot/Unity 导出；提交截止 12 月 8 日 18:00 太平洋时间，总奖金 3.5 万美元。",
      "image": "https://d112y698adiu2z.cloudfront.net/photos/production/challenge_thumbnails/005/533/494/datas/large.png",
      "source": "Devpost（Reddit 官方赛事页）",
      "date": "2026-12-01",
      "url": "https://redditgameofday2026.devpost.com/",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Game Jam",
        "Devvit Web",
        "每日游戏"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "最佳每日游戏 1.5 万美元，最佳移植游戏 6000 美元，另有荣誉提名与反馈奖。",
            "参赛需建公开测试 subreddit（成员少于 200）并发布可运行演示帖。",
            "评审期为 12 月 9—16 日，项目须为 11 月 11 日后新作或重大更新。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“每日一局”作为平台内原生玩法，是很适合学生队伍的小体量切入口；先做出一个可重复的核心循环，比堆功能更容易拿奖。"
        }
      ]
    },
    {
      "id": "co-jam-ai",
      "category": "contest",
      "subcategory": "Game Jam 规则",
      "badge": "AI 规则盘点",
      "badgeType": "event",
      "tag": "AI 规则盘点",
      "title": "12 月至 1 月 Game Jam 的 AI 规则地图：鼓励、限制与全面禁用并存",
      "summary": "VibeStack Weekly 梳理 12 月至次年 1 月各 Jam 对生成式 AI 的规则：Focaccai AI Browser Game Jam 6 与 Gamedev.js Jam 2027 明确鼓励；Bezi Jam 15 要求披露工具；Pixel Forge MEGA JAM、Craftpix Indie Jam #2、7dfps 2026、PROCJAM、Godot Wild Jam #100 等明确禁用。",
      "image": "https://vibestackweekly.com/og-image.png",
      "source": "VibeStack Weekly",
      "date": "2026-12-01",
      "url": "https://vibestackweekly.com/game-jams-that-allow-ai",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Game Jam",
        "AI 规则",
        "赛事选择"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Godot Wild Jam #100 定于 12 月 11—20 日，禁止任何 AI 包括 vibe coding。",
            "7dfps 2026（12 月 3—12 日）、PROCJAM（12 月 4—13 日）均写明 NO GEN AI。",
            "GameDev.tv Holiday Jam 等赛事页面未写明规则，需到 Discord 确认。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "报名前先读 AI 条款并保留创作过程记录，是参加 Jam 的基本功；规则差异本身也说明“能用 AI 到什么程度”仍无行业共识。"
        }
      ]
    },
    {
      "id": "co-bili-campus",
      "category": "contest",
      "subcategory": "招聘·校招",
      "badge": "B站 2027 届",
      "badgeType": "event",
      "tag": "B站 2027 届",
      "title": "哔哩哔哩 2027 届游戏岗位在招：客户端 Unity/UE、服务端与 AI 风控",
      "summary": "校园岗位聚合页显示，哔哩哔哩上海 2027 届在招岗位中包含游戏服务端工程师、游戏客户端工程师（Unity3D）、游戏客户端工程师（Unity3D/Unreal）与游戏 AI 风控算法工程师等，面向 2027 届本科及以上、计算机或软件工程相关专业。",
      "image": "https://jobs.ultraai.site/zhixianji-logo.png",
      "source": "UltraAI 招聘（汇总 B 站官方岗位）",
      "date": "2026-12-01",
      "url": "https://jobs.ultraai.site/sources/bilibili_campus?page=3",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "2027 校招",
        "Unity",
        "Unreal"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "客户端岗位同时列出 Unity3D 与 Unity3D/Unreal 两个方向。",
            "同期还有游戏市场营销、品牌营销与版本运营等非技术岗位。",
            "页面为第三方聚合，投递前须回官方招聘渠道核对岗位状态。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Unity/UE 同时出现在同一家公司岗位列表里，说明引擎经验正从“会一种”转向“能迁移”；在校期间做两款小原型比背 API 更有说服力。"
        }
      ]
    },
    {
      "id": "co-mihayou-tech",
      "category": "contest",
      "subcategory": "招聘·校招",
      "badge": "米哈游技术策划",
      "badgeType": "event",
      "tag": "米哈游技术策划",
      "title": "米哈游技术策划校招岗位更新：要能快速搭可交互 Demo 验证玩法",
      "summary": "岗位页 11 月 29 日更新的米哈游技术策划（上海·校招）职责包括：参与核心玩法前期技术验证、快速搭可交互 Demo 回答“好不好玩”，为策划团队开发工具与编辑器，并解决玩法与系统融合时的实现问题；要求掌握 C#/C++/Python/Lua 中至少一种并有 Unity/UE 使用经验。",
      "image": "https://offerseek.ai/jobs/148209/opengraph-image?2b60fc77d4e518b1",
      "source": "OfferSeek（米哈游校招岗位）",
      "date": "2026-12-01",
      "url": "https://offerseek.ai/jobs/148209",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "2027 校招",
        "技术策划",
        "Game Jam"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "加分项包括 AI 工具辅助设计、生成式 AI/智能体实践与完整 Game Jam 经历。",
            "申请须提供游戏经历与作品，重点考察技术实现案例。",
            "岗位强调在“感性设计讨论”与“理性实现逻辑”之间切换。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "技术策划把“玩法验证”做成岗位核心，说明行业更看重可运行原型；学生用 Game Jam 作品当作证据，比罗列课程更直接。"
        }
      ]
    }
  ]
};
