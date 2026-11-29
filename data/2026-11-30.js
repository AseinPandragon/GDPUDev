window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-11-30",
    "weekday": "星期一",
    "title": "GDPUDev 个人数字创作展示・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-11-30 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "Alinea Analytics 估算《GTA6》首周卖出约 5300 万份、收入 47 亿美元，PS5 占 75.7%",
      "Godot 4.8 进入 RC 1：特性锁定、约 47 项修复，.NET 版最低要求升到 .NET 10",
      "腾讯光子天工引擎开源：TypeScript + WebGPU 的 AI 原生引擎，配套 20 万元体素创作大赛",
      "AMD 把 RT-MLAS 写进 Vulkan 1.4.369，1 万动态物体场景显存降到约十三分之一",
      "《空洞骑士：丝之歌》首个大型免费扩展「悲恸之海」定档 12 月 11 日，覆盖全平台"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6000.6.11f1 增加层级 Update Time Budget（默认 0.5ms/帧）；Unity CLI 稳定到 1.1.0",
        "badge": "6.11f1",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 Preview 2 修 WebAssembly 启动与 Mac 启动器缺文件；Kimodo 进入引导式动画框架",
        "badge": "5.9 preview 2",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 进入 RC 1，特性锁定、约 47 项修复；.NET 版最低要求升到 .NET 10",
        "badge": "4.8 RC 1",
        "color": "#478cbf"
      },
      {
        "name": "Defold / Others",
        "type": "引擎",
        "status": "Defold 11 月通讯放出开源 3D Web 射击示例；O3DE 26.10 编辑器换 Qt 6",
        "badge": "生态更新",
        "color": "#ff9800"
      }
    ]
  },
  "hero": {
    "id": "hero-gta6-53m",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "分析机构估算《GTA6》首周卖出 5300 万份，收入约 47 亿美元",
    "summary": "市场分析机构 Alinea Analytics 估算，《GTA6》开售首周全球卖出约 5300 万份、收入约 47 亿美元，PS5 平台占 75.7% 约 4010 万份，Xbox Series X|S 约 1300 万份。数字为第三方估算而非官方披露，但已把这款首发作品推到史上最畅销游戏第 12 位附近。",
    "image": "https://assetsio.gnwcdn.com/gta-6-logo-outline.png?width=1200&height=630&fit=crop&enable=upscale",
    "source": "腾讯新闻・每日经济新闻",
    "date": "2026-11-30",
    "url": "https://news.qq.com/rain/a/20261130A04AX700",
    "readTime": 7,
    "hotScore": 97,
    "tags": [
      "GTA6",
      "首周销量",
      "Alinea Analytics",
      "第三方估算"
    ],
    "content": [
      {
        "title": "关键数字",
        "type": "list",
        "items": [
          "Alinea Analytics 估算首周约 5300 万份、收入约 47 亿美元，PS5 占 75.7%。",
          "若估算成立，《GTA6》将进入史上最畅销游戏第 12 位，介于《动物森友会》与《人类一败涂地》之间。",
          "首发体量主要来自主机端，PC 版尚未开卖，后续仍有增量空间。"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "第三方估算要按估算读，不能当官方口径；但它提示首发档期对同期中小体量作品的挤出效应真实存在，排期时避开头部窗口仍是最务实的做法。"
      }
    ]
  },
  "items": [
    {
      "id": "en-godot48rc1",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "Godot 4.8",
      "badgeType": "engine",
      "tag": "Godot 4.8",
      "title": "Godot 4.8 进入 RC 1：特性锁定，.NET 版门槛抬到 .NET 10",
      "summary": "Godot 官方 11 月 27 日发布 4.8 首个候选版本 RC 1，距 beta 5 约三天，合入约 47 项修复。团队宣布特性冻结、只修无绕过的回归问题；.NET（mono）版最低要求从 .NET 8 升到 .NET 10，GDScript 项目不受影响。",
      "image": "https://indietooling.com/_astro/godot-4-8-rc-1.aNSh8mPL_Z2pMyjf.jpg",
      "source": "Indie Tooling",
      "date": "2026-11-30",
      "url": "https://indietooling.com/posts/godot-4-8-rc-1",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "Godot 4.8",
        "引擎版本",
        ".NET 10"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "RC 1 建于提交 7c97c2977，beta 5 建于 a661dfdbc，两次间隔约 47 项修复。",
            "Trail3D 拖尾、mip 级纹理流送、屏幕空间接触阴影、兼容渲染器贴花等特性自 beta 1 起未变。",
            "C# 项目需同步升级 SDK 到 .NET 10、项目文件目标改为 net10.0，CI 运行器也要跟上。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "临近发布先锁特性再收敛回归，RC 阶段的价值在于给团队一个稳定的验证基线；赶在 RC 前把项目复制一份做分支测试，比直接升级生产分支稳妥得多。"
        }
      ]
    },
    {
      "id": "en-amd-rtmlas",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "RT-MLAS",
      "badgeType": "engine",
      "tag": "RT-MLAS",
      "title": "AMD 把 RT-MLAS 写进 Vulkan 规范：万级动态物体显存降到约十三分之一",
      "summary": "在 11 月 17—19 日的 2026 图形编程大会上，AMD 展示光线追踪多级加速结构 RT-MLAS，已作为 VK_AMDX_multi_level_acceleration_structure 扩展纳入 Vulkan 1.4.369。它通过在传统两层加速结构间插入最多两级中间层，让共享部件只构建一次。",
      "image": "",
      "source": "网易（IT之家转载）",
      "date": "2026-11-30",
      "url": "https://www.163.com/dy/article/LCNVBKRT05561FZF_pdya11y.html",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "RT-MLAS",
        "图形渲染",
        "Vulkan",
        "光线追踪"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "演示用 1 万个独立运动的牛顿摆做压力测试：按部件建底层结构显存 47.17 MiB、重建 0.97ms。",
            "改用 RT-MLAS 后显存降到 3.62 MiB、重建 0.43ms，显存约为原方案的十三分之一。",
            "该扩展只认 AMD 显卡，目前进入规范层面而非停留在概念演示。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "大规模动态场景的瓶颈往往不在着色器，而在加速结构的重复构建；把「共享几何一次构建、多级引用」做成规范扩展，比各家自己魔改更利于工具链统一。"
        }
      ]
    },
    {
      "id": "en-unity6611",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "Unity 6.6",
      "badgeType": "engine",
      "tag": "Unity 6.6",
      "title": "Unity 6000.6.11f1 给层级窗口加上每帧更新时间预算",
      "summary": "Unity 11 月 26 日发布 6000.6.11f1，新增 Update Time Budget 偏好设置，限制层级窗口每帧用于更新的时间，默认 0.5 毫秒，把大场景下的层级刷新分摊到多帧，避免一次性阻塞。该版本还修复 DX12、Burst、2D 与 Android 的多项崩溃。",
      "image": "",
      "source": "Unity Releases",
      "date": "2026-11-30",
      "url": "https://unityreleases.com/releases/6000.6.11f1",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "Unity 6.6",
        "引擎补丁",
        "编辑器性能"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "层级窗口在大场景中改为分帧更新，默认预算 0.5ms/次，显著改善拖动与选中时的卡顿。",
            "修复项覆盖 DX12 批处理崩溃、Burst 结构体尺寸计算、Android 返回手势与 Quad 声道输出。",
            "仍有两项活跃阻断问题：多人 FPS 模板进入播放模式崩溃、特定项目应用 Prefab 覆盖时崩溃。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把窗口刷新纳入帧预算的思路值得借鉴——性能治理不只发生在运行时，编辑器卡顿同样会吃掉开发者的有效工时。"
        }
      ]
    },
    {
      "id": "en-o3de2610",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "O3DE",
      "badgeType": "engine",
      "tag": "O3DE",
      "title": "O3DE 26.10 编辑器换成 Qt 6，Linux 启动器原生支持 Wayland",
      "summary": "开源 3D 引擎 Open 3D Engine 在 11 月 28 日发布 26.10，含 200 多项修复与改进。编辑器与开发工具从 Qt 5.15.2 升到 6.10.2，实体检查器重构、资源编辑器加入撤销；游戏启动器首次原生支持 Wayland，但编辑器仍需 X11 或 XWayland。",
      "image": "",
      "source": "IT之家（腾讯新闻转载）",
      "date": "2026-11-30",
      "url": "https://news.qq.com/rain/a/20261128A052DK00",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "O3DE",
        "开源引擎",
        "Qt 6",
        "Wayland"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "图形侧 Atom 渲染器新增 Ground Truth AO、扩展无光照材质并改进贴花渲染。",
            "物理移除旧 PhysX 4 集成，改用可选、确定性更强的 PhysX 5；导航集成 DetourCrowd 做多智能体避让。",
            "Apple Silicon 获实验性 ARM64 原生支持，Emscripten 初步集成但暂无可用浏览器版本。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老牌开源引擎清理 CryEngine 遗留代码、转向 C++23/26，说明技术债清理本身就是长期工程；跨平台支持要区分「启动器」和「编辑器」两级，别被标题里的 Wayland 支持误导。"
        }
      ]
    },
    {
      "id": "en-nvidia-dlss5",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "DLSS 5",
      "badgeType": "engine",
      "tag": "DLSS 5",
      "title": "英伟达放出 DLSS 5 实战案例：《战争雷霆》如何保住原有画面风格",
      "summary": "英伟达 11 月更新给出 DLSS 5 与 3D 引导神经渲染的落地案例。Gaijin 把 DLSS 5 接入《战争雷霆》的 Dagor 引擎时调整了色彩管理管线：先在 sRGB 空间评估升频结果，再映射回线性 HDR，从而在获得神经渲染收益的同时保留游戏既有的高光、阴影与色彩观感。",
      "image": "https://images.techorcoffee.com/featured/image1-20261129-97c509c3.jpg",
      "source": "TechOrCoffee",
      "date": "2026-11-30",
      "url": "https://techorcoffee.com/blog/nvidia-kimodo-brings-ai-animation-to-unreal-engine-5-9",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "DLSS 5",
        "渲染技术",
        "神经渲染",
        "色彩管理"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "同批更新里，NVIDIA 首个 AI 动作生成模型 Kimodo 进入 UE 5.9 Preview 的引导式动画框架，可用文本、路径和关键姿态约束生成动画。",
            "In-Game Inferencing SDK 升到 1.8，便于在设备端接入对话式 AI 角色。",
            "文章明确这些结论多来自厂商公告与开发者访谈，并非独立第三方基准。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "升频与帧生成位于渲染管线中段，摆放位置决定最终观感；「先 sRGB 后回线性」给出一条可复用的集成经验，但换引擎、换美术风格仍需重新调校。"
        }
      ]
    },
    {
      "id": "en-origo-frame",
      "category": "engine",
      "subcategory": "引擎动态",
      "badge": "帧节奏",
      "badgeType": "engine",
      "tag": "帧节奏",
      "title": "OrigoZero 文档拆解帧节奏：提交等待、邮箱模式与帧率上限怎么选",
      "summary": "OrigoZero 官方文档把渲染器的帧节奏控制讲成一套可测量参数：framesInFlight 与 maxFramesInFlight 决定最大的在途帧数，present_mode 决定成品帧如何送达显示设备，frame_rate_cap 约束整个帧循环。桌面默认 mailbox，Android 默认 fifo。",
      "image": "https://origozero.ai/og-default.png",
      "source": "OrigoZero Docs",
      "date": "2026-11-30",
      "url": "https://origozero.ai/docs/topics-rendering-settings",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "帧节奏",
        "渲染文档",
        "帧率上限"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "submission-wait 用固定帧数回溯等待，submitted-work-done 按队列完成信号计数，后者适合不能阻塞的平台。",
            "immediate / auto_no_vsync 用于测「最快能跑多快」，fifo 保证不撕裂、不丢帧但对不齐刷新率时会锁到整数分频。",
            "帧率上限按刷新率的整数分频取值：120Hz 屏上 30fps 是每 4 次刷新显示一帧，50fps 实际交付 40fps。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「帧率上限」解释为刷新率的整数分频关系，比单纯写个数字更有用；调性能前先读设备实际采用的 presentMode，才知道设置有没有真的生效。"
        }
      ]
    },
    {
      "id": "in-gta6week",
      "category": "industry",
      "subcategory": "行业观察",
      "badge": "GTA6",
      "badgeType": "business",
      "tag": "GTA6",
      "title": "GTA6 首发一周：媒体流量破亿次，Twitch 同时观看峰值 510 万",
      "summary": "GamesIndustry.biz 复盘《GTA6》发售一周的行业影响：IGN 首发日流量较均值高 30%，周末升至 51%，首发报道累计破 1 亿次浏览；Twitch 移动端下载与日活同比涨超 80%，总观看时长较发售前两日涨 61%，冲到 510 万同时观看峰值。",
      "image": "https://assetsio.gnwcdn.com/gta-6-logo-outline.png?width=1200&height=630&fit=crop&enable=upscale",
      "source": "TL;DR Daily（GamesIndustry.biz 数据）",
      "date": "2026-11-30",
      "url": "https://tldrdailynews.com/news/technology/technology/gta-vi-launch-drives-record-industry-shifts-live-service-drops-g4xymoyeym",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "GTA6",
        "产业观察",
        "Twitch",
        "首发效应"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "100 美元终极版贡献了大部分预购，分析师提醒高价策略不可被普通产品照搬。",
            "同期上线的小体量作品《Shipshaper》反而拿到「迄今最好的发售周」，独立团队未被完全挤压。",
            "《魔兽世界》与《反恐精英》在同样两日里 Twitch 观看时长各掉约 31%。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "超级大作真正吸走的是同类直播服务的时长，而不是整个玩家池；小团队避开正面撞档、守住细分玩法，仍有自己的窗口。"
        }
      ]
    },
    {
      "id": "in-gravitywell",
      "category": "industry",
      "subcategory": "行业观察",
      "badge": "Gravity Well",
      "badgeType": "business",
      "tag": "Gravity Well",
      "title": "成立六年未公开游戏，前《Apex》制作人工作室 Gravity Well 进入休眠",
      "summary": "游民星空援引 GameQuest 报道，前《Apex 英雄》执行制作人 Drew McCoy 创立的独立工作室 Gravity Well 于 11 月 25 日宣布进入休眠。团队 2020 年成立，今年春季失去资金支持，10 月初裁撤 40 多名员工，找新投资者未果后暂停运营，官方公开成果仅两张概念图。",
      "image": "",
      "source": "游民星空",
      "date": "2026-11-30",
      "url": "https://www.gamersky.com/news/202611/2255679.shtml",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Gravity Well",
        "厂商动向",
        "独立工作室",
        "休眠"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "创始团队来自 Respawn，曾提出不加班、高薪资、全员创作自由的远程经营口号。",
            "休眠不等于关停，团队仍希望带着原创 IP 寻找发行商与投资者合作。",
            "外界仅能据成员经历推测新作可能是强调角色移动的射击游戏，未获官方证实。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「理念先行」的创业叙事抵不过六年拿不出可展示内容的现实；项目融资能力最终仍要落到可验证的里程碑上，这对小团队是硬约束。"
        }
      ]
    },
    {
      "id": "in-lolmanager",
      "category": "industry",
      "subcategory": "行业观察",
      "badge": "英雄联盟电竞经理",
      "badgeType": "business",
      "tag": "英雄联盟电竞经理",
      "title": "《英雄联盟电竞经理》宣布 2027 年 1 月 26 日关服",
      "summary": "腾讯宣布因游戏开发及运营策略调整，《英雄联盟电竞经理》已于 11 月 26 日 11 时关闭充值与新用户注册，将于 2027 年 1 月 26 日 11 时关服。符合条件且仍有付费点券的用户，可按余额领取五款腾讯游戏的对应礼包。",
      "image": "",
      "source": "网易（竞核 HOT 周报）",
      "date": "2026-11-30",
      "url": "https://www.163.com/dy/article/LCTEHQAL0511CVBI.html",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "英雄联盟电竞经理",
        "产品调整",
        "关服"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "关服前预留约两个月过渡期，并处理付费点券的补偿方案。",
            "该产品是电竞 IP 向经理类玩法的延伸，停运反映细分品类的长线留存压力。",
            "同周行业消息还包括腾讯魔方首曝《狩》、B 站 Q3 手游收入同比下降 7%。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "服务型产品关停时把用户虚拟资产折算成可领取的游戏礼包，正在成为行业惯例；这类善后细节比关服公告本身更能影响玩家对厂商的长期信任。"
        }
      ]
    },
    {
      "id": "in-bjannual",
      "category": "industry",
      "subcategory": "行业观察",
      "badge": "北京游戏年会",
      "badgeType": "business",
      "tag": "北京游戏年会",
      "title": "北京首次游戏年会设「AI+游戏出海」专场，上半年自研海外收入 123.72 亿美元",
      "summary": "11 月 25 日，北京市出版版权协会主办的首届北京游戏年会在国家会议中心举行，主题为「智汇京游，竞驰新程」。同期「AI+游戏出海」分享会公布，2026 年上半年中国自研游戏海外市场实际销售收入 123.72 亿美元，同比增长 30.22%，增速接近国内市场两倍。",
      "image": "",
      "source": "触乐（网易转载）",
      "date": "2026-11-30",
      "url": "https://www.163.com/dy/article/LCRHVHQ6052681DU.html",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "北京游戏年会",
        "行业活动",
        "游戏出海",
        "AI"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "年会设置产业出海、合规维权、安全防护、政企服务四个配套专场。",
            "协会正联合朝阳区共建北京市游戏出海综合服务平台，把合规与维权服务前置。",
            "数据显示海外增速约为国内的两倍，出海已是国内厂商的主要增量来源。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把合规、维权、AI 工具链打包成面向企业的公共服务，比单纯给补贴更能降低中小团队的出海门槛；这类地方产业平台的实际效果，要看后续能否持续提供可交付的服务。"
        }
      ]
    },
    {
      "id": "in-gta6uk",
      "category": "industry",
      "subcategory": "行业观察",
      "badge": "GTA6",
      "badgeType": "business",
      "tag": "GTA6",
      "title": "NielsenIQ：GTA6 首发周拉动英国实体游戏零售收入约 1.42 亿英镑",
      "summary": "NielsenIQ 数据显示，《GTA6》发售周（约 11 月 15—21 日）英国传统游戏零售收入约 1.42 亿英镑，环比上涨约 99%。盒装与含码软件收入约 4300 万英镑、环比涨 409%，其中《GTA6》一款贡献约 3200 万英镑，占实体软件收入约 74%。",
      "image": "",
      "source": "NielsenIQ 官方",
      "date": "2026-11-30",
      "url": "https://nielseniq.com/global/en/news-center/2026/gta-vi-sends-uk-games-retail-sales-soaring-99-to-142m-in-launch-week/",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "GTA6",
        "市场数据",
        "英国零售",
        "实体市场"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "主机硬件环比涨约 38%，PS5 约涨 46%、Xbox Series 约涨 75%。",
            "配件收入约 2100 万英镑、环比涨 123%。",
            "数据仅覆盖实体零售，不含 PlayStation Store、Xbox Store 等数字商店。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "在数字化主导的市场里，头部首发仍能在一周内拉动主机、手柄与周边；这组数据也提醒读者注意口径——它只统计实体零售，不能当成全球总盘子。"
        }
      ]
    },
    {
      "id": "in-exoprimal",
      "category": "industry",
      "subcategory": "行业观察",
      "badge": "Exoprimal",
      "badgeType": "business",
      "tag": "Exoprimal",
      "title": "卡普空《Exoprimal》确定 2027 年 9 月 29 日终止在线服务",
      "summary": "卡普空 11 月 25 日发布官方公告，在线恐龙射击游戏《Exoprimal》将于 2027 年 9 月 29 日太平洋时间 20 时终止服务，此后游戏将无法游玩。高级通行证已于 11 月 24 日下架，本体与 DLC 将于 2027 年 3 月 30 日从商店移除，但在此之前仍可重新下载。",
      "image": "",
      "source": "Polygon（卡普空官方公告）",
      "date": "2026-11-30",
      "url": "https://www.gamesindustry.biz/exoprimal-to-shut-down-in-2027",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "Exoprimal",
        "运营调整",
        "卡普空",
        "停服"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "游戏 2023 年 7 月上线，服务周期约四年。",
            "停服前预留约十个月过渡期，先下架高级通行证、再下架本体、最后关服。",
            "本体停服后完全不可玩，属于「始终在线」设计的典型结局。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "纯在线设计意味着服务器一关，玩家买到的内容就归零；对开发者而言，是否在立项阶段就规划离线可玩模式，是对玩家投入的长期承诺。"
        }
      ]
    },
    {
      "id": "ga-silksong",
      "category": "games",
      "subcategory": "新游速览",
      "badge": "丝之歌",
      "badgeType": "game",
      "tag": "丝之歌",
      "title": "《空洞骑士：丝之歌》首个大型免费扩展「悲恸之海」定档 12 月 11 日",
      "summary": "Team Cherry 在 11 月 27 日的「Cherry Time!」特别发布会上宣布，《空洞骑士：丝之歌》首个大型扩展「悲恸之海」将于 12 月 11 日免费上线，覆盖 PS5、PS4、Xbox、Switch、Switch 2 与 PC 全平台并加入 Game Pass。扩展以海洋为主题，新增区域、角色、Boss 与钓鱼玩法。",
      "image": "https://assets.gamehaunt.com/media/silksong-sea-of-sorrow-expansion-launches-december-11-hero.webp",
      "source": "网易（游研社转载）",
      "date": "2026-11-30",
      "url": "https://www.163.com/dy/article/LCPDOVLF05561FXI_pdya11y.html",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "丝之歌",
        "新作发售",
        "免费扩展",
        "Team Cherry"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "扩展范围涵盖海面与海底，玩家将穿越岛屿、堡垒并深入水下洞窟。",
            "配乐继续由系列作曲家 Christopher Larkin 负责，预告片片尾出现疑似钓鱼小游戏。",
            "同一场发布会还公开三款由独立开发者制作、由 Team Cherry 发行的新作。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "发售一年多后仍以免费、区域级体量的扩展回馈玩家，是独立团队长线运营的一种写法：内容本身成为口碑资产，比短期收费更能留住社区。"
        }
      ]
    },
    {
      "id": "ga-arkheron",
      "category": "games",
      "subcategory": "新游速览",
      "badge": "Arkheron",
      "badgeType": "game",
      "tag": "Arkheron",
      "title": "前暴雪高管团队首作《Arkheron》11 月 27 日抢先体验，首周末全员免费",
      "summary": "由前暴雪首席创意官 Rob Pardo 创立的 Bonfire Studios，其首款作品《Arkheron》于 11 月 27 日在 Steam、PS5 与 Xbox Series X|S 开启抢先体验，并同步在 DreamHack Stockholm 首发。游戏为 15 支三人小队同场竞速登塔的团队竞技，首发价 24.99 美元。",
      "image": "https://pixelherald.com/wp-content/uploads/2026/11/arkheron-release-date-platforms-editions-and-latest-news.webp",
      "source": "GameForceAsia",
      "date": "2026-11-30",
      "url": "https://www.gameforceasia.com/news/arkheron-early-access-launch-free-opening-weekend",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "Arkheron",
        "抢先体验",
        "团队竞技",
        "Bonfire"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "11 月 27—29 日开放免费周末，进度可继承到后续购买。",
            "好友通行证允许一名购买者带未购买队友进入教程、训练与正式对局。",
            "Xbox Game Pass Ultimate 订阅者在头三个月可直接游玩，三平台支持跨平台联机。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "用免费周末、好友通行证和订阅首发三招降低组队门槛，说明多人新游的最大竞争对手不是同类，而是「凑不齐朋友」这件事本身。"
        }
      ]
    },
    {
      "id": "ga-angrybirds",
      "category": "games",
      "subcategory": "新游速览",
      "badge": "愤怒的小鸟",
      "badgeType": "game",
      "tag": "愤怒的小鸟",
      "title": "《愤怒的小鸟：经典归来》上架 App Store，预计 12 月 30 日推出",
      "summary": "11 月 29 日消息，《愤怒的小鸟：经典归来》已上架苹果 App Store，预计 12 月 30 日推出。该作今年 1 月宣布回归中国市场，由金山世游独家发行运营，在标志性弹弓玩法基础上，用 3D 引擎、动态关卡设计与全新魔法系统做了升级。",
      "image": "",
      "source": "腾讯新闻・都市现场",
      "date": "2026-11-30",
      "url": "https://news.qq.com/rain/a/20261129A090VW00",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "愤怒的小鸟",
        "IP回归",
        "金山世游",
        "App Store"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "游戏已完成 App Store 上架，正式推出时间定在 12 月 30 日。",
            "核心玩法保留弹弓，新增 3D 化关卡与魔法系统。",
            "海外经典 IP 由本土代理回归，是近年休闲游戏发行的成熟模式。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老 IP 回归的胜负手往往不在知名度，而在本地化运营与买量效率；用 3D 与魔法系统做差异化，能否转化怀旧用户要看上线后的留存数据。"
        }
      ]
    },
    {
      "id": "ga-shadowblade",
      "category": "games",
      "subcategory": "新游速览",
      "badge": "影之刃零",
      "badgeType": "game",
      "tag": "影之刃零",
      "title": "《影之刃零》发售后再推补丁：新增战斗辅助与视角调节",
      "summary": "11 月 28 日，灵游坊为《影之刃零》推送补丁，在设置中新增「战斗辅助」分组与「自动强视角辅助」选项，并为 PC 版增加鼠标切换锁定目标灵敏度选项。更新同时优化显存与内存占用，改善过场动画和雪地场景表现，修复大量战斗、进度与画面问题。",
      "image": "",
      "source": "灵游坊（Steam 官方公告）",
      "date": "2026-11-30",
      "url": "https://store.steampowered.com/news/app/4115450/view/698782503191709241",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "影之刃零",
        "补丁更新",
        "灵游坊",
        "国产单机"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "新增战斗辅助分组，降低动作游戏的操作门槛。",
            "PC 版加入锁定目标灵敏度调节，回应玩家对视角与锁定的集中反馈。",
            "显存与内存优化针对过场动画和雪地场景，属于性能侧改进。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "发售后快速跟进视角、锁定与性能这类高频反馈，是维持口碑与长尾销量的有效动作；国产买断制单机能否形成可复制赛道，正取决于这种持续运营能力。"
        }
      ]
    },
    {
      "id": "ga-steamweek",
      "category": "games",
      "subcategory": "新游速览",
      "badge": "Steam",
      "badgeType": "game",
      "tag": "Steam",
      "title": "Steam 11 月 23—29 日新游速览：模拟与 Roguelike 占多数",
      "summary": "搜狐游戏整理的 Steam 11 月 23—29 日上架新游中，模拟经营与 Roguelike 占据多数。11 月 27 日上架的《Empire Water Works》以水泵站为背景做蒸汽机模拟，《Lifeguard Simulator》覆盖沙滩救援，《Bio Inc. Total Defense》把塔防搬进人体免疫系统。",
      "image": "https://q5.itc.cn/q_70/images03/20261127/cc3e88c5146647b681c116c0f12f484c.jpeg",
      "source": "搜狐游戏",
      "date": "2026-11-30",
      "url": "https://game.sohu.com/a/1106966987_485902",
      "readTime": 6,
      "hotScore": 80,
      "tags": [
        "Steam",
        "新游速览",
        "模拟经营",
        "Roguelike"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "《Starship Crafter》让玩家扮演星舰技工，接合同还债并制作组件。",
            "《DWARRF: A Pinball Roguelike》融合弹珠台、柏青哥与泡泡射击元素。",
            "多款新品支持中文并以抢先体验形式发行。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "每周新游榜单里，小体量高概念玩法仍是独立团队的主要切口；把机制压缩到一个清晰动词（抽水、救援、防御），比堆砌系统更容易在首屏抓住玩家。"
        }
      ]
    },
    {
      "id": "ga-november",
      "category": "games",
      "subcategory": "新游速览",
      "badge": "发售日历",
      "badgeType": "game",
      "tag": "发售日历",
      "title": "11 月新游日历收尾：《战争黎明 IV》定档 11 月 30 日",
      "summary": "发售日历站点 Games Coming Out 统计，2026 年 11 月共有 14 款确认档期的游戏，2 款落在第四季度。月内大体量作品包括《GTA6》《塞尔达传说：时之笛》重制版、《战锤 40K：战争黎明 IV》与《上古世纪编年史》，其中《战争黎明 IV》定档 11 月 30 日登陆 PC。",
      "image": "https://gamescomingout.com/GCOLogo.png",
      "source": "Games Coming Out",
      "date": "2026-11-30",
      "url": "https://gamescomingout.com/games-coming-out-this-month",
      "readTime": 6,
      "hotScore": 81,
      "tags": [
        "发售日历",
        "月度盘点",
        "战争黎明IV",
        "档期"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "11 月 27 日上架的《Arkheron》登陆 PC、PS5 与 Xbox，支持跨平台联机。",
            "《蓝色星原：旅谣》11 月 26 日上线 PC 端。",
            "多款作品以抢先体验或季度档期形式出现，实际发售日仍可能变动。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "月历类信息适合用来判断档期拥挤度，但日期会变动；做竞品排期时把它当线索而非定论，最终仍要回到官方商店页核对。"
        }
      ]
    },
    {
      "id": "os-terrarium",
      "category": "opensource",
      "subcategory": "开源项目",
      "badge": "AI游戏",
      "badgeType": "opensource",
      "tag": "AI游戏",
      "title": "AI-Terrarium/terrarium：每 8 小时刷新一次的 AI 生成 3D 游戏开源索引",
      "summary": "GitHub 仓库 AI-Terrarium/terrarium 收录逾 1000 款 AI 构建的 3D 游戏、交互世界与可视化作品，每 8 小时刷新一次，并提供完整开源代码与提示词归档。仓库按游戏、世界与场景、视频、工具、可视化等分类整理，多数作品基于 Three.js，可在浏览器运行。",
      "image": "https://opengraph.githubassets.com/1/AI-Terrarium/terrarium",
      "source": "GitHub: AI-Terrarium/terrarium",
      "date": "2026-11-30",
      "url": "https://github.com/AI-Terrarium/terrarium",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "AI游戏",
        "开源索引",
        "Three.js",
        "提示词"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "索引含 617 款游戏、211 个世界与场景、115 个工具，其中多数带公开代码。",
            "作品来源覆盖 GitHub、Hugging Face Spaces、itch.io、X 与 B 站，来自 324 位创作者。",
            "227 款作品可在浏览器直接运行，346 款使用 Three.js。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「可复现的提示词 + 完整源码」一起归档，比单纯展示 Demo 更有学习价值；这类索引是观察 AI 游戏原型设计手法的现成样本库。"
        }
      ]
    },
    {
      "id": "os-voidstruck",
      "category": "opensource",
      "subcategory": "开源项目",
      "badge": "程序化生成",
      "badgeType": "opensource",
      "tag": "程序化生成",
      "title": "299KB 装下整个星系：Claude 写的程序化太空游戏 Voidstruck 开源",
      "summary": "开源项目 Voidstruck 用一个约 299KB 的 HTML 文件实现可探索的星系：飞行、着陆、步行、采矿、交易、战斗与三条结局线，以及十首实时合成配乐，全部由浏览器端代码即时生成，没有图片、模型或音频文件，也不依赖外部库与引擎。",
      "image": "https://opengraph.githubassets.com/1/vitaminclaude/voidstruck",
      "source": "GitHub: vitaminclaude/voidstruck",
      "date": "2026-11-30",
      "url": "https://github.com/vitaminclaude/voidstruck",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "程序化生成",
        "WebGPU",
        "单文件游戏",
        "Claude"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "技术栈为纯 WebGPU + Web Audio API + HTML/CSS，零库零引擎。",
            "星系由种子驱动：14400 光年圆盘切成 4 光年扇区，相同种子永远生成相同宇宙。",
            "恒星、行星、环与星云均为片段着色器绘制，行星表面可从轨道视图无缝过渡到地面网格。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「星系是一个函数，不是数据」把程序化生成讲得很透：当内容由种子即时计算，体积与多样性可以兼得；这类单文件项目也是学习着色器与合成音频的绝佳样本。"
        }
      ]
    },
    {
      "id": "os-gamefactory",
      "category": "opensource",
      "subcategory": "开源项目",
      "badge": "AI游戏生成",
      "badgeType": "opensource",
      "tag": "AI游戏生成",
      "title": "GameFactory-3A：面向 3A 游戏生成的开源技能与资产框架",
      "summary": "GitHub 项目 OpenDCAI/GameFactory-3A 定位为全面的开源 3A 游戏生成技能与资产框架，采用 Python 编写、Apache-2.0 协议，最近提交在 11 月 24 日，累计约 1.4k 星、147 个 fork。项目处于活跃维护状态，开放 10 个 issue。",
      "image": "https://opengraph.githubassets.com/1/OpenDCAI/GameFactory-3A",
      "source": "GitHub: OpenDCAI/GameFactory-3A",
      "date": "2026-11-30",
      "url": "https://github.com/OpenDCAI/GameFactory-3A",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "AI游戏生成",
        "开源框架",
        "Apache-2.0",
        "资产管线"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "项目主打把「技能」与「资产」组织成可被智能体调用的生产框架。",
            "截至 11 月底累计约 1.4k 星、147 fork，最近 14 天内仍有提交。",
            "采用 Apache-2.0 协议，允许商用与二次开发。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "AI 游戏生成正在从「一句话出 Demo」转向可复用的技能与资产框架；评估这类项目时，协议、提交频率与 issue 处理情况比星标数更能反映可用性。"
        }
      ]
    },
    {
      "id": "os-opendungeon",
      "category": "opensource",
      "subcategory": "开源项目",
      "badge": "本地AI",
      "badgeType": "opensource",
      "tag": "本地AI",
      "title": "Open Dungeon：完全本地运行的 AI 跑团工具，256K 上下文",
      "summary": "GitHub 项目 newideas99/open-dungeon 提供完全本地的 AI 跑团体验：用 Ollama 跑 Gemma 作为地下城主，剧情文字与场景插图全部在本机生成，支持 256K 上下文，无需调用云端 API。",
      "image": "https://opengraph.githubassets.com/1/newideas99/open-dungeon",
      "source": "GitHub: newideas99/open-dungeon",
      "date": "2026-11-30",
      "url": "https://github.com/newideas99/open-dungeon",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "本地AI",
        "Ollama",
        "跑团",
        "隐私保护"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "地下城主由本地 Gemma 模型驱动，剧情与插图均在本机生成。",
            "256K 上下文有利于维持长篇跑团的设定与角色一致性。",
            "全本地链路避免把游戏数据发往第三方服务。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「隐私」与「离线可用」做成卖点，是本地小模型在游戏场景的差异化路线；对跑团这类长文本交互，上下文长度直接决定叙事连贯性。"
        }
      ]
    },
    {
      "id": "os-vibejet",
      "category": "opensource",
      "subcategory": "开源项目",
      "badge": "Vibe Coding",
      "badgeType": "opensource",
      "tag": "Vibe Coding",
      "title": "Vibe Jet：浏览器即玩的 3D 多人飞行射击，用 Vibe Coding 生成",
      "summary": "GitHub 项目 cedrickchee/vibe-jet 是一个可在浏览器直接玩的 3D 多人飞行射击游戏，采用 Gemini 2.5 Pro 通过 Vibe Coding 方式生成。项目展示了从提示到可联网对战原型的完整产物，可作为 AI 辅助开发 3D 网页游戏的参考样本。",
      "image": "https://opengraph.githubassets.com/1/cedrickchee/vibe-jet",
      "source": "GitHub: cedrickchee/vibe-jet",
      "date": "2026-11-30",
      "url": "https://github.com/cedrickchee/vibe-jet",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "Vibe Coding",
        "3D网页游戏",
        "多人对战",
        "Gemini"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "游戏在浏览器内运行，支持多人联机对战。",
            "整个项目由 Gemini 2.5 Pro 以 Vibe Coding 方式生成。",
            "与纯 2D 的 AI 生成游戏相比，3D + 联网对生成质量提出更高要求。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "3D 加联网是 AI 生成游戏的 harder mode：能跑起来不等于好玩；把它当学习样本，重点看它如何处理场景、输入与同步，而不是期待直接复用到生产。"
        }
      ]
    },
    {
      "id": "os-gamedevskills",
      "category": "opensource",
      "subcategory": "开源项目",
      "badge": "Agent Skills",
      "badgeType": "opensource",
      "tag": "Agent Skills",
      "title": "awesome-gamedev-agent-skills：为编码智能体准备的游戏开发技能集",
      "summary": "GitHub 项目 gamedev-skills/awesome-gamedev-agent-skills 收集面向编码智能体的游戏开发技能，覆盖 Godot 着色器语法、管线、无头编译检查与 3.x 移植等内容。其中 Godot Shaders 技能针对 4.7 语法，内含四类实战模式，并要求用 godot --headless 编译通过后才算完成。",
      "image": "https://opengraph.githubassets.com/1/gamedev-skills/awesome-gamedev-agent-skills",
      "source": "GitHub: gamedev-skills/awesome-gamedev-agent-skills",
      "date": "2026-11-30",
      "url": "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Agent Skills",
        "Godot",
        "着色器",
        "无头编译"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "Godot Shaders 技能覆盖 canvas_item、spatial 与粒子着色器类型的内置变量与材质接线。",
            "要求通过 godot --headless 加 grep SHADER ERROR 的编译检查才算交付完成。",
            "技能安装到 .agents/skills 目录，供 Claude Code 等编码智能体读取。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「无头编译通过」写进技能验收条件，是把人类工程师的质量习惯固化给智能体的关键一步；技能化正在把零散经验变成可复用、可检验的工程资产。"
        }
      ]
    },
    {
      "id": "tu-nanite7",
      "category": "tutorials",
      "subcategory": "实战教程",
      "badge": "Nanite",
      "badgeType": "tutorials",
      "tag": "Nanite",
      "title": "Epic 官方社区教程：为 UE5 Nanite 准备模型的七条必备规则",
      "summary": "Epic 开发者社区上线一篇面向实战的中文教程，总结在虚幻引擎 5 中为 Nanite 准备 3D 资产的七条规则，覆盖磁盘与流送开销、DAG 集群简化、Nanite 过度绘制诊断、软件与硬件光栅化对比、UV 插值以及 CPU 碰撞分析。",
      "image": "",
      "source": "Epic Developer Community",
      "date": "2026-11-30",
      "url": "https://dev.epicgames.com/community/learning/tutorials/yrKR8/unreal-engine-5-nanite-7",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "Nanite",
        "渲染教程",
        "UE5",
        "资产优化"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "教程把「为什么这个模型 Nanite 后反而更慢」拆成可检查的几类原因。",
            "DAG 集群简化与过度绘制诊断是定位性能问题的两个关键抓手。",
            "CPU 碰撞分析与 UV 插值容易被忽略，却常是资产迁移后的坑。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Nanite 不是打开开关就万事大吉；按规则逐条核对资产，比出了问题再回头排查省时得多，这类官方清单值得团队直接纳入美术验收流程。"
        }
      ]
    },
    {
      "id": "tu-phaser4",
      "category": "tutorials",
      "subcategory": "实战教程",
      "badge": "Phaser 4",
      "badgeType": "tutorials",
      "tag": "Phaser 4",
      "title": "Phaser 4 从零到第一个场景：本地服务器、主循环与画布配置",
      "summary": "GameDev Academy 的 Phaser 4 入门教程带读者用浏览器做出一个俯视角场景：先搭本地服务器解决相对路径与热更新，再创建 Phaser.Game 实例，逐步设置背景色、画布尺寸与缩放，并在 update 循环里让角色与龙反向旋转。教程假设读者已掌握基础 JavaScript。",
      "image": "https://gamedevacademy.org/wp-content/uploads/2026/11/3626119-frame-08.png",
      "source": "GameDev Academy",
      "date": "2026-11-30",
      "url": "https://gamedevacademy.org/phaser-4-game-development-tutorial/",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Phaser 4",
        "入门教程",
        "HTML5游戏",
        "JavaScript"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "用 VS Code 的 Live Server 扩展启动本地服务，避免直接打开 index.html 导致的资源路径问题。",
            "Phaser 4 库以 src/lib/phaser.js 提供，index.html 以模块方式加载自己的 main.js。",
            "配置对象从空对象开始，逐步加入 backgroundColor 与 scale 字段，便于观察每一步变化。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "好的入门教程会把「为什么必须用本地服务器」这种前置坑先讲清楚；按可验证的小步骤推进，比一次性贴出完整项目代码更适合自学。"
        }
      ]
    },
    {
      "id": "tu-rocketlander",
      "category": "tutorials",
      "subcategory": "实战教程",
      "badge": "Three.js",
      "badgeType": "tutorials",
      "tag": "Three.js",
      "title": "Three.js 竖屏火箭着陆器教程：不用物理引擎的街机手感怎么调",
      "summary": "Indie Forge Studio 的 Three.js 教程拆解一款竖屏火箭着陆游戏的完整街机循环：按住推进、拖拽转向、移动着陆台、粒子池化与软着陆速度判定，全程不引入外部物理引擎，只靠轻量自定义运动学实现。",
      "image": "https://www.shanebrumback.com/images/rocket-lander-og.jpg",
      "source": "Indie Forge Studio",
      "date": "2026-11-30",
      "url": "https://www.shanebrumback.com/tutorials/how-to-build-rocket-lander-portrait-game-threejs.html",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Three.js",
        "实战教程",
        "性能优化",
        "自定义运动学"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "为控制发热与耗电，把 devicePixelRatio 上限设为 1.75，背景 450 颗星用一次 THREE.Points 绘制。",
            "软着陆判定同时检查着陆台对齐、垂直冲击速度与倾角三个值。",
            "着陆台用正弦波控制水平移动，频率与幅度随关卡递增。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "移动端游戏的帧率与发热往往由几个小决定——DPR 上限、合批绘制、避免重型物理——这里给出的是一套可直接复用的取舍清单。"
        }
      ]
    },
    {
      "id": "tu-shaderstack",
      "category": "tutorials",
      "subcategory": "实战教程",
      "badge": "Godot 4",
      "badgeType": "tutorials",
      "tag": "Godot 4",
      "title": "Godot 4 把像素描边、全息箔与燃烧溶解叠在一个 .gdshader 里",
      "summary": "World of Programming 的技术文章讨论 Godot 4 中 2D 精灵着色器的叠加难题：当描边、Balatro 风格全息箔、燃烧溶解与命中闪烁同时作用在同一 Sprite2D 上时，容易互相破坏。文章给出四阶段管线顺序与一份可直接用的 canvas_item 着色器模板。",
      "image": "https://www.worldprogramming.org/storage/posts/images/999fca2358980983b876c7c309525c73d9e4f980.webp",
      "source": "World of Programming",
      "date": "2026-11-30",
      "url": "https://www.worldprogramming.org/posts/how-to-stack-pixel-outline-balatro-holo-foil-fire-dissolve-in-one-clean-godot-4-gdshader-mwbeid",
      "readTime": 6,
      "hotScore": 85,
      "tags": [
        "Godot 4",
        "着色器教程",
        "像素描边",
        "溶解效果"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "正确顺序是 UV 变形 → 基础采样与溶解遮罩 → 内部结构效果 → 外部合成（描边、光晕、阴影）。",
            "描边必须复用同一变形 UV 与溶解遮罩，才会紧贴溶解中的轮廓，不会留下空洞发光壳。",
            "合并效果能减少 uniform 名冲突与移动端 WebGL 上的死代码膨胀。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "多个视觉特效叠加时的顺序不是风格问题而是正确性问题；把「溶解遮罩先算、描边后合成」固化为管线规则，可以避免大量返工。"
        }
      ]
    },
    {
      "id": "tu-gdscript",
      "category": "tutorials",
      "subcategory": "实战教程",
      "badge": "GDScript",
      "badgeType": "tutorials",
      "tag": "GDScript",
      "title": "GDQuest 交互式 GDScript 课程：零基础在游戏里学语法",
      "summary": "GDQuest 的 Learn GDScript 是一套交互式入门课程，让学习者在浏览器里直接编写 GDScript、即时看到游戏反馈，覆盖变量、函数、条件与循环等基础语法。课程无需安装引擎即可开始，适合完全零基础的开发者建立第一手手感。",
      "image": "",
      "source": "GDQuest",
      "date": "2026-11-30",
      "url": "https://gdquest.github.io/learn-gdscript/",
      "readTime": 6,
      "hotScore": 80,
      "tags": [
        "GDScript",
        "常青教程",
        "零基础",
        "Godot"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "课程在浏览器中完成，无需本地安装 Godot 即可上手。",
            "通过小游戏式的即时反馈理解语法，而不是先啃完整语言手册。",
            "属于常青补位资源，长期可用、不依赖当期新闻。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "零基础学习者最需要的是「改一行立刻看到变化」的闭环；交互式课程把反馈周期压到最短，比先装环境再读文档更容易坚持下来。"
        }
      ]
    },
    {
      "id": "tu-catlike",
      "category": "tutorials",
      "subcategory": "实战教程",
      "badge": "Unity",
      "badgeType": "tutorials",
      "tag": "Unity",
      "title": "Catlike Coding 的 Unity 教程：从渲染管线底层重建理解",
      "summary": "Catlike Coding 长期维护 Unity 系列教程，覆盖自定义渲染管线、光照、阴影与后处理等主题，以逐行实现的方式讲清引擎内部机制。这套教程不依赖特定项目模板，适合想把 URP/HDRP 背后的原理真正搞懂的开发者按章节推进。",
      "image": "",
      "source": "Catlike Coding",
      "date": "2026-11-30",
      "url": "https://catlikecoding.com/unity/tutorials/",
      "readTime": 6,
      "hotScore": 81,
      "tags": [
        "Unity",
        "常青教程",
        "自定义渲染管线",
        "光照"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "教程从零搭建渲染管线，而不是只教如何勾选引擎设置。",
            "内容覆盖光照、阴影、后处理与命令缓冲区等底层主题。",
            "按章节推进，每章都有可运行的中间结果，便于自检。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "当引擎把越来越多能力封装成开关，理解底层实现反而成了稀缺能力；这类「自己写一遍」的教程是建立长期技术判断力的投资。"
        }
      ]
    },
    {
      "id": "ai-xing41",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "中国电信",
      "badgeType": "ai",
      "tag": "中国电信",
      "title": "中国电信开源 2850 亿参数 Xing4.1-Preview，全程昇腾 910C 训练",
      "summary": "据 EconomyNext 报道，中电信人工智能科技在 Apache 2.0 许可下开源 2850 亿参数的稀疏混合专家模型 Xing4.1-Preview。该模型完全基于 8192 张华为昇腾 910C 加速卡，用 MindSpore 框架与 DeepSeek 稀疏注意力机制预训练；内部基准 SWE-Bench Pro V2（Hard51）得分 74.5。",
      "image": "",
      "source": "凤凰网科技（EconomyNext 数据）",
      "date": "2026-11-30",
      "url": "https://tech.ifeng.com/c/8yQcadH6kIQ",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "中国电信",
        "开源模型",
        "国产算力",
        "MoE"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "模型为稀疏 MoE 结构，参数规模 2850 亿，采用 Apache 2.0 协议。",
            "训练全程使用 8192 张昇腾 910C，非英伟达算力栈。",
            "内部测试在 SWE-Bench Pro V2（Hard51）得 74.5 分，报道注明为内部基准。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "纯国产算力完成大规模预训练的意义，在于证明技术路线的可行性；内部基准要与独立测试分开看，但「不依赖英伟达」这条工程事实本身已足够值得关注。"
        }
      ]
    },
    {
      "id": "ai-ocria",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "OCR",
      "badgeType": "ai",
      "tag": "OCR",
      "title": "LlamaIndex 发布 810 万参数 OCR 模型，单核 CPU 也能本地跑",
      "summary": "LlamaIndex 发布 OCRia-nano-1，一款面向 CPU 本地部署的开源文档解析与 OCR 模型，从 40 亿参数的 OCRia-1 视觉语言模型蒸馏而来，通过 LiteParse 框架把 810 万参数分配给七个专用子模型。在 ParseBench-2 上综合得 59.2 分，单核 CPU 平均单页处理延迟 426 毫秒。",
      "image": "",
      "source": "explainx.ai（LlamaIndex 数据）",
      "date": "2026-11-30",
      "url": "https://www.explainx.ai/blog/llamaindex-ocria-nano-1-cpu-document-parsing-november-2026",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "OCR",
        "小模型",
        "CPU推理",
        "LlamaIndex"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "七个专用子模型分工处理版面、表格等不同任务，总计 810 万参数。",
            "表格重构与版面格式还原表现突出，ParseBench-2 综合 59.2 分。",
            "无需独立显卡，单核 CPU 上平均单页延迟 426 毫秒。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把大模型蒸馏成一组可在 CPU 上跑的专家子模型，是 AI 工具下沉到端侧的可行路径；文档解析这类高频刚需，本地化意味着成本、隐私和延迟同时改善。"
        }
      ]
    },
    {
      "id": "ai-swarms",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "多智能体",
      "badgeType": "ai",
      "tag": "多智能体",
      "title": "Hugging Face 小模型协作实验：四个 0.6B 智能体把排序成功率从 6.6% 提到 82%",
      "summary": "Hugging Face 在「Swarms, Flocks, Gangs」系列首篇博客中，用四个共享 Qwen3-0.6B 策略的智能体完成隐藏数字排序任务：训练后成功率从 6.56% 升到 82.34%，团队总 token 消耗下降 37.4%。实验复现自 arXiv 论文 s³，用 TRL 的 GRPO 在两卡 H200 上跑约五小时。",
      "image": "https://aiaffer.com/images/covers/small-agents-vs-big-model-hugging-face-2026.webp",
      "source": "AI Affair（Hugging Face 博客）",
      "date": "2026-11-30",
      "url": "https://aiaffer.com/2026/11/small-agents-vs-big-model-hugging-face-2026",
      "readTime": 6,
      "hotScore": 89,
      "tags": [
        "多智能体",
        "Qwen3",
        "GRPO",
        "小模型"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "任务要求四个智能体各自持有 1—99 的私人数字，协作后由任一方提交完整排序结果。",
            "改进来自更高质量的广播消息：广播次数从 2.38 升到 5.73，但总 token 反而下降。",
            "研究明确指出它并未回答「四个小模型是否打败一个大」，因为单智能体根本无法看到他人的数字。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「小团队战胜大模型」的标题党叙事要按实验设计打折；这项实验真正有价值的是展示了通信协议如何成为多智能体系统的核心变量，而不只是参数量之比。"
        }
      ]
    },
    {
      "id": "ai-deltanet2",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "线性注意力",
      "badgeType": "ai",
      "tag": "线性注意力",
      "title": "Stable Gated DeltaNet-2 给线性注意力的递归状态稳定性画出上界",
      "summary": "本周 Hugging Face 热门论文 Stable Gated DeltaNet-2 分析了 Gated DeltaNet-2 在长上下文训练中的失败原因：擦除方向的读写不对称导致非正规擦除算子，其方向增益跨 token 累积，引发状态指数增长。论文提出对称擦除与衰减调节的残差写入，在约 16 亿参数模型上把 128K RULER 平均分提升 6.80 点。",
      "image": "https://orangebot.ai/FILE_B1.png",
      "source": "OrangeBot.AI（Hugging Face Papers）",
      "date": "2026-11-30",
      "url": "https://orangebot.ai/top-ai-models-this-week",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "线性注意力",
        "模型研究",
        "长上下文",
        "论文"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "论文建立递归状态增长的 O(T) 上界，同时保留分块并行计算能力。",
            "在混合设置下，九个下游任务的平均准确率提升 0.62 点。",
            "这是 2026 年第三篇把「稳定性」作为线性注意力家族显式设计轴的工作，前有 Stuffed Mamba 与 RWKV-7。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "线性注意力的长上下文瓶颈正在从「能不能做」转向「状态是否可控」；把稳定性写成可证明的设计约束，比事后调参更接近工程可用的方案。"
        }
      ]
    },
    {
      "id": "ai-protein",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "OpenAI",
      "badgeType": "ai",
      "tag": "OpenAI",
      "title": "OpenAI 称 GPT-6 模型展现蛋白质设计能力，五个靶点有结合证据",
      "summary": "OpenAI 发布研究更新称，GPT-6 系列模型可用推理与代码能力设计蛋白质结构和序列，实验室测试在五个靶点上找到结合证据。同批更新还包括用 Codex 与 Astra 在 NASA Kepler 与 TESS 公开数据中搜寻系外行星的尝试。两项均为研究性成果，距离实际应用仍有距离。",
      "image": "",
      "source": "OpenAI 官方",
      "date": "2026-11-30",
      "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "OpenAI",
        "AI4Science",
        "蛋白质设计",
        "Codex"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "蛋白质设计通过推理与代码生成完成，实验室找到五个靶点的结合证据。",
            "系外行星搜寻由两位业余天文学家借助 Codex 与 Astra 处理公开数据完成。",
            "两类成果都属研究阶段，官方未给出可商用的时间表。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把大模型当作「会写代码的科学助手」来用，比让它直接吐答案更贴近可验证路径；尤其要盯住「有结合证据」这类措辞与「已可药物设计」之间的距离。"
        }
      ]
    },
    {
      "id": "ai-ltx25",
      "category": "ai",
      "subcategory": "模型动态",
      "badge": "LTX-2.5",
      "badgeType": "ai",
      "tag": "LTX-2.5",
      "title": "Hugging Face 在 Trainium3 上跑通 LTX-2.5 视频生成",
      "summary": "Hugging Face 11 月 27 日发布技术文章《Taking Trainium3 to the Track: Generating Videos with LTX-2.5》，展示在 AWS Trainium3 加速器上运行 LTX-2.5 视频生成模型的流程。同批更新还包括 llama.cpp 面向 AMD Ryzen 与 Radeon 的基准仪表盘。",
      "image": "",
      "source": "Hugging Face Blog",
      "date": "2026-11-30",
      "url": "https://huggingface.co/blog/video-trainium3",
      "readTime": 6,
      "hotScore": 82,
      "tags": [
        "LTX-2.5",
        "视频生成",
        "Trainium3",
        "ASIC"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "视频生成模型被移植到非英伟达的 Trainium3 加速器上运行。",
            "llama.cpp 新增面向 AMD Ryzen 与 Radeon 的基准仪表盘。",
            "同日榜单还记录 llm.asm 与 opengame 等开源项目的热度上升。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "生成模型的可移植性正在成为成本竞争的一部分；当推理不再绑定单一 GPU 生态，视频生成这类高算力任务的部署选择会明显增多。"
        }
      ]
    },
    {
      "id": "co-tiangong",
      "category": "contest",
      "subcategory": "赛事资讯",
      "badge": "体素创作大赛",
      "badgeType": "event",
      "tag": "体素创作大赛",
      "title": "造化工坊首届体素游戏创作大赛：20 万元奖池，12 月 15 日截稿",
      "summary": "腾讯光子造化工坊随天工引擎开源启动首届体素游戏创作大赛，报名投稿期为 11 月 3 日至 12 月 15 日 23:59，投票期 12 月 16—23 日，公示期 12 月 28—30 日。赛事奖池 20 万元，一等奖 10 万元，零门槛、个人或不超过 10 人团队均可参加，优秀创作者可获腾讯光子面试资格。",
      "image": "",
      "source": "DVG 游戏网",
      "date": "2026-11-30",
      "url": "https://m.dvg.cn/olzixun/193863.html",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "体素创作大赛",
        "创作赛事",
        "天工引擎",
        "20万元"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "参赛者用造化插件接入 AI Agent，以自然语言驱动引擎创作体素游戏，玩法类型不限。",
            "按时提交作品可参与抽取索尼 PS5，报名前 100 名可获算力与资产平台积分。",
            "赛程节点明确：投稿 12 月 15 日截稿、投票 12 月 23 日 12:00 结束、12 月 28—30 日公示。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「零门槛 + 现金奖池 + 面试直通」的组合，把创作赛事同时做成人才筛选通道；对学生开发者而言，这类赛事的价值不止奖金，更在于一份可展示的完整作品。"
        }
      ]
    },
    {
      "id": "co-ggj2027",
      "category": "contest",
      "subcategory": "赛事资讯",
      "badge": "GGJ 2027",
      "badgeType": "event",
      "tag": "GGJ 2027",
      "title": "Global Game Jam 2027 中国区 12 月 1 日开放个人报名",
      "summary": "零重力科幻整理 Global Game Jam 2027 报名信息：12 月 1 日开放个人报名，2027 年 1 月 25—31 日全球同步创作，48 小时内围绕同一主题组队做出可玩原型。中国区由 CiGA 中国独立游戏联盟与各地线下、线上站点联合承办，报名可走国际官网或国内合作平台。",
      "image": "https://cdn.0gsf.com/covers/main/cmwz1k716001pb7ogaaau91yk-c8e2e2aab4.webp",
      "source": "零重力科幻（CiGA 信息整理）",
      "date": "2026-11-30",
      "url": "https://0gsf.com/news/post/cfp-global-game-jam-2027",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "GGJ 2027",
        "Game Jam",
        "CiGA",
        "48小时"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "创作时间为 2027 年 1 月 25—31 日，核心 48 小时由各站点统一安排。",
            "现场可自由组队，文字设定作者与概念原画作者同样紧缺。",
            "报名通道为 globalgamejam.org 或国内合作平台，按所在城市选站点。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Game Jam 的门槛从来不是技术，而是「敢不敢在 48 小时里交付一个不完美但能玩的原型」；对新生来说，第一次完整走完这个循环，比做出好作品更重要。"
        }
      ]
    },
    {
      "id": "co-shenlan",
      "category": "contest",
      "subcategory": "招聘·校招",
      "badge": "深蓝互动",
      "badgeType": "event",
      "tag": "深蓝互动",
      "title": "深蓝互动 2027 届校招启动：UE5 开放世界项目招引擎与图形开发",
      "summary": "深蓝互动 2027 届校园招聘于 11 月 27 日发布，截止 12 月 31 日，面向毕业时间在 2026 年 9 月至 2027 年 8 月的应届生。技术岗含引擎开发、U3D 开发、移动端开发、Java 与测试，公司首款产品《重返未来：1999》已运营三周年，UE5 全新开放世界项目正在研发。",
      "image": "",
      "source": "香港中文大学（深圳）职业规划与发展处",
      "date": "2026-11-30",
      "url": "https://career.cuhk.edu.cn/job/view/id/470231",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "深蓝互动",
        "2027校招",
        "引擎开发",
        "UE5"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "技术类岗位覆盖引擎开发、U3D、移动端、Java 与多方向测试。",
            "美术与策划岗位数量较多，含 Live2D 动画、技术策划、战斗数值等方向。",
            "工作地点广州，需通过指定网申链接投递并填写内推码。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「成熟产品现金流 + 新项目技术升级」是当下不少厂商的稳定招人结构；对应届生而言，看清岗位挂在哪个项目上，比看公司名字更关键。"
        }
      ]
    },
    {
      "id": "co-duoyi",
      "category": "contest",
      "subcategory": "招聘·校招",
      "badge": "多益网络",
      "badgeType": "event",
      "tag": "多益网络",
      "title": "多益网络 27 届校招：招募 50 名游戏客户端开发工程师",
      "summary": "多益网络 2026 年 11 月 27 日发布 27 届校招岗位，游戏客户端开发工程师计划招 50 人，工作地点杭州，月薪 15k—20k，目标年薪 21—25.5 万元。岗位职责涵盖 UI 系统、技能动画、场景角色管理、开发工具与引擎底层功能研发，要求熟悉商业引擎与图形学、有渲染实践经验者优先。",
      "image": "",
      "source": "安徽省大中专毕业生就业信息网",
      "date": "2026-11-30",
      "url": "https://aqnu.ahbys.com/Job.html?cid=51670&jid=323609",
      "readTime": 6,
      "hotScore": 83,
      "tags": [
        "多益网络",
        "27届校招",
        "客户端开发",
        "图形学"
      ],
      "content": [
        {
          "title": "要点速览",
          "type": "list",
          "items": [
            "岗位涉及 UI 系统、技能动画、场景角色管理与引擎底层功能研发。",
            "加分项包括渲染实践经验、移动端开发经验与游戏开发比赛获奖经历。",
            "流程为在线网申、在线测评、笔试、一至两轮面试与聘用意向。"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "岗位描述把「引擎底层 + 图形学实践」写进加分项，说明客户端岗位正从纯业务开发向技术纵深延伸；在校期间做一个可演示的渲染 Demo，比堆课程分数更能对口。"
        }
      ]
    }
  ]
};
