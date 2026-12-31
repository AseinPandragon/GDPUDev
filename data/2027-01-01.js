window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2027-01-01",
    "weekday": "星期五",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2027-01-01 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "1 月 1 日生效：GameMaker GMRT 商业发行免费并开放源码，缩编核心团队守到 2028 年 LTS（头条）",
      "GameLook 2026 年度市场 3714.19 亿元、出海 237.2 亿美元；《影之刃零》获年度单机",
      "《望月》延期并全面迁移 UE5；Godot 基金会获 W4 Games 主机移植技术捐赠",
      "光影发布 LAP 3D Agent，可逐部件编辑 3D 资产；GPT-6.3 控时手电筒原型播放超 240 万",
      "《Nostaltica》《Massive Frontier》1 月 1 日上线；Steam 2026 玩家数前 12 仅一款新作",
      "网易互娱/雷火、米哈游 27 届岗位开放；GGJ 2027 北美海岸站与挪威哈马尔站披露赛程"
    ],
    "engineStatus": "Unity 6.7 LTS · 团结引擎 1.11.4 · Unreal 5.8/5.9 · Godot 4.8 / 4.9-dev1 · GameMaker GMRT 商业免费"
  },
  "hero": {
    "id": "hero-gamemaker-gmrt-free",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "行业热点",
    "title": "今日生效：GameMaker GMRT 商业发行免费并开放源码，缩编核心团队守到 2028 年 LTS",
    "summary": "GameMaker 负责人 Russell Kay 于 2026 年 12 月 16 日公布公司重组与跨部门裁员，未披露具体人数，引擎后续由更小的核心团队维护；次日生效的新条款中，自 2027 年 1 月 1 日起 GMRT 运行时用于桌面、移动与网页的商业发行不再需要 99.99 美元的 Professional 授权，源码访问扩展到所有档位，主机导出仍须 Enterprise 许可。2D 引擎的收费口子从「发行授权」转向「主机与增值服务」，中小团队的起步成本被进一步压低。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2027-01-01-hero-gamemaker.jpg",
    "source": "RenderU（援引 GameMaker 官方博客）",
    "date": "2026-12-17",
    "url": "https://renderu.com/en/news/post/29094",
    "readTime": 7,
    "hotScore": 99,
    "tags": [
      "GameMaker",
      "GMRT",
      "商业免费",
      "源码开放"
    ],
    "content": [
      {
        "title": "事实要点",
        "type": "list",
        "items": [
          "Russell Kay 于 2026 年 12 月 16 日公告 GameMaker 跨部门裁员与重组，未公布被裁人数，引擎改由更小的核心团队继续开发，重点转向产品与社区",
          "2027 年 1 月 1 日起，GMRT 运行时的商业发行免费，覆盖桌面、移动端、网页与 GX Games；此前免费版仅限非商业项目，商业发行需一次性支付 99.99 美元购买 Professional",
          "源码查看与第三方修改权限扩展到所有档位；已有 Professional 用户仍可在旧 GMS2 运行时商业发行并获其源码，主机导出继续要求 Enterprise 授权与厂商开发者资质",
          "GMRT 自 2024 年 7 月进入公开测试，旧 GMS2 运行时已声明功能冻结；LTS26 分支规划 5 个版本、排到 2028 年第一季度",
          "GameMaker 于 12 月 1 日采用 Godot 的 AI 贡献规则：人工必须是代码工作的第一环与最后一环，架构、规划、修复审核与合并批准由人负责"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "把免费发行、源码开放和裁员放在同一周看，变化并不矛盾：收入重心从每份 99.99 美元的入门授权转向主机导出与企业服务，团队规模随之收缩。对采用 GameMaker 的团队，眼下真正要评估的不是省下的授权费，而是 GMRT 何时脱离测试、缩编后的核心团队能否同时守住到 2028 年的 LTS 排期，以及社区补丁能否接住修复压力。"
      }
    ]
  },
  "items": [
    {
      "id": "in-gamelook-awards",
      "category": "industry",
      "subcategory": "年度榜单",
      "title": "GameLook 2026 年度游戏大奖公布：2026 年中国游戏市场 3714.19 亿元",
      "summary": "GameLook 于 12 月 31 日公布 2026 GameLook Awards 名单，并给出年度市场数据：2026 年中国游戏市场规模 3714.19 亿元、同比增长 5.88%，用户规模 6.87 亿人、同比增长 0.55%，国产自研游戏海外收入 237.2 亿美元、同比增长 15.96%。《影之刃零》获年度单机游戏，《洛克王国：世界》与《明日方舟：终末地》并列中国市场年度游戏。",
      "source": "GameLook（腾讯新闻）",
      "date": "2026-12-31",
      "url": "https://news.qq.com/rain/a/20261231A0GDXT00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2027-01-01-gamelook-awards.jpg",
      "badge": "年度榜单",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 96,
      "tags": [
        "GameLook Awards",
        "3714.19亿元",
        "影之刃零",
        "出海237.2亿美元"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "2026 年中国游戏市场规模 3714.19 亿元、同比增长 5.88%；用户规模 6.87 亿人、同比增长 0.55%",
            "国产自研游戏海外市场收入 237.2 亿美元、同比增长 15.96%，增速高于国内市场",
            "《影之刃零》获年度单机游戏：发售 72 小时全平台销量破 400 万份、累计超 600 万套，Steam 峰值在线超 83 万，获 TGA 最佳动作游戏",
            "《洛克王国：世界》首月平均 DAU 突破 1300 万、注册用户超 3000 万；《明日方舟：终末地》研发团队超千人、开服两周全球全平台流水超 12 亿元"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "国内大盘增速降到个位数，出海与单机却同时跑出两位数增量，说明增长已不再来自用户数量，而是来自单款产品的跨区域与跨平台穿透力。奖项名单背后更值得记的是：能拿到高留存的仍是长线运营与高完成度内容，而非产能本身。"
        }
      ]
    },
    {
      "id": "in-steam-2026",
      "category": "industry",
      "subcategory": "平台数据",
      "title": "Steam 2026 年度榜单：收入前 12 有 5 款新作，玩家数前 12 仅 1 款",
      "summary": "Valve 于 12 月 30 日公布 Steam 2026 年度最佳榜单，按铂金至青铜四级、同级随机排序。年度收入前 12 名中仅 5 款为 2026 年新作，其余 7 款为长线运营产品且 6 款免费；年度独立玩家数前 12 名中，6 月发售的多人捉迷藏游戏《超级变色龙》是唯一入围的新作。国产《影之刃零》进入年度新品榜铂金级与畅销榜黄金级。",
      "source": "IT之家",
      "date": "2026-12-30",
      "url": "https://www.ithome.com/1/050/055.htm",
      "image": "",
      "badge": "平台榜单",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 93,
      "tags": [
        "Steam年度榜单",
        "超级变色龙",
        "影之刃零",
        "铂金级"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Valve 公布 Steam 2026 年度最佳榜单，分铂金（1—12）、黄金（13—24）、白银（25—50）、青铜（51—100）四级，同级内随机排序",
            "年度总收入铂金级中，《极限竞速：地平线 6》《生化危机：安魂曲》《红色沙漠：增强版》等 5 款为今年新作，其余 7 款为长线产品、其中 6 款免费",
            "年度最热玩游戏按独立玩家数统计，6 月发售的《超级变色龙》是唯一进入铂金级的 2026 年新作",
            "《影之刃零》进入年度新品榜铂金级、年度畅销榜黄金级；榜单首次为 Steam Machine 单设分类"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "玩家时间仍被免费长线产品牢牢占据，新作想进「最热玩」几乎要自带社交传播机制。《超级变色龙》靠「在变色龙身上画画躲搜索」这一条可拍成短视频的规则突围，比堆内容量更值得中小团队拆解。"
        }
      ]
    },
    {
      "id": "in-steam-offplatform",
      "category": "industry",
      "subcategory": "渠道研究",
      "title": "Rokky 调研：69% 的 Steam 用户会在站外买游戏，56% 因价格更低",
      "summary": "分发平台 Rokky 发布《The State of PC Distribution: The Player Perspective》白皮书，对美英 1500 名 Steam 用户调研显示：69% 曾在 Steam 站外购买游戏，56% 把更低价格列为主要原因，44% 被平台奖励吸引，36% 看重可交易或赠送的激活码；94% 会先在 Steam 查价，非折扣期只有 16% 直接原价购买。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-02",
      "url": "https://www.gamesindustry.biz/69-of-steam-users-purchase-games-off-platform-nearly-half-are-buying-fewer-full-price-titles",
      "image": "https://assetsio.gnwcdn.com/steam_ROoZJs3.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "渠道数据",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Rokky",
        "69%",
        "56%低价",
        "94%查价"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Rokky 白皮书调研美英 1500 名 Steam 用户：69% 在站外购买游戏，56% 主因是更低价格，44% 因平台奖励，36% 因可交易、出售或赠送未用激活码",
            "在 31% 于 Steam 内买激活码的用户中，57% 出于便利、45% 为避开诈骗或假 key；近半数表示若站外更便宜会转向其他平台",
            "94% 的用户购买前会在 Steam 比价；无折扣时仅 16% 原价购买，29% 等打折，18% 去第三方找更便宜的 key",
            "Rokky CEO Vadim Andreev 指出，玩家站外购买时九成仍买的是 Steam key，但平台忠诚度并不会自动转化为 Steam 的销售额"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Steam 仍是 PC 游戏的信任锚点和比价基准，却不再是唯一成交口。发行策略若只把上架 Steam 当作全部渠道建设，等于把定价权交给了折扣节奏；独立分发、创作者合作和多区域价格带需要提前排进发行计划。"
        }
      ]
    },
    {
      "id": "in-legal-2027",
      "category": "industry",
      "subcategory": "合规趋势",
      "title": "2027 年游戏业法律风向：未授权 AI 移植、虚拟货币标价与 AI 智能体条款",
      "summary": "ADVANT Beiten 律师 Dr Andreas Lober 在 GamesIndustry.biz 年度回顾中梳理 2027 年法律重点：vibe coding 与生成式 AI 拉低了克隆、移植与作弊门槛，针对 AI 克隆与 AI 移植的下架通知和律师函将大幅增加；欧盟《数字公平法案》与《KIDS Act》把虚拟货币、付费进度与留存机制推向强监管，并要求更明确地以真实货币显示价格。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-31",
      "url": "https://www.gamesindustry.biz/games-industry-legal-trends-to-watch-in-2027-from-unauthorised-ai-ports-to-pressure-on-virtual-currencies-year-in-review",
      "image": "https://assetsio.gnwcdn.com/Phoenix_Wright_in_Phoenix_Wright_Ace_Attorney.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "合规观察",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 91,
      "tags": [
        "AI移植",
        "虚拟货币",
        "Digital Fairness Act",
        "Roblox VLOP"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "文章预测 2027 年针对 AI 生成克隆、AI 移植与 AI 辅助作弊的下架通知和律师函将显著增加；泄漏的 Xbox 版 GTA 6 衍生非官方 PC 移植被列为最突出案例",
            "欧盟 DFA 提案拟禁止面向未成年人的 pay-to-win、pay-to-progress 与开箱，CPC Network 已对 9 家游戏公司就游戏内货币发起协调行动；2027 年将出现以真实货币标价的监管压力",
            "Roblox 于 2026 年 1 月遭荷兰 ACM 依 DSA 调查，并被欧盟委员会指定为首个 VLOP 游戏平台，须在 2027 年 1 月前完成系统性风险评估",
            "作者提醒：纯 AI 生成代码与素材的版权保护可能偏薄，商标与外观设计权重要性上升；服务条款应明确禁止 AI 智能体代玩"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "合规关注点正从「宣传素材怎么写」转向「游戏机制怎么设计」和「代码素材能不能主张权利」。做混合货币、订阅或 UGC 的团队，2027 年需要把条款、价格展示与授权链当成玩法一部分来评审，而不是上线前补文档。"
        }
      ]
    },
    {
      "id": "in-xbox-skydance",
      "category": "industry",
      "subcategory": "IP 授权",
      "title": "Xbox 与 Skydance 签约制作《光环》电影与《魔兽》剧集，隶属 Xbox XP 部门",
      "summary": "Xbox 宣布与 Skydance 达成协议，制作《光环》电影与《魔兽》电视剧，两项均未公布档期。《魔兽》剧集由《辐射》剧集联合制作方 Kilter Films 的 Jonathan Nolan、Lisa Joy 与 Athena Wickham 担任执行制片。这是 2026 年 10 月成立的跨媒体部门 Xbox XP 公布的首批项目，由前 Mojang 负责人 Kayleen Walters 领衔。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-19",
      "url": "https://www.gamesindustry.biz/xbox-partners-with-skydance-for-halo-movie-and-warcraft-tv-series",
      "image": "https://assetsio.gnwcdn.com/XBOX_SKYDANCE_BW_1920x1080_12_18_2026.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "IP 跨媒体",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Xbox XP",
        "Skydance",
        "Halo",
        "Warcraft"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Xbox 与 Skydance 签约制作《光环》电影与《魔兽》剧集，双方未设定上映或开播窗口",
            "《魔兽》剧集由 Kilter Films 的 Jonathan Nolan、Lisa Joy、Athena Wickham 执行制片，该团队曾联合制作《辐射》剧集",
            "项目归属 2026 年 10 月成立的跨媒体部门 Xbox XP，负责人为前 Mojang CEO Kayleen Walters；此前合作已推出两部《我的世界》电影，首部《使命召唤》电影定档 2028 年",
            "此前《魔兽》2016 年电影口碑不佳，派拉蒙《光环》剧集 2022 年开播、2024 年第二季后取消"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "游戏 IP 的影视化正在从「授权变现」变成「世界观运营」：选择《辐射》班底而非重拍旧路径，说明品牌方更看重叙事改编能力。对研发团队而言，跨媒体潜力会影响早期世界观与设定文档的可复用程度。"
        }
      ]
    },
    {
      "id": "in-void-publishing",
      "category": "industry",
      "subcategory": "发行模式",
      "title": "《Ready or Not》开发商 Void Interactive 成立发行品牌，首发衍生作《Warrants》",
      "summary": "Void Interactive 宣布成立 Void Publishing，从自研自发扩展到代理外部工作室作品与原创 IP。首批公布项目是 FreeRange Games 开发的单人衍生作《Warrants: A Ready or Not Story》，计划 2027 年推出，更多作品将在 2027 年陆续公开。发行负责人 Behrad Sabet 表示资金按项目逐案评估，不设类型或年度数量配额。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-21",
      "url": "https://www.gamesindustry.biz/ready-or-not-dev-void-interactive-is-the-latest-indie-to-launch-a-publishing-label-starting-with-spinoff-warrants-a-ready-or-not-story",
      "image": "https://assetsio.gnwcdn.com/void-share.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "发行新动向",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Void Interactive",
        "Void Publishing",
        "Warrants",
        "13M销量"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Void Interactive 成立发行品牌 Void Publishing，为外部团队提供商业规划、品牌营销、发行管理、平台关系与逐案评估的资金支持",
            "首发项目《Warrants: A Ready or Not Story》由《指环王：重返莫瑞亚》开发商 FreeRange Games 制作，为单人衍生作，计划 2027 年发售",
            "《Ready or Not》此前与 Team17 合作、2021 年结束合作后转为自研自发，截至去年全平台销量达 1300 万份",
            "发行方称不限定类型、预算或团队所在地，接受从首个原型到临近发售各阶段的项目，开发主导权保留在开发团队手中"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "靠一款长销产品攒出发行信用，再反过来扶持外部团队，是独立工作室扩大供给的稳健路径。资金「按项目定」也意味着提案时更需要可验证的原型与完成度，而不是只靠 Pitch 文档。"
        }
      ]
    },
    {
      "id": "in-jinputao",
      "category": "industry",
      "subcategory": "年度提名",
      "title": "2026 金葡萄奖年度游戏提名公布，六款作品入围、百余位从业者评审",
      "summary": "2026 金葡萄奖年度最佳游戏提名名单于 12 月公布，入围作品为《明日方舟：终末地》《洛克王国：世界》《异环》《王者万象棋》《星布谷地》《影之刃零》六款；主办方邀请超过 100 位制作人、高管及美术、营销、声音领域专家组成评审团，评选窗口为 2026 年 12 月 21 日至 2027 年 1 月 4 日，结果计划于 2027 年 1 月初公布。",
      "source": "游戏世界（游戏葡萄主办）",
      "date": "2026-12-22",
      "url": "https://m.yxi.com.cn/yejie/202612/72223.html",
      "image": "https://www.yxi.com.cn/share-default.png",
      "badge": "年度提名",
      "badgeType": "business",
      "readTime": 4,
      "hotScore": 82,
      "tags": [
        "金葡萄奖",
        "六款提名",
        "2027年1月初公布"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "年度最佳游戏入围六款：《明日方舟：终末地》《洛克王国：世界》《异环》《王者万象棋》《星布谷地》《影之刃零》，按名称首字拼音排序、不分先后",
            "产品入选范围为 2025 年 12 月 2 日至 2026 年 12 月 7 日期间上线运营且制作方为华人团队的游戏；营销、声音设计奖项不限新品",
            "评审团超过 100 位资深制作人、厂商高管及美术、营销、声音专家，评选时间 2026 年 12 月 21 日至 2027 年 1 月 4 日，超过 50 位评审代表选出最终结果"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "与年度销量榜对照看，提名名单里既有大 DAU 长线产品，也有刚完成商业验证的国产单机，反映评选口径同时兼顾市场成绩与品类突破。对开发者来说，行业奖项的实际价值更多在招聘信用与发行谈判筹码。"
        }
      ]
    },
    {
      "id": "en-wangyue-ue5",
      "category": "engine",
      "subcategory": "引擎迁移",
      "title": "《望月》PC 测试延期并确认从 Unity 全面迁移至 UE5，2027 春季放出实机",
      "summary": "广州诗悦网络星辰工作室的二次元都市开放世界项目《望月》于 12 月 29 日发布《测试延期公告》：原定 2026 年第四季度开启的新一轮 PC 端测试推迟，具体时间待品质达标后另行通知。项目组首次正面确认已完成从 Unity 到 UE5 的全面迁移，底层技术迁移与「月灵」玩法系统重构是延期直接原因，计划 2027 年春季分阶段放出迁移后的实机演示。",
      "source": "GameLook",
      "date": "2026-12-31",
      "url": "http://www.gamelook.com.cn/2026/12/610087",
      "image": "",
      "badge": "引擎迁移",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 95,
      "tags": [
        "望月",
        "Unity→UE5",
        "测试延期",
        "2027春季"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "12 月 29 日《望月》发布《测试延期公告》，原定 2026 年 Q4 的新一轮 PC 端测试推迟，开测时间未定",
            "项目组首次确认《望月》已从 Unity 全面迁移至 UE5，2021 年立项后长期基于 Unity 开发，今年 10 月招聘 UE 客户端主程时外界开始猜测换引擎",
            "延期另一原因是核心玩法未达内部及格线：「月灵」未实现与玩家并肩探索、协同作战的陪伴感，团队选择系统级调整而非局部修补赶工期",
            "按公告时间表，2027 年春季才会分阶段放出基于 UE5 迁移后的实机演示与玩法迭代进展"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "开放世界项目中途换引擎，成本不只是重做渲染管线，还包括资产管线、玩法代码与团队技能栈的同步重建。把 Q4 测试让给底层迁移，短期是进度损失，长期则是在城市化大世界与画面上限上重新买一次入场券。"
        }
      ]
    },
    {
      "id": "en-godot-w4",
      "category": "engine",
      "subcategory": "引擎生态",
      "title": "Godot 基金会获 W4 Games 捐赠主机移植技术，导出模板将以 MIT 免费提供",
      "summary": "Godot 基金会与 W4 Games 于 12 月 4 日联合宣布，W4 Games 将其商用主机移植技术完整捐赠给基金会，包括源码、配套工具与基础设施，此前该技术已助力数十款 Godot 游戏登陆主机。基金会计划以 MIT 许可免费提供导出模板源码（受其他许可约束的部分除外），面向已获主机厂商授权的开发者开放，近期支持 PS5 与 Xbox Series X|S，并推进 Nintendo Switch 支持，2027 年分阶段落地。",
      "source": "Godot Engine 官方博客",
      "date": "2026-12-04",
      "url": "https://godotengine.tuxfamily.org/article/godot-foundation-receives-donation-of-console-porting-technology-from-w4-games",
      "image": "https://godotengine.org/storage/blog/covers/godot-foundation-w4-games-consoles.jpg",
      "badge": "主机移植",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 94,
      "tags": [
        "Godot",
        "W4 Games",
        "MIT许可",
        "PS5/Xbox Series"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "W4 Games 将投入五年工程与数百万美元的商用主机移植中间件完整捐赠给 Godot 基金会，含源码、工具与基础设施，此前已帮助数十款 Godot 游戏登陆主机",
            "基金会接管导出模板维护并以 MIT 许可免费开放源码；移植中间件访问仍限于获得对应主机厂商授权的开发者",
            "近期可提供 PlayStation 5 与 Xbox Series X|S 支持，Nintendo Switch 支持正在推进，整体处于过渡阶段、2027 年分阶段推出",
            "W4 Games 保留基金会推荐的企业级服务伙伴身份，为需要定制与工程支持的团队提供商业服务"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "主机移植的门槛从此少了一道软件授权费，但厂商资质、认证流程与硬件适配成本仍在。对考虑 Godot 的团队，这改变了立项时的引擎成本算式，却不该被理解成「主机上线零成本」。"
        }
      ]
    },
    {
      "id": "en-unreal-fest",
      "category": "engine",
      "subcategory": "社区活动",
      "title": "Unreal Fest Seattle 2027 开放演讲提案，截止 1 月 29 日 23:59 PT",
      "summary": "Epic 在虚幻引擎开发者论坛发布公告，Unreal Fest Seattle 2027 将于 2027 年 6 月举办，演讲提案征集已开放，截止时间为 2027 年 1 月 29 日 23:59 太平洋时间（北京时间 1 月 30 日 15:59）。活动面向虚幻引擎社区征集技术分享议题。",
      "source": "Epic Developer Community Forums",
      "date": "2026-12-31",
      "url": "https://forums.unrealengine.com/t/unreal-fest-returns-to-seattle-in-june-2027-call-for-proposals-now-open/2883869",
      "image": "https://d3kjluh73b9h9o.cloudfront.net/optimized/4X/a/c/7/ac74f7b19eec84eaa1193508ab604d2f58c84edc_2_1024x576.jpeg",
      "badge": "活动征集",
      "badgeType": "engine",
      "readTime": 4,
      "hotScore": 80,
      "tags": [
        "Unreal Fest",
        "Seattle 2027",
        "Call for Proposals"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Epic 论坛公告 Unreal Fest 将于 2027 年 6 月在西雅图回归，演讲提案（Call for Proposals）现已开放",
            "提案申请通过官方表单提交，截止时间为太平洋时间 2027 年 1 月 29 日 23:59，即北京时间 2027 年 1 月 30 日 15:59"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把真实的线上性能排查或工具链踩坑整理成 20 分钟议题，是团队梳理工程经验成本最低的方式；提案截止日就在 GGJ 之后，正好可把 jam 里的技术验证沉淀成分享素材。"
        }
      ]
    },
    {
      "id": "en-impostor-120",
      "category": "engine",
      "subcategory": "插件更新",
      "title": "Unity 6 URP 插件 Directional Impostor 1.2.0：远景物件烘成 6—10 三角形",
      "summary": "Directional Impostor 1.2.0 发布，面向 Unity 6 URP，可把远景树木与建筑烘焙为仅 6 至 10 个三角形的 Impostor；新版本新增相同贴图层共享，并保留最多 7 档 LOD，采用 MIT 许可。",
      "source": "次世代模型库",
      "date": "2026-12-30",
      "url": "https://www.nextmodel.cn/knowledges/unity-news/36746",
      "image": "https://www.nextmodel.cn/wp-content/uploads/2026/12/fig01-210.webp",
      "badge": "插件发布",
      "badgeType": "engine",
      "readTime": 4,
      "hotScore": 81,
      "tags": [
        "Directional Impostor",
        "Unity 6 URP",
        "MIT",
        "7档LOD"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Directional Impostor 1.2.0 面向 Unity 6 URP 发布，可将远景树与建筑烘成 6 至 10 个三角形的 Impostor",
            "1.2.0 新增相同贴图层共享能力，并保留最多 7 档 LOD 过渡，许可为 MIT"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "远景植被与建筑是开放场景最容易吃掉 draw call 与显存的部分，把「方向性 Impostor + 贴图层共享 + 多档 LOD」串成一条自动化烘焙链，比临上线再手动减面更可控。"
        }
      ]
    },
    {
      "id": "en-shader-permutations",
      "category": "engine",
      "subcategory": "着色器工程",
      "title": "Epic 社区教程：UE 5.8 材质着色器排列为何暴涨，以及如何收敛编译数量",
      "summary": "Epic 开发者社区新增 UE 5.8 材质着色器排列组合（Material Shader Permutations）教程，解释单个材质为何会编译出数百个着色器变体、一次小改动为何触发「Compiling Shaders」，以及 PSO 卡顿与排列数量之间的关系与控制手段。",
      "source": "Epic Developer Community",
      "date": "2026-12-30",
      "url": "https://dev.epicgames.com/community/learning/tutorials/6GbY2/unreal-engine-material-shader-permutations-in-ue-5-8-what-they-are-what-multiplies-them-and-how-to-keep-them-in-check",
      "image": "",
      "badge": "官方教程",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "UE 5.8",
        "Shader Permutations",
        "PSO卡顿"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "教程以 UE 5.8 为对象，拆解材质着色器排列（permutation）的生成机制：哪些材质开关、平台特性与质量档位会成倍放大变体数量",
            "内容同时回答「小改动后编辑器为何重新编译大量着色器」以及排列数量与首次运行 PSO 卡顿之间的关联，并给出收敛方法"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "材质变体膨胀往往是项目后期包体变大、冷启动变慢的隐形源头。把静态开关改成运行时可控参数、定期统计变体数，应纳入材质提审清单，而不是等打包卡住才处理。"
        }
      ]
    },
    {
      "id": "en-render-pipeline-2026",
      "category": "engine",
      "subcategory": "渲染架构",
      "title": "2026 渲染管线演进观察：硬件光追缓存平民化与 ECS 场景图并行",
      "summary": "CSDN 技术长文梳理 2026 年前后游戏渲染管线的三个方向：硬件光追通过缓存降低每帧全路径追踪开销，轻量 Cluster 与法线锥剔除替代虚拟几何，ECS 面向数据场景图取代传统 OOP 指针树。文中基于 C++17 对 37449 节点场景图实测，称 ECS 方案单线程加速比达 3.8 倍。",
      "source": "CSDN",
      "date": "2026-12-29",
      "url": "https://blog.csdn.net/rain_sxr/article/details/172428023",
      "image": "",
      "badge": "技术观察",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "硬件光追",
        "ECS场景图",
        "3.8倍加速",
        "Cluster剔除"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "文章将 2026 年渲染管线变化归纳为三点：硬件光追走向缓存平民化以降低每帧全路径追踪成本；轻量 Cluster + 法线锥剔除替代虚拟几何提升裁剪效率；ECS 面向数据场景图取代 OOP 指针树以消除 CPU 缓存跳跃",
            "基于 C++17 的 37449 节点场景图实测中，作者报告 ECS 方案单线程加速比达 3.8 倍，并给出跨平台选型建议"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "3.8 倍来自特定节点规模与访问模式，不能直接套到所有项目，但「先按数据布局重排场景图，再谈多线程并行」的顺序有参考价值：缓存局部性没解决，堆更多线程通常只会放大等待。"
        }
      ]
    },
    {
      "id": "ga-nostaltica",
      "category": "games",
      "subcategory": "新游发售",
      "title": "单人开发 3D 地牢 RPG《Nostaltica》1 月 1 日发售，首发七种语言含简繁中文",
      "summary": "日本单人工作室 kuro game studio 的第一人称 3D 地牢 RPG《Nostaltica》于 2027 年 1 月 1 日 16:00（北京时间）在 Steam 发售，不经抢先体验直接推出 1.0，定价 9.99 美元。作品含 37 个村镇、约 140 篇短篇剧本与 80 余处迷宫，世界地图每走一格过去半天；内置剧本与 3D 迷宫编辑器，官方剧本可复制研究。生成式 AI 用于插画、配乐与翻译辅助，运行时不生成内容。",
      "source": "IndieGame.com",
      "date": "2026-12-28",
      "url": "https://indiegame.com/zh/archives/43721",
      "image": "https://indiegame.com/wp-content/uploads/2026/12/Nostaltica_Key.jpg",
      "badge": "今日发售",
      "badgeType": "release",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "Nostaltica",
        "单人开发",
        "七种语言",
        "内置编辑器"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "开发者 kuro 一人运营工作室，前作《Craft The Mapcrafter》2021 年推出时仅支持日语；新作首发日语、英、简繁中文、韩、西、法共七种语言",
            "2027 年 1 月 1 日 16:00（北京时间）在 Steam 发售 1.0 版，不经过抢先体验，Windows 与 Apple 芯片 macOS 支持，定价 9.99 美元、发售后 14 天内 9 折",
            "世界地图每走一格过去半天、季节天气随之变化，含 37 个村镇、约 140 篇短篇剧本、80 余处迷宫，自动地图只记录亲自走过的格子",
            "内置剧本与 3D 迷宫编辑器并支持创意工坊分享，已公开 6 篇示例剧本；大量插画、配乐与部分音效使用生成式 AI，剧情由开发者设定，运行时不生成 AI 内容"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「编辑器 + 可拆解的官方剧本」一起交付，等于给玩家提供了二次创作入口，也把单人开发的产出变成可复用的模组生态；语言本地化从首发就做满七种，则直接放大了独立作品的海外触达半径。"
        }
      ]
    },
    {
      "id": "ga-massive-frontier",
      "category": "games",
      "subcategory": "免费上线",
      "title": "太空 MMO《Massive Frontier》1 月 1 日 Steam 免费开测，跨平台共享单一星系",
      "summary": "Quantum Gaming Studio 的持久实时太空 MMO《Massive Frontier》于 2027 年 1 月 1 日在 Steam 开启免费 Beta，支持 Windows、Apple 芯片 macOS 与实验性 Linux，三端共享同一个持久星系且不删档。游戏含 910 种舰体、10 个级别、983 个舰船与基地模块、463 个研究节点，11 个敌对阵营每周争夺 18 个争议星区，联盟最多 60 名指挥官；商业化方案尚未确定。",
      "source": "KongMNG Game Wire",
      "date": "2026-12-28",
      "url": "https://kongmnggamewire.com/articles/massive-frontier-january-1-2027-steam",
      "image": "https://kongmnggamewire.com/assets/img/massive-frontier-january-1-2027-steam.jpg",
      "badge": "今日上线",
      "badgeType": "release",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Massive Frontier",
        "免费Beta",
        "不删档",
        "983模块"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "2027 年 1 月 1 日在 Steam 以免费游玩形式开启 Beta，支持 Windows、Apple 芯片 macOS 与实验性 Linux，三端共享同一持久星系，开放 Alpha 进度不重置",
            "Steam 开发/发行署名为 Zissis Trabaris；截至 12 月 28 日开发者确认已从 910 种舰体扩展至 983 个舰船与基地模块、463 个研究节点、17 种基地建筑，含 10 个舰体级别",
            "11 个阵营每周争夺 18 个争议星区，联盟上限 60 人；星系 24 小时运行，离线时采矿与对抗仍在继续",
            "Windows 最低配置为四核 CPU、8 GB 内存、GTX 960/RX 560/UHD 620 与 25 GB 存储，必须联网；商业化模式仍未确定，社区曾讨论 5—10 美元赛季通行证与月费方案"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "不删档与跨平台同服降低了元旦冷启动的流失风险，但持续 24 小时运转的经济与阵营战也最依赖在线密度；商业化尚未定案就把加速货币放进日常循环，需要在正式收费前把公平边界讲清楚。"
        }
      ]
    },
    {
      "id": "ga-omens",
      "category": "games",
      "subcategory": "新游资料",
      "title": "《O.M.E.N. | Synthetic Genesis》：基因实验失控题材的俯视角生存恐怖",
      "summary": "游民星空游戏资料页收录俯视角生存恐怖游戏《O.M.E.N. | Synthetic Genesis》：基因实验逃逸收容后，玩家需奔跑、躲藏、解谜证明自己是人类，收集门禁卡并揭开一家逐利企业的真相。",
      "source": "游民星空",
      "date": "2026-12-30",
      "url": "https://ku.gamersky.com/2026/o-m-e-n-synthetic-genesis/",
      "image": "",
      "badge": "作品资料",
      "badgeType": "release",
      "readTime": 3,
      "hotScore": 74,
      "tags": [
        "O.M.E.N.",
        "生存恐怖",
        "俯视角"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "资料页简介显示该作为俯视角生存恐怖游戏，设定为基因实验脱离收容",
            "核心循环包括奔跑与躲藏、解谜以证明「你是人类」、收集门禁卡并调查优先利润的企业背景"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「证明自己是人类」把身份校验做成玩法机制，比单纯追逐逃生更有辨识度；这类设定型小体量恐怖作品，往往靠一条清晰规则就能撑起完整体验。"
        }
      ]
    },
    {
      "id": "ga-crumb-advanced",
      "category": "games",
      "subcategory": "新游资料",
      "title": "《CRUMB Advanced》：从 LED 到 8 位 CPU 的电路模拟续作",
      "summary": "游民星空资料页收录《CRUMB Advanced》，为热门电路模拟器续作：玩家可搭建从 LED 到 8 位 CPU 的电路、给微控制器编程、通过电路实时演奏吉他，并用真实物理驱动机械臂。",
      "source": "游民星空",
      "date": "2026-12-30",
      "url": "https://ku.gamersky.com/2026/crumb-advanced/",
      "image": "",
      "badge": "作品资料",
      "badgeType": "release",
      "readTime": 3,
      "hotScore": 75,
      "tags": [
        "CRUMB Advanced",
        "电路模拟",
        "8位CPU"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "资料页显示这是电路模拟器的续作，支持从 LED 到 8 位 CPU 的搭建与微控制器编程",
            "还包含通过电路实时演奏吉他、以真实物理驱动机械臂等交互内容"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「搭建—编程—物理反馈」连成闭环，让仿真工具同时具备玩具与教学属性；这类高自由度系统最考验底层模拟稳定性与新手引导的尺度。"
        }
      ]
    },
    {
      "id": "ga-pc-2027",
      "category": "games",
      "subcategory": "发售前瞻",
      "title": "外媒盘点 2027 年 17 款值得期待的 PC 游戏，《腐烂国度 3》将先登 PC 抢先体验",
      "summary": "Insider Gaming 盘点 2027 年 17 款 PC 游戏，涵盖《权力的游戏：征战维斯特洛》（2027 年初 PC 独占）、《巫火》正式版（2 月 16 日先登 PC）以及尚未官宣 PC 版的《给他爱 6》等；游民星空编译指出，《腐烂国度 3》将率先在 PC 开启抢先体验，正式版计划登陆 PS5 与 Xbox。",
      "source": "游民星空（编译 Insider Gaming）",
      "date": "2026-12-31",
      "url": "https://wap.gamersky.com/news/Content-2283595.html",
      "image": "",
      "badge": "发售日历",
      "badgeType": "release",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "2027发售表",
        "腐烂国度3",
        "巫火1.0",
        "PC先发"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Insider Gaming 列出 2027 年 17 款值得期待的 PC 游戏，包含经典系列续作、全新 IP 与尚未正式官宣 PC 版的《给他爱 6》",
            "PC 独占及限时独占部分：《权力的游戏：征战维斯特洛》预计 2027 年初推出，为 PC 独占即时战略；《巫火》1.0 正式版定档 2027 年 2 月 16 日，率先登陆 PC，主机版制作中",
            "《腐烂国度 3》将率先在 PC 开启抢先体验，正式版计划登陆 PS5 与 Xbox 平台"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "PC 先发抢先体验、再补主机正式版的节奏在 2027 年更常见，工作室得以用 PC 端反馈迭代系统；但跨平台存档与版本差异会在正式版上线时成为新的工程债。"
        }
      ]
    },
    {
      "id": "ga-diablo3-tristram",
      "category": "games",
      "subcategory": "运营活动",
      "title": "《暗黑破坏神 3》年度活动「崔斯特姆毁灭」1 月 1 日回归，持续至 2 月 1 日",
      "summary": "暴雪宣布《暗黑破坏神 3》年度活动「崔斯特姆毁灭」于北京时间 2027 年 1 月 1 日 8 时回归，神秘邪教徒现身圣休亚瑞；通往崔斯特姆过去的传送门于 1 月 4 日 8 时开启，活动截至 2 月 1 日 8 时。玩家可追踪线索进入复古画面小镇、挑战地下墓穴中的黑暗之王，获取塑形、成就、头像外框与宠物等奖励。",
      "source": "3DM（编译巴哈姆特）",
      "date": "2026-12-24",
      "url": "https://m.3dmgame.com/news/202612/3964142.html",
      "image": "",
      "badge": "活动回归",
      "badgeType": "release",
      "readTime": 4,
      "hotScore": 78,
      "tags": [
        "暗黑破坏神3",
        "崔斯特姆毁灭",
        "1月1日8时"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "暴雪公布年度活动「崔斯特姆毁灭」于北京时间 2027 年 1 月 1 日上午 8 时回归，邪教徒在圣休亚瑞现身；通往崔斯特姆过去的传送门于 1 月 4 日上午 8 时开启，活动 2 月 1 日上午 8 时结束",
            "玩家在冒险模式追踪邪教徒寻找线索，穿越传送门进入复古画面的崔斯特姆，探索教堂与地下墓穴并挑战黑暗之王",
            "奖励包括独特塑形效果、成就、头像外框与宠物，部分需要深入探索或解锁全部成就"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老产品用固定档期的年度仪式感维持回访，成本远低于新内容管线；把线索追踪、传送门解锁和分层奖励绑在同一条时间轴上，是长线运营里性价比很高的节奏设计。"
        }
      ]
    },
    {
      "id": "ga-angry-birds",
      "category": "games",
      "subcategory": "公测上线",
      "title": "《愤怒的小鸟：经典归来》全平台公测，Rovio 正版授权加 3D 动态场景",
      "summary": "12 月 30 日，金山世游发行的《愤怒的小鸟：经典归来》正式开启全平台公测。作品由 Rovio 正版授权，在保留物理弹射玩法的基础上加入趣味关卡、3D 动态场景与捣蛋工坊等内容，并覆盖鸿蒙端。",
      "source": "每日经济新闻·游戏早参（腾讯新闻）",
      "date": "2026-12-31",
      "url": "https://news.qq.com/rain/a/20261231A03CTY00",
      "image": "",
      "badge": "公测",
      "badgeType": "release",
      "readTime": 4,
      "hotScore": 80,
      "tags": [
        "愤怒的小鸟",
        "金山世游",
        "全平台公测",
        "鸿蒙"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "12 月 30 日，由金山世游发行、Rovio 正版授权的《愤怒的小鸟：经典归来》开启全平台公测",
            "作品保留系列标志性物理弹射玩法，新增趣味关卡、3D 动态场景与捣蛋工坊；报道提及鸿蒙端覆盖有助于拓展休闲游戏渠道场景"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "经典 IP 的复刻重点不在玩法颠覆，而在把老机制搬到多端与新系统渠道；休闲品类的胜负手往往是渠道覆盖和首周留存，而非单次内容体量。"
        }
      ]
    },
    {
      "id": "os-opengames",
      "category": "opensource",
      "subcategory": "开源索引",
      "title": "open-era/OpenGames 宣布退役：AI 编码智能体已不再需要集中式素材索引",
      "summary": "开源项目 open-era/OpenGames 在仓库主页宣布退役，理由是「AI coding agents no longer need it」，并引导开发者转向 OpenVFX 获取游戏特效、OpenAssets 获取免费美术、模型与音效。这一变化侧面反映 AI 编码工作流对开放资源检索方式的改写。",
      "source": "GitHub / open-era",
      "date": "2026-12-30",
      "url": "https://github.com/daphne-capital/OpenGames",
      "image": "https://opengraph.githubassets.com/ad2194f553dcc223a03f2df397fe7efd4144dd1ca5671aaef0cf6714a75fc3f9/open-era/OpenGames",
      "badge": "项目归档",
      "badgeType": "opensource",
      "readTime": 4,
      "hotScore": 83,
      "tags": [
        "OpenGames",
        "OpenVFX",
        "OpenAssets",
        "退役"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库 README 标明项目已退役，原因为「AI coding agents no longer need it」",
            "维护者推荐改用 OpenVFX 获取游戏特效资源、用 OpenAssets 获取免费美术、模型与音效"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "集中式清单被智能体自主检索替代，说明开源资源的「可发现性」正从目录页转移到结构化元数据与许可标注；把素材来源、授权和接口写清楚，比维护一份人工清单更耐用。"
        }
      ]
    },
    {
      "id": "os-wet-pixels",
      "category": "opensource",
      "subcategory": "像素管线",
      "title": "wet-pixels：带实时 3D 光照与天气的像素画 AI 技能与 Python 工具箱",
      "summary": "DeadInternetStudios 开源 wet-pixels，定位为「像素画已解决，且带动态光照」：面向任意游戏引擎的 AI agent skill 与 Python 工具箱，并在 Godot 中提供实时 3D 光照与天气能力。",
      "source": "GitHub / DeadInternetStudios",
      "date": "2026-12-30",
      "url": "https://github.com/DeadInternetStudios/wet-pixels",
      "image": "https://repository-images.githubusercontent.com/1518415022/a486aa0f-932e-4107-906a-5940236a38d5",
      "badge": "开源工具",
      "badgeType": "opensource",
      "readTime": 4,
      "hotScore": 86,
      "tags": [
        "wet-pixels",
        "像素画",
        "动态光照",
        "Godot"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库定位为面向任意游戏引擎的像素画 AI agent skill 与 Python 工具箱",
            "特色是动态光照，并在 Godot 中提供实时 3D 光照与天气支持"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把像素素材生成与引擎内的光照、天气运行态绑在一起，避免了「图很漂亮但进场景就不对味」的常见断层；做 2D/2.5D 项目时，这类可进管线的工具比单纯出图模型更实用。"
        }
      ]
    },
    {
      "id": "os-tinydroid",
      "category": "opensource",
      "subcategory": "模拟器",
      "title": "tinydroid：50 MB 内存跑完整 Android 模拟器，单进程运行 Android 11 应用",
      "summary": "zhinea 开源 tinydroid，宣称以 50 MB 内存运行完整 Android 模拟器：不使用虚拟机，在单进程内运行 Android 11 应用，支持 Windows、Linux 与浏览器环境。",
      "source": "GitHub / zhinea",
      "date": "2026-12-30",
      "url": "https://github.com/zhinea/tinydroid",
      "image": "https://repository-images.githubusercontent.com/1514605974/b9e1f55d-9206-46ee-a8dc-e9619262f5f4",
      "badge": "开源工具",
      "badgeType": "opensource",
      "readTime": 4,
      "hotScore": 87,
      "tags": [
        "tinydroid",
        "50MB内存",
        "Android 11",
        "无虚拟机"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库介绍称可用 50 MB 内存运行整个 Android 模拟器，并在单进程内执行 Android 11 应用",
            "不依赖虚拟机，支持 Windows、Linux 以及浏览器环境"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把模拟器压进单进程与极小内存，对移动端自动化测试、批量兼容性回归甚至网页端试玩都有想象空间；实际落地仍要看兼容性覆盖与图形后端完成度。"
        }
      ]
    },
    {
      "id": "os-weft",
      "category": "opensource",
      "subcategory": "引擎实现",
      "title": "weft：面向数值计算的免费开源 C# 3D 引擎",
      "summary": "weftengine 开源 weft，定位为「为算数字而造」的免费开源 C# 3D 引擎，强调计算密集场景下的引擎实现。",
      "source": "GitHub / weftengine",
      "date": "2026-12-30",
      "url": "https://github.com/weftengine/weft",
      "image": "https://opengraph.githubassets.com/8daf924cbd2f219dbf2c7060349a84e272a5dcf6816056e8590cf29dfe283340/weftengine/weft",
      "badge": "开源引擎",
      "badgeType": "opensource",
      "readTime": 3,
      "hotScore": 80,
      "tags": [
        "weft",
        "C#",
        "3D引擎",
        "数值计算"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库简介标明 weft 是免费、开源的 C# 3D 引擎，设计目标为「made for crunching numbers」"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用 C# 实现 3D 引擎并明确以数值吞吐为目标，适合拿来对照学习引擎数据结构与并行计算组织方式，而不必一上来就面对商业引擎的庞大抽象层。"
        }
      ]
    },
    {
      "id": "os-xengine",
      "category": "opensource",
      "subcategory": "引擎实现",
      "title": "XEngine：基于 .NET 11 的开源纯 C# 3D AI 引擎，覆盖微信与抖音小游戏",
      "summary": "FlameskyDexive 开源 XEngine，定位为基于 dotnet11 的开源纯 C# 3D AI 游戏引擎，类 Unity 设计，支持 PC、HarmonyOS、Android、iOS、WebGL 以及微信、抖音小游戏平台。",
      "source": "GitHub / FlameskyDexive",
      "date": "2026-12-30",
      "url": "https://github.com/FlameskyDexive/XEngine",
      "image": "https://opengraph.githubassets.com/9b7f67a93817e1a0a57a9d6a50d85be6926c8dda41257d8e392485719b621cb6/FlameskyDexive/XEngine",
      "badge": "开源引擎",
      "badgeType": "opensource",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "XEngine",
        "dotnet11",
        "纯C#",
        "微信小游戏"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库介绍称 XEngine 是基于 dotnet11 的开源 C# 3D AI 游戏引擎，定位为类 Unity 的纯 C# 实现",
            "目标平台包括 PC、HarmonyOS、Android、iOS、WebGL 以及微信与抖音小游戏"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把小游戏平台写进开源引擎的一级支持列表，说明国内小游戏生态对引擎侧的吸引力正在上升；评估时重点看构建体积、包体裁剪与平台 API 覆盖，而非仅看平台清单。"
        }
      ]
    },
    {
      "id": "os-neural-shading",
      "category": "opensource",
      "subcategory": "着色器研究",
      "title": "shader-slang/neural-shading-s26 开源：SIGGRAPH 2026 神经着色实战课程材料",
      "summary": "shader-slang 组织公开 SIGGRAPH 2026「hands-on neural shading with Slang」课程材料仓库 neural-shading-s26，配套 Slang 2026.12 与 slangpy，演示把神经网络直接放进实时片元着色器以替代传统贴图与 BRDF 近似。",
      "source": "GitHub / shader-slang",
      "date": "2026-12-30",
      "url": "https://github.com/shader-slang/neural-shading-s26",
      "image": "https://opengraph.githubassets.com/c38a89f5a09289ee889436f002b1cab08410f563147aa2340493abf5908a1c03/shader-slang/neural-shading-s26",
      "badge": "课程开源",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Slang",
        "Neural Shading",
        "SIGGRAPH 2026",
        "slangpy"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库为 SIGGRAPH 2026 神经着色课程材料，提供基于 Slang 的动手实例",
            "相关技术路线由 Slang 团队与业界共同公开，搭配 slangpy 0.43.1 与 Slang 2026.12 使用"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "神经材质把「采样多张贴图 + 解析 BRDF」压缩成潜纹理加微型网络，是图形学里少见的能同时省带宽与提表现的方向；先用课程工程跑通单材质，再谈项目接入更稳妥。"
        }
      ]
    },
    {
      "id": "os-anime-pilot",
      "category": "opensource",
      "subcategory": "程序化角色",
      "title": "anime-pilot：用代码在 Clay Engine 中构建动漫角色",
      "summary": "andrewtdiz 开源 anime-pilot，展示如何在 Clay Engine 中完全以代码构建一个动漫风格角色，为程序化建模与角色表现提供可运行示例。",
      "source": "GitHub / andrewtdiz",
      "date": "2026-12-30",
      "url": "https://github.com/andrewtdiz/anime-pilot",
      "image": "https://opengraph.githubassets.com/1c3855f5e892e4e072fc727496b99f8508d37e53fccfc3afee345b2dcc7d7f3f/andrewtdiz/anime-pilot",
      "badge": "开源示例",
      "badgeType": "opensource",
      "readTime": 3,
      "hotScore": 78,
      "tags": [
        "anime-pilot",
        "Clay Engine",
        "程序化角色"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库简介为「An anime character built from code in Clay Engine」，以代码方式生成动漫角色"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "程序化角色的价值不在取代手工建模，而在把五官、发型与配色的参数空间暴露出来，便于做批量变体与风格一致性验证。"
        }
      ]
    },
    {
      "id": "os-pill",
      "category": "opensource",
      "subcategory": "引擎实现",
      "title": "Pillware/Pill：主打现代与性能的免费开源游戏引擎",
      "summary": "MattSzymonski 与 Pillware 开源 Pill 引擎，仓库定位为「现代、免费且极快的游戏引擎」，持续接受社区贡献。",
      "source": "GitHub / Pillware",
      "date": "2026-12-30",
      "url": "https://github.com/MattSzymonski/Pill-Engine",
      "image": "https://opengraph.githubassets.com/a518998dd7f90a1e1e86d9ec1f43c1d88ed97fa3e09364f07e89d2dd352823aa/Pillware/Pill",
      "badge": "开源引擎",
      "badgeType": "opensource",
      "readTime": 3,
      "hotScore": 77,
      "tags": [
        "Pill Engine",
        "开源引擎",
        "C++"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "仓库简介为「Modern, free and blazingly fast game engine」，以性能与现代化架构为主要卖点"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "新兴开源引擎的判断顺序建议是先看渲染后端、资源管线与调试工具是否齐全，再看基准测试数字；性能标语容易写，稳定的内容生产链才决定能否做完一款游戏。"
        }
      ]
    },
    {
      "id": "tu-ue5-gpu-lighting",
      "category": "tutorials",
      "subcategory": "性能分析",
      "title": "UE5 玩法光照 GPU 分析社区教程：Stat Unit、Stat GPU 与曝光曲线实操",
      "summary": "Epic 社区中文教程《虚幻引擎5游戏玩法光照｜GPU分析、光源开销与曝光曲线》发布，演示用 Stat Unit、Stat GPU 与 GPU Visualizer 定位最高开销 Pass，对比单个光源成本，通过衰减半径减少重叠，并用曝光曲线让同一后期体积兼顾明亮室外与昏暗室内。",
      "source": "Epic Developer Community Forums",
      "date": "2026-12-30",
      "url": "https://forums.unrealengine.com/t/community-tutorial-5-gpu/2887958",
      "image": "https://d3kjluh73b9h9o.cloudfront.net/original/4X/2/9/b/29baba797e2c83ded8d953a8b17e3828436ca428.png",
      "badge": "社区教程",
      "badgeType": "tutorials",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "UE5",
        "Stat GPU",
        "曝光曲线",
        "体积阴影"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "教程涵盖用 Stat Unit、Stat GPU 与 GPU Visualizer 找出开销最高的渲染 Pass",
            "讲解体积阴影、IES 配置文件与光照函数如何改变单个光源开销，并通过解读光照复杂度、收缩衰减半径减少重叠",
            "示范用曝光曲线让一个后期处理体积同时应对明亮的室外与昏暗的室内，并将场景重新布光为黄昏日落与夜晚"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "灯光优化的常见误区是凭肉眼直接删灯，结果把氛围一并删掉；先用 GPU Visualizer 找到真正吃帧的 Pass，再动半径、阴影与曝光曲线，改动才可回退、可量化。"
        }
      ]
    },
    {
      "id": "tu-ue5-material-cheap",
      "category": "tutorials",
      "subcategory": "材质优化",
      "title": "Epic 社区教程：UE 5.8 材质为何昂贵，如何在观感不变下压低着色器成本",
      "summary": "Epic 社区新增面向 UE 5.8 的材质降本教程，从指令数等维度解释材质着色器变贵的成因，逐项说明哪些计算可以去掉而观感几乎不变。",
      "source": "Epic Developer Community",
      "date": "2026-12-30",
      "url": "https://dev.epicgames.com/community/learning/tutorials/Eb0we/unreal-engine-why-your-unreal-material-is-expensive-and-how-to-make-the-shader-cheaper-with-the-same-look",
      "image": "",
      "badge": "官方教程",
      "badgeType": "tutorials",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "UE 5.8",
        "材质指令数",
        "着色器优化"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "教程针对 Unreal Engine 5.8，解释是什么让材质着色器变昂贵，包括指令数等关键指标",
            "重点说明在不改变最终观感的前提下，哪些材质计算可以移除或替换"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "材质优化应建立在「先量化指令与采样、再对比截图」的流程上；仅靠经验删节点容易在移动端或特定光照条件下暴露画质回退。"
        }
      ]
    },
    {
      "id": "tu-ue5-wpo",
      "category": "tutorials",
      "subcategory": "材质实战",
      "title": "UE5 世界位置偏移 WPO 实战：风摆、漂浮与包围盒、Nanite、光追的性能账",
      "summary": "UE Central 教程讲清 UE5 世界位置偏移（WPO）的材质接法与官方材质函数选择，说明 WPO 在顶点着色器执行、不改动碰撞与导航，却会影响裁剪、阴影与光追，需手动扩大包围盒；文内给出 Sine 浮动与 SimpleGrassWind 等高频用法。",
      "source": "UE Central",
      "date": "2026-12-27",
      "url": "https://uecentral.com/archives/ue5-world-position-offset-wpo-wind-float-guide",
      "image": "https://uecentral.com/wp-content/uploads/2026/12/ue5-world-position-offset-wpo-cover-field.png",
      "badge": "实战教程",
      "badgeType": "tutorials",
      "readTime": 9,
      "hotScore": 90,
      "tags": [
        "UE5",
        "WPO",
        "SimpleGrassWind",
        "Nanite"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "WPO 输入接收世界空间 float3 位移、单位为厘米，在顶点着色器执行；只改渲染顶点位置，不改碰撞体、物理模拟、导航网格与网格资产本身",
            "位移把顶点撑出原始包围盒后可能出现错误裁剪或阴影缺失，需要手动扩大包围盒；光追中的形状需额外开启支持",
            "高频用法包括 Sine 节点做浮动平台与 SimpleGrassWind 做植被风摆；顶点稀疏的大平面需足够细分才能做出波浪"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "WPO 是典型的「便宜但容易埋坑」功能：植被动起来几乎零成本，一旦用在大型可交互平台或近景建筑上，碰撞与可见性不一致会立刻变成玩法 bug。"
        }
      ]
    },
    {
      "id": "tu-ue5-pso",
      "category": "tutorials",
      "subcategory": "启动性能",
      "title": "UE5 首次进游戏就卡顿：PSO 预缓存、捆绑缓存与 ASD 三套方案",
      "summary": "UE Central 依据官方文档梳理 UE5 首次进入场景卡顿的成因与三套解法：D3D12/Vulkan/Metal 下现场创建一个新 PSO 可能耗时 100 毫秒以上，处理顺序为确认 PSO 预缓存开启并等待 FShaderPipelineCache::NumPrecompilesRemaining() 归零，仍有漏网卡顿再补捆绑 PSO 缓存或 Advanced Shader Delivery；三套方案均不支持光追 PSO。",
      "source": "UE Central",
      "date": "2026-12-27",
      "url": "https://uecentral.com/archives/ue5-first-run-hitch-pso-precache-shader-compilation",
      "image": "https://uecentral.com/wp-content/uploads/2026/12/ue5-first-run-hitch-pso-precache-shader-compilation-cover.png",
      "badge": "实战教程",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 92,
      "tags": [
        "PSO预缓存",
        "FShaderPipelineCache",
        "ASD",
        "首帧卡顿"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "官方文档给出的数量级是现场创建一个新 PSO 可能耗时 100 毫秒甚至更久，首次进入场景触发时会表现为明显顿挫",
            "PSO 分 Graphics、Compute 与光线追踪三类；PSO 预缓存与 Advanced Shader Delivery 均不支持光线追踪 PSO",
            "处理顺序：确认默认开启的 PSO 预缓存、让加载界面等到 FShaderPipelineCache::NumPrecompilesRemaining() 归零，剩余卡顿再用捆绑 PSO 缓存补齐，三套方案可叠加"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「第一次走过去才卡」几乎都能在 PSO 编译上找到根因；把等待条件写进加载流程并用真机复测，比盲目降画质更能保住首日体验。"
        }
      ]
    },
    {
      "id": "tu-games104",
      "category": "tutorials",
      "subcategory": "引擎基础",
      "title": "GAMES104 第四讲学习笔记：从光栅化到延迟渲染与 PBR 实战",
      "summary": "CSDN 学习笔记梳理 GAMES104 第四讲渲染管线核心阶段：应用阶段 CPU 场景管理与提交、几何阶段矩阵变换与精度问题、光栅化与逐片元操作的深度测试/混合顺序/模板测试；并对比前向与延迟渲染的复杂度、G-Buffer 设计取舍与混合策略，覆盖 PBR、HDR 曝光、色调映射、合批与剔除 LOD。",
      "source": "CSDN",
      "date": "2026-12-28",
      "url": "https://blog.csdn.net/weixin_30368981/article/details/172217202",
      "image": "https://img-bss.csdnimg.cn/202112131616291007.png",
      "badge": "学习笔记",
      "badgeType": "tutorials",
      "readTime": 8,
      "hotScore": 84,
      "tags": [
        "GAMES104",
        "延迟渲染",
        "G-Buffer",
        "PBR"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "笔记按应用、几何、光栅化与逐片元操作四段拆解渲染管线，点出矩阵变换精度、深度测试、混合顺序与模板测试的决策点",
            "对比前向渲染与延迟渲染的复杂度及 G-Buffer 设计取舍，并涵盖 PBR 着色器、HDR 曝光与色调映射、线性空间、材质系统、合批优化与 LOD 剔除"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把渲染管线按「谁在 CPU 做、谁在 GPU 做、哪些状态会互相牵制」重排一遍，比背 API 更能解释移动端带宽瓶颈和透明物体排序异常。"
        }
      ]
    },
    {
      "id": "tu-slang-shader",
      "category": "tutorials",
      "subcategory": "图形前沿",
      "title": "Slang 2026.12 神经材质与 SIGGRAPH Asia 2026 实时布料解析",
      "summary": "RouderSky 技术长文拆解两条实时渲染新路线：Slang 2026.12 与 neural-shading-s26 把神经网络放进单个片元着色器，用潜纹理加微型 MLP 替代多张材质贴图与解析 BRDF；SIGGRAPH Asia 2026 则用可平铺 3D 高斯表达布料微纤维，配合视角调色板重参数化。",
      "source": "RouderSky",
      "date": "2026-12-21",
      "url": "https://roudersky.com/posts/9b4d2a17.html",
      "image": "https://article-pic-res.oss-cn-hangzhou.aliyuncs.com/imgs/cpp/graphics-shader-ep01-cover.webp",
      "badge": "深度解析",
      "badgeType": "tutorials",
      "readTime": 12,
      "hotScore": 89,
      "tags": [
        "Slang 2026.12",
        "神经材质",
        "3D高斯布料",
        "SIGGRAPH Asia"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "文章指出神经材质直接运行在硬件加速片元管线，用神经网络替代传统贴图与 BRDF 解析公式，在单个片元着色器内完成潜变量特征采样与微型 MLP 推理",
            "配套开源工程为 shader-slang/neural-shading-s26，搭配 slangpy 0.43.1 与 Slang 2026.12，目标是压缩多层车漆、丝绒等复杂材质的多贴图采样开销",
            "SIGGRAPH Asia 2026（12 月吉隆坡）提出以可平铺 3D 高斯替换传统几何曲线表达实时布料绒毛，并给出视角调色板重参数化方案"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "神经材质把算力从带宽挪到矩阵推理，落地前提是目标硬件的片元算力与推理延迟可控；在移动设备上先做材质子集试验，比整管线替换现实得多。"
        }
      ]
    },
    {
      "id": "ai-lap-3d",
      "category": "ai",
      "subcategory": "资产管线",
      "title": "光影 LAP 3D Agent 发布：参考图生成可逐部件编辑的 3D 游戏资产",
      "summary": "LightSpeed Studios 于 12 月 31 日展示 LAP 3D Agent，可把参考图或文本提示转为可逐部件编辑的 3D 资产：整合通用大模型规划、3D 生成模型、专业 DCC 操作与项目制作知识库，支持挤出、倒角、UV 展开、烘焙与绑定，并可配置 UV 重叠、烘焙瑕疵与 LOD 轮廓保持等技术检查。LAP DCC 列出覆盖 15 个领域的 688 项 AI 原生 3D 能力，其中 104 项核心算子。",
      "source": "PR Newswire / LightSpeed Studios",
      "date": "2026-12-31",
      "url": "https://www.prnewswire.com/news-releases/lightspeed-studios-debuts-lap-3d-agent-for-building-and-editing-3d-game-assets-302976838.html",
      "image": "https://mmx.prnewswire.com/media/MS2059405/20261230094358EST_image_1.jpg?id=OA3146431&p=facebook",
      "badge": "AI 3D",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 95,
      "tags": [
        "LAP 3D Agent",
        "光影",
        "可编辑3D资产",
        "688项能力"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "12 月 31 日 LightSpeed Studios 发布 LAP 3D Agent，属 LAP（LightSpeed Asset Platform）平台，把参考图或文本转成可逐部件修改的 3D 模型",
            "工作流整合四类能力：通用大模型解释需求与规划步骤、3D 生成模型产出几何与贴图、专业 3D 工具执行挤出/倒角/UV/烘焙/绑定、生产知识库注入项目规范与审核标准",
            "技术美术可配置可重复的校验规则，检查 UV 重叠或拉伸、烘焙瑕疵、可见接缝及 LOD 是否保持轮廓；引擎记录 Agent 每一步操作便于回溯修订",
            "LAP DCC 列出 15 个领域共 688 项 AI 原生 3D 能力（含 104 项核心算子），这是平台能力清单，不等同于已验证的 Agent 可调用操作；已在建筑、机械道具、载具、风格化环境与科幻飞行器五类资产上试用"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "生成式 3D 进入生产管线的关键不是「出图快」，而是能不能只改屋檐不动柱子、能不能把 UV 与 LOD 校验做成可复用的自动关卡。可编辑性、操作日志与知识库回流，才是这类 Agent 与玩具演示的分界线。"
        }
      ]
    },
    {
      "id": "ai-zaya-diffusion",
      "category": "ai",
      "subcategory": "模型发布",
      "title": "Zyphra 发布 ZAYA1.5-8B-Diffusion：1.3B 激活参数、SWE-bench Verified 61.1%",
      "summary": "Zyphra 发布开放权重的自推测扩散语言模型 ZAYA1.5-8B-Diffusion，激活参数 1.3B，在 SWE-bench Verified 上得分 61.1%，解码速度最高提升 2.1 倍。",
      "source": "AI Atlas",
      "date": "2026-12-30",
      "url": "https://atlas.prashish.com/launches/zyphra-zaya1-5-8b-diffusion",
      "image": "https://atlas.prashish.com/og/launch-zyphra-zaya1-5-8b-diffusion-b34e7df856.png",
      "badge": "模型发布",
      "badgeType": "ai",
      "readTime": 4,
      "hotScore": 87,
      "tags": [
        "ZAYA1.5",
        "扩散语言模型",
        "1.3B激活",
        "61.1%"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Zyphra 发布 ZAYA1.5-8B-Diffusion，为开放的自推测（self-speculative）扩散语言模型",
            "激活参数 1.3B，SWE-bench Verified 得分 61.1%，解码速度最高提升 2.1 倍"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把扩散解码与低激活参数结合，指向的是代码智能体对吞吐与成本的双重要求；若速度优势在真实工具链中成立，本地部署的代码辅助会多一个可选项。"
        }
      ]
    },
    {
      "id": "ai-flashlight",
      "category": "ai",
      "subcategory": "原型实验",
      "title": "OpenAI 工程师用 GPT-6.3 做出「光照才流动时间」游戏原型，播放量超 240 万",
      "summary": "OpenAI 工程师 Justin Ankrom 在 X 上展示由 GPT-6.3 Astra 开发的 54 秒游戏原型：手电筒照到的地方时间才流动，引擎每秒计算 120 次各物体受光量以决定局部时间流速。作者称 C++ 编写的引擎与物理系统可模拟最多 1000 万个水粒子、超 100 万个火焰计算单元，但参数未经独立性能验证；演示视频播放量超 240 万。",
      "source": "搜狐（人工智能日报网）",
      "date": "2026-12-31",
      "url": "https://www.sohu.com/a/1122541946_419188",
      "image": "",
      "badge": "AI 原型",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 93,
      "tags": [
        "GPT-6.3 Astra",
        "控时手电筒",
        "120次/秒",
        "1000万水粒子"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "OpenAI 工程师 Justin Ankrom 展示用 GPT-6.3 Astra 开发的游戏原型，仅手电筒照到的区域时间流动，演示视频约 54 秒、浏览量超过 240 万次",
            "据作者介绍，引擎每秒进行 120 次计算判断各物体受光量，决定同一道海浪不同位置水滴的时间流速",
            "作者称 GPT-6.3 Astra 用 C++ 从零编写引擎与物理系统，支持最多 1000 万个水粒子与超过 100 万个火焰计算单元；上述参数尚未经独立性能测试验证",
            "Ankrom 回应称该作品距离具备完整玩法、成长系统、难度曲线与剧情的成熟游戏仍很远，并认为 AI 会让小工作室敢尝试过去需数百万美元与上百人团队的项目"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "一段能引发传播的原型，证明的是「创意规则 + 快速验证」的门槛在下降，不是「AI 已能替代游戏开发」。把光照与时间流速绑成一条机制，真正难的部分仍是可玩性与反复打开的动机。"
        }
      ]
    },
    {
      "id": "ai-agentkernel",
      "category": "ai",
      "subcategory": "模型评测",
      "title": "AgentKernel 12 月游戏开发模型榜：GPT-6.3 Astra 以 1618 Elo 居首",
      "summary": "AgentKernel 于 12 月 31 日更新「Game development」模型排名：GPT-6.3 Astra 以 Elo 1618 领先 Claude Opus 5.6（1531）与 Claude Fable 5.2（1482）；开源权重最佳为 Inkling 2 Small（1378），输入/输出每百万 token 价格 0.19/1.50 美元。榜单按生成结果的用户两两投票计算 Elo，与非 index 分数不可直接比较。",
      "source": "AgentKernel",
      "date": "2026-12-31",
      "url": "https://www.agentkernel.si/best-ai/game-development",
      "image": "https://www.agentkernel.si/og.png",
      "badge": "模型榜单",
      "badgeType": "ai",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "AgentKernel",
        "GPT-6.3 Astra",
        "Inkling 2 Small",
        "Elo 1618"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "截至 2026 年 12 月 31 日 22:40 UTC，GPT-6.3 Astra 以 Elo 1618 居游戏开发榜首位，其后为 Claude Opus 5.6（1531）、Claude Fable 5.2（1482）",
            "开源权重最佳为 Thinking Machines 的 Inkling 2 Small，Elo 1378，输入/输出每百万 token 定价 0.19 / 1.50 美元",
            "榜单 Elo 来自生成结果的两两用户投票，与 index 分数不可直接比较，按小时更新"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "榜单适合用来缩小选型范围，不宜直接决定工具链：游戏开发任务差异极大，着色器、关卡脚本、美术资产生成的胜出模型往往不是同一个，按自身任务做小样本盲测更可靠。"
        }
      ]
    },
    {
      "id": "ai-coding-agents",
      "category": "ai",
      "subcategory": "智能体动态",
      "title": "AI Timeline 编码与智能体专题累计 457 条：代码生成、自动评审与智能体工作流",
      "summary": "AI Timeline 的 Coding & Agents 专题汇总代码生成、自动化评审与开发者智能体工作流，累计收录 457 条动态并逐条指向原始来源，便于按时间线追踪工具链演进。",
      "source": "AI Timeline",
      "date": "2026-12-31",
      "url": "https://aitimeline.news/en/topics/coding-agents",
      "image": "https://aitimeline.news/assets/og-topics-en.41059d94.png",
      "badge": "专题索引",
      "badgeType": "ai",
      "readTime": 3,
      "hotScore": 76,
      "tags": [
        "AI Timeline",
        "Coding Agents",
        "457条"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "专题覆盖代码生成、自动化评审与智能体工作流，截至收录时共 457 条动态",
            "每条记录均附原始报告链接，按时间线组织"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "在模型每周更新的节奏下，按时间线回溯「哪项能力真正进了工程」比追单条发布更有用；把工具评测结论连同版本号一起记录，团队才不会反复踩同一坑。"
        }
      ]
    },
    {
      "id": "ai-seed3d",
      "category": "ai",
      "subcategory": "3D 生成",
      "title": "字节 Seed3D 3.0：AI 生成 3D 资产如何跨过「能看不能用」的门槛",
      "summary": "GameLook 对话字节 Seed3D 团队朱诗敏，围绕 AI-3D 生成从道具模型到完整场景与角色形象进入工业化管线的现实挑战展开：模型能快速生成 3D 外形，但产物能否直接用于正式项目仍是核心问题。",
      "source": "GameLook（腾讯新闻）",
      "date": "2026-12-24",
      "url": "https://news.qq.com/rain/a/20261224A0IKOV00",
      "image": "",
      "badge": "技术访谈",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Seed3D 3.0",
        "字节",
        "3D美术资产",
        "工业化管线"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "报道围绕字节 Seed3D 3.0 及朱诗敏的分享展开，讨论 AI-3D 生成从简单道具扩展到完整场景与角色形象的过程",
            "文中指出产业现实挑战在于：AI 可快速生成 3D 模型，但生成结果并不等同于可直接进入正式项目的可用资产"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "3D 生成进入管线的分水岭是拓扑、UV、材质通道与命名规范能否对齐引擎标准；评估这类工具时应直接拿项目内真实资产做回环测试，而不是只看展示图。"
        }
      ]
    },
    {
      "id": "ct-netease-campus",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "网易互娱 2027 届校园招聘开放：引擎、图形、AI Agent 与客户端/服务端岗位",
      "summary": "网易互娱 2027 届校园招聘简章由河南工程学院就业信息网发布，岗位覆盖游戏引擎、图形开发、数值、战斗策划、客户端/服务端研发、AI Agent、关卡/系统策划、3D 美术、动画与测开等，工作地可选广州、杭州、上海，投递截止 2027 年 1 月 21 日。",
      "source": "河南工程学院就业信息网（网易互娱）",
      "date": "2026-12-21",
      "url": "https://haue.goworkla.cn/module/position_brief_detail/id-116211/nid-6488",
      "image": "",
      "badge": "招聘·校招",
      "badgeType": "recruit",
      "readTime": 4,
      "hotScore": 88,
      "tags": [
        "网易互娱",
        "2027届校招",
        "游戏引擎",
        "AI Agent"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "发布时间 2026 年 12 月 21 日，到期时间 2027 年 1 月 21 日；招聘单位为网易互娱",
            "岗位覆盖游戏引擎、图形开发、数值、文案、战斗策划、游戏音效设计、客户端/服务端研发、AI Agent、关卡/系统策划、3D 美术、动画、测开等",
            "工作地广州、杭州、上海可选，简章附大使内推码与投递链接"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "技术岗清单里「图形开发」与「AI Agent」并列，反映游戏研发对渲染底层和智能体工作流的需求同时扩张；校招投递宜按职能准备可运行的工程样例，而非泛泛罗列课程。"
        }
      ]
    },
    {
      "id": "ct-leihuo-intern",
      "category": "contest",
      "subcategory": "招聘·实习",
      "title": "网易游戏雷火 27 届精英实习提前批：游戏引擎/渲染、客户端、TA 等方向免笔试",
      "summary": "网易游戏雷火 27 届游戏程序与策划精英实习提前批开放，投递时间 12 月 25 日至 1 月 25 日，面向 2027 届在校生，包含游戏引擎/渲染、客户端、服务端、技术美术与策划方向；提前批免笔试，2—3 轮业务面加 1 轮 HR 面，与春招精英实习不冲突。",
      "source": "51mee",
      "date": "2026-12-25",
      "url": "https://offers.51mee.com/offer-detail/A2IREMKU.html",
      "image": "",
      "badge": "招聘·实习",
      "badgeType": "recruit",
      "readTime": 4,
      "hotScore": 86,
      "tags": [
        "网易雷火",
        "27届提前批",
        "引擎/渲染实习",
        "免笔试"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "面向 2027 届在校生的雷火游戏程序与策划精英实习提前批，投递窗口 12 月 25 日至 1 月 25 日，可随时入职",
            "游戏引擎/渲染实习要求计算机、软件、数字媒体、数学、物理等相关专业，具备图形学基础并熟练掌握 C/C++ 或其他编程语言",
            "同步开放客户端、服务端、技术美术与策划（数值/系统/文案/战斗/关卡）精英实习；提前批与春招不冲突、免笔试，流程为 2—3 轮业务面加 1 轮 HR 面，导师 1V1 指导"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "提前批把「免笔试 + 直通项目组」作为交换条件，意味着简历与作品集需要直接证明工程能力；图形学基础加 C/C++ 仍是引擎/渲染岗最硬的两块敲门砖。"
        }
      ]
    },
    {
      "id": "ct-mihoyo-campus",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "米哈游 2027 届校园招聘简章：客户端、服务器、引擎、渲染与 AI 岗，以上海为主",
      "summary": "暨南大学就业网转载的米哈游 2027 届校园招聘简章面向 2027 届应届毕业生，工作地点以上海为主，技术类开放客户端、服务器、引擎、渲染、AI、安全与测试开发，另有美术、策划与综合类岗位；福利包含六险一金、1v1 Mentor 带教与每年两次调薪窗口。",
      "source": "中公网校（转载暨南大学就业网）",
      "date": "2026-08-24",
      "url": "https://www.eoffcn.com/kszx/detail/2193695.html",
      "image": "",
      "badge": "招聘·校招",
      "badgeType": "recruit",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "米哈游",
        "2027届校招",
        "引擎/渲染",
        "上海"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "招聘对象为 2027 届应届毕业生，工作地点以上海为主，具体岗位以校招官网展示为准",
            "技术类岗位包括客户端、服务器、引擎、渲染、AI、安全、测试开发；美术类含原画、模型、动画、技术美术；策划类含系统、数值、关卡、文案",
            "员工成长体系包含 1v1 专属 Mentor 带教、清晰晋升通道与每年两次调薪窗口"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "引擎、渲染与 AI 同时列入技术类前列，与近期行业对底层图形与生产工具链的投入一致；第三方转载页仅作信息聚合，正式投递仍须以企业校招官网为准。"
        }
      ]
    },
    {
      "id": "ct-ggj-northshore",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "GGJ 2027 北美海岸站：1 月 29—31 日 48 小时混合创作，限 50 人免费",
      "summary": "Global Game Jam 2027 North Shore Game Jam 由蒙塞拉特艺术学院的 Games, Toys, Play 项目承办，时间 2027 年 1 月 29 日 17:00 至 1 月 31 日 17:00，采用线上线下混合形式，场地位于美国马萨诸塞州 Beverly 的 Hardie Building H101；限 18+、容量 50 人、免报名费，站点偏向动画与插画等艺术方向，现场提供 iMac、Adobe Suite、Unity 与 Unreal 设备。",
      "source": "Global Game Jam 官方站点",
      "date": "2026-12-31",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-north-shore-game-jam",
      "image": "",
      "badge": "创作赛事",
      "badgeType": "contest",
      "readTime": 4,
      "hotScore": 79,
      "tags": [
        "GGJ 2027",
        "North Shore",
        "1月29—31日",
        "限50人"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "活动为 Global Game Jam 48 小时创作，时间 2027 年 1 月 29 日 17:00 至 1 月 31 日 17:00，形式为 Hybrid；地址 Hardie Building H101, 23 Essex St, Beverly, MA 01915",
            "承办方为 Montserrat College of Art，站点已运行超过 10 年，以艺术类参与者为主，鼓励插画、动画、设计、工艺与音乐创作者参与，支持数字与实体游戏",
            "年龄限制 18+，最大容量 50 人，免费参加，外部报名链接为 forms.gle/Jjpv7xBppzz1nYJe7；现场可用 iMac、Adobe Suite、Unity、Unreal 与 Garage Band"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "艺术院校站点把「非程序员也能做游戏」写进场地与设施配置，正好补上 Game Jam 常见的职能失衡；跨职能组队的质量，往往比 48 小时里的技术炫技更决定成品完成度。"
        }
      ]
    },
    {
      "id": "ct-ggj-hamar",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "GGJ 2027 挪威哈马尔站：250 余人线下 48 小时创作，报名费 211 挪威克朗",
      "summary": "Global Game Jam 2027 Hamar 站于 2027 年 1 月 29 日 14:00 至 1 月 31 日 18:00 在挪威内陆大学哈马尔校区（Holsetgata 31）线下举办，合作方为 University of Inland Norway, The Game School；面向 18+ 开放、容量 300 人、报名费 211 挪威克朗（含 T 恤与餐饮），预计超过 250 名开发者与学生参与，现场提供导师、淋浴、独立休息区与设备借用。",
      "source": "Global Game Jam 官方站点 / gamejam.no",
      "date": "2026-12-31",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-global-game-jam-hamar",
      "image": "",
      "badge": "创作赛事",
      "badgeType": "contest",
      "readTime": 4,
      "hotScore": 78,
      "tags": [
        "GGJ 2027",
        "Hamar",
        "300人容量",
        "211 NOK"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "时间 2027 年 1 月 29 日 14:00 至 1 月 31 日 18:00，线下举办，地址 Holsetgata 31, 2317 Hamar, Norway，预计超过 250 人参与",
            "年龄限制 18+，最大容量 300 人，入场费 211 挪威克朗（含 T 恤与餐饮），外部报名入口 gamejam.no，教育合作方为 University of Inland Norway, The Game School",
            "站点提供 24 小时安保、导师、设备借用、淋浴、独立睡眠区与无麸素/素食餐食，并设 Twitch 直播"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把睡眠、淋浴、餐饮与导师都列进站点配置，本质是在降低 48 小时高强度创作的体力门槛；赛事组织越专业，新手越敢第一次报名。"
        }
      ]
    }
  ]
};
