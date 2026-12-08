window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-08",
    "weekday": "星期二",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-08 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Rockstar 向法国国家图书馆捐赠《GTA6》开发档案，研究人员须事先申请查阅",
      "四年关停 200 多家工作室；英国议会启动产业调查，2 月 19 日前征集证据",
      "Godot 4.8 RC2 回滚 PackedScene 元数据；Unity 7 将移除 Built-In 管线",
      "Inkle《TR-49》与《Skarven》同周亮相；十人团队用 UE5 打磨《烽火十四》",
      "Amazon Ergo 开放权重、InfiX-V1 开源 209B MoE；MagicLomix 展示 3DGS 工作台",
      "GGJ 深圳 SIA 站点公布报名细则；多益 27 届客户端校招开放 50 人"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "Unity 7 规划移除 Built-In；6.7 LTS 支持至 2028 年底；Hub 装机脚本迁往 Unity CLI",
        "badge": "Unity 7 路线图",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "UE5.9 默认开启 AI Assistant 与 MCP；WebAssembly + WebGPU 回归，3DGS 实验插件",
        "badge": "5.9",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 RC2 集齐 28 项修复，PackedScene 元数据回滚，.NET 版要求 .NET 10",
        "badge": "RC2",
        "color": "#478cbf"
      },
      {
        "name": "开源生态",
        "type": "工具",
        "status": "s&box、Prowl、Nebula、Thunder 与 IX-Ray 同周更新，模块化与数据驱动仍是主线",
        "badge": "社区更新",
        "color": "#ff9800"
      },
      {
        "name": "AI 工具",
        "type": "工具",
        "status": "Amazon Ergo 开放权重、InfiX-V1 开源 MoE；Claude Code 工作室模板上线",
        "badge": "Ergo",
        "color": "#7c3aed"
      }
    ]
  },
  "hero": {
    "id": "hero-gta6-archive",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "Rockstar 向法国国家图书馆捐赠《GTA6》开发档案，研究人员须事先申请查阅",
    "summary": "法国国家图书馆收录了 Rockstar 为馆方整理的《GTA6》开发档案，包含不同设计与开发阶段的文字和图像材料。档案仅限研究人员经馆方事先批准后查阅。游戏开发过程也可以作为一手资料保存。",
    "image": "https://assetsio.gnwcdn.com/gta6-3_jBREOTl.jpg?width=1200&height=630&fit=crop&enable=upscale",
    "source": "法国国家图书馆（BnF）",
    "date": "2026-12-07",
    "url": "https://www.bnf.fr/fr/actualites/la-bnf-accueille-gtavi-dans-ses-collections",
    "readTime": 9,
    "hotScore": 97,
    "tags": [
      "GTA6",
      "Rockstar",
      "开发档案",
      "法国国家图书馆",
      "游戏史"
    ],
    "content": [
      {
        "title": "关键事实",
        "type": "list",
        "items": [
          "12 月 7 日，法国国家图书馆公告确认收到 Rockstar 捐赠的《GTA6》开发档案",
          "馆藏按多个主题整理，结合文本与图像，呈现大型游戏制作涉及的专业分工与创作决策",
          "《GTA6》开发档案仅限研究人员查阅，须事先向馆方申请并获批准",
          "约 2.5 万指法国国家图书馆多媒体馆藏中的电子游戏数量，并非这次捐赠的文档份数"
        ]
      },
      {
        "title": "学习判断",
        "type": "text",
        "text": "开发过程被作为可研究的一手资料留存，说明游戏工程的价值不只在成品；小团队也应尽早留下关键设计决策与版本记录。"
      }
    ]
  },
  "items": [
    {
      "id": "in-200-closures",
      "category": "industry",
      "subcategory": "数据·行业结构",
      "title": "四年关停 200 多家工作室，行业损失的不只是岗位还有十年经验",
      "summary": "Amir Satvat 汇总数据显示，2022—2026 年超过 200 家游戏工作室关闭，89% 位于北美与欧洲；2017—2021 年同期仅 58 家。关闭团队平均运营 11 年、58 人，累计消失 2200 多年的公司历史。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-07",
      "url": "https://www.gamesindustry.biz/more-than-200-studios-have-closed-in-the-past-four-years-with-89-in-north-america-and-europe",
      "image": "https://assetsio.gnwcdn.com/bernd-dittrich-pYlBAu3de0w-unsplash.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "数据",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 93,
      "tags": [
        "工作室关停",
        "行业数据",
        "人才"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "2022—2026 年关停超过 200 家工作室，此前五年为 58 家",
            "89% 的关停工作室位于北美与欧洲，美国 33%、加拿大 12%、亚洲 10%",
            "平均运营 11 年、平均 58 人，半数团队运营不超过 9 年",
            "Satvat 把 2026 年行业裁员预测由 7500 人上调至 14666 人"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "用新公司数量对冲关停数量，会漏掉第三款作品才成熟的创作能力；团队档案与知识沉淀比注册数更能说明生态健康。"
        }
      ]
    },
    {
      "id": "in-uk-enquiry",
      "category": "industry",
      "subcategory": "政策·人才与监管",
      "title": "英国议会启动游戏产业调查：2 月 19 日前征集人才与监管证据",
      "summary": "英国下议院 DCMS 委员会 12 月 7 日宣布调查游戏产业现状，征集证据截至 2 月 19 日，议题涵盖中小工作室扶持、人才吸引与留存、国际竞争力及玩家保护。委员会此前走访了爱丁堡与邓迪的 4J、Waters Edge 等团队。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-07",
      "url": "https://www.gamesindustry.biz/uk-government-launches-enquiry-into-the-state-of-the-games-industry",
      "image": "https://assetsio.gnwcdn.com/james-newcombe-Ro7Rfs4Tb_I-unsplash.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "政策",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 91,
      "tags": [
        "英国",
        "产业政策",
        "人才",
        "玩家保护"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "DCMS 特别委员会启动“英国电子游戏产业现状”调查并公开征集证据",
            "征集截止日为 2 月 19 日，问题清单共 21 项",
            "委员会走访 4J、Waters Edge 与 GLITCHERS，了解 Sea Hero Quest 的医疗溢出价值",
            "议题同时包含技能短缺、培训路径与线上玩家保护"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把人才与玩家保护写进同一份调查提纲，说明政策讨论已从补贴延伸到研发管线与合规成本。"
        }
      ]
    },
    {
      "id": "in-niko-928",
      "category": "industry",
      "subcategory": "市场·区域预测",
      "title": "亚洲与中东 2026 年玩家支出预计 928 亿美元，PC 增速将超过手游",
      "summary": "Niko Partners 半年更新预测，亚洲与中东 13 个市场 2026 年玩家支出 928 亿美元、同比增 4.5%，玩家数达 17.6 亿。印度五年内预计新增近 1.5 亿玩家，中国 2029 年收入有望超过 600 亿美元。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-01",
      "url": "https://www.gamesindustry.biz/niko-partners-asia-and-mena-player-spending-forecast-to-grow-45-to-928bn-in-2026",
      "image": "https://assetsio.gnwcdn.com/globe.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "市场",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "Niko Partners",
        "亚洲市场",
        "中东",
        "出海"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "2026 年玩家支出 928 亿美元，同比增长 4.5%；玩家数 17.6 亿，增 3.4%",
            "13 个市场合计接近全球游戏软件与服务收入的一半",
            "2030 年预测从 1030 亿美元上调至超过 1050 亿美元",
            "MENA-3 的 ARPU 预计 2030 年达 36 美元，较 2025 年高近 10 美元"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "PC 增速反超手游，买断大作与常青游戏的跨端运营会成为中小团队出海的新变量。"
        }
      ]
    },
    {
      "id": "in-houser-smilegate",
      "category": "industry",
      "subcategory": "厂商·项目合作",
      "title": "Dan Houser 与 Smilegate 再合作：Absurdaverse 开放世界进入实质开发",
      "summary": "Dan Houser 的 Absurd Ventures 正与韩国 Smilegate 开发一款基于 Absurdaverse IP 的开放世界 AAA 动作冒险游戏。Houser 任创意总监与主编剧，主体在 Absurd Marin 制作，团队汇集 Ascendant、Telltale、顽皮狗等工作室资深成员。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/dan-housers-absurd-ventures-developing-another-aaa-game-with-south-korean-developer-smilegate",
      "image": "https://assetsio.gnwcdn.com/GioGqDhWsAA1wO3.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "合作",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "Absurd Ventures",
        "Smilegate",
        "开放世界",
        "叙事"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Smilegate 2024 年对 Absurd Ventures 进行战略投资并拿下发行权",
            "Houser 与 Michael Unsworth、Lazlow Jones 共同负责创意与编剧",
            "项目主要由 Absurd Marin 开发，负责人为 Ascendant Studios 创始人 Bret Robbins",
            "项目尚未命名，世界观来自 A Better Paradise 科幻设定"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "用小说、漫画和动画先铺世界观再做开放世界，是降低叙事型项目冷启动风险的思路。"
        }
      ]
    },
    {
      "id": "in-steam-69",
      "category": "industry",
      "subcategory": "调查·发行渠道",
      "title": "Rokky 调查：69% 的 Steam 用户在站外买游戏，非折扣期仅 16% 原价下单",
      "summary": "Rokky 对英美 1500 名 Steam 用户的调查显示，69% 会在站外购买游戏，56% 的主因是价格更低；94% 购买前先在 Steam 查价，未打折时只有 16% 直接原价购买，29% 选择等待折扣。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/69-of-steam-users-purchase-games-off-platform-nearly-half-are-buying-fewer-full-price-titles",
      "image": "https://assetsio.gnwcdn.com/steam_ROoZJs3.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "调查",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 92,
      "tags": [
        "Steam",
        "发行",
        "定价",
        "渠道"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "调查覆盖英美 1500 名 Steam 用户，69% 在平台外购买游戏",
            "56% 因站外价格更低，44% 被平台奖励吸引，36% 看重可交易或赠送",
            "94% 会在 Steam 查价；未打折时 16% 原价买、29% 等折扣、18% 找第三方低价 key",
            "Rokky 建议开发者把影响者合作与独立发行纳入发行计划"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "Steam 更像信任锚点而非唯一收银台，发行策略要把站外价格与社区触达当成同一条链路设计。"
        }
      ]
    },
    {
      "id": "in-short-drama-game",
      "category": "industry",
      "subcategory": "中国观察·内容形态",
      "title": "短剧与手游的边界正在被试探：字节新 SLG 招聘写明“短剧玩法结合”",
      "summary": "GameLook 12 月 7 日分析，字节《不问凡尘》团队为面向欧美男频市场的新 SLG 招聘，岗位明确要求“SLG 与短剧玩法结合”。日本《寄生躁》7 月流水突破 3000 万元，把连载漫画式叙事与轻度自动战斗绑在一起。",
      "source": "GameLook（腾讯新闻授权转载）",
      "date": "2026-12-07",
      "url": "https://news.qq.com/rain/a/20261207A0EZ3N00",
      "image": "",
      "badge": "观察",
      "badgeType": "business",
      "readTime": 9,
      "hotScore": 90,
      "tags": [
        "短剧",
        "手游",
        "字节",
        "叙事设计"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "红果短剧 9 月 MAU 突破 4.3 亿，单用户日均使用约 2.5 小时",
            "《不问凡尘》Steam 峰值同时在线 7206 人，约 2500 条评价、好评率 90%",
            "《寄生躁》今年 3 月上线，7 月流水突破 3000 万元并稳定在日本 iOS 畅销榜 50 名左右",
            "文章指出内容供应与长线循环是短剧式手游的两道难关"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "内容消耗速度决定这类产品的寿命，编剧供给与玩法留存要同步设计，否则短剧化只是买量皮肤。"
        }
      ]
    },
    {
      "id": "ga-skarven",
      "category": "games",
      "subcategory": "新作·FPS",
      "title": "《Skarven》把丹麦民俗塞进半条命式 FPS，低多边形画面反而成了叙事工具",
      "summary": "Rock Paper Shotgun 12 月 6 日介绍丹麦民俗题材 FPS《Skarven》：背景设在千禧年前后的平行丹麦，玩家用类似撬棍的战锤与枪械对抗植物怪物，画面刻意混合像素纹理与块状模型，目前尚未公布发售日。",
      "source": "Rock Paper Shotgun",
      "date": "2026-12-06",
      "url": "https://www.rockpapershotgun.com/skarven-is-a-danish-folkloric-take-on-the-turn-of-the-millenium-and-half-life-filled-with-nightmarish-plant-and-giant-key-wielding-horse-men",
      "image": "https://assetsio.gnwcdn.com/skarven.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "FPS",
        "丹麦民俗",
        "美术风格"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "游戏以《半条命》为参照，武器包含战锤与多种枪械",
            "敌人包含植物系怪物与巨型马头持钥人，射击特定部位会留下痕迹",
            "画面混合像素纹理与块状模型，刻意避开“黄色油漆”式引导",
            "尚未公布发售日期，Steam 页面已开放愿望单"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "清晰的轮廓与低多边形材质不是技术退让，而是把辨识度前置到每一帧的美术决策。"
        }
      ]
    },
    {
      "id": "ga-tr49",
      "category": "games",
      "subcategory": "新作·解谜叙事",
      "title": "Inkle 的《TR-49》把数据库翻成密码解谜，文本档案也能有触感",
      "summary": "Rock Paper Shotgun 介绍 Inkle 新作《TR-49》：玩家在复古代码破译机中输入四位数字，从破碎文本档案里重建故事。旋钮的滴答声、卷轴显示与无线电噪声，让纯文本输入有了可被触摸的界面质感。",
      "source": "Rock Paper Shotgun",
      "date": "2026-12-08",
      "url": "https://www.rockpapershotgun.com/delving-through-databases-has-never-been-as-fascinating-as-in-tr-49-inkles-evocative-codebreaking-puzzler",
      "image": "https://assetsio.gnwcdn.com/TR-49-Advent-Calendar-2026.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "评测",
      "badgeType": "game",
      "readTime": 7,
      "hotScore": 87,
      "tags": [
        "Inkle",
        "解谜",
        "叙事",
        "界面设计"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "核心操作是输入四位代码检索文本档案，后续升级为多文档关联推理",
            "界面的旋钮、显示卷轴与无线电噪声共同建立“机器实体感”",
            "两条叙事线分别指向当代与文本作者群的往事",
            "文章认为其 AI 隐喻来自“用既有文本做学习”的设定"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "当玩法只剩输入和阅读，反馈设计的密度就决定了体验上限；文本游戏同样需要强界面语言。"
        }
      ]
    },
    {
      "id": "ga-ai-30days",
      "category": "games",
      "subcategory": "国内独立·AI 辅助开发",
      "title": "《装备大师》宣称 AI 参与 99% 开发，30 天做出 28 种友伤武器",
      "summary": "游民星空 12 月 7 日报道，像素动作肉鸽《装备大师》由非科班开发者在 AI 全流程辅助下约 30 天做出初版。30 种武器有 28 种带队友互动机制，正式版预计 2026 年第四季度上线，首发折后约 19.8 元。",
      "source": "游民星空",
      "date": "2026-12-07",
      "url": "https://www.gamersky.com/news/202612/2261839.shtml",
      "image": "",
      "badge": "AI开发",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "AI辅助开发",
        "肉鸽",
        "友伤",
        "独立游戏"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "游戏支持 1—4 人联机，主打“友伤”而非纯粹合作",
            "30 种武器中 28 种带专属队友互动，如篮球击飞与香蕉滑倒",
            "报道称初版由非科班开发者以 AI 全流程辅助约 30 天完成",
            "掉落完全独立，正式版预计 2026 年第四季度上线"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "“AI 含量 99%”是宣传口径而非可验证的工程指标，真正的观察点是玩法密度与上线后的维护能力。"
        }
      ]
    },
    {
      "id": "ga-death-resume",
      "category": "games",
      "subcategory": "新作·机制设计",
      "title": "《死亡简历》把筛简历做成恐怖循环：招满十人才能下班",
      "summary": "3DM 12 月 7 日报道，ViRD 宣布 PC 游戏《死亡简历》将于 12 月 10 日在 Steam 发售，售价 560 日元。玩家扮演深夜审阅简历的招聘负责人，必须录用满十人才能下班，而应聘者里混有“不是人类的东西”。",
      "source": "3DM 游戏网",
      "date": "2026-12-07",
      "url": "https://www.3dmgame.com/news/202612/3962483.html",
      "image": "",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "恐怖游戏",
        "机制设计",
        "Steam"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "12 月 10 日 Steam 发售，售价 560 日元（含税），首周八五折",
            "玩法核心是逐份检查简历中的异常文字与证件照细节",
            "读到地址或求职动机中的特定句子时，办公室本身会发生变化",
            "目标是在异常应聘者中招满十人才能结束夜晚"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把“加班筛选”变成恐怖规则，说明小体量游戏可以先找准一个日常动作，再把异常堆在上面。"
        }
      ]
    },
    {
      "id": "ga-avalon",
      "category": "games",
      "subcategory": "新作·合作玩法",
      "title": "《守护阿瓦隆》定档 2027/2/9：四人合作与基地重建撑起亚瑟王题材",
      "summary": "松竹游戏宣布，法国独立团队 Runes Studio 开发的《守护阿瓦隆》将于 2027 年 2 月 9 日登陆 Steam。游戏融合探索、战斗与基地建设，支持最多四人在线合作，发售前全球愿望单已超过 10 万次。",
      "source": "3DM 游戏网",
      "date": "2026-12-07",
      "url": "https://www.3dmgame.com/news/202612/3962431.html",
      "image": "",
      "badge": "定档",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "独立游戏",
        "合作模式",
        "基地建设"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "发行商为 Dotemu 与 Shochiku，亚洲由松竹游戏与 Dotemu 共同负责",
            "支持单人与最多 4 人在线合作，愿望单超过 10 万",
            "资源带回基地重建王国，并需要抵御敌人袭击",
            "手柄支持来自 Steam 试玩玩家反馈，计划发售时加入"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把试玩反馈直接写进发售特性，比“后续考虑”更利于建立社区信任——尤其当反馈只是一条手柄需求。"
        }
      ]
    },
    {
      "id": "ga-fenghuo14",
      "category": "games",
      "subcategory": "国内独立·技术美术",
      "title": "十人团队用 UE5 做 16 场战役：《烽火十四》选择慢工而非大而全",
      "summary": "GameLook 12 月 7 日报道，烽火工作室发布《烽火十四》12 分钟实机短片。游戏按时间顺序呈现 16 场真实历史战斗，采用 UE5 开发，初始团队仅 10 人，并同时在编剧、策划、美术、测试与程序岗位招聘。",
      "source": "GameLook",
      "date": "2026-12-07",
      "url": "http://www.gamelook.com.cn/2026/12/607976/",
      "image": "",
      "badge": "实机",
      "badgeType": "game",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "UE5",
        "国产独立",
        "技术美术",
        "招聘"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "第二支实机短片长 12 分钟，首曝 PV 在 B 站播放量约 288 万",
            "16 场真实历史战斗按时间顺序编排，武器装备按 1:1 比例还原",
            "初始团队 10 人，成员来自腾讯，涵盖策划、美术与程序",
            "操控仅设 WAD、无后退键，呼应“退无可退”的叙事设定"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "玩家建议“把一场战役做深”比铺满 16 场更现实；十人团队的取舍标准应是能否形成可复用管线。"
        }
      ]
    },
    {
      "id": "en-godot-rc2",
      "category": "engine",
      "subcategory": "Godot·候选版",
      "title": "Godot 4.8 RC2 只修回归：28 项修复里三项回滚最值得升级前核对",
      "summary": "Godot 官方 12 月 4 日发布 4.8 RC2，RC1 之后累计 28 项修复、19 位贡献者参与。PackedScene 元数据支持被回滚，macOS 在驱动缺失时回退 Metal/Vulkan，.NET 构建最低要求提升到 .NET 10。",
      "source": "Godot 官方博客",
      "date": "2026-12-04",
      "url": "https://godotengine.org/article/release-candidate-godot-4-8-rc-2/",
      "image": "https://godotengine.org/storage/blog/covers/release-candidate-godot-4-8-rc-2.jpg",
      "badge": "RC",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 92,
      "tags": [
        "Godot 4.8",
        "回归修复",
        ".NET 10"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "RC2 包含 28 项修复，来自 19 位贡献者",
            "PackedScene 元数据支持与未实例化场景重载修复被回滚",
            "macOS 在图形驱动失败或缺失时回退到 Metal/Vulkan",
            ".NET 版最低要求由 .NET 8 提升到 .NET 10"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "候选版的价值在于暴露兼容性边界；升级前先查回滚清单，比按新特性表规划更省时间。"
        }
      ]
    },
    {
      "id": "en-unity7-builtin",
      "category": "engine",
      "subcategory": "Unity·管线迁移",
      "title": "Unity 7 将移除 Built-In 管线：6.7 LTS 支持到 2028 年底",
      "summary": "Unity 7 规划移除 Built-In Render Pipeline，HDRP 进入维护并计划在 7.0 标记弃用；Built-In 在 6.7 LTS 下支持到 2028 年底。Unity Hub 4.0 的旧 --headless 装机命令由 Unity CLI 接替，直接调用 Unity Editor 的 -batchmode 构建并未因此取消。",
      "source": "Unity 官方路线图",
      "date": "2026-12-08",
      "url": "https://discussions.unity.com/t/the-path-to-a-single-render-pipeline-in-unity-7/1737908",
      "image": "https://unitydevelopers.co.uk/og/unity-hdrp-built-in-deprecation-upgrade-plan.jpg",
      "badge": "路线图",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 90,
      "tags": [
        "Unity 7",
        "URP",
        "HDRP",
        "CI"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Built-In 自 Unity 6.5 起弃用，6.7 LTS 支持到 2028 年底，扩展支持可到 2029 年",
            "HDRP 维持修复但不再加新功能，7.0 标记弃用，首个 7 LTS 前仍可用",
            "Unity 7 Preview 预计 2026 年 12 月发布，正式版目标 2027 年第一季度",
            "通过旧 Hub --headless 命令安装或管理编辑器的脚本需迁移至 Unity CLI，例如 unity install；直接调用 Unity Editor 的 -batchmode、-quit、-executeMethod 不因 Hub 变更而失效"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "渲染管线迁移不该等版本发布再启动；先把材质与后处理依赖盘清，CI 脚本也要同步排查。"
        }
      ]
    },
    {
      "id": "en-unity7-3dm",
      "category": "engine",
      "subcategory": "Unity·中文技术观察",
      "title": "3DM 拆解 Unity 7 路线：ECS for All 与 Surface Cache GI 同台登场",
      "summary": "3DM 11 月 17 日整理 Unite Tokyo 2026 技术要点：Unity 7 计划让每个 GameObject 同时成为 ECS 实体，Surface Cache GI 展示无需烘焙的间接光，Unity 6.7 LTS 将承接部分图形特性，URP 被定位为长期统一的渲染管线。",
      "source": "3DM 游戏网",
      "date": "2026-11-17",
      "url": "https://m.3dmgame.com/news/202612/3962125.html",
      "image": "",
      "badge": "技术观察",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "Unity 7",
        "ECS",
        "Surface Cache GI",
        "URP"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "5000 个飞行对象的演示中，切换到 ECS 后帧率提升到原来的两倍以上",
            "Surface Cache GI 在 Switch 2 上演示 60 帧，计划先进 6.7 LTS",
            "官方计划把 HDRP 的大部分高级图形能力并入 URP",
            "引擎内部系统逐步迁移 ECS，GameObject 写法保留"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "中文渠道的价值在于把冗长演讲压缩成可核对的路线清单，具体数字仍应回到官方演示复核。"
        }
      ]
    },
    {
      "id": "en-ue59-cedec",
      "category": "engine",
      "subcategory": "虚幻·版本动态",
      "title": "CEDEC+KYUSHU 上的 UE5.9 清单：AI Assistant 默认开启、WebAssembly 回归",
      "summary": "Saiga NAK 整理 Epic Games Japan 分享：UE5.9 默认开启 AI Assistant 与 MCP 插件，新增约 20 种工具集；引擎内容可构建为 WebAssembly 在支持 WebGPU 的浏览器运行，实验性 Gaussian Splats 插件支持 PLY 与 SPZ。",
      "source": "Saiga NAK",
      "date": "2026-12-08",
      "url": "https://saiganak.com/zh/event/cedec-kyushu-2026-epicgames-unrealengine-session",
      "image": "https://i0.wp.com/uploads.saigacdn.com/2026/11/cedec-kyushu-2026-epicgames-unrealengine-session-00.jpg?resize=1200,630",
      "badge": "版本",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "UE5.9",
        "MCP",
        "WebGPU",
        "3DGS"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "AI Assistant 与 MCP 插件默认启用，新增约 20 种工具集",
            "浏览器运行回回归为 WebAssembly + WebGPU，目前仅 Mobile Forward/Deferred",
            "IK Rig 与 IK Retargeter 支持 Python，便于自动化验证",
            "Gaussian Splats 为实验插件，Lumen World Cache 可开关试用"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "Web 目标回到引擎路线图是机会，但 C++ 限定与渲染配置限制意味着蓝图项目还应观望。"
        }
      ]
    },
    {
      "id": "en-godot-rc2-testing",
      "category": "engine",
      "subcategory": "Godot·升级实践",
      "title": "RC2 升级清单：代表场景、Game 视图快捷键与 macOS 启动各查一遍",
      "summary": "Wumbo Games 针对 Godot 4.8 RC2 给出三条项目检查：重开代表性场景核对 PackedScene 元数据回滚、在浮动 Game 视图测试快捷键、在目标 Mac 上验证图形驱动回退，并使用 RC2 导出模板保持编辑器与导出一致。",
      "source": "Wumbo Games",
      "date": "2026-12-05",
      "url": "https://www.wumbogames.dev/news/godot-4-8-dev6-testing-notes",
      "image": "https://wumbogames.dev/media/news/godot-48-rc2-project-checks-20261205.webp",
      "badge": "实践",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Godot",
        "升级检查",
        "导出模板"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "使用独立项目副本评估 RC2，保留工作引擎与既有导出",
            "重开代表性场景并与版本控制对比，确认元数据回滚影响",
            "在浮动 Game 视图测试常用变换快捷键",
            "macOS 目标机需验证驱动回退，并使用 RC2 导出模板"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "候选版测试应围绕“自己的项目会不会坏”，三项检查比逐条读 28 项修复更接近真实风险。"
        }
      ]
    },
    {
      "id": "en-xbox-achievements",
      "category": "engine",
      "subcategory": "Xbox·开发者政策",
      "title": "Xbox 成就新规按游戏体量分级 Gamerscore，新团队可先上线后显示",
      "summary": "微软 12 月 3 日开发者更新调整 Xbox 成就与 Gamerscore 政策：小体量游戏授予的分数将低于大体量作品，新开发者可先集成成就、达到销量或使用门槛后再显示，并取消同一游戏在 PC 与主机重复计分。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-03",
      "url": "https://www.gamesindustry.biz/microsofts-latest-developer-update-makes-changes-to-xbox-achievements",
      "image": "https://assetsio.gnwcdn.com/acheivement.jpeg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "政策",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 87,
      "tags": [
        "Xbox",
        "Gamerscore",
        "开发者政策"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "恢复分级 Gamerscore，小游戏授予分数低于大作",
            "新开发者无需既有资质即可集成成就，但成就先在商店隐藏",
            "达到销量或使用阈值后显示，期间解锁记录会补回玩家资料",
            "同一作品不再在 PC 与 Xbox 重复授予经验"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "按体量分级让短流程作品更容易上架，但成就展示延后意味着首发热度与玩家可见度要重新评估。"
        }
      ]
    },
    {
      "id": "os-sbox",
      "category": "opensource",
      "subcategory": "引擎·Source 2",
      "title": "s&box 开源引擎把 Source 2 与 .NET 接在一起，约 6.6k 星可直接看引擎源码",
      "summary": "Facepunch 的 s&box-public 在 GitHub 持续更新，仓库定位为基于 Valve Source 2 与 .NET 的现代游戏引擎，提供编辑器与游戏构建能力。该仓库面向希望参与引擎开发的贡献者，普通创作者则从官方入门指南开始。",
      "source": "GitHub: Facepunch/sbox-public",
      "date": "2026-12-08",
      "url": "https://github.com/Facepunch/sbox-public",
      "image": "https://opengraph.githubassets.com/1/Facepunch/sbox-public",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "s&box",
        "Source 2",
        "C#",
        "引擎源码"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "仓库以 C# 开发，星标约 6.6k，最近更新在 12 月 7 日",
            "定位为基于 Source 2 与 .NET 技术的现代引擎",
            "该仓库用于从源码构建引擎并参与贡献，而非直接做游戏",
            "普通创作者应先读官方 getting started 指南"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "能读源码不等于能直接上手做游戏：先分清“引擎贡献仓库”和“创作者入口”，能省下半天试错。"
        }
      ]
    },
    {
      "id": "os-prowl",
      "category": "opensource",
      "subcategory": "引擎·C#",
      "title": "Prowl 1.0 Preview 5：用纯 C# 写一套 Unity 风格的开源 3D 引擎",
      "summary": "Prowl 是 MIT 许可的开源 C# 3D 引擎，刻意维持与 Unity 相近的 API 以降低迁移成本。1.0 Preview 5 加入 Vulkan 渲染器、动画、导航、VR 与重写后的资产系统。",
      "source": "GitHub: ProwlEngine/Prowl",
      "date": "2026-12-08",
      "url": "https://github.com/ProwlEngine/Prowl",
      "image": "https://opengraph.githubassets.com/1/ProwlEngine/Prowl",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Prowl",
        "C#",
        "Vulkan",
        "MIT"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "MIT 许可，纯 C# 开发，星标约 1.3k",
            "目标是让熟悉 Unity 的开发者沿用相似 API",
            "1.0 Preview 5 带来 Vulkan 渲染、动画、导航与 VR",
            "资产系统经过重写，仓库保持高频更新"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "“像 Unity”是降低学习成本的手段，不是兼容承诺；评估时先拿自己的资源管线试一遍。"
        }
      ]
    },
    {
      "id": "os-nebula",
      "category": "opensource",
      "subcategory": "引擎·数据驱动",
      "title": "Nebula 用数据驱动与 Vulkan 堆出 C++ 引擎，低调用栈是卖点",
      "summary": "gscept/nebula 是免费使用的现代 C++ 游戏引擎，强调自底向上的数据驱动设计、SSE 加速数学库、紧凑容器与底层 OS 封装，渲染框架面向 Vulkan，并附带基准测试。",
      "source": "GitHub: gscept/nebula",
      "date": "2026-12-08",
      "url": "https://github.com/gscept/nebula",
      "image": "https://repository-images.githubusercontent.com/164856783/297e0c80-4139-11eb-96ae-5cc9ec8aae81",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Nebula",
        "C++",
        "Vulkan",
        "数据导向"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "数据驱动设计贯穿数据结构、容器与 OS 封装",
            "提供 SSE 加速数学库与高级渲染框架",
            "支持 Vulkan、多线程与 Windows/Linux 平台",
            "仓库附带测试台与基准，文档仍在完善"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "这类引擎适合研究渲染与数据布局，不适合指望文档开箱即用——先看基准是否能复现。"
        }
      ]
    },
    {
      "id": "os-thunder",
      "category": "opensource",
      "subcategory": "引擎·模块化",
      "title": "Thunder Engine 把模块化写进引擎骨架，不用的模块直接裁掉",
      "summary": "thunder-engine/thunder 是 Apache-2.0 许可的跨平台 2D/3D 引擎，核心思路是模块化：开发者可移除未使用模块以控制体积，也可编写自己的模块接入引擎与编辑器。项目近期更新到 2026.4.1。",
      "source": "GitHub: thunder-engine/thunder",
      "date": "2026-12-08",
      "url": "https://github.com/thunder-engine/thunder",
      "image": "https://repository-images.githubusercontent.com/117341391/55ca03b9-5a01-4cdc-ad18-ac8d78af3e24",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Thunder Engine",
        "模块化",
        "C++"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "C++ 编写、Apache-2.0 许可，星标约 686",
            "模块化架构允许裁剪未使用模块并添加自定义模块",
            "提供 Windows、macOS、Linux 与 Android 预编译包",
            "2026.4.1 版本继续维护，支持 OpenGL、Metal 与 Vulkan"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "模块化对工具链是长期红利，对小项目却会增加配置负担；先看默认模板能否直接跑通。"
        }
      ]
    },
    {
      "id": "os-ixray",
      "category": "opensource",
      "subcategory": "引擎·老代码改造",
      "title": "IX-Ray 1.6 稳定分支：老引擎的 DLSS/FSR3 与加载速度改造",
      "summary": "ixray-team/ixray-1.6-stcop 是面向《切尔诺贝利的阴影》的 X-Ray 1.6 引擎分支，支持 DirectX 9/11、CMake 构建与 x64 架构，改进关卡加载速度与错误修复，并加入 DLSS、FSR3 等现代渲染特性。",
      "source": "GitHub: ixray-team/ixray-1.6-stcop",
      "date": "2026-12-08",
      "url": "https://github.com/ixray-team/ixray-1.6-stcop",
      "image": "https://opengraph.githubassets.com/1/ixray-team/ixray-1.6-stcop",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "X-Ray",
        "Modding",
        "DLSS",
        "FSR3"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "基于 X-Ray 1.6 的稳定仓库，支持原作全部内容",
            "架构 x64，支持 Visual Studio 2019—2026 与 CMake",
            "渲染支持 DirectX 9.0c 与 DirectX 11，关卡加载速度提升 3—4 倍",
            "加入 DLSS、FSR3 等现代特性，12 月 7 日仍有更新"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "老引擎改造的价值在可验证的性能数字；“加载快 3—4 倍”要用自己的关卡包复测才作数。"
        }
      ]
    },
    {
      "id": "os-phaser",
      "category": "opensource",
      "subcategory": "框架·HTML5",
      "title": "Phaser 框架 4.1 万星：HTML5 游戏仍值得用成熟 2D 工具链",
      "summary": "Phaser 是 MIT 许可的 HTML5 2D 游戏框架，活跃开发超过 13 年，支持 WebGL 与 Canvas 渲染，可用 JavaScript 或 TypeScript 开发，并支持 React、Vue 等前端框架集成及多平台封装。",
      "source": "GitHub: phaserjs/phaser",
      "date": "2026-12-08",
      "url": "https://github.com/phaserjs/phaser",
      "image": "https://opengraph.githubassets.com/1/phaserjs/phaser",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Phaser",
        "HTML5",
        "2D",
        "TypeScript"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "GitHub 星标约 4.1 万，MIT 许可，仓库持续维护",
            "支持 WebGL 与 Canvas 双渲染路径",
            "可用 JavaScript 或 TypeScript，兼容多种前端框架",
            "常见发布路径包括 Web、Discord 活动、Steam 与移动端封装"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "在“一句话生成游戏”热度之外，稳定工具链仍是小团队交付 HTML5 项目的更高效选择。"
        }
      ]
    },
    {
      "id": "tu-shader-compile",
      "category": "tutorials",
      "subcategory": "Unity·构建优化",
      "title": "Unity 着色器变体是乘法题：先减关键字组合再谈构建加速",
      "summary": "Incredibuild 技术文章指出，Unity 会为关键字集合的每种组合编译一个着色器变体，数量是各选项的乘积；构建 Player 时还要打包编辑器未用到的变体，乘以目标平台后编译常成为最耗时的阶段。",
      "source": "Incredibuild",
      "date": "2026-12-08",
      "url": "https://www.incredibuild.cn/blog/shaders-and-the-unity-shader-compiler-from-the-gpu-pipeline-to-faster-builds",
      "image": "https://www.incredibuild.cn/wp-content/uploads/2026/12/shader_output.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "Shader",
        "Unity",
        "构建优化",
        "变体"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "雾效、光照贴图、实例化、阴影等关键字会组合出大量变体",
            "变体总数是各特性选项数的乘积，而不是简单相加",
            "Player 构建会编译所有未缓存变体并打包进游戏",
            "着色器编译是典型可并行任务，适合分布式缓存与构建机池"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "先做变体剥离再上分布式编译，顺序反了只会把浪费并行化。"
        }
      ]
    },
    {
      "id": "tu-phaser-first",
      "category": "tutorials",
      "subcategory": "Phaser·入门",
      "title": "Phaser 官方第一个游戏教程：从加载资源到场景切换的最短闭环",
      "summary": "Phaser 官方“Making your first Phaser 3 game”教程以完整小游戏为线索，依次讲清项目骨架、资源加载、精灵与输入、物理碰撞、计分与场景切换，是上手 HTML5 2D 开发时少有的完整闭环材料。",
      "source": "Phaser 官方教程",
      "date": "2026-12-08",
      "url": "https://phaser.io/tutorials/making-your-first-phaser-3-game",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Phaser",
        "入门",
        "HTML5"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "从创建项目与加载图片、音频资源开始",
            "覆盖精灵移动、键盘输入与 Arcade 物理碰撞",
            "包含收集、计分与胜负状态切换",
            "最后一步是把多个场景串成可玩循环"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "官方入门教程的价值是给出完整状态机；照做一遍后再改玩法，比零散看 API 更快形成肌肉记忆。"
        }
      ]
    },
    {
      "id": "tu-gdscript",
      "category": "tutorials",
      "subcategory": "Godot·交互式学习",
      "title": "GDQuest 交互式 GDScript 课程：零基础把语法与节点操作放在一起练",
      "summary": "GDQuest 的 learn-gdscript 提供浏览器内交互式课程，把变量、函数、条件与循环等语法练习和 Godot 节点思维放在同一页面，适合零基础学习者边写边看结果，也适合 C# 开发者补一遍 GDScript 语境。",
      "source": "GDQuest",
      "date": "2026-12-08",
      "url": "https://gdquest.github.io/learn-gdscript/",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "GDScript",
        "Godot",
        "交互课程"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "在浏览器中直接练习，不需要先安装引擎",
            "内容覆盖变量、函数、条件、循环等基础语法",
            "练习与 Godot 节点、场景的概念穿插讲解",
            "可免费使用，适合作为 GDScript 第一堂课"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "语法课的价值不在记住关键字，而在把节点通信写成可调试的小脚本；学完立刻做一个场景更划算。"
        }
      ]
    },
    {
      "id": "tu-mdn-games",
      "category": "tutorials",
      "subcategory": "Web·游戏开发入口",
      "title": "MDN 游戏开发区：把画布、输入与发布路径串成一条线",
      "summary": "MDN 的 Games 开发文档区覆盖 2D 画布、WebGL、音频、输入、性能与发布等主题，并提供完整示例。它的优势是把浏览器平台能力讲清楚，适合作为 Phaser 或 Three.js 项目之外的底层补课材料。",
      "source": "MDN Web Docs",
      "date": "2026-12-08",
      "url": "https://developer.mozilla.org/en-US/docs/Games",
      "image": "https://developer.mozilla.org/mdn-social-image.46ac2375.png",
      "badge": "文档",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 81,
      "tags": [
        "MDN",
        "Web游戏",
        "Canvas",
        "WebGL"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "按“发现—学习—构建—发布”组织游戏开发主题",
            "包含 2D 画布、WebGL、音频与输入等具体指南",
            "提供可运行的示例与浏览器 API 说明",
            "适合补齐平台底层知识，而非替代具体引擎教程"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "理解浏览器给的预算与限制，才能在框架封装失效时知道问题落在哪一层。"
        }
      ]
    },
    {
      "id": "tu-motionmatching",
      "category": "tutorials",
      "subcategory": "UE·动画系统",
      "title": "Epic 官方运动匹配基础：从状态机到姿势搜索数据库的搭建顺序",
      "summary": "Epic 开发者社区的 UE5.8 运动匹配教程从经典状态机角色起步，逐步加入侧移、起步与停步、斜向移动，再构建姿势搜索架构、数据库、姿势历史与轨迹，最终得到顺滑自然的角色移动。",
      "source": "Epic Developer Community",
      "date": "2026-12-08",
      "url": "https://dev.epicgames.com/community/learning/tutorials/6GYZ5/unreal-engine-d9b8a9",
      "image": "https://img.edc-cdn.net/imgproxy/NPizlTSVCUZw_OtNCwxkcORXAPPkhoZ8asPqmiZMqNM/filename:ue5-8-motion-matching-basics-thumbnail-3.png/resizing_type:fill/width:640/height:640/aHR0cHM6Ly9kMWl2N2RiNDR5aGd4bi5jbG91ZGZyb250Lm5ldC9pbWFnZXMvMzAxMzAyNGQtNzNlYi00MmYxLTg2ZDgtOTY1NTczY2U2YWRhL3VlNS04LW1vdGlvbi1tYXRjaGluZy1iYXNpY3MtdGh1bWJuYWlsLTMucG5n",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "UE5.8",
        "运动匹配",
        "动画"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "以经典状态机角色为起点，逐步引入新动画",
            "覆盖侧移、起步/停步与斜向移动等过渡",
            "构建姿势搜索架构、数据库、姿势历史与轨迹",
            "目标是在不重写动画蓝图的前提下改善移动衔接"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "先让状态机跑通再叠姿势搜索，能把问题定位在动画集而非整套系统。"
        }
      ]
    },
    {
      "id": "tu-niagara-toxic",
      "category": "tutorials",
      "subcategory": "UE·VFX",
      "title": "UE Niagara 毒性特效教程：六个发射器拆出贴花、烟环与螺旋网格",
      "summary": "Epic 开发者社区的 Niagara 教程从零搭建风格化毒性爆发特效，拆解自发光环、地面烟环、上升烟雾、毒气条纹、贴花侵蚀与冲击波六个发射器，并讲解螺旋网格建模、UV 布局与世界位置偏移材质。",
      "source": "Epic Developer Community",
      "date": "2026-12-08",
      "url": "https://dev.epicgames.com/community/learning/tutorials/vy95B/unreal-engine-ue4-27-niagara",
      "image": "https://img.edc-cdn.net/imgproxy/Xmbljib8qKFkq-vKpa3J46AXyJdhOHmr3si4StNPPs0/filename:recreate_thumbnail_in_square_image_8a47f832.png/resizing_type:fill/width:640/height:640/aHR0cHM6Ly9kMWl2N2RiNDR5aGd4bi5jbG91ZGZyb250Lm5ldC9pbWFnZXMvZjQ1M2NiYzYtNzFjZC00NjI3LWI5NTAtYmNiZGZjZmQzM2Y1L3JlY3JlYXRlX3RodW1ibmFpbF9pbl9zcXVhcmVfaW1hZ2VfOGE0N2Y4MzIucG5n",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 85,
      "tags": [
        "Niagara",
        "VFX",
        "材质",
        "WPO"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "六个发射器分别负责发光环、烟环、烟雾、毒条、贴花与冲击波",
            "涵盖子 UV 纹理、定向速度与 CPU/GPU 粒子组合",
            "螺旋网格需要单独建模、设置直线 UV 与弯曲工作流",
            "材质部分讲解纹理平移、动态参数侵蚀与 WPO 扭曲"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "按发射器拆效果比一次性堆节点更容易复用；把常用的贴花与侵蚀材质存成资产库最省力。"
        }
      ]
    },
    {
      "id": "ai-ergo-aws",
      "category": "ai",
      "subcategory": "大模型·编码智能体",
      "title": "Amazon Ergo 以开放权重切入编码智能体，Bedrock 上标称每秒 400+ token",
      "summary": "AWS 在 re:Invent 2026 发布 Amazon Ergo：面向软件工程与智能体工作流的开放权重推理模型，官方称在 Bedrock 的 Trainium3 上输出速度超过每秒 400 token，并可在 Kiro 中使用。",
      "source": "Amazon Newsroom",
      "date": "2026-12-07",
      "url": "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates",
      "image": "https://assets.aboutamazon.com/dims4/default/da91a00/2147483647/strip/true/crop/1999x1000+0+0/resize/1200x600!/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F8d%2F90%2Ffd3187c44a75a880013c5aa28fbb%2Fnew-brief-amazon-news.jpg",
      "badge": "发布",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 93,
      "tags": [
        "Amazon Ergo",
        "开放权重",
        "Bedrock",
        "编码智能体"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Ergo 定位为快速、低成本的企业智能体与软件开发模型",
            "开放权重，可自行托管或基于自有数据微调",
            "官方称在 Bedrock（Trainium3）上超过 400 输出 token/秒",
            "已在 Kiro 中提供，属于本周 re:Invent 发布之一"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "厂商自测速度要与自托管成本分开看；开放权重真正的门槛在推理部署与权重来源校验。"
        }
      ]
    },
    {
      "id": "ai-claude-studio",
      "category": "ai",
      "subcategory": "智能体·游戏工作流",
      "title": "49 个智能体 + 75 项技能：Claude Code Game Studios 把工作室层级搬进仓库",
      "summary": "Builderoom 12 月 7 日收录开源项目 Claude Code Game Studios：以 MIT 许可把 Claude Code 变成游戏开发工作室，内置 49 个智能体与 75 项工作流技能，覆盖需求简报、浏览器原型、自动化检查到发布裁剪。",
      "source": "Builderoom",
      "date": "2026-12-07",
      "url": "https://www.builderoom.com/en/product/claude-code-game-studios",
      "image": "https://media.builderoom.com/product/202612/776b8dbd86a0d6854c14fb13930e69e1-w1600.webp",
      "badge": "开源",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 90,
      "tags": [
        "Claude Code",
        "智能体",
        "原型开发",
        "工作流"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "12 月 7 日发布，MIT 许可，仓库模板可直接克隆",
            "49 个智能体与 75 项技能对应真实工作室分工",
            "先用问答生成一页式设计简报，再产出可在浏览器双击打开的原型",
            "自动用无头浏览器检查卡死、文字重叠与小字号，并支持 Godot 4、Unity、UE5 配置"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把流程拆成可回滚的检查点，比让智能体一次生成整个项目更贴近工程实践。"
        }
      ]
    },
    {
      "id": "ai-infix-v1",
      "category": "ai",
      "subcategory": "大模型·开源权重",
      "title": "InfiX-V1 开源 209B MoE：训练成本“百万美元级”的说法仍需独立复现",
      "summary": "TPS 12 月 7 日报道，InfiX 开源 209B 总参数、14B 激活的 MoE 模型 InfiX-V1，权重、数据与训练框架均已发布，API 申请同日开放。厂商技术报告称基础模型在 23 项基准上平均 80.59 分。",
      "source": "TPS（引量子位与 InfiX 技术报告）",
      "date": "2026-12-07",
      "url": "https://tpsreport.news/news/infix-v1-209b-moe-million-dollar-pretraining",
      "image": "",
      "badge": "发布",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "InfiX-V1",
        "MoE",
        "开源权重",
        "基准"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "209B-A14B MoE，42 层、288 个路由专家与 1 个共享专家",
            "基础模型 23 项基准平均 80.59，LiveCodeBench 得 41.98",
            "预览版在 SWE-bench Verified 上报告 92.00 分",
            "训练采用渐进式扩张，官方称单次深度扩展省约 20% 算力"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "成本与跑分都来自厂商技术报告，先看权重、数据与训练脚本是否可复核，再决定要不要迁移管线。"
        }
      ]
    },
    {
      "id": "ai-magiclomix",
      "category": "ai",
      "subcategory": "AI游戏工具·引擎",
      "title": "MagicLomix 把 AI 放进引擎底层：腾讯游戏展示 3DGS 可玩化工作台",
      "summary": "腾讯游戏公共技术线将 MagicLomix 定义为生产级端到端游戏研发工作台，基于自研开源的天工引擎，整合游戏引擎、DCC 工具与生成式模型，覆盖策划、美术、开发与验证。产品自 2026 年 11 月起测试体验。",
      "source": "用你 AI（引腾讯游戏公开资料）",
      "date": "2026-12-03",
      "url": "https://www.okyn.com/ai/1430.html",
      "image": "https://xyp.qpic.cn/remix-gameinstitute/assets/magiclomix-BPr4Tm8o.png",
      "badge": "工作台",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 89,
      "tags": [
        "MagicLomix",
        "腾讯游戏",
        "3DGS",
        "AI原生引擎"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "由腾讯游戏公共技术线前沿渲染团队研发，2026 年 11 月起测试体验",
            "基于自研开源 AI 原生引擎“造化工坊·天工引擎”",
            "支持玩法规则、数值体系与资产内容的实时修改与即时验证",
            "SIGGRAPH Asia 2026（12 月 2—4 日，吉隆坡）分享 3DGS 可玩化主题"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "定位是专业生产的工程台，不是一句话生成小游戏；是否提效仍要看内测项目公开数据。"
        }
      ]
    },
    {
      "id": "ai-aws-week",
      "category": "ai",
      "subcategory": "开发基础设施",
      "title": "re:Invent 2026 把算力与智能体治理一起上新：Trainium3SR 进入有限预览",
      "summary": "Amazon Developer Community 汇总 re:Invent 2026 发布：Trainium3SR 推理系统进入有限预览，另有六款 Graviton5 实例与 Nitro v7；Bedrock Gateway 与智能路由处于受限预览，AWS Amplify 重新整合托管、数据库与登录。",
      "source": "Amazon Developer Community",
      "date": "2026-12-07",
      "url": "https://community.amazondeveloper.com/t/aws-re-invent-2026-announcements-dec-7-2026/30112",
      "image": "https://d3mq594dkmpl37.cloudfront.net/original/2X/5/5f1f41a08bf1c928782767008d86f9a2b6a2a21b.png",
      "badge": "基础设施",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 87,
      "tags": [
        "re:Invent",
        "Trainium3SR",
        "Graviton5",
        "Bedrock"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Trainium3SR 将 Trainium3 与 SRAM 芯片配对，主打推理解码效率",
            "六款 Graviton5 实例与 Nitro v7 同期公布",
            "Bedrock Gateway 可按用户、组或 IAM 角色设置美元预算上限",
            "新版 Amplify 把托管、PostgreSQL、登录与数据 API 合成一个服务"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "游戏后端选型的变量从单模型价格转向推理芯片、预算网关与部署链路的组合。"
        }
      ]
    },
    {
      "id": "ai-aws-greenlight",
      "category": "ai",
      "subcategory": "智能体安全",
      "title": "AWS Greenlight 用自动推理给智能体划边界，规则写在提示词之外",
      "summary": "AWS 在 re:Invent 2026 推出 Greenlight 预览服务：团队用自然语言描述智能体必须遵守的规则，服务通过自动推理把它变成确定性约束，并可证明某条工具调用序列是否越界。演示中用 Strands Agents 与 Bedrock 搭了一个“AI 房屋保姆”。",
      "source": "Amazon Dev（DEV Community）",
      "date": "2026-12-07",
      "url": "https://dev.to/amazonappdev/amazon-dev-news-aws-reinvent-2026-announcements-dec-7-2026-5f5g",
      "image": "https://media2.dev.to/dynamic/image/width=1200,height=627,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fp45a32butcuv5bu4whzf.png",
      "badge": "预览",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "AWS Greenlight",
        "智能体安全",
        "自动推理"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Greenlight 本周进入预览，用自动推理验证智能体规则",
            "自然语言规则被转换为每次都会执行的确定性约束",
            "演示中的“AI 房屋保姆”被找出指令漏洞",
            "护栏在模型外部执行，而不是写在提示词里"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把护栏从提示词移到可证明的规则层，是让智能体接触真实工具前更稳的做法。"
        }
      ]
    },
    {
      "id": "co-ggj-shenzhen",
      "category": "contest",
      "subcategory": "赛事·GGJ 站点",
      "title": "GGJ 2027 深圳 SIA 站点细则：非会员 1 月 9 日前完成配套短课报名",
      "summary": "Global Game Jam 官网 12 月 7 日更新 SIA 深圳站公告：站点于 2027 年 1 月 29—31 日在荣超大厦 7 层举办，限 18 岁以上、最多 50 人。SIA 会员优先，非会员须在北京时间 1 月 9 日前完成配套短课付费报名，并取得站方确认后方可到场。",
      "source": "Global Game Jam",
      "date": "2026-12-07",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-sia-shenzhen-campus",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "GGJ 2027",
        "深圳",
        "Game Jam",
        "报名"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "活动时间为 2027 年 1 月 29 日 18:00 至 1 月 31 日 18:00",
            "地点在深圳福田荣超大厦 7 层，仅线下、容量 50 人",
            "SIA 会员可直接参与，非会员须完成配套短课付费报名",
            "2027 年 1 月 9 日（北京时间）是非会员短课报名截止日，站方确认须在到场前取得"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "报名规则由站点自定，先看站点公告再决定是否买课，别把 GGJ 免费报名与课程费用混为一谈。"
        }
      ]
    },
    {
      "id": "co-duoyi-client",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "多益网络 27 届游戏客户端校招：50 人，图形学渲染经验加分",
      "summary": "安徽省大学生就业服务平台发布多益网络 2027 届游戏客户端开发岗位，计划招 50 人，工作地点杭州，薪资 15k—20k。岗位涉及 UI 系统、技能动画、场景角色管理与引擎底层功能研发，具备图形学理论或渲染实践经验者优先。",
      "source": "安徽省大学生就业服务平台",
      "date": "2026-12-03",
      "url": "https://aqnu.ahbys.com/Job.html?cid=51670&jid=323609",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "27届校招",
        "游戏客户端",
        "图形学",
        "多益网络"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "招聘人数 50 人，工作地点杭州，薪资 15k—20k",
            "职责覆盖 UI 系统、技能动画、场景角色管理与引擎底层研发",
            "加分项包括商业引擎经验、图形学理论、渲染实践与移动端开发",
            "流程为网申测评、在线笔试、1—2 轮面试与聘用意向"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把渲染实践写进加分项，说明客户端岗位正在向引擎侧靠拢，可运行的项目经历比课程清单更有说服力。"
        }
      ]
    },
    {
      "id": "co-campus-jobs",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "游戏与互联网校招岗位汇总：Unity 客户端、引擎开发与 AI 美术同时开放",
      "summary": "应届生服务网汇总 2026 届求职岗位，涵盖哔哩哔哩 iOS 开发、柠檬微趣 Unity3D 客户端与引擎开发、掌趣科技 Unity 地编、友塔网络游戏广告设计等方向，技术栈横跨 C#、C++、Lua 与 AI 绘图工具。",
      "source": "应届生服务网",
      "date": "2026-12-08",
      "url": "https://f.15386.cn/a/482386.html",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "校招",
        "Unity",
        "引擎开发",
        "AI美术"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "柠檬微趣同时开放 Unity3D 客户端与引擎开发岗位",
            "客户端要求 C#/C++/Lua 之一，引擎岗强调 C/C++ 与图形学基础",
            "掌趣科技 Unity 地编关注场景资源优化与效果调优",
            "友塔网络广告设计岗把 AI 绘图工具列为优先条件"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "岗位描述里引擎语言与 AI 工具同时出现，2027 届简历应按“引擎基础 + 工具链 + 可演示作品”三段组织。"
        }
      ]
    },
    {
      "id": "co-boke-ai-contest",
      "category": "contest",
      "subcategory": "赛事·创作大赛",
      "title": "波克 AI 游戏创作大赛 30 强已公布：12 月 1 日截止，AI 使用需如实说明",
      "summary": "2026 波克 AI 游戏创作大赛已于 12 月 1 日 24:00 截止作品提交，12 月 4 日公布 30 强。赛事设金奖 1 队 1 万元、银奖 3 队各 5000 元、铜奖 6 队各 3000 元，并要求参赛作品原创、如实说明 AI 工具使用情况。",
      "source": "迅速网络（赛事资讯）",
      "date": "2026-12-04",
      "url": "http://www.webws.com/Newinfo/28157.html",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "波克",
        "AI游戏大赛",
        "30强",
        "Token补贴"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "金奖 1 队 10000 元、银奖 3 队各 5000 元、铜奖 6 队各 3000 元",
            "入围且符合资质的 30 强每队最高可获 6000 元 Token 补贴",
            "作品须在 2026 年 12 月 1 日 24:00 前完成提交，12 月 4 日公布 30 强",
            "寓教于游赛道需另附教学设计，材料按策划案与运行包整理"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "赛事把 AI 使用说明写进提交材料，作品的可复现过程正在变成评审的一部分。"
        }
      ]
    }
  ]
};
