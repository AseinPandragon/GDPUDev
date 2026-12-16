window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-17",
    "weekday": "星期四",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-17 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "沙特 PIF 官宣把 EA 并入新公司 Savvy Entertainment，Andrew Wilson 留任 CEO；550 亿美元私有化后整合才刚开始",
      "2026 游戏业裁员约 1.37 万人、明年或再裁 1.3 万—1.6 万；1047 Games 裁九成仍靠老投资人续命，Stratosphere、XL Games 相继收缩",
      "Talos 用 Rust 做「给 AI 智能体的引擎」：确定性模拟＋亚秒启动，称代理任务快 2—3 倍；腾讯天工引擎主打「伴随模型迭代持续生长」",
      "Synthesis 把像素assets 变 3D 场景、MixiDesk 用智能体做 2D/3D；NVIDIA WaveWorks 2.2 开源，DirectX SM6.10 让神经网络跑进着色器",
      "NESDev Compo 限制 64KB 且禁生成式 AI、BitSummit NEXT 2027 面向学生开放；多益网络 27 届校招冬季补录在投"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 稳定版把 MCP 与编辑器内 AI 代理做成常态，EULA 放宽源码分发",
        "badge": "5.9",
        "color": "#0f172a"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6.7 LTS 实时 URP 光照持续迭代，Unity 7 beta（7000.0.0b1）修复批次推进",
        "badge": "7 beta",
        "color": "#3f51b5"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 稳定版生态继续扩散，GDExtension 与着色器学习路径齐备",
        "badge": "4.8",
        "color": "#478cbf"
      },
      {
        "name": "AI 原生引擎",
        "type": "引擎",
        "status": "Talos、Kaiju 等把确定性模拟与 MCP 直接写进引擎，面向智能体开发",
        "badge": "新方向",
        "color": "#0891b2"
      }
    ]
  },
  "hero": {
    "id": "hero-savvy-entertainment",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "行业巨变",
    "title": "EA 并入 Savvy Entertainment：550 亿美元私有化后，游戏巨头进入整合期",
    "summary": "12 月 16 日，沙特公共投资基金 PIF 宣布成立 Savvy Entertainment，把旗下 Savvy Games 与今年 8 月完成 550 亿美元私有化的艺电（EA）并入同一平台，EA CEO Andrew Wilson 出任新公司 CEO 并继续执掌 EA。交易仍需监管批准，各工作室保留创作身份与运营自主。此次整合把《战地》《模拟人生》与《宝可梦 GO》《大富翁 GO》纳入同一母公司；EA 私有化后已裁员约 400 人、关闭 BioWare。对开发者而言，资本集中度上升往往意味着项目组合与发行策略的重新洗牌，值得持续观察。",
    "image": "https://assetsio.gnwcdn.com/hrw.jpg?width=1200&height=630&fit=crop&enable=upscale",
    "source": "Eurogamer（引 PIF 公告）",
    "date": "2026-12-16",
    "url": "https://www.eurogamer.net/saudi-arabia-public-investment-fund-savvy-games-group-ea-merger",
    "readTime": "9 分钟",
    "hotScore": 97,
    "tags": [
      "EA",
      "Savvy",
      "PIF",
      "行业整合"
    ],
    "content": [
      {
        "type": "list",
        "title": "事件脉络",
        "items": [
          "PIF 12 月 16 日宣布成立 Savvy Entertainment，整合 Savvy Games 与艺电",
          "EA CEO Andrew Wilson 任新公司 CEO，CFO Stuart Canfield 兼任两职",
          "EA 今年 8 月以 550 亿美元完成私有化，为史上最大杠杆收购之一",
          "交易仍待监管批准，各公司保留创作身份与运营自主权"
        ]
      },
      {
        "type": "text",
        "text": "判断：这是「先私有化、再整合」的第二步。对工作室团队来说，真正需要关注的不是品牌归属，而是 IP 与技术能否在新的组合里获得稳定投入；资本集中既可能带来更多跨品类协作，也可能加速非核心项目的收缩。"
      }
    ]
  },
  "items": [
    {
      "id": "in-camouflaj",
      "category": "industry",
      "subcategory": "厂商动态",
      "title": "Camouflaj 被 Meta 裁撤后独立重启：行业小，不烧桥",
      "summary": "曾开发《漫威钢铁侠 VR》《蝙蝠侠：阿卡姆之影》的 Camouflaj 今年 1 月被 Meta 基本关闭并裁掉大部分员工，团队以独立身份重启并继续与 Meta 合作多个项目。创始人 Ryan Payton 回忆收到裁员通知后仍真诚致谢，Meta 评价积极，双方很快讨论新公司的合作；工作室拿回名称与部分技术、重新雇用受影响员工，4 月正式重启，首个项目是与 Enhance 合作的《Lumines Arise》Quest 3 版。他总结「行业很小，不要烧桥」。危机处理方式本身就是一种长期职业资产。",
      "source": "腾讯新闻",
      "date": "2026-12-16",
      "url": "https://news.qq.com/rain/a/20261216A07L6100",
      "image": "",
      "badge": "独立重启",
      "badgeType": "business",
      "readTime": "6 分钟",
      "hotScore": 86,
      "tags": [
        "Camouflaj",
        "Meta",
        "独立工作室",
        "重启"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "1 月被 Meta 基本关闭并裁掉大部分员工",
            "拿回工作室名称与部分技术，4 月以独立身份重启",
            "继续与 Meta 合作，首个项目为《Lumines Arise》Quest 3 版"
          ]
        },
        {
          "type": "text",
          "text": "判断：被裁后仍保持专业关系，看似姿态问题，实则关乎未来能否继续拿到项目；行业信任是长期复利的隐形资产。"
        }
      ]
    },
    {
      "id": "in-defilade",
      "category": "industry",
      "subcategory": "独立观察",
      "title": "一人做的 RTS《Defilade》登顶 Steam 畅销榜：对话即可做游戏的时代到了？",
      "summary": "现代战争 RTS《Defilade》以 19 美元开启抢先体验，最高同时在线 16,195 人，Steam 超千条评价、好评率 84%，发售当日按收入登顶全球畅销榜第 1。更引人注目的是它由独立开发者 RBGames 一人研发发行。文章指出，传统基地型 RTS 因研发成本高、变现难被视为「大厂都算不过来账的重工业」，如今 AI 辅助让单人也能盘活这一品类；但登顶昙花一现的作品并不少见。",
      "source": "搜狐游戏",
      "date": "2026-12-15",
      "url": "https://www.sohu.com/a/1115650918_204728",
      "image": "",
      "badge": "独立观察",
      "badgeType": "business",
      "readTime": "7 分钟",
      "hotScore": 85,
      "tags": [
        "Defilade",
        "RTS",
        "独立开发",
        "Steam"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "《Defilade》以 19 美元抢先体验，峰值在线 16,195 人",
            "发售当日按收入登顶 Steam 全球畅销榜",
            "由 RBGames 一人研发发行"
          ]
        },
        {
          "type": "text",
          "text": "判断：工具进步确实把「一个人做 RTS」从神话变成可能，但登顶只证明开局；能否把峰值留成常驻，仍取决于内容深度与运营节奏。"
        }
      ]
    },
    {
      "id": "in-stratosphere",
      "category": "industry",
      "subcategory": "厂商动态",
      "title": "拳头参投的 Stratosphere Games 破产：300 万欧元做四款产品仍难翻身",
      "summary": "柏林地方法院 12 月 9 日指定临时破产管理人，Stratosphere Games 的破产公告出现在德国破产登记册。这家曾获拳头等逾 300 万欧元投资的工作室，巅峰约 70 人，先后推出《家园：移动版》等四款产品，最终未能建立商业化闭环。对开发者的提醒是：融资额与产品数量都不是护城河，能否把单款做穿才是。",
      "source": "腾讯新闻",
      "date": "2026-12-16",
      "url": "https://news.qq.com/rain/a/20261216A0012800",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-in-stratosphere.jpg",
      "badge": "破产",
      "badgeType": "business",
      "readTime": "7 分钟",
      "hotScore": 86,
      "tags": [
        "Stratosphere",
        "拳头",
        "柏林",
        "融资"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "柏林法院 12 月 9 日指定临时破产管理人",
            "曾获拳头等逾 300 万欧元投资，巅峰约 70 人",
            "四款产品未能建立商业化闭环"
          ]
        },
        {
          "type": "text",
          "text": "判断：把融资摊薄到多条产品线，往往每条都做不到足够深；中小团队更该集中资源打穿一款，而不是用数量换安全感。"
        }
      ]
    },
    {
      "id": "in-1047",
      "category": "industry",
      "subcategory": "厂商动态",
      "title": "1047 Games 裁九成从近 200 人缩到 25 人，靠老投资人续命",
      "summary": "《Splitgate》开发商 1047 Games 在多次上线失利后，从近 200 人缩到约 25 人，创始团队称曾认真考虑关停，最终靠原始投资人追加资金避免关闭。工作室宣布放弃服务型模式，转向一次性买断、点对点联机的完整游戏；Empulse 将于 2027 年 3 月免费，早期购买者可获下一作。规模回撤的代价清晰，但「买断＋P2P」也是对服务型成本的反省。",
      "source": "The Pressed Pixel",
      "date": "2026-12-15",
      "url": "https://thepressedpixel.com/gaming/splitgate-studio-1047-games-avoids-closure-shrinks-to-about-25-people",
      "image": "https://thepressedpixel.com/art/splitgate-studio-1047-games-avoids-closure-shrinks-to-about-25-people.jpg",
      "badge": "裁员",
      "badgeType": "business",
      "readTime": "8 分钟",
      "hotScore": 85,
      "tags": [
        "1047 Games",
        "Splitgate",
        "服务型",
        "裁员"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "从近 200 人缩至约 25 人，裁撤约九成",
            "放弃服务型，转向买断＋点对点联机",
            "Empulse 2027 年 3 月免费，早期购买者获下一作"
          ]
        },
        {
          "type": "text",
          "text": "判断：服务型模式的服务器与运营是长期固定成本，玩家规模一旦不达标就难以为继；对小团队，买断制＋P2P 反而是更可控的生存线。"
        }
      ]
    },
    {
      "id": "in-xlgames",
      "category": "industry",
      "subcategory": "厂商动态",
      "title": "XL Games 据报裁至约 30 人，《上古世纪》系列进入极小团队时代",
      "summary": "据韩媒 MTN 报道，开发《上古世纪》系列的 XL Games 计划把团队从约 210 人缩到约 30 人，约 140 人申请自愿退休，其余岗位面临强制裁员。此前一轮自愿计划已把规模从约 300 降到 210。《ArcheAge Chronicles》早期访问约售 12 万份，低于预期。数字为媒体报道而非官方确认，需以后续公告为准。老牌 MMO 厂牌缩成小团队，是内容型产品生命周期压力的极端案例。",
      "source": "PPRGaming",
      "date": "2026-12-16",
      "url": "https://pprgaming.com/news/xl-games-archeage-chronicles-staff-cuts-report",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-in-xlgames.jpg",
      "badge": "裁员",
      "badgeType": "business",
      "readTime": "7 分钟",
      "hotScore": 83,
      "tags": [
        "XL Games",
        "ArcheAge",
        "韩国",
        "裁员"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "据报计划从约 210 人缩至约 30 人",
            "《ArcheAge Chronicles》早期访问约售 12 万份",
            "数字来自韩媒 MTN，非官方确认"
          ]
        },
        {
          "type": "text",
          "text": "判断：老 IP 续作撑不起原有团队规模时，缩编几乎唯一出路；对研发者来说，续作的 asserts 复用与跨平台发行效率，正决定项目能否养活团队。"
        }
      ]
    },
    {
      "id": "in-aoe30",
      "category": "industry",
      "subcategory": "厂商动态",
      "title": "《帝国时代》30 周年前瞻：官方预告图疑暗示华南沿海新文明",
      "summary": "经典 RTS《帝国时代》系列将在 2027 年迎来 30 周年，World's Edge 工作室公布年度回顾与未来更新规划，并确认《帝国时代 2：决定版》2027 年推出全新内容。官方同步公开两张预告图，出现带汉字铭文的方孔铜钱、青铜器皿与东亚沿海城镇，引发玩家对新文明的猜测；官方尚未正式确认名称与内容。经典 IP 借周年节点做内容延展，是维持长线活力的常规手法。",
      "source": "网易",
      "date": "2026-12-16",
      "url": "https://www.163.com/dy/article/LE8V1QLF0526D7OK.html",
      "image": "",
      "badge": "IP 长线",
      "badgeType": "business",
      "readTime": "6 分钟",
      "hotScore": 80,
      "tags": [
        "帝国时代",
        "30周年",
        "World's Edge",
        "新文明"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "《帝国时代》2027 年迎 30 周年，官方公布更新规划",
            "《帝国时代 2：决定版》2027 年推新内容",
            "预告图疑暗示东亚文明，官方未确认"
          ]
        },
        {
          "type": "text",
          "text": "判断：用周年节点回收老玩家、再以新文明制造话题，是经典 IP 的稳健打法；预告图属于期待管理，真正要等正式公告。"
        }
      ]
    },
    {
      "id": "in-fenmiao",
      "category": "industry",
      "subcategory": "新游定档",
      "title": "水彩双人合作《分喵必争》定档 2027 年 2 月：全平台跨进度",
      "summary": "独立工作室 Double Dusk 与 Atari 旗下 Infogrames 宣布，双人合作平台游戏《分喵必争》将于 2027 年 2 月 18 日发售。PC 版由松竹游戏经 Steam 发行，主机版登陆 PS5、Xbox Series X|S、Switch 与 Switch 2，所有平台支持跨平台配对与好友通行证。正式版含逾 40 个关卡、三个章节，试玩版超 500 条评论获「压倒性好评」，愿望单破 7 万。小体量合作玩法靠精准手感与跨平台互通打开市场。",
      "source": "新浪财经",
      "date": "2026-12-16",
      "url": "https://finance.sina.com.cn/roll/2026-12-16/doc-inkeirqq1232455.shtml",
      "image": "",
      "badge": "新游定档",
      "badgeType": "business",
      "readTime": "6 分钟",
      "hotScore": 79,
      "tags": [
        "分喵必争",
        "双人合作",
        "跨平台",
        "独立游戏"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "2027 年 2 月 18 日发售，PC 与主机同步",
            "全平台支持跨平台配对与好友通行证",
            "试玩版愿望单破 7 万、评价压倒性好评"
          ]
        },
        {
          "type": "text",
          "text": "判断：合作小游戏的关键在「失误可即时重试」的低惩罚节奏，加上跨平台互通扩大玩家池；这些设计取舍比画面堆料更决定留存。"
        }
      ]
    },
    {
      "id": "ga-xingtujiahua",
      "category": "games",
      "subcategory": "展会新游",
      "title": "星图游戏嘉年华设《黑神话》《影之刃零》展区，12 月 18—20 日上海开展",
      "summary": "2026 星图游戏嘉年华将于 12 月 18—20 日在上海西岸国际会展中心举办，《黑神话：悟空》展出雕塑与周边并安排 Coser 互动，《影之刃零》开放实机试玩并在 12 月 18、20 日上演主舞台挑战赛，硬核射击《逃离塔科夫》也设试玩。波克展区带来 AI 游戏设计大赛决赛作品与公益游戏。展会把国产动作大作与 AI 创作同台呈现，是观察年末玩家热度的窗口。",
      "source": "腾讯新闻",
      "date": "2026-12-16",
      "url": "https://news.qq.com/rain/a/20261216A089GG00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-ga-xingtujiahua.jpg",
      "badge": "展会",
      "badgeType": "game",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "星图嘉年华",
        "黑神话",
        "影之刃零",
        "上海"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12 月 18—20 日上海西岸举办",
            "《影之刃零》开放试玩并设主舞台挑战赛",
            "波克展区设 AI 游戏设计大赛决赛作品"
          ]
        },
        {
          "type": "text",
          "text": "判断：年末展会密集，试玩反馈成为发行前的低成本验证场；把 Demo 的引导与手感调到可讲清楚核心循环，比堆美术更值得投入。"
        }
      ]
    },
    {
      "id": "ga-fire-emblem",
      "category": "games",
      "subcategory": "版本更新",
      "title": "《火焰纹章：万缕千丝》第二弹 DLC 与 1.2.0 免费更新上线",
      "summary": "12 月 16 日，Switch 2 平台《火焰纹章：万缕千丝》扩展通行证第二弹 DLC 与 Ver.1.2.0 免费更新同步上线。付费部分追加三名神位角色与四套服装；免费更新新增战象兵同伴安娜、UI 优化与冲刺切换，并与手游《火焰纹章：暗影》推出联动头饰。DLC 拆分角色与便利功能同步免费更新，是维持口碑的常规做法。",
      "source": "17173",
      "date": "2026-12-16",
      "url": "https://news.17173.com/content/12162026/093014280.shtml",
      "image": "",
      "badge": "DLC",
      "badgeType": "game",
      "readTime": "5 分钟",
      "hotScore": 78,
      "tags": [
        "火焰纹章",
        "DLC",
        "Switch2",
        "更新"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "第二弹 DLC 追加三名神位角色与四套服装",
            "1.2.0 免费更新新增战象兵安娜与 UI 优化",
            "与手游《火焰纹章：暗影》联动头饰"
          ]
        },
        {
          "type": "text",
          "text": "判断：把便利性与联动内容放进免费更新、把角色与外观放进付费 DLC，是长线运营里较容易被接受的分成方式。"
        }
      ]
    },
    {
      "id": "ga-nextweek",
      "category": "games",
      "subcategory": "发售日历",
      "title": "下周玩什么：《幻兽帕鲁》1.1 免费更新与《仁王 3》第二弹 DLC 领衔",
      "summary": "12 月 15 日当周，多款作品迎来更新：《幻兽帕鲁》1.1 免费更新「并肩同行」允许招募其他塔主作为伙伴，《仁王 3》第二弹 DLC 发售，《白银之城》公测后持续发酵，Epic 喜加一与《复仇者联盟 5》上映同周。周度更新密集，说明年末档期已成为厂商清库存与拉活跃的固定窗口。",
      "source": "腾讯新闻",
      "date": "2026-12-13",
      "url": "https://news.qq.com/rain/a/20261213A0CEZ700",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-ga-nextweek.jpg",
      "badge": "更新",
      "badgeType": "game",
      "readTime": "5 分钟",
      "hotScore": 79,
      "tags": [
        "幻兽帕鲁",
        "仁王3",
        "DLC",
        "日历"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "《幻兽帕鲁》1.1 免费更新支持招募其他塔主",
            "《仁王 3》第二弹 DLC 发售",
            "Epic 喜加一与《复仇者联盟 5》同周"
          ]
        },
        {
          "type": "text",
          "text": "判断：年末档期既是发行冲刺，也是免费更新拉回玩家的关键节点；对开发团队，更新的稳定性比新增内容的数量更能保住口碑。"
        }
      ]
    },
    {
      "id": "ga-sword3",
      "category": "games",
      "subcategory": "版本更新",
      "title": "《剑侠世界 3》五周年资料片上线：1v1v1v1 巅峰战场弱化外部变量",
      "summary": "12 月 16 日，《剑侠世界 3》五周年资料片「剑问巅峰」全平台上线，年度限定超级大服同步开启。核心玩法「巅峰战场」采用赛季制 1v1v1v1 自由混战，取消队友与五行克制、弱化坐骑与官职压制，场内随机刷新增益且参战者匿名，让胜负更依赖个人操作。老 MMO 用小体量竞技玩法做版本抓手，是控制制作成本的同时保留活跃度的做法。",
      "source": "17173",
      "date": "2026-12-16",
      "url": "https://news.17173.com/content/12142026/215933441.shtml",
      "image": "",
      "badge": "资料片",
      "badgeType": "game",
      "readTime": "5 分钟",
      "hotScore": 77,
      "tags": [
        "剑侠世界3",
        "MMO",
        "竞技",
        "版本"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "五周年资料片「剑问巅峰」全平台上线",
            "巅峰战场采用匿名 1v1v1v1、弱化数值压制",
            "随机增益增加对局变量"
          ]
        },
        {
          "type": "text",
          "text": "判断：把竞技场做成「去数值化」的公平实验，能重新激活老玩家的操作乐趣；小改动撬动活跃度，往往比大扩展更划算。"
        }
      ]
    },
    {
      "id": "ga-yearend",
      "category": "games",
      "subcategory": "行业盘点",
      "title": "年末新游密集上线：生活模拟成 12 月竞争焦点",
      "summary": "据游戏陀螺与 GameLook 统计，2026 年 12 月至少 27—35 款新游上线或测试，12 月 10、14、17、24 日形成多个节点。米哈游《星布谷地》与网易《星绘友晴天》同追生活模拟品类，预约量均逼近或超过千万；《异人之下》定档 12 月 17 日，《三国志：王道天下》定档 12 月 24 日。品类集中与档期扎堆，反映厂商对寒假与春节流量窗口的争夺。",
      "source": "虎扑",
      "date": "2026-12-16",
      "url": "https://voice.hupu.com/bbs/644037435",
      "image": "",
      "badge": "盘点",
      "badgeType": "game",
      "readTime": "6 分钟",
      "hotScore": 81,
      "tags": [
        "新游",
        "生活模拟",
        "档期",
        "米哈游"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12 月约 27—35 款新游上线或测试",
            "生活模拟成竞争焦点，头部厂商同档期对撞",
            "档期集中在寒假与春节前窗口"
          ]
        },
        {
          "type": "text",
          "text": "判断：同品类扎堆意味着买量成本上升与差异化压力变大；对用户来说选择更多，对团队来说「慢节奏强社交」能否做出留存仍是未知数。"
        }
      ]
    },
    {
      "id": "ga-12new",
      "category": "games",
      "subcategory": "行业盘点",
      "title": "12 月新游盘点：重制、RTS 与免费正式版集中收官",
      "summary": "年末新游盘点显示，海外产品以重制与经典回归为主：《战锤 40K：战争黎明 4》回归基地建设与大规模军团作战，《雷曼：传奇》《神偷：暗黑计划》重制版与《异度神剑 3》Switch 2 版同期推出。国内厂商则集中在上旬到中旬抢档。重制与经典 IP 密集出现，说明发行端更倾向用已知 IP 降低年末获客风险。",
      "source": "今日头条",
      "date": "2026-12-16",
      "url": "https://www.toutiao.com/a7719027310766146083",
      "image": "",
      "badge": "盘点",
      "badgeType": "game",
      "readTime": "6 分钟",
      "hotScore": 80,
      "tags": [
        "新游",
        "重制",
        "RTS",
        "年末"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "《战争黎明 4》回归大规模 RTS 玩法",
            "多款经典重制版与 Switch 2 移植同期推出",
            "国内新品集中上旬至中旬"
          ]
        },
        {
          "type": "text",
          "text": "判断：年末用已知 IP 降低获客风险是理性选择，但也抬高了对重制品质的期待；重做画面容易，重做手感与关卡节奏难。"
        }
      ]
    },
    {
      "id": "en-talos",
      "category": "engine",
      "subcategory": "AI 引擎",
      "title": "Talos 用 Rust 做「给 AI 智能体的引擎」：确定性模拟＋亚秒启动",
      "summary": "游戏开发者 Sean Pinnock 12 月 16 日公布 Talos Engine，用 Rust 编写、专为 AI 驱动开发设计，目前邀请制内测、暂时免费，计划 2027 年 3 月对超额使用收取每人每月 150 美元。引擎采用确定性模拟，同一构建与输入可复现结果，方便智能体重放 bug 并验证修复；缓存可用时编译并启动编辑器不到 1 秒，支持无头运行让多个代理并行测试。作者称接入的 AI 代理完成任务快 2—3 倍、token 用量减半，但未披露测试条件。",
      "source": "Yomimono（引 Automaton）",
      "date": "2026-12-16",
      "url": "http://yomimono.id/sean-pinnock-announces-talos-engine-built-for-ai-agents",
      "image": "https://api.yomimono.id/public/card/r_5f2bc5ff94bd07a9851b9be3.webp?size=wide&v=1797420360000",
      "badge": "AI 引擎",
      "badgeType": "engine",
      "readTime": "8 分钟",
      "hotScore": 90,
      "tags": [
        "Talos",
        "Rust",
        "AI 智能体",
        "确定性"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Rust 编写，专为 AI 驱动开发设计",
            "确定性模拟可复现 bug，缓存下亚秒启动、支持无头并行",
            "作者称快 2—3 倍、token 减半，测试条件未披露"
          ]
        },
        {
          "type": "text",
          "text": "判断：把「可复现＋可并行」做成引擎一等公民，正击中智能体调试的痛点；2—3 倍的说法仍需独立验证，但方向值得留意。"
        }
      ]
    },
    {
      "id": "en-kaiju",
      "category": "engine",
      "subcategory": "开源引擎",
      "title": "Kaiju 引擎把 MCP 与 Lua 自动化塞进编辑器，走 AI 辅助路线",
      "summary": "Kaiju 是用 Go 与 Vulkan 编写的开源 2D/3D 游戏引擎，约 4.8K 星，最近更新在 12 月 15—16 日。作者称过去十年手工编写、如今用 AI 加速开发，目标是给美术控制权、给开发者 AI 加速。引擎内置 MCP 服务器与 Lua 自动化，提供面向艺术家的可视化工具，并通过 Go 的单二进制交付实现零运行时依赖。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/KaijuEngine/kaiju",
      "image": "https://opengraph.githubassets.com/1/KaijuEngine/kaiju",
      "badge": "开源引擎",
      "badgeType": "engine",
      "readTime": "6 分钟",
      "hotScore": 85,
      "tags": [
        "Kaiju",
        "Go",
        "Vulkan",
        "MCP"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Go＋Vulkan 编写的开源 2D/3D 引擎，约 4.8K 星",
            "内置 MCP 服务器与 Lua 自动化",
            "单二进制交付，零运行时依赖"
          ]
        },
        {
          "type": "text",
          "text": "判断：把 MCP 直接内置到引擎里，说明「让代理操作编辑器」正从插件变成基础能力；工具链的可编程性会成为下一代引擎的标配。"
        }
      ]
    },
    {
      "id": "en-unity-beta",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 7 首个 beta（7000.0.0b1）推进：36 条发行说明修复批次上路",
      "summary": "Unity Releases 显示，Unity 7 beta 分支 7000.0.0b1 于 12 月 14 日发布，包含 36 条发行说明，集中在 2D Renderer、Tilemap、动画与 Android 可访问性等修复。页面同时给出升级风险评分，提醒 beta 分支的已知问题与破坏性改动。Unity 6.7 作为世代最后一版提供两年常规修复，6.7 与 7 之间可通过 Project Auditor 提前排查兼容问题。",
      "source": "Unity Releases",
      "date": "2026-12-14",
      "url": "https://unityreleases.com/releases/7000.0.0b1?lanes=fix",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "badge": "引擎版本",
      "badgeType": "engine",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "Unity7",
        "beta",
        "发行说明",
        "升级"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "7000.0.0b1 于 12 月 14 日发布，含 36 条发行说明",
            "修复集中在 2D Renderer、Tilemap、动画与 Android ANR",
            "Unity 6.7 提供两年常规修复，建议用 Project Auditor 排查"
          ]
        },
        {
          "type": "text",
          "text": "判断：beta 版本适合提前摸清破坏性改动，但不宜直接上生产；用官方审计工具先扫依赖，比临近升级再救火省事得多。"
        }
      ]
    },
    {
      "id": "en-unity67",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 6.7 LTS 的 URP 实时反弹光照：免烘焙换来的自由度与代价",
      "summary": "Unity 6.7 LTS 把 Surface Cache GI 带进 URP，可在不烘焙光照贴图与 UV 的情况下直接计算实时漫反射反弹，适合程序化关卡、可破坏环境与昼夜循环；同时把 DLSS、FSR、MetalFX 收进同一套升采样接口。官方也提示，静态场景用烘焙光照贴图仍更省，神经纹理压缩需按目标硬件实测，示例场景不代表所有美术风格的开销。",
      "source": "次世代模型库",
      "date": "2026-12-15",
      "url": "https://www.nextmodel.cn/knowledges/unity-news/33078",
      "image": "https://www.nextmodel.cn/wp-content/uploads/2026/12/6b19a69fe6a63.gif",
      "badge": "6.7 LTS",
      "badgeType": "engine",
      "readTime": "7 分钟",
      "hotScore": 83,
      "tags": [
        "Unity",
        "URP",
        "GI",
        "升采样"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Surface Cache GI 免烘焙光照贴图即可算实时反弹",
            "DLSS/FSR/MetalFX 收进统一升采样接口",
            "静态场景烘焙仍更省，纹理压缩需按硬件实测"
          ]
        },
        {
          "type": "text",
          "text": "判断：实时反弹把动态场景的光照门槛降下来，但「免费」的性能承诺并不存在；按目标硬件跑一遍预算，再决定用不用。"
        }
      ]
    },
    {
      "id": "en-flax",
      "category": "engine",
      "subcategory": "开源引擎",
      "title": "Flax 引擎持续打磨：C# 脚本与跨平台管线成差异化标签",
      "summary": "开源引擎 Flax 的仓库持续更新，主打 C# 脚本、可视化编辑与跨平台发布管线，作为 Unity 之外 C# 技术栈的开源选择之一。相较大型商业引擎，Flax 的代码可读性更适合想深入引擎内部的学习者；其编辑器与运行时同样开源，便于按需定制渲染与资源流程。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/FlaxEngine/FlaxEngine",
      "image": "https://opengraph.githubassets.com/1/FlaxEngine/FlaxEngine",
      "badge": "开源引擎",
      "badgeType": "engine",
      "readTime": "6 分钟",
      "hotScore": 80,
      "tags": [
        "Flax",
        "C#",
        "开源",
        "跨平台"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Flax 仓库持续更新，主打 C# 脚本",
            "可视化编辑＋跨平台发布管线",
            "编辑器与运行时开源，便于定制"
          ]
        },
        {
          "type": "text",
          "text": "判断：对已熟悉 C# 的团队，Flax 提供了读源码学引擎的低成本路径；选型时仍要看目标平台支持与社区规模。"
        }
      ]
    },
    {
      "id": "en-bevy",
      "category": "engine",
      "subcategory": "开源引擎",
      "title": "Bevy 用 ECS 与 Rust 类型系统做「可组合」引擎，生态条目超 500",
      "summary": "Rust 游戏引擎 Bevy 的仓库持续活跃，采用 ECS 架构与模块化插件系统，强调类型安全与可组合性。此前社区统计其生态条目已超 500、贡献者逾 1500。官方编辑器仍在推进中，但核心渲染、动画与输入系统已足够支撑原型与部分商业项目。对想学数据驱动架构的开发者，Bevy 的 ECS 实现是很好的阅读范本。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/bevyengine/bevy",
      "image": "https://opengraph.githubassets.com/1/bevyengine/bevy",
      "badge": "开源引擎",
      "badgeType": "engine",
      "readTime": "6 分钟",
      "hotScore": 80,
      "tags": [
        "Bevy",
        "Rust",
        "ECS",
        "架构"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Rust＋ECS 架构，模块化插件系统",
            "社区统计生态条目超 500、贡献者逾 1500",
            "官方编辑器仍在推进"
          ]
        },
        {
          "type": "text",
          "text": "判断：想理解 ECS 与数据驱动设计，读 Bevy 的系统调度比看文档更快；引擎选型则仍需权衡生态成熟度与团队语言栈。"
        }
      ]
    },
    {
      "id": "os-horizon",
      "category": "opensource",
      "subcategory": "开源项目",
      "title": "horizon 用 Rust 重写《我的世界》26.3：客户端性能与代码可读性并重",
      "summary": "GitHub 项目 horizon-rust/horizon 用 Rust 重写 Minecraft Java 版 26.3，约 1.4 万星，近期仍在高频更新。项目目标是在保持玩法一致的前提下提升客户端性能，并借助 Rust 的所有权和类型系统降低并发与内存错误。对学习者而言，这是一个把大型游戏逻辑迁移到安全语言的活体案例。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/horizon-rust/horizon",
      "image": "https://opengraph.githubassets.com/1/horizon-rust/horizon",
      "badge": "开源项目",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "Rust",
        "Minecraft",
        "重写",
        "性能"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "用 Rust 重写 Minecraft Java 26.3",
            "约 1.4 万星，近期高频更新",
            "目标为提升性能并保证玩法一致"
          ]
        },
        {
          "type": "text",
          "text": "判断：大型存量项目用新语言重写，难点不在语法而在行为等价；这类项目最有价值的产物，往往是一整套回归验证方法。"
        }
      ]
    },
    {
      "id": "os-gameanything",
      "category": "opensource",
      "subcategory": "开源项目",
      "title": "HKUDS/Game-Anything：让模型「边玩边学」的通用游戏智能体框架",
      "summary": "GitHub 项目 HKUDS/Game-Anything 近 7 天新增约 4000 星，主打「玩游戏、学万物」的通用游戏智能体框架。项目把游戏当作学习环境，让智能体在交互中积累可迁移能力，面向研究者和开发者提供训练与评测入口。把游戏作为通用智能的训练场，正成为 AI 与游戏交叉领域的热门方向。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/HKUDS/Game-Anything",
      "image": "https://opengraph.githubassets.com/1/HKUDS/Game-Anything",
      "badge": "开源项目",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "智能体",
        "游戏AI",
        "通用能力",
        "研究"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "近 7 天新增约 4000 星",
            "让智能体在游戏交互中学习可迁移能力",
            "面向研究与开发提供训练评测入口"
          ]
        },
        {
          "type": "text",
          "text": "判断：把游戏当通用智能训练场，好处是反馈快、状态可控；能否迁移到真实任务，仍是检验这类框架价值的关键。"
        }
      ]
    },
    {
      "id": "os-nb3pixel",
      "category": "opensource",
      "subcategory": "开源项目",
      "title": "Nano Banana 3 像素角色技能：12 种工作室风格＋CC0 骨骼模板",
      "summary": "GitHub 项目 cayden970207/nb3-pixel-character-craft 把 Nano Banana 3 做成像素角色生成技能，提供 12 种工作室风格起点、100% CC0 的二骨骼 IK 模板，支持八向等距与四向俯视，并附无损网格提取与自动镜像拼图。对独立开发者，把「能生成图」推进到「能直接进项目」，正是 AI 素材工具落地的分水岭。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/cayden970207/nb3-pixel-character-craft",
      "image": "https://opengraph.githubassets.com/1/cayden970207/nb3-pixel-character-craft",
      "badge": "开源项目",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 82,
      "tags": [
        "像素美术",
        "AI素材",
        "CC0",
        "角色"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12 种工作室风格起点，附 CC0 二骨骼模板",
            "支持八向等距与四向俯视",
            "含无损网格提取与自动镜像拼图"
          ]
        },
        {
          "type": "text",
          "text": "判断：AI 素材工具的价值不在单张图多漂亮，而在能否产出可复用、可对齐规范的资产；CC0 与骨骼对齐正是这一步。"
        }
      ]
    },
    {
      "id": "os-claudegamestudio",
      "category": "opensource",
      "subcategory": "开源项目",
      "title": "Claude-Code-Game-Studios：49 个智能体＋75 项技能模拟真实工作室层级",
      "summary": "GitHub 项目 Donchitos/Claude-Code-Game-Studios 把 Claude Code 变成完整游戏开发工作室，内置 49 个 AI 智能体、75 项工作流技能与一套模仿真实工作室层级的协作系统，约 4.3 万星。项目关注的是「多个代理如何分工、评审与交付」，而不只是单条生成提示。",
      "source": "GitHub",
      "date": "2026-12-16",
      "url": "https://github.com/Donchitos/Claude-Code-Game-Studios",
      "image": "https://opengraph.githubassets.com/1/Donchitos/Claude-Code-Game-Studios",
      "badge": "开源项目",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 85,
      "tags": [
        "Claude Code",
        "多智能体",
        "工作流",
        "开源"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "内置 49 个智能体与 75 项工作流技能",
            "模仿真实工作室层级的协作系统",
            "约 4.3 万星，关注分工与交付"
          ]
        },
        {
          "type": "text",
          "text": "判断：多代理协作的难点在评审与交接，而非生成速度；把工作室层级写进提示词与流程，是可复用的组织经验。"
        }
      ]
    },
    {
      "id": "os-waveworks",
      "category": "opensource",
      "subcategory": "开源项目",
      "title": "NVIDIA WaveWorks 2.2 以 MIT 开源：加入 CPU 风浪与水面回读",
      "summary": "NVIDIA 把 WaveWorks 2.2 以 MIT 协议开源，包含模拟库与示例工程。更新现代化了构建流程，新增 CPU 侧风浪后端、用于浮力与玩法的水面回读，以及刷新后的局部波浪模拟；示例提供 D3D12 与 Vulkan 可执行程序。对做水面效果的团队，这是一份可直接读、可商用改造的参考实现。",
      "source": "NVIDIA 开发者博客",
      "date": "2026-12-16",
      "url": "https://github.com/NVIDIA-RTX/WaveWorks",
      "image": "https://opengraph.githubassets.com/1/NVIDIA-RTX/WaveWorks",
      "badge": "开源项目",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "NVIDIA",
        "水面模拟",
        "MIT",
        "D3D12"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "WaveWorks 2.2 以 MIT 开源，含模拟库与示例",
            "新增 CPU 风浪后端与水面回读",
            "示例提供 D3D12 与 Vulkan 版本"
          ]
        },
        {
          "type": "text",
          "text": "判断：官方把成熟的水面模拟开源，省掉的是从零调参的时间；接回浮力与玩法需要的水面回读，正说明效果要服务于交互。"
        }
      ]
    },
    {
      "id": "os-ochrebound",
      "category": "opensource",
      "subcategory": "开源项目",
      "title": "Ochrebound 公开 Unity WebGL 性能实战：从 30KB/s 堆增长到零增长",
      "summary": "独立开发者 Ibrahim Sultan 公开其二点五维探索游戏 Ochrebound 的 Unity 6 URP＋WebGL 工程（MIT 代码、美术另授权），并写下完整性能复盘：用可组合的 RenderHolds 取代争抢 Renderer.enabled，把阴影覆盖降到屏幕分辨率使四道模糊 pass 从 1.147ms 降到 0.298ms，并定位到启动期 sprite.vertices 读取造成的 30KB/s 堆增长，改为复用缓冲后实现零增长。",
      "source": "GitHub",
      "date": "2026-12-13",
      "url": "https://github.com/xIBBAx/ochrebound",
      "image": "https://opengraph.githubassets.com/1/xIBBAx/ochrebound",
      "badge": "开源项目",
      "badgeType": "ai",
      "readTime": "7 分钟",
      "hotScore": 86,
      "tags": [
        "Unity",
        "WebGL",
        "性能优化",
        "开源"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "RenderHolds 解决多系统争抢 Renderer.enabled",
            "阴影降至屏幕分辨率，四道模糊 pass 提速约 74%",
            "复用顶点缓冲，WebGL 堆从 30KB/s 降到零增长"
          ]
        },
        {
          "type": "text",
          "text": "判断：这份复盘最值钱的不是结论数字，而是用计时查询与独占标记定位瓶颈的方法；性能问题先测量，再动手。"
        }
      ]
    },
    {
      "id": "tu-nvidia",
      "category": "tutorials",
      "subcategory": "图形渲染",
      "title": "DirectX SM6.10 把神经网络搬进 HLSL：线性代数 API 正式可用",
      "summary": "NVIDIA 开发者博客梳理三项面向游戏开发者的更新：DirectX Agility SDK 1.621 让 Shader Model 6.10 的 DirectX Linear Algebra 正式可用，可在 HLSL 着色器里硬件加速向量—矩阵与矩阵—矩阵运算；RTX Neural Texture Compression 扩展出跨平台的 LinAlg 路径；WaveWorks 2.2 开源。示例里，Traverse Research 用该 API 在着色器中直接评估神经辐射缓存。",
      "source": "NVIDIA 开发者博客",
      "date": "2026-12-16",
      "url": "https://developer.nvidia.com/blog/whats-new-for-game-developers-directx-shader-model-6-10-and-rtx-mega-geometry",
      "image": "https://developer-blogs.nvidia.com/wp-content/uploads/2026/12/game-dev-dec-2026-gears-featured.webp",
      "badge": "图形渲染",
      "badgeType": "engine",
      "readTime": "8 分钟",
      "hotScore": 88,
      "tags": [
        "DirectX",
        "SM6.10",
        "神经渲染",
        "HLSL"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "SM6.10 的 LinAlg 在 HLSL 中硬件加速矩阵运算",
            "神经纹理压缩新增跨平台 LinAlg 路径",
            "示例用着色器评估神经辐射缓存"
          ]
        },
        {
          "type": "text",
          "text": "判断：神经网络从「离线烘焙」走向「着色器内实时评估」，给动态材质与光照打开新空间；先看硬件覆盖再决定是否引入。"
        }
      ]
    },
    {
      "id": "tu-proceduralriver",
      "category": "tutorials",
      "subcategory": "图形实战",
      "title": "实时模拟河流的完整复盘：0.10ms 模拟、渲染从 3.65ms 压到 0.94ms",
      "summary": "Procedural Pixels 一篇实战文章拆解实时河流模拟：在 GTX 1650 上，压力求解＋平流＋高度输运三步共 0.10ms，400×400 分辨率约 0.17ms；渲染侧通过跳过干区四边形、提前 clip 不可见像素、把 32 道小浪烘成法线贴图、把模拟法线移到顶点着色器、改用 Blinn-Phong，把每帧 3.65ms 降到 0.94ms。文章给出具体 shader 片段与取舍理由。",
      "source": "Procedural Pixels",
      "date": "2026-12-15",
      "url": "https://www.proceduralpixels.com/blog/making-a-realtime-simulated-river",
      "image": "",
      "badge": "图形实战",
      "badgeType": "engine",
      "readTime": "9 分钟",
      "hotScore": 85,
      "tags": [
        "水体渲染",
        "GPU",
        "Nsight",
        "优化"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "三步模拟在 GTX 1650 上约 0.10ms",
            "跳过干区、提前 clip、烘焙波浪法线",
            "渲染从 3.65ms 降到 0.94ms"
          ]
        },
        {
          "type": "text",
          "text": "判断：水体这类「能铺满屏幕」的效果，优化顺序应是先砍无效像素、再降采样成本；把测量数据写进文章，比只贴效果图更有价值。"
        }
      ]
    },
    {
      "id": "tu-kdab",
      "category": "tutorials",
      "subcategory": "图形管线",
      "title": "KDAB 混合光栅＋光追示例：G-Buffer 负责可见性，光追只算阴影",
      "summary": "KDAB 文档给出一个 Vulkan 混合渲染示例：光栅化填充含深度、法线与颜色的 G-Buffer，用顺序无关透明（OIT）片元链表处理 alpha 混合；光追则从 G-Buffer 深度重建世界坐标发射阴影射线。示例涵盖计算着色器更新粒子、加速结构重建、多通道合成，并列明所需 Vulkan 1.2 与扩展。对想理解现代游戏混合管线的开发者，这是一份可读的骨架代码。",
      "source": "KDAB Docs",
      "date": "2026-12-14",
      "url": "https://docs.kdab.com/kdgpu/unstable/hybrid_raster_rt.html",
      "image": "",
      "badge": "图形管线",
      "badgeType": "engine",
      "readTime": "8 分钟",
      "hotScore": 82,
      "tags": [
        "Vulkan",
        "光追",
        "G-Buffer",
        "OIT"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "光栅负责可见性，光追只做阴影射线",
            "OIT 片元链表处理 alpha 混合",
            "含加速结构重建与多通道合成"
          ]
        },
        {
          "type": "text",
          "text": "判断：把昂贵的光追限制在阴影等单项贡献上，是性能与画质的现实平衡点；先看清 G-Buffer 提供了什么，再决定光追介入哪一步。"
        }
      ]
    },
    {
      "id": "tu-ochre",
      "category": "tutorials",
      "subcategory": "性能优化",
      "title": "WebGL 性能排查实战：用计时查询与二分标记抓住隐藏的堆分配",
      "summary": "GameDev.net 上 Ochrebound 作者复盘一次完整的线上性能排查：用 EXT_disjoint_timer_query_webgl2 逐次查询发现阴影覆盖与两道模糊在 4K 画布上跑了 1.147ms，改到屏幕分辨率后降到 0.298ms；又在 120 秒生产行走中发现 24—35KB/s 的堆增长，靠脚本二分开关（关闭 GC 标记）抓到启动期 sprite.vertices 与 sprite.uv 各分配新数组的问题，改为复用缓冲后归零。",
      "source": "GameDev.net",
      "date": "2026-12-13",
      "url": "https://gamedev.net/blogs/entry/2298836-ochrebound-dec-13-engineering-pass-renderholds-screen-res-shadows-and-0-bs-webgl-heap-growth",
      "image": "",
      "badge": "性能优化",
      "badgeType": "engine",
      "readTime": "9 分钟",
      "hotScore": 84,
      "tags": [
        "WebGL",
        "性能",
        "计时查询",
        "内存泄漏"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "逐 draw 计时查询定位阴影与模糊开销",
            "脚本二分＋Profiler 追踪定位堆分配源",
            "复用顶点缓冲后实现零增长、零 GC"
          ]
        },
        {
          "type": "text",
          "text": "判断：当问题藏在「每帧一点点」里，二分关掉可疑系统比凭直觉改代码快得多；把测量脚本留在工程里，下次能直接复用。"
        }
      ]
    },
    {
      "id": "tu-catlike",
      "category": "tutorials",
      "subcategory": "常青教程",
      "title": "Catlike Coding：从零搭建渲染管线，理解每一行为什么存在",
      "summary": "Catlike Coding 的 Unity 教程系列长期维护，从可编程渲染管线、光照到着色器逐章展开，强调「先讲清原理再给代码」。作为常青学习资源，它适合想绕过「只会调参数」阶段的开发者：每一章都解释背后的数学与渲染流程，而不是只给可复制的片段。",
      "source": "Catlike Coding",
      "date": "2026-12-16",
      "url": "https://catlikecoding.com/unity/tutorials/",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-tu-catlike.jpg",
      "badge": "常青教程",
      "badgeType": "engine",
      "readTime": "8 分钟",
      "hotScore": 80,
      "tags": [
        "Unity",
        "渲染管线",
        "教程",
        "Shader"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "长期维护的 Unity 渲染与着色器教程",
            "从原理讲到实现，强调理解而非复制",
            "覆盖可编程渲染管线与光照"
          ]
        },
        {
          "type": "text",
          "text": "判断：教程的价值在「讲清为什么」，把管线结构弄明白后，换引擎也能迁移；遇到只贴代码不讲原理的内容，要警惕学完仍不会调。"
        }
      ]
    },
    {
      "id": "tu-redblob",
      "category": "tutorials",
      "subcategory": "常青教程",
      "title": "Red Blob Games：把寻路与网格算法做成可交互的直观图解",
      "summary": "Red Blob Games 长期提供寻路、网格与地图生成等算法的可交互教程，读者可以拖动参数直观看清 A*、地形代价与六边形网格的行为。这类可视化教程适合把「背公式」变成「建立直觉」，尤其适合做策略游戏与程序化地图的开发者。",
      "source": "Red Blob Games",
      "date": "2026-12-16",
      "url": "https://www.redblobgames.com/",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-tu-redblob.jpg",
      "badge": "常青教程",
      "badgeType": "engine",
      "readTime": "7 分钟",
      "hotScore": 79,
      "tags": [
        "寻路",
        "网格",
        "算法",
        "可视化"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "A*、网格与地图生成的可交互教程",
            "可拖动参数观察算法行为",
            "覆盖六边形网格与地形代价"
          ]
        },
        {
          "type": "text",
          "text": "判断：算法教程的最高形态是让人「看见」过程；把寻路代价函数调一调就能直观理解设计取舍，比读伪代码有效得多。"
        }
      ]
    },
    {
      "id": "ai-tiangong",
      "category": "ai",
      "subcategory": "AI 游戏工具",
      "title": "腾讯天工引擎：让创作「跟着模型进化」，把开发从生成转向迭代",
      "summary": "腾讯游戏日报探访造化工坊团队，其天工引擎从设计之初就考虑了多基座模型接入与迭代：开发者可按需选择模型和 AI 编程工具，并让 AI 参与引擎自身开发、保留游戏资产与过程，方便后续模型理解接手。文章展示了用 GPT-6.3 配合天工引擎制作的机甲射击演示，角色结构、星际港口与峡谷场景颇具质感，可切换视角、改装机体并打 Boss 部位。团队判断游戏开发将走向大规模智能体协作，一款游戏上线前基座模型可能已换代。",
      "source": "腾讯新闻",
      "date": "2026-12-16",
      "url": "https://news.qq.com/rain/a/20261216A0DOIO00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-ai-tiangong.jpg",
      "badge": "AI 引擎",
      "badgeType": "ai",
      "readTime": "9 分钟",
      "hotScore": 92,
      "tags": [
        "腾讯",
        "天工引擎",
        "GPT-6.3",
        "智能体"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "天工引擎支持多基座模型接入与迭代",
            "AI 参与引擎开发并保留资产与过程",
            "演示用 GPT-6.3 做出机甲射击实机片段"
          ]
        },
        {
          "type": "text",
          "text": "判断：「伴随模型进化」是比一次性生成更现实的路线——把资产与过程沉淀成可交接的工程状态，才能真正吃到模型升级的红利。"
        }
      ]
    },
    {
      "id": "ai-fable-next",
      "category": "ai",
      "subcategory": "大模型动态",
      "title": "Anthropic 灰度 Fable Next：社区称可「一键生成」3D 游戏，官方尚未发布",
      "summary": "据华尔街见闻与社区反馈，Anthropic 已把大量用户的 Fable 5.2 切换到暂称「Fable Next」的新路由，为迄今最大规模灰度；有测试者称用少量周额度构建出可交互的 Three.js 场景，更流传「一键生成 3D 游戏与宣传片」案例。社区用「推理强度返回 25」判断是否命中新路由。需要注意，这些信息多来自早期测试反馈，官方尚未正式发布与给出完整能力说明，不宜当作定论。",
      "source": "新浪财经",
      "date": "2026-12-16",
      "url": "https://cj.sina.com.cn/articles/view/9028722496/21a275f4007201ds3m",
      "image": "",
      "badge": "大模型",
      "badgeType": "ai",
      "readTime": "7 分钟",
      "hotScore": 87,
      "tags": [
        "Anthropic",
        "Fable Next",
        "灰度测试",
        "3D生成"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "大量用户被切到新路由，为迄今最大规模灰度",
            "社区称可用少量额度构建交互式 Three.js 场景",
            "官方尚未发布完整能力说明"
          ]
        },
        {
          "type": "text",
          "text": "判断：灰度反馈只说明方向，不代表稳定可用；把「一键生成」当营销话术看，真正要看的是开放后的成本、稳定性与可复现性。"
        }
      ]
    },
    {
      "id": "ai-designarena",
      "category": "ai",
      "subcategory": "AI 评测",
      "title": "Design Arena 上线「让模型用 Godot 做游戏」榜：GPT-6 Astra 暂列第一",
      "summary": "LLMBenchmark.ai 的 Design Arena 收录了 39 个模型在「用 Godot 引擎做游戏」任务上的 Elo 评分：截至 12 月 16 日，OpenAI GPT-6 Astra 以 1309 分领先，Anthropic Claude Fable 5.1 以 1292 分紧随其后。榜单做法是让同一提示生成两款 Godot 游戏，由用户投票选更好者。这类以「实际做出可玩游戏」为标准的评测，比单纯问答排名更贴近游戏开发场景。",
      "source": "LLMBenchmark.ai",
      "date": "2026-12-16",
      "url": "https://llmbenchmark.ai/benchmarks/design-arena-agents-godot",
      "image": "https://llmbenchmark.ai/og/benchmarks/design-arena-agents-godot.png",
      "badge": "AI 评测",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 82,
      "tags": [
        "Godot",
        "模型评测",
        "Elo",
        "游戏生成"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "39 个模型参与 Godot 游戏生成评测",
            "GPT-6 Astra 1309 分居首，Claude Fable 5.1 1292 分",
            "以用户投票的 Elo 排名"
          ]
        },
        {
          "type": "text",
          "text": "判断：让模型交付「能玩的东西」再排名，比答对几道题更能反映工程代理能力；但榜单分值受样本与提示影响，选工具仍要看自己的实际任务。"
        }
      ]
    },
    {
      "id": "ai-roblox-build",
      "category": "ai",
      "subcategory": "AI 游戏工具",
      "title": "Roblox Build 在美国向 9 岁以上用户分批开放：多智能体把提示变成可玩体验",
      "summary": "据 RBLX News 12 月 16 日汇总，Roblox 开始在美国向符合条件的 9 岁以上用户分批开放 Build——基于多智能体架构的移动端游戏创作工具，玩家用文字提示即可生成、试玩并发布 2D/3D 体验。同期 Roblox 日活达 1.38 亿、三年增长 102%，11 月保持全球最赚钱手游；Studio 也新增可视化音频调试、OBJ 导出测试等工具。把创作门槛压到「一句话」，平台正从玩家社区转向创作者平台。",
      "source": "RBLX News",
      "date": "2026-12-16",
      "url": "https://rblx.news/daily/roblox-news-12-16-2026-2ade",
      "image": "https://rblx.news/images/ThumbnailHomepage.jpg",
      "badge": "AI 创作",
      "badgeType": "ai",
      "readTime": "7 分钟",
      "hotScore": 88,
      "tags": [
        "Roblox",
        "Build",
        "多智能体",
        "UGC"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Build 在美国向 9 岁以上用户分批开放",
            "多智能体架构支持提示生成、试玩与发布",
            "同期日活 1.38 亿，三年增长 102%"
          ]
        },
        {
          "type": "text",
          "text": "判断：当创作门槛降到一句话，稀缺的不再是「做出来」而是「做得有人玩」；理解玩法与分发，比会写提示更决定作品命运。"
        }
      ]
    },
    {
      "id": "ai-senseworld",
      "category": "ai",
      "subcategory": "世界模型",
      "title": "Doubao-Seed-World 1.0 世界模型邀测：实时生成音画同步的可交互世界",
      "summary": "火山引擎模型发布公告显示，Doubao-Seed-World-1.0-preview 是新一代实时交互世界模型，基于对时空关系与物理规律的理解，实时生成高真实感、音画同步的动态世界，支持键鼠操作、自然语言指令与拖拽轨迹控制，实现可控制的世界状态更改。当前为邀测，需联系客户经理申请权限。世界模型正在从「生成视频」走向「可操作环境」。",
      "source": "火山引擎",
      "date": "2026-12-16",
      "url": "https://www.volcengine.com/docs/82379/1159178?lang=zh",
      "image": "",
      "badge": "世界模型",
      "badgeType": "ai",
      "readTime": "7 分钟",
      "hotScore": 84,
      "tags": [
        "火山引擎",
        "世界模型",
        "实时交互",
        "邀测"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Seed-World 1.0 邀测发布，实时生成音画同步世界",
            "支持键鼠、自然语言与拖拽轨迹控制",
            "当前需申请邀测权限"
          ]
        },
        {
          "type": "text",
          "text": "判断：世界模型若真能做到可控且稳定，最先受益的会是原型与关卡预演；现阶段仍以邀测反馈为准，别把演示当成可交付能力。"
        }
      ]
    },
    {
      "id": "ai-force",
      "category": "ai",
      "subcategory": "行业大会",
      "title": "2026 火山引擎 FORCE 大会：Seedance 2.6 与豆包世界模型同台发布",
      "summary": "2026 火山引擎 FORCE 原动力大会 12 月 16—18 日在上海世博中心举办，设开发者社区、AIGC 创作与 Agent 实践等论坛。会上发布 Seedance 2.6（含旗舰与 Flash 版、API 将上线），并正式发布豆包世界模型 Seed-World 1.0 Preview。字节跳动 CEO 梁汝波披露，公司生成的 Token 中视频生成仅占 1.4%，回应外界对视频生成耗能的担忧。把视频与世界模型放在一起发布，显示生成能力正从内容走向交互。",
      "source": "百度百科",
      "date": "2026-12-16",
      "url": "https://baike.baidu.com/item/2026%E7%81%AB%E5%B1%B1%E5%BC%95%E6%93%8E%20FORCE%20%E5%8E%9F%E5%8A%A8%E5%8A%9B%E5%A4%A7%E4%BC%9A/70103668",
      "image": "",
      "badge": "行业大会",
      "badgeType": "ai",
      "readTime": "6 分钟",
      "hotScore": 81,
      "tags": [
        "FORCE大会",
        "Seedance",
        "字节跳动",
        "AIGC"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "FORCE 大会 12 月 16—18 日在上海举办",
            "发布 Seedance 2.6 与 Seed-World 1.0 Preview",
            "梁汝波称视频生成 Token 仅占 1.4%"
          ]
        },
        {
          "type": "text",
          "text": "判断：大会把视频与世界模型并列，说明生成能力的落点正从「看」转向「玩」；耗能数据有助于理性评估，但具体能力仍要看开放后的表现。"
        }
      ]
    },
    {
      "id": "co-duoyi",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "多益网络 2027 届校园招聘冬季补录：游戏客户端、引擎开发等在投",
      "summary": "多益网络 2027 届校园招聘冬季补录批次已开启，网申截至 2027 年 1 月 3 日，面向毕业时间在 2026 年 8 月至 2027 年 7 月的应届毕业生。岗位覆盖游戏客户端／服务端开发、AI 应用开发、游戏引擎开发、技术美术／TA、游戏策划等，工作地含广州、武汉、杭州。程序类岗位要求熟悉商业引擎与图形学、有渲染实践者优先。",
      "source": "厦门大学嘉庚学院就业网",
      "date": "2026-12-14",
      "url": "https://career.xujc.com/2026/1214/c3959a174610/page.htm",
      "image": "",
      "badge": "招聘·校招",
      "badgeType": "event",
      "readTime": "5 分钟",
      "hotScore": 80,
      "tags": [
        "多益网络",
        "校招",
        "引擎开发",
        "技术美术"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "冬季补录网申截至 2027 年 1 月 3 日",
            "岗位含客户端、引擎开发、技术美术与策划",
            "工作地广州、武汉、杭州"
          ]
        },
        {
          "type": "text",
          "text": "判断：冬季补录是秋招后的第二次机会，图形与渲染方向仍有岗位；投递前按官方校招页核对最新岗位与地点，别只看聚合信息。"
        }
      ]
    },
    {
      "id": "co-bitjam",
      "category": "contest",
      "subcategory": "赛事",
      "title": "BitSummit Game Jam NEXT 2027 开放学生申请，1 月 31 日截止",
      "summary": "BitSummit 组委会与日本独立游戏协会公布 BitSummit Game Jam NEXT 2027 申请指南，面向在日本就读的学生，申请 2027 年 1 月 31 日截止、免费参加，需出席京都与东京的启动及核心开发环节。个人申请者按角色与技能组队，完成作品将在 2027 年 5 月 21—23 日京都 BitSummit High 展出；2026 年该活动展出 22 款作品，其中一款获学生奖。",
      "source": "Yomimono（引 4Gamer）",
      "date": "2026-12-11",
      "url": "http://yomimono.id/bitsummit-game-jam-next-2027-opens-student-applications-with-january-31-deadline",
      "image": "https://api.yomimono.id/public/card/r_f55a3ac2e444dc92448854d1.webp?size=wide&v=1796994360000",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": "5 分钟",
      "hotScore": 79,
      "tags": [
        "BitSummit",
        "Game Jam",
        "学生",
        "日本"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "面向在日学生，2027 年 1 月 31 日截止、免费",
            "个人申请按角色组队，需参加线下环节",
            "作品在 5 月 BitSummit High 展出"
          ]
        },
        {
          "type": "text",
          "text": "判断：从 Jam 到展位是一条清晰的「做出作品—被看见」路径；对学生团队，限制条件明确的短期 Jam 往往是起步的最好练兵场。"
        }
      ]
    },
    {
      "id": "co-nesdev",
      "category": "contest",
      "subcategory": "赛事",
      "title": "NESDev Compo '26：64KB 内手写 NES 游戏，明令禁用生成式 AI",
      "summary": "NESDev Compo 2026 版由 Zeta 与 Fiskbit 主办，2026 年 12 月 1 日开放投稿、2027 年 3 月 1 日截止，要求作品兼容 Mapper 28、ROM 不超过 64KB、零 PRG-RAM，并预留特定内存区间以便合并进实体 multicart。规则明确禁止在美术、代码与音乐中使用生成式 AI，鼓励「程序员美术」，并要求游戏类提交附技术复盘。历年该赛事诞生过《Twin Dragons》等 homebrew 作品。",
      "source": "LockerGnome",
      "date": "2026-12-16",
      "url": "https://lockergnome.com/nesdev-compo-hand-coded-games-64kb-real-nes-multicart",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-17-co-nesdev.jpg",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "NESDev",
        "64KB",
        "homebrew",
        "禁AI"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "投稿至 2027 年 3 月 1 日，ROM ≤64KB、零 PRG-RAM",
            "预留内存区间以便合并实体卡带",
            "禁用生成式 AI，要求附技术复盘"
          ]
        },
        {
          "type": "text",
          "text": "判断：极端限制反而逼出纯粹的工程能力——当空间只有 64KB，每一行代码和每个字节的取舍都要想清楚；这类比赛是对「手工」的捍卫。"
        }
      ]
    },
    {
      "id": "co-playcanvas",
      "category": "contest",
      "subcategory": "赛事",
      "title": "PlayCanvas × Minit Game Jam：围绕「Twist and Change」做竖屏 HTML5 小游戏",
      "summary": "首届 PlayCanvas Game Jam 与 Minit Games 联合举办，主题为「Twist and Change」，12 月 7 日开放投稿、12 月 21 日截止，奖池 1000 美元，12 月 22 日至 2027 年 1 月 4 日由玩家投票、1 月 7 日公布结果。作品要求在手机竖屏、单指可玩，用网页导出引擎制作。组织者提醒：先确保一个完整可玩的循环，再考虑美术与扩展。",
      "source": "Gamedev.js",
      "date": "2026-12-16",
      "url": "https://gamedevjs.com/competitions/playcanvas-minit-twist-and-change",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": "5 分钟",
      "hotScore": 78,
      "tags": [
        "PlayCanvas",
        "Game Jam",
        "HTML5",
        "竖屏"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "主题 Twist and Change，12 月 21 日截止",
            "奖池 1000 美元，玩家投票占重要权重",
            "要求手机竖屏、单指可玩"
          ]
        },
        {
          "type": "text",
          "text": "判断：为「拇指遮挡」「静音可玩」等移动场景做设计，是竖屏小游戏的基本功；先交付一个完整循环，比铺大世界观更可能拿奖。"
        }
      ]
    }
  ]
};
