window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-06",
    "weekday": "星期日",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-06 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Valve 取消 2027 年 2 月 Steam 新品节；itch.io 同档期自办游戏节接盘",
      "Godot 基金会获 W4 主机移植技术全部产权，MIT 模板 2027 年铺开",
      "GDC 调查：34% 从业者两年内被裁，自研引擎份额升至 23%",
      "Fortnite 生态 v44.00 上线，Scene Graph 相机与生命伤害退出实验阶段",
      "Forma 用 1.7MB Rust 引擎替换无头 Blender；Ash 把 1.5B VLA 塞进 8GB Jetson",
      "Haru-122B 全双工语音开源；itch.io 游戏节与 12 月 Jam 报名持续，27 届校招开放"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "CLI 1.3.0 支持容器化 CI；Unity 7 alpha 镜像 uGUI 包，UI 工具链进入新版过渡期",
        "badge": "CLI 1.3 / UI 7",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "UEFN v44.00 相机与生命系统转正；Epic Japan 演示 MCP 驱动场景生成",
        "badge": "v44 / UE6",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "获 W4 Consoles 全部产权，PS5/Xbox 导出模板将以 MIT 免费提供",
        "badge": "主机移植",
        "color": "#478cbf"
      },
      {
        "name": "开源生态",
        "type": "工具",
        "status": "Forma 无头建模、Gaussian-Splat-Lite 网页 3DGS 与 UE 材质 DSL 同步活跃",
        "badge": "社区更新",
        "color": "#ff9800"
      }
    ]
  },
  "hero": {
    "id": "hero-nextfest-cancel",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "Valve 取消 2027 年 2 月新品节，独立游戏的春节档曝光窗口突然空了",
    "summary": "Valve 11 月 30 日在 Steamworks 公告取消原定 2027 年 2 月 22 日至 3 月 1 日的 Steam 新品节，理由是游戏、试玩版与 DLC 提交量暴涨造成审核积压，平台要重做活动机制与推荐陈列。已报名作品自动取消，12 月 8 日开发者问答一并延期，目标是赶 2027 年 6 月场。itch.io 两天后宣布同档期自办游戏节。对把半年宣发压在 2 月新品节的小团队，这是必须立刻改排期的变量。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-06-hero-nextfest.jpg",
    "source": "Steamworks 开发者公告 / 腾讯新闻",
    "date": "2026-12-01",
    "url": "https://news.qq.com/rain/a/20261201A07P0400",
    "readTime": 7,
    "hotScore": 96,
    "tags": [
      "Steam",
      "新品节",
      "独立游戏",
      "发行排期",
      "itch.io"
    ],
    "content": [
      {
        "title": "关键事实",
        "type": "list",
        "items": [
          "Valve 公告列出三项原因：新作与试玩版/DLC 数量暴涨致审核严重延迟；参展游戏增加需重新设计陈列与推荐；Steam Direct 新入驻开发者激增、上架筹备耗时变长",
          "2026 年 10 月新品节预估超过 7000 款免费 Demo 参展，比 6 月场增长 60% 以上，AI 披露标签占比显著上升（第三方统计口径不一）",
          "原定 12 月 8 日的新品节开发者问答同步延期；Valve 称改进方案包括增聘审核人力、首日个性化推荐与类型主题深挖工具",
          "itch.io 12 月 1 日宣布「New games, demos and more festival」，2027 年 2 月下旬举行，投稿 2 月 15 日 18:00 UTC 截止"
        ]
      },
      {
        "title": "判断",
        "type": "text",
        "text": "这次取消把「新品节 = 稳定曝光位」的默认假设打破了。中小团队更该把愿望单积累拆成日常更新、社区试玩与多个平台节点，而不是押注一场活动；同时也要看到 Valve 的审核积压本身就是内容供给过剩的直接后果。"
      }
    ]
  },
  "items": [
    {
      "id": "in-gdc-layoffs",
      "category": "industry",
      "subcategory": "行业调查·就业",
      "title": "GDC 第 15 次行业调查：34% 受访者两年内被裁，68% 的 AAA 团队过去一年减员",
      "summary": "Informa 发布的年末版游戏行业调查回收逾 2600 份回答，34% 的从业者过去两年经历过裁员，美国样本为 39%。被裁者中 54% 仍在找工作，27% 投过 100 份以上申请。生成式 AI 使用者升至 40%，但 55% 认为它对行业是负面影响。",
      "source": "GamesIndustry.biz / GDC 报告",
      "date": "2026-12-04",
      "url": "https://www.gamesradar.com/games/34-percent-of-game-devs-were-laid-off-in-the-past-2-years-gdc-survey-finds-and-over-80-percent-of-developers-are-concerned-about-their-future-in-games",
      "image": "https://cdn.mos.cms.futurecdn.net/4tdtkVgmaJHgyoSVaKiyhD-1920-80.jpg",
      "badge": "调查",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 94,
      "tags": [
        "GDC",
        "裁员",
        "行业调查",
        "生成式AI",
        "引擎份额"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "样本 2600 余人，63% 来自美国；79% 的被裁者只经历一次裁员，17% 两次、3% 三次以上",
            "68% 的 AAA 工作室受访者称所在公司过去 12 个月裁过人；整体 49% 的受访者目睹公司裁员",
            "引擎使用比例：虚幻从 42% 降至 35%，Unity 从 30% 降至 28%，自研引擎 19% 升至 23%，Godot 在独立工作室升至 11%",
            "QA 与社区支持岗位对生成式 AI 的负面评价达 76%，远高于行业平均"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "裁员数字之外更值得注意的是引擎份额的此消彼长：自研与 Godot 上升、商业引擎回落，说明团队正在用「降低授权与技术债」对冲不确定性。"
        }
      ]
    },
    {
      "id": "in-future-loss",
      "category": "industry",
      "subcategory": "财报·媒体生态",
      "title": "Future PLC 年亏 2.022 亿英镑，PC Gamer 与 GamesRadar+ 被划入「转型中」",
      "summary": "出版商 Future PLC 全年营收 7.104 亿英镑、同比降 4%，净亏损 2.022 亿英镑。公司在投资者 materials 中把 PC Gamer、GamesRadar+ 等游戏品牌归为「转型中」，并称搜索导流下滑使广告与电商收入承压；B2B 业务以 7500 万美元出售。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-05",
      "url": "https://gamesindustry.biz/media-publisher-future-says-its-gaming-brands-are-in-transition-as-it-posts-202m-loss",
      "image": "https://assetsio.gnwcdn.com/pc-gaming-show_DpqhYOR.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "财报",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "Future PLC",
        "PC Gamer",
        "媒体",
        "广告",
        "搜索流量"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "营收 7.104 亿英镑同比降 4%，调整后 EBITDA 1.801 亿英镑降 19%；2025 年同期为经营利润 1.219 亿英镑",
            "程序化广告收入降 26%，直客广告增 13%，电商导购收入降 18%；网站会话量较 2022 年 3 月约腰斩",
            "2026 年 700 万英镑成本节约主要来自裁员与合同重审，2027 年目标提高到 2000 万英镑",
            "PC Gamer 被当作转型样板：会员 5.2 万注册用户、10 万邮件订阅，品牌内容收入增长 4%"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "当媒体把「人类原创专业内容」写进战略，说明搜索分发的红利期确实结束了；对游戏开发者而言，媒体曝光渠道正在从搜索流量转向社群与视频，宣发要给渠道变化留出余量。"
        }
      ]
    },
    {
      "id": "in-yearend-newgames",
      "category": "industry",
      "subcategory": "市场观察·新品",
      "title": "年末 27 款新游扎堆上线，《蓝色星原：旅谣》一周后畅销榜跌至第 95 名",
      "summary": "中国经营报统计 12 月至少有 27 款新游登陆移动端或跨平台。蛮啾《蓝色星原：旅谣》11 月 26 日上线首日免费榜第 2，一周后畅销榜从最高第 33 跌至第 95、TapTap 评分 5.9；制作人内部信称项目流水已破亿、PC 端占首日收入六成以上。",
      "source": "腾讯新闻 / 中国经营报",
      "date": "2026-12-05",
      "url": "https://news.qq.com/rain/a/20261205A03YCZ00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-06-in-yearend.jpg",
      "badge": "市场",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "新游",
        "蓝色星原",
        "米哈游",
        "网易",
        "第二增长曲线"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "《蓝色星原：旅谣》从 2D 策略转向 3D 大世界 RPG，研发约 5 年，全球预约突破 3000 万",
            "米哈游《星布谷地》预约破 1000 万、网易《星绘友晴天》接近 1000 万，均主打生活模拟",
            "乐元素《白银之城》预约 2000 万，腾讯《异人之下》预约 5000 万；2027 年 1 月网易《无限大》预约超 2700 万",
            "受访分析师认为这批项目多在 2021—2022 年立项，如今集中兑现研发周期"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "首日冲榜和一周后留存是两套完全不同的能力。PC 端贡献六成收入也提醒团队：跨端发行不只是多一个平台，而是改变收入结构与分成成本。"
        }
      ]
    },
    {
      "id": "in-35-newgames",
      "category": "industry",
      "subcategory": "市场观察·排期",
      "title": "12 月至少 35 款新品开服，SLG 集中 10/14/17/24 四天上线",
      "summary": "游戏陀螺统计 12 月至少 35 款手游或 PC 新品上线，另有 18 款处于测试或计划明年初面世。腾讯《新三国：荣耀再起》《异人之下》、米哈游《星布谷地》、乐元素《白银之城》、B 站《三国志：王道天下》密集排期，SLG 成为最拥挤品类。",
      "source": "网易 / 游戏陀螺",
      "date": "2026-12-04",
      "url": "https://www.163.com/dy/article/LD2BKIIG052685Q5.html",
      "image": "",
      "badge": "排期",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "新游",
        "SLG",
        "腾讯",
        "米哈游",
        "乐元素"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "12 月至少 35 款新品上线，另有 18 款测试或明年初发布",
            "SLG 集中在 12 月 10、14、17、24 日四个节点，竞争窗口高度重叠",
            "头部厂商同时推出生活模拟、动漫 IP 改编等慢节奏产品，试图覆盖寒假与春节档",
            "统计口径为已公开定档的手游与 PC 新品，不含小型 Steam 独立游戏"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "所有团队都挑同一个“黄金档”时，档期就不再是优势而是成本。对小团队来说，错峰上线往往比挤进 12 月更容易拿到社区注意力。"
        }
      ]
    },
    {
      "id": "in-pubg-bankruptcy",
      "category": "industry",
      "subcategory": "工作室动态",
      "title": "PlayerUnknown Productions 破产文件披露：25 名全职员工解雇，后续项目约完成三成",
      "summary": "外媒依据荷兰公开破产登记指出，Brendan Greene 在阿姆斯特丹创立的 PlayerUnknown Productions 于 2026 年 8 月 18 日被法院裁定破产，12 月初被媒体集中披露。破产时约 25 名全职员工已被解雇，抢先体验作品《Prologue: Go Wayback!》销量不及预期、后续融资受挫。",
      "source": "游侠网（据 Kotaku / Eurogamer 整理）",
      "date": "2026-12-05",
      "url": "https://3g.ali213.net/news/html/1059511.html",
      "image": "",
      "badge": "动态",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "PlayerUnknown",
        "破产",
        "荷兰",
        "独立工作室",
        "融资"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "备案显示破产时约 25 名全职员工均已解雇，另有约 20 名承包商在备案前结束合作",
            "《Prologue: Go Wayback!》2026 年 6 月已转为永久免费并向玩家退款，与本次“法院裁定”不是同一新闻点",
            "Greene 曾规划三款作品与自研技术逐步逼近“3D 互联网”式大规模世界，后续项目破产时约完成三成",
            "细节来自外媒对法院文件与公开言论的整理，工作室与 Greene 尚未发布正式声明"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "技术愿景再宏大也扛不住现金流失速：把长期世界构想拆成可交付的小版本，比一次性押注“3D 互联网”更现实。"
        }
      ]
    },
    {
      "id": "in-tga-soul",
      "category": "industry",
      "subcategory": "展会·技术首发",
      "title": "TGA 预告 12 月 10 日首演名为「Soul」的新技术，官方尚未说明类别",
      "summary": "TGA 主持人 Geoff Keighley 12 月 4 日发文称，将在 12 月 10 日的颁奖礼上全球首演一项新技术，文案形容其「会真正改变你的未来」，配图是发光圆环与一个小写 c 标识。社交媒体推测指向区块链或 AI，官方未做任何确认。",
      "source": "Tech4Gamers",
      "date": "2026-12-04",
      "url": "https://tech4gamers.com/future-changing-technology-soul-the-game-awards-2026",
      "image": "https://tech4gamers.com/wp-content/uploads/2026/12/Soul-The-Game-Awards-2026.jpg",
      "badge": "会展",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 87,
      "tags": [
        "TGA",
        "Geoff Keighley",
        "技术首发",
        "2026年12月"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Keighley 称这是 TGA 历史上的首次技术首演，时间为太平洋时间 12 月 10 日",
            "配图标识被解读为 Coinbase 或生成式 AI 线索，但两种说法都只是社区猜测",
            "2026 年 TGA 定于北京时间 12 月 11 日上午举行，《巫师 4》等作品预计登场",
            "官方至今只放出图形与一句话文案，没有硬件或软件类型说明"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "在猜测被证实前不宜写成定论；技术首演本身说明游戏行业的内容发布形式正在从「游戏预告」扩展到底层工具与平台。"
        }
      ]
    },
    {
      "id": "ga-silver-city",
      "category": "games",
      "subcategory": "新游·公测定档",
      "title": "乐元素《白银之城》12 月 14 日全球公测，预约量突破 3000 万",
      "summary": "12 月 5 日晚乐元素为虚幻引擎 5 大世界侦探 ARPG《白银之城》举办前瞻特别节目，宣布 12 月 14 日全球公测，登陆 Android、iOS、PC 与 PS5。官网显示预约量已突破 3000 万，公测提供 100 抽以上新手福利，并公布与《开心消消乐》、柯南·道尔基金会的联动。",
      "source": "游民星空",
      "date": "2026-12-05",
      "url": "https://www.gamersky.com/news/202612/2261231.shtml",
      "image": "",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 92,
      "tags": [
        "白银之城",
        "乐元素",
        "UE5",
        "公测",
        "侦探"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "公测时间 2026 年 12 月 14 日，平台为 Android、iOS、PC、PlayStation 5",
            "1.0 版本包含大世界探索、侦探推理与即时动作战斗，美术灵感来自维多利亚时代",
            "官网预约量 3000 万以上；公测福利含 100 抽以上与五星角色登录赠送",
            "联动计划包括《开心消消乐》与柯南·道尔基金会，另有主题曲、手办与线下周边"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "大世界 + 侦探 + 动作的组合对内容生产是三重压力：开局预约量再高，也要看 1.0 版本能否把三种玩法拧成一条稳定循环。"
        }
      ]
    },
    {
      "id": "ga-kuro-unburning",
      "category": "games",
      "subcategory": "新作首曝",
      "title": "库洛首曝多人动作新作《不完全燃烧》，12 月 25 日技术测试仅支持 Windows",
      "summary": "12 月 3 日库洛游戏自研首款多人动作游戏《不完全燃烧》全球首曝 PV 与概念 CG，展示幻想工业风场景、高速追击与多人连线战斗。技术测试 12 月 25 日开启、仅支持 Windows。同日腾讯《金铲铲之战》PC 版开启 Beta 不删档测试，EA《钢铁侠》释出先导预告。",
      "source": "腾讯新闻",
      "date": "2026-12-04",
      "url": "https://news.qq.com/rain/a/20261204A04HYO00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-06-ga-kuro.jpg",
      "badge": "首曝",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "库洛游戏",
        "不完全燃烧",
        "多人动作",
        "技术测试",
        "金铲铲"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "《不完全燃烧》PV 与概念 CG 于 12 月 3 日首曝，技术测试 12 月 25 日开始且仅限 Windows",
            "游戏主打幻想工业风场景、高速追击与多人连线战斗，发售时间未公布",
            "腾讯《金铲铲之战》PC 版同日 Beta 不删档，支持账号数据互通与跨端匹配",
            "EA 旗下 Motive Studios 的《钢铁侠》同步发布先导预告，定位单人第三人称动作冒险"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "从鸣潮到多人动作，库洛在动作手感上的积累能否迁移到联网对战，12 月 25 日的技术测试比 PV 更能说明问题。"
        }
      ]
    },
    {
      "id": "ga-yanyun-dlss5",
      "category": "games",
      "subcategory": "运营·技术接入",
      "title": "《燕云十六声》二周年提「破界」，全球玩家破亿并接入 DLSS 5",
      "summary": "12 月 4 日网易《燕云十六声》举办二周年发布会，提出「破界」概念并宣布与杨紫琼合作。官方称全球累计玩家已突破 1 亿，11 月 24 日全面接入英伟达 DLSS 5、全球版本同步实装，该作同时获得 TGA 2026「最佳移动游戏」提名。",
      "source": "腾讯新闻",
      "date": "2026-12-05",
      "url": "https://news.qq.com/rain/a/20261205A08J1B00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-06-in-yanyun.jpg",
      "badge": "运营",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 91,
      "tags": [
        "燕云十六声",
        "网易",
        "DLSS 5",
        "二周年",
        "出海"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "二周年发布会 12 月 4 日举行，核心概念为「破界」，合作对象为杨紫琼",
            "全球累计玩家突破 1 亿；11 月 24 日全面接入 DLSS 5，全球版本同步实装",
            "获 TGA 2026 最佳移动游戏提名",
            "合作、技术接入与提名被放在同一场发布会中，属于典型的全球化运营组合拳"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把图形技术升级做成运营节点，比单独发一条驱动支持公告更容易让玩家感知；这也是国产武侠产品出海时对技术叙事的成熟用法。"
        }
      ]
    },
    {
      "id": "ga-wholesome",
      "category": "games",
      "subcategory": "展会·独立游戏",
      "title": "Wholesome Snack 2026 直播中直上两款新游，28 款作品密集排到 2027 年",
      "summary": "12 月 5 日 Wholesome Games 的年末展示活动上线，超过 25 款作品登场。Pataleo Games 的《Forager: Kingdoms》、Alientrap 的《Merky Bay》与 Teenage Astronauts 的《Mononoke Inn》首次公开；《Oomi’s Nook》与《The Regreening》在直播期间直接登陆 Steam。",
      "source": "MonsterVine",
      "date": "2026-12-05",
      "url": "https://monstervine.com/2026/12/wholesome-snack-2026-announcements-demos-release-dates",
      "image": "https://monstervine.com/wp-content/uploads/2026/11/Wholesome-Snack-2026.jpg",
      "badge": "展会",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 89,
      "tags": [
        "Wholesome Snack",
        "独立游戏",
        "Steam",
        "Forager",
        "展示会"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "展示于 12 月 5 日举行，第三方统计约 28 款作品，含 3 款新公开、2 款直播中首发",
            "《Oomi’s Nook》以 8000 多张手绘贴纸搭建房间，《The Regreening》围绕土壤与栖息地修复",
            "《Kitaria Fables 2》定档 2027 年 4 月 22 日，《Sandcastle》12 月 15 日，《Little Sheep Valley》2027 年 2 月 4 日",
            "同期 Humble Bundle 含 8 款游戏，收益用于 RAINN"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "直播中直接上架把「曝光—愿望单—购买」压缩到同一分钟，适合没有营销预算的小团队，但也意味着放弃评测期缓冲。"
        }
      ]
    },
    {
      "id": "ga-planet-no-more",
      "category": "games",
      "subcategory": "新游·Steam",
      "title": "《天体回收公司》12 月 5 日发售，最低 1GB 内存的增量式太空挖矿",
      "summary": "WiseMonkeES 开发的增量游戏《Planet No More》（天体回收公司）12 月 5 日发售，覆盖 Linux、macOS 与 Windows。玩家组建舰队、升级武器并将行星一层层剥落粉碎，最低配置仅需 Celeron 处理器与 1GB 内存，Steam 页面列出约 500MB 安装体积。",
      "source": "TheGameExtras",
      "date": "2026-12-05",
      "url": "https://thegameextras.com/game/planet-no-more",
      "image": "https://images.igdb.com/igdb/image/upload/t_720p/cod2za.jpg",
      "badge": "发售",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "Steam",
        "增量游戏",
        "独立游戏",
        "低配置",
        "12月新游"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "发行日 2026 年 12 月 5 日，平台为 Linux、macOS、Windows，开发 WiseMonkeES、发行 Gamersky Games",
            "核心循环为舰队与火炮升级、行星逐层破坏、科技树解锁更强武器",
            "最低配置 Intel Celeron、1GB RAM、Intel HD Graphics，约 500MB 存储空间",
            "该作与《GTA6》《战锤40K：战争黎明4》等同属 12 月发售窗口"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把硬件门槛压到 1GB 内存，是对增量品类受众分布的精准判断：玩法深度可以慢慢加，但第一次点开必须足够轻。"
        }
      ]
    },
    {
      "id": "ga-cube-tga",
      "category": "games",
      "subcategory": "展会·新作",
      "title": "《原子之心：The CUBE》确认亮相 TGA，主打会旋转重组的立方体内部世界",
      "summary": "TGA 创始人 Geoff Keighley 12 月 5 日确认，Mundfish 的《原子之心》宇宙衍生作《原子之心：The CUBE》将在 12 月 10 日 TGA 现场公开全新展示。本作是共享世界 RPG 射击游戏，巨型立方体持续旋转重组，内部地形与路线随之变化。",
      "source": "腾讯新闻",
      "date": "2026-12-05",
      "url": "https://news.qq.com/rain/a/20261205A0C76700",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-06-ga-cube.jpg",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 88,
      "tags": [
        "原子之心",
        "TGA",
        "Mundfish",
        "共享世界",
        "程序化地形"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Keighley 用「旋转」暗示玩法核心，称将带来全球首发全新展示",
            "《The CUBE》2025 夏日游戏节首次亮相，后归入原子之心宇宙，并非正统续作",
            "立方体各部位不断旋转改变组合，内部地形与行进路线随探索变化",
            "面向 PC 与主机开发，发售时间未公布"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把地形变化绑定到世界本身的运动，比随机生成更容易让玩家理解规则；TGA 的重点应该会放在这套机制的可读性上。"
        }
      ]
    },
    {
      "id": "en-godot-w4",
      "category": "engine",
      "subcategory": "引擎动态·Godot",
      "title": "Godot 基金会获 W4 主机移植技术全部产权，MIT 导出模板 2027 年铺开",
      "summary": "12 月 4 日 Godot 基金会宣布，W4 Games 把商业主机移植中间件 W4 Consoles 的完整所有权捐给基金会，包括源码、配套工具与基础设施。这套投入五年、数百万美元的技术已帮助数十款 Godot 游戏登陆主机；导出模板源码将以 MIT 许可免费开放，PS5 与 Xbox Series X|S 优先、Switch 推进中。",
      "source": "Godot 官方博客",
      "date": "2026-12-04",
      "url": "https://godotengine.org/article/godot-foundation-receives-donation-of-console-porting-technology-from-w4-games",
      "image": "https://godotengine.org/storage/blog/covers/godot-foundation-w4-games-consoles.jpg",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 95,
      "tags": [
        "Godot",
        "W4 Games",
        "主机移植",
        "MIT",
        "PS5",
        "Xbox"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "捐赠覆盖源码、工具与基础设施全部产权，W4 五年工程投入已服务数十款主机游戏",
            "导出模板源码以 MIT 许可免费提供（受其他协议约束的部分除外），基金会负责维护改进",
            "近阶段支持 PS5 与 Xbox Series X|S，Switch 仍在推进，整体 2027 年过渡铺开",
            "使用门槛不变：只有获得对应主机厂商授权的开发者可访问移植中间件"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "软件授权费归零，但主机厂商授权与认证成本不变。对已有 ID@Xbox 资格的团队，这条路在 2027 年可能变成真正的零软件成本主机路径。"
        }
      ]
    },
    {
      "id": "en-uefn-v44",
      "category": "engine",
      "subcategory": "引擎动态·UEFN",
      "title": "Fortnite 生态 v44.00 上线，Scene Graph 相机与生命伤害系统脱离实验阶段",
      "summary": "Epic 的 Fortnite Ecosystem v44.00 于 12 月 5 日上线：创作者可加入自定义可玩角色，Unreal Canvas 可生成绑定骨骼的角色网格；Scene Graph 相机 API、相机修饰器与生命伤害管线退出实验，相关岛屿可以发布。Unreal Assistant 支持在 UEFN 内直接使用 Claude Code、Codex、Cursor 等智能体。",
      "source": "Epic 开发者社区",
      "date": "2026-12-05",
      "url": "https://forums.unrealengine.com/t/fortnite-ecosystem-v44-00-coming-december-5/2876324",
      "image": "https://d3kjluh73b9h9o.cloudfront.net/original/4X/4/b/2/4b280f634b056c5ef927c55b924c348550827f02.png",
      "badge": "版本",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "UEFN",
        "Fortnite",
        "Scene Graph",
        "Unreal Assistant",
        "Verse"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "自定义角色可通过直接替换外观、Unreal Canvas 生成或导入绑定 Fortnite 骨骼的网格三种方式实现",
            "Scene Graph 相机、相机修饰器与生命伤害管线退出实验状态，可发布正式岛屿；导航、战利品池与地图 API 仍为实验",
            "Unreal Assistant 支持 Claude Code、Codex、Cursor、OpenCode，Python API 覆盖更多编辑器操作",
            "12 月 2 日后发布且永久替换玩家外观的岛屿不再获得参与度分成，老岛屿宽限至 2027 年 3 月 31 日"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "功能可用和商业模式可分是两回事：自定义角色给了表达自由，却改变了分成资格，创作者做玩法前要先算清规则账。"
        }
      ]
    },
    {
      "id": "en-unity-cli-130",
      "category": "engine",
      "subcategory": "工具链·Unity",
      "title": "Unity CLI 1.3.0 加入容器化 CI 初始化，可为 GitHub Actions 生成官方镜像工作流",
      "summary": "12 月 3 日发布的 Unity CLI 1.3.0 新增 `unity ci init --container`，可生成在 `unity/editor-base` 官方容器中运行全部任务的 GitHub Actions 工作流，构建 StandaloneLinux64。该版本同时调整多项 skill 名称、增加 `--dry-run` 检查云构建配置，并让 `unity doctor` 代理检查更细粒度。",
      "source": "Unity Releases",
      "date": "2026-12-03",
      "url": "https://unityreleases.com/updates/products/unity-cli/1.3.0",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "badge": "工具链",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "Unity CLI",
        "CI/CD",
        "GitHub Actions",
        "Headless Editor",
        "自动化"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "`unity ci init --container` 生成的工作流需要 Unity 6000.7+、自托管 Linux x64 runner 与浮动许可证服务器",
            "新增 `unity skill list` 显示版本、是否被修改以及落后发布版本多少",
            "云构建 targets 的创建与更新加入 `--dry-run`，可在不发请求的情况下打印将要提交的 body",
            "安全调整：`unity doctor` 不再输出登录用户的姓名与邮箱"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把「容器 + 无头编辑器 + 命令行 skill」连成一条链，意味着 Unity 项目的自动化门槛正在从写脚本降到选模板；这对做 CI 的学生团队尤其友好。"
        }
      ]
    },
    {
      "id": "en-unity-ugui",
      "category": "engine",
      "subcategory": "引擎源码·Unity 7",
      "title": "Unity 7 alpha 镜像 com.unity.ugui 包，uGUI 维护路径出现变化",
      "summary": "Unity Releases 12 月 5 日更新记录显示，Unity-Technologies 在 GitHub 上镜像了 `com.unity.ugui` 包，对应 Unity 7000.1.0a1。uGUI 作为长期存在但逐步被 UI Toolkit 接替的界面系统，其源码镜像到公开仓库，为排查兼容问题与提交修复提供了新的入口。",
      "source": "GitHub: Unity-Technologies/uGUI",
      "date": "2026-12-05",
      "url": "https://github.com/Unity-Technologies/uGUI",
      "image": "https://opengraph.githubassets.com/1/Unity-Technologies/uGUI",
      "badge": "源码",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Unity 7",
        "uGUI",
        "UI Toolkit",
        "开源",
        "GitHub"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "镜像仓库对应 Unity 7000.1.0a1 分支中的 com.unity.ugui 包",
            "uGUI 仍是大量存量项目的界面基础，UI Toolkit 则是 Unity 新项目的主推方向",
            "公开镜像便于开发者对照引擎内置包版本与社区修改",
            "该条目记录的是源码镜像更新，不代表 uGUI 功能路线变更"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "看到源码镜像不必立刻理解为「uGUI 回归」；更实际的用法是把它当作排查老项目 UI 兼容问题的第一手材料。"
        }
      ]
    },
    {
      "id": "en-ue6-no-blueprints",
      "category": "engine",
      "subcategory": "引擎路线·Unreal 6",
      "title": "Epic 确认 UE6 早期访问版也不含蓝图与 Actor 框架，迁移改走 Verse 与 Scene Graph",
      "summary": "Epic 更新了 UE6 路线说明：包括早期访问版在内的 UE6 将不提供 Blueprints 与 Actor Gameplay Framework，玩法改用 Verse 与 Scene Graph，这与 6 月「共存到 6.0」的计划不同。Epic 预期用 AI 让 UE5→UE6 转换可行，并已在 Fortnite 实验中把 2 万多个蓝图转成约 300 万行 Verse，性能与架构仍在评估。",
      "source": "New Runtime（据 Epic 官方说明）",
      "date": "2026-12-05",
      "url": "https://newruntime.com/posts/epic-says-unreal-engine-6-will-exclude-blueprints-b5135e",
      "image": "https://newruntime.com/og/field-notes.png",
      "badge": "路线",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "Unreal Engine 6",
        "Verse",
        "Scene Graph",
        "Blueprints",
        "AI 迁移"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "UE6 含 Early Access 版本均不提供 Blueprints 与 Actor Gameplay Framework，玩法以 Verse 与 Scene Graph 为主",
            "此前 6 月计划是蓝图与 Actor 在 Early Access 和 6.0 阶段继续共存，支持 UE5 项目增量升级",
            "Fortnite 实验中 AI 辅助把 2 万多个蓝图转写成约 300 万行 Verse，原型可用但性能、内存与架构尚在检查",
            "Epic 表示 UE5 仍会继续获得定向功能、修复与支持；UE6 AI 工具也在回灌 5.9 MegaJam Preview"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把 UE6 当成一次迁移决策而不是常规升级更准确：现在值得做的是梳理项目里蓝图与 Actor 框架的耦合点，而不是等自动转换工具成熟。"
        }
      ]
    },
    {
      "id": "en-cedec-ue6",
      "category": "engine",
      "subcategory": "技术分享·Unreal",
      "title": "CEDEC+KYUSHU 2026：Epic Japan 演示用 MCP 让大模型直接改 UE 场景与光照",
      "summary": "Epic Games Japan 的锹農健二郎在 CEDEC+KYUSHU 2026 上梳理 Unreal Engine 5 现状与 UE6 构想。演示案例中，开发者在终端用自然语言通过 MCP 驱动 UE 生成房间与整座城市，并按「波哥大上午 9:30 的紫色黄昏」一口气压亮太阳位置与色调；另展示了把 2 万多个蓝图转为约 300 万行 Verse 的 AI 辅助实验。",
      "source": "Saiga NAK",
      "date": "2026-12-02",
      "url": "https://saiganak.com/zh/event/cedec-kyushu-2026-epicgames-unrealengine-session",
      "image": "https://i0.wp.com/uploads.saigacdn.com/2026/11/cedec-kyushu-2026-epicgames-unrealengine-session-00.jpg?resize=1200,630",
      "badge": "技术分享",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 93,
      "tags": [
        "Unreal Engine 6",
        "MCP",
        "Verse",
        "AI 工具",
        "CEDEC"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "MCP 案例可让大模型在 UE 中按边界、分区、地理特征与道路布局生成城市，再由人工调细节",
            "光照可通过自然语言指定地点、时间与色调一次性批量修改",
            "Epic 用 AI 辅助把 Fortnite 原型中 2 万多个蓝图转写成约 300 万行 Verse，性能与架构仍在评估",
            "UE6 方向强调 Verse 优先、模块化与 AI 可操作性，UE5 仍会继续获得功能与支持"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "「AI 自动转换」目前仍是实验结论，不应写进迁移计划；可以现在就做的是把场景生成与调光这类重复劳动先交给 MCP。"
        }
      ]
    },
    {
      "id": "os-forma",
      "category": "opensource",
      "subcategory": "开源工具·3D 建模",
      "title": "Forma：1.7MB 纯 Rust 无头建模引擎，把 Blender 脚本替换成 4 工具 MCP",
      "summary": "wrong-nebula/forma 12 月 2 日创建，两天内 star 增长数千。它是一套面向 AI 智能体的纯 Rust 无头多面体建模引擎，原生二进制约 1.7MB、WASM 约 0.8MB，提供声明式 Forma-Pipe 语言、语义选择器、严格流形布尔运算与四工具 MCP 服务，可直接导出 GLB/STL/STEP。",
      "source": "GitHub: wrong-nebula/forma",
      "date": "2026-12-03",
      "url": "https://github.com/wrong-nebula/forma",
      "image": "https://opengraph.githubassets.com/1/wrong-nebula/forma",
      "badge": "开源",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 94,
      "tags": [
        "Rust",
        "Blender",
        "MCP",
        "程序化建模",
        "GLB"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "仓库 2026-12-02 创建，GPL-3.0，最新发布 v0.4.4，可通过 npx 免安装使用",
            "项目自测的 8 模型 CSG + GLB 导出为 15.3ms、6.1—13.5MB 内存，对比 headless Blender 5.3 的 1306.8ms、223MB",
            "Forma-Pipe 支持 box | bevel | shell | cut 等链式操作与 top_rim、outer_rim 等语义选择器",
            "MCP 只暴露 eval、inspect、tx、export 四个工具，约 900 token 描述"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "性能数字来自项目自测，需要独立复现；但把「工具描述压缩到 900 token」这条设计思路，对做智能体工具链的人更值得借鉴。"
        }
      ]
    },
    {
      "id": "os-totk-recomp",
      "category": "opensource",
      "subcategory": "开源项目·逆向",
      "title": "totk-pc-recomp：把《旷野之息》静态重编译到 x86-64，自带 Vulkan 渲染器",
      "summary": "GitHub 项目 valentderah/totk-pc-recomp 提供《塞尔达传说：旷野之息》的静态重编译方案，可把原版游戏转换为原生 Windows 与 Linux x86-64 程序，并使用 Vulkan 渲染器。项目明确说明不包含游戏文件，属于针对已有资产的兼容性工程实践。",
      "source": "GitHub: valentderah/totk-pc-recomp",
      "date": "2026-12-05",
      "url": "https://github.com/valentderah/totk-pc-recomp",
      "image": "https://opengraph.githubassets.com/1/valentderah/totk-pc-recomp",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "静态重编译",
        "Vulkan",
        "模拟器",
        "逆向工程",
        "Linux"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "项目目标是把原版游戏静态重编译为 Windows/Linux 原生 x86-64 二进制",
            "使用自研 Vulkan 渲染器替代原有图形栈",
            "仓库声明不包含任何游戏文件，需使用者自行提供合法资产",
            "近一周在 GitHub 游戏类趋势榜持续上升"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "静态重编译与模拟器的差别在于「翻译一次、原生运行」，这条路线对研究老游戏长期可玩性有技术价值，但合规边界完全取决于是否自带资产。"
        }
      ]
    },
    {
      "id": "os-dreamshader",
      "category": "opensource",
      "subcategory": "开源工具·材质",
      "title": "DreamShader 用领域专用语言写 Unreal 材质，目标是给材质逻辑一套可读语法",
      "summary": "GitHub 项目 TypeDreamMoon/DreamShader 用 C++ 实现了一套 Unreal Engine Material DSL：开发者用更接近编程语言的方式描述材质节点与连接，再由工具生成引擎内材质。对需要批量产出或版本管理材质逻辑的团队，这种方式比纯节点连线更容易做 diff 与复用。",
      "source": "GitHub: TypeDreamMoon/DreamShader",
      "date": "2026-12-05",
      "url": "https://github.com/TypeDreamMoon/DreamShader",
      "image": "https://opengraph.githubassets.com/1/TypeDreamMoon/DreamShader",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Unreal Engine",
        "材质",
        "DSL",
        "C++",
        "工具链"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "项目定位为 Unreal Engine Material DSL，用自定义语言表达材质逻辑",
            "实现语言为 C++，面向需要程序化生成材质的开发者",
            "DSL 形式的代码更容易纳入版本控制与自动化审查",
            "项目仍在早期，接口与兼容性以仓库当前文档为准"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "节点图适合看单次效果，DSL 适合看长期演进；两者并不冲突，把材质逻辑文本化是值得关注的方向。"
        }
      ]
    },
    {
      "id": "os-gsplat-lite",
      "category": "opensource",
      "subcategory": "开源工具·3DGS",
      "title": "Gaussian-Splat-Lite：面向 Three.js 的轻量 3DGS 渲染器，支持 WebGPU 与 WebGL2",
      "summary": "WilliamLiu-1997/Gaussian-Splat-Lite 是 2026 年新开的 3D Gaussian Splatting 渲染项目，基于 Three.js，同时支持 WebGPU 与 WebGL2。项目支持 PLY、SPZ 等格式、流式 LOD（含 SOG、RAD、LCC2），目标是在网页端以较低接入成本渲染大规模高斯泼溅场景。",
      "source": "GitHub: WilliamLiu-1997/Gaussian-Splat-Lite",
      "date": "2026-12-05",
      "url": "https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite",
      "image": "https://opengraph.githubassets.com/1/WilliamLiu-1997/Gaussian-Splat-Lite",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "3D Gaussian Splatting",
        "Three.js",
        "WebGPU",
        "WebGL2",
        "LOD"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "项目基于 Three.js 提供高性能 3DGS 渲染，同时支持 WebGPU 与 WebGL2 后端",
            "支持 PLY、SPZ 文件格式与流式 LOD，包含 SOG、RAD、LCC2 等方案",
            "2026 年新建仓库，近一周在渲染类开源榜持续上升",
            "浏览器端可直接集成，避免为 3DGS 单独搭建原生查看器"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "3DGS 正从「离线重建展示」走向网页实时场景，格式与流式 LOD 支持比单点渲染性能更能决定它能否进产品。"
        }
      ]
    },
    {
      "id": "os-canyon-glass",
      "category": "opensource",
      "subcategory": "开源游戏·Three.js",
      "title": "Canyon of Glass：单页 Three.js 飞行游戏把整座城市压进 InstancedMesh 与 shader",
      "summary": "ppolydoras/canyon-of-glass 是一个浏览器飞行游戏仓库：城市由固定种子生成，数千栋楼用少数 InstancedMesh 绘制，窗户、玻璃反射、雾、雨与夜间灯光都由共享 uniform 的着色器逐像素计算，交通粒子完全在 GPU 上移动，在中端手机上保持 60fps。",
      "source": "GitHub: ppolydoras/canyon-of-glass",
      "date": "2026-12-05",
      "url": "https://github.com/ppolydoras/canyon-of-glass",
      "image": "https://opengraph.githubassets.com/1/ppolydoras/canyon-of-glass",
      "badge": "开源",
      "badgeType": "games",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Three.js",
        "InstancedMesh",
        "Shader",
        "GPU 粒子",
        "移动端性能"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "城市由固定种子生成，所有玩法随机流分离，升级加入战利品不会改变后续关卡种子",
            "建筑外观依赖共享 uniform shader 而非几何细节，交通为 GPU 上移动的粒子集合",
            "飞行过程以 10Hz 记录，二次差分 + 变长整数编码约 10 字节/样本，5 分钟回放压缩后约 20KB",
            "首帧前预编译所有 shader、按 60fps 目标做自适应分辨率、移除触屏 HUD 实时模糊后，1% low 回到 60fps"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "这份代码最值得抄的不是渲染技巧，而是把回放格式、每日种子与自动录预告片三件事建立在同一份确定性记录上。"
        }
      ]
    },
    {
      "id": "os-three-pathtracer",
      "category": "opensource",
      "subcategory": "开源工具·渲染",
      "title": "three-gpu-pathtracer：基于 three-mesh-bvh 的 Three.js 路径追踪渲染工具集",
      "summary": "gkjohnson/three-gpu-pathtracer 在 Three.js 之上提供路径追踪渲染器与工具，底层依赖 three-mesh-bvh 加速结构。项目已有约 2.1 万 star，近 90 天发布 5 个版本，适合需要在浏览器里做高质量离线感渲染、又不想自建 BVH 与采样管线的开发者。",
      "source": "GitHub: gkjohnson/three-gpu-pathtracer",
      "date": "2026-12-05",
      "url": "https://github.com/gkjohnson/three-gpu-pathtracer",
      "image": "https://opengraph.githubassets.com/1/gkjohnson/three-gpu-pathtracer",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "路径追踪",
        "Three.js",
        "BVH",
        "WebGL",
        "渲染"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "项目为 Three.js 提供路径追踪渲染器与配套 Utilities",
            "底层使用 three-mesh-bvh 做包围体层级加速，提升复杂场景求交效率",
            "仓库约 2.1 万 star、5.1 千 fork，最近版本在 11 天内发布",
            "MIT 许可，社区文件完整，适合作为网页端高质量渲染的基线"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "路径追踪进浏览器的瓶颈往往不是算法而是资产规模；先用 BVH 成熟的项目打底，比自己从零写求交更省时间。"
        }
      ]
    },
    {
      "id": "tu-unreal-pcg",
      "category": "tutorials",
      "subcategory": "官方教程·PCG",
      "title": "Epic 社区教程：在洞穴中用 PCG 框架算凹陷区域，从简单设置走到嵌套循环",
      "summary": "Epic 开发者社区上线社区教程《正在洞穴中生成点 — PCG》，演示如何用虚幻引擎程序化内容生成框架计算凹陷区域：从最简单的设置起步，逐步加入核心流程、嵌套循环，并给出几种把系统扩展到自己用途的方法。",
      "source": "Epic 开发者社区",
      "date": "2026-12-05",
      "url": "https://dev.epicgames.com/community/learning/tutorials/37dKo/unreal-engine-pcg",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Unreal Engine",
        "PCG",
        "程序化生成",
        "官方教程",
        "洞穴"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "教程主题是用 PCG 框架在洞穴环境中生成分布点",
            "内容从基础设置开始，逐步引入核心流程与嵌套循环",
            "教程由社区作者制作并发布在 Epic 官方学习平台",
            "配套视频在原论坛帖中给出，方便对照节点配置"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "PCG 的学习曲线主要在「如何把空间条件翻译成节点图」，这类从单一场景出发的教程比泛泛介绍节点列表更有效。"
        }
      ]
    },
    {
      "id": "tu-unity-shader",
      "category": "tutorials",
      "subcategory": "技术解析·Shader",
      "title": "Unity 着色器编译链路拆解：一个 HLSL 文件如何变成上千个平台变体",
      "summary": "Incredibuild 的技术文章梳理 Unity 着色器从 GPU 管线到构建耗时：Caching Shader Preprocessor 负责预处理与缓存，DirectX 走 FXC，其他 API 先由 FXC 编译再用 HLSLcc 交叉编译为 GLSL、Metal 或 SPIR-V。真正的瓶颈是关键字组合带来的变体乘积。",
      "source": "Incredibuild",
      "date": "2026-12-05",
      "url": "https://www.incredibuild.cn/blog/shaders-and-the-unity-shader-compiler-from-the-gpu-pipeline-to-faster-builds",
      "image": "https://www.incredibuild.cn/wp-content/uploads/2026/12/shader_output.png",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "Unity",
        "Shader",
        "HLSLcc",
        "变体",
        "构建优化"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "现代 GPU 用顶点与片段着色器并行处理几何与像素，HLSL/GLSL 是主要编写语言",
            "Unity 的 Caching Shader Preprocessor 缓存中间数据，加速同一着色器的多变体编译",
            "非 DirectX 平台由 FXC 编译后再经 HLSLcc 转为 GLSL、Metal、SPIR-V",
            "雾效、光照贴图、实例化、阴影等关键字的组合数相乘，是变体数量爆炸的根因"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "优化着色器编译要先统计关键字组合，而不是盲目改代码；把变体数量当成构建指标管理，往往比改一行 shader 更有效。"
        }
      ]
    },
    {
      "id": "tu-threejs-flight",
      "category": "tutorials",
      "subcategory": "实战拆解·浏览器游戏",
      "title": "用 Three.js 做每日飞行游戏：固定种子、GPU 交通与 20KB 的 5 分钟回放",
      "summary": "DEV Community 作者拆解 Canyon of Glass 的实现：城市用固定种子生成，所有玩法随机流彼此隔离；飞行以 10Hz 记录，位置用分米级二次差分、角度用毫弧度并打包为变长整数，5 分钟回放 gzip 后约 20KB；同一份记录支撑坠机回溯、好友幽灵车与自动录制的每日视频。",
      "source": "DEV Community @ppolydoras",
      "date": "2026-12-05",
      "url": "https://dev.to/ppolydoras/a-whole-city-in-one-page-building-a-daily-flight-game-with-threejs-2144",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Three.js",
        "确定性随机",
        "回放压缩",
        "性能",
        "GitHub Actions"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "每个 gate 的额外内容使用子种子，新增战利品不会 shifting 后续关卡布局",
            "Daily Run 的种子取自日期，同一路线在所有设备一致，可分享类 Wordle 的成绩网格",
            "自适应分辨率按 60fps 目标判断而非固定阈值，配合首帧前编译 shader 与移除触屏模糊，1% low 提升到 60fps",
            "GitHub Action 每天用无 GPU 的 headless 浏览器 + 自动驾驶录制素材，ffmpeg 生成竖版视频"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把「游戏记录格式」设计成公共基础设施，一次投入同时服务回放、竞速与宣发；这种复用思路比多写三个功能更划算。"
        }
      ]
    },
    {
      "id": "tu-frame-budget",
      "category": "tutorials",
      "subcategory": "性能实战·Go",
      "title": "16.6ms 帧预算实战：用零分配测试守住每帧更新的稳态",
      "summary": "GopherForge 的教程以 16.6ms 帧预算为目标，主张把「稳态零分配」写成可执行测试：预热后使用 `testing.AllocsPerRun(100, w.Update)` 断言每次更新分配次数为 0；粒子与子弹用 free list 复用槽位；再用 benchmark、pprof 与 execution trace 定位分配与 GC 重叠的慢帧。",
      "source": "GopherForge",
      "date": "2026-12-05",
      "url": "https://gopherforge.app/learn/gamedev.frame-budget",
      "image": "https://gopherforge.app/courses/gamedev/opengraph-image",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "帧预算",
        "Go",
        "零分配",
        "pprof",
        "游戏循环"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "free list 在容量达到工作集后不再分配，遍历稠密 slice 也更利于 CPU 缓存",
            "跨 goroutine 的对象用 sync.Pool，单线程循环优先用 free list 以保持确定性",
            "测试断言必须精确为 0，避免 Go 版本改变逃逸分析后出现假通过",
            "用固定种子的脚本场景做 benchmark，并配 `-cpuprofile`、`-memprofile`、`-trace` 交叉分析"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "性能优化最容易停在「测了一次」；把它变成会失败的测试，才是能长期守住 16.6ms 预算的做法。"
        }
      ]
    },
    {
      "id": "tu-ue58-webgpu",
      "category": "tutorials",
      "subcategory": "实战教程·WebGPU",
      "title": "UE5.8 HTML5/WebGPU 打包指南：从像素流转向浏览器原生渲染",
      "summary": "技术文章拆解 UE5.8 的 HTML5 打包链路：相比像素流需要高性能 GPU 服务器并承担视频延迟，HTML5 方案把引擎编译为 WebAssembly、渲染调用走浏览器 WebGPU，在用户设备本地完成。文章覆盖环境准备、项目设置、打包命令、本地部署与白屏排查。",
      "source": "尧图网络",
      "date": "2026-12-05",
      "url": "http://www.mtrt.cn/news/29986",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "UE5.8",
        "HTML5",
        "WebGPU",
        "WebAssembly",
        "像素流"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "像素流方案画质高但需常驻 GPU 服务器，且受带宽与网络延迟影响",
            "HTML5 原生方案用 Wasm 承载引擎逻辑、WebGPU 承担渲染，关闭页面即结束运算",
            "WebGPU 相比 WebGL 更接近 Vulkan/Metal/DX12 抽象，支持计算着色器与 WGSL",
            "实战部分包含环境准备、打包命令、本地部署与常见白屏/加载卡住排查"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "WebGPU 让「UE 场景直接跑在浏览器」从演示变成可落地路线，但兼容性排查仍是第一道门槛，先做小场景验证再上项目。"
        }
      ]
    },
    {
      "id": "tu-urp-grass",
      "category": "tutorials",
      "subcategory": "实战教程·URP",
      "title": "URP 风格化草地实战：Shader Graph 与 HLSL 混合，用 GPU Instancing 压 Draw Call",
      "summary": "教程从零搭建 URP 下的风格化草地：先用 Shader Graph 与 HLSL 混合方式写基础颜色、形状与摆动，再引入 GPU Instancing 解决大规模植被的 Draw Call 瓶颈，最后处理与场景光影、风场的配合，目标是在移动端与大场景中兼顾表现和帧率。",
      "source": "编程知识（hqwc）",
      "date": "2026-12-05",
      "url": "http://www.hqwc.cn/a/838605.html",
      "image": "",
      "badge": "教程",
      "badgeType": "tutorials",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Unity",
        "URP",
        "Shader Graph",
        "GPU Instancing",
        "植被"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "纯 PBR 草叶在移动端会带来上千 Draw Call，风格化路线更重视色彩层次与摆动韵律",
            "Shader Graph 便于快速搭建视觉效果，HLSL 负责需要精细控制的采样与计算",
            "GPU Instancing 是大规模植被渲染的关键手段，需与阴影和风场一起设计",
            "适用面覆盖从 Shader 新手到场景优化阶段的学习者"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "风格化不是降低质量，而是把预算从物理精确转移到可读的层次与节奏；对移动端团队，这条路线通常比堆贴图更快见效。"
        }
      ]
    },
    {
      "id": "ai-haru",
      "category": "ai",
      "subcategory": "AI 模型·语音交互",
      "title": "higurashi 开源 Haru-122B：1220 亿参数全双工语音模型，边听边说每 133ms 一拍",
      "summary": "日本公司 higurashi 12 月 4 日开源 Haru-122B-A10B-Preview：基于 Qwen3.5-122B-A10B 的全双工语音到语音模型，总参数 1220 亿、每次推理激活约 100 亿。它每 133 毫秒接收一段音频并同时输出语音与文本，可被打断、会附和与笑声；权重以 Apache 2.0 开放，支持 9 种语言与声音克隆。官方强调它仍是微调未稳定的预览版。",
      "source": "higurashi 官方",
      "date": "2026-12-04",
      "url": "https://higurashi.ai/haru122b",
      "image": "https://www.higurashi.ai/haru122b/social.png",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "全双工语音",
        "MoE",
        "声音克隆",
        "Apache 2.0",
        "游戏 NPC 对话"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "模型基于 Qwen3.5-122B-A10B，1220 亿总参数、约 100 亿激活参数的 MoE 架构",
            "每 133 毫秒处理一次音频块，同时生成语音与文字；音频编解码使用 VibeVoice，声码用 MeanFlow 头",
            "权重 Apache 2.0 允许商用，支持 9 种语言，提供 3 秒至 3 分钟参考音频的声音克隆",
            "官方标注为研究预览：回复质量与稳定性仍有波动，计划 12 月中旬发布更稳定的 V1"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "全双工语音把「等你说完再回答」的助手范式换成了可打断的对话节拍，对 NPC 与虚拟人原型很有吸引力；但预览版的事实可靠性不足，离产品化还有明显距离。"
        }
      ]
    },
    {
      "id": "ai-ash",
      "category": "ai",
      "subcategory": "AI 模型·端侧智能体",
      "title": "Multiverse 发布 Ash：1.5B 视觉-动作模型塞进 8GB Jetson，决策约 230ms",
      "summary": "12 月 4 日 Multiverse Computing 发布 Ash，用 CompactifAI 把 Physical Intelligence 的开源 π0.5（3.62B 参数）压缩约 60%，得到 Ash-Droid 1.51B 与 Ash-Libero 1.46B 两个版本。官方测试显示其在 8GB Jetson Orin Nano Super 上以约 2.9GB 内存运行、单次决策 221—230ms；模拟基准分数高于原版，但尚无真实机器人对照。",
      "source": "Multiverse Computing",
      "date": "2026-12-04",
      "url": "https://multiversecomputing.com/resources/ash-first-optimized-model-physical-ai-robotics",
      "image": "https://cdn.sanity.io/images/ls8k7ser/production/6bf1fb7605936de1b8d8ef35d16d9346a1ccd36f-3225x2150.jpg?w=1200&h=630&fit=crop",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "端侧模型",
        "VLA",
        "机器人",
        "模型压缩",
        "Jetson"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Ash-Droid 为通用版（1.51B/3.02GB），Ash-Libero 为桌面操作专精版（1.46B/2.92GB）",
            "官方自测：MolmoSpaces 30.8% vs 原版 20.5%，RoboLab 41.8% vs 30.6%，LIBERO-PRO 58.1% vs 53.7%",
            "在 8GB Jetson Orin Nano Super 上原版全精度无法装入，Ash 约 230ms/次决策、峰值内存约 2.9GB",
            "作者明确说明增益主要来自针对性微调，压缩与教师蒸馏本身只达到与原版持平"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "「更小所以更强」并不成立，收益来自再训练；端侧模型真正的价值是把决策闭环从网络依赖中解放出来。"
        }
      ]
    },
    {
      "id": "ai-modalith",
      "category": "ai",
      "subcategory": "AI 工具·引擎桥接",
      "title": "Modalith 0.36.1 发布：一个桌面应用对话 Unreal、Unity、Godot、Bevy 与 Three.js",
      "summary": "unity-mcp.dev 站点显示 Modalith 0.36.1 于 12 月 4 日发布，提供桌面应用与 CLI 两种形态：安装后自动为 Unreal、Unity、Godot、BRUTAL、Bevy、Three.js 接入插件，用户指向项目目录后用自然语言描述需求，可看到每次工具调用的实时视图、聊天记录与用量。",
      "source": "Modalith / ai-game.dev",
      "date": "2026-12-04",
      "url": "https://unity-mcp.dev/zh-hans/download",
      "image": "https://ai-game.dev/og/download.jpg?v=37c29cb23b27",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 89,
      "tags": [
        "MCP",
        "Unity",
        "Unreal",
        "Godot",
        "AI Agent"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "桌面应用支持 Windows、macOS（Apple 芯片与 Intel）与 Linux，CLI 需 Node.js 22+",
            "CLI 安装命令为 `npm install -g @baizor/gamedev`，与桌面应用共用账号与额度",
            "支持语音输入、聊天记录、工具调用实时视图与自动更新",
            "同一个订阅覆盖多引擎，插件由应用自动安装与连接"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "多引擎统一接入的价值在于减少上下文切换；但把编辑器控制权交给智能体前，仍要把版本管理和改动审查流程准备好。"
        }
      ]
    },
    {
      "id": "ai-agentnoodle",
      "category": "ai",
      "subcategory": "AI 工具·叙事原型",
      "title": "AgentNoodle：一次行动让 2—4 个在场 NPC 各自回应，对话里直接建世界",
      "summary": "DeepSeek Harness 插件 AgentNoodle 把 LazyNoodle 改造成可对话建世界的叙事工具：一次行动会让 AI 挑选 2—4 个在场 NPC 分别回应，每条消息带说话人头像；支持多世界存档、SillyTavern 角色卡导入与本地 JSON 持久化，还可通过插件扩展绘图 API 实现动态表情动作。",
      "source": "DSH Plugin Hub",
      "date": "2026-12-05",
      "url": "https://dshpluginhub.ai/en/plugins/dsh-agentnoodle",
      "image": "https://dshpluginhub.ai/og-v2.jpg",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "NPC 对话",
        "叙事原型",
        "DeepSeek",
        "Agent",
        "游戏写作"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "一次行动触发 2—4 个在场 NPC 的独立回应，并各自渲染",
            "世界、地点、NPC 与角色存档相互隔离，支持在对话中创建与修改",
            "兼容 SillyTavern V1/V2/V3 角色卡，可直接迁移 LazyNoodle 世界目录",
            "以 JSON 文件本地持久化，新增地点会自动注册进地点库"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "群像反应机制很适合快速验证 NPC 对话密度；不过它生成的是叙事原型，离可控的游戏状态机还有一段工程距离。"
        }
      ]
    },
    {
      "id": "ai-unitymcp",
      "category": "ai",
      "subcategory": "开源 AI·运行时智能体",
      "title": "Unity-MCP 把大模型接进编译后的游戏，运行时驱动 NPC 与实时调试",
      "summary": "AgentIndex 收录的 ivanmurzak/Unity-MCP 已有约 4.8k star，Apache-2.0 许可。它把 Claude、Cursor、Windsurf 等 MCP 客户端连到 Unity 编辑器，README 还强调可在编译后的游戏内运行，用于动态 NPC 行为与实时调试；支持多模型供应商、stdio 与 HTTP 两种连接方式。",
      "source": "AgentIndex / GitHub",
      "date": "2026-12-05",
      "url": "https://agentindex.app/en/tool/ivanmurzak-unity-mcp/",
      "image": "https://agentindex.app/en/tool/ivanmurzak-unity-mcp/opengraph-image/",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Unity MCP",
        "运行时 AI",
        "NPC",
        "调试",
        "开源"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "工具同时覆盖编辑器与编译后游戏，可用于运行时 AI 与调试",
            "内置资源、材质、代码与日志工具集，并允许项目代码注册自定义 MCP 工具",
            "支持 Anthropic、OpenAI、DeepSeek、Microsoft 等多家模型提供商",
            "稳定性表覆盖 Unity 2022.3、2023.2 与 6000.3，其他版本需自行验证"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把 LLM 放进发布后的游戏意味着成本、延迟与隐私都要重新算；做原型可用，上线前必须给调用加上预算与降级策略。"
        }
      ]
    },
    {
      "id": "ai-cognition",
      "category": "ai",
      "subcategory": "AI 产业·智能体",
      "title": "Cognition 融资超 30 亿美元、估值 780 亿，Devin 转向「常驻同事」模式",
      "summary": "12 月 3 日 Cognition 宣布完成超过 30 亿美元融资，估值 780 亿美元，由 Founders Fund、General Catalyst、Lightspeed、Khosla 与 Avenir 领投。公司称自上轮以来 Devin 每日合并 PR 增长 95%，年化收入从近 9 亿美元升至 14 亿美元以上，并推出可持续负责某一代码领域的 Devin Bots。",
      "source": "Cognition 官方博客",
      "date": "2026-12-04",
      "url": "https://cognition.ai/blog/cognition-at-78b",
      "image": "",
      "badge": "AI",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "Devin",
        "Cognition",
        "编程智能体",
        "融资",
        "Devin Bots"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "新一轮融资超 30 亿美元、估值 780 亿美元，较 9 月的 480 亿显著提高",
            "Devin 每日合并 PR 自上一轮以来增长 95%，年化收入从近 9 亿升至超 14 亿美元",
            "Devin Bots 被定位为持续负责某个软件领域的「同事」，约 20% 会话涉及安全任务",
            "官方公布的客户包括 NVIDIA、奔驰、高盛、花旗与 NASA；数据均为公司自述"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "工具形态从「派任务」变成「常驻负责」，对工程团队意味着审查机制要前置；估值数字本身不宜外推到游戏开发场景。"
        }
      ]
    },
    {
      "id": "co-itch-festival",
      "category": "contest",
      "subcategory": "赛事·游戏节",
      "title": "itch.io 自办游戏节接档取消的 2 月新品节，投稿截止 2027 年 2 月 15 日",
      "summary": "itch.io 12 月 1 日宣布举办「New games, demos and more festival」，2027 年 2 月下旬举行，投稿截止 2 月 15 日 18:00 UTC。未发布新作与已发布游戏的重大更新均可参加，草稿或受限状态页面也能先报名；规则禁止批量生成的低质 AI 页面，并要求所有页面做 AI 披露。",
      "source": "GIGAZINE",
      "date": "2026-12-02",
      "url": "https://www.gigazine.net/gsc_news/en/20261202-itch-io-announces-indie-game-festival-steam-cancellation",
      "image": "https://i.gzn.jp/img/2026/12/02/itch-io-announces-indie-game-festival-steam-cancellation/00_m.png",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 92,
      "tags": [
        "itch.io",
        "游戏节",
        "AI 披露",
        "独立游戏",
        "2027年2月"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "投稿 2026 年 12 月 1 日开放，2027 年 2 月 15 日 18:00 UTC 截止，活动在 2 月下旬举行",
            "接受首次发布作品，也接受带「Major Update」开发日志的重大更新",
            "草稿与受限页面可提前提交，活动开始前补齐描述、截图与可玩版本即可",
            "禁止批量 AI 生成页面与垃圾投稿，但传统 NPC 寻路、程序生成关卡不要求 AI 披露"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "规则里「允许先交草稿页」这一点很实用：学生团队可以先把截止日期占住，再慢慢把页面做完整。"
        }
      ]
    },
    {
      "id": "co-reodesuxz-jam",
      "category": "contest",
      "subcategory": "Game Jam·素材创作",
      "title": "reodesuxz Free Asset Jam #1：12 月 12—21 日十天做小游戏，免费素材随便用",
      "summary": "itch.io 素材作者 reodesuxz 举办首次 Game Jam：报名免费，提交期为 2026 年 12 月 12 日 21:00 至 12 月 21 日 21:00（JST），投票持续到 12 月 28 日。任意引擎均可，作品需上传 itch.io 并加入 jam 页面；前三名获作者的日式乡村完整 3D 素材合集。",
      "source": "DEV Community @reodesuxz",
      "date": "2026-12-05",
      "url": "https://dev.to/reodesuxz/join-my-first-game-jam-make-a-game-in-10-days-with-free-assets-dec-12-21-5342",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 86,
      "tags": [
        "Game Jam",
        "itch.io",
        "免费素材",
        "十天挑战",
        "新手友好"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "提交窗口 12 月 12 日 21:00—12 月 21 日 21:00 JST，投票至 12 月 28 日 21:00",
            "可用任意引擎：Godot、Unity、Unreal、GameMaker、PICO-8 等均可",
            "素材包含低模环境、日式乡村、拉面摊与 16×16 像素图块，提供 GLB/FBX/OBJ/Blend 格式",
            "前三名获得付费 3D 素材合集，首次参加 jam 的开发者也被明确欢迎"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "十天 + 免费素材 + 任意引擎，是学生团队完成第一款完整小游戏的低成本窗口；重点不是奖品，是逼自己把原型做完。"
        }
      ]
    },
    {
      "id": "co-mihoyo-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "米哈游 2027 校招技术提前批持续网申，客户端、工具链与 3D 生成算法在列",
      "summary": "米哈游 2027 校园招聘技术提前批已启动，岗位包括游戏客户端开发、客户端工具开发、服务器开发、LLM Post-train / Pretrain 算法研究员、动作与 3D 生成算法研究员、技术美术等。公告说明多个岗位持续网申、招满即止，全年实习生项目面向 2028 届及以后开放。",
      "source": "应届生求职网（据米哈游招聘）",
      "date": "2026-12-05",
      "url": "https://f.15386.cn/a/468063.html",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 91,
      "tags": [
        "米哈游",
        "2027校招",
        "客户端",
        "算法",
        "技术美术"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "技术岗覆盖游戏客户端、工具开发、服务器与平台研发方向",
            "大模型方向含 LLM 预训练数据、Post-train、训练系统与推理系统工程师",
            "基础研究含动作/3D 生成算法研究员，美术表现类含技术美术多方向",
            "校招持续网申、招满即止；全年实习项目面向 2028 届及以后在校生"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "把「工具开发」和「3D 生成算法」同时列入提前批，说明引擎工具链已经是内容生产力的核心岗位，不只是客户端实现的附属。"
        }
      ]
    },
    {
      "id": "co-unity-fellowship",
      "category": "contest",
      "subcategory": "扶持计划·截止提醒",
      "title": "Unity Fellowship 每年选 10 支独立团队，各给 5 万美元且不涉及分成",
      "summary": "Unity 在 Unite Tokyo 2026 公布的 Fellowship 计划每年支持 10 支独立团队，每队一次性获得 5 万美元，无偿还义务、无收入分成、不主张游戏版权，并提供 Unity 专人对接与发行、市场支持。申请须在 2026 年 12 月 18 日 17:00（美东）前提交，游戏需用 Unity 制作并已有可玩版本。",
      "source": "RenderU",
      "date": "2026-12-04",
      "url": "https://renderu.com/en/news/post/29026",
      "image": "https://st.renderu.com/og/904105",
      "badge": "扶持",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Unity Fellowship",
        "独立游戏",
        "资助",
        "12月18日截止",
        "原型"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "每年 10 支团队各获 5 万美元，合计 50 万美元/年，一次性支付且不分阶段验收",
            "申请需年满 18 岁，游戏使用 Unity 制作并提供可玩 build 或 demo",
            "项目应在 2027 年 3 月计划启动时距离发售约一年；结果在 2027 年 2 月底前通知",
            "本轮不接受俄罗斯、白俄罗斯、巴西、意大利与魁北克地区的申请"
          ]
        },
        {
          "title": "学习判断",
          "type": "text",
          "text": "不占股权、不设里程碑的资助对学生和小团队很友好；但离截止只剩两周，先把可玩版本整理好比写长篇策划更关键。"
        }
      ]
    }
  ]
};
