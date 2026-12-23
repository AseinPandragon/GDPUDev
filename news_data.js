window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-24",
    "weekday": "星期四",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-24 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "订阅制分成争议升温：Game Pass 约 3000 万订阅，开发者结算条款仍逐案谈判",
      "欧洲游戏就业调查：30% 受访者过去一年被裁，61% 担心 AI 推高工作节奏",
      "Steam 2026 新增 34659 款游戏同比涨 64%，Valve 收紧 2 月第三方 Demo 活动",
      "GDevelop 5.7 实时 2D 编辑器与 MCP 落地，s&box 免费并换装开源 Vulkan 渲染器",
      "Mistral 5 Nano/Flash 开放权重与 skills.sh 恶意代理技能包同日进入视野",
      "《Adaptors》等十余款新游 12 月 24 日上线，Discovery Days 与鹰角/B站校招开放"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 稳定版与 EULA 更新后进入项目选型期",
        "badge": "v5.9",
        "color": "#2563eb"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6.7 LTS 主推，7.0 beta 迁移与热更新方案受关注",
        "badge": "v6.7 LTS",
        "color": "#0891b2"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 稳定版落地，实时图形与导出工作流持续补齐",
        "badge": "v4.8",
        "color": "#7c3aed"
      },
      {
        "name": "AI 工具",
        "type": "工具链",
        "status": "开放权重编码模型与 MCP 工具链齐头并进，安全审计提上日程",
        "badge": "HOT",
        "color": "#059669"
      }
    ]
  },
  "hero": {
    "id": "hero-subscription-dev-deal",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "行业热点",
    "title": "订阅制到底欠开发者多少：Game Pass 约 3000 万订阅背后，分成方式仍无公开统一标准",
    "summary": "GamesIndustry.biz 12 月 23 日刊文梳理订阅制分成争议：Xbox Game Pass 约 3000 万订阅用户，去年全档涨价后又撤回；中小团队多拿预付或保底，大团队常按参与度结算，条款因项目逐一谈判。前 Bethesda 营销负责人 Pete Hines 提醒，服务方与内容方收益失衡会动摇整个模式。对开发者而言，签约前算清保底与长尾分成，比盯订阅总数更实际。",
    "image": "https://assetsio.gnwcdn.com/GAme-Pass-Standard.jpg?width=1200&height=630&fit=crop&enable=upscale&auto=webp",
    "source": "GamesIndustry.biz 评论",
    "date": "2026-12-24",
    "url": "https://www.gamesindustry.biz/do-game-subscription-platforms-owe-developers-more-opinion",
    "readTime": 9,
    "hotScore": 96,
    "tags": [
      "订阅制",
      "Game Pass",
      "分成模式",
      "发行"
    ],
    "content": [
      {
        "title": "文中可核对的事实",
        "type": "list",
        "items": [
          "文章发表于 2026 年 12 月 23 日，作者 Vadim Andreev；文中提到 Xbox Game Pass 约有 3000 万订阅用户",
          "Xbox 去年上调全部 Game Pass 档位价格，随后因 subscribers 反弹撤回调整；微软在 Project Helix 公告中重申继续投入 Game Pass 与 Xbox Play Anywhere",
          "分成条款不公开：小团队常按预期销量拿预付或由平台全额资助，大项目更多采用按参与度与兴趣度结算；前 Bethesda 营销主管 Pete Hines 引用 Dbltap 访谈提醒平衡服务方与内容方收益"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "订阅制把「一次性卖拷贝」换成「长期按使用分配收入」，现金流更稳，却也让单款作品的定价权变模糊。中小团队评估入库时，应把保底金额、参与度口径与独占期限一起放进模型，而不是只被订阅用户数吸引；把平台当发行渠道之一、保留多端分发能力，仍是更稳的抗风险做法。"
      }
    ]
  },
  "items": [
    {
      "id": "in-eu-employment-2026",
      "category": "industry",
      "subcategory": "数据与报告",
      "title": "欧洲游戏就业调查：30% 从业者过去一年被裁，行业安全感只打 2.05 分",
      "summary": "Value 与 InGameJob 第十份调查覆盖 90 国 1829 名从业者，欧洲 30% 受访者过去一年被解雇、仅 11% 获晋升；37% 换工作者接受更低职位或薪资。61% 担心 AI 带来更快节奏而非直接取代岗位。",
      "source": "GameLook",
      "date": "2026-12-23",
      "url": "http://www.gamelook.com.cn/2026/12/609234/",
      "image": "",
      "badge": "深度",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 94,
      "tags": [
        "就业调查",
        "裁员",
        "AI 工作流",
        "欧洲"
      ],
      "content": [
        {
          "title": "报告关键数字",
          "type": "list",
          "items": [
            "调查于 2026 年 3—6 月匿名进行，90 个国家 1829 名从业者参与，本报告聚焦其中 39 个欧洲国家",
            "30% 受访者过去一年被裁、11% 晋升；37% 的换工作者接受更低职位或薪资（2025 年为 28%），行业安全感评分 2.05/5",
            "56% 把持续裁员归因于管理不善或战略失误；61% 最担心 AI 推高工作节奏与工作量，而非被 AI 取代"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这份调查把「AI 焦虑」的具体形态说清了：一线更怕的是产出节奏被拉快、质量审查时间被压缩。对开发者来说，把 AI 用在可自动验证的样板环节、把评审与手感调优留给人，比被动接受提速更能保住产出质量。"
        }
      ]
    },
    {
      "id": "in-itchio-2015-breach",
      "category": "industry",
      "subcategory": "安全与运营",
      "title": "itch.io 确认 2015 年旧库被窃：旧密钥还能登录现网账号，老卖家需做一轮清理",
      "summary": "itch.io 12 月 19 日安全通告称，12 月 15 日攻击者拿走 2015 年 4 月数据库副本与 2013 年 staging 源码，并用旧密钥访问现存账号。2015 年 4 月 14 日前注册的账户受影响最大。",
      "source": "Indie Tooling",
      "date": "2026-12-24",
      "url": "https://indietooling.com/posts/itch-io-2015-database-breach-checklist",
      "image": "https://indietooling.com/_astro/itch-io-2015-database-breach-checklist.CDHBUStT_Z25MgD3.jpg",
      "badge": "关注",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "itch.io",
        "账号安全",
        "数据泄露",
        "独立发行"
      ],
      "content": [
        {
          "title": "已披露信息",
          "type": "list",
          "items": [
            "创始人 Leaf Corcoran 署名的通告于 12 月 19 日邮件发出，入侵发生在 12 月 15 日，涉及一台旧服务器",
            "被盗内容包括 2015 年 4 月库中的用户名、邮箱、bcrypt 密码哈希及部分购买记录，另有 2013 年站点源码副本",
            "2015 年 4 月 14 日及之前注册的账号风险最高，攻击者曾利用旧密钥进入现网账户"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老平台的历史数据会在十年后变成现网风险，关键在于旧会话与旧密钥是否随迁移一起失效。个人开发者可借这起事件做一次自查：停用多年未轮换的 API Token、给发行后台单独开邮箱与密码，并开启二次验证。"
        }
      ]
    },
    {
      "id": "in-steam-2026-supply",
      "category": "industry",
      "subcategory": "数据与报告",
      "title": "Steam 2026 年新增 34659 款游戏同比涨 64%，峰值玩家只涨约 5%",
      "summary": "SteamDB 统计显示 2026 年 Steam 上架 34659 款新作，较 2025 年增长约 64%，同期峰值玩家仅增约 5%，只有 1511 款新游跨过 500 条评测门槛。供需剪刀差继续拉大。",
      "source": "Indie Tooling",
      "date": "2026-12-22",
      "url": "https://indietooling.com/posts/steam-2026-reviews-buckets",
      "image": "https://indietooling.com/_astro/steam-2026-reviews-buckets.DqnQ6U3V_Z3QXU6.jpg",
      "badge": "数据",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "Steam",
        "供给过剩",
        "评测",
        "发行"
      ],
      "content": [
        {
          "title": "可核对数据",
          "type": "list",
          "items": [
            "SteamDB 2026 年新上架 34659 款游戏，同比约 +64%",
            "同期峰值玩家人数增幅约 5%，仅 1511 款新游戏达到 500 条以上评测",
            "Indie Tooling 同期另引 Steam Replay：2026 年新游只拿到约 10% 的总游玩时长"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "上架量翻倍而注意力近乎不变，意味着「做完再上架」的旧路径越来越难靠自然曝光跑通。立项阶段就该把试玩版、直播素材与社区节点排进排期，把发现成本当作与开发和美术同级的预算项。"
        }
      ]
    },
    {
      "id": "in-steam-feb-rules",
      "category": "industry",
      "subcategory": "平台规则",
      "title": "Valve 12 月 18 日收紧第三方 Steam 活动：泛化 Demo 节不再获批",
      "summary": "Valve 在 Steamworks Development 公告中明确，第三方活动必须聚焦特定主题、类型或受众，且与已有活动尽量不重叠。此举发生在取消 2 月 Next Fest 三周后，堵住了社区自办泛化试玩节的替代路径。",
      "source": "Indie Tooling / Steamworks",
      "date": "2026-12-20",
      "url": "https://indietooling.com/posts/steam-demo-events-rules-february",
      "image": "https://indietooling.com/_astro/steam-demo-events-rules-february.DIvSmPTj_Z1fypNn.jpg",
      "badge": "规则",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Valve",
        "Steam Next Fest",
        "第三方活动",
        "Demo"
      ],
      "content": [
        {
          "title": "规则变化",
          "type": "list",
          "items": [
            "Valve 于 2026 年 12 月 18 日 11:14 PST 发布《Third-Party Events on Steam》更新，11 月 30 日已取消 2 月 Next Fest",
            "第三方促销/专题页须明确限定主题、品类或受众，并尽量减少与其他活动重叠",
            "Valve 给出的理由是每款 Demo 仍需人工构建审核，泛化活动会再次压垮同一审核队列"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "平台把审核带宽当成稀缺资源来分配，直接改变了 2027 年春季的宣发日历。小团队应把 Demo 分发拆成「站外直播 + 自有社群 + 垂直主题节」三条线，并提前备好可独立运行的 PC 构建，别把全部节奏押在单一平台节庆上。"
        }
      ]
    },
    {
      "id": "in-legal-trends-2027",
      "category": "industry",
      "subcategory": "合规与法务",
      "title": "2027 年游戏法务看点：未授权 AI 移植、虚拟货币监管与欧盟数字公平法",
      "summary": "ADVANT Beiten 律师 Andreas Lober 在年度复盘中对 2026 年预测逐条打分，指出生成式 AI 带来的版权与未授权移植争议、欧盟数字公平法对虚拟货币的约束，将成为 2027 年工作室合规重点。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-21",
      "url": "https://www.gamesindustry.biz/games-industry-legal-trends-to-watch-in-2027-from-unauthorised-ai-ports-to-pressure-on-virtual-currencies-year-in-review",
      "image": "https://assetsio.gnwcdn.com/Phoenix_Wright_in_Phoenix_Wright_Ace_Attorney.png?width=1200&height=630&fit=crop&enable=upscale&auto=webp",
      "badge": "复盘",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 89,
      "tags": [
        "法务",
        "生成式 AI",
        "虚拟货币",
        "合规"
      ],
      "content": [
        {
          "title": "文章梳理的三条主线",
          "type": "list",
          "items": [
            "未经授权的 AI 移植与训练素材版权归属，继续成为发行与平台审查的高风险区",
            "欧盟数字公平法（Digital Fairness Act）推进，虚拟货币、内购披露与暗黑模式面临更严格约束",
            "作者对照 2026 年初预测逐项评估命中与偏差，给出 2027 年需要提前准备的法律清单"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "合规不再是发行前一纸合同能兜住的事，而是从素材采购、模型调用到内购数值设计都要留痕的工程问题。团队至少应为 AI 生成素材建立来源台账，并把多地区内购披露做成可配置字段。"
        }
      ]
    },
    {
      "id": "in-roblox-dau-138m",
      "category": "industry",
      "subcategory": "平台数据",
      "title": "Gamefam 报告：Roblox 2026 年日活达 1.38 亿，三年增长 102%",
      "summary": "Roblox 原生工作室 Gamefam 发布的报告显示，平台 2026 年日活跃用户达 1.38 亿，三年翻倍；人均每日游玩超 2.7 小时，13—17 岁玩家占三分之一以上。UGC 平台的时长沉淀仍在扩大。",
      "source": "GamesIndustry.biz",
      "date": "2026-12-15",
      "url": "https://www.gamesindustry.biz/gamefam-roblox-attracts-138m-daus-in-2026-up-102-over-three-years",
      "image": "https://assetsio.gnwcdn.com/roblox_tXvZOEK.jpg?width=1200&height=630&fit=crop&enable=upscale&auto=webp",
      "badge": "数据",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Roblox",
        "UGC",
        "日活",
        "青少年用户"
      ],
      "content": [
        {
          "title": "报告要点",
          "type": "list",
          "items": [
            "2026 年 Roblox 日活跃用户 1.38 亿，较三年前增长 102%",
            "用户平均每日游玩时长超过 2.7 小时，超过三分之一的玩家年龄在 13—17 岁",
            "数据来自平台内原生开发工作室 Gamefam 的报告"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "当内容供给由社区而非单一发行方承担，留存靠的是「更新频率 + 社交关系」而非一次性关卡体量。做 UGC 或轻量多人玩法的团队，可以把服务端热更与反滥用设计放在玩法深度之前。"
        }
      ]
    },
    {
      "id": "in-cygames-cloud-migration",
      "category": "industry",
      "subcategory": "运维事故",
      "title": "Cygames 五款主力游戏因托管方遭入侵停服，随后决定整体迁云",
      "summary": "12 月 6 日 Cygames 托管方 NHNTechorus 服务器被未授权访问，《碧蓝幻想》《赛马娘》《公主连结》等多款产品紧急维护；12 月 10 日 Cygames 宣布数据迁移并报案，部分游戏按 12 月 21—24 日节点分批恢复。",
      "source": "GameLook",
      "date": "2026-12-08",
      "url": "http://www.gamelook.com.cn/2026/12/608705/",
      "image": "",
      "badge": "案例",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 87,
      "tags": [
        "Cygames",
        "云服务",
        "停服",
        "安全应急"
      ],
      "content": [
        {
          "title": "事件时间线",
          "type": "list",
          "items": [
            "12 月 6 日 18:05 托管方 NHNTechorus 服务器被未授权访问，次日 13:19 才开始介入处置",
            "《碧蓝幻想》《赛马娘》《公主连结!Re:Dive》《神击的巴哈姆特》《偶像大师灰姑娘女孩》陆续停服，仅未用涉事服务器的《影之诗：超凡世界》幸免",
            "12 月 10 日 Cygames 公布迁云与报案信息，给出《碧蓝幻想》12 月 21 日、《赛马娘》12 月 23 日、《公主连结》12 月 24 日等恢复节点"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "在线服务的可用性直接绑定在托管方的应急响应速度上，一次事故足以推翻多年合作关系。中小团队即使不做整体迁云，也应把存档与账号库做跨可用区备份，并演练「换供应商」的最简恢复路径。"
        }
      ]
    },
    {
      "id": "ga-adaptors",
      "category": "games",
      "subcategory": "今日发售",
      "title": "《Adaptors》12 月 24 日发售：双阵营异星人争抢金字塔，弹幕幸存者叠加武器融合",
      "summary": "Exceptionalstate 开发的《Adaptors》12 月 24 日登陆 Steam，玩家选边加入两支外星阵营，在地球金字塔主题竞技场对抗潮水并融合武器；支持本地分屏合作与对战，并声明开发期使用生成式 AI 制作美术与音效、运行时不生成内容。",
      "source": "Steam 官方商店",
      "date": "2026-12-24",
      "url": "https://store.steampowered.com/app/5795450/Adaptors/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5795450/6997d434b971dc7717b5458108cc1f612cc0b290/header.jpg?t=1796737646",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Steam",
        "幸存者",
        "分屏",
        "AI 披露"
      ],
      "content": [
        {
          "title": "商店页信息",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 24 日，开发与发行均为 Exceptionalstate，appid 5795450",
            "玩法为俯视角弹幕幸存者，含武器融合、Guardians 首领与无尽竞技场，支持单人与本地分屏合作/对战",
            "开发者声明使用生成式 AI 生产美术、精灵动画、音乐与音效，并协助起草翻译文本；游戏运行期间不生成内容"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "商店页把「生产期用 AI / 运行时不生成」写成明确声明，给同类小团队提供了可参照的披露粒度。玩法侧把双阵营与分屏塞进幸存者框架，也说明成熟品类仍靠结构性变量制造差异。"
        }
      ]
    },
    {
      "id": "ga-microbalista",
      "category": "games",
      "subcategory": "今日发售·抢先体验",
      "title": "《MICROBALISTA.》抢先体验：把街机弹球防御机缩成一台桌面模型",
      "summary": "Planetary Gears 打造的《MICROBALISTA.》12 月 24 日开启抢先体验，玩家经营一台微型街机防御机，用弹射弹药与自动炮塔守住家园；主打极简物理反弹与冷战风格化美术，支持鼠标、触控与手柄。",
      "source": "Steam 官方商店",
      "date": "2026-12-24",
      "url": "https://store.steampowered.com/app/5771260/MICROBALISTA/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5771260/819a3f79090c8cdbf1e1771fda781c588e0c9f49/header.jpg?t=1796950373",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Steam",
        "抢先体验",
        "弹球",
        "街机"
      ],
      "content": [
        {
          "title": "商店页信息",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 24 日，开发与发行均为 Planetary Gears，appid 5771260，以抢先体验形式推出",
            "核心机制为弹药弹射与自动炮塔组合，带反向弹幕与方块掉落元素",
            "辅助功能包含无需快速反应、仅鼠标与仅触控选项，并提供完整手柄支持"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「一台实体小机器」作为世界观与关卡边界，天然限制了场景成本，却放大了物理反弹的可玩深度。预算有限的团队用单一道具承载整套机制，往往比铺开大地图更容易把手感打磨到位。"
        }
      ]
    },
    {
      "id": "ga-raiden-remix",
      "category": "games",
      "subcategory": "今日发售",
      "title": "《RAIDEN FIGHTERS REMIX》12 月 24 日回归：日版/国际版双版本与 CRT 滤镜一并打包",
      "summary": "经典街机清版射击《Raiden Fighters》以重混版登陆 Steam，提供日版与国际版切换、练习模式、连发设置，以及自定义关卡音乐、壁纸、CRT 滤镜与垂直显示，面向高分与复古街机玩家。",
      "source": "Steam 官方商店",
      "date": "2026-12-24",
      "url": "https://store.steampowered.com/app/4942420/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4942420/757937e0dbeb0d292d39581761edab8238085835/header.jpg?t=1796891302",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "Steam",
        "清版射击",
        "街机复刻",
        "CRT"
      ],
      "content": [
        {
          "title": "商店页信息",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 24 日，appid 4942420，类型为街机与清版射击",
            "可在日版与国际版之间切换，附练习模式与连发设置",
            "支持自定义关卡音乐、壁纸、CRT 滤镜及垂直显示布局"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老IP复刻的卖点已从「能跑起来」转向「可配置的还原度」：版本切换、滤镜与竖屏选项成本不高，却直接决定核心玩家是否买单。做致敬向项目时，这类可选项值得排在扩充关卡之前。"
        }
      ]
    },
    {
      "id": "ga-shojing",
      "category": "games",
      "subcategory": "今日发售",
      "title": "《SHOJING》12 月 24 日发售：扮演猫咪撕破日式纸拉门跑酷",
      "summary": "一款以猫为主角的短流程动作游戏，玩家在日式房屋里一路撞破障子纸门狂奔，用「只有猫才被原谅」的设定把破坏欲做成核心爽点，支持中文，适合轻量直播与碎片时间体验。",
      "source": "Steam 官方商店",
      "date": "2026-12-24",
      "url": "https://store.steampowered.com/app/3171930/SHOJING/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3171930/header.jpg?t=1797620073",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 82,
      "tags": [
        "Steam",
        "动作",
        "猫咪",
        "短流程"
      ],
      "content": [
        {
          "title": "商店页信息",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 24 日，appid 3171930，支持简体中文",
            "玩法围绕猫咪奔跑撞破障子（日式纸拉门）展开，以破坏反馈为主要节奏点",
            "定位为小型动作跑酷作品，主打一眼可懂的题材与短时体验"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用单一交互（撞破纸门）串起整局反馈，是独立小品控制开发量的典型做法：材质破碎、音效与镜头抖动三件事做好，就能撑起完整体验。比起加系统，先把一个动作的打击感做透更划算。"
        }
      ]
    },
    {
      "id": "ga-capitalium",
      "category": "games",
      "subcategory": "今日发售·抢先体验",
      "title": "《资本纪元（CAPITALIUM）》抢先体验：从原料到托拉斯的工业革命经济模拟",
      "summary": "《资本纪元》12 月 24 日开启抢先体验，以工业革命为背景，玩家可从原料、生产、运输或销售任一环节切入，逐步掌控产业链、在交易所收购、贿赂官员推动法案，最终修铁路建工业城。",
      "source": "Steam 官方商店",
      "date": "2026-12-24",
      "url": "https://store.steampowered.com/app/4986590/CAPITALIUM/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4986590/60ffa09c9655657ff1445d5bdc9b6c72f162d219/header.jpg?t=1797578392",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Steam",
        "经济模拟",
        "抢先体验",
        "产业链"
      ],
      "content": [
        {
          "title": "商店页信息",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 24 日，appid 4986590，支持中文，以抢先体验形式推出",
            "系统覆盖原料、生产、运输、销售、证券交易所与政策游说，允许从任意环节起步",
            "目标是通过垄断与基建把铁路修到荒原尽头，建成以自己命名的工业城"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "经济模拟的可玩性取决于「玩家能否找到最小闭环」：提供多条起步路径，比只给一条固定起手线更容易让人度过前三十分钟。做系统驱动的游戏，前期反馈密度往往决定留存。"
        }
      ]
    },
    {
      "id": "ga-summit-wrong",
      "category": "games",
      "subcategory": "今日发售",
      "title": "《Summit's Wrong》12 月 24 日发售：1—6 人合作开最后一辆救援车进荒野",
      "summary": "一款 1—6 人在线合作救援游戏，玩家开着救援队仅剩的一辆车驶向公路尽头，寻找被困者并把人活着带回家；作品标注使用 AI 生成内容，主打通勤式协作与野外路况决策。",
      "source": "Steam 官方商店",
      "date": "2026-12-24",
      "url": "https://store.steampowered.com/app/5672650/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5672650/97899ce4c9d5200c12d0c11be6bbb9c00a12374e/header.jpg?t=1798051130",
      "badge": "新游",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "Steam",
        "在线合作",
        "救援",
        "AI 披露"
      ],
      "content": [
        {
          "title": "商店页信息",
          "type": "list",
          "items": [
            "发行日期 2026 年 12 月 24 日，appid 5672650，支持简体中文，1—6 人在线合作",
            "核心循环是驾驶最后一辆救援车抵达道路尽头、搜救并安全返程",
            "商店页列出 AI 生成内容披露标签"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「载具 + 有限座位 + 返程约束」天然制造了谁上车、带多少补给的谈判，比单纯分工协作更容易产生自发讨论。多人小品用一条硬性规则逼出沟通，往往比堆任务清单更有效。"
        }
      ]
    },
    {
      "id": "en-jasperengine",
      "category": "engine",
      "subcategory": "开源引擎",
      "title": "JasperEngine 用 MIT 协议复刻 Unity 式编辑器，附 Lua/C++ 脚本与 MCP 服务",
      "summary": "免费开源引擎 JasperEngine 提供类 Unity 的编辑器布局、Lua 与 C++ 双脚本路径以及内置 MCP 服务器，目前仅发布 nightly 构建且没有正式版本号；适合关注可改造编辑器与智能体接入的开发者试验。",
      "source": "Indie Tooling",
      "date": "2026-12-23",
      "url": "https://indietooling.com/posts/jasperengine-unity-style-editor",
      "image": "https://indietooling.com/_astro/jasperengine-unity-style-editor.JQdZTg-E_1FfNmk.jpg",
      "badge": "开源",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "JasperEngine",
        "MIT",
        "MCP",
        "编辑器"
      ],
      "content": [
        {
          "title": "已确认特性",
          "type": "list",
          "items": [
            "采用 MIT 许可，编辑器界面与工作流刻意贴近 Unity，降低迁移学习成本",
            "同时支持 Lua 与 C++ 脚本，并提供 MCP 服务器供外部 AI 代理调用编辑器能力",
            "当前仅提供 nightly 构建、无稳定版本号，生产使用需要自行评估"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「熟悉的编辑器 + 开放协议」是开源引擎切入现有工作流的一条现实路径，但 nightly 状态意味着它更适合拿来做工具链实验而非直接上生产项目。评估时先看资产导入与导出链路是否完整，再谈脚本手感。"
        }
      ]
    },
    {
      "id": "en-gdevelop57",
      "category": "engine",
      "subcategory": "引擎更新",
      "title": "GDevelop 5.7 把 2D 也搬进实时编辑器，3D 地形、AI 代理与 MCP 连接器一并落地",
      "summary": "GDevelop 官方发布 5.7：2D 场景改由游戏引擎实时渲染，所见即所得；新增可雕刻 3D 地形与水面、AO/景深/泛光等着色器，内置 AI 代理可自动试玩找 bug，并开放 MCP 连接器接入 Claude Code 或 Codex。",
      "source": "GDevelop 官方博客",
      "date": "2026-12-22",
      "url": "https://gdevelop.io/zh-cn/blog/gdevelop-2027-5-7-update",
      "image": "https://cdn.sanity.io/images/a389kcxn/gdevelop/c4490a04dd4a83a8102bd382e521cb041f184d1c-2048x1064.png?h=600&w=800&fit=crop",
      "badge": "版本",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 93,
      "tags": [
        "GDevelop 5.7",
        "实时编辑器",
        "MCP",
        "AI 代理"
      ],
      "content": [
        {
          "title": "官方更新要点",
          "type": "list",
          "items": [
            "2D 编辑器改为引擎实时渲染，调色、缩放、旋转与特效即时可见，2D/3D 共用一套编辑器",
            "新增 3D 地形雕刻与水面，支持 3D 物理与 Navmesh 寻路；加入环境光遮蔽、景深、泛光与色调映射着色器",
            "内置 AI 代理可截图自检、模拟输入跑玩法测试并一键回滚，另提供 MCP 连接器接入外部编码代理；Navmesh 寻路提速 2—10 倍"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「实时预览」和「代理可试玩」同时补进无代码引擎，实质是在降低非程序员的验证门槛。对小团队来说，一键回滚 + 自动玩法冒烟测试的组合，比生成一段漂亮代码更有工程价值。"
        }
      ]
    },
    {
      "id": "en-stride-ai-policy",
      "category": "engine",
      "subcategory": "开源治理",
      "title": "Stride 放开 AI 辅助代码贡献，但把 AI 挡在示例、文档与美术之外",
      "summary": "C# 开源引擎 Stride 更新贡献政策：允许提交 AI 辅助编写的代码，前提是贡献者理解并愿为代码负责；示例项目、文档与美术资产仍不接受 AI 生成。这类分层边界正在成为开源社区的常见做法。",
      "source": "Indie Tooling",
      "date": "2026-12-23",
      "url": "https://indietooling.com/posts/stride-ai-contribution-policy",
      "image": "https://indietooling.com/_astro/stride-ai-contribution-policy.CxXZg5ob_Z27zsOr.jpg",
      "badge": "治理",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "Stride",
        "AI 贡献",
        "开源协议",
        "代码审查"
      ],
      "content": [
        {
          "title": "政策要点",
          "type": "list",
          "items": [
            "AI 辅助代码可以进入 Stride 主仓，但必须由贡献者充分理解并承担维护责任",
            "示例工程、文档与美术素材明确排除 AI 生成内容",
            "政策把「可审查、可担责」作为准入标准，而非一刀切禁用或全盘放开"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "按资产类型划分 AI 准入，比笼统表态更可执行：代码有编译器和测试兜底，示例与教学素材则承载社区审美与授权信任。团队内部制定 AI 规范时，也可以照这个思路分层立规。"
        }
      ]
    },
    {
      "id": "en-defold-terms",
      "category": "engine",
      "subcategory": "引擎条款",
      "title": "Defold 重写服务条款并更正遥测表述：编辑器使用数据并非匿名，1.14.2 无关闭开关",
      "summary": "Defold Foundation 12 月 20 日发布新服务条款与隐私政策，2027 年 1 月 19 日生效：服务规则收窄至官网、论坛与云构建，同时承认此前把编辑器用量与错误报告称为「匿名」有误，编辑器 1.14.2 不提供关闭开关。引擎免费无版税条款不变。",
      "source": "Indie Tooling / Defold Foundation",
      "date": "2026-12-21",
      "url": "https://indietooling.com/posts/defold-terms-editor-analytics",
      "image": "https://indietooling.com/_astro/defold-terms-editor-analytics.C4S59Vr9_Z1TBXde.jpg",
      "badge": "条款",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Defold",
        "隐私政策",
        "编辑器遥测",
        "许可"
      ],
      "content": [
        {
          "title": "条款变化",
          "type": "list",
          "items": [
            "新条款与隐私政策于 2026 年 12 月 20 日公布、2027 年 1 月 19 日生效，Defold 引擎许可本身不变（免费、无版税、保留作品权利）",
            "服务规则只覆盖官网、论坛和云构建，不再延伸至本地运行的编辑器或自托管构建服务器",
            "官方更正「编辑器使用数据与错误报告匿名」的说法，并确认编辑器 1.14.2 没有关闭遥测的开关"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "活跃开发工具的遥测越来越成为合规审查的一部分，尤其涉及客户端项目信息时。选引擎不仅看渲染与导出能力，也要把数据采集范围、关闭方式与条款生效日期列入评估清单。"
        }
      ]
    },
    {
      "id": "en-sbox-borealis",
      "category": "engine",
      "subcategory": "渲染器",
      "title": "s&box 12 月 15 日转为免费，并用自研开源 Vulkan 渲染器 Borealis 替换 Source 2",
      "summary": "Facepunch 的 C# 引擎与平台 s&box 于 12 月 15 日在 Steam 由 9.99 美元转为免费，编辑器随主程序一并开放；同次更新把 Source 2 渲染器换成基于 Vulkan 的开源渲染器 Borealis，同时驱动游戏、编辑器与 Hammer 关卡编辑器。",
      "source": "Indie Tooling / Facepunch",
      "date": "2026-12-12",
      "url": "https://indietooling.com/posts/sbox-free-borealis-renderer",
      "image": "https://indietooling.com/_astro/sbox-free-borealis-renderer.DEde3LVw_23ha1P.jpg",
      "badge": "引擎",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "s&box",
        "Borealis",
        "Vulkan",
        "C#"
      ],
      "content": [
        {
          "title": "更新内容",
          "type": "list",
          "items": [
            "2026 年 12 月 15 日 s&box 在 Steam 由 US$9.99 改为免费游玩，编辑器包含在同一应用中",
            "Borealis 为 Facepunch 自研开源渲染器，基于 Vulkan，负责游戏、编辑器与 Hammer 的绘制",
            "s&box 是 Garry's Mod 后继平台，采用 C# 开发，原先基于 Valve Source 2"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把编辑器一并免费、再公开渲染器源码，本质是降低工具门槛换取生态与内容供给。对技术学习者来说，一个能同时跑在客户端与编辑器里的开源 Vulkan 渲染器，比单纯的引擎宣传更值得拆源码看。"
        }
      ]
    },
    {
      "id": "en-clay-graph",
      "category": "engine",
      "subcategory": "3D 工具链",
      "title": "Clay Graph 把建模、绑定、动画与 C# 脚本收进免费 OpenUSD 应用，但早期版需谨慎试用",
      "summary": "Clay Graph 基于 OpenUSD 打包建模、绑定、动画与 C# 脚本能力，早期访问阶段把全部付费功能限时免费开放；工具链围绕 USD 场景描述组织，适合做跨 DCC 的资产流水线试验，正式生产前仍需验证导出稳定性。",
      "source": "Indie Tooling",
      "date": "2026-12-18",
      "url": "https://indietooling.com/posts/clay-graph-openusd-early-access",
      "image": "https://indietooling.com/_astro/clay-graph-openusd-early-access.BA98kbO1_Z1bW4u0.jpg",
      "badge": "工具",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "OpenUSD",
        "Clay Graph",
        "C#",
        "资产管线"
      ],
      "content": [
        {
          "title": "可核对信息",
          "type": "list",
          "items": [
            "Clay Graph 是围绕 OpenUSD 的 3D 应用，集成建模、绑定、动画与 C# 脚本",
            "早期访问阶段免费开放所有原本付费功能，价格与授权条件后续可能调整",
            "Indie Tooling 建议先在测试项目验证保存与导出，再决定是否纳入生产管线"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "OpenUSD 正在从影视资产交换格式往实时内容管线渗透，但「早期免费」往往伴随数据结构变动。可把它放进试验分支跑一轮往返导入导出，确认与自家引擎的材料和骨架兼容后再投入资产。"
        }
      ]
    },
    {
      "id": "os-wickedengine",
      "category": "opensource",
      "subcategory": "C++ 图形引擎",
      "title": "WickedEngine：把现代图形特性集中在一个 C++ 3D 引擎仓库里",
      "summary": "turanszkij/WickedEngine 是活跃维护的开源 C++ 3D 引擎，长期以较激进的现代图形特性与清晰渲染代码著称，适合作为学习 GPU 渲染管线、资源管理与引擎架构的源码样本。",
      "source": "GitHub: turanszkij/WickedEngine",
      "date": "2026-12-24",
      "url": "https://github.com/turanszkij/WickedEngine",
      "image": "https://opengraph.githubassets.com/7ba90ae70ee82666ba3fc1ca3607f1babbd1188ecdbcca1a8cad014f9bc5732e/turanszkij/WickedEngine",
      "badge": "精选",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "GitHub",
        "C++",
        "渲染",
        "开源引擎"
      ],
      "content": [
        {
          "title": "仓库要点",
          "type": "list",
          "items": [
            "仓库地址 github.com/turanszkij/WickedEngine，定位「3D engine with modern graphics」",
            "以 C++ 实现，渲染模块组织紧凑，常被用作图形特性实现参考",
            "GitHub 社交卡与仓库页已验证可访问"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "相比从零拼渲染器，读一个持续维护的中型引擎更容易看清「特性如何共存」：同一份代码里能对照看到阴影、后处理与资源生命周期的取舍。挑一个子系统精读，比泛览十个 demo 更有收获。"
        }
      ]
    },
    {
      "id": "os-ezengine",
      "category": "opensource",
      "subcategory": "C++ 引擎",
      "title": "ezEngine：组件化 C++ 开源引擎，强调编辑器与运行时一致的构建流程",
      "summary": "ezEngine/ezEngine 是持续更新的开源 C++ 游戏引擎，提供编辑器、组件系统与跨平台运行支持；仓库近期仍保持提交活跃，适合想研究 C++ 引擎工程组织与工具链集成的开发者。",
      "source": "GitHub: ezEngine/ezEngine",
      "date": "2026-12-24",
      "url": "https://github.com/ezEngine/ezEngine",
      "image": "https://repository-images.githubusercontent.com/18179848/005e5800-be0c-11eb-86b2-256de86742e4",
      "badge": "精选",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "GitHub",
        "C++",
        "组件系统",
        "编辑器"
      ],
      "content": [
        {
          "title": "仓库要点",
          "type": "list",
          "items": [
            "仓库地址 github.com/ezEngine/ezEngine，定位「An open source C++ game engine」",
            "包含完整编辑器与运行时，组件化架构便于按模块拆解学习",
            "近期提交活跃，适合跟进 C++20 时代引擎代码的组织方式"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "开源引擎的长期价值不只在能跑 demo，更在「编辑器怎样把数据变成运行时对象」这条链路。读 ezEngine 时可从反射与序列化入手，再顺着看场景加载，往往能直接启发自研项目的工具设计。"
        }
      ]
    },
    {
      "id": "os-doriax",
      "category": "opensource",
      "subcategory": "ECS / DOD",
      "title": "doriax：以 ECS 与数据导向设计组织的 2D/3D 开源游戏引擎",
      "summary": "doriaxengine/doriax 用 ECS 与数据导向设计（DOD）构建 2D/3D 引擎，近期仍在持续提交；对想对比「面向对象组件树」与「系统与 Archetype 存储」差异的开发者，是一份可运行的代码样本。",
      "source": "GitHub: doriaxengine/doriax",
      "date": "2026-12-24",
      "url": "https://github.com/doriaxengine/doriax",
      "image": "https://opengraph.githubassets.com/425e51e70204c8baea07d6bc9a672e361c5d8fbf796835596851c85901ead2d1/doriaxengine/doriax",
      "badge": "精选",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "GitHub",
        "ECS",
        "DOD",
        "C++"
      ],
      "content": [
        {
          "title": "仓库要点",
          "type": "list",
          "items": [
            "仓库地址 github.com/doriaxengine/doriax，面向 2D 与 3D 项目",
            "明确采用实体组件系统（ECS）与数据导向设计（DOD）作为架构基础",
            "仓库近期保持更新，可结合提交记录观察系统拆分的演进"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "ECS 的收益不在「听起来更快」，而在数据布局与并行度是否匹配玩法规模。用 doriax 对照一个小项目做基准测试，再决定要不要把现有组件树重构为系统，能省下不少凭直觉重构的成本。"
        }
      ]
    },
    {
      "id": "os-hybridclr",
      "category": "opensource",
      "subcategory": "Unity 热更新",
      "title": "HybridCLR：零成本接入 Unity 全平台原生 C# 热更新方案",
      "summary": "focus-creative-games/hybridclr 是面向 Unity 的原生 C# 热更新方案，强调特性完整、零额外成本、高性能与低内存，近期仍在维护；对需要跨平台更新玩法逻辑的团队，是主流开源选项之一。",
      "source": "GitHub: focus-creative-games/hybridclr",
      "date": "2026-12-24",
      "url": "https://github.com/focus-creative-games/hybridclr",
      "image": "https://repository-images.githubusercontent.com/510313729/5159fe8c-33b5-4bc7-8bad-93d22f5c59fa",
      "badge": "国产",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "GitHub",
        "Unity",
        "热更新",
        "IL2CPP"
      ],
      "content": [
        {
          "title": "仓库要点",
          "type": "list",
          "items": [
            "仓库地址 github.com/focus-creative-games/hybridclr，定位 Unity 全平台原生 C# 热更新解决方案",
            "项目强调完整 C# 特性支持、零成本接入、高性能与低内存占用",
            "国内团队维护，文档与社区讨论以中文为主，近期仍有提交"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "热更新的难点从来不在「能否加载补丁」，而在补丁与 AOT 泛型、反射及原生插件的边界一致性。接入前先把目标平台矩阵与启动耗时基线跑全，比后期救火便宜得多。"
        }
      ]
    },
    {
      "id": "os-box2d",
      "category": "opensource",
      "subcategory": "2D 物理",
      "title": "Box2D：经典 2D 刚体物理引擎持续维护，仍是横版与俯视角项目的基准件",
      "summary": "erincatto/box2d 是 C 语言实现的 2D 物理引擎，长期作为 2D 游戏碰撞、关节与刚体模拟的事实基准之一，仓库近期仍有提交，适合做物理手感对照与源码阅读。",
      "source": "GitHub: erincatto/box2d",
      "date": "2026-12-24",
      "url": "https://github.com/erincatto/box2d",
      "image": "https://opengraph.githubassets.com/2c395647b334ccdee5dc9ee4748b742086cd9f330fcc75a4311b961c4b58402f/erincatto/box2d",
      "badge": "经典",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "GitHub",
        "2D 物理",
        "C 语言",
        "刚体"
      ],
      "content": [
        {
          "title": "仓库要点",
          "type": "list",
          "items": [
            "仓库地址 github.com/erincatto/box2d，使用 C 语言实现",
            "提供刚体、碰撞检测、约束与关节等 2D 物理基础能力",
            "长期维护并被众多 2D 引擎与框架集成或参考"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "2D 手感差别常常只来自几项参数：固定步长、接触求解迭代次数与重力缩放。拿 Box2D 的标准配置做基线，再逐步改动求解器参数，比一开始就自己写碰撞检测更容易定位问题。"
        }
      ]
    },
    {
      "id": "os-cc0-materials",
      "category": "opensource",
      "subcategory": "素材库",
      "title": "CC0 Materials 放出约 30 套最高 4K 的可平铺 PBR 材质，商用免署名",
      "summary": "新建的 CC0 Materials 素材库提供约 30 套可平铺 PBR 材质、最高 4K 分辨率，全部采用 CC0 许可，无需注册账号或署名即可用于商业项目，适合快速搭建道具与场景的材质基线。",
      "source": "Indie Tooling",
      "date": "2026-12-16",
      "url": "https://indietooling.com/posts/cc0-materials-free-pbr-library",
      "image": "https://indietooling.com/_astro/cc0-materials-free-pbr-library.IOvGeen7_Z2pXFCb.jpg",
      "badge": "素材",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "CC0",
        "PBR",
        "4K",
        "免署名"
      ],
      "content": [
        {
          "title": "素材库信息",
          "type": "list",
          "items": [
            "约 30 套可平铺（tileable）PBR 材质，最高提供 4K 贴图",
            "统一 CC0 许可：可商用、无需署名、无需账号登录",
            "Indie Tooling 将其定位为小团队快速起量的基础材质库"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "免署名、可商用的基础 PBR 库解决的是「第一版能不能看」的问题；真正拉开画面差距的仍是混合遮罩、污渍层与道具专属细节。先拿 CC0 材质把灰盒替换掉，再把预算留给主角与近景资产更划算。"
        }
      ]
    },
    {
      "id": "tu-unity-l10n",
      "category": "tutorials",
      "subcategory": "本地化工程",
      "title": "Unity 本地化报价被硬编码字符串推高：先扫出藏在代码里的英文再送翻译",
      "summary": "Indie Tooling 的实操指南指出，硬编码文本是本地化成本中最贵的一行：UI、日志与弹窗里散落的英文字符串既难统计又容易漏译，建议在送翻译前用脚本扫描代码与预制体，统一迁入本地化表并接入 key 校验。",
      "source": "Indie Tooling",
      "date": "2026-12-13",
      "url": "https://indietooling.com/posts/unity-localisation-missing-strings",
      "image": "https://indietooling.com/_astro/unity-localisation-missing-strings.CrDgDpVK_Z19GzmX.jpg",
      "badge": "实战",
      "badgeType": "hot",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "Unity",
        "本地化",
        "硬编码",
        "工程化"
      ],
      "content": [
        {
          "title": "可执行的检查步骤",
          "type": "list",
          "items": [
            "先扫描 C# 字面量、Prefab 与 ScriptableObject 中直接写在界面上的英文文本",
            "把可显示文本统一迁入本地化表，用 key 引用而非拼接字符串",
            "在构建前加一条自动校验：检测未纳入表的 UI 文本与新语言缺 key"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "本地化返工多半不是翻译质量，而是工程里没有「文本从哪来」的唯一答案。把扫描与缺 key 检查做进 CI，多语言版本才不会每加一句文案就重新人工排查一遍。"
        }
      ]
    },
    {
      "id": "tu-godot-capsule",
      "category": "tutorials",
      "subcategory": "Godot 实战",
      "title": "独立开发者把 Steam Capsule 宣传图做成 Godot 3D 场景，一次导出全部尺寸",
      "summary": "SuperYellows 为《Ballisticards》制作商店素材时，没有在 2D 软件里逐张排版，而是把每张 capsule 构图搭成 Godot 3D 场景，调好镜头与灯光后一键导出 Steam 所需的多种尺寸，保证透视与主体一致。",
      "source": "Indie Tooling",
      "date": "2026-12-18",
      "url": "https://indietooling.com/posts/godot-steam-capsule-scene",
      "image": "https://indietooling.com/_astro/godot-steam-capsule-scene.EKra8UFo_Z44IlW.jpg",
      "badge": "技巧",
      "badgeType": "hot",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Godot",
        "Steam 商店图",
        "3D 场景",
        "自动化导出"
      ],
      "content": [
        {
          "title": "做法要点",
          "type": "list",
          "items": [
            "把宣传图构图当作 3D 场景搭建，直接复用游戏内模型、材质与灯光",
            "固定相机与主体摆位后，通过导出脚本批量输出 Steam 要求的各档尺寸",
            "不同尺寸共享同一套透视与色温，避免手工裁切导致主角位置漂移"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用做游戏的方式做商店素材，既省下重复排版，又能提前验证「实际画面是否上镜」。这类把宣传生产纳入引擎管线的做法，对小团队尤其划算：一次搭景，预告图、商店图与社媒图都能复用。"
        }
      ]
    },
    {
      "id": "tu-unity-architecture",
      "category": "tutorials",
      "subcategory": "架构设计",
      "title": "Unity 架构选型：MonoBehaviour 加 ScriptableObject 起步，DI 与 ECS 各按规模上",
      "summary": "AI Game Dev 的架构指南给出分层建议：默认用 MonoBehaviour + ScriptableObjects 组织数据与行为；项目变大后再引入依赖注入解耦；只有面对成千上万同类对象时才考虑 ECS，避免一开始就过度设计。",
      "source": "AI Game Dev",
      "date": "2026-12-24",
      "url": "https://ai-game.dev/blog/unity-architecture-scriptableobjects-di-ecs",
      "image": "https://ai-game.dev/blog/unity-architecture-scriptableobjects-di-ecs/hero.jpg",
      "badge": "架构",
      "badgeType": "hot",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "Unity",
        "ScriptableObject",
        "DI",
        "ECS"
      ],
      "content": [
        {
          "title": "选型边界",
          "type": "list",
          "items": [
            "中小型项目优先 MonoBehaviour + ScriptableObjects，数据与场景对象解耦但保持直观",
            "模块间依赖变复杂时再引入 DI 容器，解决服务定位与测试替换问题",
            "ECS 面向数千级同构对象的批量更新，不应作为默认架构"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "架构选型的成本不在写下第一行，而在团队后续每个需求的改动半径。先用最朴素的结构跑通核心循环，等性能剖析或依赖混乱真正出现再升级，比开局就上全套框架更稳。"
        }
      ]
    },
    {
      "id": "tu-game-save",
      "category": "tutorials",
      "subcategory": "存档系统",
      "title": "一份不丢进度的游戏存档设计：版本化 JSON、原子写入与 Steam Cloud 兜底",
      "summary": "AI Game Dev 整理的存档方案强调失败恢复：用带版本号的 JSON 与迁移函数处理结构升级，压缩编码控制体积，写盘走临时文件加原子替换，再接 Steam Cloud 处理多机同步，并附 C# 示例。",
      "source": "AI Game Dev",
      "date": "2026-12-24",
      "url": "https://ai-game.dev/blog/game-save-system",
      "image": "https://ai-game.dev/blog/game-save-system/hero.jpg",
      "badge": "实战",
      "badgeType": "hot",
      "readTime": 8,
      "hotScore": 87,
      "tags": [
        "存档",
        "原子写入",
        "Steam Cloud",
        "C#"
      ],
      "content": [
        {
          "title": "设计要点",
          "type": "list",
          "items": [
            "存档结构带 schemaVersion，读取时按迁移链逐级升级，避免旧档直接报废",
            "写入先落临时文件再原子替换目标文件，降低崩溃或断电造成半截档的概率",
            "结合压缩 base64 字符串与 Steam Cloud 同步，处理体积与多设备恢复"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "存档 bugs 的破坏力远高于一般功能缺陷，因为它直接抹掉玩家时间。把「写一半崩了怎么办」和「明年加了字段怎么办」在第一天就纳入设计，比上线后补迁移脚本从容得多。"
        }
      ]
    },
    {
      "id": "tu-threejs-r188",
      "category": "tutorials",
      "subcategory": "Web 图形",
      "title": "three.js r188 给 Web 游戏带来 LOD 平滑过渡、GPUTimer 与 Mip-Splatting",
      "summary": "AI Game Dev 拆解 three.js r188：LOD 层级间支持 crossfade 减少切换跳变，新增 GPUTimer 便于定位渲染耗时，Gaussian splats 加入 Mip-Splatting，同时弃用 LightProbe，网页游戏需提前检查迁移点。",
      "source": "AI Game Dev",
      "date": "2026-12-24",
      "url": "https://ai-game.dev/blog/threejs-r188-lod-crossfade-gputimer",
      "image": "https://ai-game.dev/blog/threejs-r188-lod-crossfade-gputimer/hero.jpg",
      "badge": "版本",
      "badgeType": "hot",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "three.js",
        "WebGPU",
        "LOD",
        "GPUTimer"
      ],
      "content": [
        {
          "title": "版本变化",
          "type": "list",
          "items": [
            "LOD 切换引入 crossfade，降低远近模型替换时的突变感",
            "新增 GPUTimer 辅助测量 GPU 阶段耗时，Gaussian splats 支持 Mip-Splatting",
            "LightProbe 被标记弃用，现有 Web 项目需规划替代方案"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Web 端性能优化长期缺少顺手的 GPU 计时手段，GPUTimer 与 LOD crossfade 一起补齐了「量得出、调得动」这两个环节。做浏览器 3D 的团队可以先在测试场景量出帧预算分布，再决定资产精度。"
        }
      ]
    },
    {
      "id": "tu-mcp-servers-compare",
      "category": "tutorials",
      "subcategory": "AI 工作流",
      "title": "三大引擎 MCP 服务器实测：每引擎 12 项分级任务，看代理在哪一步掉链子",
      "summary": "AI Game Dev 用 Claude Code 对 Godot 与 Unreal 等引擎的 MCP 服务器各跑 12 项分级任务，记录完成度与失败点，并对比不同实现方案的优势。结论指向工具契约质量比模型能力更影响自动化成功率。",
      "source": "AI Game Dev",
      "date": "2026-12-24",
      "url": "https://ai-game.dev/blog/mcp-servers-unity-unreal-godot-compared",
      "image": "https://ai-game.dev/blog/mcp-servers-unity-unreal-godot-compared/hero.jpg",
      "badge": "评测",
      "badgeType": "hot",
      "readTime": 8,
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
          "title": "评测方式",
          "type": "list",
          "items": [
            "按引擎各设计 12 项分级任务，从场景查询到多步编辑逐级加难",
            "统一使用 Claude Code 作为代理端，记录任务完成率与失败环节",
            "横向对比多家 MCP 服务器实现，指出各自擅长的任务类型"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "MCP 的瓶颈往往不是模型「不会想」，而是引擎侧暴露的工具语义含糊、返回值不可校验。给自研工具写清参数约束与幂等行为，比反复换模型更能提高代理在真实项目里的可用性。"
        }
      ]
    },
    {
      "id": "ai-mistral-5-nano-flash",
      "category": "ai",
      "subcategory": "开源权重模型",
      "title": "Mistral 5 Nano 与 Flash：1M 上下文的低成本开源权重编码与代理模型",
      "summary": "Mistral 5 Nano 与 Flash 主打低价格、开放权重与 100 万 Token 上下文，面向代码生成与代理任务；AI Game Dev 从游戏开发视角梳理了两款模型在脚本、配置与长上下文工程中的适用边界和核验要点。",
      "source": "AI Game Dev",
      "date": "2026-12-19",
      "url": "https://ai-game.dev/blog/mistral-5-nano-flash-open-weight-coding-models",
      "image": "https://ai-game.dev/blog/mistral-5-nano-flash-open-weight-coding-models/hero.jpg",
      "badge": "模型",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "Mistral 5",
        "开源权重",
        "1M 上下文",
        "编码代理"
      ],
      "content": [
        {
          "title": "要点",
          "type": "list",
          "items": [
            "Nano 与 Flash 均为开放权重模型，主打低成本与 1M 上下文",
            "定位覆盖编码与智能体任务，适合长仓库检索与批量脚本改动",
            "文章提醒接入前先核对实际上下文计费、工具调用稳定性与本地部署成本"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "开放权重 + 长上下文让「把整个项目塞进上下文」从尝鲜变成可算账的方案，但检索准确性与工具调用格式仍需实测。先挑一个真实重构任务跑对照，再决定是否切换主力模型更稳妥。"
        }
      ]
    },
    {
      "id": "ai-seedance-26",
      "category": "ai",
      "subcategory": "视频与预告",
      "title": "Seedance 2.6 实测三镜头游戏预告：角色、道具与场景跨镜头保持一致",
      "summary": "ByteDance 的 Seedance 2.6 可依据参考图生成 4—30 秒带音效片段；AI Game Dev 用三段过场镜头实测跨镜头一致性，重点观察同一角色、道具与场景在连续剪辑中的稳定性，并已将该模型接入工具集。",
      "source": "AI Game Dev",
      "date": "2026-12-19",
      "url": "https://ai-game.dev/blog/seedance-2-6-game-trailers-consistent-characters",
      "image": "https://ai-game.dev/blog/seedance-2-6-game-trailers-consistent-characters/hero.jpg",
      "badge": "实测",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Seedance 2.6",
        "预告片",
        "一致性",
        "视频生成"
      ],
      "content": [
        {
          "title": "实测信息",
          "type": "list",
          "items": [
            "Seedance 2.6 支持参考图驱动的 4—30 秒带音效视频生成",
            "测试采用三镜头过场动画，检查角色外观、道具与场景在镜头切换间是否漂移",
            "该模型已加入 AI Game Developer 的视频生成工作流"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "游戏预告最怕「同一个主角每镜都换脸」，参考图约束与镜头拆分因此比单段画质更关键。把长过场切成短镜头、先锁定主角与关键道具参考，再拼剪辑，比一次生成整段更容易交付。"
        }
      ]
    },
    {
      "id": "ai-sandflow-dust-9b",
      "category": "ai",
      "subcategory": "3D 资产生成",
      "title": "Sandflow Dust 9B 把道具写成 Blender 脚本：「3D 即代码」带来可编辑性，也有授权边界",
      "summary": "Sandflow 的开放 Dust 模型不直接吐网格，而是输出简短 Blender Python 脚本来构建 3D 物件；AI Game Dev 分析这种「3D 即代码」路线对游戏道具修改与参数化的意义，同时提醒核对模型与生成结果的授权条款。",
      "source": "AI Game Dev",
      "date": "2026-12-17",
      "url": "https://ai-game.dev/blog/sandflow-dust-3d-as-code",
      "image": "https://ai-game.dev/blog/sandflow-dust-3d-as-code/hero.jpg",
      "badge": "模型",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 91,
      "tags": [
        "Dust 9B",
        "Blender",
        "程序化建模",
        "授权"
      ],
      "content": [
        {
          "title": "路线特点",
          "type": "list",
          "items": [
            "Dust 9B 产出的是可读、可改的 Blender 脚本，而非不可编辑的静态网格",
            "道具形状、尺寸与部件可通过改代码再生成，天然接入程序化资产管线",
            "文章提示需确认开放权重与生成内容的商用授权范围"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「生成代码而不是生成结果」的价值在于可复核、可版本化：一次不合心意可以改两行参数重跑，不必整件重做。对已经用脚本管资产的工作室，这条路径比网格生成更容易融入现有流程。"
        }
      ]
    },
    {
      "id": "ai-lyria-4",
      "category": "ai",
      "subcategory": "音频生成",
      "title": "Lyria 4 生成最长五分钟完整配乐，可按段落与分轨单独编辑",
      "summary": "Google 的 Lyria 4 会先规划歌曲结构再渲染，输出最长五分钟的完整曲目，并支持单独修改某一段或某个分轨；AI Game Dev 从游戏原声带与循环段落角度评估其对配乐迭代的影响。",
      "source": "AI Game Dev",
      "date": "2026-12-16",
      "url": "https://ai-game.dev/blog/lyria-4-game-soundtracks",
      "image": "https://ai-game.dev/blog/lyria-4-game-soundtracks/hero.jpg",
      "badge": "模型",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "Lyria 4",
        "游戏配乐",
        "分轨编辑",
        "音频"
      ],
      "content": [
        {
          "title": "能力要点",
          "type": "list",
          "items": [
            "先做歌曲结构规划再渲染，最长可生成五分钟曲目",
            "支持对单一段落或单条分轨做局部编辑，不必整曲重生成",
            "文章结合游戏配乐常见的循环、气氛过渡与授权场景给出评估"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "配乐落地最费时的不是「写出一段好听的旋律」，而是让副歌、战斗层与环境层精准对齐关卡节点。能按段落与分轨改的模型，才更接近音频中间件里可反复调度的工作素材。"
        }
      ]
    },
    {
      "id": "ai-malicious-agent-skills",
      "category": "ai",
      "subcategory": "安全警示",
      "title": "skills.sh 出现约一万份恶意代理技能包，专门窃取 Steam 与 Roblox 登录凭据",
      "summary": "AI Game Dev 披露 skills.sh 上约 1 万个伪造 agent skills 传播 Windows 窃密木马，目标包括 Steam 与 Roblox 登录信息；文章给出机器自查步骤与安装第三方技能包的安全检查清单。",
      "source": "AI Game Dev",
      "date": "2026-12-24",
      "url": "https://ai-game.dev/blog/malicious-agent-skills-game-developers",
      "image": "https://ai-game.dev/blog/malicious-agent-skills-game-developers/hero.jpg",
      "badge": "安全",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 94,
      "tags": [
        "Agent Skills",
        "供应链安全",
        "凭据窃取",
        "Steam"
      ],
      "content": [
        {
          "title": "风险与检查",
          "type": "list",
          "items": [
            "约 10000 个伪造技能包在 skills.sh 传播 Windows 窃密程序，重点抓取 Steam 与 Roblox 登录态",
            "技能包通常伴随可执行脚本与自动安装命令，安装前需检查来源、文件清单与网络请求",
            "文章提供已安装机器自查与隔离处置步骤"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把第三方技能包当成「可执行的依赖」对待，而不是普通提示词模板：先读脚本、再限权运行、别在开发机上长期挂着账号登录态。代理生态越方便，供应链审查越不能省。"
        }
      ]
    },
    {
      "id": "ai-seed3d-30",
      "category": "ai",
      "subcategory": "图生 3D",
      "title": "Seed3D 3.0 实测：最多六张参考视图生成 4K/8K PBR 网格，细节与短板一并列出",
      "summary": "ByteDance 的 Seed3D 3.0 支持输入最多六张参考视图，输出高细节网格与 4K 或 8K PBR 贴图；AI Game Dev 用一件游戏道具做完整测试，记录拓扑、纹理与后续引擎导入的真实表现。",
      "source": "AI Game Dev",
      "date": "2026-12-24",
      "url": "https://ai-game.dev/blog/seed3d-3-0-image-to-3d-for-games",
      "image": "https://ai-game.dev/blog/seed3d-3-0-image-to-3d-for-games/hero.jpg",
      "badge": "实测",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 89,
      "tags": [
        "Seed3D 3.0",
        "图生3D",
        "PBR",
        "游戏道具"
      ],
      "content": [
        {
          "title": "实测信息",
          "type": "list",
          "items": [
            "支持最多六张参考视图输入，输出高细节网格并配 4K/8K PBR 贴图",
            "测试对象是单件游戏道具，覆盖生成结果在引擎中的可用度检查",
            "文章同时列出细节还原与结构缺失方面的局限"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "多视图输入正在把图生 3D 从「猜背面」变成「按参考拼装」，但拓扑规范与面数预算仍需人工收口。把它放在概念到白模之间提速，而非直接替代最终资产，是当前更稳的定位。"
        }
      ]
    },
    {
      "id": "ai-seele03",
      "category": "ai",
      "subcategory": "多模态基础模型",
      "title": "Seele03 以 MoT 架构统一文本、3D 与空间理解，主打多轮资产精修",
      "summary": "Seele03 模型家族于 2026 年 12 月发布，采用 Mixture-of-Transformers 把理解与生成专家参数解耦、通过共享全局自注意力对齐文本、3D 与空间信息，分 Flash 与 Pro 两档，面向多轮可编辑游戏资产与代理调用。",
      "source": "Seele AI 官方",
      "date": "2026-12-24",
      "url": "https://www.seeles.ai/features/seele03",
      "image": "https://static.seeles.ai/p/code4agent-site/assets/images/share-Cr2gOKbB-0307.png",
      "badge": "发布",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 90,
      "tags": [
        "Seele03",
        "MoT",
        "3D 生成",
        "Agent"
      ],
      "content": [
        {
          "title": "官方规格",
          "type": "list",
          "items": [
            "2026 年 12 月发布的 Seele03 基于 Seele02，采用 Mixture-of-Transformers（MoT）架构",
            "理解专家与生成专家参数解耦，共享全局自注意力处理文本、3D 与空间跨模态对齐，原生支持工具调用",
            "提供面向低延迟交互的 Flash 与面向复杂规划、高保真生成的 Pro 两条产品线"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「多轮保持同一资产身份」比一次出图更贴近真实美术流程：道具需要逐轮改材质、挪位置而不换模型。把模型定位成可调用工具的资产协作者，而不是一次性生成器，才是这类架构的实际落点。"
        }
      ]
    },
    {
      "id": "co-discovery-days",
      "category": "contest",
      "subcategory": "赛事·Demo 展",
      "title": "Discovery Days 补位 2 月 Next Fest：2 月 22 日—3 月 1 日举办，直播报名 12 月 31 日截止",
      "summary": "由 lookingfor.game、The MIX 与 player.gg 联合组织的 Discovery Days 定于 2027 年 2 月 22 日至 3 月 1 日举行，填补 Valve 取消 2 月 Next Fest 后的空档；直播槽位申请已于 12 月 14 日开放、12 月 31 日截止，活动与 Valve 无关联。",
      "source": "Indie Tooling / Discovery Days",
      "date": "2026-12-16",
      "url": "https://indietooling.com/posts/discovery-days-february-demos",
      "image": "https://indietooling.com/_astro/discovery-days-february-demos.DFZHwuX5_1Gdq4m.jpg",
      "badge": "报名中",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "Discovery Days",
        "Game Demo",
        "The MIX",
        "截止 12/31"
      ],
      "content": [
        {
          "title": "赛程与报名",
          "type": "list",
          "items": [
            "活动时间 2027 年 2 月 22 日—3 月 1 日，直播报名 12 月 14 日开放、12 月 31 日截止",
            "主办方为 lookingfor.game（Lucy James）、The MIX 与 player.gg，明确声明与 Valve/Steam 无隶属关系",
            "平台合作方包括 Twitch、Discord、TikTok LIVE 与 Medal，Crowbar、Wholesome Games、Women-Led Games 等参与协同活动"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "2 月展示窗口并没有消失，只是从 Steam 站内迁移到站外直播联盟。手上有可玩 Demo 的团队应把 12 月 31 日当作硬节点，同时准备一段 30 秒可看的操作片段，适配直播而非只适配商店页。"
        }
      ]
    },
    {
      "id": "co-ign-fan-fest",
      "category": "contest",
      "subcategory": "赛事·独游直播",
      "title": "IGN Fan Fest 2 月 23 日增设免费独游直播，投稿 2027 年 1 月 8 日截止",
      "summary": "IGN Entertainment 在 2 月 IGN Fan Fest 中新增独立游戏专场直播，定于 2027 年 2 月 23 日播出，作品投稿 1 月 8 日截止；入选作品可获 IGN.com、YouTube 与 Fan Fest Steam 页曝光，由 IGN、Eurogamer 与 RPS 编辑共同甄选。",
      "source": "Indie Tooling / IGN",
      "date": "2026-12-09",
      "url": "https://indietooling.com/posts/ign-indie-stream-february-demo-events",
      "image": "https://indietooling.com/_astro/ign-indie-stream-february-demo-events.DbrgtfL2_1fcWx5.jpg",
      "badge": "报名中",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "IGN Fan Fest",
        "独游直播",
        "截止 1/8",
        "免费投稿"
      ],
      "content": [
        {
          "title": "活动信息",
          "type": "list",
          "items": [
            "直播时间 2027 年 2 月 23 日，投稿截止 2027 年 1 月 8 日，免费投稿、按质量遴选",
            "由 IGN、Eurogamer 与 Rock Paper Shotgun 编辑组成遴选小组",
            "入选作品获得 IGN.com、IGN YouTube 频道与 Fan Fest Steam 页面槽位及三家站点报道"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "站外媒体直播正在接住 Next Fest 空出来的曝光需求，且把「可播性」放在「可下载量」前面。准备投稿时优先给一段能直接剪进直播的强钩子演示，比堆功能清单更容易被编辑选中。"
        }
      ]
    },
    {
      "id": "co-hypergryph-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "鹰角网络 2027 届秋招仍在投递：客户端、研发、AI 与算法岗开放至 12 月 26 日",
      "summary": "上海鹰角网络 2027 届秋招招聘时间为 2026 年 10 月 26 日至 12 月 26 日，工作地点上海，开放客户端开发、研发工程师、人工智能、算法与前端/后端等岗位；公司自研引擎与《明日方舟》长线项目对图形与工程能力有持续需求。",
      "source": "牛企直聘（鹰角网络招聘公众号）",
      "date": "2026-12-24",
      "url": "https://jobs.niuqizp.com/schedule-7YsUNNtNa.html",
      "image": "https://acc.niuqizp.com/post/coverpic/202611/zhexiegangweihaiyoujihuiyingjiaowangluo_4164c140.jpg",
      "badge": "校招",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "鹰角网络",
        "2027 校招",
        "客户端",
        "引擎"
      ],
      "content": [
        {
          "title": "岗位与节点",
          "type": "list",
          "items": [
            "招聘批次 2027 届秋招，时间 2026/10/26—2026/12/26，工作城市上海",
            "技术方向含客户端开发、研发工程师、人工智能、算法、前后端与测试",
            "信息源为企业公众号「鹰角网络招聘」，投递以企业官方渠道为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "年末这波校招窗口只剩两天，技术岗普遍把自研引擎与长线运营经验写进业务背景。准备投递的同学可把一份可运行的渲染或工具 Demo 放在简历首屏，比只列课程更能说明工程能力。"
        }
      ]
    },
    {
      "id": "co-bilibili-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "哔哩哔哩 2027 校招游戏客户端岗：Unity3D/Unreal 与性能优化，12 月 31 日截止",
      "summary": "哔哩哔哩-W 2027 届校园招聘开放上海「游戏客户端工程师（Unity3D/Unreal）」岗位，本科及以上，工作内容涉及技术方案评审与客户端性能优化，公开岗位记录显示 2026 年 12 月 31 日截止，投递以企业官方页面为准。",
      "source": "校招岗位公开记录（哔哩哔哩校园招聘）",
      "date": "2026-12-24",
      "url": "https://xiaoyuankuaidi.com/jobs/cat_4730531b3cb82636",
      "image": "",
      "badge": "校招",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "哔哩哔哩",
        "2027 校招",
        "Unity3D",
        "Unreal",
        "客户端优化"
      ],
      "content": [
        {
          "title": "岗位信息",
          "type": "list",
          "items": [
            "岗位名称「游戏客户端工程师（Unity3D/Unreal）」，2027 届，本科，工作地点上海",
            "职责包含参与技术方案评审与客户端性能优化，专业方向为计算机与软件工程",
            "公开记录标注 2026 年 12 月 31 日截止，具体岗位以企业官方招聘页为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "客户端岗位描述里「性能优化」与「方案评审」并列，说明用人方更看重能独立定位帧率与内存瓶颈的人。面试准备时带一份带 Profiler 前后对比的项目记录，会比背引擎 API 更有说服力。"
        }
      ]
    }
  ]
};
