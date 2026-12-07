window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-04",
    "weekday": "星期五",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-04 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Xbox 一口气放开四道闸门：概念审批缩至 1 天、零售主机变开发机、万人试玩免认证",
      "谷歌 Labs 上线 Pillowfort：在画面上圈一下就能改游戏，ustwo 已下场试用",
      "Unity 6000.6.12f1 修复一批真机稳定性问题，CLI 1.1.0 把 agent skill 装进 Pipeline",
      "MiniMax M4 已上线 API 与 MiniMax Code，权重待发布",
      "Sensor Tower：GTA6 上线 11 天后 PS 其他游戏玩家数跌 38%；白马湖科创大赛 40 强决出"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6000.6.12f1 修复 Burst/CoreCLR/Adreno 一批问题；CLI 1.1.0 随 Pipeline 分发 agent skill",
        "badge": "6.6",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "GDK 新着色器编译器基于 Mesa ACO，编译快 4~5 倍；FSR 4.1.2 登陆 Xbox",
        "badge": "GDK",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 RC 1 功能锁定，Trail3D/逐 mip 流送/接触阴影落地；C# 门槛升至 .NET 10",
        "badge": "4.8 RC1",
        "color": "#478cbf"
      },
      {
        "name": "Defold / Others",
        "type": "引擎",
        "status": "GoudEngine 多语言绑定、GameMaker 采纳 Godot AI 贡献准则，开源引擎治理趋严",
        "badge": "生态更新",
        "color": "#ff9800"
      }
    ]
  },
  "hero": {
    "id": "hero-xbox-dev-update",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "Xbox 一次放开四道开发闸门：零售主机变开发机、概念审批缩至 1 天、万人试玩免认证",
    "summary": "微软 12 月 2 日公布 Xbox 开发者生态大更新：取消上线前概念审批、ID@Xbox 团队可将零售主机激活为开发机、PlayFab 基础模式对所有 Xbox 游戏免费、Playtest 支持向最多 1 万名玩家分发免认证版本。GDK 换用 Mesa ACO 后端着色器编译器，编译快 4~5 倍、运行最高提升 16%。把工具链和发行门槛同时压低，比单纯堆硬件参数更能拉起一个平台的产能。",
    "image": "https://assetsio.gnwcdn.com/xbox-series-x_lxcHHt4.png?width=1200&height=630&fit=crop&enable=upscale",
    "source": "GamesIndustry.biz",
    "date": "2026-12-02",
    "url": "https://www.gamesindustry.biz/xbox-announces-raft-of-dev-features-including-faster-approvals-ai-ready-workflows-and-easier-distribution-to-playtesters-and-reviewers",
    "readTime": 6,
    "hotScore": 95,
    "tags": [
      "Xbox",
      "开发者生态",
      "GDK",
      "PlayFab",
      "Playtest",
      "FSR4.1.2"
    ],
    "content": [
      {
        "title": "改动清单",
        "type": "list",
        "items": [
          "上线前概念审批取消，多数作品从最多 14 个工作日压到 1 天，身份、法律、安全与发行认证仍保留",
          "ID@Xbox 成员可把零售 Xbox 主机激活为开发套件，无需先申请专用开发硬件",
          "GDK 内置 xdxc.exe 采用 Mesa 实验性 ACO 后端，着色器编译提速 4~5 倍、运行时最高 +16%；AMD FSR 4.1.2 与 Lite 同步登陆",
          "PlayFab Foundation Mode 面向全部 Xbox 作品免费开放；Playtest 可向 PC 与主机端最多 1 万名玩家分发私密版本，12 月 4 日起提供一次性评测码"
        ]
      },
      {
        "title": "观察",
        "type": "text",
        "text": "这批更新把开发成本与试错成本一起往下压：省掉的 14 天审批、不用采购的专用开发机、不必走认证的万人测试，都是实打实的生产力。Xbox CLI 明确按 agent-friendly 设计，命令行可脚本化 Partner Center 配置，等于把 AI 编程助手正式接进主机工作流。对中小团队而言，平台竞争正在从「谁的画面更强」转向「谁能更快让一个想法跑起来」。"
      }
    ]
  },
  "items": [
    {
      "id": "in-pillowfort",
      "category": "industry",
      "subcategory": "AI创作平台",
      "title": "谷歌 Labs 上线 Pillowfort：在画面上圈一下就能改游戏，ustwo 已下场试用",
      "summary": "Google Labs 12 月 3 日推出实验性网页工具 Pillowfort，基于 Gemini 4 模型家族，支持从草图、 guided 问答或 remix 他人作品起步，边试玩边在屏幕上圈画批注改游戏，可导出 ZIP。首批面向美、印、日、墨等七国 18 岁以上用户。参与的 ustwo 与 plai 是工作室本身，The Verge 已更正并非《纪念碑谷》开发商 Ustwo Games。",
      "source": "The Verge",
      "date": "2026-12-03",
      "url": "https://www.theverge.com/tech/1049659/google-pillowfort-labs-ai-experiment-gaming",
      "image": "https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/videoframe_28221.png?quality=90&strip=all&crop=0%2C3.4613147178592%2C100%2C93.077370564282&w=1200",
      "badge": "新工具",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 94,
      "tags": [
        "Google Labs",
        "Pillowfort",
        "Gemini 4",
        "AI游戏创作",
        "ustwo"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "网页端画布支持 2D/3D 游戏构建、迭代与发布，由 Gemini 4 模型家族驱动",
            "从引导问答、手绘草图或从展示作品 remix 三种方式起步；上传素材不用于训练模型",
            "可暂停实时游戏，直接在画面上圈画、涂改或钉注释，配合对话式修改；支持实时切换试玩与编辑",
            "一键分享链接或导出完整 ZIP；首批七国 18+ 开放，后续支持发布到 Google Playground"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「改哪里」从一句话变成屏幕上的一个圈，是这个工具最值得借鉴的交互取舍——空间化的反馈比纯聊天描述精确得多。它更接近原型画布而非成品引擎，适合验证玩法，别指望替代完整生产管线。"
        }
      ]
    },
    {
      "id": "in-sensor-gta6",
      "category": "industry",
      "subcategory": "市场数据",
      "title": "Sensor Tower：GTA6 上线 11 天后，PS 上其他游戏玩家数掉了 38%",
      "summary": "Sensor Tower 统计显示，《GTA 6》发售 11 天后，PlayStation 平台上玩其他游戏的玩家减少 38%，Xbox 上减少 25%；《使命召唤》在 PS 与 Xbox 的日活分别下滑 56% 和 48%。头部作品对同平台其他游戏的注意力挤压在这一代主机上表现得格外明显。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-03",
      "url": "https://www.gamesindustry.biz/sensor-tower-people-playing-games-other-than-gta-6-dropped-38-on-playstation-and-25-on-xbox-11-days-following-launch",
      "image": "https://assetsio.gnwcdn.com/sophscreenshotgta6_4NhY8l9.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "数据",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "GTA6",
        "Sensor Tower",
        "DAU",
        "主机市场"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "《GTA 6》上线 11 天后，PS 平台玩其他游戏的玩家数下降 38%，Xbox 下降 25%",
            "《使命召唤》同期 PS 日活 -56%、Xbox -48%",
            "数据口径为平台内活跃玩家的转移，不等于这些游戏的用户永久流失"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "对排期而言这是个硬提醒：超级大作的首发窗口不是「流量红利期」，而是同平台其他产品的注意力黑洞。中小项目要么错峰，要么把卖点做成与它完全不同的体验。"
        }
      ]
    },
    {
      "id": "in-steam-offplatform",
      "category": "industry",
      "subcategory": "市场数据",
      "title": "Rokky 调查：69% 的 Steam 玩家在站外买游戏，降价是首要原因",
      "summary": "Rokky 新数据显示，69% 的 Steam 用户会在平台之外购买游戏，56% 的人给出「价格更低」作为主要原因；接近一半的受访者表示自己买的全价作品变少了。第三方 key 站与区域定价正在重塑 PC 玩家的购买路径。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/69-of-steam-users-purchase-games-off-platform-nearly-half-are-buying-fewer-full-price-titles",
      "image": "https://assetsio.gnwcdn.com/steam_ROoZJs3.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "数据",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Steam",
        "Rokky",
        "定价",
        "PC发行"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "69% 的 Steam 用户曾在平台外渠道购买游戏",
            "56% 的主要动机是更低的价格",
            "近半数受访者表示全价游戏购买量下降"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "玩家对价格敏感度上升，意味着定价与折扣策略已经和玩法质量同等重要。做 PC 发行时把区域定价、首发折扣和 key 渠道纳入整体方案，比只盯 Steam 后台数据更现实。"
        }
      ]
    },
    {
      "id": "in-future-loss",
      "category": "industry",
      "subcategory": "财报",
      "title": "Future plc 半年亏 2.02 亿英镑，PC Gamer 等游戏品牌进入「转型期」",
      "summary": "英国媒体集团 Future 公布 2.02 亿英镑亏损，称旗下游戏品牌正处于「转型」阶段，以 PC Gamer 为例强调原创专业内容、向新平台扩张并减少对 Google 流量的依赖。传统游戏媒体的流量结构正在被搜索与 AI 摘要改写。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-03",
      "url": "https://www.gamesindustry.biz/media-publisher-future-says-its-gaming-brands-are-in-transition-as-it-posts-202m-loss",
      "image": "https://assetsio.gnwcdn.com/pc-gaming-show_DpqhYOR.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "财报",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Future plc",
        "PC Gamer",
        "媒体转型"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "Future plc 报告 2.02 亿英镑亏损",
            "游戏品牌被描述为处于「过渡」阶段",
            "PC Gamer 转向人类原创专业内容、拓展新平台、降低对 Google 流量依赖"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "当搜索入口不再稳定导流，内容方唯一能守住的是「人写的东西」。对个人技术站同样成立：把内容做成可检索的结构化资产，比押注单一平台推荐更抗风险。"
        }
      ]
    },
    {
      "id": "in-hidden-horses",
      "category": "industry",
      "subcategory": "工作室",
      "title": "前 id Software 员工组建员工所有制工作室 Hidden Horses",
      "summary": "一批前 id Software 员工成立员工共同持有的工作室 Hidden Horses，坦言微软裁员后行业结构失衡，选择用众筹方式启动首款游戏。他们把「人比 CEO 更有价值」写进了团队治理方式。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/the-people-that-work-in-the-industry-are-far-more-valuable-than-a-ceo-former-id-software-staff-explain-why-their-new-studio-hidden-horses-is-employee-owned",
      "image": "https://assetsio.gnwcdn.com/Hidden-Horses-logo.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "人物",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "Hidden Horses",
        "id Software",
        "员工所有制",
        "众筹"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "工作室由前 id Software 员工组建，采用员工所有制结构",
            "团队谈及微软裁员后的行业震荡与现有 Studio 结构错配",
            "首款游戏通过众筹启动，绕开传统发行融资路径"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "员工所有制不是情怀标签，而是把裁员风险从个人转移到结构上的一种制度设计。对小团队来说，权益结构设计和玩法设计一样需要提前想清楚。"
        }
      ]
    },
    {
      "id": "in-arcade-crew",
      "category": "industry",
      "subcategory": "发行整合",
      "title": "发行商 The Arcade Crew 并入母公司 Dotemu，原创 IP 统一走 Dotemu 品牌",
      "summary": "《Drop Duchy》发行商 The Arcade Crew 并入母公司 Dotemu，原创作品将以 Dotemu 品牌发行，与《怒之铁拳 4》等授权作品并列；官方称不裁员。品牌收敛背后是独立发行资源向母品牌聚拢。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/drop-duchy-publisher-the-arcade-crew-folds-into-parent-dotemu-to-benefit-from-the-large-audience-dotemu-has-grown",
      "image": "https://assetsio.gnwcdn.com/arcade-crew.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "发行",
      "badgeType": "business",
      "readTime": 4,
      "hotScore": 83,
      "tags": [
        "Dotemu",
        "The Arcade Crew",
        "发行整合"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "The Arcade Crew 并入 Dotemu，原创 IP 改由 Dotemu 品牌发行",
            "与《怒之铁拳 4》《战锤》等授权产品并列",
            "官方确认本次调整不涉及裁员"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "独立子品牌被母公司吸收，往往意味着获客成本已经高到需要合并渠道。对开发者来说，签约前看清发行方的品牌归属与长线资源，比看短期分成比例更重要。"
        }
      ]
    },
    {
      "id": "ga-kuro-burn",
      "category": "games",
      "subcategory": "新作首曝",
      "title": "库洛《不完全燃烧》首曝：从单人轮切转向四人共斗，12 月 25 日技术测试",
      "summary": "库洛游戏 12 月 3 日公开首款多人动作新作《不完全燃烧》，同步发布 PV《原爆点》与概念 CG《焦壳》，展示四人协作、浮空机动、巨型 BOSS 与合击技，采用二次元角色建模加风格化写实场景。小规模、不计费、删档 PC 技术测试定档 12 月 25 日。",
      "source": "游资网",
      "date": "2026-12-03",
      "url": "https://www.gameres.com/901203783.html",
      "image": "https://img.gameres.com/media/portal/article/2026/12/1796297633_ff416df9.jpg",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "库洛游戏",
        "不完全燃烧",
        "多人动作",
        "技术测试"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "首曝 PV 与概念 CG 分工：一个展示实机与玩法，一个铺陈世界观",
            "四名「燃烧者」定位覆盖输出、前排抗伤、团队辅助，仍保留完整独立攻击模组",
            "技术测试为小规模、不计费、删档保密测试，仅 Windows 端，12 月 25 日开启",
            "视觉沿用冷峻色调与厚重光影，机械幻想与魔法文明混搭"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把多人共斗做成战斗系统底座，而不是单人框架上挂个联机开关，是产品定位上的根本变化。高速 ACT 加多人同步加巨型 BOSS 对网络与性能都是硬仗，技术测试的真实表现比 PV 更值得盯。"
        }
      ]
    },
    {
      "id": "ga-kuro-deep",
      "category": "games",
      "subcategory": "设计拆解",
      "title": "5000 字拆解《不完全燃烧》：从 PV 细节看库洛的多人化技术门槛",
      "summary": "对《不完全燃烧》首曝内容的技术向拆解指出，PV 中四名角色同时在场对抗体型远超玩家的 BOSS，战斗风格与《怪物猎人》系列并不相同。多人联机从附加功能变成核心体验，会在整体框架、养成、商业化与社交设计上带来连锁改动。",
      "source": "网易",
      "date": "2026-12-03",
      "url": "https://www.163.com/dy/article/LD7KNFC00511CVBI.html",
      "image": "",
      "badge": "拆解",
      "badgeType": "game",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "不完全燃烧",
        "战斗设计",
        "多人联机",
        "库洛"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "PV 展示四名角色同场对抗大体型 BOSS，敌我体量悬殊服务「协力」感",
            "官方此前招聘信息已透露在研多人联机产品，外界曾解读为怪猎like",
            "从《战双》《鸣潮》的单人轮切转向多人，涉及框架、养成与商业化重构"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同一款游戏从单人改成多人，牵动的是整条设计链而不是加个组队按钮。这类转型项目的成败，通常藏在Matchmaking、战斗同步与养老留存这些不出现在 PV 里的地方。"
        }
      ]
    },
    {
      "id": "ga-tft-pc",
      "category": "games",
      "subcategory": "跨端发行",
      "title": "《金铲铲之战》PC 版开启 Beta 不删档测试，账号与资产跨平台互通",
      "summary": "腾讯 12 月 3 日启动《金铲铲之战》PC 版 Beta 不删档测试，玩家无需安卓模拟器即可在电脑上游玩；PC 版延续移动端玩法，支持账号数据与游戏资产互通、跨端匹配，并针对原生键鼠操作做了优化，部分系统暂未开放。",
      "source": "每日经济新闻",
      "date": "2026-12-03",
      "url": "https://www.nbd.com.cn/articles/2026-12-03/4667479.html",
      "image": "",
      "badge": "跨端",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "金铲铲之战",
        "腾讯",
        "PC版",
        "跨端互通"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "PC 版 Beta 不删档测试开启，无需模拟器原生运行",
            "账号数据、游戏资产互通，支持跨端匹配",
            "键鼠操作做了针对性优化，部分系统与玩法暂未开放"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把手游搬到 PC 不是简单分辨率适配，原生键鼠与跨端匹配意味着输入层和匹配池都要重新设计。数据互通做得越彻底，技术债越早暴露，这才是这类项目的真实门槛。"
        }
      ]
    },
    {
      "id": "ga-rayman-retold",
      "category": "games",
      "subcategory": "经典重启",
      "title": "《Rayman Legends Retold》发售，育碧称其「不止于重制」",
      "summary": "育碧蒙彼利埃 12 月 3 日推出《Rayman Legends Retold》。品牌制作人 Loïc Gounon 表示新作为未来的 Rayman 项目「打下新基础」，定位超越单纯的复刻。经典 IP 用重制版重建技术底座，正成为老厂牌的低风险试水方式。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-03",
      "url": "https://www.gamesindustry.biz/games/rayman-legends-restored",
      "image": "https://assetsio.gnwcdn.com/ar5zbq.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "发售",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Rayman",
        "育碧",
        "重制",
        "平台跳跃"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "《Rayman Legends Retold》于 12 月 3 日发售",
            "制作人称本作超越单纯 remake，为后续项目建立新基础",
            "由育碧蒙彼利埃团队开发"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "经典 IP 重制的价值不只是卖情怀，更是用可控成本验证新引擎与新管线。对独立开发者同样适用：把旧作重制当成技术练兵，往往比直接开新项目更稳。"
        }
      ]
    },
    {
      "id": "ga-guns-eschaton",
      "category": "games",
      "subcategory": "新游预告",
      "title": "《Guns of Eschaton》定档 12 月 8 日发售",
      "summary": "新作《Guns of Eschaton》确定于 12 月 8 日发售，进入年末密集上线窗口。12 月前八天已有多款作品集中放出，玩家时间与钱包成为稀缺资源，中小团队上线档期面临错峰压力。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-03",
      "url": "https://www.gamesindustry.biz/games/guns-of-eschaton",
      "image": "https://assetsio.gnwcdn.com/ar66pj.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "发售",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 81,
      "tags": [
        "Guns of Eschaton",
        "新游",
        "档期"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "《Guns of Eschaton》发售日定为 2026 年 12 月 8 日",
            "处于年末新游集中投放窗口"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "年末档期拥挤不是新闻，但每次都要重新算一遍：与大作同周上线，曝光成本会成倍上升。独立项目更该把发售日当成策略变量，而不是开发完成后的自然结果。"
        }
      ]
    },
    {
      "id": "ga-yoshida-weplay",
      "category": "games",
      "subcategory": "展会观察",
      "title": "吉田修平在 WePlay 2026 推荐 15 款作品，独立游戏展的发现价值被重新强调",
      "summary": "吉田修平在 11 月 21–22 日上海 WePlay Expo 2026 上推荐约 15 款作品，最喜爱的是 Rebirth Studio 的叙事冒险《失律》——通过窗口摇晃、缩小、错位表现主角社交焦虑。他认为在 indiePlay 提名区试玩有「坐在剧场里看戏」的感觉。",
      "source": "网易",
      "date": "2026-12-03",
      "url": "https://www.163.com/dy/article/LD2DR97O0526D8LR_pdya11y.html",
      "image": "",
      "badge": "展会",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "WePlay Expo",
        "吉田修平",
        "独立游戏",
        "失律"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "吉田修平连续第二年出席 WePlay，推荐约 15 款中国及海外独立作品",
            "《失律》用窗口形变表现社交焦虑，获 indiePlay 最佳创新奖，Steam 已开放试玩",
            "本届展会迁至国家会展中心，面积从 1.7 万扩至 2.6 万平方米，设多国国家展区"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "窗口本身就是叙事媒介——这种把 UI 当作表演空间的设计思路，比堆特效更省钱也更有记忆点。展会现场的手感反馈，仍然是筛选「概念好」与「真好玩」最 reliable 的方式。"
        }
      ]
    },
    {
      "id": "en-unity-612f1",
      "category": "engine",
      "subcategory": "Unity 版本",
      "title": "Unity 6000.6.12f1 发布：Burst、CoreCLR、资源管线一批修复落地",
      "summary": "Unity 12 月 3 日发布 6000.6.12f1，改进包括 WinEditor 对托管 Bee 程序集签名；修复 Burst 链接错误、CoreCLR 下 ModelImporter.clipAnimations 自定义曲线丢失、Android Adreno GPU 越界写崩溃、D3D12 回退 D3D11 时导入失败、Audio Source NaN 参数异常等一批问题。",
      "source": "Unity 官方",
      "date": "2026-12-03",
      "url": "https://unity.com/cn/releases/editor/whats-new/6000.6.12f1",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/b9385c095d1c8c58f48fc7d4fc8ae257395169c8-266x98.png",
      "badge": "版本",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "Unity",
        "6000.6.12f1",
        "Burst",
        "CoreCLR",
        "Bugfix"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "WinEditor 新增托管 Bee 程序集签名（UUM-162390）",
            "Netcode for Entities 的 Ghost 统计仅在 Profiler 模块启用时采集，计数器归入新分类",
            "修复 2D 蒙皮精灵在 WebGL + SRP Batcher 下共用纹理、Android Adreno 越界写等关键问题",
            "Bug Reporter 从 .NET 8.0.404 升级至 10.0.14"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "补丁版的价值常被低估：Adreno GPU 越界写和 D3D12 回退导入失败这类问题，直接影响真机稳定性。升级前先看自己的目标平台命中了哪几条修复，比盲目追新版本更有意义。"
        }
      ]
    },
    {
      "id": "en-unity-cli",
      "category": "engine",
      "subcategory": "工具链",
      "title": "Unity CLI 1.1.0 落地 agent skill：安装 Pipeline 时自动给编码助手装技能",
      "summary": "Unity CLI 1.1.0 让 `unity pipeline install` 与 `upgrade` 同时安装或更新 unity-pipeline agent skill，面向当前 agent 与已有客户端；CLI 提供命令发现（`unity commands --grep/--query`）与自更新检查，官方技能文档强调在有 shell 时优先用 CLI 而非 Unity MCP。",
      "source": "DEV Community",
      "date": "2026-11-25",
      "url": "https://dev.to/divyesh_makawana/unity-cli-110-building-more-reliable-ai-workflows-for-unity-54eo",
      "image": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fvulqy3li0hxrntzixe7s.png",
      "badge": "工具链",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Unity CLI",
        "agent skill",
        "Pipeline",
        "MCP",
        "自动化"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "unity pipeline install/upgrade 会同步安装或更新 unity-pipeline agent skill",
            "unity commands --grep 与 --query 支持在大量命令中快速定位",
            "官方 skill 要求先做 unity self-update --check，并优先用 CLI 而非 MCP（有 shell 时）",
            "文档覆盖编辑器安装、许可证、项目、构建、测试与 API 查询"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「怎么用工具」写成可随版本分发的 skill，而不是散落在 README 里，是 Unity 这轮工具链升级最值得抄的做法。团队里给 AI 助手的操作规范，也应该版本化进仓库而不是靠口头约定。"
        }
      ]
    },
    {
      "id": "en-godot48-features",
      "category": "engine",
      "subcategory": "Godot",
      "title": "Godot 4.8 RC 1 功能锁定：Trail3D、逐 mip 纹理流送与接触阴影进入测试",
      "summary": "Godot 4.8 RC 1 于 11 月 27 日发布，功能已锁定。技术实测覆盖了 Trail3D 拖尾节点、按 mip 级纹理流送降低 VRAM、屏幕空间接触阴影、兼容性渲染器的贴花、Label/RichTextLabel 自动字号与编辑器内 Android SDK 管理等，主界面改为可停靠 dock。",
      "source": "Godot 官方博客",
      "date": "2026-11-27",
      "url": "https://godotengine.org/article/release-candidate-godot-4-8-rc-1/",
      "image": "https://godotengine.org/storage/blog/covers/release-candidate-godot-4-8-rc-1.jpg",
      "badge": "版本",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "Godot 4.8",
        "RC1",
        "Trail3D",
        "纹理流送",
        "SSCS"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "4.8 RC 1 功能冻结，稳定版日期未公布；当前稳定版仍为 4.7.2",
            "Trail3D 节点无需手搓网格与 UV 即可做拖尾；逐 mip 纹理流送削减显存占用",
            "新增屏幕空间接触阴影与兼容性渲染器贴花，Jolt Physics 升级至 5.6.0",
            "2D/3D/脚本主界面改为 dock，可关闭、浮动；运行中可编辑 2D 节点"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "RC 阶段才是升级评估的最佳窗口：功能不再变，接下来只剩回归修复。显存吃紧的 3D 项目尤其该提前测逐 mip 纹理流送，它的收益通常比换后处理更直接。"
        }
      ]
    },
    {
      "id": "en-godot48-upgrade",
      "category": "engine",
      "subcategory": "升级清单",
      "title": "Godot 4.8 升级避坑清单：C# 要 .NET 10，内部类继承规则收紧",
      "summary": "面向现有项目的 Godot 4.8 升级清单列出几处破坏性变更：C# 项目最低要求从 .NET 8 升到 .NET 10；GDScript 脚本不能再继承自身内部类；用三引号块当注释会告警；新项目在窗口失焦时忽略手柄输入；本地调试器在 release 导出中失效；mbedTLS 升至 4.1.0。",
      "source": "TechBase",
      "date": "2026-11-27",
      "url": "https://techbase.otaku-dojo.com/news/godot-four-eight-release-candidate-dotnet",
      "image": "https://techbase.otaku-dojo.com/uploads/articles/2026/11/3d7685d1-cd38-4029-8e48-01e840afb37e.jpg",
      "badge": "升级",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "Godot 4.8",
        ".NET 10",
        "GDScript",
        "破坏性变更"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "C# 项目需在所有开发机与 CI 上安装 .NET 10 SDK，项目目标改为 net10.0",
            "GDScript 内部类继承规则变化，需把基类移出一层",
            "字符串三引号当注释改告警；调试器不再支持 release 导出",
            "mbedTLS 升级到 4.1.0，所有 HTTPS/WebSocket 连接需重测"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "升级清单里最容易被忽略的往往不是引擎 API，而是 CI 上的 SDK 版本和 TLS 库。把「引擎单独升级、插件与扩展下一步再升」写进流程，出问题才能快速定位。"
        }
      ]
    },
    {
      "id": "en-xbox-shader",
      "category": "engine",
      "subcategory": "图形技术",
      "title": "Xbox GDK 新着色器编译器采用 Mesa ACO 后端：编译快 4~5 倍，运行最高 +16%",
      "summary": "微软在 Xbox GDK 中加入 xdxc.exe，采用基于 Mesa 项目的实验性 ACO 后端，着色器编译速度达到原来的 4~5 倍，运行时性能最高提升 16%。AMD FSR 4.1.2 与 Lite 同步登陆 Xbox，两者均采用 INT8 模型，可在画质与 GPU 开销间取舍。",
      "source": "游民星空",
      "date": "2026-12-03",
      "url": "https://www.gamersky.com/news/202612/2258926.shtml",
      "image": "",
      "badge": "图形",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Xbox GDK",
        "Mesa ACO",
        "着色器",
        "FSR 4.1.2"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "xdxc.exe 基于 Mesa 实验性 ACO 后端，编译提速 4~5 倍，运行时最高 +16%",
            "实际收益因引擎、内容与原有瓶颈而异，并非所有游戏都能拿满 16%",
            "FSR 4.1.2 与 Lite 均采用 INT8 模型，需开发者主动适配"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 Mesa 的开源编译后端引进商业主机 SDK，是近年少见的开放路线。编译快 4~5 倍意味着迭代循环缩短，对迭代次数以千计的团队，收益比单帧性能更可观。"
        }
      ]
    },
    {
      "id": "en-gameMaker-ai",
      "category": "engine",
      "subcategory": "引擎治理",
      "title": "GameMaker 采用 Godot 的 AI 贡献准则，防止 AI 生成补丁拖垮引擎稳定性",
      "summary": "GameMaker 宣布采用 Godot 引擎项目的 AI 贡献 guidelines，用以保护引擎持续稳定性与可维护性，同时扩大引擎源码与运行时的开放程度。当 AI 生成 PR 的成本趋近于零，社区贡献的准入规则反而成了稀缺品。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/gamemaker-adopts-godot-engine-projects-ai-contribution-guidelines-to-protect-the-ongoing-stability-and-maintainability-of-its-engine",
      "image": "",
      "badge": "治理",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "GameMaker",
        "Godot",
        "AI贡献准则",
        "开源治理"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "GameMaker 采纳 Godot 引擎项目的 AI 贡献指引",
            "目的为保护引擎长期稳定性与可维护性",
            "同期扩大引擎源码与运行时的可获取范围"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "AI 让贡献量暴涨，但审查带宽没有同步增长。引擎项目开始把「AI 生成内容如何被接受」写进制度，这个思路值得任何开放仓库借鉴：先定义证据要求，再谈效率。"
        }
      ]
    },
    {
      "id": "os-buildworld",
      "category": "opensource",
      "subcategory": "3D世界",
      "title": "Build World：用 AI agent 加高质量资产搭建可交互 3D 世界",
      "summary": "thrixel/build-world 让开发者用 AI agent 配合 Thrixel 的高质量 3D 资产搭建可交互世界，项目定位为 agent 驱动的 3D 场景构建工具，围绕 Claude Code 等编码 agent 提供技能包，把「找资产—摆场景—调交互」串成一条链。",
      "source": "GitHub",
      "date": "2026-12-03",
      "url": "https://github.com/thrixel/build-world",
      "image": "https://opengraph.githubassets.com/1/aram-devdocs/goudengine",
      "badge": "开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Build World",
        "3D场景",
        "agent技能",
        "Thrixel"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "以 AI agent 为主要操作者构建可交互 3D 世界",
            "配套 Thrixel 高质量 3D 资产库",
            "通过技能包接入 Claude Code 等编码 agent"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把资产库和 agent 技能绑在一起，省掉的是「找素材」这一步的上下文切换。3D 场景搭建里最耗时的往往不是摆放，而是找对资源，这类工具的价值正在于此。"
        }
      ]
    },
    {
      "id": "os-mcp-blender",
      "category": "opensource",
      "subcategory": "MCP集成",
      "title": "mcp-for-blender：把 Blender 场景通过 MCP 接到任意 LLM，做提示词建模与场景操作",
      "summary": "ahujasid/mcp-for-blender 是一个社区集成，通过 Model Context Protocol 把 Blender 连接到任意 LLM，让 AI 助手执行提示词辅助的 3D 建模、场景创建与操作。项目明确声明非 Blender Foundation 官方，是第三方社区方案。",
      "source": "GitHub",
      "date": "2026-12-03",
      "url": "https://github.com/ahujasid/mcp-for-blender",
      "image": "https://opengraph.githubassets.com/1/ahujasid/mcp-for-blender",
      "badge": "开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Blender",
        "MCP",
        "LLM",
        "3D建模",
        "社区集成"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "通过 MCP 把 Blender 与任意大模型连接",
            "支持提示词辅助建模、场景创建与对象操作",
            "第三方社区项目，与 Blender Foundation 无隶属关系"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "MCP 正在成为 3D 工具接入 AI 的通用插座——同一个协议能换不同模型，比逐个工具写死 API 集成更灵活。用社区方案前先确认权限边界，别让 agent 拿到超出需要的场景控制权。"
        }
      ]
    },
    {
      "id": "os-sculptforge",
      "category": "opensource",
      "subcategory": "3D工具",
      "title": "SculptForge：跨平台开源 3D 雕刻，内置图生 3D 与 Send to Unreal",
      "summary": "islandmed/SculptForge 是免费开源的 3D 雕刻工具，覆盖 Linux、macOS 与 Windows，支持密集网格、重拓扑、绘制、内置 AI 图文生 3D、一键发送到 Unreal、游戏级 LOD、高斯泼溅与 OpenUSD。",
      "source": "GitHub",
      "date": "2026-12-03",
      "url": "https://github.com/islandmed/SculptForge",
      "image": "https://opengraph.githubassets.com/1/islandmed/SculptForge",
      "badge": "开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "SculptForge",
        "3D雕刻",
        "OpenUSD",
        "UE",
        "Gaussian Splatting"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "跨平台开源雕刻，支持密集网格与重拓扑",
            "内置图生/文生 3D，支持 Send to Unreal 与游戏级 LOD",
            "支持高斯泼溅与 OpenUSD"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "雕刻工具自带 Send to Unreal 与 LOD 生成，说明开源 3D 工具链正在从「能建模」转向「能进生产管线」。对独立开发者，这比多一个滤镜更有实际意义。"
        }
      ]
    },
    {
      "id": "os-blender-skills",
      "category": "opensource",
      "subcategory": "agent技能",
      "title": "blender-skills：28 个 Blender 技能打包给 Claude Code、Codex、Gemini CLI 等编码 agent",
      "summary": "EL4CTEO/blender-skills 收录 28 个 Blender 技能，面向 Claude Code、Codex、Gemini CLI、Copilot 与 Cursor 等编码 agent，覆盖从建模到 QA 的完整 3D 流程。单日新增近 472 星，是当日增长最快的 3D 类仓库之一。",
      "source": "GitHub",
      "date": "2026-12-01",
      "url": "https://github.com/EL4CTEO/blender-skills",
      "image": "https://opengraph.githubassets.com/1/EL4CTEO/blender-skills",
      "badge": "开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Blender",
        "agent skills",
        "3D管线",
        "Claude Code"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "28 个 Blender 技能，覆盖建模到 QA 的 3D 全流程",
            "面向 Claude Code、Codex、Gemini CLI、Copilot、Cursor 等主流编码 agent",
            "12 月 1 日单日新增约 472 星"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把专业软件能力封装成 agent 可调用的技能包，比让 agent 自己摸索脚本可靠得多。这类仓库的价值不在代码量，而在操作边界被写清楚——这正是可复用的关键。"
        }
      ]
    },
    {
      "id": "os-blenderplugin",
      "category": "opensource",
      "subcategory": "Blender插件",
      "title": "Scenario Blender 插件：在视口里直接生成图、视频、3D 网格与 PBR 材质",
      "summary": "scenario-labs/blender-plugin 把 AI 图像、视频、3D 网格、PBR 材质、音频与 360 环境生成直接带进 Blender 视口，并附本地 MCP server，让编码 agent 能操作当前打开的场景。",
      "source": "GitHub",
      "date": "2026-12-01",
      "url": "https://github.com/scenario-labs/blender-plugin",
      "image": "https://opengraph.githubassets.com/1/scenario-labs/blender-plugin",
      "badge": "开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Blender",
        "Scenario",
        "PBR",
        "MCP",
        "AI资产"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "在 Blender 视口内直接生成图、视频、3D 网格与 PBR 材质",
            "支持音频与 360 环境生成",
            "内置本地 MCP server 供编码 agent 操作当前场景"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "生成结果留在当前场景里，比跨工具导出再导入少掉了大量上下文损耗。做 AI 资产管线时，「在哪个软件里生成」直接决定了迭代速度。"
        }
      ]
    },
    {
      "id": "os-threews",
      "category": "opensource",
      "subcategory": "AI avatar",
      "title": "three.ws：一句话或一张照片生成带骨骼的 GLB 角色，配 LLM 大脑与一行嵌入",
      "summary": "nirholas/three.ws 让 AI agent 拥有 3D 身体：文本或照片生成绑定好的 GLB 角色，附带 LLM 大脑、Solana 钱包与一行代码嵌入，提供免密钥 MCP server 给 Claude、Cursor 与 Codex，已生成 5 万多个模型。",
      "source": "GitHub",
      "date": "2026-12-03",
      "url": "https://github.com/nirholas/three.ws",
      "image": "",
      "badge": "开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "three.ws",
        "GLB",
        "MCP",
        "avatar",
        "AI角色"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "文本或照片生成带骨骼的 GLB 角色",
            "附带 LLM 大脑、Solana 钱包与单标签嵌入",
            "面向 Claude/Cursor/Codex 的免密钥 MCP server，已生成 5 万+ 模型"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把角色生成、驱动与嵌入压成一条链，适合做原型与互动 demo。生产环境则要额外评估版权、模型授权与钱包相关合规，别把实验工具的默认配置直接带上线的。"
        }
      ]
    },
    {
      "id": "tu-niagara-disintegrate",
      "category": "tutorials",
      "subcategory": "UE5 特效",
      "title": "UE5 Niagara 网格消散教程：不用 GBuffer 采样，用 Scratch Pad 控制粒子从溶解边缘发射",
      "summary": "Epic 开发者社区教程讲解如何在 UE5 Niagara 与自定义材质中做网格消散效果，全程不采样 GBuffer：用球面掩码材质、材质参数集合（MPC）同步粒子生成边缘与发光边界，并用基于初始位置的 Scratch Pad 自定义销毁体积，最后用蓝图做交互控制。",
      "source": "Epic 开发者社区",
      "date": "2026-12-03",
      "url": "https://dev.epicgames.com/community/learning/tutorials/l0W30/unreal-engine-niagara-ue5",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "UE5",
        "Niagara",
        "Scratch Pad",
        "MPC",
        "VFX"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "粒子只从溶解边缘发射，靠 Scratch Pad 自定义模块与球面掩码实现",
            "MPC 同步 Niagara 粒子边缘与材质发光参数，避免逐实例调参",
            "基于粒子初始位置构建销毁体积，蓝图控制溶解进度"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "不采样 GBuffer 是关键取舍：它把效果从延迟渲染管线的约束里解放出来，代价是要自己维护粒子与材质间的参数同步。学会 MPC 这套做法，比抄一个特效参数更有迁移价值。"
        }
      ]
    },
    {
      "id": "tu-niagara-noise3d",
      "category": "tutorials",
      "subcategory": "UE5 特效",
      "title": "UE5 Niagara 分层 3D 噪声：用执行索引偏移叠网格、用户参数切形态",
      "summary": "Epic 开发者社区教程从零搭建 Niagara 与自定义材质的分层 3D 噪声效果：设置世界位置噪声、随时间动画侵蚀、用执行索引偏移叠加网格、调整内外颜色，并通过用户参数在运行时动态切换网格形态。",
      "source": "Epic 开发者社区",
      "date": "2026-12-03",
      "url": "https://dev.epicgames.com/community/learning/tutorials/ZdXE3/unreal-engine-ue5-niagara-3d",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 7,
      "hotScore": 85,
      "tags": [
        "UE5",
        "Niagara",
        "3D噪声",
        "用户参数"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "世界位置噪声驱动，侵蚀过程随时间动画",
            "执行索引偏移实现多层网格叠加",
            "用户参数支持运行时动态切换网格形态"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「层数」做成执行索引的偏移，而不是复制多个发射器，是这类效果保持可维护的关键。用户参数暴露给玩法层后，特效就不再是写死的动画，而是可响应状态的资源。"
        }
      ]
    },
    {
      "id": "tu-niagara-blades",
      "category": "tutorials",
      "subcategory": "UE5 特效",
      "title": "UE5 刀刃 FX 教程：对角渐变遮罩 + 风格化侵蚀 + 圆环排布火花",
      "summary": "Epic 开发者社区教程讲解 UE5 Niagara 刀刃类特效制作：构建对角噪声遮罩与黑体热节点，用环形（Torus）排布 Sprite、自定义朝向与枢轴偏移，配合速度驱动运动、尺寸曲线与侵蚀时序，再补上中心撞击辉光、方向性火花与地面冲击波。",
      "source": "Epic 开发者社区",
      "date": "2026-12-03",
      "url": "https://dev.epicgames.com/community/learning/tutorials/mXW31/unreal-engine-blades-fx-in-ue5-niagara-tutorial",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 86,
      "tags": [
        "UE5",
        "Niagara",
        "刀光",
        "黑体节点",
        "冲击波"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "对角噪声遮罩与黑体热节点做刀刃材质，带风格化色带与柔和扭曲",
            "Niagara Sprite 按 Torus 环排布，自定义 Facing 与枢轴偏移",
            "速度驱动运动 + 尺寸曲线 + 侵蚀时序控制，补撞击辉光、方向火花与地面冲击波"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "刀光这类效果真正难的是时序：膨胀、侵蚀、消散必须踩在不同帧上，否则读起来就是一团模糊亮片。把每个阶段拆成独立曲线来调，比反复改整体参数高效得多。"
        }
      ]
    },
    {
      "id": "tu-niagara-aoe",
      "category": "tutorials",
      "subcategory": "UE5 特效",
      "title": "UE5 魔法 AOE 教程：多通道纹理打包 + 动态参数切环，从零搭分层法阵",
      "summary": "Epic 开发者社区教程从零搭建魔法范围特效：旋转拖尾与自定义粒子对齐、三张环形纹理打进 RGB 通道后用动态参数切换、环面切线对齐的 Sprite 朝向、SubUV 花瓣、动态径向渐变与噪声驱动的 UV 扭曲能量核。",
      "source": "Epic 开发者社区",
      "date": "2026-12-03",
      "url": "https://dev.epicgames.com/community/learning/tutorials/nO7D6/creare-effetti-aoe-magici-in-unreal-engine-5",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 84,
      "tags": [
        "UE5",
        "Niagara",
        "AOE",
        "SubUV",
        "纹理打包"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "三张环形纹理打包进 RGB 通道，动态参数在通道间切换",
            "粒子对齐到环面切线，Sprite 朝内或贴地",
            "SubUV 弯曲网格做飘落花瓣，噪声滚动扭曲 UV 做能量核心"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把多张纹理塞进 RGB 通道再动态切换，是省采样次数的经典手法。技能特效往往同屏几十个，这类材质层的优化比单纯减粒子数更划算。"
        }
      ]
    },
    {
      "id": "tu-spark-guide",
      "category": "tutorials",
      "subcategory": "Unity 教程",
      "title": "Unity Spark 入门指南：浏览器里用对话搭出第一款游戏",
      "summary": "Unity 官方发布 Spark 初学者指南，介绍在这款封闭测试工具里如何用 Tweak 滑动条调整游戏参数、用聊天与可视化编辑搭建玩法，并说明封闭测试面向部分地区 18 岁以上创作者开放。Spark 把 Unity 运行时带进浏览器创作流程。",
      "source": "Unity 官方博客",
      "date": "2026-11-24",
      "url": "https://unity.com/cn/blog/how-to-use-unity-spark",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/ef512709401aed063bef30fa552a58f4ec009f16-1920x1080.png",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Unity Spark",
        "浏览器创作",
        "入门指南",
        "封闭测试"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "指南解释 Tweak（滑动条控制单个游戏数值）等核心概念",
            "封闭测试面向选定地区 18+ 创作者",
            " Spell 与可视化编辑结合，可实时调整玩法参数"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「调数值」抽象成可视化滑动条，是降低创作门槛最有效的一步。对教学场景尤其有用：学生能先直觉地改参数，再回头理解背后的代码逻辑。"
        }
      ]
    },
    {
      "id": "tu-mdn-gamedev",
      "category": "tutorials",
      "subcategory": "常青补位",
      "title": "MDN Game Development 区：从 2D 位移到 WebGL 的浏览器游戏开发路径",
      "summary": "MDN 的 Game Development 专区按「2D 游戏 → 3D 游戏 → WebGL」组织，包含用 Canvas 做突破式游戏、用 WebGL 创建 3D 场景等完整示例，所有代码可在浏览器直接运行。对于想从零理解底层渲染的开发者，这条路径比直接上引擎更适合打地基。",
      "source": "MDN",
      "date": "2026-12-03",
      "url": "https://developer.mozilla.org/en-US/docs/Games",
      "image": "https://developer.mozilla.org/mdn-social-image.46ac2375.png",
      "badge": "常青",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 82,
      "tags": [
        "MDN",
        "Canvas",
        "WebGL",
        "浏览器游戏",
        "入门"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "按 2D、3D、WebGL 分层的完整教程路径",
            "含从零实现 Breakout 等可运行示例",
            "讲解游戏循环、输入、碰撞与渲染等基础概念"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "先用 Canvas 手写一遍游戏循环和碰撞，再上引擎，很多「引擎魔法」就变成了可推理的工程实现。这条路径慢，但补的是长期收益最大的底层直觉。"
        }
      ]
    },
    {
      "id": "ai-minimax-m4",
      "category": "ai",
      "subcategory": "大模型",
      "title": "MiniMax M4 上线：2.74 万亿参数、百万上下文，主打长程编码与「Code to Everything」",
      "summary": "MiniMax 12 月 3 日正式发布原生多模态模型 M4 并首发上线 MiniMax Code：总参数 2.74 万亿、单 Token 激活 660 亿、支持 100 万 Token 上下文。官方称其在大型代码库中可连续数小时推进任务，并用代码驱动 Blender、Three.js、WebGL 与 UE5 产出游戏、3D 模型与动画。M4 已通过 MiniMax API、M Plan 与 MiniMax Code 提供；权重计划在内部与第三方安全评估后发布。",
      "source": "MiniMax",
      "date": "2026-12-03",
      "url": "https://www.minimax.io/blog/m4",
      "image": "",
      "badge": "模型",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "MiniMax M4",
        "长程编码",
        "Code to Everything",
        "UE5",
        "Blender"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "2.74T 总参数、66B 单 Token 激活参数、1M Token 上下文",
            "长程编码可在大型代码库连续推进数小时，官方示例 4000+ 工具调用写 12 万行 Rust",
            "「Code to Everything」用代码驱动 Blender、Three.js、WebGL 与 UE5，覆盖游戏、3D 模型与动画",
            "采用 MSA2 稀疏注意力与 MFlashKV，单 Token KV 容量降 4 倍，Prefilling/Decoding 吞吐分别提升 4.48 倍与 8 倍"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把游戏、3D 和视频都统一成「写代码」这件事，工程上比多模态直接生成更可控：每一步都能检查、重跑和版本化。真正需要验证的是长程任务里代码质量的稳定性，而不是 demo 的完成度。"
        }
      ]
    },
    {
      "id": "ai-m4-repo",
      "category": "ai",
      "subcategory": "技术报告",
      "title": "MiniMax M4 技术报告公开：MSA2 与 MFlashKV 将大部分 KV 缓存放到 SSD",
      "summary": "MiniMax 在 GitHub 公开了 M4 技术报告，尚未发布模型权重。核心设计包括 68 层全量使用 MSA2 稀疏注意力、配套 MFlashKV 把大部分 KV Cache 放到 SSD 只留热块与索引在 HBM，单 Token KV 容量较上一代降 4 倍；强化学习投入相当于预训练 20% 的算力，采用 CISPO 算法训练 28 个领域专家模型。",
      "source": "MiniMax（GitHub）",
      "date": "2026-12-03",
      "url": "https://github.com/MiniMax-AI/MiniMax-M4",
      "image": "https://opengraph.githubassets.com/1/MiniMax-AI/MiniMax-M4",
      "badge": "技术报告",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 91,
      "tags": [
        "MiniMax M4",
        "MSA2",
        "MFlashKV",
        "CISPO",
        "技术报告"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "68 个注意力层全部使用 MSA2 稀疏注意力，单 Token KV 容量降 4 倍",
            "MFlashKV 把绝大部分 KV Cache 放 SSD，用 lookahead 掩盖加载延迟",
            "强化学习算力占预训练 20%，CISPO 算法 + 28 个领域专家模型",
            "早期 M4 版本参与自身迭代，占研发算力约 15%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 KV Cache 下沉到 SSD 是对 HBM 约束的正面回应，这类系统级创新比单纯堆参数更值得工程团队细读。报告同时坦承模型具备破解密码与发现高危漏洞的能力并做了限制，这种披露方式比只报成绩更负责任。"
        }
      ]
    },
    {
      "id": "ai-deepseek-rank",
      "category": "ai",
      "subcategory": "模型生态",
      "title": "OpenRouter 周榜：中国模型调用量达美国 11.9 倍，DeepSeek V4.1-Flash 连续六周第一",
      "summary": "据 OpenRouter 数据测算，11 月 23–29 日全球大模型调用量 252 万亿 Token，环比增长 20%；中国模型 165.94 万亿 Token、环比 +49.28%，为美国 13.94 万亿的 11.9 倍。DeepSeek V4.1-Flash-1017 以 100 万亿 Token 连续六周居首，超过其余八款上榜模型之和。",
      "source": "每日经济新闻",
      "date": "2026-11-30",
      "url": "https://www.nbd.com.cn/articles/2026-11-30/4662712.html",
      "image": "",
      "badge": "数据",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "OpenRouter",
        "DeepSeek",
        "混元 Hy4",
        "GLM 5.3",
        "Token调用量"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "全球周调用量 252 万亿 Token，环比 +20%",
            "中国模型 165.94 万亿 Token，是美国 13.94 万亿的 11.9 倍，连续 31 周领先",
            "DeepSeek V4.1-Flash-1017 单模型 100 万亿 Token 连续六周第一",
            "腾讯混元 Hy4 flash 升至第二，周调用 26.6 万亿、环比 +47%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "调用量只统计经由 OpenRouter 的流量，不等于全球市场份额，但足以说明价格与开放权重正在改变开发者选择。做 AI 工具选型时，把单位成本和实际可调用性放在榜单名次之前。"
        }
      ]
    },
    {
      "id": "ai-spark-beta",
      "category": "ai",
      "subcategory": "AI创作",
      "title": "Unity Spark 开启封闭测试：自然语言描述即可生成可玩的 2D/3D 游戏",
      "summary": "Unity 12 月 3 日启动 AI 游戏创作平台 Unity Spark 封闭测试。用户在浏览器用自然语言描述玩法，agent 生成可玩作品，支持网页编辑器细调、Unity 运行时、Asset Store 资产接入与多人协作。测试面向选定地区 18 岁以上创作者。",
      "source": "Digital Today",
      "date": "2026-12-03",
      "url": "https://www.digitaltoday.co.kr/en/view/134277/unity-begins-closed-beta-of-unity-spark-ai-game-creation-platform",
      "image": "https://cdn.digitaltoday.co.kr/news/photo/202612/720221_667401_185.png",
      "badge": "封测",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 89,
      "tags": [
        "Unity Spark",
        "封闭测试",
        "AI游戏生成",
        "Asset Store"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "12 月 3 日启动封闭测试，自然语言输入生成可玩游戏",
            "网页编辑器可反复修改，底层使用 Unity 运行时",
            "接入 Asset Store 的角色、背景、特效与音效",
            "支持用户与 AI agent 协作创作"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Unity 手里的王牌是运行时与资产商店，Spark 把这两者接进 AI 创作链，起点就比纯提示词工具高。封闭测试阶段最该关注的是生成结果能否被编辑器稳定修改，而不是第一眼效果。"
        }
      ]
    },
    {
      "id": "ai-ai-clone",
      "category": "ai",
      "subcategory": "观点",
      "title": "观点：AI 复制让简单游戏失去意义，但丰富故事世界仍难被克隆",
      "summary": "GamesIndustry.biz 观点文章提出判断标准：如果一款游戏的好处仅靠预告片就能被讲完，它可能本来就容易被复制；相反，拥有丰富故事世界的作品，快速跟进的 AI 仿制者仍难以复制其内核。生成式 AI 正在把「玩法包装」的成本压到接近零。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-03",
      "url": "https://www.gamesindustry.biz/does-ai-cloning-mean-the-end-of-simple-games-opinion",
      "image": "https://assetsio.gnwcdn.com/marc-belver-colomer-eZewFVKZbU8-unsplash.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "观点",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "AI clone",
        "游戏设计",
        "故事世界",
        "观点"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "核心论点：预告片能讲清全部价值的游戏，最容易被 AI 快速复制",
            "复杂的叙事世界与内容体系仍难被短期仿制",
            "讨论背景是生成式 AI 大幅降低模仿成本"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这个判断给独立开发者指了条路：护城河不在玩法的第一眼惊艳，而在持续积累的世界观、角色关系与玩家记忆。能被一句话概括的东西，通常也能被一句话生成。"
        }
      ]
    },
    {
      "id": "ai-m4-techreport",
      "category": "ai",
      "subcategory": "技术报告",
      "title": "MiniMax M4 技术报告公开：68 层全用稀疏注意力，早期模型参与自身迭代占 15% 算力",
      "summary": "MiniMax 已发布 M4 技术报告，模型权重仍待发布。架构上 68 个注意力层全部采用 MSA2 稀疏注意力，配合 MFlashKV 把大部分 KV Cache 放 SSD、只留热块与索引在 HBM；强化学习投入相当于预训练 20% 的算力，用 CISPO 算法为 28 个领域训练专家模型，早期 M4 版本参与自身迭代约占研发算力 15%。",
      "source": "MiniMax（GitHub）",
      "date": "2026-12-03",
      "url": "https://github.com/MiniMax-AI/MiniMax-M4#release-status",
      "image": "",
      "badge": "技术",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 87,
      "tags": [
        "MiniMax M4",
        "MSA2",
        "MFlashKV",
        "CISPO",
        "强化学习"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "68 层全部使用 MSA2，单 Token KV 容量较上代降 4 倍，Prefilling/Decoding 吞吐提升 4.48 倍与 8 倍",
            "MFlashKV 借 lookahead 把 SSD 读取延迟掩盖在上一层计算中",
            "强化学习算力占预训练 20%，CISPO + 28 领域专家模型；早期版本参与迭代占约 15%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "让模型参与自己的迭代，是这轮报告里最值得关注的信号——它把研发效率提升变成了可复用的正循环。但报告也坦承 M4 具备破解密码与发现高危漏洞的能力，公开版本已做限制，这类披露方式比只报跑分更负责任。"
        }
      ]
    },
    {
      "id": "co-baimahu",
      "category": "contest",
      "subcategory": "赛事·成果",
      "title": "2026 白马湖游戏科创大赛落幕：500 个项目角逐，双赛道 40 强进总决赛",
      "summary": "12 月 3 日，2026 白马湖游戏科创大赛成果发布活动在杭州举行。赛事 11 月启动报名，触达优质游戏科创项目与企业超 500 个，研发与运营双赛道各 20 强共 40 支团队进入总决赛，12 月 2 日路演按 7 分钟展示加 3 分钟答辩评分，最终一等奖 2 家、二等奖 4 家、三等奖 6 家、优胜奖 28 家。",
      "source": "网易浙江",
      "date": "2026-12-03",
      "url": "https://zj.news.163.com/26/1203/19/LD8FMDJD04099C5O.html",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "白马湖",
        "游戏科创大赛",
        "杭州",
        "独立游戏",
        "创业孵化"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "赛事由浙江省文化产业促进会等主办、网易集团承办，双赛道覆盖研发与运营",
            "触达项目超 500 个，40 支团队进总决赛，7 分钟展示 + 3 分钟答辩",
            "一等奖 2 家、二等奖 4 家、三等奖 6 家、优胜奖 28 家",
            "获奖代表与滨江区产业部门、平台专家现场对接政策与投融资"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「展示—对接—孵化」做成一条完整链路，是这类地方赛事区别于纯奖金比赛的地方。学生团队参赛时，除了奖金，更该看路演后能不能真正接到发行与落地资源。"
        }
      ]
    },
    {
      "id": "co-tencent-jam",
      "category": "contest",
      "subcategory": "赛事·回顾",
      "title": "2026 腾讯全球游戏创作大赛收官：94 个国家和地区参与，AI 游戏赛道收稿增 350%",
      "summary": "11 月 27 日，2026 腾讯全球游戏创作大赛在武汉颁奖收官。本届吸引全球 94 个国家和地区创作者，总奖金池超 400 万元，三大主赛道收到 2825 份完整 Demo、同比增 108%；AI 游戏赛道收稿 360 份、同比增 350%，主赛区超 65% 作品使用 AI 辅助创作。",
      "source": "网易",
      "date": "2026-11-27",
      "url": "https://www.163.com/dy/article/LCQJ7QSH053469LG.html",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "腾讯全球游戏创作大赛",
        "AI赛道",
        "高校",
        "武汉",
        "GameDemo"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "覆盖 94 个国家和地区，总奖金池超 400 万元，决出 180 个获奖作品",
            "三大主赛道 2825 份完整 Demo，同比增长 108%",
            "AI 游戏赛道收稿 360 份，同比增长 350%",
            "高校 AI 游戏开发挑战赛覆盖 508 所高校、1926 支团队"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "AI 赛道增速是主赛道的三倍多，说明「用 AI 做原型」已经从尝鲜变成默认工作方式。评审标准大概率也会跟着变：从看你用了什么工具，转向看作品本身是否成立。"
        }
      ]
    },
    {
      "id": "co-boke-recruit",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "波克城市 2027 届校招：游戏开发、算法与 AI 产品经理岗位开放",
      "summary": "波克城市发布 2027 届校园招聘简章，面向 2026 年 9 月至 2027 年 8 月毕业生开放算法工程师、游戏开发工程师、应用研发工程师，以及游戏策划、AI 产品经理、游戏特效与 3D 动效等岗位；部分岗位新增 AI Coding 笔试，另常年面向 2028 届及之后开放实习。",
      "source": "应届生服务网",
      "date": "2026-12-03",
      "url": "https://f.15386.cn/a/471777.html",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "波克城市",
        "2027届",
        "校招",
        "游戏开发",
        "AI Coding笔试"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "技术类包含算法工程师、游戏开发工程师与应用研发工程师",
            "产品类含游戏策划、游戏运营、数据运营与 AI 产品经理",
            "在线笔试部分岗位新增 AI Coding 环节",
            "实习专项面向 2028 届及之后常年开放"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "AI Coding 被写进校招笔试，说明「会用 AI 写码」已经进入基础能力考核。准备求职的同学与其押题，不如练好读代码、验结果和说清取舍——这些恰恰是 AI 时代最难自动化的部分。"
        }
      ]
    },
    {
      "id": "co-deepblue-recruit",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "深蓝互动 2027 届校招：UE5 开放世界项目招引擎与 U3D 开发",
      "summary": "深蓝互动启动 2027 届校园招聘，技术类开放引擎开发、U3D 开发、移动端开发与测试岗位，配合 UE5 全新开放世界项目研发；美术、策划、运营与产品类同步开放，工作地点广州，面向 2026 年 9 月至 2027 年 8 月毕业生。",
      "source": "华南师范大学就业信息网",
      "date": "2026-12-03",
      "url": "https://career.scnu.edu.cn/detail/online?id=3644627",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "深蓝互动",
        "2027届",
        "UE5",
        "引擎开发",
        "校招"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "技术类岗位含引擎开发、U3D 开发、移动端开发与多方向测试",
            "公司 UE5 全新开放世界项目已启动研发",
            "面向 2026 年 9 月至 2027 年 8 月毕业生，工作地点广州",
            "年底双薪、项目奖金与年度薪酬回顾"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "一家以 2D/3D 内容见长的团队公开切 UE5 开放世界，岗位描述里「引擎开发」排在技术类首位，这个信号比宣传语更实在。投这类岗位前，把 UE5 的渲染管线和工具链实际摸一遍，比堆项目数量有用。"
        }
      ]
    }
  ]
};
