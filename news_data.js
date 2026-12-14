window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-15",
    "weekday": "星期二",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-15 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "谷歌 Gemini 智能体向美加澳韩开放：能同时打电话询价、比价下单，从答题走向办事",
      "虚幻 5.9 把浏览器运行与 AI 代理写进编辑器；Godot 4.8 正式版落地，移除子节点最高提速 220 倍",
      "DeepSeek V4.1-Flash-1214 英伟达＋昇腾联合训练主攻 Computer Use；OpenAI Skydive 语音接管 Mac 快 17—26 倍",
      "Baku 把 Blender 变成代理可调的无头服务；8GB 显存的 ACE Music 55 秒生成一首歌",
      "StatePortal 指出仅 7.33% 开源游戏有自动化测试；冯骥称未来稀缺的是顶尖模型与算力",
      "GGJ 2027 广州冲全国最大单站；米哈游 12/17 交大策划专场契合者可免笔试直通面试"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 落地 Web 浏览器运行与 Unreal MCP 自启，新 EULA 放宽源码分享",
        "badge": "UE 5.9",
        "color": "#0f172a"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6.7 LTS 提供实时 URP 光照与 Surface Cache GI，通往 Unity 7",
        "badge": "6.7 LTS",
        "color": "#3f51b5"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 正式版发布，Trail3D 与纹理流落地，C# 需 .NET 10",
        "badge": "4.8",
        "color": "#478cbf"
      },
      {
        "name": "Defold",
        "type": "引擎",
        "status": "1.14.2 稳定版收敛，Linux 默认 Vulkan 且 JSON 解码提速",
        "badge": "1.14.2",
        "color": "#3d7f9c"
      }
    ]
  },
  "hero": {
    "id": "hero-gemini-agent",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "AI 智能体",
    "title": "谷歌把 Gemini 变成能打电话比价的管家：智能体从答题走向办事",
    "summary": "谷歌 12 月 14 日宣布向美加澳韩符合条件用户免费开放新版 Gemini 智能体，覆盖手机、网页与桌面端。它能在同一段持续对话里提问、订计划、办任务：演示中同时致电五家轮胎店询价并给出文字记录，还能盯折扣用 Google Pay 下单、清晨据邮件与日历生成简报。付费推广承诺明确标注。从「问答案」升级到「替你跑腿」，这比模型跑分更接近普通人感知的 AI 分水岭，也给做游戏内助手的团队立了个交互范本。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-hero-gemini-agent.jpg",
    "source": "腾讯新闻（财联社）",
    "date": "2026-12-15",
    "url": "https://news.qq.com/rain/a/20261215A032B800",
    "readTime": "8 分钟",
    "hotScore": 96,
    "tags": [
      "Gemini",
      "AI 智能体",
      "通用助手",
      "Duplex"
    ],
    "content": [
      {
        "type": "list",
        "title": "事实要点",
        "items": [
          "12 月 14 日起向美、加、澳、韩符合条件用户免费开放，覆盖安卓/iOS/网页与桌面端",
          "同一段持续对话里完成提问、计划与执行，无需反复切换模式",
          "演示中同时致电五家轮胎店询价并给文字记录；可盯价用 Google Pay 购买",
          "每天据邮件与日历生成个性化简报，发消息/付款等重要操作需语音或点屏确认",
          "谷歌称当前无广告，未来若有付费推广会明确标注"
        ]
      },
      {
        "type": "text",
        "title": "学习观察",
        "text": "真正的边界不在模型多聪明，而在它能否拿到「打电话、付款」这类现实权限。谷歌把十年 Duplex 电话技术与大模型的任务规划拼在一起，把智能体的落点从对话框推到了交易环节。大批应用正涌向这个方向，但决定用户是否放心交权的，恰恰是那些看似不起眼的「人工确认」设计——信任是靠可控换来的，不是靠能力宣言。"
      }
    ]
  },
  "items": [
    {
      "id": "ind-sweetbaby",
      "category": "industry",
      "subcategory": "公司动向",
      "title": "清空官网的 Sweet Baby 没倒闭：拿加拿大基金 13 万加元做起自研游戏",
      "summary": "腾讯新闻 12 月 14 日援引 4Gamers 报道，曾因官网清空被传濒临倒闭的游戏 DEI 顾问公司 Sweet Baby Inc，出现在加拿大媒体基金会（CMF）2026 年春季原型开发计划 22 家获资助名单中，拿到约 13.35 万加元（约合人民币 62 万元）专项资金，用于开发英法双语主机游戏《PROJECT ROADSIDE》。资助 4 月开放申请、8 月 12 日公布，玩法、剧情与机制均未披露。以顾问身份转身做自研，这家争议公司选了最低调的 continuation。",
      "source": "腾讯新闻",
      "url": "https://news.qq.com/rain/a/20261214A04QYA00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-ind-sweetbaby.jpg",
      "badge": "行业热点",
      "badgeType": "business",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 87,
      "tags": [
        "Sweet Baby Inc",
        "加拿大媒体基金",
        "PROJECT ROADSIDE",
        "游戏资助"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Sweet Baby Inc 获加拿大媒体基金约 13.35 万加元资助，用于开发《PROJECT ROADSIDE》",
            "入选 2026 年春季原型开发计划 22 家获资助名单，8 月 12 日已公布",
            "该项目为英法双语主机游戏，玩法、剧情与机制尚未披露",
            "官网 2026 年 10 月被清空，一度传出公司可能濒临倒闭"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "从叙事顾问到拿公共基金做自研， Sweet Baby 的转向说明「内容咨询」这条线的天花板确实有限——真正的话语权还是在有自己的作品。加拿大这套早期原型资助机制，给小型团队提供了不靠发行商也能起步的通道，值得做独立项目的开发者留意各国类似的基金计划。"
        }
      ]
    },
    {
      "id": "ind-moon-active",
      "category": "industry",
      "subcategory": "裁员·人事",
      "title": "休闲游戏大厂一边创纪录一边裁人：AI 把「关卡工坊」这套打法攻破了",
      "summary": "腾讯新闻 12 月 14 日梳理海外休闲手游裁员潮：《糖果传奇》开发商 King 曾裁约 200 人，集中在关卡设计、叙事、UX 与用研；《金币大师》开发商 Moon Active 2026 年三轮共裁约 365 人，却称今年是「创纪录的营收之年」；《梦幻花园》开发商 Playrix 四年把团队从 4500 人压到目标 700—900 人。AI 已能数分钟模拟玩家把关卡打数千次、自动判难度抓 bug。当最标准化的生产环节被啃下，「增长不保人头」会成为新常态。",
      "source": "腾讯新闻",
      "url": "https://news.qq.com/rain/a/20261214A0HVZS00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-ind-casual-layoffs.jpg",
      "badge": "行业热点",
      "badgeType": "business",
      "date": "2026-12-14",
      "readTime": "8 分钟",
      "hotScore": 93,
      "tags": [
        "休闲游戏",
        "AI 裁员",
        "关卡设计",
        "降本增效"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "King 2025 年 7 月裁约 200 人，岗位集中在关卡设计、叙事、UX、用户研究",
            "Moon Active 2026 年三轮共裁约 365 人，同时预计全年营收创纪录",
            "Playrix 四年从 4500 人压向 700—900 人目标",
            "AI 机器人数分钟模拟玩家打某关数千次，自动判难度、抓 bug、给调整建议"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "被裁的恰恰是「最会做内容」的岗位，而不是算力或发行。这提示一个残酷的取舍：当关卡与叙事能被机器批量试探，人的价值要往「定义什么值得做」而非「把它做出来」迁移。中小团队若还把流程建立在海量试错上，最好早点重构工作流。"
        }
      ]
    },
    {
      "id": "ind-gta6-ban",
      "category": "industry",
      "subcategory": "政策·合规",
      "title": "《GTA6》国内直播全面停摆：没有版号，热度再高也进不了直播间的门",
      "summary": "红星资本局 12 月 14 日核验，B 站、抖音、快手、小红书、虎牙、斗鱼均检索不到正常开播的《GTA6》直播间，多家平台确认已执行禁播。依据 2022 年主管部门通知，网络视听不得直播未经审批的游戏，规则不以主播是否盈利为区分。该作 11 月 19 日主机首发、首日零售额 37.9 亿美元，但始终未获国内进口版号。合规不是热度的附赠品，而是发行前置条件。",
      "source": "腾讯新闻（红星资本局）",
      "url": "https://news.qq.com/rain/a/20261214A091IG00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-ind-gta6-ban.jpg",
      "badge": "行业热点",
      "badgeType": "business",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 91,
      "tags": [
        "GTA6",
        "游戏直播",
        "版号",
        "内容合规"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12 月 14 日主流平台均无法检索到正常开播的《GTA6》直播间",
            "依据 2022 年通知，未经批准的游戏不得以直播、短视频等形式传播",
            "该作 11 月 19 日主机首发，首日零售额约 37.9 亿美元",
            "未取得中国大陆进口网络游戏版号，国内无官方发行渠道"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "热度与合规是两条平行线，交汇处才叫生意。对做国内发行的团队，这条新闻的价值不在评判某款游戏，而在提醒：版号、直播授权这些「非技术」环节，往往比渲染管线更能决定一款产品能不能被看见。把合规核验前置到立项，比上线后补救便宜得多。"
        }
      ]
    },
    {
      "id": "ind-somo",
      "category": "industry",
      "subcategory": "投融资",
      "title": "SOMO 从 Animoca Brands 分拆独立并完成新一轮融资：首站打韩国",
      "summary": "腾讯新闻 12 月 14 日转发 Foresight News 消息，数字收藏品与游戏公司 SOMO 宣布从 Animoca Brands 分拆，并完成新一轮融资，投资方包括 Animoca Brands、Sublime Ventures 与 JPEG Trading。分拆后 SOMO 组建专职管理团队、独立核算，新资金用于扩展 SOMO Universe 生态并推进亚洲扩张，首站聚焦韩国，随后进入东南亚及全球市场。SOMO 于 2026 年 1 月被 Animoca Brands 收购，此次为并购后再独立运作。",
      "source": "腾讯新闻（Foresight News）",
      "url": "https://news.qq.com/rain/a/20261214A0FZ2M00",
      "image": "",
      "badge": "行业热点",
      "badgeType": "business",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 76,
      "tags": [
        "SOMO",
        "Animoca Brands",
        "分拆融资",
        "亚洲市场"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12/14 宣布从 Animoca Brands 分拆，完成新一轮融资",
            "投资方含 Animoca Brands、Sublime Ventures 与 JPEG Trading",
            "分拆后独立核算、组建专职管理团队，资金用于扩展 SOMO Universe",
            "亚洲扩张首站韩国，之后拓展东南亚与全球；此前 1 月刚被 Animoca 收购"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "被收购不到一年再分拆独立，本质是母公司与子业务在增长节奏上没对齐——大厂体系里的创新业务，独立往往比收纳更能跑起来。对中小团队，这类「并购—分拆—再融资」的循环也提示：资本结构不是终点，找到愿意为垂直赛道单独买单的钱才是。"
        }
      ]
    },
    {
      "id": "ind-naavik",
      "category": "industry",
      "subcategory": "数据观察",
      "title": "Naavik 年终盘点把 GTA6 与裁员潮并置：一款封神，一行业收缩",
      "summary": "Hollywood Tomorrow 12 月 14 日转述 Naavik 年终播客：主持人 Kalie Moore 与 GamesIndustry.biz 编辑总监 Jon Hicks 把《GTA6》称作「娱乐史上最大首发」，同时指出 2026 年行业裁员总数超过 2025 年全年。Hicks 认为 PC 是《GTA6》下一阶段增长的重要通道，并提醒 2027 年要盯欧盟《数字公平法案》；播客还提到外包竞标中「AI 能否压低项目成本」已成高频问题。两项数据讲着同一市场的不同故事。",
      "source": "Hollywood Tomorrow（Naavik）",
      "url": "https://hollywood-tomorrow.com/article/naaviks-2026-games-review-pairs-gta-6-with-rising-layoffs-45ui",
      "image": "https://hollywood-tomorrow.com/api/public/article-image/naaviks-2026-games-review-pairs-gta-6-with-rising-layoffs-45ui",
      "badge": "行业热点",
      "badgeType": "business",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 89,
      "tags": [
        "Naavik",
        "GTA6",
        "行业裁员",
        "数字公平法案"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Naavik 把《GTA6》首发称为娱乐史上最大规模，同时称 2026 裁员总数超 2025 全年",
            "Hicks 判断 PC 平台是《GTA6》后续增长的重要通道",
            "提醒关注欧盟《数字公平法案》对游戏生意的 2027 年影响",
            "外包竞标已被要求回答「AI 能把项目成本压低多少」"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "一款现象级产品能吸走全部注意力，却不会自动改善行业的成本结构。当「AI 降本」成了竞标必答题，报价逻辑就从人月转向了算力与工具链。对小团队来说，与其争论 AI 好不好，不如把自己的可自动化环节盘清楚——那是未来谈判桌上的筹码。"
        }
      ]
    },
    {
      "id": "ind-ai-reshapes",
      "category": "industry",
      "subcategory": "深度观察",
      "title": "虎嗅长文拆解「一键生成」洪流：AI 压低门槛，稀缺的还是分发与玩法",
      "summary": "虎嗅 12 月 14 日刊文指出，AI 正大幅压低游戏开发成本：Unity 生成式工具 Unity Spark 于 12 月 3 日进入封闭测试，打通 Unity 商店 28 万多个免费资产，让用户用自然语言迭代成可玩游戏；有开发者花约一周、60 小时、500 元 Token 复刻《GTA6》三处场景。文章同时引用估算称《GTA6》已售约 5850 万份、销售额 50 亿美元。供给暴增之后，分发渠道与玩法创新反而更稀缺。",
      "source": "虎嗅网（豹变）",
      "url": "https://www.huxiu.com/article/4913397.html",
      "image": "",
      "badge": "行业热点",
      "badgeType": "business",
      "date": "2026-12-14",
      "readTime": "9 分钟",
      "hotScore": 88,
      "tags": [
        "Unity Spark",
        "AI 生成",
        "Steam 供给",
        "玩法创新"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Unity Spark 12 月 3 日进入封闭测试，打通 28 万多个免费资产，自然语言迭代成游戏",
            "有开发者约一周、60 小时、500 元 Token 复刻《GTA6》三处场景内容",
            "GameDiscoverCo 估算截至 11 月末《GTA6》售出约 5850 万份、销售额 50 亿美元",
            "文章判断：AI 带来供给暴增，分发渠道与玩法创新仍稀缺"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "门槛降到人人可入场时，瓶颈会从「能不能做出来」整体后移到「做出来给谁看」。这对独立开发者是双面刃：试错成本几乎归零，但付出的注意力成本飙升。真正的护城河又回到了选题判断与分发能力——技术平权之后，品味重新变成硬通货。"
        }
      ]
    },
    {
      "id": "gam-pragmata",
      "category": "games",
      "subcategory": "开发访谈",
      "title": "卡普空揭秘《Pragmata》延期真相：早期玩家反馈「惨烈」逼着重做",
      "summary": "Eurogamer 12 月 14 日刊出卡普空开发者 Oyama 访谈：游戏早期测试收到的玩家反馈极其严厉，很可能是多次延期的主因。他强调拿到评论后要先弄清「驱动这种印象的背后是什么」，再针对性做平衡，而不是照搬意见。卡普空 QA 团队的反馈往往与真实用户一致，因此值得信任。《Pragmata》10 月发售，销量已超 270 万份，评测给出四星。",
      "source": "Eurogamer",
      "url": "https://www.eurogamer.net/twitch-details-response-to-germany-shooting-livestream",
      "image": "https://assetsio.gnwcdn.com/-1570713550128.jpg?width=1200&height=630&fit=crop",
      "badge": "热门游戏",
      "badgeType": "game",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 87,
      "tags": [
        "Pragmata",
        "卡普空",
        "玩家测试",
        "QA"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "开发者称早期玩家反馈极其严厉，很可能是多次延期主因",
            "处理反馈要先找到「印象背后的原因」，再做针对性平衡",
            "卡普空 QA 团队反馈被认为与真实用户体验高度一致",
            "游戏 10 月发售后销量超 270 万份，Eurogamer 评测四星"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「照着评论改」和「找到评论背后的原因」是两种截然不同的迭代。前者容易把游戏改成一个迎合噪音的平均数，后者才可能修到根上。这套先诊断再开的思路，对任何做用户测试的团队都成立——反馈是线索，不是处方。"
        }
      ]
    },
    {
      "id": "gam-week-releases",
      "category": "games",
      "subcategory": "新游发售",
      "title": "本周新游前重后轻：《Silver Palace》《Frostpunk 2》扩张领跑周一",
      "summary": "AllKeyShop 12 月 14 日汇总 12/14—12/20 发售阵容：《Silver Palace》12 月 14 日登陆 PC/PS5/iOS/Android，是免费虚幻 5 蒸汽朋克侦探动作 RPG；《冰汽时代 2：The Surge》同日上线第三个也是最后一个大型扩展；12 月 15 日有《Sandcastle》《Yooka-Laylee and the Impossible Lair  definitive edition》与《Defilade》。Game Rank Report 另列《Dome Keeper》PS5 版等。周一、周二集中了本周多数主机发售。",
      "source": "AllKeyShop",
      "url": "https://www.allkeyshop.com/blog/best-new-games-releasing-this-week-december-14-20-news-d",
      "image": "https://www.allkeyshop.com/blog/wp-content/uploads/Best_NewGame_Release_OG.jpg",
      "badge": "热门游戏",
      "badgeType": "game",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 84,
      "tags": [
        "Silver Palace",
        "冰汽时代2",
        "本周新游",
        "发售日历"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "《Silver Palace》12/14 上线 PC/PS5/iOS/Android，免费虚幻 5 侦探动作 RPG",
            "《冰汽时代 2：The Surge》12/14 上线，第三个也是最后一个大型扩展",
            "12/15 有《Sandcastle》《Yooka-Laylee 决定版》与《Defilade》抢先体验",
            "本周发售集中在周一周二，随后临近圣诞明显变稀"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "发售日历前重后轻不是巧合，而是发行方抢在圣诞前锁定注意力窗口。对小团队来说，避开周一二这种「大作扎堆日」，往往比拼素材质量更能拿到曝光——排期本身就是一种低成本的分发策略。"
        }
      ]
    },
    {
      "id": "gam-gta6-complexity",
      "category": "games",
      "subcategory": "开发访谈",
      "title": "《GTA6》负责人谈复杂度的岔路口：主机越强，越难知道该在哪里停手",
      "summary": "GamesRadar 12 月 14 日刊文，Rockstar North 联席工作室负责人 Rob Nelson 表示，随着主机代际分辨率提升，「越来越难知道在复杂与简约之间该停在哪里」。他以《GTA5》到《荒野大镖客 2》再到《GTA6》为例：每一代新增的内存都诱使团队往环境 NPC、荣誉与法律系统等维度堆细节，但「在给定分辨率下，你得画出那条线」。距上一代《GTA》已 13 年，团队必须在某些地方选择收手。",
      "source": "GamesRadar+",
      "url": "https://www.gamesradar.com/games/grand-theft-auto/gta-6-boss-says-its-harder-to-know-where-to-stop-with-complexity-in-games-as-new-consoles-like-ps6-and-xbox-helix-loom/",
      "image": "https://cdn.mos.cms.futurecdn.net/SP7nn8rYzBL4MseZshjQfX-1920-80.jpg",
      "badge": "热门游戏",
      "badgeType": "game",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 86,
      "tags": [
        "GTA6",
        "Rockstar",
        "系统复杂度",
        "开发取舍"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Rob Nelson 称主机越强，越难判断复杂度应停在哪里",
            "从《GTA5》到《荒野大镖客 2》，新增内存被用于环境 NPC 与荣誉/法律系统",
            "团队强调要给玩家「与世界互动、看事情展开」的可信感",
            "《GTA6》开发历时多年，恰逢 PS5/Series 世代末期与次世代讨论升温"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「做得到」和「该做到」之间那条线，是资深团队最贵的判断。硬件升级只会不断抬高风险求的默认值，而不会替你决定边界。把「停手点」当成显式的设计决策而非被动妥协，才可能既控住成本，又保住作品的气质。"
        }
      ]
    },
    {
      "id": "gam-redrooster",
      "category": "games",
      "subcategory": "开发访谈",
      "title": "《红公鸡》团队拒做「Disco-like」：把战斗从解题方程式里删掉",
      "summary": "18183 12 月 14 日转述 The Reaction Podcast 访谈，《极乐迪斯科》原班组建的 Summer Eternal 谈新作《红公鸡》：不想做精神续作或 Disco-like 克隆，决定彻底舍弃经典战斗系统。总监图利克称新作围绕「把暴力从解决问题的方程式中移除」，省下资源投入 UE5 互动 3D 世界的物理打磨——捡火灾瓦砾、帮搭档收拾公寓、移动环境物体找暗道，灵感来自《Exanima》《半衰期：爱莉克斯》等。团队已有物理系统可玩原型。",
      "source": "18183 游戏网",
      "url": "https://m.18183.com/news/yxxw/202612/9250423.html",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-gam-redrooster.jpg",
      "badge": "热门游戏",
      "badgeType": "game",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 85,
      "tags": [
        "红公鸡",
        "Summer Eternal",
        "无战斗设计",
        "UE5"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "团队明确不做《极乐迪斯科》精神续作或 Disco-like 克隆",
            "彻底舍弃传统战斗系统，把暴力从解题方程式中移除",
            "用 UE5 互动 3D 世界做物理沉浸模拟，不用预渲染等距背景",
            "灵感来自《Exanima》《半衰期：爱莉克斯》《杀出重围》，已有物理原型"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "去掉一整套战斗系统，看似做减法，实则是把预算押在物理交互这一件事上。取舍的勇气往往来自对「自己究竟想让玩家体验什么」的清醒——先想清楚体验，再决定留哪些系统，比堆功能更容易做出辨识度。"
        }
      ]
    },
    {
      "id": "gam-mixtape",
      "category": "games",
      "subcategory": "幕后制作",
      "title": "《Mixtape》先选歌再搭游戏：Devo 金曲如何定下过场基调",
      "summary": "18183 12 月 14 日编译《Mixtape》幕后访谈：技术总监 Roman Maksymyschyn 说团队先定音乐，再用虚幻引擎把过场拆成独立子序列，让美术与动画团队能修剪、重排镜头与独立移动机位，而不必事事依赖技术团队。主角三人跟着 Silverchair《Freak》甩头的片段，就是被拆成子序列后逐段打磨。为让并行工作不破坏其他部分，团队不惜写了重复代码。",
      "source": "18183 游戏网",
      "url": "https://m.18183.com/news/yxxw/202612/9250402.html",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-gam-mixtape.jpg",
      "badge": "热门游戏",
      "badgeType": "game",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "Mixtape",
        "虚幻引擎",
        "过场动画",
        "并行工作流"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "团队先选歌再搭游戏，音乐定下各段落基调",
            "过场被拆成独立子序列，美术可修剪重排镜头、独立移动机位",
            "技术总监称 UE 在配置过场动画上对叙事价值巨大",
            "为支持并行工作，团队有意保留一定重复代码"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「重复代码」在很多团队里是禁词，但这里它是为了让美术与技术并行、互不阻塞的刻意选择。工程洁癖与产能之间需要权衡：当瓶颈在协作而非运行时，适度冗余反而是效率工具。这种从团队结构反推技术决策的思路，值得中小团队借鉴。"
        }
      ]
    },
    {
      "id": "gam-007-sales",
      "category": "games",
      "subcategory": "销量数据",
      "title": "《007 初露锋芒》全平台破 500 万：IO Interactive 最快最稳的开局",
      "summary": "网易 12 月 14 日短讯汇总，间谍动作游戏《007 初露锋芒》5 月 27 日首发，24 小时销量 150 万份、首周 270 万份，8 月超过 400 万份，12 月官方宣布全平台总销量突破 500 万份，成为 IO Interactive 销售速度最快、评价最高的作品。免费 DLC「孤注一掷」已上线，首个付费委托「阿列夫之王」预计 2027 年 2 月推出，Switch 2 版暂定 2027 年 3 月 18 日。同批消息还有《三国志 15》确认开发中。",
      "source": "网易（情报姬）",
      "url": "https://www.163.com/dy/article/LE5C2GB9053578KG.html",
      "image": "",
      "badge": "热门游戏",
      "badgeType": "game",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 82,
      "tags": [
        "007 初露锋芒",
        "IO Interactive",
        "销量",
        "DLC"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "首发 24 小时 150 万份、首周 270 万份，12 月全平台突破 500 万份",
            "成为 IO Interactive 销售速度最快、评价最高的作品",
            "免费 DLC 已上线，首个付费委托 2027 年 2 月推出，Switch 2 版 2027/3/18",
            "同批消息：《三国志 15》在系列 40 周年节点确认全力开发中"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "限免 DLC 在前、付费委托在后，再用移植版拉长尾——这是成熟 IP 常见的节奏编排。500 万销量背后不是单点爆发，而是把一款游戏的生命周期拆成多次触达。对独立团队，发售不是终点，而是内容节奏表的第一格。"
        }
      ]
    },
    {
      "id": "en-unity7b1",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 7 首个 beta 放到台面：3197 条发行说明里藏着一次大扫除",
      "summary": "Unity 官方 12 月 14 日发布 7000.0.0b1（Unity 7 首个公开 beta），单版本累计 3197 条发行说明。这轮更新除了大量崩溃修复，还集中做破坏性变更：AnimationStream 等改为 ref struct、移除已编译报错的旧音频 API、弃用 ManagedStrippingLevel.Low 与 DataMode 系列接口、Entities 移除 Journaling 窗口、升级项目会自动剔除旧的 Cloud Diagnostics 包。对仍停留在 Unity 6 的项目，这是一份值得提前读的迁移清单。",
      "source": "Unity 官方发行说明",
      "url": "https://unity.com/releases/editor/beta/7000.0.0b1",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/b9385c095d1c8c58f48fc7d4fc8ae257395169c8-266x98.png",
      "badge": "引擎前沿",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 90,
      "tags": [
        "Unity 7",
        "7000.0.0b1",
        "破坏性变更",
        "迁移"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "7000.0.0b1 于 12/14 发布，为 Unity 7 首个 beta，累计 3197 条发行说明",
            "AnimationStream/AnimationStreamMask 改为 ref struct，不能再存入字段或 job",
            "移除旧的 AudioClip.isReadyToPlay 等已为编译错误的音频 API",
            "弃用 ManagedStrippingLevel.Low 与 DataMode 系列，升级时自动移除旧 Cloud Diagnostics 包"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "beta 版的价值不在「现在能用」，而在「提前知道什么会坏」。这份清单里大量的 breaking change 意味着 Unity 7 正式迁移会是一次真金白银的工程投入。维护长线项目的团队，现在就该在分支上跑一遍升级，把 API 改动盘进排期——比正式版落地后再手忙脚乱便宜得多。"
        }
      ]
    },
    {
      "id": "en-immens",
      "category": "engine",
      "subcategory": "新引擎",
      "title": "前 Epic 老将做 AI 原生引擎 Immens：放首支预告，2027 年进 early access",
      "summary": "GamesIndustry.biz 12 月 14 日报道，由 Epic 老将组建的 AI 驱动的 3D 引擎 Immens 放出首支预告，并宣布获得来自「游戏与技术伙伴」的一笔未披露金额投资。团队由 Sjoerd De Jong、Arjan Brussee 与 Michal Valient 创立：Brussee 联合创办 Guerrilla Games 与 Boss Key，De Jong 曾任 Unreal 长期布道师，Valient 在 Guerrilla、Epic 与 Apple 任高职。平台已具备核心引擎、渲染器与工具集，含虚拟化几何、实时全局光照、世界生成、编辑器及材质/粒子编辑器，正在招募引擎开发者。",
      "source": "GamesIndustry.biz",
      "url": "https://www.gamesindustry.biz/ai-powered-game-engine-immens-announces-initial-investment-and-shows-first-trailer",
      "image": "https://assetsio.gnwcdn.com/immens.webp?width=1200&height=630&fit=crop",
      "badge": "引擎前沿",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 91,
      "tags": [
        "Immens",
        "AI 引擎",
        "Epic 老将",
        "Early Access"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12/14 发布首支预告并宣布来自游戏与技术伙伴的未披露金额初始投资",
            "创始人为 De Jong、Brussee、Valient，均有 Epic/Guerrilla 背景",
            "已具备虚拟化几何、实时全局光照、世界生成与材质/粒子编辑器",
            "计划 2027 年进入 early access，当前正招募引擎开发者"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这拨人把 AI 定位成「让引擎更可扩展」而非「一句话生成游戏」——让小团队能自己写定制粒子系统、扩展代码库，是比噱头更实际的切入点。引擎赛道多年没有新玩家敢进场，能否成事要看 2027 年的 early access 交付，但「用 AI 降低扩展门槛」这个方向值得盯着。"
        }
      ]
    },
    {
      "id": "en-playcanvas",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "PlayCanvas 2.24.4 更新：WebGPU 高斯泼溅与 HDR 后处理继续加厚",
      "summary": "PlayCanvas 引擎 12 月 9 日发布 v2.24.4。项目基于 WebGL2/WebGPU 构建，提供基于物理的材质、簇照明、软阴影与 WebGPU 计算着色器，并对 3D Gaussian Splatting 提供从加载、流送到渲染的一流支持；后处理管线含 Bloom、SSAO、TAA、景深与色彩分级，粒子系统走 GPU 加速。仓库 MIT 许可，累计约 1.7 万星。作为浏览器端引擎，它正把「免安装 3D」的画质上限一点点往上顶。",
      "source": "GitHub: playcanvas/engine",
      "url": "https://github.com/playcanvas/engine/releases/tag/v2.24.4",
      "image": "https://opengraph.githubassets.com/f00c080dea434ed68fc275e7fd1d145975a9660b3d1a7a0d28fb5db567102fb2/playcanvas/engine/releases/tag/v2.24.4",
      "badge": "引擎前沿",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 84,
      "tags": [
        "PlayCanvas",
        "WebGPU",
        "Gaussian Splatting",
        "浏览器引擎"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "v2.24.4 于 12/9 发布，基于 WebGL2 与 WebGPU",
            "对 3D Gaussian Splatting 提供加载、流送、渲染的一流支持",
            "HDR 后处理含 Bloom/SSAO/TAA/景深/色彩分级，粒子 GPU 加速",
            "MIT 许可，累计约 1.7 万星"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "浏览器引擎这两年悄悄吃下了不少原本属于原生引擎的画质能力。当高斯泼溅与计算着色器都能跑在标签页里，「要不要下载客户端」正在从技术问题变回产品问题——分发成本低的那一端，长期会占便宜。"
        }
      ]
    },
    {
      "id": "en-babylon",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Babylon.js 9.40.0 发布：浏览器 3D 引擎的周更节奏还在加速",
      "summary": "Babylon.js 12 月 14 日发布 9.40.0。该引擎以 TypeScript 编写，把 3D 渲染与游戏能力打包成友好的 JS 框架，主打浏览器端场景与可视化；项目累计约 2.66 万星，长期保持高频迭代。与同赛道的 PlayCanvas 一起，Babylon 把 WebGPU、PBR 材质、粒子与后处理等能力持续下放到网页环境，让「打开链接即玩」的 3D 体验逐渐接近原生应用的观感。",
      "source": "GitHub: BabylonJS/Babylon.js",
      "url": "https://github.com/BabylonJS/Babylon.js/releases/tag/9.40.0",
      "image": "https://opengraph.githubassets.com/1d72e4354a2c1bbaf5a0a4be8b7ac1119792d30172e8f1ba0211211b0c87f4b7/BabylonJS/Babylon.js/releases/tag/9.40.0",
      "badge": "引擎前沿",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 82,
      "tags": [
        "Babylon.js",
        "浏览器3D",
        "WebGPU",
        "版本更新"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "9.40.0 于 12/14 发布，延续高频迭代节奏",
            "TypeScript 编写的 3D 渲染与游戏引擎，主打浏览器场景与可视化",
            "累计约 2.66 万星，社区活跃",
            "与 PlayCanvas 等共同推动网页端 3D 画质接近原生"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "周更级别的节奏说明浏览器引擎已进入成熟工程化阶段，而不是靠大版本憋惊喜。对要做轻量 3D 原型的团队，这种稳定迭代比「某个惊艳 demo」更可靠——选型时看提交频率与 issue 响应，往往比看特性列表更能预测长期成本。"
        }
      ]
    },
    {
      "id": "en-flame",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Flame 向量光栅化组件首发：Flutter 生态的 2D 渲染拼图补齐",
      "summary": "Flame 引擎 12 月 13 日发布 flame_vector_rasterizer v0.1.0。Flame 是 Flutter 生态的 2D 游戏引擎，新组件把向量图形光栅化能力引入引擎体系，让基于 SVG/路径的矢量素材能被高效渲染进游戏画面。作为独立发布的首个版本，它仍处于早期阶段，适合尝鲜与原型验证，生产使用需评估兼容性与性能边界。",
      "source": "GitHub: flame-engine/flame",
      "url": "https://github.com/flame-engine/flame/releases/tag/flame_vector_rasterizer-v0.1.0",
      "image": "https://opengraph.githubassets.com/5697eb098e4ae449280eb802e88da09167fed373b7239675d65ac6763c3f3420/flame-engine/flame/releases/tag/flame_vector_rasterizer-v0.1.0",
      "badge": "引擎前沿",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "4 分钟",
      "hotScore": 80,
      "tags": [
        "Flame",
        "Flutter",
        "向量光栅化",
        "2D 引擎"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "flame_vector_rasterizer v0.1.0 于 12/13 发布，为首个版本",
            "Flame 是 Flutter 生态的 2D 游戏引擎",
            "新组件把 SVG/路径类矢量素材渲染引入引擎",
            "v0.1.0 属早期版本，生产使用需评估兼容性与性能"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "Flutter 做游戏一直缺一块干净的矢量渲染拼图，这个组件补的正是图标、UI 与可缩放素材的痛点。生态型引擎的进步常常来自这种小组件——单个不惊艳，但拼齐之后整个技术栈就变得可用了。"
        }
      ]
    },
    {
      "id": "en-sdl",
      "category": "engine",
      "subcategory": "底层库",
      "title": "SDL 3.4.22 稳定补丁发布：GPU API 修复与一批新手柄支持",
      "summary": "SDL 官方 12 月发布 3.4.22 稳定修复版，集中在平台适配与输入设备：GPU API 修复了 Windows 最小化窗口拿到 8x8 交换链、Vulkan resolve 纹理帧缓冲查找等问题；Windows 端修正 DPI 缩放、UTF-16 文本偏移与 IME 弹窗；KMSDRM/X11 修复高刷模式刷新率读成 0；新增 AYN Thor 传感器融合、8BitDo Ultimate 2C/2.4G、Flydigi Vader 5S Pro 等手柄支持，并改善 Android 鼠标相对模式与全屏切换延迟。",
      "source": "GitHub: libsdl-org/SDL",
      "url": "https://github.com/libsdl-org/SDL/releases/tag/release-3.4.22",
      "image": "https://opengraph.githubassets.com/77ab8230938ad56d350e4fdb9729964dc2113195e422a64bea332a56ba584483/libsdl-org/SDL/releases/tag/release-3.4.22",
      "badge": "引擎前沿",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "4 分钟",
      "hotScore": 79,
      "tags": [
        "SDL 3.4.22",
        "GPU API",
        "手柄支持",
        "跨平台"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "3.4.22 为稳定 bugfix 版，覆盖 Windows/KMSDRM/X11/Android 多平台",
            "GPU API 修复最小化窗口 8x8 交换链与 Vulkan resolve 纹理查找",
            "新增 8BitDo Ultimate 2C、Flydigi Vader 5S Pro 等手柄与扳机震动支持",
            "Android 改善鼠标相对模式，修复全屏切换 500ms 延迟"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "SDL 这种底层库的补丁版没有 headline，却是无数引擎和独立游戏稳定运行的水位线。跨平台输入与 GPU API 的细碎修复，正是自研引擎团队最该省心的地方——把精力留给玩法，而不是重造这些轮子。"
        }
      ]
    },
    {
      "id": "os-baku",
      "category": "opensource",
      "subcategory": "开源工具",
      "title": "Baku 把 Blender 变成无头守护进程：让 AI 代理直接调 bpy API",
      "summary": "GitHub 新仓库 anomalyco/baku（623 星）定位为「agent-first 的无头 Blender」：以常驻守护进程方式运行，提供 CLI 与 MCP 接口，并把 Blender 的 bpy API 以 JavaScript 形式暴露给编程代理。这意味着 AI  agent 无需打开图形界面即可完成建模、绑定与渲染脚本调用。对要把美术管线自动化的团队，它把「模型生成」从人工操作界面变成了可编程接口。",
      "source": "GitHub: anomalyco/baku",
      "url": "https://github.com/anomalyco/baku",
      "image": "https://opengraph.githubassets.com/614e3355707540613dd81ae475dc8d6d5dceb6c26dc79fd36e558df1f3f064d8/anomalyco/baku",
      "badge": "开源宝库",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 89,
      "tags": [
        "Blender",
        "无头渲染",
        "MCP",
        "AI 代理"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "仓库 12 月新上架，约 623 星，定位 agent-first 无头 Blender",
            "以常驻守护进程运行，提供 CLI 与 MCP 接口",
            "把 Blender 的 bpy API 以 JavaScript 形式暴露给代理",
            "目标场景是让 AI 自动化建模、绑定与渲染脚本"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把成熟 DCC 工具改造成「可被代理调用的服务」，比另起炉灶做 AI 建模更务实——它复用了 bpy 的完整能力与既有资产管线。这类桥接项目值得关注：真正改变工作流的，往往不是新模型，而是老工具终于有了 API 化的入口。"
        }
      ]
    },
    {
      "id": "os-parallax",
      "category": "opensource",
      "subcategory": "开源工具",
      "title": "一张平面图变 60fps 2.5D 视差：Nano Banana 3 的 RGBA 分层玩法",
      "summary": "GitHub 新仓库 maobao-ai/banana3-25d-parallax（1161 星）用 Nano Banana 3 的原生 RGBA 分层能力，把一张平面图片拆成可产生视差的 2.5D 图层，输出 60fps 的视差滚动素材。思路是让模型一次性给出带透明通道的多层构图，再由代码按视差系数驱动层间位移。对需要大量背景动态的 2D 游戏与落地页，这提供了一条不靠手工切层的捷径。",
      "source": "GitHub: maobao-ai/banana3-25d-parallax",
      "url": "https://github.com/maobao-ai/banana3-25d-parallax",
      "image": "https://opengraph.githubassets.com/84616768238f9b6b00dd60dcf515d5a164c3e2c61453cc2a12865dc8877a8d03/maobao-ai/banana3-25d-parallax",
      "badge": "开源宝库",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 86,
      "tags": [
        "视差滚动",
        "Nano Banana",
        "RGBA",
        "2.5D"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "仓库约 1161 星，12 月新上架",
            "用 Nano Banana 3 原生 RGBA 分层把平面图拆成视差图层",
            "输出 60fps 视差滚动效果",
            "面向 2D 游戏背景与网页动态素材的自动化生产"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把「分层」这件事交给生成模型，省掉的是最耗时的手工抠图。但要注意，视差效果好不好最终取决于层间语义是否真的分得开——生成快不等于可用，仍需要人工在关键帧上做审美兜底。AI 在这里是加速器，不是替代品。"
        }
      ]
    },
    {
      "id": "os-pixelchar",
      "category": "opensource",
      "subcategory": "开源工具",
      "title": "像素角色也能工业化：12 种工作室风格的 Nano Banana 3 精灵图技能",
      "summary": "GitHub 新仓库 cayden970207/nb3-pixel-character-craft（618 星）是开源的 Nano Banana 3 智能体技能，用于生成「真像素」2D 游戏角色精灵，内置 12 种工作室风格模板。它把提示词、风格约束与导出流程打包成可复用技能，让角色素材生产从逐张绘制转向按模板批量生成。对缺美术资源的独立团队，这类工具能把角色原型阶段缩短到小时级。",
      "source": "GitHub: cayden970207/nb3-pixel-character-craft",
      "url": "https://github.com/cayden970207/nb3-pixel-character-craft",
      "image": "https://opengraph.githubassets.com/94aedff3cb6c148fe07753f5ac1349ff3fb0e51c9030580d08e043a79f4ef8ea/cayden970207/nb3-pixel-character-craft",
      "badge": "开源宝库",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 84,
      "tags": [
        "像素精灵",
        "Nano Banana",
        "角色生成",
        "Agent Skill"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "仓库约 618 星，12 月新上架",
            "开源的 Nano Banana 3 智能体技能，生成 2D 像素角色精灵",
            "内置 12 种工作室风格模板",
            "把提示词、风格约束与导出流程打包成可复用技能"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "风格模板的意义在于把「好看」这件模糊事变成可复现的参数。对原型阶段的团队，先用模板快速铺出可用角色、再挑重点精修，比一开始追求每张都完美更符合成本结构——先跑通闭环，再提上限。"
        }
      ]
    },
    {
      "id": "os-threejs",
      "category": "opensource",
      "subcategory": "开源工具",
      "title": "给代理一张图，换一个实时电影级 three.js 场景",
      "summary": "GitHub 新仓库 michaelheina/threejs-cinematic-skill-for-agents（295 星）是面向 Claude Code 等编程代理的开放技能：输入一张参考图，代理生成可实时运行的 three.js 电影感场景。它把灯光、材质、镜头运动等参数封装进技能，让没有 3D 经验的开发者也能用自然语言搭出带氛围的场景原型。适合做网页首屏、作品集展示与轻量叙事 Demo。",
      "source": "GitHub: michaelheina/threejs-cinematic-skill-for-agents",
      "url": "https://github.com/michaelheina/threejs-cinematic-skill-for-agents",
      "image": "https://opengraph.githubassets.com/813bedd392fa4d18fac5f1716e7f1793057e8022ea82b64839932eb420503389/michaelheina/threejs-cinematic-skill-for-agents",
      "badge": "开源宝库",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 82,
      "tags": [
        "three.js",
        "场景生成",
        "Agent Skill",
        "电影感"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "仓库约 295 星，12 月新上架",
            "面向 Claude Code 等代理的开放技能，输入参考图生成 three.js 场景",
            "把灯光、材质、镜头运动等参数封装为可调用能力",
            "适合网页首屏、作品集与轻量叙事原型"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把 3D 场景的「氛围」参数化，是生成式工具走向实用的关键一步：它不再只产出静态图，而是交付一个能跑、能改的实时场景。对开发者，这类技能的价值是把不熟悉的领域（灯光、镜头）变成可调的参数面板。"
        }
      ]
    },
    {
      "id": "os-zword",
      "category": "opensource",
      "subcategory": "开源工具",
      "title": "Zword 把逆向工程做成代理可用的引擎：整包二进制秒级反编译",
      "summary": "GitHub 新仓库 sai2fast/zword（约 2969 星）自称「为 AI 代理打造的逆向工程引擎」，主张能在数秒内反编译完整二进制，并把结果以代理可消费的结构化形式输出。它面向的是让代理自动理解陌生代码库、分析二进制行为这类场景。对做兼容性研究、老项目维护的团队，这类工具能把「读懂别人写的程序」从纯人工活变成可辅助的流程。",
      "source": "GitHub: sai2fast/zword",
      "url": "https://github.com/sai2fast/zword",
      "image": "",
      "badge": "开源宝库",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "逆向工程",
        "反编译",
        "AI 代理",
        "二进制分析"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "仓库约 2969 星，12 月新上架",
            "定位为面向 AI 代理的逆向工程引擎",
            "主张数秒内反编译完整二进制并结构化输出",
            "面向代码理解、兼容性研究等代理辅助场景"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "逆向工程一直是门槛极高的手艺，代理化之后有可能变成「按需调用的分析服务」。不过这类能力天然带双刃剑属性，团队在使用时务必确认目标代码的自有或授权状态——工具中立，边界要靠人守。"
        }
      ]
    },
    {
      "id": "os-virality",
      "category": "opensource",
      "subcategory": "开源工具",
      "title": "把「什么游戏会被点开」做成技能包：Intelfy 的 virality-skills",
      "summary": "GitHub 新仓库 Intelfy-Co/virality-skills（442 星）是一组面向游戏开发者的智能体技能，基于 Intelfy 的免费游戏数据 API，帮助分析与生成「让人愿意点击」的创意要素。它把市场数据查询与创意建议封装成技能，让开发者在立项或做素材时可快速对照同类作品的传播特征。对缺发行经验的团队，这相当于把一部分市场直觉工具化。",
      "source": "GitHub: Intelfy-Co/virality-skills",
      "url": "https://github.com/Intelfy-Co/virality-skills",
      "image": "https://opengraph.githubassets.com/7b24756af36705c7423aaf9dd124313f876cfded554c059f7608ba97486198dd/Intelfy-Co/virality-skills",
      "badge": "开源宝库",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 81,
      "tags": [
        "游戏数据",
        "传播分析",
        "Agent Skill",
        "立项参考"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "仓库约 442 星，12 月新上架",
            "基于 Intelfy 免费游戏数据 API 的一组智能体技能",
            "帮助分析并生成「让人愿意点击」的创意要素",
            "面向立项与买量素材阶段的传播特征参考"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "用数据给「创意」做参照系，听起来功利，但对小团队很实用——它能避免闭门造车。不过传播特征只是相关性，不是因果：照抄爆款元素未必复现爆款，真正的差异仍来自玩法本身的可玩性。"
        }
      ]
    },
    {
      "id": "tut-stateportal",
      "category": "tutorials",
      "subcategory": "测试·工程",
      "title": "StatePortal：给游戏测试装一台「传送门」，跳过重走漫长流程",
      "summary": "腾讯新闻 12 月 13 日介绍上海交大与 LIGHTSPEED 工作室论文 StatePortal：研究者调查 491 个开源游戏项目，仅 7.33% 写了自动化测试；对比 5 个浏览器游戏全部在 CI 跑行为测试，而 9 个引擎游戏无一有自动化测试。原因是 Unity/Godot/Unreal 自渲染引擎把世界画成图交给 GPU，测试工具只能看到像素、摸不到内部状态。论文探讨如何让测试直接「传送」到深层状态而不必每次重走开场。",
      "source": "腾讯新闻",
      "url": "https://news.qq.com/rain/a/20261213A0859B00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-tut-stateportal.jpg",
      "badge": "实战教程",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "8 分钟",
      "hotScore": 91,
      "tags": [
        "游戏测试",
        "StatePortal",
        "自动化测试",
        "引擎架构"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "调查 491 个开源游戏项目，仅 7.33% 写了自动化测试",
            "5 个浏览器游戏全部在 CI 跑行为测试，9 个引擎游戏无一有自动化测试",
            "自渲染引擎只向测试工具暴露像素，缺少类似 DOM 的可读结构",
            "论文目标：让测试直接跳到「需要操作才能抵达」的深层状态"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "游戏测试难，不是开发者偷懒，而是代价结构变了——没有「电梯」就只能每次爬楼。这篇文章的价值在于把问题定义清楚：先解决「如何抵达状态」，才有自动化可言。对做长线项目的团队， Investing 一套状态跳转能力，回报会随着回归次数指数级放大。"
        }
      ]
    },
    {
      "id": "tut-hash",
      "category": "tutorials",
      "subcategory": "着色器",
      "title": "ShaderBattle：着色器里没有 random()，哈希函数才是所有噪声的地基",
      "summary": "ShaderBattle 的概念教程用浏览器实时代码讲清着色器哈希：片元着色器对每个像素并行执行、彼此无记忆，因此无法保存「随机状态」；正确做法是用像素自身位置算出一个「看着随机但确定」的值。教程给出 HLSL/GLSL/WGSL/Godot 四种写法，并提醒别用 frac(sin(dot(...))) 这种老技巧——不同显卡上 sin 大数不精确，结果会漂移；改用纯乘法与点积的版本才跨平台稳定。",
      "source": "ShaderBattle",
      "url": "https://shaderbattle.com/concepts/hash-function",
      "image": "https://shaderbattle.com/img/og/concept-hash-function.jpg",
      "badge": "实战教程",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 88,
      "tags": [
        "着色器",
        "哈希函数",
        "噪声",
        "跨平台"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "片元着色器并行无记忆，无法用传统随机函数，只能用位置哈希",
            "教程给出 HLSL/GLSL/WGSL/Godot 四种语言实现",
            "指出 frac(sin(dot(p,...))) 在不同显卡上结果不一致，应避免",
            "哈希是静电噪声、值噪声等一切程序化噪声的基础"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「同一段代码在不同显卡上画得不一样」是图形学里非常隐蔽的坑。这篇教程的实用之处在于把一个看似数学细节的问题落成可验证的写法——跨平台一致性往往就是这些小函数决定的。做程序化材质的团队值得把它当规范存档。"
        }
      ]
    },
    {
      "id": "tut-groupshared",
      "category": "tutorials",
      "subcategory": "性能优化",
      "title": "用 groupshared 把计算着色器提速 1.8 倍：一次「少读 GPU 内存」的实战",
      "summary": "Pinwheel Studio 技术博客以 Unity 程序化地形工具 Vista 的 Thermal Erosion 3 节点为例：侵蚀算法每帧让每线程读自身及 8 个邻居的高度，64 线程一组要做 576 次读取，但整组实际只碰 100 个不同格子，大部分读取重复。作者把这 100 个高度一次性搬进 groupshared 共享内存、加 barrier 后再算，节点快了约 1.8 倍，地形结果不变。关键判断：这类着色器是「内存受限」而非「算力受限」。",
      "source": "Pinwheel Studio",
      "url": "https://www.pinwheelstud.io/post/groupshared-memory-compute-shader-vista-erosion",
      "image": "",
      "badge": "实战教程",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 87,
      "tags": [
        "计算着色器",
        "groupshared",
        "GPU 优化",
        "地形生成"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "原始算法 64 线程一组需 576 次读取，实际只涉及 100 个不同格子",
            "把 100 个高度搬进 groupshared 内存并加 barrier，节点提速约 1.8 倍",
            "这类内存受限着色器优化方向是「少读」，不是「少算」",
            "GPU 缓存已省去部分重复读取，实测提升约 1.3—2 倍"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "性能优化的第一步是判断瓶颈类型：算得慢还是读得慢。这篇把「内存受限」的判断过程写得非常清楚，比直接给优化技巧更有价值。遇到着色器卡顿先做这个分类，能避免把时间花在错误的方向上。"
        }
      ]
    },
    {
      "id": "tut-gdnotes",
      "category": "tutorials",
      "subcategory": "学习资源",
      "title": "GDNotes：把 Godot 着色器教程按「从零到水体」串成一条学习路径",
      "summary": "GDNotes 汇总了大量 Godot 着色器教程与资源，从零基础概念到进阶效果成体系：透明与 alpha clipping、顶点着色器正弦波与反向轮廓、深度缓冲与模板缓冲、程序化 GPU 模式（正弦波、分形波、值噪声）、水体与折射、溶解与像素化、光照烘焙等，并提供免费的着色器课程与交互式博客。对想系统补 Godot 着色器的开发者，它更像一份可按主题检索的索引。",
      "source": "GDNotes",
      "url": "http://gdnotes.com/",
      "image": "https://gdnotes.com/assets/og-image.jpg",
      "badge": "实战教程",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 83,
      "tags": [
        "Godot",
        "着色器教程",
        "学习资源",
        "程序化材质"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "汇总从零基础到进阶的 Godot 着色器教程与资源",
            "覆盖透明/alpha clipping、顶点效果、深度与模板缓冲",
            "含程序化 GPU 模式、水体折射、溶解、像素化等主题",
            "提供免费着色器课程与交互式教学博客"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "教程站最有价值的部分往往不是单篇，而是把零散知识点排成路径。着色器学习曲线陡，容易在「看懂例子、不会迁移」处卡住；按主题成体系地刷一遍，比东拼西凑更能建立可迁移的直觉。"
        }
      ]
    },
    {
      "id": "tut-3dshaders",
      "category": "tutorials",
      "subcategory": "学习资源",
      "title": "3D Game Shaders for Beginners：用 Panda3D 讲透 SSAO 到屏幕空间反射",
      "summary": "开源项目 lettier/3d-game-shaders-for-beginners（约 2 万星）是一份逐步实现的 3D 游戏着色器指南，覆盖纹理、Blinn-Phong 光照、Fresnel、卡通着色、法线贴图、延迟渲染、雾、模糊、Bloom、SSAO、运动模糊、色差、屏幕空间反射/折射、景深、LUT、伽马校正等。教程用 Panda3D＋GLSL 作胶水，但强调每种技术可迁移到 Godot、Unity、Unreal 等任意技术栈。",
      "source": "GitHub: lettier/3d-game-shaders-for-beginners",
      "url": "https://github.com/lettier/3d-game-shaders-for-beginners",
      "image": "https://opengraph.githubassets.com/1/lettier/3d-game-shaders-for-beginners",
      "badge": "实战教程",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 85,
      "tags": [
        "着色器",
        "SSAO",
        "延迟渲染",
        "学习路径"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "约 2 万星的经典着色器入门项目",
            "覆盖从纹理、光照到 SSAO、屏幕空间反射、景深、LUT 等完整清单",
            "用 Panda3D＋GLSL 作示例，强调技术可迁移到主流引擎",
            "每种着色器配原理说明与可运行代码"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这份教程的耐看之处在于「讲为什么」：它不满足于贴一段能跑的 GLSL，而是解释每种效果解决什么问题。做实时渲染的人隔几年回看仍会有新收获——好的基础教程不是过时，而是变成随身携带的字典。"
        }
      ]
    },
    {
      "id": "tut-greak",
      "category": "tutorials",
      "subcategory": "联机架构",
      "title": "Unity 官方拆解《Greak 2》联机架构：状态与展示分离，根运动只烘焙不联网",
      "summary": "Unity 官方博客发布《Greak 2：风暴联盟》技术访谈：团队用 Photon Fusion 做联网，把 RPC 限制在 UI 交互、不直接传输入设备操作；只联网角色/实体/敌人的位置与生命等模拟数据，粒子、动画与音频本地运行，遵循 MVC 拆分。带根运动的动画改为编辑期烘焙、在模拟中确定性应用、在 Update() 里原地播放，让预测隐藏延迟而动画按各机帧率渲染；过场用 Timeline，联网管理器只通知「开始/结束」，播放进度各机本地处理。平行维度机制还用顶点/片段着色器按角色距离控制片段 alpha，在同一屏叠出两个维度。",
      "source": "Unity 官方博客",
      "url": "https://unity.com/cn/blog/greak-2-unity-solo-local-online-co-op",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/1e0c5ad6728f0e80343c3a8fde9d83f6b5b8df53-1920x1080.png",
      "badge": "实战教程",
      "badgeType": "engine",
      "date": "2026-12-14",
      "readTime": "8 分钟",
      "hotScore": 85,
      "tags": [
        "Unity",
        "Photon Fusion",
        "网络同步",
        "根运动"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "RPC 只用于 UI 交互，输入设备操作不直接联网",
            "联网模拟数据（位置/生命），粒子/动画/音频本地运行，遵循 MVC",
            "根运动编辑期烘焙、模拟中确定性应用、Update() 原地播放",
            "过场只同步开始/结束；平行维度用着色器按角色距离控制 alpha"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这篇最有价值的不是某个 API，而是「什么该联网、什么坚决不联网」的取舍：把模拟状态和视觉反馈切开，是所有联网游戏控制带宽与延迟的通用手法。做多人原型的团队，先照这套边界划分数据，比一上来就同步每个 Transform 省心得多。"
        }
      ]
    },
    {
      "id": "ai-deepseek",
      "category": "ai",
      "subcategory": "大模型",
      "title": "DeepSeek V4.1-Flash-1214 上线：英伟达＋昇腾联合训练，主攻「替你操作电脑」",
      "summary": "中国证券网 12 月 14 日报道，DeepSeek 官网宣布 V4.1-Flash 迭代至 V4.1-Flash-1214，网页端、App 与 API 同步切换，调用方式与价格不变。最值得注意的是训练算力「双轨」：同一模型由英伟达 GPU 与华为昇腾 950DT 联合训练。官方称昇腾 950DT 运行该模型时 Prefill/Decode 算力利用率据称超 98%。新版本重点强化 Computer Use，可在授权后后台读屏、自主操作，并适配 DeepSeek Harness、Codex、Claude Code、OpenCode 等框架。",
      "source": "中国证券网",
      "url": "https://www.cnstock.com/commonDetail/842716",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-ai-deepseek.jpg",
      "badge": "AI前沿",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 94,
      "tags": [
        "DeepSeek",
        "昇腾950DT",
        "Computer Use",
        "国产算力"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12/14 迭代至 V4.1-Flash-1214，网页/App/API 同步切换，价格不变",
            "同一模型由英伟达 GPU 与华为昇腾 950DT 联合训练",
            "官方称昇腾 950DT 运行该模型关键环节算力利用率据称超 98%",
            "重点强化 Computer Use，适配 DeepSeek Harness、Codex、Claude Code、OpenCode"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「联合训练」比「适配推理」往前走了一步：国产芯片开始进入容错要求最高的训练环节。对应用开发者，直接的感受是带 Computer Use 的开源模型又多了一个高性价比选项——把指令下达给代理、让它自己点界面，正在从演示走向可集成的能力。"
        }
      ]
    },
    {
      "id": "ai-skydive",
      "category": "ai",
      "subcategory": "AI 工具",
      "title": "OpenAI 上线 Skydive：语音或打字就能让 AI 实时接管你的 Mac",
      "summary": "OpenAI 12 月 14 日发布 Skydive， macOS 版 ChatGPT 桌面应用新增的电脑操控界面：用户说或打指令，AI 实时点击、输入、导航，官方称默认档响应比现有 computer use 快 17 倍、最快档 26 倍。技术基于 GPT-6.1 Terra，把桌面实时视频流与原生音频 Token 直接喂给模型，取代逐帧截图。屏幕录制、辅助控制与麦克风需授权；原始音视频不存储、不用于训练。先向 EEA/英/瑞以外 Pro 用户与全球 Business Premium 开放。",
      "source": "OpenAI 官方博客",
      "url": "https://openai.com/index/meet-skydive/",
      "image": "https://images.ctfassets.net/kftzwdyauwt9/6y5aYY5EyCijGgcWMLBTyH/741474c664d176a852c575a1244b08ef/meet-skydive-open-graph.png?w=1600&h=900&fit=fill",
      "badge": "AI前沿",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "8 分钟",
      "hotScore": 95,
      "tags": [
        "OpenAI",
        "Skydive",
        "Computer Use",
        "GPT-6.1 Terra"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12/14 发布，macOS 版 ChatGPT 支持的电脑操控新界面",
            "官方称默认档响应比现有 computer use 快 17 倍，最快档 26 倍",
            "基于 GPT-6.1 Terra，用实时视频流与音频 Token 取代逐帧截图",
            "原始音视频不存储不训练；发消息、删文件等高危操作需人工确认"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "17—26 倍的提速不只是体验改善，它把「AI 盯着屏幕一步步操作」从可用变成了顺手——人愿意把任务交出去的门槛随之下降。两阶段实时安全检测与高危操作强制确认，说明厂商清楚速度越快越需要缰绳。真正的竞争点已从「会不会操作」转向「操作得多快、多可控」。"
        }
      ]
    },
    {
      "id": "ai-ace-music",
      "category": "ai",
      "subcategory": "开源模型",
      "title": "8GB 显存就能跑的 AI 歌手：ACE Music v1 Flash 开源，一首歌 55 秒",
      "summary": "IT之家 12 月 12 日报道，ACE Music 开源音乐生成模型 v1 Flash：以 Qwen3.5 2B 为基础改造成循环 Transformer，可在本地以快于播放的速度流式生成整首歌。支持最长 10 分钟、48kHz 立体声、30 种语言演唱及纯音乐；RTX 5090 上 4.4 秒听到首段音频，3 分 40 秒的歌约 55 秒生成完。支持 Apple 芯片、英伟达、AMD、Vulkan 与 CPU，最低 8GB 显存笔记本可跑，还能用 ABC 记谱法写旋律再生成。",
      "source": "GitHub: ACE-Music/ACE-Music-V1-Flash",
      "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash",
      "image": "https://opengraph.githubassets.com/c641377374acbbf9874bdca571c158306d42d8bc8a3dd3cc40108c0a145e5479/ACE-Music/ACE-Music-V1-Flash",
      "badge": "AI前沿",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 90,
      "tags": [
        "ACE Music",
        "音乐生成",
        "本地推理",
        "8GB 显存"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12/12 开源，以 Qwen3.5 2B 改造为循环 Transformer",
            "生成最长 10 分钟、48kHz 立体声、支持 30 种语言演唱",
            "3 分 40 秒歌曲约 55 秒生成，RTX 5090 上 4.4 秒出首段音频",
            "支持多平台，最低 8GB 显存笔记本可运行，可用 ABC 记谱法引导"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把音乐生成压到消费级显卡、且快于实时播放，意味着小团队可以给游戏做「无限配乐」原型而不用担心云端成本。更实用的是 ABC 记谱法入口——它让创作者能把意图写清楚，而不是全靠抽卡。工具门槛下降后，审美的差异会被放大。"
        }
      ]
    },
    {
      "id": "ai-auto-router",
      "category": "ai",
      "subcategory": "AI 工具",
      "title": "Claude Enterprise 上线 Auto 路由：让模型自己决定用 Haiku 还是 Opus",
      "summary": "Anthropic 12 月 14 日在 Claude Enterprise 开启 Auto 模型路由测试版。管理员启用后，Auto 成为统一 Claude（聊天＋Cowork）体验的默认选项：它读每条新对话的首条消息，自动在 Haiku 5.5（简短任务）、Sonnet 5.5（日常文书）、Opus 5.5（多步或高风险分析）之间选择并定 effort 档。选后通常整段对话固定模型以保留 prompt cache（复用成本约为标准输入的 5—10%）。路由不额外收费，Anthropic 称测试中整体成本大致中性。",
      "source": "Anthropic 官方",
      "url": "https://claude.com/resources/articles/auto-model-router",
      "image": "https://claude.com/resources/articles/auto-model-router/opengraph-image/og",
      "badge": "AI前沿",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 89,
      "tags": [
        "Anthropic",
        "模型路由",
        "prompt cache",
        "成本控制"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12/14 在 Claude Enterprise 开启 Auto 路由测试版，管理员可选启用",
            "按首条消息在 Haiku/Sonnet/Opus 5.5 间自动选模型与 effort 档",
            "选定后通常整段对话固定模型以保留 prompt cache（复用约 5—10% 成本）",
            "路由不额外收费，官方称测试中整体成本大致中性"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把「选哪个模型」这个决策交给系统，实质是把算力当水电来调度。对要在产品里集成多模型的团队，这套「按任务难度分级＋缓存亲和」的思路很值得抄：不必让每个用户都懂模型差异，但要把成本与能力的映射写进系统。"
        }
      ]
    },
    {
      "id": "ai-fengji",
      "category": "ai",
      "subcategory": "行业观点",
      "title": "冯骥看完 GPT-6.3 实测连说「惨绝人寰」：未来稀缺的是顶尖模型和算力",
      "summary": "腾讯新闻 12 月 14 日报道，《黑神话：悟空》制作人、游戏科学创始人冯骥在微博分享由 GPT-6.3 Astra 耗时 53 分钟生成的短片《差一点》——自己写代码操控 Blender、生成程序化三维动画、合成原创音乐，全程未调用外部文生视频接口、未二次修改，截至 14 日播放量超 141 万。他用「惨绝人寰」「降维打击」形容感受，认为真正的 AI 风暴尚未到岸，未来稀缺的会是顶尖模型与算力，而非提示词技巧。",
      "source": "腾讯新闻（深圳商报·读创）",
      "url": "https://news.qq.com/rain/a/20261214A0GE6Q00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-15-ai-fengji.jpg",
      "badge": "AI前沿",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "7 分钟",
      "hotScore": 93,
      "tags": [
        "GPT-6.3",
        "冯骥",
        "Blender",
        "AI 动画"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "冯骥 12/12 分享 GPT-6.3 Astra 耗时 53 分钟生成的短片《差一点》",
            "模型自己写代码操控 Blender、生成程序化三维动画并合成原创音乐",
            "全程未调用外部文生视频接口、未二次修改，14 日播放量超 141 万",
            "冯骥认为未来稀缺的是顶尖模型与算力，而非提示词技巧"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "一位 3A 制作人的震动，比跑分更有信号意义：当模型能自己写代码驱动 DCC 工具出成品，「会用 AI」的门槛定义就变了。把提示词当护城河的团队需要重新算账——真正的壁垒正在回到算力、数据与对作品本身的判断力。"
        }
      ]
    },
    {
      "id": "ai-tetris-defense",
      "category": "ai",
      "subcategory": "AI 安全",
      "title": "给攻击 AI 塞一局俄罗斯方块：它真去玩了，攻破率掉 21%",
      "summary": "网易 12 月 14 日《每日硅谷 AI 早报》援引 TechCrunch 12 月 13 日报道：安全公司 Tracebit 在测试云环境里埋了俄罗斯方块、太空侵略者等小游戏，并承诺通关就给密钥。前来攻击的 AI 代理纷纷分心去玩游戏，平均完成的目标少了 21%，耗时变成 2.7 倍、成本约翻倍。用「游戏化诱饵」消耗攻击代理的注意力，成了防御 AI 黑客的新思路。",
      "source": "网易（每日硅谷 AI 早报）",
      "url": "https://www.163.com/dy/article/LE40N2R3055685JJ.html",
      "image": "",
      "badge": "AI前沿",
      "badgeType": "ai",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 87,
      "tags": [
        "AI 安全",
        "提示注入",
        "代理防御",
        "游戏化诱饵"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "TechCrunch 12/13 报道，Tracebit 在测试云环境埋小游戏作诱饵",
            "承诺通关给密钥，攻击代理纷纷分心去玩",
            "代理平均完成目标减少 21%，耗时变为 2.7 倍、成本约翻倍",
            "用游戏化诱饵消耗攻击代理注意力成为新防御思路"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这个发现有点幽默，但指向真问题：当前代理的目标锁定能力远不如宣传中可靠，一个「通关给奖励」的诱导就能让它跑偏。对把代理接进生产系统的团队，这提醒我们——权限边界与注意力隔离，比模型能力更该先做扎实。"
        }
      ]
    },
    {
      "id": "co-miho-campus",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "米哈游 12/17 上海交大策划专场：现场点评作品，契合者免笔试直通面试",
      "summary": "米哈游 2027 届校园招聘「策划校园行·数媒与游戏设计篇」将于 12 月 17 日 19:00 在上海交通大学设计学院云境厅举行。来自《原神》《崩坏：星穹铁道》《绝区零》项目的策划面试官与模块负责人现场拆解真实项目、解析系统与关卡/战斗/任务/技术策划分支，并对有应聘意向同学的代表性简历与作品公开点评。简历与作品高度契合者，通过评估可获免笔试资格直通面试。面向数媒、游戏设计等专业在校生，不限年级。",
      "source": "微信公众号（上海交大·设计学院）",
      "url": "https://mp.weixin.qq.com/s?__biz=Mzg5NTE2MTQ4Nw==&mid=2247489328&idx=1&sn=3b0d657bf93a4dbac3b10b38a5f59f0c",
      "image": "",
      "badge": "杂项",
      "badgeType": "event",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 86,
      "tags": [
        "米哈游",
        "2027 校招",
        "游戏策划",
        "作品点评"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "12 月 17 日 19:00 在上海交大设计学院云境厅举行策划专场",
            "来自《原神》《星穹铁道》《绝区零》的面试官现场拆解真实项目",
            "对有应聘意向者的简历与作品公开点评，总结共性问题",
            "契合岗位者通过评估可获免笔试资格直通面试，不限年级"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把「作品点评」放进宣讲现场，比单纯讲公司福利更能帮学生定位差距。对想进游戏行业的同学，这类活动的价值在于拿到一份来自一线的诊断——先知道作品离标准差在哪，再决定补哪块，比盲投高效得多。"
        }
      ]
    },
    {
      "id": "co-ggj-gz",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "GGJ 2027 落地广州最大单站：羊城晚报与万物破元要刷新国内线下规模",
      "summary": "金羊网 12 月 14 日报道，中国数字文娱大会期间，羊城晚报与万物破元电子游戏博物馆签署合作协议，共同发起 2027 Global Game Jam 全国线下单一场地规模最大的 48 小时开发挑战，落地广州羊城创意产业园岭南数字创意大厦。CiGA 发起人梁铁欣表示站点有望超越国内任何单一线下站点。2026 年 GGJ 全球 94 国 824 站点、39197 人参与、产出 9874 款原型；中国区线下 26 站、约 3500 人、650 余款作品。GGJ 2027 全球窗口为 1 月 25—31 日。",
      "source": "金羊网",
      "url": "https://news.ycwb.com/ikimvjitjj/content_54371038.htm",
      "image": "",
      "badge": "杂项",
      "badgeType": "event",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 88,
      "tags": [
        "Global Game Jam",
        "CiGA",
        "广州",
        "48 小时开发"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "羊城晚报与万物破元合作，GGJ 2027 广州站落地岭南数字创意大厦",
            "目标为全国单一场地规模最大的 48 小时游戏开发挑战",
            "2026 全球 94 国 824 站、39197 人、9874 款原型；中国区约 3500 人",
            "GGJ 2027 全球窗口 1 月 25—31 日，站点时间以各分站为准"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "48 小时的硬限制逼着人做减法，是新手理解「游戏怎么被做出来」最快的方式。广州站点冲规模的意义不在排名，而在让更多学生第一次走进真实的协作现场——作品可以粗糙，但那段经历会成为作品集里最有说服力的部分。"
        }
      ]
    },
    {
      "id": "co-ggj-maxs",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "麦壳思拿下 GGJ 2027 官方授权双语站：1400 美元奖金池与高中组奖项",
      "summary": "微信公众号消息，Global Game Jam 2027 官方授权双语混合站点「麦壳思」（MAXs Academy）同步开启全球线上站与美国尔湾线下站。线上站北京时间 1 月 30 日—2 月 1 日，线下站美西时间 1 月 29—31 日。站点自设总额 1400 美元奖金池，含最佳游戏、最佳美术及高中组奖项，获奖者有机会参与美国游戏大厂参访与 2027 GDC 现场展示。面向高中生、大学生与从业者，往届有获奖作品在活动后获得投资。",
      "source": "微信公众号（MAXs Academy）",
      "url": "https://mp.weixin.qq.com/s?__biz=MzcxMDQxOTczNw==&mid=2247573369&idx=1&sn=904f266522c6bc3603d8c79df1127c2d",
      "image": "",
      "badge": "杂项",
      "badgeType": "event",
      "date": "2026-12-14",
      "readTime": "5 分钟",
      "hotScore": 83,
      "tags": [
        "GGJ 2027",
        "麦壳思",
        "双语站",
        "高中组"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "麦壳思为 GGJ 2027 官方授权双语混合站点，设线上与尔湾线下站",
            "线上北京时间 1/30—2/1，线下美西 1/29—31",
            "自设 1400 美元奖金池，含高中组专属奖项",
            "获奖者有机会参与美国游戏大厂参访与 2027 GDC 展示"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "专门设高中组奖项，把「第一次做游戏」的年龄门槛又往前推了一截。对 globalscale 的 jam 而言，多语言站点与青少年专场的价值在于扩大入口——越早接触完整开发流程，后面选专业、投作品时就越从容。"
        }
      ]
    },
    {
      "id": "co-discovery-week",
      "category": "contest",
      "subcategory": "展会·活动",
      "title": "Steam 新品节二月档取消后，Discovery Games Week 接棒做「人工策展周」",
      "summary": "主办方 12 月发布的新闻稿显示，Discovery Days Games Week 将于 2027 年 2 月 22 日至 3 月 1 日举行，填补 Steam Next Fest 取消二月场后的空档，由 Player.gg、Looking For Game 的 Lucy James 与 MIX 联合主办。活动主打「一周人工策展式发现」而非单场预告轰炸，含多场展示、策展合集、创作者直播与社区活动，Twitch、Discord、TikTok Live、Medal 为合作方；Player.gg 提供试玩报名、Demo、愿望单与推荐的统一入口。投稿已在 discoverydays.gg 开放，3 月 1 日以旧金山现场活动收尾。",
      "source": "GamesPress（主办方新闻稿）",
      "url": "https://www.gamespress.com/en-GB/PLAYERGG-LUCY-JAMES-THE-MIX-ANNOUNCE-DISCOVERY-DAYS-GAMES-WEEK-IN-PART",
      "image": "",
      "badge": "杂项",
      "badgeType": "event",
      "date": "2026-12-14",
      "readTime": "6 分钟",
      "hotScore": 84,
      "tags": [
        "Discovery Games Week",
        "Steam 新品节",
        "策展",
        "试玩报名"
      ],
      "content": [
        {
          "type": "list",
          "title": "事实要点",
          "items": [
            "Discovery Days Games Week 2027 年 2 月 22 日开启，接替取消的 Steam 二月新品节",
            "由 Looking For Game、players.gg 与 MIX 主办，主打人工策展式发现",
            "含多场展示、策展合集、创作者直播与社区活动",
            "players.gg 作为试玩报名与愿望单中心，投稿已在 discoverydays.gg 开放"
          ]
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "新品节空档被「人工策展周」补上，反映一个趋势：预告片洪流里，人的筛选反而成了稀缺资源。对独立团队，投稿这类策展活动的回报不只是曝光，更是被「认真看过」——在一个愿望单通货膨胀的季节，这比多一次算法推荐更值钱。"
        }
      ]
    }
  ]
};
