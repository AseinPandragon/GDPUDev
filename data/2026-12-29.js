window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-29",
    "weekday": "星期二",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-29 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "《星之低语》永久停服并开放全额退款：运营约 16 个月，AI 实时叙事游戏商业闭环仍待验证（头条）",
      "DON'T NOD 现金缓冲收窄至 2027 年 1 月底；Alinea 估算《GTA 6》21 天卖 6180 万份、Steam 全年新游 3.4 万款",
      "PlayStation 新版隐私政策允许用个人信息训练 AI；Steam 工坊投毒潮促使《土豆兄弟》转向人工审核上架",
      "O3DE 26.10.0 编辑器迁至 Qt 6 并统一 AZSL 编译器；Godot 4.8 稳定版与 Ren'Py 8.6.2 发布",
      "Seele03-Ultra 旗舰模型面向大型游戏项目；腾讯光子分享 LAP 全链路 AI×3D 资产生产实践",
      "GGJ 2027 报名开放、济南站 1/22—24 与中国香港站 1/29—31 公布；多益 27 届校招补录岗位清单"
    ],
    "engineStatus": "Unity 6.7 LTS · Unreal 5.9（UE6 Verse 路线） · Godot 4.8 / 4.9-dev1 · O3DE 26.10 · Bevy 0.20.1"
  },
  "hero": {
    "id": "hero-whispers",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "行业热点",
    "title": "《星之低语》永久停服并开放全额退款：运营约 16 个月，AI 实时叙事游戏的商业闭环仍待验证",
    "summary": "米哈游创始人蔡浩宇创办的 AI 初创企业 Anuttacon 宣布，AI 实时叙事游戏《星之低语》永久停服，运营约 16 个月，玩家可在 2027 年 2 月 23 日 23 时 59 分前凭 Steam 购买凭证申请全额退款；此前旗下 AI 聊天产品 AnuNeko 也已停运。游戏 2025 年 8 月登陆 Steam，国区 33.99 元，没有固定对话树，玩家用语音或文字与外星宇航员 Stella 对话，回答由在线 AI 实时生成，累计超 1700 条评测。服务关停后对话无法继续，独立 AI 产品的推理成本与留存之间尚未找到稳定平衡点。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-29-hero-whispers.jpg",
    "source": "网易订阅（钛媒体APP）",
    "date": "2026-12-28",
    "url": "https://www.163.com/dy/article/LF8MEJ7H05118O92.html",
    "readTime": 7,
    "hotScore": 99,
    "tags": [
      "AI叙事",
      "停服退款",
      "Anuttacon",
      "商业闭环"
    ],
    "content": [
      {
        "title": "事实要点",
        "type": "list",
        "items": [
          "Anuttacon 宣布《星之低语》永久停服，玩家可自愿申请按实付金额全额退款，截止时间为 2027 年 2 月 23 日 23:59",
          "Windows 版 2025 年 8 月在 Steam 发行，国区售价 33.99 元，iOS 版同年 11 月在海外发行，Steam 累计超 1700 条评测",
          "游戏无固定对话树或预设选项，依赖在线 AI 推理实时生成与宇航员 Stella 的语音或文字对话，服务关停后即无法继续",
          "Anuttacon 旗下 AI 聊天产品 AnuNeko 此前也已停运，报道引述业内判断认为独立 AI 产品尚未跑通商业闭环"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "把生成式 AI 放进核心玩法，等于把产品的可用性和单位经济同时绑定到在线推理服务上：玩家留存要靠模型质量，毛利却要被推理成本持续扣减。对独立开发者来说，先算清每次会话的成本曲线，再谈实时叙事的想象力，比追一场技术演示更接近生意本身。"
      }
    ]
  },
  "items": [
    {
      "id": "in-dontnod",
      "category": "industry",
      "subcategory": "工作室财务",
      "title": "DON'T NOD 现金缓冲收窄至 2027 年 1 月底，员工代表诉 CEO 案开庭",
      "summary": "《奇异人生》原开发商、法国厂商 DON'T NOD 在 2026 年半年报附注中写明，持续经营假设以 2026 年底前完成新外部融资为前提；按管理层测算，若无新资金到账，可用现金撑不过明年 1 月底。公司 10 月获巴黎经济活动法院批准司法保护、首个观察期至 2027 年 4 月 19 日，但冻结旧债无法覆盖日常发薪。员工代表机构 CSE 另以妨碍履职为由将公司与联合创始人兼 CEO Oskar Guilbert 起诉至巴黎司法法院。",
      "source": "腾讯新闻（游戏那点事）",
      "date": "2026-12-28",
      "url": "https://news.qq.com/rain/a/20261228A0J5BO00",
      "image": "",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 96,
      "tags": [
        "工作室财务",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "半年报附注假设 2026 年底前敲定新外部融资，否则可用现金撑不过 2027 年 1 月底",
            "母公司 10 月 19 日获巴黎经济活动法院批准司法保护，首个观察期至 2027 年 4 月 19 日",
            "投资者公告栏 11 月 4 日、12 月 4 日仅更新例行股本与表决权申报，新融资与 P14 发行合作未披露",
            "CSE 指控管理层在《退潮》团队调配等事务中迟送关键文件，CEO 当庭承认最近四五款游戏销量未达预期"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "司法保护争取的是债务腾挪时间，不是现金流本身；当融资窗口比法院观察期更早关闭，组织与作品的取舍就会从战略题变成生存题。"
        }
      ]
    },
    {
      "id": "in-pc-report",
      "category": "industry",
      "subcategory": "市场报告",
      "title": "Alinea Analytics 2026 PC 主机报告：《GTA 6》21 天卖 6180 万份，Steam 新游 3.4 万款",
      "summary": "海外市场调研机构 Alinea Analytics 发布 2026 年度 PC 与主机游戏市场回顾（基于 Steam、PlayStation、Xbox 平台数据的第三方估算）：《GTA 6》11 月 19 日发售，不到一个月卖出 6180 万份、买断制销售额超 54 亿美元，其中 PS5 占 76.5%；Steam 全年新游约 3.4 万款，年度新游销量前十中有四款为 PC 独立游戏。头部吸金与供给过剩同时发生，低价多人社交产品与口碑续作走出了两条不同路径。",
      "source": "GameLook（引 Alinea Analytics 估算）",
      "date": "2026-12-28",
      "url": "http://www.gamelook.com.cn/2026/12/609731/",
      "image": "",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 94,
      "tags": [
        "市场报告",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《GTA 6》21 天达 6180 万份，对比《GTA 5》用 869 天才到 6000 万份；PS5 渠道贡献 76.5%",
            "PS 平台《GTA 6》月活 4370 万，低于《堡垒之夜》的 4700 万",
            "年度新游销量前十含四款 PC 独立游戏：《Meccha Chameleon》2000 万份、《How to Fish》1240 万份、《杀戮尖塔2》820 万份、《Gamble With Your Friends》660 万份",
            "《杀戮尖塔2》仍处抢先体验，单价近 20 美元、收入 1.61 亿美元，首周愿望单转化率 31.8%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这些数字属第三方估算而非平台官方口径，但方向足够清楚：超级爆款拉高天花板，3.4 万款新游则把中腰部的曝光成本推到更高，独立产品要么靠极低门槛的社交传播，要么靠可验证的口碑续作。"
        }
      ]
    },
    {
      "id": "in-ps-privacy",
      "category": "industry",
      "subcategory": "平台政策",
      "title": "PlayStation 新版隐私政策允许索尼使用个人信息训练 AI 模型，暂未见专门退出选项",
      "summary": "3DM 编译自 Polygon 的报道显示，PlayStation 新版隐私政策明确允许索尼使用用户个人信息开发和训练人工智能及机器学习模型；2026 年 3 月版仅提及优化用户界面与游戏性能，英国版与日本版也未提及模型训练。账户现有「完整」与「有限」两档数据共享选项，但隐私设置中尚未发现针对模型训练的独立退出开关，索尼互动娱乐截至发稿未答复如何拒绝。",
      "source": "3DM（编译自 Polygon）",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964441.html",
      "image": "",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 92,
      "tags": [
        "平台政策",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "新版条款新增以个人信息开发、训练 AI 与机器学习模型的用途，旧版 3 月政策未涉及",
            "收集范围含联系方式、账单、出生日期、语音与文字消息、问卷、创作内容、活动动态等",
            "账户提供「完整」「有限」两档数据共享，可关闭个性化内容或申请查看个人信息",
            "目前未见专门针对模型训练的退出选项，索尼截至发稿未回应相关询问"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "条款措辞从「优化体验」扩展到「训练模型」，意味着玩家数据用途的边界需要重新逐条核对；对做账号与数据合规的团队，这类政策变动比单次功能更新更早影响架构设计。"
        }
      ]
    },
    {
      "id": "in-roblox-ftc",
      "category": "industry",
      "subcategory": "监管动向",
      "title": "Roblox 与德州和解赔付 7500 万美元后遭 FTC 起诉，个人诉讼超 200 件",
      "summary": "12 月 23 日，Roblox 与美国得克萨斯州总检察长达成和解，同意支付 7500 万美元（约合人民币 5 亿元）并整改儿童安全工具、年龄验证及成年人与未成年人通信限制。同期美国联邦贸易委员会（FTC）联合宾夕法尼亚州、犹他州起诉 Roblox 及其 CEO，指控其刻意将营收与互动置于儿童安全之上；平台 2026 年度回顾披露日活超 1.3 亿、累计使用超 900 亿小时，目前还面临 200 多起个人诉讼。",
      "source": "GameLook",
      "date": "2026-12-28",
      "url": "http://www.gamelook.com.cn/2026/12/609758/",
      "image": "",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "监管动向",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "与德州和解金 7500 万美元，并承诺整改年龄验证与成年人与未成年人通信限制",
            "FTC 联合宾州、犹他州起诉公司及 CEO，指控安全承诺为「空头支票」",
            "2026 年度回顾披露超 1.3 亿日活、累计超 900 亿小时使用时长",
            "除监管罚单外还面临 200 多起个人诉讼与后续多州潜在索赔"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用户规模并不自动转化为免责筹码，UGC 与社交型产品的安全设计正在从「合规补丁」变成核心系统能力；早期把年龄分层与通信边界写进数据模型，比事后赔付更可控。"
        }
      ]
    },
    {
      "id": "in-steam-ugc",
      "category": "industry",
      "subcategory": "平台安全",
      "title": "Steam 创意工坊投毒潮：《土豆兄弟》暂停新投稿，转向人工审核上架",
      "summary": "12 月 23 日，Roguelite 游戏《土豆兄弟》开发商 EvilEmpire 公告证实 Steam 创意工坊出现大量含恶意代码的 Mod，部分文件携带可连接远程服务器的恶意 DLL，订阅后面临数据窃取与远程控制风险。开发团队多次上报后，Valve 暂时关闭该游戏工坊的新投稿与 Mod 更新通道，团队休假结束后将全面推行人工审核上架。报道还提及 2026 年 6 月 Wallpaper Engine 壁纸投毒事件中，卡巴斯基报告称 89% 受害用户来自中国地区。",
      "source": "GameLook",
      "date": "2026-12-28",
      "url": "http://www.gamelook.com.cn/2026/12/609705/",
      "image": "",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "平台安全",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《土豆兄弟》创意工坊出现带远程连接恶意 DLL 的 Mod，Valve 已临时关闭新投稿与更新",
            "EvilEmpire 称 AI 工具降低了恶意 Mod 制作门槛，每日有害内容超过团队安全保障临界点",
            "后续将改为全部 Mod 经开发者人工核验安全后上架",
            "Wallpaper Engine 2026 年 6 月已永久移除可分发 .exe 的「应用程序」壁纸分区"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "开放 UGC 的安全边界正被自动化生产工具重新压缩：当恶意样本的生成速度超过人工审核产能，收紧文件类型、限制可执行载荷比堆检测规则更能守住底线。"
        }
      ]
    },
    {
      "id": "in-lilith-bili",
      "category": "industry",
      "subcategory": "国内厂商",
      "title": "B 站《三国志：王道天下》首日 iOS 畅销榜第 3，连续两款三国 SLG 跑出结果",
      "summary": "GameLook 报道，B 站继《三国：百将牌》后于 12 月 24 日推出今年第二款三国题材游戏《三国志：王道天下》，首日冲上 iOS 免费榜第 1、畅销榜第 3，成为 2026 年少数公测初期进入畅销榜 TOP5 的新游。文章指出，2026 年国内 SLG 分化为抖音与微信买量阵地，和灵犀、网易、B 站攻坚的核心玩家市场，B 站近两年把宣发资源向重度内容精品集中。",
      "source": "GameLook",
      "date": "2026-12-28",
      "url": "http://www.gamelook.com.cn/2026/12/609676/",
      "image": "",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "国内厂商",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《三国志：王道天下》12 月 24 日公测，首日 iOS 免费榜第 1、畅销榜第 3",
            "2026 年公测冲进畅销榜 TOP5 的新游仅《明日方舟：终末地》《洛克王国：世界》《异人之下》等少数几款",
            "B 站此前凭《三国：谋定天下》在三国 SLG 拿到结果，陈睿在财报电话会提到《三国志：王道天下》与《仙境传说3》是重点关注产品",
            "国内 SLG 市场分化为买量阵地与核心玩家市场两套打法"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "从广撒网转向集中资源打重度精品，本质是用发行确定性换取单项目上限；对中小团队而言，这类信号更值得读的是赛道选择的克制，而不是榜单位次。"
        }
      ]
    },
    {
      "id": "in-fuse-galactic",
      "category": "industry",
      "subcategory": "开发模式",
      "title": "Fuse Games 用小核心团队 + 分布式协作完成《星球大战：银河赛车》",
      "summary": "GamesIndustry.biz 年末重刊对 Fuse Games 负责人 Matt Webster 的专访：与动辄数千人的传统 3A 自研不同，《星球大战：银河赛车》刻意保持更小的核心团队，围绕分布式开发组织外部产能。报道以 Rockstar 现有超过 4700 名员工为对照，讨论小核心加协作网络在当代 AAA 制作中的可行性。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-28",
      "url": "https://www.gamesindustry.biz/fuse-games-head-matt-webster-on-how-star-wars-galactic-racer-was-made-using-distributed-development-best-of-2026",
      "image": "https://assetsio.gnwcdn.com/Star-Wars_-Galactic-Racer-Launch-Screenshot-3.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "开发模式",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Fuse Games 负责人 Matt Webster 强调保持核心团队规模「比过去更小」",
            "《星球大战：银河赛车》采用分布式开发模式整合外部协作",
            "报道以 Rockstar 超过 4700 名员工为传统大团队对照",
            "该文为 GamesIndustry.biz 2026 年度精选专题重刊"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "分布式协作省下的是固定人力与沟通层级，代价是接口规范、版本一致性与验收标准必须前置；核心团队越小，越需要把「可交接」写进工程流程。"
        }
      ]
    },
    {
      "id": "in-dps-severance",
      "category": "industry",
      "subcategory": "成本结构",
      "title": "《Steel Hunters》开发商 DPS Games 披露 107 万英镑遣散成本",
      "summary": "FluxGamer 报道，Wargaming 旗下《Steel Hunters》开发商 DPS Games 在相关裁员与项目调整中录得 107 万英镑遣散费用。该数字把项目收缩中常被忽略的一次性人力成本摆到了台面上。",
      "source": "FluxGamer",
      "date": "2026-12-28",
      "url": "https://fluxgamer.com/steel-hunters-dps-games-wargaming-severance-staff-cuts",
      "image": "https://fluxgamer.com/wp-content/uploads/2026/12/steel-hunters-dps-games-wargaming.jpg",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "成本结构",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "报道标题直接给出 107 万英镑遣散成本这一具体金额",
            "涉及《Steel Hunters》开发商 DPS Games 与 Wargaming 的人员调整",
            "遣散费属于项目终止或团队收缩时的一次性现金支出"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "做项目预算时只算研发薪水和营销投放，会低估停摆的真实成本；把退出成本纳入立项评审，是对团队与现金流都更负责的做法。"
        }
      ]
    },
    {
      "id": "in-gta6-lessons",
      "category": "industry",
      "subcategory": "年末复盘",
      "title": "GamesIndustry.biz 盘点《GTA 6》的行业教训：多数团队学不来，也不必硬学",
      "summary": "GamesIndustry.biz 年末专题采访分析师、工作室负责人与营销专家，讨论《GTA 6》对行业的可借鉴之处。Uwu Biz CEO Callum Underwood 给出直接判断：现实中能从这次发售学到东西的公司不到三家，如此体量的项目对绝大多数厂商并不具备可复制性；文章同时讨论其营销攻势与竞品避让形成的发售日程「黑洞」。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-14",
      "url": "https://www.gamesindustry.biz/what-lessons-should-the-games-industry-take-from-gta-6-year-in-review",
      "image": "https://assetsio.gnwcdn.com/Jason_and_Lucia_03.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 80,
      "tags": [
        "年末复盘",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "专题采访分析师、工作室负责人、高管与营销专家，复盘《GTA 6》对行业的影响",
            "Uwu Biz CEO Callum Underwood 认为现实中能从中学习的公司不到三家",
            "报道指出其营销不可避免，并让竞品纷纷避开发售窗口形成排期「黑洞」"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把超级爆款拆成可复用的方法论容易失真；更值得中小团队提取的是排期避让与声量节奏，而不是照搬预算规模。"
        }
      ]
    },
    {
      "id": "in-drop-2027",
      "category": "industry",
      "subcategory": "年末复盘",
      "title": "GamesIndustry.biz 问从业者：2027 年最想从行业里丢掉什么",
      "summary": "GamesIndustry.biz 年末专题采访独立开发者与高管，请他们回答「2027 年最不想带进新一年的行业现象」。文章背景是 2026 年持续裁员与史上最大规模发售并存：一边是《GTA 6》与《Meccha Chameleon》《Wardogs》等产品的成功，一边是就业与经营压力仍未缓解。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-16",
      "url": "https://www.gamesindustry.biz/what-would-you-get-rid-of-in-2027-to-make-the-games-industry-a-better-place-year-in-review",
      "image": "https://assetsio.gnwcdn.com/jilbert-ebrahimi-b0p818k8Ok8-unsplash.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 79,
      "tags": [
        "年末复盘",
        "行业热点",
        "行业"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "受访对象覆盖独立开发者到资深高管",
            "问题聚焦 2027 年最希望抛弃的行业做法或现象",
            "专题背景为 2026 年持续裁员与《GTA 6》等头部成功并存"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「不做什么」写进新年计划，比只列增长目标更能帮小团队守住边界；行业共识往往先体现在集体厌倦里。"
        }
      ]
    },
    {
      "id": "ga-xuhuan",
      "category": "games",
      "subcategory": "国内新游",
      "title": "腾讯《虚环》二测「满月回」开服炸服，轻量养成框架与 V 圈内容拆解",
      "summary": "腾讯 IEG 内容生态部（CDD）开发的虚拟主播题材游戏《虚环》12 月 24 日开启三端互通删档不计费二测「满月回」，开服即出现服务器崩溃，玩家整体延迟近一小时进入，联赛系统随后又临时维护。GameLook 试玩后拆解其玩法：此前类似《赛马娘》《偶像大师》的日程养成，后接战前构筑与战中自动演算的策略对战，中间穿插粉丝向互动。",
      "source": "GameLook",
      "date": "2026-12-28",
      "url": "http://www.gamelook.com.cn/2026/12/609733/",
      "image": "",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "国内新游",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "12 月 24 日 10 点开服，iOS、安卓、PC 三端互通删档不计费测试，服务器当场崩溃、玩家延迟近一小时",
            "游戏出自腾讯 IEG 内容生态部 CDD，与虚拟主播星瞳的直播运营同属一个体系",
            "玩法为日程养成 + 战前构筑、战中自动演算的策略对战 + Galgame 式互动",
            "社区既调侃炸服与序章「系统崩溃」桥段撞车，也质疑虚拟主播题材的实际可玩深度"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "题材自带流量能买到首日关注，但承载长期留存的仍是玩法循环；二测暴露的容量规划问题，比弹幕热度更值得研发团队复盘。"
        }
      ]
    },
    {
      "id": "ga-burning",
      "category": "games",
      "subcategory": "实机试玩",
      "title": "库洛《不完全燃烧》线下试玩：主动压慢动作速率，四人协作且不做角色扭蛋",
      "summary": "库洛游戏 12 月 3 日公布第四款自研产品、多人动作新游《不完全燃烧》，12 月 25 日开启小规模保密技术测试。GameLook 参加线下实机试玩后记录：团队刻意为四人同屏把动作速率压慢一档以突出重量感与视角可控性，试玩开放无名、罔理、薇薇利亚、塔罗斯四名角色，并明确表态「不做角色扭蛋」。",
      "source": "GameLook",
      "date": "2026-12-28",
      "url": "http://www.gamelook.com.cn/2026/12/609714/",
      "image": "",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "实机试玩",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《不完全燃烧》为库洛继《战场双马尾》《战双帕弥什》《鸣潮》后的第四款自研产品，12 月 3 日首曝",
            "12 月 25 日开启小规模保密技术测试，试玩开放四名角色，定位近战歼灭、远程拉扯与协力支援",
            "主创称刻意「降速」以避免四人同屏陷入光效轰炸，并为后续构筑养成留出提速空间",
            "研发团队就产品定位与商业化表态「不做角色扭蛋」"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把多人动作游戏的速率主动降一档，是拿单人切人连招的爽感换取协作可读性；这类取舍能否成立，最终取决于测试里队伍配合的实际反馈。"
        }
      ]
    },
    {
      "id": "ga-shadow-path",
      "category": "games",
      "subcategory": "开发进展",
      "title": "《暗影之路》公布年度进展：超 50 种敌人、数百项技能，正式版 3 月 10 日发售",
      "summary": "《暗影之路》开发团队公布 2026 年开发进展：主世界、剧情与过场动画已完成，剧情做到第三幕结束，正式版预计 2027 年 3 月 10 日推出。游戏目前有超过 50 种敌人、分属七个阵营，提供数百种技能；团队接下来重点打磨头目战、技能平衡与世界内容。",
      "source": "3DM（编译自 playground）",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964442.html",
      "image": "",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 78,
      "tags": [
        "开发进展",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "主要世界、剧情与过场动画已完成，剧情推进至第三幕结束",
            "正式版计划 2027 年 3 月 10 日发售",
            "已有超过 50 种敌人、七个阵营与数百种独特技能",
            "后续重点是头目战体验、技能平衡与世界内容丰富度"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "在发售前把技能树与头目战放进公开进度表，说明团队仍在用可玩性而非内容体量做最后取舍；这类节奏对小团队更可执行。"
        }
      ]
    },
    {
      "id": "ga-dungeon-fort",
      "category": "games",
      "subcategory": "独立游戏",
      "title": "《地底要塞》团队计划制作大型扩展，日语版与主机移植仍在洽谈",
      "summary": "捷克独立团队 Rake in Grass 开发的 3D 地牢 RPG《地底要塞》已于 11 月 6 日登陆 PC 与 Mac。制作人兼程序员 Pavel Tovarys 在采访中表示计划推出日语版并争取与主机版同步，主机移植仍在洽谈，团队也计划制作大型扩展。游戏采用回合制与方格地图，售价 2893 日元，1 月 5 日前八五折。",
      "source": "3DM（编译自 gamespark）",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964433.html",
      "image": "",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 76,
      "tags": [
        "独立游戏",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《地底要塞》11 月 6 日登陆 PC 与 Mac，团队成立已超过 25 年",
            "制作人 Pavel Tovarys 表示计划制作大型扩展，日语版预计赶上主机版或更早",
            "主机移植目前仍在洽谈，尚未定案",
            "玩法为 4 人小队、回合制战斗与方格地图，售价 2893 日元，1 月 5 日前折后 2459 日元"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老式地牢探索的网格与回合制规则被保留下来，说明小团队用明确玩法边界换取可控开发量，依然是有效的产品策略。"
        }
      ]
    },
    {
      "id": "ga-slime2-ns2",
      "category": "games",
      "subcategory": "平台移植",
      "title": "《史莱姆牧场2》Switch 2 版定档 2027 年 1 月 12 日",
      "summary": "开发商 Monomi Park 宣布《史莱姆牧场2》将于 2027 年 1 月 12 日登陆任天堂 Switch 2，此前在 10 月任天堂「独立游戏世界」直播中只确认了 2027 年 1 月窗口。游戏最初于 2025 年推出，玩家在彩虹岛经营牧场、种植作物并探索古老科技；1 月 28 日 Switch 2 还将迎来 Chucklefish 的《巫师布鲁克》。",
      "source": "3DM（编译自 comicbook）",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964426.html",
      "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1657630/header.jpg",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 74,
      "tags": [
        "平台移植",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Monomi Park 敲定 Switch 2 版发售日为 2027 年 1 月 12 日",
            "原版 2025 年推出，延续初代牧场经营玩法并加入彩虹岛与新型史莱姆",
            "同月 28 日 Chucklefish 生活模拟游戏《巫师布鲁克》也将登陆 Switch 2"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "治愈系模拟经营与掌机场景天然贴合，移植窗口选在新年档期，看中的是假期时长而不是首发声量。"
        }
      ]
    },
    {
      "id": "ga-sword-hidden",
      "category": "games",
      "subcategory": "武侠RPG",
      "title": "武侠 RPG《剑隐侠踪录》繁体中文版公布，将登陆 PC 与手机平台",
      "summary": "3DM 编译自巴哈姆特的消息显示，武侠 RPG《剑隐侠踪录》繁体中文版正式公布，计划登陆 PC 与手机平台。",
      "source": "3DM（编译自巴哈姆特）",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964432.html",
      "image": "",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 72,
      "tags": [
        "武侠RPG",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《剑隐侠踪录》繁体中文版公布",
            "计划登陆 PC 与手机双平台",
            "当前公开信息以繁中版与平台规划为主"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同一款武侠 RPG 同时规划 PC 与移动端，输入方式与存档同步的设计从一开始就会决定数值和界面骨架。"
        }
      ]
    },
    {
      "id": "ga-monument3",
      "category": "games",
      "subcategory": "平台福利",
      "title": "Epic 喜加一第十三弹送出科幻恐怖潜行游戏《异形：隔离》",
      "summary": "3DM 报道，Epic 喜加一第十三弹免费赠送科幻恐怖潜行游戏《异形：隔离》。",
      "source": "3DM",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964427.html",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/header.jpg",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 70,
      "tags": [
        "平台福利",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Epic 喜加一第十三弹赠送《异形：隔离》",
            "游戏类型为科幻恐怖潜行",
            "领取以 Epic 商店当期活动页面为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "限免发行在年末把老作品的长尾曝光再拉一轮，对研究 PC 平台分发节奏是现成的样本。"
        }
      ]
    },
    {
      "id": "ga-battlefield25",
      "category": "games",
      "subcategory": "里程碑",
      "title": "《战地1942》等 25 款游戏将于 2027 年迎来发售 25 周年",
      "summary": "3DM 援引 Game 相关盘点称，《战地1942》等 25 款游戏将在 2027 年迎来发售 25 周年。",
      "source": "3DM",
      "date": "2026-12-29",
      "url": "https://www.3dmgame.com/news/202612/3964445.html",
      "image": "",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 68,
      "tags": [
        "里程碑",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "盘点覆盖 25 款于 2027 年满 25 周年的游戏",
            "《战地1942》为其中代表作品之一",
            "属于年末怀旧盘点类消息"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "四分之一世纪仍能被列入回顾清单，靠的是当年确立的对战规模与地图记忆，这类长寿命玩法设计比画面迭代更耐时间。"
        }
      ]
    },
    {
      "id": "in-delta-force",
      "category": "games",
      "subcategory": "电竞生态",
      "title": "《三角洲行动》大陆日活 5800 万，DreamHack 邀请赛推动海外电竞扩张",
      "summary": "GamesIndustry.biz 报道，腾讯发行、天美工作室开发的《三角洲行动》在 2025 年全量上线后持续扩展电竞体系：腾讯 10 月披露中国大陆日活跃用户达 5800 万，接近上一年 3000 万的两倍；游戏进入 Steam 2025 最受欢迎游戏白金档，近期在 DreamHack Stockholm 举办邀请赛，以美国市场为抓手拓展西方受众。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-17",
      "url": "https://www.gamesindustry.biz/the-data-behind-the-success-delta-force-at-dreamhack",
      "image": "https://assetsio.gnwcdn.com/S_E_2217.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "游戏",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 66,
      "tags": [
        "电竞生态",
        "热门游戏",
        "游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "腾讯 10 月披露《三角洲行动》中国大陆日活 5800 万，约为上年 3000 万的两倍",
            "游戏入选 Steam 2025 最受欢迎游戏白金档及 Best of 2025",
            "近期在 DreamHack Stockholm 举办邀请赛，推进欧美电竞受众拓展",
            "报道指出基础盘在亚洲，美国市场的赛事运营支撑了海外数据"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把电竞当作长期产品能力而非一次营销活动，需要在赛事节奏、观赛工具与版本平衡上同步投入，这也是射击品类出海的 heavier 一侧。"
        }
      ]
    },
    {
      "id": "en-o3de2610",
      "category": "engine",
      "subcategory": "引擎发行",
      "title": "Open 3D Engine 26.10.0 发布：编辑器迁移 Qt 6，AZSL 着色器编译器统一全平台",
      "summary": "Open 3D Engine 26.10.0 发行说明显示，编辑器迁移至 Qt 6、新增 Apple Silicon 实验支持，并在 ROS 2 与 SimulationInterfaces Gems 上推进机器人仿真，含 200 余项修复与改进。渲染侧为无光照材质加入镂空与混合透明度、双面渲染与广告牌模式，AZSL 着色器编译器进入引擎源码树并作为宿主工具构建，确保各平台编译同一份编译器；核心侧移除了继承自 CryEngine 的 Sandbox 插件系统。",
      "source": "O3DE 官方文档",
      "date": "2026-12-27",
      "url": "https://www.docs.o3de.org/docs/release-notes/2610-0-release-notes/",
      "image": "https://www.docs.o3de.org/img/logos/O3DE-Circle-Icon.png",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "引擎发行",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "编辑器迁移至 Qt 6，新增 Apple Silicon 实验性支持，累计 200 余项修复与改进",
            "AZSL 着色器编译器进入引擎源码树，各平台共用同一宿主编译器",
            "无光照材质新增 cutout/blended 透明度、双面渲染、可选阴影与 billboard 模式",
            "移除 CryEngine 遗留 Sandbox 插件系统，AZStd 向 C++ 标准库别名收敛，支持 C++23 / C++26 构建"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把工具链与核心库向统一标准收敛，往往比堆新渲染特性更能降低跨平台维护成本；发行说明里同时列出的 Wayland 与 DX12 已知问题也值得升级前逐条核对。"
        }
      ]
    },
    {
      "id": "en-godot48",
      "category": "engine",
      "subcategory": "引擎发行",
      "title": "Godot 4.8 稳定版上线，4.9-dev1 同步开放测试",
      "summary": "Godot 官方发布页显示，4.8 稳定版于 2026 年 12 月 10 日发布，定位为「Putting all the pieces together」；开发预览版 4.9-dev1 于 12 月 23 日放出，用于测试。",
      "source": "Godot Engine",
      "date": "2026-12-10",
      "url": "https://godotengine.org/releases/4.8/",
      "image": "https://godotengine.org/storage/releases/4.8/images/og_image.jpg",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "引擎发行",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Godot 4.8 稳定版发布于 2026 年 12 月 10 日",
            "官方标语为「Putting all the pieces together」",
            "开发预览版 4.9-dev1 于 12 月 23 日放出，供测试使用"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "稳定版与开发版并行推进意味着项目选型可以按风险分层：在研产品留在 4.8，工具链与新特性验证再进 4.9-dev。"
        }
      ]
    },
    {
      "id": "en-renpy862",
      "category": "engine",
      "subcategory": "引擎发行",
      "title": "Ren'Py 8.6.2「Real Artists Ship」发布，修复 Android 16 返回键与 HTTPS 请求",
      "summary": "Ren'Py 官方发布 8.6.2 修复版（2026 年 11 月 26 日），代号「Real Artists Ship」。该版修复 Android 16 及更高版本返回键与手势回滚游戏而非退出、Android 端 HTTPS 请求改用设备证书库、macOS 颜色偏绿、移动端丢失 OpenGL 上下文时不再阻塞等问题，并允许着色器部件为 uniform 提供默认值。",
      "source": "Ren'Py 官方",
      "date": "2026-11-26",
      "url": "https://www.renpy.org/release/8.6.2",
      "image": "",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "引擎发行",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "8.6.2 于 2026 年 11 月 26 日发布，为 8.6 分支的修复版",
            "修复 Android 16+ 返回键与手势行为，恢复 Android 端 HTTPS 请求与证书校验",
            "修复 macOS 颜色偏绿与移动端丢失 OpenGL 上下文时的阻塞",
            "新增 RENPY_SCREENSHOT_CLIPBOARD 开关与着色器 uniform 默认值支持"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "视觉小说引擎的维护重点落在移动端系统兼容与证书链上，这类细碎修复往往比新特性更能决定作品能否稳定上架。"
        }
      ]
    },
    {
      "id": "en-bevy0201",
      "category": "engine",
      "subcategory": "引擎发行",
      "title": "Bevy 0.20.1 维护版发布，Rust 数据驱动引擎进入稳定迭代节奏",
      "summary": "Bevy 仓库标签页显示，v0.20.1 于 2026 年 10 月 28 日发布，紧随 10 月 8 日的 v0.20.0；该版本为维护更新，延续 Bevy 以 ECS 为核心的数据驱动架构。",
      "source": "GitHub（bevyengine/bevy）",
      "date": "2026-10-28",
      "url": "https://github.com/bevyengine/bevy/releases/tag/v0.20.1",
      "image": "https://opengraph.githubassets.com/1/bevyengine/bevy",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 80,
      "tags": [
        "引擎发行",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "v0.20.1 于 2026 年 10 月 28 日发布，提交 a0577b5",
            "v0.20.0 正式版于 2026 年 10 月 8 日发布",
            "Bevy 采用 Rust 与 ECS 数据驱动架构"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "引擎版本节奏稳不住时，生态插件最容易掉队；维护版按期放出，比单次大版本更能给团队升级信心。"
        }
      ]
    },
    {
      "id": "en-egret76",
      "category": "engine",
      "subcategory": "引擎发行",
      "title": "Egret Engine 7.6（v7.6.0）发布，TypeScript 开源分支持续维护",
      "summary": "GitHub 仓库 cnedwin/Egret_rebuild 发布 Egret Engine 7.6 v7.6.0，这是一个基于 TypeScript 的 Egret 引擎开源重建分支，面向 H5 与小游戏方向继续维护。",
      "source": "GitHub（cnedwin/Egret_rebuild）",
      "date": "2026-12-28",
      "url": "https://github.com/cnedwin/Egret_rebuild/releases/tag/v7.6.0",
      "image": "https://opengraph.githubassets.com/1/cnedwin/Egret_rebuild",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 78,
      "tags": [
        "引擎发行",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "发布版本为 v7.6.0，对应 Egret Engine 7.6",
            "仓库定位为 TypeScript 实现的 Egret 引擎开源重建",
            "面向 H5 与小游戏生态的持续维护"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老牌 H5 引擎由社区分支续命，提示选型的判断标准要加上「维护者是谁、发布是否连续」，而不只看历史存量项目。"
        }
      ]
    },
    {
      "id": "en-render-pipeline",
      "category": "engine",
      "subcategory": "渲染架构",
      "title": "Unity 发布 2026 年渲染管线战略：按平台分层选 URP、HDRP 与自定义管线",
      "summary": "Unity 官方专题「2026 年渲染管线战略」面向游戏与工业场景梳理 URP、HDRP 及自定义渲染管线的选型思路，帮助团队按目标平台、画质预算与团队规模确定渲染路径。",
      "source": "Unity 官方",
      "date": "2026-12-26",
      "url": "https://unity.com/topics/render-pipelines-strategy-for-2026",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/48efab0e9c64ec1143feab4e048bfff10acbb8a9-72x72.png",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 76,
      "tags": [
        "渲染架构",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "官方专题覆盖游戏与工业两类渲染需求",
            "围绕 URP、HDRP 与自定义管线的选型策略展开",
            "强调按平台与项目预算确定渲染路径"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "渲染管线选型越早绑定目标硬件，后期返工越小；先把画质上限与最低帧率写成约束，再决定管线，比先挑功能列表更稳。"
        }
      ]
    },
    {
      "id": "en-unity67",
      "category": "engine",
      "subcategory": "引擎发行",
      "title": "Unity 6.7 LTS 发布，官方定位为通往 Unity 7 的桥梁",
      "summary": "Unity 官方博客宣布 Unity 6.7 LTS 现已发布，称其为「迄今为止最出色的 Unity，也是通往 Unity 7 的桥梁」，面向需要长期支持版本的项目提供过渡路径。",
      "source": "Unity 官方博客",
      "date": "2026-12-24",
      "url": "https://www.unity.com/blog/unity-6.7-lts-is-now-available",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/abeb475cfcd8c4468f4b364bdb71920d545b830f-1920x1080.png",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 74,
      "tags": [
        "引擎发行",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Unity 6.7 LTS 正式发布",
            "官方表述将其定位为「通往 Unity 7 的桥梁」",
            "面向需要长期支持与平滑升级的项目"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "LTS 版本承担的是生产稳定性与升级衔接两件事；对在研项目，先看依赖包兼容性再动版本，往往比追新特性更省时间。"
        }
      ]
    },
    {
      "id": "os-blender-forge",
      "category": "opensource",
      "subcategory": "美术工具链",
      "title": "blender-asset-forge：为 Blender 资产建立构建、预览与检查流程",
      "summary": "GitHub 仓库 ahmetcakr/blender-asset-forge 提供一套围绕 Blender 资产的构建、预览与检查工具，把美术资产从零散文件纳入可自动化校验的流程。",
      "source": "GitHub（ahmetcakr/blender-asset-forge）",
      "date": "2026-12-28",
      "url": "https://github.com/ahmetcakr/blender-asset-forge",
      "image": "https://opengraph.githubassets.com/1/ahmetcakr/blender-asset-forge",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "美术工具链",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库定位为 Blender 资产构建、预览与检查工具",
            "面向资产交付前的自动化校验与可视化预览",
            "以开源方式发布在 GitHub"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「能不能进引擎」的检查前置到资产构建阶段，能减少返工；工具链的价值往往不在生成多快，而在错误多早暴露。"
        }
      ]
    },
    {
      "id": "os-rbfx",
      "category": "opensource",
      "subcategory": "游戏框架",
      "title": "rbfx：基于 Urho3D 的轻量 C++17 游戏引擎与框架",
      "summary": "GitHub 仓库 rbfx/rbfx 是 Urho3D 的分支演进项目，定位为轻量 C++17 游戏引擎与框架，继续维护渲染、物理与脚本绑定等基础能力。",
      "source": "GitHub（rbfx/rbfx）",
      "date": "2026-12-28",
      "url": "https://github.com/rbfx/rbfx",
      "image": "https://opengraph.githubassets.com/1/rbfx/rbfx",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "游戏框架",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "rbfx 为 Urho3D 衍生的轻量游戏引擎与框架",
            "使用 C++17，强调轻量与可嵌入",
            "开源仓库持续维护"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "从成熟引擎分叉出的轻量分支适合需要深度定制渲染或平台层的团队，前提是愿意承担自行维护底层的工作量。"
        }
      ]
    },
    {
      "id": "os-fyrox",
      "category": "opensource",
      "subcategory": "Rust 引擎",
      "title": "Fyrox：Rust 编写的 2D/3D 游戏引擎与编辑器",
      "summary": "GitHub 仓库 FyroxEngine/Fyrox 是用 Rust 实现的 2D 与 3D 游戏引擎，配套场景编辑器与资源管线，提供区别于 Bevy 的一体化体验。",
      "source": "GitHub（FyroxEngine/Fyrox）",
      "date": "2026-12-27",
      "url": "https://github.com/FyroxEngine/Fyrox",
      "image": "https://opengraph.githubassets.com/1/FyroxEngine/Fyrox",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "Rust 引擎",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Fyrox 使用 Rust 实现，同时支持 2D 与 3D 开发",
            "自带编辑器与场景工作流，属于一体化引擎路线",
            "以开源协议在 GitHub 维护"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Rust 生态里 ECS 与一体化编辑器是两条不同路线；想要开箱即用的场景编辑，后者能省下大量自建工具的时间。"
        }
      ]
    },
    {
      "id": "os-open-unleashed",
      "category": "opensource",
      "subcategory": "引擎复刻",
      "title": "Open-Unleashed：开源重实现经典引擎运行时",
      "summary": "GitHub 仓库 Second-Boot/Open-Unleashed 是对经典游戏引擎运行时的开源重实现，目标是在现代平台上复现旧引擎的行为与兼容性。",
      "source": "GitHub（Second-Boot/Open-Unleashed）",
      "date": "2026-12-28",
      "url": "https://github.com/Second-Boot/Open-Unleashed",
      "image": "https://opengraph.githubassets.com/1/Second-Boot/Open-Unleashed",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 79,
      "tags": [
        "引擎复刻",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "项目为经典引擎运行时的开源重实现",
            "关注旧格式、旧脚本行为在现代系统上的兼容",
            "代码公开在 GitHub 供社区协作"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "运行时复刻的工程难点往往不在渲染，而在 quirk 级行为兼容；这类项目对理解老作品的技术架构也是一份活教材。"
        }
      ]
    },
    {
      "id": "os-jasper",
      "category": "opensource",
      "subcategory": "2D/3D 引擎",
      "title": "JasperEngine：开源 2D/3D 游戏引擎，面向轻量跨平台创作",
      "summary": "GitHub 仓库 Arakuma-Studio/JasperEngine 提供开源 2D/3D 游戏引擎，主打轻量与跨平台 game development 基础能力。",
      "source": "GitHub（Arakuma-Studio/JasperEngine）",
      "date": "2026-12-28",
      "url": "https://github.com/Arakuma-Studio/JasperEngine",
      "image": "https://opengraph.githubassets.com/1/Arakuma-Studio/JasperEngine",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 77,
      "tags": [
        "2D/3D 引擎",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "JasperEngine 为开源 2D/3D 游戏引擎",
            "面向轻量跨平台游戏开发",
            "仓库在 GitHub 持续公开"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "自建或选用小体量引擎时，先确认资源格式与平台导出清单，能避免写到中后期才发现缺关键后端。"
        }
      ]
    },
    {
      "id": "os-adanos",
      "category": "opensource",
      "subcategory": "模组工具",
      "title": "Adanos-Engine-for-Gothic-3：面向《哥特王朝 3》的原生 64 位引擎重建",
      "summary": "GitHub 仓库 RealBercik/Adanos-Engine-for-Gothic-3 以现代原生 64 位方式重建《哥特王朝 3》引擎，服务老游戏兼容运行与模组生态。",
      "source": "GitHub（RealBercik/Adanos-Engine-for-Gothic-3）",
      "date": "2026-12-28",
      "url": "https://github.com/RealBercik/Adanos-Engine-for-Gothic-3",
      "image": "https://opengraph.githubassets.com/1/RealBercik/Adanos-Engine-for-Gothic-3",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 75,
      "tags": [
        "模组工具",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "项目面向《哥特王朝 3》提供原生 64 位引擎重建",
            "目标是解决旧引擎在现代系统上的运行与模组兼容",
            "以开源方式在 GitHub 开发"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老游戏社区维护的引擎重建，通常比官方补丁更了解玩家真正卡在哪些兼容性细节上。"
        }
      ]
    },
    {
      "id": "os-monogame",
      "category": "opensource",
      "subcategory": "跨平台框架",
      "title": "MonoGame：一套框架覆盖多平台 2D/3D 游戏开发",
      "summary": "GitHub 仓库 MonoGame/MonoGame 是 .NET 生态的开源跨平台游戏框架，支持将同一套代码部署到桌面、移动与主机等多个平台。",
      "source": "GitHub（MonoGame/MonoGame）",
      "date": "2026-12-28",
      "url": "https://github.com/MonoGame/MonoGame",
      "image": "https://opengraph.githubassets.com/1/MonoGame/MonoGame",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 73,
      "tags": [
        "跨平台框架",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "MonoGame 为开源跨平台游戏开发框架",
            "基于 .NET / C#，覆盖 2D 与 3D 基础能力",
            "适合复用现有 C# 代码库的团队"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "对已有 C# 积累的团队，MonoGame 的吸引力在于框架层薄、可控性强，但内容管线与编辑器需要自己补齐。"
        }
      ]
    },
    {
      "id": "tu-unity-shader",
      "category": "tutorials",
      "subcategory": "着色器性能",
      "title": "Unity 官方手册：优化着色器篇，从指令数与变体入手控成本",
      "summary": "Unity 中文手册「优化着色器」条目系统梳理着色器性能排查方向，覆盖指令数量、纹理采样、分支与变体等关键成本项，适合在移动端与中低端 GPU 上做针对性裁剪。",
      "source": "Unity 官方手册",
      "date": "2026-12-28",
      "url": "https://docs.unity3d.com/cn/6000.0/Manual/SL-ShaderPerformance.html",
      "image": "https://unity3d.com/files/images/ogimg.jpg",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "着色器性能",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Unity 6000.0 中文手册提供着色器优化条目",
            "聚焦着色器指令、采样与变体带来的 GPU 成本",
            "面向 Unity 开发者的官方性能文档"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "着色器优化先量测再改代码：弄清瓶颈是 ALU、带宽还是变体数量，比盲目合并 Pass 更能拿到确定收益。"
        }
      ]
    },
    {
      "id": "tu-unity-urp",
      "category": "tutorials",
      "subcategory": "渲染配置",
      "title": "Unity 官方手册：配置 URP 以获得更好的性能",
      "summary": "Unity 中文手册「配置 URP 以获得更好的性能」条目给出通用渲染管线在质量设置、渲染器资产与光照阴影上的调优路径，适合在画质与帧率之间做可复现的取舍。",
      "source": "Unity 官方手册",
      "date": "2026-12-28",
      "url": "https://docs.unity3d.com/cn/6000.0/Manual/urp/configure-for-better-performance.html",
      "image": "https://unity3d.com/files/images/ogimg.jpg",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "渲染配置",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Unity 6000.0 中文手册提供 URP 性能配置指南",
            "覆盖渲染器与质量设置相关选项",
            "面向使用通用渲染管线的 Unity 项目"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "URP 的性能空间大多藏在渲染器特性开关与阴影设置里；逐项开关并记录帧时间，比一次套用网上模板更可靠。"
        }
      ]
    },
    {
      "id": "tu-lh-threejs",
      "category": "tutorials",
      "subcategory": "AI 工作流",
      "title": "LH Studio 工作流：用 Claude 与 Three.js 在 7 分钟内构建 3D 游戏",
      "summary": "AIGAMEHOT 收录的 LH Studio 工作流展示用 Claude 配合 Three.js 在 7 分钟内搭建可运行 3D 游戏原型的过程，突出从提示词到可玩场景的快速迭代链路。",
      "source": "AIGAMEHOT（LH Studio）",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/xq0ws62yi1uj9b2o9ryfz96kj",
      "image": "https://aigamehot.com/og/items/xq0ws62yi1uj9b2o9ryfz96kj.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 80,
      "tags": [
        "AI 工作流",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "来源为 LH Studio | Workflows，经 AIGAMEHOT 收录",
            "使用 Claude 与 Three.js 构建 3D 游戏原型",
            "展示约 7 分钟完成从需求到可玩结果的流程"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "分钟级原型适合验证交互与镜头，但代码可读性和资源规范仍需人工收口；快与能长期维护是两件不同的事。"
        }
      ]
    },
    {
      "id": "tu-solen-boss",
      "category": "tutorials",
      "subcategory": "建模工作流",
      "title": "Solen 演示用 Claude 与 Blender 制作游戏 Boss 的 12 步 AI 工作流",
      "summary": "AIGAMEHOT 收录 Solen（@Solenxp）分享的 12 步工作流：结合 Claude 与 Blender 完成游戏 Boss 从构思、建模到可用的制作过程。",
      "source": "AIGAMEHOT（Solen）",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/hud971f5l8m263zve1wdu5s6y",
      "image": "https://aigamehot.com/og/items/hud971f5l8m263zve1wdu5s6y.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 78,
      "tags": [
        "建模工作流",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "来源为 Solen（@Solenxp），经 AIGAMEHOT 收录",
            "以 12 个步骤拆解 Claude + Blender 制作游戏 Boss 的流程",
            "覆盖从概念到可导入资产的环节"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 AI 辅助拆成固定步骤，价值在于每一步都有可检查的中间产物；只给一句「帮我做个 Boss」很难得到能进引擎的拓扑。"
        }
      ]
    },
    {
      "id": "tu-opus-threejs",
      "category": "tutorials",
      "subcategory": "性能调优",
      "title": "用 Claude 优化 Three.js 游戏性能的五个关键步骤",
      "summary": "AIGAMEHOT 收录 Timuçin Hatipoğlu 的实战总结，列出借助 Claude 优化 Three.js 游戏性能的五个关键步骤。",
      "source": "AIGAMEHOT（Timuçin Hatipoğlu）",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/mf1yfkek4qgd5q652vrbaq342",
      "image": "https://aigamehot.com/og/items/mf1yfkek4qgd5q652vrbaq342.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 76,
      "tags": [
        "性能调优",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "作者为 Timuçin Hatipoğlu，经 AIGAMEHOT 收录",
            "围绕 Three.js 游戏性能给出五个优化步骤",
            "属于 AI 辅助调优的实操笔记"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "AI 能快速列出优化清单，但哪一步真正有效仍要靠帧时间、Draw Call 与显存数据判定；把度量先做好，建议才有验收标准。"
        }
      ]
    },
    {
      "id": "tu-harness",
      "category": "tutorials",
      "subcategory": "多智能体工程",
      "title": "Anthropic Harness 工程笔记：用多智能体协作构建可玩游戏",
      "summary": "AIGAMEHOT 收录 Arindam Majumder 关于 Anthropic Harness 工程的笔记，讨论如何让多个智能体分工协作，完成从任务拆解到可玩游戏的构建。",
      "source": "AIGAMEHOT（Arindam Majumder）",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/v0wquuec7q0w162kkg08drjj4",
      "image": "https://aigamehot.com/og/items/v0wquuec7q0w162kkg08drjj4.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 74,
      "tags": [
        "多智能体工程",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "作者为 Arindam Majumder，经 AIGAMEHOT 收录",
            "主题为 Anthropic Harness 工程与多智能体协作",
            "目标产出为可玩游戏"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "多智能体协作的真正门槛是任务边界与验收脚本：谁改哪一层、怎么跑回归，先定清楚才不会把并行变成互相覆盖。"
        }
      ]
    },
    {
      "id": "tu-cat-coming",
      "category": "tutorials",
      "subcategory": "复古移植",
      "title": "用 Claude Code 将 2012 年手游《猫来了》重制为 Steam 版：经验与教训",
      "summary": "AIGAMEHOT 收录一则用 Claude Code 把 2012 年手游《猫来了》重制为 Steam 版的复盘，记录从旧项目迁移到桌面平台过程中的经验与教训。",
      "source": "AIGAMEHOT",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/afj0bjzahvpag8irorr865181",
      "image": "https://aigamehot.com/og/items/afj0bjzahvpag8irorr865181.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 72,
      "tags": [
        "复古移植",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "对象为 2012 年手游《猫来了》的 Steam 版重制",
            "使用 Claude Code 辅助迁移与改造",
            "内容包含经验与教训复盘"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老项目重制最容易低估输入、分辨率与存档结构的差异；AI 可以加速代码改写，却替代不了对旧玩法手感的手工校准。"
        }
      ]
    },
    {
      "id": "ai-physika",
      "category": "ai",
      "subcategory": "物理生成",
      "title": "Physika 发布布料与软体物理功能，宣称比 Blender 快 28 倍",
      "summary": "AIGAMEHOT 收录消息称，Physika 新增布料与软体物理功能，官方宣称相关运算比 Blender 快 28 倍，面向 3D 资产与物理模拟工作流。",
      "source": "AIGAMEHOT",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/oiuxv29hhhvz870go8whdez45",
      "image": "https://aigamehot.com/og/items/oiuxv29hhhvz870go8whdez45.png",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "物理生成",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Physika 发布布料与软体物理功能",
            "宣称速度较 Blender 提升 28 倍（为厂商口径）",
            "面向 3D 制作中的物理模拟环节"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "28 倍属厂商单方宣称，落地仍要看与自有管线导入导出、碰撞稳定性是否衔接；性能数字只有在同场景同精度下才有比较意义。"
        }
      ]
    },
    {
      "id": "ai-seele03",
      "category": "ai",
      "subcategory": "游戏大模型",
      "title": "Seele03-Ultra 旗舰模型发布，面向大型游戏项目",
      "summary": "Seele AI 推出 Seele03-Ultra 旗舰模型，定位服务大型游戏项目，并配套 SeeleAgent 多模态 AI 创作智能体、3D 白模预演、3D 导演及模拟经营游戏制作等功能。",
      "source": "Seele AI 官方",
      "date": "2026-12-28",
      "url": "https://seeles.ai/research/seele03-ultra/zh",
      "image": "https://static.seeles.ai/p/code4agent-site/assets/images/share-BSNZkoAU-0307.jpg",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "游戏大模型",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Seele03-Ultra 定位为面向大型游戏项目的旗舰模型",
            "配套 SeeleAgent 多模态 AI 创作智能体与 API",
            "产品线包含 3D 白模预演、3D 镜头设计与模拟经营游戏制作"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "面向「大型项目」的模型叙事，考验的不是单次生成效果，而是能否接入既有资产规范与多人协作流程。"
        }
      ]
    },
    {
      "id": "ai-hy3d-astra",
      "category": "ai",
      "subcategory": "资产管线",
      "title": "腾讯光子分享 LAP 智能生产：AI×3D 场景全链路资产生成实践",
      "summary": "在 2026 年度中国游戏产业年会研发创新论坛上，腾讯光子工作室群技术美术专家以《「LAP」智能生产：AI×3D 场景全链路资产生成实践》为题，介绍自研资产平台 LAP。演讲指出 AI 模型进入游戏引擎的门槛在几何结构、拓扑、UV、材质规范与性能预算，LAP 覆盖 2D、3D、音视频全品类，目标是把一句话需求做成可直接放进游戏里的资产。",
      "source": "GameLook",
      "date": "2026-12-26",
      "url": "http://www.gamelook.com.cn/2026/12/609361/",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "资产管线",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "腾讯光子自研 LAP 平台覆盖 2D、3D、音视频全品类资产生产",
            "演讲强调引擎资产需在几何、拓扑、UV、材质规范与性能预算上达标",
            "区分独立开发者的纯 AI 流派与大厂「AI 加持传统管线」流派",
            "上线后仍需运营、迭代、热更新与可解释、可追溯的产物"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这段实践把「AI 能不能生成」换成了「生成物能不能被下游接管」，后者才是资产管线规模化的真实分水岭。"
        }
      ]
    },
    {
      "id": "ai-4dollars",
      "category": "ai",
      "subcategory": "行业冲击",
      "title": "AI 花 4 美元、20 分钟复刻独立开发 5 年赛车游戏，开发者宣布退出行业",
      "summary": "游民星空报道，独立开发者 Rozz 潜心 5 年开发的赛车游戏《SPGP Super Polygon Grand Prix》被用 ChatGPT 在 20 分钟内、花 4 美元复刻出带有其创意的赝品；Rozz 随后决定退出已入行 6 年的游戏行业。",
      "source": "游民星空",
      "date": "2026-12-28",
      "url": "https://www.gamersky.com/news/202612/2281878.shtml",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "行业冲击",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Rozz 独立开发《SPGP Super Polygon Grand Prix》历时 5 年",
            "报道称 ChatGPT 用 20 分钟、约 4 美元复刻出带有其创意的赝品",
            "Rozz 入行 6 年后决定退出游戏行业"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "单条个案不能替代行业结论，但它把法律与署名保护、以及「创意之外的不可替代性」这两道题推到了独立开发者面前。"
        }
      ]
    },
    {
      "id": "ai-nexon-gdc",
      "category": "ai",
      "subcategory": "3D 生成实战",
      "title": "Claude Opus 5.6 结合 Blender 的 3D 生成实战指南",
      "summary": "AIGAMEHOT 收录 Dmytrii Davydov 的实战指南，讲解把 Claude Opus 5.6 与 Blender 结合用于 3D 资产生成的操作流程。",
      "source": "AIGAMEHOT（Dmytrii Davydov）",
      "date": "2026-12-28",
      "url": "https://aigamehot.com/items/lut8a9llsew76fzipki0jzsz9",
      "image": "https://aigamehot.com/og/items/lut8a9llsew76fzipki0jzsz9.png",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "3D 生成实战",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "作者为 Dmytrii Davydov，经 AIGAMEHOT 收录",
            "主题为 Claude Opus 5.6 与 Blender 结合的 3D 生成流程",
            "属于面向开发者的实战型操作指南"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把大模型输出接到 Blender 的可控步骤上，比追求一次成形更实用；每一步留可编辑文件，才方便美术继续接手。"
        }
      ]
    },
    {
      "id": "ai-qwen-code",
      "category": "opensource",
      "subcategory": "AI 编码智能体",
      "title": "QwenLM/qwen-code：终端里的开源 AI 编码智能体",
      "summary": "GitHub 仓库 QwenLM/qwen-code 提供开源终端 AI 编码智能体，面向命令行环境中的代码阅读、修改与任务执行，是国内开发群体关注较高的开源编码工具之一。",
      "source": "GitHub（QwenLM/qwen-code）",
      "date": "2026-12-28",
      "url": "https://github.com/QwenLM/qwen-code",
      "image": "https://opengraph.githubassets.com/1/QwenLM/qwen-code",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 80,
      "tags": [
        "AI 编码智能体",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库为 QwenLM 官方开源的终端 AI 编码智能体",
            "在命令行内完成代码检索、编辑与任务执行",
            "以开源方式在 GitHub 维护"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "终端编码智能体适合嵌入既有构建与测试脚本；把 lint、单测和回滚点配好，自动改代码的收益才不会变成隐性债务。"
        }
      ]
    },
    {
      "id": "ai-ant-duo",
      "category": "ai",
      "subcategory": "世界模型",
      "title": "inclusionAI/Duo：面向全双工交互的互惠世界模型",
      "summary": "GitHub 仓库 inclusionAI/Duo 发布 Duo 世界模型，定位为支持全双工交互的互惠世界模型（A Reciprocal World Model for Full-Duplex），面向实时交互与生成环境方向。",
      "source": "GitHub（inclusionAI/Duo）",
      "date": "2026-12-28",
      "url": "https://github.com/inclusionAI/Duo",
      "image": "https://opengraph.githubassets.com/1/inclusionAI/Duo",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 78,
      "tags": [
        "世界模型",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Duo 定位为互惠世界模型，强调全双工交互",
            "以开源仓库形式公开研究与代码",
            "面向实时交互生成场景"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "全双工意味着模型要同时处理输入与输出节奏，这与回合式生成是两套延迟设计；做实时 NPC 或交互叙事时值得关注其接口约束。"
        }
      ]
    },
    {
      "id": "co-ggj-reg",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "Global Game Jam 2027 报名开放，主赛 1 月 25—31 日、首设 Ignition Week",
      "summary": "Global Game Jam 官方 12 月 1 日宣布 2027 年参赛者报名开放：Ignition Week 为 2026 年 12 月 7—11 日，Prep Week 为 2027 年 1 月 18—22 日，主赛为 2027 年 1 月 25—31 日。官网可按「Participate In Jam」查找并加入各地站点，新站点持续增加。",
      "source": "Global Game Jam 官方",
      "date": "2026-12-01",
      "url": "https://globalgamejam.org/news/global-game-jam-2027-jammer-registration-now-open",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "GameJam",
        "杂项",
        "赛事"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "GGJ 2027 参赛者报名已于 12 月 1 日开放",
            "新增与迪拜电影与游戏委员会合作的 Ignition Week：2026 年 12 月 7—11 日",
            "Prep Week：2027 年 1 月 18—22 日，主赛：2027 年 1 月 25—31 日",
            "官网可通过「Participate In Jam」查找站点并订阅新站点通知"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "报名开放到开赛有一个多月窗口，正好用来提前组队、确认站点名额与工具链；48 小时的产出质量多半取决于赛前准备而非赛中熬夜。"
        }
      ]
    },
    {
      "id": "co-ggj-jinan",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "GGJ 2027 中国济南站落地山东工艺美术学院，1 月 22—24 日举行",
      "summary": "GGJ 2027 中国区济南站公布站点详情：2027 年 1 月 22 日 16:00 至 1 月 24 日 14:00 在山东工艺美术学院长清校区创意产教融合基地 A 座 405 举行，线上线下混合、免费、18+；1 月 22 日 16:00 公布主题开始开发，24 日下午路演与试玩投票。报名通过活动行链接填写个人信息。",
      "source": "Global Game Jam（济南站）",
      "date": "2026-12-16",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-china-jinan",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "GameJam",
        "杂项",
        "赛事"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "时间：2027 年 1 月 22 日 16:00 至 1 月 24 日 14:00，主题于 22 日 16:00 公布",
            "地点：山东工艺美术学院长清校区创意产教融合基地 A 座 405，站点类型 Hybrid、免费、限 18+",
            "日程含签到组队、整日开发、路演与试玩投票",
            "由游阙社与 Gamer Union 组织，报名走活动行链接"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "中国区 1 月 22—24 日比全球主赛早三天开跑，想参加本地线下氛围的团队要先核对站点时间，别按 1 月 25 日排日程。"
        }
      ]
    },
    {
      "id": "co-ggj-hk",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "GGJ 2027 中国香港站报名开放：1 月 29—31 日于香港理工大学举行",
      "summary": "GGJ 2027 中国香港站（GGJHK 2027）公告：2027 年 1 月 29 日至 31 日在中国香港理工大学（红磡）V 座 3 楼线下举行，须通过 Google Form 报名，截止时间为 2027 年 1 月 8 日 23:59；入场资格与表单绑定，报名后一周内会被手工加入 Jam Site，活动免费且限 18+。",
      "source": "Global Game Jam（中国香港站）",
      "date": "2026-12-20",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj-2027-hong-kong-0",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "GameJam",
        "杂项",
        "赛事"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "时间：2027 年 1 月 29 日 20:00 至 1 月 31 日 20:00，48 小时线下创作",
            "地点：中国香港理工大学（红磡）V 座 3 楼，仅限线下、免费、限 18+",
            "报名须填 Google Form，截止 2027 年 1 月 8 日 23:59",
            "入场资格与表单绑定，完成后一周内手工加入站点"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "报名截止比开赛早三周，且入场资格依赖人工站点加入；计划跨城参赛的团队要把确认邮件与交通预留出来。"
        }
      ]
    },
    {
      "id": "co-duoyi-winter",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "多益网络 27 届校招补录岗位清单：服务端、客户端、算法与 AI 应用开发",
      "summary": "职码校招公告汇总的多益网络 27 届校招补录列出游戏服务端开发工程师、游戏客户端开发工程师、软件工程师、算法工程师、AI 应用开发工程师等岗位；页面当前状态标注为「已截止」，可作为岗位方向与技能要求参考。",
      "source": "职码校招",
      "date": "2026-12-28",
      "url": "https://www.jobsco.de/schedule-7kYrt5Nnz.html",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 78,
      "tags": [
        "校招",
        "杂项",
        "赛事"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "岗位含游戏服务端开发、游戏客户端开发、软件工程师、算法工程师与 AI 应用开发",
            "面向 27 届校招补录",
            "公告页当前标注「已截止」"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "即便本轮已截止，岗位清单仍是一份清晰的校招能力地图；对照补齐客户端、服务端与 AI 工具链的基础项目，比临到开放再改简历更有效。"
        }
      ]
    },
    {
      "id": "co-mihoyo-ai",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "米哈游招聘官网校园招聘入口，可筛选技术类岗位",
      "summary": "miHoYo 招聘官网提供校园招聘职位检索入口，支持按能力类型等条件筛选，覆盖游戏研发相关技术岗位，适合作为校招信息的一手核对来源。",
      "source": "miHoYo 招聘官网",
      "date": "2026-12-28",
      "url": "https://jobs.mihoyo.com/#/campus/position?competencyTypes%5B0%5D=1",
      "image": "https://webstatic.mihoyo.com/upload/event/2021/11/11/8494b1367813da0ce15b3277b1c37cb2_4388417983115824846.png",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 76,
      "tags": [
        "校招",
        "杂项",
        "赛事"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "官方校招职位检索入口，支持按能力类型筛选",
            "覆盖研发相关岗位的一手招聘信息",
            "以公司官网当期发布的职位与流程为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "校招信息以公司官网为准，第三方汇总容易滞后；把目标岗位的项目要求拆成可验证的作品集条目，比泛投更省时间。"
        }
      ]
    },
    {
      "id": "ai-alucardio",
      "category": "ai",
      "subcategory": "角色制作工作流",
      "title": "alucardio 分享用 Opus 5.6 与 12 个 GitHub 仓库制作游戏角色的链路",
      "summary": "AIGAMEHOT 收录 @alucardiox 12 月 29 日分享的角色制作工作流：用 30 分钟、5 次提示词借助 Opus 5.6 生成角色「Mira」，并列出 12 个配套开源仓库，包括 MCP for Blender（42K 星）、Blender Skills（7.9K 星、28 项技能）、MPFB、Humanoit、GNM 与 Charbaby 等，覆盖 Blender 接入、身体模型、面部与 3D 头部生成。",
      "source": "AIGAMEHOT（alucardio）",
      "date": "2026-12-29",
      "url": "https://aigamehot.com/items/igssa9ec1jabr7wijsdxcryb8",
      "image": "https://aigamehot.com/og/items/igssa9ec1jabr7wijsdxcryb8.png",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "角色制作工作流",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "作者称用 30 分钟、5 次提示词生成游戏角色「Mira」",
            "工具链包含 MCP for Blender（42K 星）与 Blender Skills（7.9K 星、28 项技能）",
            "还列出 MPFB、Humanoit、GNM、Charbaby 等身体模型与 3D 头部生成仓库",
            "内容为个人实测分享，AIGAMEHOT 页面标注来源身份与评分不代表独立核验"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把智能体接到 Blender 的现成技能与模型仓库上，比从零生成角色更容易得到可编辑资产；仓库清单的价值在于可组合，而非某一个单次成品。"
        }
      ]
    },
    {
      "id": "ai-aigamehot-gpt63",
      "category": "ai",
      "subcategory": "浏览器原型",
      "title": "Harukjan 用 Claude Opus 5.6 与 Three.js 做出浏览器狩猎游戏原型",
      "summary": "AIGAMEHOT 收录 @Haruk9an 12 月 29 日分享的原型：让 Claude Opus 5.6 直接用 Three.js 生成浏览器运行的狩猎游戏，包含 5 名可玩猎人、空中战斗、实时断肢与大型 Boss 战，没有使用传统游戏引擎。",
      "source": "AIGAMEHOT（Harukjan）",
      "date": "2026-12-29",
      "url": "https://aigamehot.com/items/r13fdi82souk49my9j2dz5tet",
      "image": "https://aigamehot.com/og/items/r13fdi82souk49my9j2dz5tet.png",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 81,
      "tags": [
        "浏览器原型",
        "AI前沿",
        "AI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "作者称由 Claude Opus 5.6 构建、仅用 Three.js，在浏览器中运行",
            "玩法包含 5 名可玩猎人、空中战斗、实时断肢与大规模 Boss 战",
            "未使用传统游戏引擎，属于 AI 生成代码的可玩原型"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "无引擎的浏览器原型胜在分发与迭代速度，但状态同步、资源加载和性能边界仍需自己补；把这类成品当玩法验证，比当产品底子更合适。"
        }
      ]
    },
    {
      "id": "tu-phaser",
      "category": "tutorials",
      "subcategory": "官方教程",
      "title": "Phaser 4 官方教程入口，按示例学习 2D Web 游戏开发",
      "summary": "Phaser 官方教程页提供 Phaser 4 的入门与示例资源，覆盖场景、输入、物理与动画等基础模块，可作为 2D Web 游戏开发的常青学习入口。",
      "source": "Phaser 官方",
      "date": "2026-12-28",
      "url": "https://phaser.io/tutorials",
      "image": "https://phaser.io/img/examples/lab-2400.webp",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 70,
      "tags": [
        "官方教程",
        "实战教程",
        "教程"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Phaser 官方教程页覆盖 Phaser 4 版本",
            "以可运行示例串联 2D 游戏核心概念",
            "属于官方长期维护的学习入口"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "读官方示例时先跑通最小场景再拆解 API，比从头背文档更快建立可迁移的 2D 游戏骨架。"
        }
      ]
    },
    {
      "id": "os-stride",
      "category": "opensource",
      "subcategory": "C# 引擎",
      "title": "Stride：开源 C# 游戏引擎，支持 2D/3D 与跨平台管线",
      "summary": "GitHub 仓库 stride3d/stride 提供免费开源的 C# 游戏引擎（前身为 Xenko），覆盖 2D/3D 渲染、物理与编辑器工作流，是 .NET 生态中的完整引擎选项之一。",
      "source": "GitHub（stride3d/stride）",
      "date": "2026-12-28",
      "url": "https://github.com/stride3d/stride",
      "image": "https://opengraph.githubassets.com/1/stride3d/stride",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 72,
      "tags": [
        "C# 引擎",
        "开源宝库",
        "开源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Stride 前身为 Xenko，使用 C# 开发",
            "提供 2D/3D 渲染、物理与编辑器等完整引擎能力",
            "以开源形式在 GitHub 维护"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "对熟悉 .NET 的团队，选一体化 C# 引擎能减少语言切换成本；确认平台导出与长期维护活跃度，仍是选型前的必查项。"
        }
      ]
    },
    {
      "id": "en-unity7-ludens",
      "category": "engine",
      "subcategory": "引擎路线",
      "title": "Ludens Media 中文梳理 Unity 7 蓝图：实时代码编辑与神经渲染，预计 2027 年 Q1 推出",
      "summary": "Ludens Media 12 月 29 日刊文梳理 Unity 7 开发蓝图，提到实时代码编辑与神经渲染等方向，并称预计 2027 年第一季度推出；该蓝图对应 Unity 此前在 Unite Seoul 公布的路线，Unity 7 于 2026 年 12 月进入测试、完整版排期 2027 年 Q1。",
      "source": "Ludens Media",
      "date": "2026-12-29",
      "url": "https://www.ludens.com.tw/?p=91154",
      "image": "https://images.ludens.com.tw/uploads/images/wp-content/uploads/2026/07/26584-1.jpeg",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 73,
      "tags": [
        "引擎路线",
        "引擎前沿",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "中文报道发布于 2026 年 12 月 29 日，梳理 Unity 7 蓝图",
            "提及实时代码编辑、神经渲染等方向与 2027 年 Q1 推出计划",
            "对应 Unity 此前在 Unite Seoul 公布的版本路线，并非 12 月 29 日新发布"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "中文媒体年末重述路线图时容易把「计划」读成「今日发布」；核对原始发布会时间与测试状态，才能把升级排期落在真实节点上。"
        }
      ]
    }
  ]
};
