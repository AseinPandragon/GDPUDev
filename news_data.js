window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-12",
    "weekday": "星期六",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-12 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "TGA 2026 颁奖礼落幕：《GTA6》夺年度游戏，《影之刃零》最佳动作、《燕云十六声》最佳移动，国产武侠两奖入账",
      "OpenAI 发布 GPT-6.3 Astra，首次原生理解音视频、上线可持续工作超一天的持久模式，Terminal-Bench 4.1 登顶",
      "虚幻引擎 5.9 稳定版把 Unreal MCP 与 Unreal Assistant 搬进编辑器，可直连 Claude Code、Codex、Cursor",
      "谷歌 DeepMind 发布 AlphaFold Kinome，从预测蛋白结构迈向绘制细胞信号网络；Gemini Transcribe 1 单次转写 8 小时",
      "宇树开源 Unitree RobotSkills、商汤开源 SenseNova Realita、智源 StreamDLM 密集亮相，AI 开源侧一日多发性进展",
      "Godot Wild Jam #100（12/11–20）与多场圣诞 Game Jam 开题，腾讯 2027 校招与 UE4 客户端岗在招"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6000.7.0f1 已发布，6.7 LTS 进入可商用补丁线，提供 CoreCLR 迁移检查",
        "badge": "6.7 LTS",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 稳定版发布，Unreal MCP 随编辑器自启、Unreal Assistant 直连多家 AI 代理",
        "badge": "UE 5.9",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 正式版落地（2000+ 提交/400 贡献者），Texture Mipmap 流式加载与 Trail3D 上线",
        "badge": "4.8",
        "color": "#478cbf"
      },
      {
        "name": "O3DE",
        "type": "引擎",
        "status": "26.10 编辑器迁至 Qt 6.10.2、实验性支持 Apple Silicon，移除 PhysX 4",
        "badge": "26.10",
        "color": "#7c3aed"
      },
      {
        "name": "Construct",
        "type": "引擎",
        "status": "r506 引入 3D 光照与 PBR 材质，r506.4 修复 3D 模型动画性能回归",
        "badge": "r506.4",
        "color": "#e11d48"
      }
    ]
  },
  "hero": {
    "id": "hero-tga-2026",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "TGA 2026 落幕：《GTA6》年度游戏，国产武侠拿下最佳动作与最佳移动",
    "summary": "2026 The Game Awards 于北京时间 12 月 11 日在洛杉矶举行，《GTA6》拿下年度最佳游戏等多项大奖；国产 3A《影之刃零》斩获最佳动作游戏，成为继《黑神话：悟空》后第二款获此奖的国产作品，网易《燕云十六声》获最佳移动游戏。制作人梁其伟领奖时回应三年前「预告诈骗」的质疑。国产武侠在一届里同时拿下动作与移动两奖，说明中国文化题材的工业化输出已经从单次爆款走向稳定补给。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-hero-tga.jpg",
    "source": "都市快报·浙江在线",
    "url": "https://zjnews.zjol.com.cn/zjnews/202612/t20261212_32085126.shtml",
    "date": "2026-12-11",
    "readTime": "6 分钟",
    "hotScore": 97,
    "tags": [
      "TGA 2026",
      "影之刃零",
      "燕云十六声",
      "GTA6",
      "国产游戏"
    ],
    "content": [
      {
        "type": "list",
        "title": "本届关键结果",
        "items": [
          "年度最佳游戏《GTA6》，并以 8 项提名领跑全场",
          "最佳动作游戏《影之刃零》，国产第二款获此奖的动作游戏",
          "最佳移动游戏《燕云十六声》，网易自研游戏首获该国际奖项",
          "《影之刃零》入围五项提名，超过《黑神话：悟空》成为提名最多的国产单机"
        ]
      },
      {
        "type": "text",
        "title": "学习观察",
        "text": "同届里国产作品在动作与移动两条赛道各拿一奖，比单个爆款更能说明制作体系的成熟：动作靠战斗手感与美术辨识度，移动靠长线运营与全球化发行，两套能力都已被验证。对中小团队而言，与其盯着年度游戏，不如先在一项细分做到能被国际评委记住。"
      }
    ]
  },
  "items": [
    {
      "id": "in-tga-coop",
      "category": "industry",
      "subcategory": "行业趋势",
      "title": "TGA 背后的跨国协作：中国研运体系正嵌入全球工业链",
      "summary": "news.qq.com 12 月 11 日分析，本届 TGA 一批海外工作室新作背后有中国资本与发行体系的深度参与，例如 Digital Extremes 的《Warframe》凭年度大型更新《Tau》登顶 Steam 畅销榜，其运营节奏与社区打法与国内厂商的成熟经验高度同构。过去观众习惯在 TGA 里刻意「数中国元素」，如今这类刻意感正在消退。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-tga-coop.jpg",
      "source": "腾讯新闻",
      "url": "https://news.qq.com/rain/a/20261211A0FJ9600",
      "badge": "行业观察",
      "badgeType": "business",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 90,
      "tags": [
        "TGA 2026",
        "跨国协作",
        "Warframe",
        "出海"
      ],
      "content": [
        {
          "type": "text",
          "title": "事实要点",
          "text": "本届多款海外首曝作品背后有中国研运与资本参与；《Warframe:Tau》12 月 9 日免费上线后登顶 Steam 全球畅销榜。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「中国元素」从被寻找的亮点变成不证自明的底色，本质是研运能力输出而非文化符号输出。做全球化product时，把长线运营和社区机制做扎实，比堆砌符号更能融进主流工业链。"
        }
      ]
    },
    {
      "id": "in-mass-effect-car",
      "category": "industry",
      "subcategory": "玩家社区",
      "title": "粉丝把广告车开到 TGA 门口，34 万人请愿复活《质量效应》",
      "summary": "IGN 12 月 11 日报道，粉丝团体 We Are Mass Effect 在 TGA 颁奖礼场地外投放广告车，呼吁复活被砍的《质量效应》新作，请愿签名已从 20 万涨到约 34 万。此前 EA 在沙特基金杠杆收购压力下，在《星球大战：前线 3》与《质量效应 5》之间选择了前者，并关闭了 BioWare 老工作室。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-mass-effect.jpg",
      "source": "腾讯新闻",
      "url": "https://news.qq.com/rain/a/20261211A06SFL00",
      "badge": "社区事件",
      "badgeType": "event",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 88,
      "tags": [
        "质量效应",
        "TGA 2026",
        "粉丝请愿",
        "BioWare"
      ],
      "content": [
        {
          "type": "text",
          "title": "事件脉络",
          "text": "10 月 22 日 EA 裁员 400 人并关闭开发《龙腾世纪》《质量效应》的老工作室，取消早期开发中的下一代《质量效应》；粉丝随后在多城投放广告牌并线上请愿。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "玩家用请愿对抗项目取消，很难改写大厂基于财务模型的决策，但它把「砍项目」的长期品牌代价摆上台面。对从业者是个提醒：IP 的情感资产和现金流一样，是需要长期记账的资产负债表科目。"
        }
      ]
    },
    {
      "id": "in-networkn",
      "category": "industry",
      "subcategory": "媒体与就业",
      "title": "Google AI 摘要冲击下，Network N 裁撤 PCGamesN 与 Pocket Tactics 大部分编辑",
      "summary": "GamesIndustry.biz 12 月 11 日报道，游戏媒体 Network N 因流量与广告收入下滑，将裁撤 PCGamesN 与 Pocket Tactics 大部分编辑团队，网站继续运营但规模大幅缩小。此前 Future 报告 2.02 亿英镑亏损并宣布游戏品牌转向，IGN、Valnet 也先后裁员，行业普遍把流量下滑与 Google 的 AI 摘要普及同时发生。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-in-networkn.jpg",
      "source": "quarterstack.online",
      "url": "https://quarterstack.online/industry-business/network-n-pcgamesn-pocket-tactics-layoffs",
      "badge": "企业动态",
      "badgeType": "business",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 86,
      "tags": [
        "游戏媒体",
        "裁员",
        "AI 摘要",
        "流量下滑"
      ],
      "content": [
        {
          "type": "text",
          "title": "事实要点",
          "text": "Network N 旗下 PCGamesN、Pocket Tactics 大幅缩编；公司 2012 年由 PC Gamer 老兵创办，旗下还有 Wargamer、The Loadout 等站点。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "当搜索入口用 AI 摘要截流，「靠信息分发吃饭」的媒体模式被从根上削弱。对内容创作者同样是信号：把价值放在可被摘走的资讯上越来越危险，能沉淀为工具、社群或第一手判断的部分才更难被替代。"
        }
      ]
    },
    {
      "id": "in-bonfire",
      "category": "industry",
      "subcategory": "工作室关停",
      "title": "《Arkheron》发售 11 天即宣布关服，Bonfire Studios 资金耗尽",
      "summary": "Bonfire Studios 创始人 Rob Pardo 12 月 9 日确认工作室因资金耗尽关闭，旗下游戏《Arkheron》将于 12 月 31 日停服并全额退款。该作 11 月 27 日抢先体验上线，首发仅售出约 1 万份，Steam 同期在线峰值约 380 人；工作室坦言「做游戏比营销游戏擅长得多」。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-in-bonfire.jpg",
      "source": "consolepcgaming.com",
      "url": "https://consolepcgaming.com/bonfire-studios-is-closing-and-arkheron-servers-will-shut-down-dec-31-2026",
      "badge": "工作室动态",
      "badgeType": "business",
      "date": "2026-12-10",
      "readTime": "6 分钟",
      "hotScore": 87,
      "tags": [
        "Bonfire Studios",
        "Arkheron",
        "工作室关停",
        "抢先体验"
      ],
      "content": [
        {
          "type": "text",
          "title": "关键数字",
          "text": "《Arkheron》11 月 27 日上线，12 月 8 日即宣布关停，12 月 31 日停服；首发约 1 万份，Steam 24 小时峰值约 380 人。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "发行时机撞上《GTA6》是外部因素，但「产品和营销能力不匹配」是自述里最实在的复盘。小团队把发售当成研发终点是常见误区——上线前没有验证过获客路径，再好的玩法也撑不过一个生存周期。"
        }
      ]
    },
    {
      "id": "in-tencent-casual",
      "category": "industry",
      "subcategory": "大厂战略",
      "title": "GameLook 拆解腾讯休闲棋：押上升曲线团队，而非接盘见顶的旧王者",
      "summary": "GameLook 12 月文章分析腾讯在休闲游戏赛道的打法：面对 Playtika 年内裁约 900 人、Hungry Studio《Block Blast!》热度退坡，腾讯选择「投潜力团队」而非高价收购成熟公司。文章指出休闲游戏 PE 倍数低于腾讯自身，买成熟公司财务套利空间有限，而投早期上升团队一旦跑出即是数倍估值增长。",
      "image": "",
      "source": "GameLook 游戏大观",
      "url": "http://www.gamelook.com.cn/2026/12/608371",
      "badge": "行业分析",
      "badgeType": "business",
      "date": "2026-12-11",
      "readTime": "7 分钟",
      "hotScore": 85,
      "tags": [
        "腾讯",
        "休闲游戏",
        "Playtika",
        "投资逻辑"
      ],
      "content": [
        {
          "type": "text",
          "title": "核心论点",
          "text": "休闲赛道新陈代谢健康，每隔一两年就有新公司新品类切走蛋糕；买成熟公司可能接盘见顶曲线，投早期团队则押注陡峭上升段。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「赛马机制 + 小额多押」本质是承认爆款不可预测，用组合分散风险。这个思路对小团队同样成立：与其把所有资源压在一个大版本，不如用低成本快速验证多个方向，把资源追投给先跑出来的那个。"
        }
      ]
    },
    {
      "id": "in-autochess",
      "category": "industry",
      "subcategory": "玩法趋势",
      "title": "「万物皆可自走棋」七年后成真，长青 IP 找到新抓手",
      "summary": "GameLook 12 月 7 日分析，自走棋在 2019 年被喊出后直到 2026 年才真正成为行业现实：超 2.4 亿注册玩家的《金铲铲之战》完成用户教育与商业范式输出，《王者万象棋》上线两个月即被写进财报。文章指自走棋开发成本相对可控、可复用 IP 素材，单局时长也适配碎片化场景。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-autochess.jpg",
      "source": "腾讯新闻·GameLook",
      "url": "https://news.qq.com/rain/a/20261207A0EZ3S00",
      "badge": "行业分析",
      "badgeType": "business",
      "date": "2026-12-07",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "自走棋",
        "金铲铲之战",
        "IP 长青",
        "玩法趋势"
      ],
      "content": [
        {
          "type": "text",
          "title": "关键数据",
          "text": "《金铲铲之战》注册玩家超 2.4 亿、全网话题播放超 2700 亿次、赛事参赛超 1000 万人次；《王者万象棋》上线两个月进入财报。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "自走棋被成熟 IP 当作「唤醒老用户」的现成模块，说明玩法框架一旦标准化，就会变成 IP 运营的基础设施。但同质化与内部左右互搏的风险也随之累积——后来者拼的终究是 IP 护城河与社交关系链厚度。"
        }
      ]
    },
    {
      "id": "ga-injustice3",
      "category": "games",
      "subcategory": "新游公布",
      "title": "《不义联盟3》TGA 定档 2027 年 4 月，蝙蝠侠开上机甲",
      "summary": "NetherRealm 在 TGA 2026 正式公布《不义联盟3》，定档 2027 年 4 月 27 日，登陆 PS5、Xbox Series X|S、Switch 2 与 PC。首支预告让蝙蝠侠与超人再度正面交锋并开上机甲，角色阵容扩充野兽小子、杀手鳄、康斯坦丁等；预购可解锁哈莉·奎茵并获测试资格。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-ga-injustice3.jpg",
      "source": "18183 游戏网",
      "url": "https://m.18183.com/news/yxxw/202612/9244899.html",
      "badge": "新游速递",
      "badgeType": "game",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 89,
      "tags": [
        "不义联盟3",
        "NetherRealm",
        "TGA 2026",
        "格斗游戏"
      ],
      "content": [
        {
          "type": "text",
          "title": "发售信息",
          "text": "2027 年 4 月 27 日发售，跨四平台；距 2017 年《不义联盟2》已十年，前作销量超 900 万份。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "预告刻意回归漫画原作造型、丢掉前作争议的重甲风格，是对美术方向反馈的快速修正。系列的老问题是平衡性与商业化口碑，新作能否守住硬核玩家，比首支预告的视觉冲击更值得观察。"
        }
      ]
    },
    {
      "id": "ga-tga-roundup",
      "category": "games",
      "subcategory": "新游汇总",
      "title": "TGA 2026 新作一览：《巫师4》《FF7 完结篇》《双人成行2》集中亮相",
      "summary": "PPRGaming 汇总 TGA 2026 全部公布：《巫师4》新预告确认 Lady Gaga 出演、2028 年发售；《最终幻想7 REVELATION》定档 2027 年 4 月 8 日；《双人成行2》2028 年推出；卡普空重启《逆转裁判》企划，巧舟亲自操刀；此外还有《战神：劳菲》《古墓丽影：亚特兰蒂斯遗迹》等一批新作。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-ga-tga-roundup.jpg",
      "source": "PPRGaming",
      "url": "https://pprgaming.com/news/everything-announced-the-game-awards-2026",
      "badge": "新作汇总",
      "badgeType": "game",
      "date": "2026-12-11",
      "readTime": "8 分钟",
      "hotScore": 90,
      "tags": [
        "TGA 2026",
        "巫师4",
        "最终幻想7",
        "逆转裁判"
      ],
      "content": [
        {
          "type": "list",
          "title": "重点档期",
          "items": [
            "《巫师4》：2028 年，PS5/Xbox Series X|S/PC",
            "《最终幻想7 REVELATION》：2027 年 4 月 8 日，三部曲完结篇",
            "《双人成行2》：2028 年",
            "《逆转裁判》全新作：巧舟操刀，登陆 NS2/PS5/Xbox/PC"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "一夜之间密集定档到 2027–2028，说明头部厂商在用长周期预告锁定玩家预期、提前占位愿望单。对中小团队，这种「超前置宣发」抬高了注意力门槛——把发售窗口藏在信息洪流里只会更被动，反而要更早讲清差异化。"
        }
      ]
    },
    {
      "id": "ga-equipment-master",
      "category": "games",
      "subcategory": "独立游戏",
      "title": "一人 30 天、99% AI 制作的《装备大师》登陆 Steam",
      "summary": "由一名无游戏开发经验的独立开发者制作的像素动作肉鸽《装备大师》12 月 12 日 10:00 在 Steam 发售，美术、程序、音乐均由 AI 完成，从零到可玩 Demo 仅 30 天。游戏提供 50 余种独立机制的武装、装备锻造与四人联机，国区定价 29 元、首发 19.8 元。",
      "image": "",
      "source": "网易·3DM",
      "url": "https://www.163.com/dy/article/LDS7L1500526D8LR.html",
      "badge": "独立游戏",
      "badgeType": "game",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 91,
      "tags": [
        "装备大师",
        "AI 制作",
        "独立游戏",
        "肉鸽"
      ],
      "content": [
        {
          "type": "text",
          "title": "产品要点",
          "text": "一人开发、30 天做出可玩 Demo，99% 环节由 AI 完成；50+ 武器各有独立机制，含无尽高塔与四人联机。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "它证明 AI 能把「想法到可玩原型」的门槛压到极低，但原型到长线可玩仍是两回事——真正的考验在内容深度、平衡与更新节奏。把 AI 当产能放大器而非品质替代品，才是对这类案例的正确读法。"
        }
      ]
    },
    {
      "id": "ga-labe",
      "category": "games",
      "subcategory": "历史叙事",
      "title": "《拉贝日记》12 月 12 日抢先体验，用互动叙事做史料科普",
      "summary": "历史文字互动游戏《拉贝日记》12 月 12 日在 Steam 开启抢先体验，售价 12.13 元，以约翰·拉贝日记与史料为基础，玩家通过逐日阅读与事件选择推进剧情，并设证据查阅界面收录带原编号的南京暴行记录摘编。游戏由个人利用业余时间完成，曾入选 gamescom Creator Challenge 十强并获最佳叙事，愿望单已过 1 万。",
      "image": "",
      "source": "游侠网",
      "url": "https://3g.ali213.net/news/html/1061231.html",
      "badge": "新游上架",
      "badgeType": "game",
      "date": "2026-12-10",
      "readTime": "5 分钟",
      "hotScore": 83,
      "tags": [
        "拉贝日记",
        "互动叙事",
        "历史科普",
        "独立游戏"
      ],
      "content": [
        {
          "type": "text",
          "title": "制作背景",
          "text": "主要由个人业余完成，早期曾尝试经营安全区玩法后推翻，改为逐日阅读+事件选择；计划以部分盈利委托画师重绘插图并投入公益。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "它把「可读性」和「史料严谨」放在同一界面里：证据查阅保留原编号，避免互动改编滑向戏说。叙事类小游戏的价值密度，往往取决于这种对素材的敬畏心，而非演出规格。"
        }
      ]
    },
    {
      "id": "ga-dumpster",
      "category": "games",
      "subcategory": "新游上架",
      "title": "《Dumpster Diving Simulator》12 月 12 日发售，把翻垃圾桶做成生活模拟",
      "summary": "Emre Şahin 开发的第一人称拾荒生活模拟《Dumpster Diving Simulator》12 月 12 日在 Steam 发售并放出试玩。玩家在岛上翻找垃圾、按稀有度鉴定、用废品站/跳蚤市场/线上挂牌多种方式变现，还要维护车辆的燃油与损耗；Steam 页面标注开发中使用 AI 辅助素材与纹理生成，内容经团队审核修改。",
      "image": "https://img.critpick.me/_migration-assets/ff3008109433b04f24c6ad61.webp",
      "source": "Crit Pick",
      "url": "https://critpick.me/blog/dumpster-diving-simulator",
      "badge": "新游速递",
      "badgeType": "game",
      "date": "2026-12-07",
      "readTime": "4 分钟",
      "hotScore": 82,
      "tags": [
        "Dumpster Diving Simulator",
        "生活模拟",
        "拾荒玩法",
        "Steam"
      ],
      "content": [
        {
          "type": "text",
          "title": "玩法要点",
          "text": "第一人称翻找、五星稀有度鉴定、废品站称重计价、跳蚤市场议价、在线挂售与游戏内直播多路径变现，含昼夜与账单压力。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "它的设计重心不在「捡到宝」的爽点，而在把估值不确定性做成持续动机——每件物品的真实价值要鉴定后才揭晓。这种信息差机制，是低成本模拟游戏维持留存的可复用手法。"
        }
      ]
    },
    {
      "id": "ga-sweetheart",
      "category": "games",
      "subcategory": "抢先体验",
      "title": "《Sweetheart, We're Infested》12 月 12 日抢先体验，太空肉鸽 romcom 主打可暂停战斗",
      "summary": "开发者 Kaan Soral 确认单人太空肉鸽《Sweetheart, We're Infested》12 月 12 日开启 Steam 抢先体验（支持 Windows/macOS）。首发即含完整三轮流程、三 Boss、飞船战与分支路线，战斗可实时暂停以调整配装和走位；预计约六个月 EA 期，正式版不涨价。",
      "image": "https://steamgamer.net/wp-content/uploads/2026/12/sg-media-944def11677642f1a5312609ed7da838.jpg",
      "source": "Steam Gamer",
      "url": "https://steamgamer.net/sweetheart-were-infested-locks-in-december-12-steam-early-access",
      "badge": "新游速递",
      "badgeType": "game",
      "date": "2026-12-08",
      "readTime": "4 分钟",
      "hotScore": 81,
      "tags": [
        "Sweetheart Were Infested",
        "太空肉鸽",
        "抢先体验",
        "可暂停战斗"
      ],
      "content": [
        {
          "type": "text",
          "title": "版本内容",
          "text": "EA 版含完整单局流程、5 套初始配装与 3 档难度、31 种语言全配音；死亡结束本局、失去飞船则时间回溯但其他角色保留记忆。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把「暂停」做成战斗核心而非辅助，实质是把策略深度交给玩家自主节奏，降低操作门槛的同时提高决策密度。这类机制创新对小体量 roguelike 比堆内容量更具性价比。"
        }
      ]
    },
    {
      "id": "os-ohmygame",
      "category": "opensource",
      "subcategory": "AI 游戏工具",
      "title": "WhiteTowerAI/ohmygame 开源：把一人游戏工作室装进一个桌面应用",
      "summary": "GitHub 项目 WhiteTowerAI/ohmygame 近期热度快速上升，定位为开源的「一人游戏工作室」桌面应用：由 AI 代理写设计文档、生成美术/视频/3D 资产、编写代码、自动试玩并发布可分享链接，全部在一个画布内完成，采用自带密钥模式，Apache-2.0 许可。",
      "image": "https://opengraph.githubassets.com/1/WhiteTowerAI/ohmygame",
      "source": "GitHub: WhiteTowerAI/ohmygame",
      "url": "https://github.com/WhiteTowerAI/ohmygame",
      "badge": "开源热榜",
      "badgeType": "opensource",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 88,
      "tags": [
        "ohmygame",
        "AI 游戏开发",
        "开源",
        "一人工作室"
      ],
      "content": [
        {
          "type": "text",
          "title": "项目定位",
          "text": "开源桌面应用，把设计、资产生成、编码、试玩、发布串成一条 AI 代理流水线；BYOK 自带密钥，Apache-2.0。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这类项目把「工作室」拆解成可被代理调用的工具链，价值不在替代创作者，而在把流程标准化。想借鉴的话，重点看它如何把设计文档与资产管道衔接——那才是 AI 真正能省力的环节。"
        }
      ]
    },
    {
      "id": "os-unitymcp",
      "category": "opensource",
      "subcategory": "引擎工具",
      "title": "CoplayDev/unity-mcp：给 Unity 编辑器接上 AI 代理的开源桥",
      "summary": "GitHub 项目 CoplayDev/unity-mcp 提供 Unity 编辑器与 AI 助手之间的桥接，让大模型工具能够管理资产、控制场景、编辑脚本并在编辑器内自动化任务，C# 编写、MIT 系许可，星标已超 1.6 万。",
      "image": "https://opengraph.githubassets.com/1/CoplayDev/unity-mcp",
      "source": "GitHub: CoplayDev/unity-mcp",
      "url": "https://github.com/CoplayDev/unity-mcp",
      "badge": "开源热榜",
      "badgeType": "opensource",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 86,
      "tags": [
        "unity-mcp",
        "Unity",
        "AI 代理",
        "编辑器自动化"
      ],
      "content": [
        {
          "type": "text",
          "title": "核心能力",
          "text": "以 MCP 桥接 AI 助手与 Unity Editor，覆盖资产管理、场景控制、脚本编辑与任务自动化。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "编辑器 API 与大模型之间的「协议层」正在成为新基建——UE 有 Unreal MCP，Unity 有 unity-mcp。把编辑器能力封装成代理可调用的工具集，比教会代理读文档更可编程，值得工具链开发者关注。"
        }
      ]
    },
    {
      "id": "os-horizon",
      "category": "opensource",
      "subcategory": "引擎实验",
      "title": "horizon-rust/horizon：用 Rust 从零重写《我的世界》Java 版",
      "summary": "GitHub 项目 horizon-rust/horizon 用 Rust 重写 Minecraft Java Edition 26.3，并通过 281 个差分测试与原版行为比对，配套 Horizon 启动器分发，采用 Linux 优先的实现路线，近期星标增长很快。",
      "image": "https://opengraph.githubassets.com/1/horizon-rust/horizon",
      "source": "GitHub: horizon-rust/horizon",
      "url": "https://github.com/horizon-rust/horizon",
      "badge": "开源热榜",
      "badgeType": "opensource",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 85,
      "tags": [
        "horizon",
        "Rust",
        "Minecraft 重写",
        "差分测试"
      ],
      "content": [
        {
          "type": "text",
          "title": "技术看点",
          "text": "以 Rust 重写 Java 版并用 281 个 differential harness 对齐原版行为，保证重写不是「形似」。差分测试而非重写全部逻辑，是降低迁移风险的关键手段。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "它的价值不在「又一个 MC 克隆」，而在示范如何为大型存量系统做等价重写：先用测试锁定行为边界，再逐块替换实现。这套方法对老项目重构比推倒重来可靠得多。"
        }
      ]
    },
    {
      "id": "os-aseprite-ai",
      "category": "opensource",
      "subcategory": "AI 美术工具",
      "title": "with-pebbly/aseprite-ai-artist：让编码代理直接在 Aseprite 里画像素画",
      "summary": "GitHub 项目 with-pebbly/aseprite-ai-artist 提供 MCP 服务与技能包，让 Claude Code、Codex、Gemini CLI、Cursor 等编码代理直接在已打开的 Aseprite 窗口里绘制、观察、修改并导出像素动画，附带在线画廊与基准测试。",
      "image": "https://opengraph.githubassets.com/1/with-pebbly/aseprite-ai-artist",
      "source": "GitHub: with-pebbly/aseprite-ai-artist",
      "url": "https://github.com/with-pebbly/aseprite-ai-artist",
      "badge": "开源热榜",
      "badgeType": "opensource",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 84,
      "tags": [
        "aseprite-ai-artist",
        "像素画",
        "MCP",
        "AI 美术"
      ],
      "content": [
        {
          "type": "text",
          "title": "工作方式",
          "text": "代理通过 MCP 操作现有 Aseprite 窗口，能查看自己的绘制结果、迭代动画并导出，支持多类主流编码代理。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「让代理用设计师已有的工具」比另造一套生成接口更聪明——资产格式、图层与工作流都能复用。做 AI 美术工具时，接入既有 DCC 软件往往比追求纯文本出图更容易被团队接受。"
        }
      ]
    },
    {
      "id": "os-image3d",
      "category": "opensource",
      "subcategory": "AI 美术工具",
      "title": "image-to-3dlab（AssetFurnace）：本地跑通「提示词或图片转带绑定动画的 3D 角色」",
      "summary": "GitHub 项目 Bingeljell/image-to-3dlab（即 AssetFurnace）把图生 3D 管线整合到一处：从提示词或一张图片出发，产出带纹理、绑定和动画的游戏角色，支持在 Apple Silicon 与 NVIDIA 本地运行，集成 Pixal3D、TRELLIS.2、Hunyuan3D、SF3D 等模型并带自动绑定与动作库，Apache-2.0 许可，近期星标增长很快。",
      "image": "https://opengraph.githubassets.com/1/Bingeljell/image-to-3dlab",
      "source": "GitHub: Bingeljell/image-to-3dlab",
      "url": "https://github.com/Bingeljell/image-to-3dlab",
      "badge": "开源热榜",
      "badgeType": "opensource",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 83,
      "tags": [
        "image-to-3dlab",
        "AssetFurnace",
        "图生3D",
        "AI 美术"
      ],
      "content": [
        {
          "type": "text",
          "title": "能力范围",
          "text": "提示词或图片转带纹理/绑定/动画的 3D 角色，本地支持 Apple Silicon 与 NVIDIA，集成多家 3D 生成模型与自动绑定动作库。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "图生 3D 正从「出个能看的模型」走向「出能进引擎用的角色」——绑定与动画才是落地门槛。对独立团队，本地可跑、许可清晰，比云端生成结果更实用于长期项目。"
        }
      ]
    },
    {
      "id": "os-trompe",
      "category": "opensource",
      "subcategory": "AI 关卡工具",
      "title": "patch-gg/trompe：用图像模型给灰盒关卡整体贴图",
      "summary": "GitHub 项目 patch-gg/trompe 可对一个灰盒（blockout）关卡批量贴图：规划相机、绘制、投影与烘焙，输出带真实阴影的 glTF，来自做 pixelfx 的同团队，TypeScript 编写，是AI 辅助关卡美术的新尝试。",
      "image": "https://opengraph.githubassets.com/1/patch-gg/trompe",
      "source": "GitHub: patch-gg/trompe",
      "url": "https://github.com/patch-gg/trompe",
      "badge": "开源热榜",
      "badgeType": "opensource",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 82,
      "tags": [
        "trompe",
        "关卡美术",
        "AI 贴图",
        "glTF"
      ],
      "content": [
        {
          "type": "text",
          "title": "工作流",
          "text": "从灰盒出发，由模型规划相机视角、绘制贴图、投影回几何体并烘焙，输出带真实阴影的 glTF 场景。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "它切的是关卡美术里最耗时的「从灰盒到可看版本」环节。先锁定几何与镜头、再让模型只负责表面，这种职责切分让 AI 输出更可控，也比整场景生成更容易纳入版本迭代。"
        }
      ]
    },
    {
      "id": "tu-epic-metal",
      "category": "tutorials",
      "subcategory": "材质教程",
      "title": "在 UE5 里做可复用的金属主材质：黄金、铜与真实瑕疵",
      "summary": "Epic 开发者社区教程讲解在虚幻引擎 5 中构建物理正确的金属主材质：从 Base Color、Metallic、Roughness、Normal 四项 PBR 参数出发，叠加瑕疵纹理并用 Multiply/Power 调强度与对比，用 Flatten Normal 控制法线强度，再用 LERP 以粗糙度做遮罩混合颜色，最终产出可通过材质实例复用的黄金与铜。",
      "image": "",
      "source": "Epic 开发者社区",
      "url": "https://dev.epicgames.com/community/learning/tutorials/PWav7/unreal-engine-5",
      "badge": "官方教程",
      "badgeType": "tutorials",
      "date": "2026-12-07",
      "readTime": "6 分钟",
      "hotScore": 85,
      "tags": [
        "UE5",
        "PBR 材质",
        "主材质",
        "材质实例"
      ],
      "content": [
        {
          "type": "list",
          "title": "关键技术点",
          "items": [
            "瑕疵纹理接粗糙度，Multiply 调强度、Power 调对比",
            "Texture Coordinate + UV tiling 参数控制纹理平铺",
            "Flatten Normal + One Minus 控制法线强度",
            "LERP 以粗糙度纹理为遮罩混合两种颜色"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把参数分组、给滑块设合理范围，是这个教程最值得抄的部分：主材质的价值不在单次效果，而在让美术能在安全边界内批量调出可信结果。做材质库时，约束比自由度更能保证质量下限。"
        }
      ]
    },
    {
      "id": "tu-niagara",
      "category": "tutorials",
      "subcategory": "特效教程",
      "title": "UE5 Niagara 程序化发光立方体：用纹理坐标做边缘与中线遮罩",
      "summary": "Epic 开发者社区一篇 VFX Mesh 教程演示在 UE5 Niagara 中制作风格化发光立方体着色器：用纹理坐标配合 Step 节点生成边缘与中线遮罩，叠加噪声做扭动与溶解，配置自发光与基础色/粗糙度/法线贴图，再在 Niagara 里用自定义 UV 的立方体网格渲染器配合随机旋转与球形粒子分布合成特效。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-tu-niagara.jpg",
      "source": "Epic 开发者社区",
      "url": "https://forums.unrealengine.com/t/2878182",
      "badge": "官方教程",
      "badgeType": "tutorials",
      "date": "2026-12-09",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "Niagara",
        "程序化着色器",
        "VFX",
        "UE5"
      ],
      "content": [
        {
          "type": "list",
          "title": "制作流程",
          "items": [
            "纹理坐标 + Step 生成边缘/中线遮罩",
            "噪声贴图扭曲并溶解自发光线条",
            "自定义 UV 立方体网格 + 随机旋转/球形分布",
            "基础色、粗糙度、法线贴图分层配置"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "整套效果不依赖外部贴图资源，全靠程序化遮罩与噪声驱动——这既省资源又便于做参数变体。做风格化特效时，先问「哪些形状能用坐标算出来」，往往比找素材更快也更可控。"
        }
      ]
    },
    {
      "id": "tu-3dm-burn",
      "category": "tutorials",
      "subcategory": "材质教程",
      "title": "不用粒子，用一张材质函数做 UE 燃烧消散动画",
      "summary": "3DM 软件教程讲解在虚幻引擎中仅靠材质函数实现燃烧消散：用 Time 驱动噪波扰动 UV 采样，复制一套加 0.5 偏移的动画用 Lerp 混合首尾；取 frac 时间做 remap 波形遮罩控制混合节奏；BaseColor 上加强对比收窄边界，取反后接 Emissive 做火线，再用球体渐变与 Sphere 遮罩把燃烧范围暴露成蓝图参数。",
      "image": "",
      "source": "3DM 软件",
      "url": "https://soft.3dmgame.com/gl/18307.html",
      "badge": "实战教程",
      "badgeType": "tutorials",
      "date": "2026-12-09",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "UE 材质",
        "燃烧效果",
        "UV 扰动",
        "材质函数"
      ],
      "content": [
        {
          "type": "list",
          "title": "关键步骤",
          "items": [
            "Time × 小系数驱动噪波扰动 UV",
            "复制节点加 0.5 偏移，Lerp 混合首层动画",
            "frac 时间 remap 成往返波形做混合遮罩",
            "边界取反接 Emissive 做火线，Sphere 遮罩暴露燃烧中心"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "火线的强度要压在 Bloom 阈值以下，否则会糊成一片——这类「参数边界」的经验，正是材质教程里最值钱也最容易被略过的部分。把燃烧中心做成材质参数交给蓝图，才让效果真正可用。"
        }
      ]
    },
    {
      "id": "tu-bevy-vs-godot",
      "category": "tutorials",
      "subcategory": "引擎选型",
      "title": "2026 年用 Rust 做游戏：Bevy 还是 Godot 的取舍清单",
      "summary": "AI Game Dev 的对比长文梳理 2026 年 Rust 游戏开发的引擎选择：Bevy 是 Rust 原生、代码优先、带 ECS、无官方编辑器，适合系统密集型游戏且代理写码更快；Godot 有成熟可视化编辑器与 2D/UI 工具，Rust 通过 godot-rust 以 GDExtension 接入。Bevy 0.20 带来 Solari 光追（macOS）、BSN 场景格式与更多 Feathers 控件。",
      "image": "https://ai-game.dev/blog/bevy-vs-godot/hero.jpg",
      "source": "AI Game Dev",
      "url": "https://ai-game.dev/zh-hans/blog/bevy-vs-godot",
      "badge": "引擎对比",
      "badgeType": "tutorials",
      "date": "2026-12-06",
      "readTime": "7 分钟",
      "hotScore": 84,
      "tags": [
        "Bevy",
        "Godot",
        "Rust",
        "引擎选型"
      ],
      "content": [
        {
          "type": "list",
          "title": "一句话选择",
          "items": [
            "全 Rust + 代码优先 + AI 代理写码 → Bevy",
            "要可视化编辑器、完备 2D/UI、今天就能发布 → Godot + godot-rust",
            "Bevy 0.20：Solari 光追上 macOS、BSN 场景格式、Feathers 控件扩充",
            "注意：Bevy 仍在 1.0 前，每次升级需迁移；无官方编辑器"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「AI 代理不爱用编辑器」正在成为选型新变量：当大量代码由代理生成，无编辑器不再是 Bevy 的硬伤。选型标准从「人好不好用」扩展到「人和代理谁写得多」，这是过去两年才出现的真实变化。"
        }
      ]
    },
    {
      "id": "tu-godot-fog",
      "category": "tutorials",
      "subcategory": "着色器入门",
      "title": "Godot 4 用 canvas_item 着色器给 2D 场景加一层可动薄雾",
      "summary": "云之谷的 Godot 4 自学手册示范用 canvas_item 着色器叠加雾气：传入噪声纹理，用 UV + 速度 × TIME 做滚动采样，把噪声从 0–1 重映射到 -1–1 再 clamp 回 0–1，用结果乘 alpha 实现「非云层处透明」；噪声纹理设为 Repeat 与 Nearest 过滤、配 FastNoiseLite 调频率，最后实例化到场景中。",
      "image": "",
      "source": "云之谷",
      "url": "http://www.tpcf.cn/bicheng/1253.shtml",
      "badge": "实战教程",
      "badgeType": "tutorials",
      "date": "2026-11-28",
      "readTime": "5 分钟",
      "hotScore": 80,
      "tags": [
        "Godot 4",
        "canvas_item",
        "噪声纹理",
        "薄雾效果"
      ],
      "content": [
        {
          "type": "text",
          "title": "实现要点",
          "text": "uniform 暴露噪声纹理、density 与 speed；UV 随 TIME 滚动；噪声重映射到 -1~1 后 clamp，乘 COLOR.a 控制透明度；NoiseTexture2D 开启无缝平铺。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这个效果的关键不是着色器代码本身，而是把 density、speed 做成 uniform 交给检查器调。养成「凡是会想改的数值都暴露成参数」的习惯，是着色器从练手走向可用的分水岭。"
        }
      ]
    },
    {
      "id": "tu-csdn-bevy",
      "category": "tutorials",
      "subcategory": "渲染管线",
      "title": "Bevy 0.20 的 ECS 与渲染管线：从「能出画面」到「画得明白」",
      "summary": "CSDN 技术长文梳理 Bevy 0.20 的 ECS 骨架（Entity/Component/System/Resource）与渲染演化：0.20 阶段把相机、材质、精灵、网格、灯光在 API 层组织得更系统，绘制路径更模块化可解释；2D 渲染从「够用」改造为可应对大量精灵、动态排序、混合与光照的真实工序，方便独立开发者在没有 TA 时排查画面问题。",
      "image": "",
      "source": "CSDN",
      "url": "https://www.csdn.net/detail/weixin_29188043/207388",
      "badge": "技术长文",
      "badgeType": "tutorials",
      "date": "2026-12-05",
      "readTime": "7 分钟",
      "hotScore": 81,
      "tags": [
        "Bevy 0.20",
        "ECS",
        "2D 渲染",
        "独立开发"
      ],
      "content": [
        {
          "type": "text",
          "title": "核心观点",
          "text": "Bevy 的渲染演进是「拆掉旧思路再重组」：相机/材质/精灵/网格/灯光的 API 组织更系统，绘制路径可被逐步理解，而非黑盒。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "对小团队，「调试友好度」比「封面级效果」更重要——画面异常时能靠数据和组件定位，才撑得起长期迭代。评估引擎时把排查成本算进去，往往比 benchmark 数字更贴近实际产能。"
        }
      ]
    },
    {
      "id": "ai-gpt63",
      "category": "ai",
      "subcategory": "大模型",
      "title": "OpenAI 发布 GPT-6.3 Astra：原生音视频理解，持久模式可自主工作超一天",
      "summary": "OpenAI 12 月 11 日发布旗舰模型 GPT-6.3 Astra，在 ChatGPT 与 Codex 中向付费用户推出，API 名为 gpt-6.3-astra 且定价与上一代持平。模型首次原生理解音视频，把声音当词元处理并联合编码视频帧；引入可持续工作数小时乃至超过一天的持久模式，Terminal-Bench 4.1 得分 67.3%、Vals 代码迁移基准 89.6% 创新高。",
      "image": "",
      "source": "网易科技",
      "url": "https://www.163.com/dy/article/LDU2ML150511BLFD.html",
      "badge": "大模型动态",
      "badgeType": "ai",
      "date": "2026-12-11",
      "readTime": "6 分钟",
      "hotScore": 96,
      "tags": [
        "GPT-6.3 Astra",
        "OpenAI",
        "音视频理解",
        "持久模式"
      ],
      "content": [
        {
          "type": "list",
          "title": "关键数据与事实",
          "items": [
            "Terminal-Bench 4.1 得分 67.3%，每项任务成本 4.40 美元，对比 Claude Fable 5.2 的 49.98 美元",
            "Vals Code Migration 89.6% 创新高；网页设计 855 条提示近 80% 评审更偏好新版",
            "原生音视频理解；持久模式可在单请求上自主运行超 24 小时",
            "API 价格不变，付费用户额度提升至 6.2 Astra 的 3 倍"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "官方披露了早期测试者仅用一条提示就做出 DirectX/Vulkan 着色器转 Metal API 的移植工具——这类「跨 API 转译」正是游戏多平台移植的痛点。模型能力落到具体工程场景，价值比榜单名次更实在，但成本与幻觉率仍需自行验证。"
        }
      ]
    },
    {
      "id": "ai-transcribe",
      "category": "ai",
      "subcategory": "语音模型",
      "title": "谷歌发两款 Gemini 语音转录模型：单次最长 8 小时，每小时约 0.19 美元",
      "summary": "谷歌 12 月 10 日发布 Gemini Transcribe 1 与 Transcribe Live 1，分别面向长音频批量转写和实时语音交互，已通过 Gemini API 与 AI Studio 开放。Transcribe 1 单次可转 8 小时录音、速度为上一代约 1.3 倍、逐词时间戳、15 分钟内可区分最多 8 人，非流式词错误率 2.2%；两款支持 88/93 种语言，每小时约 0.19 与 0.38 美元。",
      "image": "",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/040/207.htm",
      "badge": "模型发布",
      "badgeType": "ai",
      "date": "2026-12-11",
      "readTime": "5 分钟",
      "hotScore": 88,
      "tags": [
        "Gemini Transcribe",
        "语音转写",
        "谷歌",
        "多语言"
      ],
      "content": [
        {
          "type": "text",
          "title": "能力要点",
          "text": "Transcribe 1 支持 8 小时录音、逐词时间戳、自定义词表与最多 8 人区分；Live 1 在 Voice Arena 流式榜错词率与实体准确率双第一；已用于 YouTube 自动字幕。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把长音频转录成本压到每小时两毛美元以下，本地化、剧情配音质检、播客字幕这些过去受成本约束的环节会重新变得可行。多人区分仅限 15 分钟是明确的边界，选型时要按实际素材长度测一遍。"
        }
      ]
    },
    {
      "id": "ai-alphafold",
      "category": "ai",
      "subcategory": "科学模型",
      "title": "DeepMind 发布 AlphaFold Kinome：从预测蛋白结构走向绘制细胞信号网络",
      "summary": "谷歌 DeepMind 12 月 10 日发布基于 AlphaFold 3 的 AlphaFold Kinome，预测激酶如何通过磷酸化开关靶标蛋白。在 372 种人类活性激酶盲测中，正确激酶中位排名 12（传统湿实验肽筛选为 33）；仅用哺乳动物数据训练却在裂殖酵母上零样本达到中位第 4，并由 Paul Nurse 实验室完成活细胞验证。联合 EMBL-EBI 公开 6 物种超 1.5 亿条预测数据供非商业研究免费使用。",
      "image": "",
      "source": "网易科技",
      "url": "https://www.163.com/dy/article/LDT4CACG0511B8LM.html",
      "badge": "科学模型",
      "badgeType": "ai",
      "date": "2026-12-11",
      "readTime": "6 分钟",
      "hotScore": 89,
      "tags": [
        "AlphaFold Kinome",
        "DeepMind",
        "细胞信号",
        "生命科学"
      ],
      "content": [
        {
          "type": "text",
          "title": "关键结果",
          "text": "372 种激酶盲测正确命中中位第 12 名（湿实验第 33）；最高可信档正确激酶中位第 5；零样本跨物种预测裂殖酵母中位第 4。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "它把 AI 从「预测零件长什么样」推进到「预测零件之间怎么通信」，对应到工程里就是从静态结构分析走向动态行为建模。带可信度评分并主动拒答低置信位点，这种「知道自己不知道」的设计，比单纯追求准确率更值得借鉴。"
        }
      ]
    },
    {
      "id": "ai-minimax-mim",
      "category": "ai",
      "subcategory": "模型发布",
      "title": "MiniMax 开启内部模型 MIM 小范围内测，前沿科研能力分级开放",
      "summary": "MiniMax 宣布开启内部模型 MIM（MiniMax Internal Model）小范围内测，仅向受信任的科研机构、企业与研究人员开放。公司称研发 M4 时发现模型在部分前沿研究中超出预期，公开版因此限制部分能力，MIM 保留这些能力。已披露成果集中在密码学：在 McEliece 挑战中把方程组规模最高压缩 6.59 倍，累计解决 94 个实例，其中 55 个此前无公开解。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-minimax.jpg",
      "source": "腾讯新闻",
      "url": "https://news.qq.com/rain/a/20261212A05YEV00",
      "badge": "模型动态",
      "badgeType": "ai",
      "date": "2026-12-12",
      "readTime": "5 分钟",
      "hotScore": 87,
      "tags": [
        "MiniMax",
        "MIM",
        "分级发布",
        "密码学"
      ],
      "content": [
        {
          "type": "text",
          "title": "事实要点",
          "text": "MIM 仅向受信任机构小范围内测；公开版 M4 限制部分前沿能力；密码学挑战解出 55 个无公开解实例，官方强调不影响 AES/RSA/SHA-256 等现行标准。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「分级发布」正在成为前沿模型的新范式：能力越强，开放范围越窄。这与开源社区的直觉相反，却可能是现实约束下的折中。对使用者，判断一个模型是否能用于生产，光看榜单不够，还要看发布策略透露的能力边界。"
        }
      ]
    },
    {
      "id": "ai-xianyu",
      "category": "ai",
      "subcategory": "平台治理",
      "title": "闲鱼禁售境外大模型账号、API 中转与 Token 交易等六类 AI 商品",
      "summary": "闲鱼 12 月 11 日发布 AI 相关商品治理公告，依据《生成式人工智能服务管理暂行办法》等列出六类重点治理对象：境外大模型账号买卖代注册、境内外 API 密钥及中转、以 Token 计量的调用额度、越狱破解工具、去除 AI 生成标识的工具、深度伪造与滥用工具。通过改名、谐音、暗语发布实际提供上述服务的同样在治理范围。",
      "image": "https://x0.ifengimg.com/res/2026/A4B17EB68128B279FF3AA309B457C903448EB00E_size34_w640_h388.jpg",
      "source": "凤凰网科技",
      "url": "https://tech.ifeng.com/c/8ymuVmv66wI",
      "badge": "平台治理",
      "badgeType": "ai",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 82,
      "tags": [
        "闲鱼",
        "AI 治理",
        "API 中转",
        "合规"
      ],
      "content": [
        {
          "type": "text",
          "title": "治理范围",
          "text": "六类违规商品涵盖账号、API 中转、Token 额度、越狱工具、去标识工具与深伪滥用；变体发布（改名/谐音/暗语）同样违规，核实后删帖或冻结账号。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "AI 工具的「灰色供应链」被平台正式点名，意味着依赖境外账号中转的团队需要重新评估合规风险。用工具前先看服务条款和所在平台规则，别把生产流程架在随时可能被清理的通道上。"
        }
      ]
    },
    {
      "id": "ai-gpt63-bench",
      "category": "ai",
      "subcategory": "AI 评测",
      "title": "GPT-6.3 Astra 被指该叫 GPT-7：音视频原生理解与 24 小时持续模式是分水岭",
      "summary": "新浪财经梳理 GPT-6.3 Astra 的升级密度：Terminal-Bench 4.1 得 67.3% 高于 Claude Fable 5.2（65.8%）与 Gemini 4 Neon（61.2%）；开发者仅用一条提示做出 DirectX/Vulkan 转 Metal 的游戏移植工具，还有人用它做出可玩的 3D 太空战斗游戏。长视频分析单次成本从前代 5.11 美元降到 0.26 美元，降幅超 95%；持续模式跑 24 小时开放式数学题，准确率从 67.3% 升到 78.5%。",
      "image": "",
      "source": "新浪财经",
      "url": "https://cj.sina.cn/articles/view/9066202817/21c6346c107201qwwk",
      "badge": "能力评测",
      "badgeType": "ai",
      "date": "2026-12-12",
      "readTime": "6 分钟",
      "hotScore": 90,
      "tags": [
        "GPT-6.3",
        "能力评测",
        "游戏移植",
        "持续模式"
      ],
      "content": [
        {
          "type": "list",
          "title": "值得记的数字",
          "items": [
            "Terminal-Bench 4.1：67.3%，领先 Claude Fable 5.2 与 Gemini 4 Neon",
            "长视频分析单次成本 5.11 → 0.26 美元，降幅超 95%",
            "24 小时持续模式：开放式数学题准确率 67.3% → 78.5%",
            "开发者一条提示产出 DirectX/Vulkan → Metal 的着色器转换工具"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "着色器跨 API 转译、可玩 3D 小游戏这些案例，说明模型正从「回答问题」走向「交付可运行工件」。对游戏团队，最现实的机会点是把平台移植、工具脚本这类边界清晰的任务先交给它试跑，而不是期待一句话生成完整游戏。"
        }
      ]
    },
    {
      "id": "en-ue59",
      "category": "engine",
      "subcategory": "引擎更新",
      "title": "虚幻引擎 5.9 稳定版发布：Unreal MCP 自启、编辑器内直连 Claude Code 与 Codex",
      "summary": "Epic Games 正式发布虚幻引擎 5.9 稳定版，把 AI 与自动化深度接入编辑器：Python API 大幅扩展到音频、建模、物理、材质等领域；实验性 Unreal MCP 随编辑器自动启动，代理可看视口截图、分析性能、调试玩法，并新增 FabToolset；Unreal Assistant 支持在编辑器内直接调用 Claude Code、Codex、Cursor 与 OpenCode。实验性 Unreal Canvas 可在编辑器内生成概念图、3D 网格与视频。",
      "image": "",
      "source": "虚幻引擎官方",
      "url": "https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available",
      "badge": "引擎发布",
      "badgeType": "engine",
      "date": "2026-12-10",
      "readTime": "7 分钟",
      "hotScore": 95,
      "tags": [
        "虚幻引擎 5.9",
        "Unreal MCP",
        "AI 代理",
        "Python API"
      ],
      "content": [
        {
          "type": "list",
          "title": "版本要点",
          "items": [
            "Unreal MCP 随编辑器自启、重启保持会话，支持视口截图/性能分析/调试/搭关卡",
            "Unreal Assistant 直连 Claude Code、Codex、Cursor、OpenCode，改动附深链接便于复核",
            "MetaHuman Animator 可由代理或脚本自动执行导入/处理/导出全流程",
            "实验性 WebAssembly+WebGPU 浏览器构建、Gaussian Splats、Lore 版本控制插件"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "多数重量级功能仍标注实验性，且浏览器构建需要源码版 C++ 项目——把它当方向而非交付能力更稳妥。真正务实的变化是「代理能看见视口」：能自检工作结果的代理，比只会写代码的代理更接近可用。"
        }
      ]
    },
    {
      "id": "en-o3de",
      "category": "engine",
      "subcategory": "引擎更新",
      "title": "开源引擎 O3DE 26.10：编辑器迁 Qt 6、试验性支持 Apple Silicon",
      "summary": "Linux 基金会旗下 Open 3D Engine 发布 26.10，含 200 多项修复：编辑器与工具群从 Qt 5.15.2 迁到 Qt 6.10.2，实体检查器重做、快捷键统一、资源编辑器支持撤销；渲染新增 Ground Truth Ambient Occlusion，物理移除 PhysX 4 统一到 PhysX 5，导航集成 DetourCrowd；试验性支持 Apple Silicon 原生 ARM64 与 Emscripten/WebAssembly 铺路，并兼容 ROS 2 Lyrical。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-en-o3de.jpg",
      "source": "次世代模型库",
      "url": "https://www.nextmodel.cn/knowledges/news/31947",
      "badge": "引擎发布",
      "badgeType": "engine",
      "date": "2026-11-19",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "O3DE",
        "Qt 6",
        "Apple Silicon",
        "开源引擎"
      ],
      "content": [
        {
          "type": "list",
          "title": "更新重点",
          "items": [
            "编辑器与工具迁移 Qt 6.10.2，实体检查器重做、快捷键统一",
            "渲染新增 GTAO，物理移除 PhysX 4 统一到 PhysX 5",
            "试验性原生 ARM64 支持，Emscripten 为 WebAssembly 铺路",
            "兼容 ROS 2 Lyrical，C++23/26 构建兼容性提升"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "Qt 5 停维护后迁 Qt 6 是不得不做的现代化，但「Wayland 下原生运行编辑器会崩溃」这类边界要记牢。O3DE 在机器人仿真（ROS 2）上的投入，给它开出游戏之外的新场景，值得做仿真的团队关注。"
        }
      ]
    },
    {
      "id": "en-construct",
      "category": "engine",
      "subcategory": "引擎更新",
      "title": "Construct 3 r506 引入 3D 光照与 PBR，网页引擎补上三维短板",
      "summary": "Construct 官方发布日志显示，r506 为这款主打无代码事件表的网页 2D 引擎加入 3D 光照、PBR 材质、FBX/OBJ 导入与动画混合，并移除归一化 Z 缩放；后续 r506.2 修复 3D 模型动画回归，r506.4 修复多次切换动画后的性能退化与 3D 模型默认 Z 偏移影响 X 偏移等问题。r506 系列同时提供长期支持版 r495.3。",
      "image": "",
      "source": "Construct 官方",
      "url": "https://www.construct.net/make-games/releases/stable/r506-4",
      "badge": "引擎更新",
      "badgeType": "engine",
      "date": "2026-11-16",
      "readTime": "5 分钟",
      "hotScore": 80,
      "tags": [
        "Construct 3",
        "3D 光照",
        "无代码",
        "网页游戏"
      ],
      "content": [
        {
          "type": "text",
          "title": "版本要点",
          "text": "r506 加入 3D 光照、PBR 材质与模型导入；r506.2/r506.4 连续修复 3D 动画与性能回归；r495.3 为支持到 2027 年的 LTS。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「2D 引擎补 3D」通常先给光照和材质，阴影等能力仍在路上——选型时要按当前已有功能而非路线图判断。对教育/网页场景，无代码事件表 + 逐步补齐的 3D，仍是很低门槛的入门路径。"
        }
      ]
    },
    {
      "id": "en-fyrox",
      "category": "engine",
      "subcategory": "引擎对比",
      "title": "Fyrox 1.0 带上场景编辑器，Rust 引擎生态补齐最后一块",
      "summary": "工具评测站点梳理 Rust 游戏引擎 Fyrox：1.0 版本带来集成场景编辑器，支持在编辑期加载并执行游戏插件代码，便于自定义编辑器工作流；采用场景图与分代竞技场而非纯 ECS，编译为原生 Rust 代码、无独立脚本运行时，支持 PC/移动/WebAssembly 与热重载，MIT 许可。",
      "image": "https://zairalabs.ai/og/guide.png",
      "source": "Zaira Labs",
      "url": "https://zairalabs.ai/guide/tools/fyrox",
      "badge": "引擎选型",
      "badgeType": "engine",
      "date": "2026-12-04",
      "readTime": "6 分钟",
      "hotScore": 82,
      "tags": [
        "Fyrox",
        "Rust",
        "场景编辑器",
        "热重载"
      ],
      "content": [
        {
          "type": "list",
          "title": "适配与不适配",
          "items": [
            "适合：Rust 原生团队、场景图架构、需编辑器插件共享类型、跨平台单一代码库",
            "不适合：以 ECS 查询为核心的架构、缺少 Rust 经验的团队、需高度定制渲染管线",
            "MIT 许可、自托管、原生代码与热重载"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "Fyrox 用「编辑器能加载游戏插件代码」把编辑器与引擎类型统一，这是比外挂编辑器更彻底的整合思路。Rust 引擎这几年的共同短板是生态与学习曲线，选型时先把团队的语言成本算清楚。"
        }
      ]
    },
    {
      "id": "en-facepunch",
      "category": "engine",
      "subcategory": "自研引擎",
      "title": "Facepunch 为《Rust》自研新引擎：Vulkan only、.NET 11、GPU 驱动",
      "summary": "《Rust》开发商 Facepunch 在 12 月 3 日的十三周年 Skin Deep 更新中确认，自研新引擎已在服务器分支运行，客户端版本目标在年底前放出。新引擎仅支持 Vulkan、基于 .NET 11、采用 GPU 驱动架构，官方称服务器端性能快「一个数量级」；同期更新还引入纹身系统、技术树重排与 RakNet 升级（支持玩家上限取消至 32767）。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-12-en-facepunch.jpg",
      "source": "iGame Magazine",
      "url": "https://igamemag.com/rust-december-2026-update-skin-deep",
      "badge": "引擎动态",
      "badgeType": "engine",
      "date": "2026-12-03",
      "readTime": "5 分钟",
      "hotScore": 84,
      "tags": [
        "Facepunch",
        "Rust 引擎",
        "Vulkan",
        "GPU 驱动"
      ],
      "content": [
        {
          "type": "list",
          "title": "技术要点",
          "items": [
            "Vulkan only、.NET 11、GPU-driven 架构",
            "服务器端已在新引擎分支运行，称快一个数量级；客户端年内目标",
            "新 RakNet 约翻倍玩家处理量，最大人数上限取消至 32767"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "运营多年的老游戏敢换底层引擎，靠的是先上服务器验证、再迁客户端的渐进路线。GPU 驱动 + 单一图形 API 是当代引擎的常见取舍，但意味着放弃旧硬件与跨平台便利——性能收益和兼容性成本要一起算。"
        }
      ]
    },
    {
      "id": "en-urhoba-bevy",
      "category": "engine",
      "subcategory": "引擎科普",
      "title": "Bevy 六周年：501 个生态条目、1527 名贡献者，官方编辑器仍在路上",
      "summary": "Urhoba 的 Bevy 科普长文梳理项目六周年博文披露的数据：Bevy Assets 收录 501 个条目（插件、crate、游戏、学习资料），GitHub 有 1527 名独立贡献者；0.20 把 .bsn 资产格式列为开发中，Feathers 作为编辑器向 UI 工具包 added 更多控件，社区项目 Jackdaw 已做出可视化 BSN 场景编辑与撤销/重做原型，但非官方。",
      "image": "https://www.urhoba.net/uploads/2026/11/what-is-bevy-engine-62223ea3.webp",
      "source": "Urhoba",
      "url": "https://www.urhoba.net/zh/post/bevy-ecs-rust",
      "badge": "引擎观察",
      "badgeType": "engine",
      "date": "2026-11-30",
      "readTime": "6 分钟",
      "hotScore": 81,
      "tags": [
        "Bevy",
        "BSN",
        "Feathers",
        "引擎生态"
      ],
      "content": [
        {
          "type": "text",
          "title": "关键事实",
          "text": "生态 501 条目、1527 名贡献者；官方编辑器仍未发布，.bsn 可热重载格式开发中；Solari 光追标注为实验性。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「明年推出编辑器」被反复说了多年，这个坦诚提醒很实在：评估引擎要看已交付的东西，不看路线图。生态规模说明活跃度，但不代表任何单个插件成熟——挑依赖时仍要逐个验证维护状态。"
        }
      ]
    },
    {
      "id": "ct-godjam100",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "Godot Wild Jam #100 开题：9 天做一款 Godot 新游，12 月 20 日截止",
      "summary": "Godot Wild Jam #100 于 12 月 11 日 21:00（UTC）开题，12 月 20 日 21:00 截稿，给参与者 9 天时间用 Godot 做一款全新游戏，可单人也可最多 5 人组队， hosted on itch.io。主题与 wildcards 由社区在 Discord 投票产生，wildcards 为可选挑战、不计入评分，投票仅限参赛者，欢迎新手参与。",
      "image": "https://api.youthworkshub.org/media/2026/12/8b4c79a394744f658bcf00466904bbf4.jpg",
      "source": "Youth Works Hub",
      "url": "https://youthworkshub.org/37353",
      "badge": "赛事信息",
      "badgeType": "event",
      "date": "2026-12-11",
      "readTime": "4 分钟",
      "hotScore": 85,
      "tags": [
        "Godot Wild Jam",
        "Game Jam",
        "itch.io",
        "Godot"
      ],
      "content": [
        {
          "type": "list",
          "title": "赛程要点",
          "items": [
            "提交窗口：12/11 21:00 – 12/20 21:00 UTC，共 9 天",
            "单人 or 最多 5 人团队，引擎限 Godot（建议最新版）",
            "主题由社区投票产生，wildcards 可选且不计评分",
            " votings 仅限参赛者，截稿后 1 小时可修复致命 bug"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "适合新手的点在于 wildcards 不计评分——可以把额外挑战当实验场而不担心影响成绩。9 天赛程对在校生友好，想练完整流程的话，把它当一次「从主题到可玩提交」的闭环训练很合适。"
        }
      ]
    },
    {
      "id": "ct-reodesux",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "reodesuxz 免费素材 Game Jam #1：12 月 12–21 日，10 天做小游戏",
      "summary": "由像素/低模素材作者 reodesuxz 主办的首届 Free Asset Jam #1，提交期 12 月 12 日 21:00 至 12 月 21 日 21:00（JST），投票至 12 月 28 日。不限引擎（Godot/Unity/Unreal/GameMaker/PICO-8 皆可），可用其免费低模 3D 与像素素材包（GLB/FBX/OBJ/Blend 格式，可直接进 Godot 4），前三名获付费 3D 素材合集。",
      "image": "https://www.worldprogramming.org/storage/posts/thumbnails/274709-sqjIcaop.jpg",
      "source": "World Programming Society",
      "url": "https://www.worldprogramming.org/posts/join-my-first-game-jam-make-a-game-in-10-days-with-free-assets-dec-12-21-ewmts8",
      "badge": "赛事信息",
      "badgeType": "event",
      "date": "2026-12-12",
      "readTime": "4 分钟",
      "hotScore": 83,
      "tags": [
        "Free Asset Jam",
        "Game Jam",
        "免费素材",
        "新手友好"
      ],
      "content": [
        {
          "type": "list",
          "title": "参赛信息",
          "items": [
            "提交期 12/12–12/21（JST），投票至 12/28",
            "不限引擎，上传 itch.io 并加入 jam 页面即可",
            "免费素材含日式乡村、拉面摊、16×16 像素块等，GLB/FBX/OBJ/Blend 格式",
            "前三名获日本乡村 3D 素材合集，新手欢迎"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "素材作者自办 jam、用免费资产降低门槛，是社区良性循环的一种：参赛者省去找素材的时间，作者的作品也得到真实使用反馈。对想第一次参加 jam 的同学，这类「有现成资产」的场次最容易被完成。"
        }
      ]
    },
    {
      "id": "ct-tencent2027",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "腾讯 2027 校园招聘进行中：10000+ 岗位，含游戏与技术方向",
      "summary": "腾讯 2027 校园招聘正在推进，面向毕业时间 2026.01–2027.12 的海内外本硕博，开放 10000+ 岗位，覆盖技术、产品、市场、设计、职能与 AI 相关方向，含青云技术专项；工作地点含北上广深、成都、杭州、武汉及新加坡、美国、日本、英国等。岗位含游戏、微信、云、大模型等核心业务，招满即止。",
      "image": "",
      "source": "腾讯 2027 校招（中国矿业大学北京就业网）",
      "url": "https://jy.cumtb.edu.cn/Zhaopin/xiaozhao.html?type=1&id=3c0c1fb1-92bb-4575-d907-6cebf698f2b0",
      "badge": "招聘信息",
      "badgeType": "event",
      "date": "2026-12-08",
      "readTime": "4 分钟",
      "hotScore": 86,
      "tags": [
        "腾讯",
        "2027 校招",
        "游戏岗位",
        "青云计划"
      ],
      "content": [
        {
          "type": "text",
          "title": "招聘要点",
          "text": "面向 2026.01–2027.12 毕业的海内外本硕博，10000+ 岗位、投递无上限可换岗，含游戏/技术/AI 方向与青云技术专项，国内外多地可选。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "头部厂校招「招满即止」意味着时间窗比名额更关键，把简历和作品集提前备好比海投更重要。游戏方向岗位常看实际项目与引擎熟练度，在校期间做完整小游戏并公开Demo，比刷题更能体现匹配度。"
        }
      ]
    },
    {
      "id": "ct-delta-client",
      "category": "contest",
      "subcategory": "招聘·社招",
      "title": "《三角洲行动》客户端岗（新星引力计划）：UE4 射击玩法框架",
      "summary": "腾讯《三角洲行动》客户端开发工程师岗位（新星引力计划）在招，职责涵盖 UE4 射击类游戏玩法框架架构落地、核心战斗模块设计与复杂玩法实现、交互功能架构。要求熟练 C++ 与 UE4 引擎框架，熟悉 Gameplay/角色/输入/相机/网络同步等模块，有 3C、技能或动画深度优化经验者优先。",
      "image": "https://jobs.opennash.com/hiring-intelligence-og.png",
      "source": "OpenNash·腾讯招聘",
      "url": "https://jobs.opennash.com/companies/tencent-holdings/jobs/4f10bba5f973f6e9be4d",
      "badge": "招聘信息",
      "badgeType": "event",
      "date": "2026-12-07",
      "readTime": "4 分钟",
      "hotScore": 84,
      "tags": [
        "三角洲行动",
        "UE4",
        "客户端开发",
        "C++"
      ],
      "content": [
        {
          "type": "text",
          "title": "岗位要求",
          "text": "熟练 C++ 与 UE4 框架，熟悉 Gameplay、角色、输入、相机、网络同步；有 3C/技能/动画深度优化经验优先，需与策划协作跟进性能与体验。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "岗位描述把「网络同步」和「3C 优化」写进硬要求，反映成熟射击项目的门槛在手感与联机一致性，而非单纯功能实现。想对口的在校生，可以围绕 UE4 的 GameplayAbility 与网络复制做一两个可演示的小项目。"
        }
      ]
    }
  ]
};
