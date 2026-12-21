window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-22",
    "weekday": "星期二",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-22 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "OpenAI 公布 Voyager 与 GPT-Ada，两周做出两款可玩原型，模型仅向受邀机构开放",
      "十大游戏公司入门岗位两年缩水近两成，《不问凡尘》付费玩家逼近 50 万",
      "Unity Asset Manager 视频转码定档退役，Unity 7 b2 列出 230 条发行说明",
      "Godot 4.8 把 16000 节点删除压到 14ms，Arm 与腾讯把 NDGI 延迟降到 13μs 内",
      "GGJ 2027 深圳 ARTDiCO 站现场组队，途游 27 届秋招与游族 Cocos 实习在投"
    ],
    "engineStatus": [
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 开放下载，编辑器内 AI 工具集中落地",
        "badge": "v5.9",
        "color": "#2563eb"
      },
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6.7 LTS 主推，7.0 b2 破坏性变更清单公布",
        "badge": "v6.7 LTS",
        "color": "#0891b2"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 稳定版，场景树与 Android SDK 配置大幅减负",
        "badge": "v4.8",
        "color": "#7c3aed"
      },
      {
        "name": "AI 工具",
        "type": "工具链",
        "status": "GPT-Ada 可生成可编辑 3D 世界，仅向 Voyager 伙伴开放",
        "badge": "HOT",
        "color": "#059669"
      }
    ]
  },
  "hero": {
    "id": "hero-gpt-ada-voyager",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "头条观察",
    "title": "OpenAI 用 GPT-Ada 两周做出两款可玩原型：游戏业的门槛正在从“能不能做”移到“敢不敢试”",
    "summary": "OpenAI 12 月 21 日公布 Voyager 早期访问计划，首个模型 GPT-Ada 可生成可编辑的 3D 世界。官方用它与 filmmakers 合作，把动画《CRITTERZ》的世界改成可下载原型，另在 UE5.9 里从零做出《Bite Size Town》，两款原型各约两周完成。模型只向受邀机构开放，但原型可免费下载试玩。与其把它当成“AI 替代开发者”的证据，更值得看的是并行试错成本被压低后，小团队能多验证多少个玩法想法。",
    "image": "https://images.ctfassets.net/kftzwdyauwt9/5gUYmbRL63L1rg0yTMaaS3/8e0c41df6661f49aa6bf3475dbbc2595/f39aa83f7f4f43e29e9637ef10bdc9fe.png?w=1600&h=900&fit=fill",
    "source": "OpenAI 官方博客",
    "date": "2026-12-21",
    "url": "https://openai.com/index/next-generation-game-development",
    "readTime": 9,
    "hotScore": 97,
    "tags": [
      "GPT-Ada",
      "OpenAI Voyager",
      "AI 原型"
    ],
    "content": [
      {
        "title": "官方确认的信息",
        "type": "list",
        "items": [
          "Voyager 面向精选企业与研究机构开放早期访问，首个模型为 GPT-Ada，可生成 increasingly realistic、完全可编辑的 3D 世界",
          "《CRITTERZ》用影片片段与 2D 概念图重建角色、岛屿与交互；团队用 Codex 做 Character Studio，单独调节眉毛、眼睑与嘴部",
          "《Bite Size Town》基于 UE5.9：木鸭拆成 16 个大块与 37 个小碎片，GPT-Ada 四小时完成建模、贴图、Chaos Physics 分组与动画，并推广到约 600 个可破坏物件",
          "两款均为研究预览版，可免费下载；GPT-Ada 本身未公开发布，价格与合作伙伴名单未披露"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "真正可复用的不是某个模型，而是“先做能玩的原型、再决定做哪款”的工作流。美术资产与物理碎片的工时被压缩，意味着试错次数可以上升；但引擎里的手感、镜头与关卡节奏仍需人把关。把这类工具接进自己的验证环节，比争论它是否取代开发者更有价值。"
      }
    ]
  },
  "items": [
    {
      "id": "in-junior-hiring",
      "category": "industry",
      "subcategory": "就业数据",
      "title": "十大游戏公司入门岗两年缩水近两成：程序员岗位只增 4%，新人门槛继续抬高",
      "summary": "Revelio Labs 数据分析显示，全球收入前十的游戏公司 2026 年 11 月合计约 12.6 万人，较 2023 年 8 月峰值下降 6.2%，但仍比 2019 年初高 32%。入门级员工自 2022 年 7 月见顶后下降约 19.9%，同期软件开发岗位仅增 4%。应届生投游戏岗，需要先看清岗位结构变化。",
      "source": "GameLook / 同花顺财经",
      "date": "2026-12-22",
      "url": "https://m.10jqka.com.cn/20261222/c683115926.shtml",
      "image": "https://mmbiz.qpic.cn/mmbiz_jpg/gsW8iazK5P4SoO9AZ6zO3mguv0wwmhpRgaWNb7ibBScib7oBMvBGexRvepfWialVNpsFWBFbA9rDfDTNjpenFibFDgtrfUlXpdBIFSJWgroXSLP0/0?wx_fmt=jpeg",
      "badge": "数据",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 92,
      "tags": [
        "就业",
        "应届生",
        "行业结构"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "前十公司合计员工约 12.6 万，较 2023 年 8 月峰值少 6.2%，比 2019 年初多 32%",
            "入门级岗位自 2022 年 7 月高点下降 19.9%，软件开发岗位同期增长 4%",
            "2026 年预测裁员数被上调至 14666 个；GDC 11 月调查中 34% 从业者近两年被裁",
            "年化招聘率从 2021 年 7 月的 34.0% 降至 2026 年 11 月的 19.8%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "总量仍高于疫情前，但新人通道明显收窄。对应届生来说，作品集和可验证的 shipped 经历比“学过哪些课程”更能穿过筛选；对团队来说，入门岗缩减会透支几年后的中坚供给。"
        }
      ]
    },
    {
      "id": "in-roblox-ai-acq",
      "category": "industry",
      "subcategory": "投融资",
      "title": "Roblox 连收 Customuse 与 Flowstate：把 3D 资产生成收进 Studio 原生管线",
      "summary": "Roblox 12 月 21 日确认收购 AI 平台 Customuse 与 Flowstate，交易金额未披露，为其 2026 年第四、第五笔 AI 收购。Customuse 的 3D 资产生成能力将接入 Studio 与 Build，Flowstate 团队加入 Foundation AI 负责模型评估。官方称头部 100 款游戏中超过 80% 的创作者已用 AI 工具，10 月日均资产上传量翻了三倍。",
      "source": "Game Dev Wire",
      "date": "2026-12-21",
      "url": "https://gamedevwire.com/articles/roblox-acquires-customuse-and-flowstate-in-continued-ai-push",
      "image": "",
      "badge": "并购",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Roblox",
        "AI 资产",
        "UGC"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Customuse 提供浏览器端 3D 资产生成，面向服装、配饰与道具，将接入 Studio 和 Build",
            "Flowstate 创始人 Sahil Shah 及团队加入 Roblox Foundation AI，侧重视频 AI 与计算机视觉的模型评测",
            "2026 年此前已收购 Morpheus AI（6 月）与 Audioscape（10 月），四笔交易金额均未披露",
            "平台称头部 100 款游戏超 80% 创作者使用 AI 工具，10 月资产日上传量增至三倍"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "买的是评估能力而不只是生成能力，说明平台瓶颈已从“能不能生成”转向“生成结果是否稳定可用”。做 UGC 工具链的团队可以从中看到，模型质量评测正在成为独立岗位与独立收购标的。"
        }
      ]
    },
    {
      "id": "in-buwen-500k",
      "category": "industry",
      "subcategory": "产品观察",
      "title": "《不问凡尘》付费玩家逼近 50 万：全 AI 流程第一次跑通了商业口碑闭环",
      "summary": "字节朝夕光年江南工作室不到 20 人，9 月下旬以 19 元定价把全 AI 生成的修仙 RPG《不问凡尘》送上 Steam 抢先体验，22 天卖出 26 万份，年底付费玩家接近 50 万，好评率从 88% 升至 90% 以上。制作人在 2026 中国游戏产业年会拆解了用 Seedance 绕开高成本战斗视频、把单场景产能提升近百倍的取舍。",
      "source": "腾讯新闻 / 游戏葡萄",
      "date": "2026-12-22",
      "url": "https://news.qq.com/rain/a/20261222A005HX00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-22-in-buwen.jpg",
      "badge": "案例",
      "badgeType": "business",
      "readTime": 8,
      "hotScore": 94,
      "tags": [
        "AI 游戏",
        "商业化",
        "Steam"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "团队不到 20 人，开发周期约一年，19 元定价，抢先体验 22 天售出 26 万份",
            "年底付费玩家接近 50 万，好评率由上线初期 88% 升至 90% 以上",
            "依托火山引擎 Seedance 等模型，用近似实时影视合成的思路替代“百万级视频”战斗方案",
            "制作人提到 5 月首测质疑后的调整，以及面向 Seedance Space VR 与 SeedWorld 的后续构想"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "价格、时长与口碑同时成立，才让“AI 原生内容”从技术演示变成产品。可借鉴的是产能分配：把高成本演出环节换成可迭代管线，把省下的预算留给玩法反复验证。"
        }
      ]
    },
    {
      "id": "in-lilith-demo",
      "category": "industry",
      "subcategory": "研发流程",
      "title": "莉莉丝用 AI Demo 立项：可玩版本正在取代长篇策划案成为创意入口",
      "summary": "莉莉丝联合创始人胡睿在 2026 中国游戏产业年会分享内部“爱迪生计划”案例：一位没有独立开发经验的资深策划用业余时间借 AI 做出《生存日志》演示版，获立项后组成四人核心团队，约一年开发后于今年 8 月上线。公司的角色从审批创意转为提供场地、技术、测试与发行支持。",
      "source": "GameLook",
      "date": "2026-12-18",
      "url": "http://www.gamelook.com.cn/2026/12/609070",
      "image": "",
      "badge": "案例",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "研发流程",
        "AI 立项",
        "团队"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "《生存日志》最初是内部比赛中策划 Danny 的个人创意，用 AI 做成可玩演示",
            "立项后由 Danny 与三位内部转岗同事组成四人核心团队，公司提供场地、技术、测试与发行支持",
            "产品经过约一年开发，于 2026 年 8 月上线并取得不错市场反馈",
            "莉莉丝称内部鼓励各岗位用 AI 探索，并通过赛事筛选创意"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "当做一个可玩 Demo 的成本下降，创意筛选权会从“会写方案的人”转向“能快速验证的人”。对开发者而言，把点子做成 10 分钟可玩片段，比写三十页文档更能获得支持。"
        }
      ]
    },
    {
      "id": "in-mihayou-pipeline",
      "category": "industry",
      "subcategory": "工程实践",
      "title": "米哈游用 AI 智能体两周迁移十几万行渲染管线：省下的时间该投向哪里",
      "summary": "米哈游企业发展总裁殷春波在 2026 中国游戏产业年会披露，一个预研项目把涉及十几万行代码的核心渲染管线迁到新架构，过去需要技术团队数月，现在由一组 AI 智能体分头迁移、互相检查、逐像素比对新旧画面并自行定位修复，约两周完成。团队上月还公布了能仅凭屏幕画面探索地图的智能体 Gamer。",
      "source": "澎湃新闻",
      "date": "2026-12-18",
      "url": "https://m.thepaper.cn/newsDetail_forward_34752818",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-22-in-mihayou.jpg",
      "badge": "技术",
      "badgeType": "business",
      "readTime": 7,
      "hotScore": 91,
      "tags": [
        "AI 智能体",
        "渲染管线",
        "测试"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "十几万行核心渲染管线迁移由一组 AI 智能体承担主力，分头迁移并互相检查",
            "新旧画面逐像素比对，光照偏差由智能体自主定位并修复，整体约两周完成",
            "米哈游自 2018 年组建 AI 团队“逆熵”，已深耕八年",
            "Gamer 研究项目可通过屏幕画面探索地图、推进主线，当前最直接的用途是游戏测试"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "迁移、比对、回归这类规则明确的工作最适合交给智能体，架构把关与关键取舍仍应留在工程师手里。省下的产能若不投向“敢试”的新方案，就只是把同样的产出做得更快。"
        }
      ]
    },
    {
      "id": "in-century-human",
      "category": "industry",
      "subcategory": "观点观察",
      "title": "世纪华通把 AI 提效数据摆上台面：原画草稿提效 60%—80%，判断力反而更稀缺",
      "summary": "世纪华通总裁谢斐在 2026 中国游戏产业年会上给出一组内部数字：盛趣自研数字艺术资产管理平台把资产存储、分类、权限与 AIGC 创作串成闭环，大模型全场景铺开后美术环节原画草稿提效约 60%—80%；点点互动《无尽冬日》等用“AI 生成、人工优化”压缩生产周期。她主张把标准化工作交给 AI，把洞察与价值判断留给人。",
      "source": "GameLook",
      "date": "2026-12-18",
      "url": "http://www.gamelook.com.cn/2026/12/609090",
      "image": "",
      "badge": "观点",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "AI 提效",
        "团队协作",
        "创作"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "盛趣数字艺术资产管理平台打通资产存储、分类、权限与 AIGC 创作闭环",
            "美术环节批量原画草稿提效约 60%—80%，点点互动用“AI 生成、人工优化”缩短周期",
            "谢斐提出“从今天起别画第八版，去告诉它前七版哪里不对、为什么不对”",
            "人力资源评价维度转向创意质量、AI 协同力与用户洞察力"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "判断力成为瓶颈，是因为生成变得廉价后“选哪版、为什么”才是真正的产出。个人开发者可以把这条思路用在提示词之外：先建立可复用的评价清单，再让工具批量出候选。"
        }
      ]
    },
    {
      "id": "en-unity-assetmgr",
      "category": "engine",
      "subcategory": "工具链更新",
      "title": "Unity Asset Manager 官宣视频转码退役：1 月 21 日后新上传不再生成预览",
      "summary": "Unity 在 12 月 22 日的产品更新中说明，Asset Manager 的视频转码将于 2027 年 1 月 21 日退休。此后新上传视频不再生成转码预览，asset-manager-video-transcoding 工作流停止接受请求；已有预览继续可用。官方建议改用较低或标准分辨率的 H.264 MP4 或 WebM 作为预览文件。",
      "source": "Unity Releases",
      "date": "2026-12-22",
      "url": "https://unityreleases.com/updates/products/unity-asset-manager/2026-12-22",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "badge": "v12.22",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 85,
      "tags": [
        "Unity",
        "Asset Manager",
        "转码"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "视频转码功能 2027 年 1 月 21 日退役，新上传不再生成转码预览",
            "asset-manager-video-transcoding 工作流届时将停止接受请求",
            "已生成的预览继续可用，建议上传低/标准分辨率 H.264 MP4 或 WebM 并设为预览"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这是一个很小的 depot 变更，却会影响资产预览的自动化脚本。把预览生成前置到上传流程、用稳定格式交付，比依赖平台侧转码更可控。"
        }
      ]
    },
    {
      "id": "en-unity-b2",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 7 第二个 beta 列出 230 条发行说明：迁移成本写在破坏性变更里",
      "summary": "Unity 7000.0.0b2 于 12 月 17 日发布，共 230 条发行说明，其中 Breaking/API 变更集中出现：ManagedStrippingLevel.Low 被弃用并改为抛 NotSupportedException，Entities Journaling 窗口与 API 被移除，ProgressiveCPU 光照烘焙变为编译错误，LightingSettings.lightmapper 与多个旧 draw mode 被弃用。",
      "source": "Unity Releases",
      "date": "2026-12-17",
      "url": "https://unityreleases.com/releases/7000.0.0b2?lanes=breaking,api",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "badge": "v7000.0.0b2",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 89,
      "tags": [
        "Unity 7",
        "Beta",
        "API 变更"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "7000.0.0b2 共 230 条发行说明，changelog 60b2a45256de",
            "ManagedStrippingLevel.Low 弃用，设置时抛 NotSupportedException，需改用 Minimal",
            "Entities Journaling 窗口与 API 被移除，改用 IDebugOnAdded / IDebugOnRemoved 生命周期回调",
            "LightingSettings.lightmapper 弃用，ProgressiveCPU 直接产生编译错误，OptiX 降噪改为 OpenImageDenoise"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Beta 版本的价值在于提前暴露迁移清单。准备升级的团队应先把“编译错误级”的变更列成检查表，在分支上跑一次完整构建，而不是等到正式版再处理。"
        }
      ]
    },
    {
      "id": "en-godot-perf",
      "category": "engine",
      "subcategory": "性能实践",
      "title": "Godot 4.8 把 16000 个节点删除从 3.1 秒压到 14 毫秒： papercuts 才是小团队的成本中心",
      "summary": "Godot 4.8 的底层改动把含 1000 个交错删除的场景树清理从 6.4ms 降到 1.1ms，16000 个子节点拆除从 3134ms 降到 14ms。同版本还加入原生 Trail3D 节点、编辑器内 Android SDK Manager、Forward+/Mobile 的纹理 mip 流式加载、Control 节点声音主题项以及实验性符号重命名。",
      "source": "LockerGnome",
      "date": "2026-12-16",
      "url": "https://lockergnome.com/godot-automates-android-sdk-adds-3d-trails-220x-node-speedup",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-22-en-godot-perf.jpg",
      "badge": "v4.8",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 90,
      "tags": [
        "Godot",
        "场景树",
        "性能"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "16000 个交错子节点删除从 3134ms 降到 14ms，约 220 倍提升",
            "新增原生 Trail3D 节点，支持按持续时间或距离计算生命周期、billboard 与世界空间 UV",
            "编辑器内 Android SDK Manager 自动下载并配置 Android 与 Java SDK，Gradle 目录按需重建",
            "Forward+ 与 Mobile 渲染器支持按摄像机距离与 VRAM 预算流式加载纹理 mip"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这类“无聊”的修复最能降低小团队的隐性成本：不用装插件、不用手动对齐 SDK，就能把时间留给玩法。选型时把日常摩擦也计入成本，比只看渲染特性更实际。"
        }
      ]
    },
    {
      "id": "en-godot-steam",
      "category": "engine",
      "subcategory": "发布实践",
      "title": "Godot 4.8 的 Steam 导出清单：Embed PCK 在 Windows 上有约 3.75GB 上限",
      "summary": "一份针对 Godot 4 的 Steam 发布检查表指出，4.8 即使开启 Embed PCK，GDExtension 库、.NET 数据目录与 D3D12 文件仍会留在 exe 旁边，Windows 上嵌入式 PCK 上限约 3.75GB。导出模板必须与编辑器版本完全匹配，Shader Baker 在 Forward+/Mobile 项目可显著缩短首次加载。",
      "source": "JumboJelly",
      "date": "2026-12-20",
      "url": "https://jumbojelly.com/godot-4-game-steam-release-checklist",
      "image": "https://jumbojelly.com/og/godot-4-game-steam-release-checklist.png",
      "badge": "清单",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "Godot",
        "Steam",
        "导出"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Godot 4.8、4.7 为完整支持版本，4.6 仅安全与平台修复，4.5 及更早不再支持",
            "Windows 嵌入式 PCK 约 3.75GB 上限，exe+PCK 到 4GiB 会导出失败",
            "导出模板需与编辑器精确版本一致，C# 项目从 4.7 升 4.8 要同时换 .NET 运行时",
            "Shader Baker 在官方 TPS 演示的 D3D12/Metal 上首次加载缩短约 20 倍"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "发布事故大多不是引擎 bug，而是模板版本、目录映射与代码签名这些细节。把检查表固化进 CI，比临上线前手工核对可靠得多。"
        }
      ]
    },
    {
      "id": "en-arm-ndgi",
      "category": "engine",
      "subcategory": "图形渲染",
      "title": "腾讯与 Arm 把移动端 NDGI 延迟压到 6.9—13.0μs：神经渲染开始进入量产讨论",
      "summary": "Arm 与腾讯围绕 Mali G2-Ultra NX 的 NDGI 推理做了一轮优化：原始基线每 patch 延迟 16.3—103.5μs，优化后降到约 6.9—13.0μs，整体加速 2.4—9.5 倍，HDR PSNR 保持 80dB 以上。手段包括 FP16 向量打包、激活函数多项式近似、2D 像素分块复用特征，以及用 GPU 内置神经加速器做异步子批次流水线。",
      "source": "Arm Developer",
      "date": "2026-12-19",
      "url": "https://developer.arm.com/community/arm-community-blogs/b/mobile-graphics-and-gaming-blog/posts/advancing-mobile-game-lighting-together-tencent-and-arm-continue-collaboration-on-real-time-ndgi-optimization-for-arm-mali-g2-ultra-nx-gpu-492617481",
      "image": "",
      "badge": "优化",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 91,
      "tags": [
        "NDGI",
        "Mali",
        "神经渲染"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "每 patch 延迟从 16.3—103.5μs 降至约 6.9—13.0μs，整体 2.4×—9.5× 加速",
            "多像素向量打包与轻量有理多项式近似减少特殊函数单元争用",
            "按 2D 像素 tile 映射 workgroup，行/列不变特征在共享内存中复用，降低纹理流量",
            "神经加速器路径通过异步子批次流水线与量化交接，延迟下降超过 80%"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "神经网络推理正在从“研究演示”变成图形管线里的普通 pass。对移动开发者来说，关注点不再是模型多大多新，而是能否与常规渲染工作重叠、能否按设备能力分档降级。"
        }
      ]
    },
    {
      "id": "en-huawei-gpu",
      "category": "engine",
      "subcategory": "图形优化",
      "title": "华为马良 GPU 优化清单：合并 draw call、精简 uniform，把 InstanceID 放进常量寄存器",
      "summary": "华为开发者文档给出 Maleoon GPU 的渲染优化要点：运行期实时编译 Shader 会拖慢启动，SIMULTANEOUS_USE_BIT 会降低 command buffer 性能，大量 draw call 应通过合并 vertex buffer、texture array 或 instance draw 收敛。Shader 侧建议用 highp，并让 InstanceID 参与 uniform 索引时把 buffer 压到 1024 bytes 以内，以便走相对常量寄存器路径。",
      "source": "华为开发者联盟",
      "date": "2026-12-18",
      "url": "https://developer.huawei.com/consumer/cn/doc/doccenter-app-quality/bpta-maleoon-gpu-best-practices?docScope=all",
      "image": "",
      "badge": "指南",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 85,
      "tags": [
        "Maleoon",
        "GPU",
        "draw call"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "避免运行时实时编译 Shader，command buffer 尽量不用 SIMULTANEOUS_USE_BIT",
            "同 shader 不同资源可合并 vertex buffer 或用 texture array；重复几何体用 instance draw",
            "GPU 精度建议 highp；InstanceID 参与 uniform buffer 索引时启用 Single InstanceID 优化",
            "uniform buffer 小于 1024 bytes 可放常量寄存器，用相对寻址替代 load mem"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "移动 GPU 的优化收益常常来自“少一次索引、少一次 load”。把引擎层与 Shader 层的这两类开销一起算，才能解释为什么同一场景在不同设备上差距会被放大。"
        }
      ]
    },
    {
      "id": "os-prowl",
      "category": "opensource",
      "subcategory": "开源引擎",
      "title": "Prowl 1.0 Preview 5：MIT 许可的 C# 3D 引擎把 Vulkan 渲染与编辑器一起打包",
      "summary": "ProwlEngine/Prowl 发布 1.0 Preview 5，提供 Win、Linux、macOS 与源码预编译包，采用 MIT 许可。新版本带来 Vulkan 渲染器、动画、导航、VR 与重写的资源系统，API 刻意贴近 Unity 以降低迁移成本。仓库约 1.3k stars，定位是“小而可改”的开源 3D 引擎。",
      "source": "GitHub: ProwlEngine/Prowl",
      "date": "2026-12-20",
      "url": "https://github.com/ProwlEngine/Prowl",
      "image": "https://opengraph.githubassets.com/1/ProwlEngine/Prowl",
      "badge": "v1.0-p5",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "C#",
        "Vulkan",
        "开源引擎"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "1.0 Preview 5 新增 Vulkan 渲染器、动画、导航、VR 与重写资源系统",
            "MIT 许可，提供 Windows/macOS/Linux 与源码的预编译包，基于 .NET 8.0+",
            "API 设计贴近 Unity，强调 KISS 与可定制，仓库约 1.3k stars"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "“像 Unity 但完全可改”是很有针对性的定位：适合想读引擎源码、又不想从零搭编辑器的学习者。预览版仍不建议直接承载商业项目，但作为教学与原型工具值得跟进。"
        }
      ]
    },
    {
      "id": "os-spartan",
      "category": "opensource",
      "subcategory": "渲染引擎",
      "title": "SpartanEngine 把 bindless、GPU-driven 与 200Hz 车辆模拟塞进同一仓库",
      "summary": "PanosK92/SpartanEngine 12 月 18 日更新，仓库约 3.3k stars。它用 C++ 实现全 bindless、GPU 驱动的渲染器，包含实时路径追踪全局光照、硬件光追与 200Hz 车辆物理模拟，支持流式地形植被、样条道路与编辑器内构建发布。项目由一人长期开发 twelve 年以上。",
      "source": "GitHub: PanosK92/SpartanEngine",
      "date": "2026-12-18",
      "url": "https://github.com/PanosK92/SpartanEngine",
      "image": "https://opengraph.githubassets.com/1/PanosK92/SpartanEngine",
      "badge": "v12.18",
      "badgeType": "opensource",
      "readTime": 6,
      "hotScore": 86,
      "tags": [
        "GPU-driven",
        "路径追踪",
        "C++"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "全 bindless、GPU 驱动渲染器，含实时路径追踪 GI 与硬件光追",
            "200Hz 车辆模拟，支持驾驶时流式加载地形与植被、样条建路",
            "编辑器提供构建与发布工具，项目由单人持续开发十余年，约 3.3k stars"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "一人维护十余年还能保持 GPU 驱动渲染这样的技术密度，本身就是工程组织能力的样本。学习时建议先看它的渲染提交路径，而不是被路径追踪效果吸引后跳过架构。"
        }
      ]
    },
    {
      "id": "os-assetfurnace",
      "category": "opensource",
      "subcategory": "AI 资产",
      "title": "AssetFurnace 把图片转 3D 做成可本地运行的完整流水线",
      "summary": "Bingeljell/image-to-3dlab（AssetFurnace）在 Godot 开源榜单上快速上升：输入文字或图片，输出带纹理、绑定与动画的角色资产，本地跑在 Apple Silicon 或 NVIDIA 显卡上，集成 Pixal3D、TRELLIS.2、Hunyuan3D、SF3D 与自动绑定，采用 Apache-2.0 许可。",
      "source": "GitHub: Bingeljell/image-to-3dlab",
      "date": "2026-12-20",
      "url": "https://github.com/Bingeljell/image-to-3dlab",
      "image": "https://opengraph.githubassets.com/1/Bingeljell/image-to-3dlab",
      "badge": "HOT",
      "badgeType": "opensource",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "image-to-3D",
        "资产管线",
        "Apache-2.0"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "文字或图片到带纹理、绑定、动画游戏角色的本地流水线",
            "集成 Pixal3D、TRELLIS.2、Hunyuan3D、SF3D 与自动绑定，含 21 种动作",
            "支持 Apple Silicon 与 NVIDIA，Apache-2.0 许可"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“生成网格”扩展到“可绑定、可动画、可导出”才算接进生产管线。这类项目的价值在于流程整合，而不是某个生成模型的分数；要评估它，先用自己的角色设定跑一遍完整导出。"
        }
      ]
    },
    {
      "id": "os-unslop-godot",
      "category": "opensource",
      "subcategory": "开发工具",
      "title": "unslop-godot 把 GDScript 与场景连接检查交给编码智能体",
      "summary": "DeadInternetStudios/unslop-godot 面向 Godot 4，专门查找破损的 GDScript 与场景引用，并可在游戏副本中用 Codex、Claude Code 或 Cursor 试跑修复。项目 12 月 18 日创建，几天内积累约 30+ stars，属于“AI 编码智能体 + 引擎静态检查”的新工具类型。",
      "source": "GitHub: DeadInternetStudios/unslop-godot",
      "date": "2026-12-20",
      "url": "https://github.com/DeadInternetStudios/unslop-godot",
      "image": "https://opengraph.githubassets.com/1/DeadInternetStudios/unslop-godot",
      "badge": "NEW",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "Godot",
        "静态检查",
        "Agent"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "查找 Godot 4 中损坏的 GDScript 与场景连接",
            "可在游戏副本中借 Codex、Claude Code 或 Cursor 验证修复效果",
            "12 月 18 日创建，几天内 stars 从 0 增至约 30"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "让智能体在副本里验证修复，而不是直接改主工程，是降低自动化风险的好做法。脚本与场景引用这类错误非常适合规则检查，人机分工的边界也清楚。"
        }
      ]
    },
    {
      "id": "os-golem",
      "category": "opensource",
      "subcategory": "编辑器工具",
      "title": "GodotHub 更名 Golem：把 Unity Hub 与 GitHub Desktop 的工作流搬进 Godot",
      "summary": "Rykode/GodotHub 仓库已重定向到 Rykode/Golem。项目用 Dart 写成，定位是 Godot 的项目与版本管理桌面端：集中管理引擎版本、项目列表与常见 Git 操作，目前约 1k stars，仍在早期阶段。",
      "source": "GitHub: Rykode/Golem",
      "date": "2026-12-19",
      "url": "https://github.com/Rykode/Golem",
      "image": "https://opengraph.githubassets.com/1/Rykode/Golem",
      "badge": "v0.x",
      "badgeType": "opensource",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "Godot",
        "项目管理",
        "Dart"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "原 GodotHub 仓库已重定向为 Rykode/Golem",
            "用 Dart 实现，面向 Godot 项目与引擎版本管理，整合常见 Git 操作",
            "约 1k stars，项目处于早期迭代"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "引擎周边工具的价值往往取决于是否把“重复十次的小事”做成一次点击。仓库改名也提醒我们：引用开源项目时以最终落点为准，旧链接会在后续维护中失效。"
        }
      ]
    },
    {
      "id": "os-rea-games",
      "category": "opensource",
      "subcategory": "验证工具",
      "title": "rea-games 用逐帧行为规格证明“复刻玩法一致”：把 2048 与俄罗斯方块做成可验证测试",
      "summary": "erkamyaman/rea-games 以开放的 GAME.md 行为规格记录原作行为，再在 Web、Godot、Bevy 与 Unity 中重建并逐帧比对。项目列出 2048 的 19 个用例 24044 次输入、Dino 的 29 个用例 63000 次输入，以及 Blocks 的 36 次运行 104208 帧，全部要求每帧状态一致，MIT 许可。",
      "source": "GitHub: erkamyaman/rea-games",
      "date": "2026-12-20",
      "url": "https://github.com/erkamyaman/rea-games",
      "image": "https://opengraph.githubassets.com/1/erkamyaman/rea-games",
      "badge": "v0.x",
      "badgeType": "opensource",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "行为规格",
        "逐帧验证",
        "开源"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "以 GAME.md 记录行为规格，跨 Web、Godot、Bevy、Unity 复刻并逐帧比对",
            "2048：19 用例 24044 次输入；Dino：29 用例 63000 次输入；Blocks：36 次运行 104208 帧",
            "原作状态不可见时改为比对绘制调用，如 Canvas Bird 的 1140 步全部一致",
            "MIT 许可，约 900 stars"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“玩起来一样”变成可自动校验的断言，是很值得借鉴的测试思路。移植或重构玩法系统时，先固定输入序列与状态快照，比靠人工试玩更早发现偏差。"
        }
      ]
    },
    {
      "id": "tu-vulkan-precision",
      "category": "tutorials",
      "subcategory": "图形优化",
      "title": "Android Vulkan 的半精度清单：哪些数据能用 16 位，哪些会直接出画面伪影",
      "summary": "Android 开发者文档列出 Vulkan 上降低精度的适用边界：局部坐标、小纹理 UV、法线切线、顶点色与以 0 为中心的低精度数据适合半精度；全局坐标、UI 图集 UV 与高精度需求不适合。GLSL 用 mediump/highp 或显式 float16_t 扩展，HLSL 用 min16float 与 half 系列类型。",
      "source": "Android Developers",
      "date": "2026-12-18",
      "url": "https://developer.android.com/games/optimize/vulkan-reduced-precision",
      "image": "https://developer.android.com/static/images/social/games-dev-center.jpg",
      "badge": "指南",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Vulkan",
        "GLSL",
        "HLSL"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "适合半精度：局部空间位置、受限 UV、法线/切线/副切线、顶点色与近 0 数据",
            "不适合：全局世界坐标、UI 图集高精度 UV 等需要范围与精度的场景",
            "GLSL 需声明 GL_EXT_shader_16bit_storage 或显式算术扩展，HLSL 用 min16float / half",
            "宽松精度只是建议，桌面硬件可能仍按 32 位处理"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "精度优化不是全局开关，而是按数据流分段决策。先找出带宽瓶颈，再对局部量降精度，能避免在移动端换来一堆难以定位的画面瑕疵。"
        }
      ]
    },
    {
      "id": "tu-unity-lighting",
      "category": "tutorials",
      "subcategory": "移动渲染",
      "title": "Unity 移动光照性能指南：烘焙优先、texel 密度按物体单独调",
      "summary": "Android 开发者文档给出 Unity 移动光照的完整取舍：URP 被推荐为移动默认管线，静态物体应标记 Static 并烘焙光照，动态光在移动 GPU 上代价高。光照图分辨率决定内存与烘焙时间，Armies 演示把 Lightmap Resolution 从 15 降到 12 后，1024×1024 光照图从 7 张减到 4 张。",
      "source": "Android Developers",
      "date": "2026-12-17",
      "url": "https://developer.android.com/games/optimize/lighting-for-mobile-games-with-unity",
      "image": "https://developer.android.com/static/images/social/games-dev-center.jpg",
      "badge": "指南",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 84,
      "tags": [
        "Unity",
        "URP",
        "光照贴图"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "移动开发推荐 URP；静态光源优先烘焙，烘焙模式比 Mixed 更省",
            "烘焙三步：设置 Mixed/Baked、标记对象 Static、在 Lighting 窗口烘焙",
            "Armies 演示把分辨率 15 降到 12，光照图从 7 张减到 4 张",
            "Mesh Renderer 的 Scale In Lightmap 可为单个物体调整 texel 密度"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "光照贴图优化常被当成“降分辨率”一件事，实际上按物体分配 texel 更精准。先量化每张图的内存，再决定哪些细节值得保留，才不会把画面一起抹平。"
        }
      ]
    },
    {
      "id": "tu-shader-variant",
      "category": "tutorials",
      "subcategory": "Shader 工程",
      "title": "Shader 变体把包体撑到 4GB：关键字剥离与 PSO 预热白名单怎么落地",
      "summary": "一篇 Unity 实战长文记录了用编译钩子剥离死变体的过程：按渲染路径、光源通道、透明混合、骨骼蒙皮与画质档位写规则，剔除逻辑上不会出现的组合，把 4.4GiB 级包体压到几百 MiB。随后再用离线测算圈出真正会画出来的 PSO，作为预热白名单。",
      "source": "CSDN 开发者博客",
      "date": "2026-12-19",
      "url": "https://blog.csdn.net/rain_sxr/article/details/172567757",
      "image": "",
      "badge": "实战",
      "badgeType": "engine",
      "readTime": 8,
      "hotScore": 88,
      "tags": [
        "Shader 变体",
        "PSO",
        "包体"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "按 Forward/Deferred、ForwardAdd 与 Lightmap、透明混合、蒙皮与低画质档位写剥离规则",
            "编译钩子砍掉约 90% 死变体，包体由 4.4GiB 级降到几百 MiB",
            "再做 120000 次 DrawCall 离线测算，圈出实际出现的 PSO 作为预热白名单",
            "目标是同时解决包体膨胀与首帧卡顿"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "变体问题要先做“剪枝”，再做“预热”，顺序反了会把无效组合也预热一遍。规则最好从项目实际渲染路径推导，而不是照搬通用清单。"
        }
      ]
    },
    {
      "id": "tu-origozero",
      "category": "tutorials",
      "subcategory": "性能分析",
      "title": "OrigoZero 性能文档：把帧时间拆到“谁在等谁”，再决定活该放 GPU 还是 CPU",
      "summary": "OrigoZero 核心性能文档把每帧拆成渲染等待 GPU、present 调用、纹理缓存、材质同步等条目，并提出两条原则：适合 GPU 的并行工作优先用计算着色器；必须留在 CPU 的工作要减少 Luau 与引擎之间的跨界次数，从逐实体改为批量、类型化缓冲。引擎按设备分档设定渲染比例、阴影与纹理预算。",
      "source": "OrigoZero Docs",
      "date": "2026-12-18",
      "url": "https://origozero.ai/docs/core-performance",
      "image": "https://origozero.ai/og-default.png",
      "badge": "文档",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 86,
      "tags": [
        "性能分析",
        "GPU",
        "Luau"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "帧时间拆分到等待 GPU、present、纹理缓存与材质同步等具体阶段",
            "Android Mali 驱动可能在 present 调用里阻塞，导致 CPU 行显示 GPU 瓶颈",
            "CPU 侧按逐实体→批量→类型化缓冲的顺序减少跨界成本",
            "qualityTier 决定渲染比例、阴影距离与纹理预算，可运行时切换"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "性能分析的第一步是分辨“谁在等谁”：把等待 GPU 误判为 CPU 慢，会把优化做错方向。文档化帧阶段含义，比多跑一次 Profiler 更能积累团队经验。"
        }
      ]
    },
    {
      "id": "tu-bp-interface",
      "category": "tutorials",
      "subcategory": "蓝图通信",
      "title": "用接口与事件分发器替换不必要的 Cast：蓝图通信的模块化改造",
      "summary": "Epic 开发者社区 12 月 19 日发布社区教程，用实际演示说明如何在 UE5 中以蓝图接口与事件分发器替换多余的 Cast，让不同 Actor 之间通信、在事件发生时通知多个对象，目标是构建更模块化、可复用、易维护的蓝图系统。",
      "source": "Epic 开发者社区",
      "date": "2026-12-19",
      "url": "https://dev.epicgames.com/community/learning/tutorials/xdDpX/unreal-engine-blueprint-communication-replacing-unnecessary-casts-with-blueprint-interfaces-and-event-dispatchers",
      "image": "",
      "badge": "教程",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 82,
      "tags": [
        "UE5",
        "蓝图",
        "接口"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "用蓝图接口在不同 Actor 之间通信，替代硬编码 Cast",
            "用事件分发器在事件触发时通知多个对象",
            "目标是减少类之间直接依赖，提高复用与维护效率"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Cast 的问题不在一次调用的成本，而在它把两个类绑死。把通信抽象成接口后，替换实现与做单元测试都会轻松很多。"
        }
      ]
    },
    {
      "id": "tu-uber-shader",
      "category": "tutorials",
      "subcategory": "Unity Shader",
      "title": "Uber Shader 如何兼顾角色、道具与场景：把 Matcap、次表面与音频响应收进一块材质",
      "summary": "一篇 GitCode 技术长文拆解 Mochies-Unity-Shaders 的参数组织：反射、双层 Matcap、次表面散射、边缘光、折射、虹彩与双层自发光都可通过开关组合；Emission 与 AudioLink 可把四个频段分别映射到自发光、Rim、溶解与顶点位移，参数悬停说明写在 Tips.cs 里。",
      "source": "GitCode 技术博客",
      "date": "2026-12-18",
      "url": "https://blog.gitcode.com/2cd70ec7ed4aba95374be5604a477246.html",
      "image": "",
      "badge": "实战",
      "badgeType": "engine",
      "readTime": 7,
      "hotScore": 84,
      "tags": [
        "Unity",
        "Uber Shader",
        "AudioLink"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "反射、Matcap、次表面、边缘光、折射与虹彩通过开关按需启用",
            "Emission Map 1/2 配合 Pulse 波形实现呼吸灯式自发光",
            "AudioLink 把低/中低/中高/高频映射到自发光、Rim、溶解、UV 扭曲与顶点位移",
            "参数说明写入 Tips.cs，便于边调边学"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "Uber Shader 的收益是可维护的开关体系，而不是把所有效果堆进一个文件。做项目级材质库时，把说明写进代码比写在文档里更不容易失同步。"
        }
      ]
    },
    {
      "id": "ai-mowan",
      "category": "ai",
      "subcategory": "AI 游戏工具",
      "title": "灵珠“魔丸”升级：单次游戏创作成本降到约 10 元，支持上百人联机",
      "summary": "灵珠 AI 12 月 17 日宣布游戏专用智能体“魔丸”全面升级，新增可视化编辑、3D 游戏生成、动效与多人联机，并补齐排行榜与成就系统。官方称单次游戏创建成本已降至约 10 元，支持上百人同时在线；截至 11 月中旬累计访问用户近 500 万，已有数十位创作者收入过千元。",
      "source": "新浪财经",
      "date": "2026-12-17",
      "url": "https://finance.sina.com.cn/jjxw/2026-12-17/doc-inkemupq0991223.shtml",
      "image": "http://n.sinaimg.cn/finance/transform/58/w550h308/20261217/4245-106b0c28728e4554eb445565812ccabb.jpg",
      "badge": "HOT",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 88,
      "tags": [
        "游戏智能体",
        "UGC",
        "成本"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 17 日上线升级版，新增可视化编辑、3D 生成、动效与多人联机",
            "单次游戏创建成本约 10 元，支持上百人同时在线",
            "截至 11 月中旬累计访问用户近 500 万，签约创作者中数十位收入过千元",
            "平台打通广告变现链路并推出签约创作者计划"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把成本压到个位数、把联机与成就做成标配，说明 AI 游戏工具正在从“生成演示”走向“生成可运营产品”。但收入数据来自平台方，验证留存与付费仍需独立观察。"
        }
      ]
    },
    {
      "id": "ai-gamer-agent",
      "category": "ai",
      "subcategory": "游戏智能体",
      "title": "Gamer 把截图变成键鼠动作：30Hz 控制与 49.7% 解谜成功率的研究边界",
      "summary": "Gamer 是一个面向长程实时游戏的通才视觉-语言-动作模型：以 5Hz 采样截图，每次预测鼠标位移与六个 33ms 键状态块，合起来近似 30Hz 控制。训练含超过 10000 小时对齐游玩数据与约 1000 小时《崩铁》素材；论文报告 Streaming-vLLM 把端到端延迟从 1306ms 降到 65.12ms，7 类解谜任务上 Gamer-RL 宏平均成功率 49.7%。",
      "source": "AI Lab / 项目页",
      "date": "2026-12-21",
      "url": "https://1si4.com/tools/mihoyo-gamer-github",
      "image": "https://1si4.com/tools/mihoyo-gamer-github/opengraph-image?6e9b52e0cd359c52",
      "badge": "研究",
      "badgeType": "ai",
      "readTime": 8,
      "hotScore": 89,
      "tags": [
        "VLA",
        "游戏测试",
        "强化学习"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "5Hz 视觉采样，每次输出鼠标位移与 6 个 33ms 键状态块，约等于 30Hz 控制",
            "训练数据含 10000+ 小时对齐游玩、约 1000 小时《崩铁》与 120 万 Think 标注",
            "TA-GRPO 在线强化学习，7 类解谜 40 个保留任务宏平均成功率从 39.2% 升至 49.7%",
            "Streaming-vLLM 复用 KV 缓存，作者报告延迟从 1306ms 降至 65.12ms"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这些数字均为作者自报、非独立基准，49.7% 也离“替人通关”很远。更现实的用途是自动化回归测试：让智能体反复跑固定路径，观察崩溃、卡关与性能退化。"
        }
      ]
    },
    {
      "id": "ai-bob-3d",
      "category": "ai",
      "subcategory": "AI 建模",
      "title": "bob 把 3D 建模、打光与路径追踪压进 1.15MB 单文件，面向编码智能体",
      "summary": "Bndrwe/bob 是一个为 AI 智能体设计的 3D 建模工具：Python 实现、单文件约 1.15MB、无外部依赖，可做建模、灯光与路径追踪。本周新项目榜上增长较快，反映“让智能体直接操作 3D 资产”的工具需求正在上升。",
      "source": "GitHub: Bndrwe/bob",
      "date": "2026-12-20",
      "url": "https://github.com/Bndrwe/bob",
      "image": "https://opengraph.githubassets.com/1/Bndrwe/bob",
      "badge": "NEW",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "3D 建模",
        "Agent",
        "工具"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Python 单文件约 1.15MB，无依赖，面向 AI 智能体调用",
            "覆盖建模、灯光与路径追踪等基础 3D 制作环节",
            "本周进入 GitHub 新项目热榜"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "小体积、无依赖的工具更容易被智能体嵌进工作流。相比追求完整 DCC 功能，先把建模与打光这类可脚本化操作做扎实，更贴合当前 agent 的实际能力。"
        }
      ]
    },
    {
      "id": "ai-sculta",
      "category": "ai",
      "subcategory": "AI 建模",
      "title": "sculta 用纯 Rust 做 1.2MB 的 B-rep 建模引擎：给智能体一个“无头 Blender”",
      "summary": "wrong-nebula/sculta 定位为 1.2MB 的纯 Rust 3D 建模引擎，提供 B-rep 建模、CLI 与 MCP server，可作为无头 Blender 的替代方案供 AI 智能体调用。项目在近 30 天新仓库榜上排名靠前，约 3.4 万 stars。",
      "source": "GitHub: wrong-nebula/sculta",
      "date": "2026-12-20",
      "url": "https://github.com/wrong-nebula/sculta",
      "image": "https://opengraph.githubassets.com/1/wrong-nebula/sculta",
      "badge": "HOT",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "Rust",
        "B-rep",
        "MCP"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "纯 Rust 实现，约 1.2MB，支持 B-rep 建模",
            "提供 CLI 与 MCP server，便于 AI 智能体直接调用",
            "近 30 天新仓库榜前列，约 3.4 万 stars"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "无头建模引擎的价值在于可重复与可测试：智能体每次调用得到确定性结果，才适合进入资产流水线。B-rep 相比网格更适合参数化修改，值得做程序化建模的团队关注。"
        }
      ]
    },
    {
      "id": "ai-volc-models",
      "category": "ai",
      "subcategory": "模型发布",
      "title": "火山引擎 12 月模型公告：Seedance 2.6、Seed 2.2 Turbo 与 Coze 2.2 Turbo 同批上线",
      "summary": "火山方舟 2026 年 12 月模型发布公告列出：doubao-seedance-2-6-261215 为新一代视频生成模型，在高动态表现、画面美感与指令遵循上提升；doubao-seed-2-2-turbo-261215 为新一代深度思考模型，强化通用 Agent、办公与多模态理解；coze-2-2-turbo-261215 则在 Coding 与 Agent 主线增强，官方称已在游戏开发等工程场景验证。",
      "source": "火山引擎官方文档",
      "date": "2026-12-21",
      "url": "https://www.volcengine.com/docs/82379/1159178",
      "image": "",
      "badge": "公告",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "Seedance",
        "Agent",
        "模型发布"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "doubao-seedance-2-6-261215：视频生成，提升高动态、画面美感与指令遵循",
            "doubao-seed-2-2-turbo-261215：深度思考，新增音频输入，强化任务规划与工具编排",
            "coze-2-2-turbo-261215：Coding 与 Agent 增强，官方称在游戏开发等工程场景验证",
            "深度思考模型采用新的思考强度默认档位与兼容映射，图片理解采用 detail 新规则"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把模型更新写成可查的 ID 与变更记录，比发布会口径更利于工程接入。升级时先对照默认档位与参数映射变化，很多“效果变差”其实来自默认行为调整。"
        }
      ]
    },
    {
      "id": "ai-seed-world",
      "category": "ai",
      "subcategory": "世界模型",
      "title": "Seed-World 1.0 交互文档：单图建世界，WASD 加拖拽就能验证玩法原型",
      "summary": "火山引擎 Seed-World 1.0 接入文档说明：模型 ID 为 doubao-seed-world-1-0-preview-261215，输入一段文本描述、最多一张首帧图即可创建世界；交互时用 WASD 移动、鼠标改变视角、文本指令引导变化，也可用拖拽绘制路径控制角色与物体运动。单次交互最长 60 秒，输出 720p/24fps 录制视频与 jsonl 事件记录，官方列出的场景包括游戏玩法原型与虚拟场景探索。",
      "source": "火山引擎文档中心",
      "date": "2026-12-21",
      "url": "https://docs.volcengine.com/docs/ark/seed-world-1-0?lang=zh",
      "image": "",
      "badge": "文档",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 88,
      "tags": [
        "世界模型",
        "原型验证",
        "交互"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "输入文本与最多一张首帧图创建世界，模型 ID doubao-seed-world-1-0-preview-261215",
            "WASD 移动、鼠标改视角、文本指令与拖拽路径均可实时影响画面",
            "单次交互最长 60 秒，输出 720p/16:9/24fps mp4 与 jsonl 事件记录",
            "官方场景包括滑雪、竞速等玩法原型验证与虚拟场景探索"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“生成视频”变成“带输入与事件记录的交互”，世界模型才可能进入玩法验证。60 秒时长仍是硬约束，适合测一个核心动作，不适合验证完整关卡。"
        }
      ]
    },
    {
      "id": "ga-kousai",
      "category": "games",
      "subcategory": "新游发售",
      "title": "Key《虹彩都市》12 月 21 日上线 Steam：线性叙事把 AR 义眼做成情感载体",
      "summary": "VISUAL ARTS/Key 的视觉小说《虹彩都市》（KOUSAI TOSHI）12 月 21 日在 Steam 发售，appid 4838120。作品由《LUNARiA》编剧松山刚与初音未来角色设计 KEI 担纲，主打无分支线性叙事、1920×1080 画面与日英简中三语，支持 Steam Deck 触屏。",
      "source": "Steam 商店",
      "date": "2026-12-21",
      "url": "https://store.steampowered.com/app/4838120/KOUSAI_TOSHI/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4838120/c4a4aa3a701f02c9830c75a270dd1b4ef1bcfff9/capsule_616x353.jpg?t=1797818424",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "视觉小说",
        "Key",
        "Steam"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 21 日发售，appid 4838120，开发/发行 VISUAL ARTS/Key",
            "无分支线性叙事，定位接近电影或小说",
            "支持 1920×1080、日英简中三语，日语全语音，兼容 Steam Deck 触屏"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "线性叙事不靠分支取胜，而靠演出与节奏。看这类作品时，注意它如何把 AR 设定压缩成单一情感钩子，这对小体量叙事项目比堆选项更实用。"
        }
      ]
    },
    {
      "id": "ga-night-portable",
      "category": "games",
      "subcategory": "新游发售",
      "title": "《Night Portable》把 2D 掌机小游戏塞进 3D 恐怖值班：双屏玩法复用同一份张力",
      "summary": "Pumpkin Miso Studio 的夜班生存恐怖游戏《Night Portable》12 月 21 日在 Steam 发售，首周七折。玩家在 2000 年代二手游戏店值夜班，擦地补货时还要躲避 stalker；用复古 2D 掌机小游戏赚取道具，镜头一离开，店里的威胁仍在移动。",
      "source": "Games Press",
      "date": "2026-12-21",
      "url": "https://www.gamespress.com/en-GB/Night-Portable-launches-December-21-on-Steam",
      "image": "",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "恐怖",
        "玩法融合",
        "Steam"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 21 日 Steam 发售，首周 25% 折扣，提供免费试玩",
            "3D 店铺值班与 2D 掌机小游戏双线并行，掌机得分兑换道具",
            "被抓到时掌机屏幕出现裂纹，作为接近 Game Over 的进度提示",
            "完整版含横版冒险章节，日英双语界面与字幕"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“分心”做成核心机制：玩家越专注小游戏，越容易忽略真正的威胁。这种注意力竞争的玩法，比单纯堆 jump scare 更省成本也更难忘。"
        }
      ]
    },
    {
      "id": "ga-feral-prince",
      "category": "games",
      "subcategory": "玩法设计",
      "title": "《Feral Prince》用扑克牌型决定技能：把随机性做成可规划的成长树",
      "summary": "Honeyjam 的韩国民俗动作 Roguelite《Feral Prince》12 月 20 日在 Steam 发售，单人演示覆盖前 10 个房间，完整版含 100 个区域、7 名可玩英雄与 8 个 2—4 人合作关卡。战斗掉落 Soul Tiles，凑成两到五张的扑克牌型即可选择或强化技能，实机演示里用 4—8 顺子解锁 Azure Dragon。",
      "source": "Games Press",
      "date": "2026-12-20",
      "url": "https://www.gamespress.com/en-GB/A-poker-straight-can-unlock-the-Azure-Dragon-in-Korean-folklore-action",
      "image": "",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "Roguelite",
        "牌型",
        "合作"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 20 日 Steam 发售，免费单人试玩，完整版含 100 区域与 7 名英雄",
            "Soul Tiles 凑成 2—5 张牌型可选技能，示例用 4—8 顺子解锁 Azure Dragon",
            "8 个在线合作关卡要求同时站上符文、连击破盾与复活队友",
            "发行方说明部分美术、音乐与配音使用生成式 AI"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "牌型规则把随机掉落转成可预期的目标，玩家会主动“凑”而不是被动接受。设计随机成长时，给玩家一个可规划的中间目标，往往比扩大掉落池更有效。"
        }
      ]
    },
    {
      "id": "ga-steam-34823",
      "category": "games",
      "subcategory": "平台观察",
      "title": "Steam 年上架 34823 款游戏：AI 披露占比 43.7%，审核等待最长 12 个工作日",
      "summary": "SteamDB 数据显示，截至 2026 年 12 月 21 日 Steam 今年已上架 34823 款游戏，首次突破 3 万款，累计达 157158 款。2025 年为 21137 款，同比增长约 64.7%；11 月单月上架 6057 款。今年发布的游戏中有 15220 款主动披露使用生成式 AI，占比 43.7%。审核等待一度从 3—5 个工作日延长到最长 12 个工作日。",
      "source": "游民星空",
      "date": "2026-12-21",
      "url": "https://www.gamersky.com/news/202612/2276786.shtml",
      "image": "",
      "badge": "数据",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "Steam",
        "平台生态",
        "AI 披露"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "截至 12 月 21 日今年上架 34823 款，累计 157158 款",
            "2023 年 13992 款、2024 年 18398 款、2025 年 21137 款，2026 年同比约增 64.7%",
            "11 月单月 6057 款，12 月前 21 天 3218 款",
            "15220 款主动披露使用生成式 AI，占 43.7%；审核等待最长 12 个工作日"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "供给暴增把“被发现”变成比“做出来”更难的问题。上架前先想清楚一句话卖点与可试玩的核心循环，比再堆一层内容更划算。"
        }
      ]
    },
    {
      "id": "ga-shenli-playtest",
      "category": "games",
      "subcategory": "试玩观察",
      "title": "《神力有限公司》开放 2 小时完整流程测试：把职场 KPI 做成卡牌循环",
      "summary": "一寺游戏开发、机核发行的神明职场肉鸽卡牌《神力有限公司》12 月 21 日至 2027 年 1 月 10 日在 Steam 开启限时公开测试。版本含 11 场普通战斗、3 场 Boss 战与各类职场事件，单局约 2 小时；玩家用卡牌降低凡人执念换取信仰，达成 KPI 后进入下一份工作，还可用薪水在售货机买牌、用复印机多印牌。",
      "source": "腾讯新闻 / 机核",
      "date": "2026-12-21",
      "url": "https://news.qq.com/rain/a/20261221A0G1KQ00",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-22-ga-shenli.jpg",
      "badge": "试玩",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "卡牌",
        "Playtest",
        "叙事"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "Playtest 时间 12 月 21 日至 2027 年 1 月 10 日，单局约 2 小时",
            "含 11 场普通战斗与 3 场 Boss 战，内容量相当于完整 Demo",
            "核心循环：降执念、收信仰、达成 KPI，间隙可买牌与强化",
            "测试版使用部分临时美术素材，卡牌强度仍在调整"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 KPI 直接变成关卡目标，让题材和机制互相解释，是小体量作品建立辨识度的有效办法。测试期主动标注临时美术与数值调整，也能降低评价偏差。"
        }
      ]
    },
    {
      "id": "ga-hulin-backrooms",
      "category": "games",
      "subcategory": "独立新作",
      "title": "《Hulin Backrooms RPG》用文字合作承载百层迷宫：1—8 人共享饥渴与理智",
      "summary": "狐之旅工作室开发的文字驱动合作 RPG《Hulin Backrooms RPG》12 月 21 日在 Steam 发售，支持 1—8 人合作，关卡改编自 Backrooms Wiki，玩家需同时管理饥饿、口渴与理智，并在有限背包里做取舍。开发方披露英语文本由 AI 翻译，运行时不生成内容。",
      "source": "Steam 商店",
      "date": "2026-12-21",
      "url": "https://store.steampowered.com/app/5661450/Hulin_Backrooms_RPG/",
      "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5661450/323e069aff2d46392b8657e0c3c6c43dcdda0cb5/capsule_616x353.jpg?t=1797851865",
      "badge": "新作",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "合作",
        "文字 RPG",
        "AI 披露"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "12 月 21 日发售，appid 5661450，1—8 人合作，支持 LAN 与跨平台多人",
            "数百个层级改编自 Backrooms Wiki，含多重结局与五种难度",
            "每局获得记忆碎片，可兑换装备与关卡明信片带入下一局",
            "开发方声明英语文本由 AI 翻译，运行时不生成内容"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "文字载体让多人协作的成本大幅下降，同时保留“一起决策”的紧张感。对独立团队来说，先选能承载核心体验的最低媒介，再补美术，通常比反过来更稳。"
        }
      ]
    },
    {
      "id": "co-ggj-artdico",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "GGJ 2027 深圳 ARTDiCO 站公布赞助与赛程：不提前组队，现场破冰找队友",
      "summary": "Global Game Jam 2027 深圳 ARTDiCO 站 12 月 17 日更新公告：活动在深圳前海举行，1 月 22 日 13:30 签到并用桌游破冰组队，17:00 开启 48 小时开发，1 月 24 日 17:00 提交作品并路演。官方称不提前组队，现场提供 AI 游戏策划与 Vibe Coding 小课堂；Hyper3D 给每位参赛者 120 积分，腾讯游戏学堂提供获奖周边。页面信息栏标注费用 128 元、容量 60 人。",
      "source": "Global Game Jam 官方站点",
      "date": "2026-12-17",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-artdico",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "GGJ 2027",
        "深圳",
        "Game Jam"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "1 月 22 日签到组队并开赛，1 月 24 日 17:00 提交、路演与颁奖",
            "不提前组队，现场用桌游破冰；设 AI 策划与 Vibe Coding 小课堂",
            "Hyper3D 提供 120 积分，腾讯游戏学堂提供获奖者限定周边",
            "站点信息栏标注 18+、费用 128 元、容量 60 人、48 小时开发"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "“现场组队”把社交成本前置，适合第一次参加 Jam 的学生：先找到人，再谈技术栈。报名前按官方页面核对费用与容量，别依赖往年的免费印象。"
        }
      ]
    },
    {
      "id": "co-ggj-staffordshire",
      "category": "contest",
      "subcategory": "赛事·Game Jam",
      "title": "GGJ 2027 英国 Staffordshire 站开放 18+ 报名：提供设备与混合参赛",
      "summary": "Global Game Jam 2027 University of Staffordshire 站由游戏开发社团与学院合办，活动时间为 2027 年 1 月 29 日 19:00 至 1 月 31 日 19:00，面向 18 岁以上参与者，免费、容量 150 人。站点 48 小时开放，提供电脑与登录账号，也支持远程加入 Discord 社区；开场设专门的组队环节。",
      "source": "Global Game Jam 官方站点",
      "date": "2026-12-16",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-university-staffordshire",
      "image": "",
      "badge": "赛事",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 84,
      "tags": [
        "GGJ 2027",
        "海外站点",
        "组队"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "1 月 29 日 19:00 至 1 月 31 日 19:00，48 小时开放",
            "18+ 免费参加，容量 150 人，提供电脑与远程 Discord 支持",
            "开场设组队环节，无团队也可现场找到队友",
            "主办方 Staffordshire Games Institute 曾连续两年获 TIGA 最佳教育机构"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "海外站点的混合参赛与设备提供降低了跨国参与门槛。想积累国际合作经历的开发者，可以先检查是否接受远程加入，再决定要不要办签证。"
        }
      ]
    },
    {
      "id": "co-tuyou-27",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "途游游戏 27 届秋招进入倒计时：客户端、U3D、游戏 AI 算法同批在招",
      "summary": "华中师范大学就业信息网发布途游游戏 27 届秋招提醒，网申预计 12 月底截止。岗位覆盖游戏 AI 算法、客户端/后端/U3D/运维/Cocos/C++/Python 开发，以及策划、发行、美术与职能方向；工作地包括北京、上海、广州、深圳、长沙与成都，公告标注平均综合薪酬 18—30k/月、13—16 薪。",
      "source": "高校就业信息网",
      "date": "2026-12-19",
      "url": "https://ccnu.91wllm.cn/campus/view/id/1020364",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "27 届校招",
        "客户端",
        "游戏 AI"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "网申预计 12 月底截止，公告提醒尽快投递",
            "技术岗含游戏 AI 算法、客户端/后端/U3D/Cocos/C++/Python 开发与运维测试",
            "工作地覆盖北京、上海、广州、深圳、长沙、成都",
            "公告标注平均综合薪酬 18—30k/月、13—16 薪，含京户机会"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "“预计 12 月底截止”属于公告口径，投递前要回官方网申页确认具体日期。对 27 届来说，把技术栈与岗位名对齐，比海投更能提高简历命中率。"
        }
      ]
    },
    {
      "id": "co-youzu-intern",
      "category": "contest",
      "subcategory": "招聘·实习",
      "title": "游族网络开放 Cocos 客户端开发实习：2027 届可投，明确要求探索 AI 辅助研发",
      "summary": "一则 12 月 18 日的实习岗位信息显示，游族网络招聘游戏客户端开发实习生（Cocos 方向），面向 2027 届本科及以上。工作包括基于 Cocos Creator 与 TypeScript 实现 UI 与玩法模块、参与资源加载与内存管理优化，并明确要求探索 AI 在代码开发、问题排查与功能验证中的应用。",
      "source": "面试马招聘信息",
      "date": "2026-12-18",
      "url": "https://www.mianshima.com/job/83/605e9623-e628-4c34-9a2e-5eeec35f6486",
      "image": "",
      "badge": "招聘",
      "badgeType": "event",
      "readTime": 5,
      "hotScore": 83,
      "tags": [
        "实习",
        "Cocos",
        "TypeScript"
      ],
      "content": [
        {
          "title": "关键事实",
          "type": "list",
          "items": [
            "岗位面向 2027 届本科及以上，地点上海，12 月 18 日发布",
            "基于 Cocos Creator 与 TypeScript 做 UI、玩法模块与版本迭代",
            "参与资源加载、内存管理、运行效率与兼容性优化",
            "要求探索 AI 工具辅助代码开发、问题排查与功能验证"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把“探索 AI 辅助研发”写进实习职责，说明这已经不是加分项而是基础预期。准备面试时，除了 Cocos/TS 基础，最好带一个能讲清楚 AI 参与边界的小项目。"
        }
      ]
    }
  ]
};
