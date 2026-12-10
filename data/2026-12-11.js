window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2026-12-11",
    "weekday": "星期五",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2026-12-11 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "IGN 2026 年度游戏授予《GTA6》，团队票 89.7%；《鬼武者：剑之道》击败《影之刃零》获最佳动作",
      "CDPR、PlayStation 同日表态：AI 用于开发提效，玩家看到的一切由人创造",
      "虚幻引擎 5.9 试水浏览器运行；MetaHuman Animator 全管线开放给 AI 与 Python",
      "Godot 4.8 正式版发布，400 名贡献者、2000+ 提交；Unity 6000.7.0f1 落地",
      "Claude Duet 结束预览开放 150 多国；CS2 专用模型 Syte-80M 强化学习胜率 75.7%",
      "GGJ 2027 开放报名（1/25–31）；多益冬招、畅游 27 届校招与网易 π 计划同步进行"
    ],
    "engineStatus": [
      {
        "name": "Unity",
        "type": "引擎",
        "status": "6000.7.0f1 于 12/9 发布，6.7 LTS 进入可商用补丁线，提供 CoreCLR 迁移检查",
        "badge": "6.7 LTS",
        "color": "#3f51b5"
      },
      {
        "name": "Unreal Engine",
        "type": "引擎",
        "status": "5.9 引入 WebAssembly/WebGPU 实验性浏览器构建与自动启动的 Unreal MCP",
        "badge": "UE 5.9",
        "color": "#0f172a"
      },
      {
        "name": "Godot",
        "type": "引擎",
        "status": "4.8 正式版发布，新增 Trail3D、纹理流式加载与 VisualShader 节点组",
        "badge": "4.8",
        "color": "#478cbf"
      },
      {
        "name": "Defold",
        "type": "引擎",
        "status": "1.14.2 默认 Vulkan（Linux）/DX12（Windows），JSON 解码最高快 6.64 倍",
        "badge": "1.14.2",
        "color": "#3d7f7f"
      },
      {
        "name": "GameMaker",
        "type": "引擎",
        "status": "LTS 2026.1 转向修 bug 优先，新增工作区拆分与 Prefab Builder",
        "badge": "LTS 26.1",
        "color": "#ff6b35"
      }
    ]
  },
  "hero": {
    "id": "hero-ign-goty",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "今日头条",
    "title": "IGN 把 2026 年度游戏给了《GTA6》，团队票近九成",
    "summary": "IGN 12 月 10 日公布 2026 游戏大奖，《GTA6》以 89.7% 团队选票拿下年度最佳游戏，并以 55.6% 得票摘最佳动作冒险；《鬼武者：剑之道》击败《影之刃零》获最佳动作游戏，《塞尔达传说：时之笛 重制版》拿下重制与平台独占两项。年度游戏由 IGN 内部团队投票、非读者票选，近九成共识在口味分散的评审中并不常见。",
    "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-11-hero-ign-goty.jpg",
    "source": "IGN 2026 游戏大奖（腾讯新闻转述）",
    "url": "https://news.qq.com/rain/a/20261210A0D62900",
    "content": [
      {
        "type": "text",
        "title": "奖项结果",
        "text": "年度最佳游戏《GTA6》（89.7%），最佳动作冒险《GTA6》（55.6%），最佳动作《鬼武者：剑之道》，最佳角色扮演《黎明行者之血》，最佳重制/复刻与最佳平台独占均为《塞尔达传说：时之笛 重制版》。12 月 8 日 GameSpot 亦把《GTA6》评为年度游戏，GamesRadar+ 与 Collider 同样列为年度第一。"
      },
      {
        "type": "text",
        "title": "背景",
        "text": "《GTA6》11 月 19 日登陆 PS5 与 Xbox Series X|S。此次榜单由 IGN 内部团队投票产生，与读者票选的 TGA 玩家之声属两套口径，引用时应分清。"
      },
      {
        "type": "text",
        "title": "学习观察",
        "text": "多家媒体把年度荣誉集中到同一款开放世界作品，说明「体量+技术展示+持续更新」的组合正在成为评委的默认高分项；小团队更该从「哪一项做到极致」而非「全都要」里找定位。"
      }
    ],
    "date": "2026-12-10"
  },
  "items": [
    {
      "id": "in-cdpr-ai",
      "category": "industry",
      "subcategory": "大厂动向",
      "title": "CDPR 承认在研内部 AI 工具，同时强调玩家看到的一切出自人手",
      "summary": "CD Projekt Red 12 月 10 日回应《巫师 4》《赛博朋克 2》使用生成式 AI 的争议，称正开发内部 AI 工具提升效率，但「玩家看到和体验的一切都由人创造」。同一天 PlayStation 也给出类似口径：AI 用于开发流程提效，不是替代人的工具。两家头部厂商在 TGA 前夕同步划出边界。",
      "image": "https://assetsio.gnwcdn.com/geralt-witcher-3-remastered.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Eurogamer",
      "url": "https://www.eurogamer.net/cd-projekt-red-the-witcher-4-cyberpunk-2-gen-ai-made-by-people",
      "badge": "企业动态",
      "content": [
        {
          "type": "text",
          "title": "表态要点",
          "text": "CDPR 把 AI 定位为内部效率工具，对外承诺成品内容的人工创作属性；PlayStation 的说法几乎同构，强调 AI 提效而非替人。"
        },
        {
          "type": "text",
          "title": "争议背景",
          "text": "此前《巫师 3》DLC 的 AI 素材曾引发玩家反弹，Paradox 也就《十字军之王 3》DLC 争议解释过 AI 在开发流程中的使用边界。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「用 AI 但说清用在哪」正在成为大厂的公关刚需。对独立团队，与其模糊处理，不如在制作早期就把 AI 辅助环节与人工创作边界写进流程说明，避免成品阶段被动回应。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "in-playstation-ai",
      "category": "industry",
      "subcategory": "大厂动向",
      "title": "PlayStation 把 AI 写进开发流程，口径是提效不是替人",
      "summary": "GamesIndustry.biz 12 月 10 日报道，PlayStation 已在开发工作流中使用 AI 工具提升效率，官方强调的是「不是替代人的工具」。这与当天 CDPR、Paradox 的表态形成一组同向信号：AI 进入生产管线已是大势，但厂商都在争夺「人仍是创作主体」的表述权。",
      "image": "https://assetsio.gnwcdn.com/mahtab-mashuq-tonmoy-2eVNoI2omxE-unsplash.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "GamesIndustry.biz",
      "url": "https://www.gamesindustry.biz/playstation-using-ai-tools-in-development-workflow-to-improve-efficiency-not-as-a-tool-to-replace-people",
      "badge": "企业动态",
      "content": [
        {
          "type": "text",
          "title": "核心信息",
          "text": "PlayStation 确认 AI 工具进入开发流程，用途集中在效率环节；官方措辞刻意与「替代创作者」切割。"
        },
        {
          "type": "text",
          "title": "行业语境",
          "text": "同日 CDPR 就《巫师 4》争议表态、Paradox 就 DLC 争议解释 AI 使用，三家口径高度一致，说明这已是可预期的行业沟通模板。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "工具进管线与作品署名的界限，未来大概率会变成招聘和外包合同里的明确条款。提前把这些写清楚，比事后澄清更省成本。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "in-valve-antitrust",
      "category": "industry",
      "subcategory": "监管",
      "title": "Valve 的 Steam 垄断诉讼明年进入庭审，打了五年多",
      "summary": "Rock Paper Shotgun 12 月 9 日报道，围绕 Valve 与 Steam  alleged 垄断的的反垄断诉讼在推进五年多后，将于明年正式开庭审理。案件聚焦 Steam 在 PC 游戏分发市场的地位与抽成规则，结果可能影响平台与开发者之间的分成格局。",
      "image": "https://assetsio.gnwcdn.com/steam_ROoZJs3.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Rock Paper Shotgun",
      "url": "https://www.rockpapershotgun.com/after-half-a-decade-in-the-making-the-antitrust-lawsuit-against-valve-over-their-alleged-steam-monopoly-is-getting-put-to-trial-next-year",
      "badge": "行业监管",
      "content": [
        {
          "type": "text",
          "title": "案件进展",
          "text": "诉讼已持续五年多，2027 年进入庭审阶段；争议核心是 Steam 的市场支配地位与其对开发者的条款。"
        },
        {
          "type": "text",
          "title": "观察角度",
          "text": "庭审若触及抽成或分发条款，中小发行商的渠道策略会重新算账；在这之前把发行渠道做成多平台组合，比押注单一商店更稳妥。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "分发平台的规则不是恒定背景板。把「平台费率变化」当成项目风险项来管理，是这类长周期诉讼给开发者的现实提醒。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "in-sony-discs",
      "category": "industry",
      "subcategory": "发行",
      "title": "索尼给发行商划了新游戏订盘的最后期限",
      "summary": "GamesIndustry.biz 12 月 10 日报道，索尼已向发行商下达为新款 PlayStation 游戏订购实体光盘的截止时间。在数字版占比持续上升的背景下，这一时限直接影响实体版的排产与零售备货，也被解读为实体介质进一步收缩的信号。",
      "image": "https://assetsio.gnwcdn.com/PS5-rafal-jedrzejek-unsplash.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "GamesIndustry.biz",
      "url": "https://www.gamesindustry.biz/sony-issues-deadline-for-publishers-to-order-discs-for-new-playstation-games",
      "badge": "行业发行",
      "content": [
        {
          "type": "text",
          "title": "事件要点",
          "text": "索尼要求发行商在限定时间内确认实体盘订量，逾期将影响新作的实体版供应；Eurogamer 也报道称这一截止点距发售已不足一年。"
        },
        {
          "type": "text",
          "title": "趋势判断",
          "text": "实体与数字的比重继续向数字倾斜，收藏版、限量版因此更依赖提前锁量。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "对做实体周边的团队，排产提前量正在被压缩；把「是否出盘」当成发行节奏的上游决策，而不是发售前的附属选项，才不会被动。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "in-fateless",
      "category": "industry",
      "subcategory": "工作室",
      "title": "从游戏 YouTuber 到工作室：Fateless 先攒社区再做游戏",
      "summary": "GamesIndustry.biz 12 月 10 日刊文拆解 Fateless 的成长路径：团队先以内容创作者身份积累受众，再围绕这批社区做游戏，把「先有社区、再有产品」走成一条可复制的独立工作室路线。",
      "image": "https://assetsio.gnwcdn.com/Shamash.png?width=1200&height=630&fit=crop&enable=upscale",
      "source": "GamesIndustry.biz",
      "url": "https://www.gamesindustry.biz/from-games-youtuber-to-game-dev-studio-how-fateless-built-a-community-first-then-made-a-game-for-them",
      "badge": "团队经营",
      "content": [
        {
          "type": "text",
          "title": "路径复盘",
          "text": "团队先靠内容建立稳定受众与信任，再转化为首批玩家与反馈源，降低了冷启动时的买量依赖。"
        },
        {
          "type": "text",
          "title": "可迁移性",
          "text": "这条路径的前提是内容本身有独立价值，单纯拿开发花絮引流很难复制。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "社区不是发行阶段的放大器，而可以是立项之前的验证场。先确认「有人愿意持续看」再决定「要不要做」，是降低试错成本的一种顺序。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "in-bafta-longlist",
      "category": "industry",
      "subcategory": "奖项",
      "title": "BAFTA 游戏奖长名单公布，《Horses》《Mixtape》与《GTA6》同列",
      "summary": "GamesIndustry.biz 12 月 10 日报道，2026 年 BAFTA 游戏奖长名单出炉，《Horses》《Mixtape》《Big Walk》《Galactic Racer》与《GTA6》《塞尔达传说：时之笛 重制版》等一同入围。长名单阶段覆盖作品面更广，是观察年度独立作品与主流作品分布的窗口。",
      "image": "https://assetsio.gnwcdn.com/2271839119_8lBEeTo.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "GamesIndustry.biz",
      "url": "https://www.gamesindustry.biz/bafta-game-awards-longlist-includes-horses-mixtape-big-walk-and-galactic-racer-alongside-gta-6-and-ocarina-of-time",
      "badge": "行业奖项",
      "content": [
        {
          "type": "text",
          "title": "名单看点",
          "text": "长名单同时纳入实验性作品与商业大作，独立作品的曝光通道比短名单阶段更宽。"
        },
        {
          "type": "text",
          "title": "用途提示",
          "text": "长名单不等于提名，后续还有评审轮次，引用时应区分阶段。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "想判断一年里「哪些方向被认真做出来了」，长名单往往比颁奖夜更有信息量——它记录的是广度，而不是最终口味。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "en-defold-1142",
      "category": "engine",
      "subcategory": "引擎更新",
      "title": "Defold 1.14.2 发布：Linux 默认走 Vulkan，JSON 解码大幅提速",
      "summary": "Defold 官方论坛 12 月发布 1.14.2：Linux 默认图形后端改为 Vulkan、OpenGL 保留为回退，Windows 默认 DirectX 12；Lua CJSON 换为 Defold 自研 JSON 实现，大文件解码在 macOS 约快 1.29 倍、WASM 约快 6.64 倍，并修复 WebGPU 绑定组缓存增长与视口原点问题。",
      "image": "https://forum-defold-uploads.b-cdn.net/optimized/3X/0/1/013c92d99f35c0a5ae62221d0dc33f93f004ffe0_2_1024x704.jpeg",
      "source": "Defold 官方论坛",
      "url": "https://forum.defold.com/t/defold-1-14-2-has-been-released/83657/1",
      "badge": "引擎版本",
      "content": [
        {
          "type": "text",
          "title": "主要变更",
          "text": "Linux 默认 Vulkan、Windows 默认 DX12；新增 HDR 纹理、多模型动画同时播放、弧形文字与 Box2D 3.2.0；内置 Amazon S3 Live Update 发布被移除，改为 Zip/Folder 输出。"
        },
        {
          "type": "text",
          "title": "性能修复",
          "text": "WebGPU 绑定组缓存改为几何增长并释放超过八帧未用的组，修复非零原点视口导致的尺寸异常；分析器线程退出时释放采样缓冲，避免长时间运行内存增长。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "补丁版里最有价值的往往不是新功能，而是这类「长时间运行后变慢」的修复——它们直接决定 Web 游戏能不能稳定跑满一场。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "en-unity-6007f1",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Unity 6000.7.0f1 正式版落地，6.7 LTS 进入可商用补丁线",
      "summary": "Unity Releases 显示 6000.7.0f1 于 12 月 9 日发布，变更集 ea2b73bb28cf，累计 2510 条发布说明。作为 6.7 LTS 的正式修复版，它承接 Surface Cache GI、神经纹理压缩、Unity CLI 与 CoreCLR 迁移工具，并为 Unity 7 过渡列出 Mono 依赖检查清单。",
      "image": "https://unityreleases.com/brand/social-preview-gearbox.png",
      "source": "Unity Releases",
      "url": "https://unityreleases.com/releases/6000.7.0f1?lanes=fix",
      "badge": "引擎版本",
      "content": [
        {
          "type": "text",
          "title": "版本事实",
          "text": "6000.7.0f1 属 LTS 线，12 月 9 日发布，build score 63；修复覆盖 2D 渲染、WebGL、Vulkan 副屏输入等多处。"
        },
        {
          "type": "text",
          "title": "已知问题",
          "text": "Burst 在 MPPM 虚拟玩家进入播放模式时被强制禁用；Accelerator V2 目前仅限从 Hub 启动的项目，命令行或 -batchmode 启动不可用。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "从 beta 到 f1 的这段路，真正该看的是「已知问题」而非修复数量——CI 用 batchmode 的团队尤其要先确认 Accelerator 限制再升级。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "en-metahuman-59",
      "category": "engine",
      "subcategory": "引擎工具",
      "title": "MetaHuman 5.9 把整条 Animator 管线开放给 AI 智能体和 Python",
      "summary": "Epic 12 月 10 日随 UE 5.9 发布 MetaHuman 5.9：素材导入、视频/深度/音频处理表演、校准到动画导出，每个阶段都能由 AI 智能体或 Python 脚本驱动；无标记动作捕捉新增倾斜校正与 SMPL-FN 骨架，指关节对齐与重定向更干净。",
      "image": "",
      "source": "Epic Developer Community Forums",
      "url": "https://forums.unrealengine.com/t/metahuman-5-9-released/2880278/1",
      "badge": "引擎工具",
      "content": [
        {
          "type": "text",
          "title": "能力范围",
          "text": "整条 MetaHuman Animator 管线脚本化；同一套控制开放给 Unreal AI 助手、MCP 客户端与 Python。官方示例是让智能体「把今天拍摄的所有条次处理到这个 MetaHuman 上」。"
        },
        {
          "type": "text",
          "title": "限制条件",
          "text": "无标记捕捉插件仍为 Beta，仅支持一名表演者、固定机位与 Windows；Material 处理在本地完成，不上传云端。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "动捕从「逐条手动点」变成「可批量脚本化」，改变的是人力结构而非画质。中小团队要评估的不是能不能用，而是素材量与清洗时间是否足以摊薄搭建成本。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "en-ue59-browser",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "UE 5.9 试水浏览器运行：WebAssembly + WebGPU，但要源码构建",
      "summary": "Gaming.net 12 月 10 日梳理 UE 5.9：项目可打包为浏览器版本，经 WebAssembly 与 WebGPU 运行，初始实现使用移动渲染器，且需要源码构建与 C++ 项目，Chrome 体验最佳；Unreal MCP 改为随编辑器自动启动并在重启后保留会话。",
      "image": "",
      "source": "Gaming.net",
      "url": "https://www.gaming.net/unreal-engine-5-9-adds-experimental-browser-builds-and-ai-tools/",
      "badge": "引擎版本",
      "content": [
        {
          "type": "text",
          "title": "浏览器支持现状",
          "text": "分桌面与移动两档渲染层级，支持键鼠、手柄与触摸，可在 Windows/Mac/Linux 出 Web 包；完整桌面延迟渲染仍在调研。"
        },
        {
          "type": "text",
          "title": "配套变化",
          "text": "Unreal Assistant 可接 Claude Code、Codex、Cursor 等外部智能体；Unreal Canvas 生成图/网格/视频，模型密钥由开发者自备；EULA 允许公开分发引擎源码，免席位营收门槛提到 1000 万美元。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "「能跑浏览器」和「能当主发布渠道」是两回事。源码构建加 C++ 项目的门槛，说明这更像给已有工程的技术选项，而不是轻量创作者的捷径。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "en-gamemaker-lts",
      "category": "engine",
      "subcategory": "引擎维护",
      "title": "GameMaker LTS 2026.1 转向修 bug 优先，工作区可拆分",
      "summary": "GameMaker 官方博客 12 月 1 日说明 LTS 2026.1：聚焦稳定性与各平台 SDK 更新，新增工作区拆分、Prefab Builder 与更好的预制体支持；同时把 Beta 改为工作日夜间自动构建、人工复核后发布，并明确后续把新 bug 修复提到新功能之前。",
      "image": "",
      "source": "GameMaker 官方博客",
      "url": "https://gamemaker.io/en/blog/lts-update-nightly-beta",
      "badge": "引擎维护",
      "content": [
        {
          "type": "text",
          "title": "版本要点",
          "text": "LTS 2026.1 更新 SDK 可能需要调整 Preferences/Game Options；新增拆分工作区、Prefab Builder 与字体编辑器等改进。"
        },
        {
          "type": "text",
          "title": "流程变化",
          "text": "2026.2 Beta 纳入工作分支已合并的修复，每工作日早上发布经自动化与人工复核的构建；bug 修复优先级高于新功能。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把「修 bug 优先于加功能」写进公开路线图，是对长期项目用户的承诺。选型时这类流程信号，往往比单次版本号更能预测后续维护质量。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "en-godot-48-stable",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Godot 4.8 正式发布：400 名贡献者、2000 多次提交",
      "summary": "PlayingTux 12 月 10 日报道，Godot 4.8 正式版发布，距 4.7.2 维护版不到四个月，含 2000 多次提交、400 名贡献者。新增 Trail3D 拖尾节点、纹理流式加载、Control 节点音效、主屏可像普通停靠栏移动关闭，以及 Android SDK 管理器与模糊搜索 API。",
      "image": "https://playingtux.com/images/field/image/godot_47_logo.png",
      "source": "PlayingTux（Godot 官方发布说明转述）",
      "url": "https://playingtux.com/en/articles/2026/12/godot-48-released/",
      "badge": "引擎版本",
      "content": [
        {
          "type": "text",
          "title": "主要特性",
          "text": "Trail3D 支持按时长或距离计算生命周期、广告牌模式与世界空间 UV 固定；纹理按相机距离在内存预算内分级加载；VisualShader 引入可复用节点组。"
        },
        {
          "type": "text",
          "title": "迁移提醒",
          "text": "官方明确存在破坏性变更，升级前应先读迁移指南；.NET 版本最低要求从 .NET 8 提到 .NET 10。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "特性型版本的价值在「少写多少自定义代码」。Trail3D 与主屏停靠这类内置化，省下的正是小团队最容易低估的维护成本。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "os-opengame",
      "category": "opensource",
      "subcategory": "AI 游戏工具",
      "title": "nexu-io/opengame：把编码智能体变成全栈游戏工作室",
      "summary": "GitHub 12 月热榜项目 opengame 自述为首个开源全栈「超级游戏智能体」，把 DeepSeek、Claude Code、Codex 等编码智能体组织成游戏工作台，内置 25 款可二创游戏模板，支持把 3D 与小游戏发布到微信、抖音、TikTok、itch.io 等渠道。截至 12 月 10 日约 6478 星，近一周在多个游戏类热榜居前。",
      "image": "https://opengraph.githubassets.com/1/nexu-io/opengame",
      "source": "GitHub: nexu-io/opengame",
      "url": "https://github.com/nexu-io/opengame",
      "badge": "开源热榜",
      "content": [
        {
          "type": "text",
          "title": "项目定位",
          "text": "把 20 多种编码智能体接成「AI 版 Unity/Unreal」，提供模板复用、换皮与发布变现全链路；Apache-2.0 许可。"
        },
        {
          "type": "text",
          "title": "关注点",
          "text": "模板与发布渠道是它相对通用智能体框架的差异点；真正的产出质量仍取决于底层模型与使用者对玩法的判断。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这类工具把「做出来」的门槛压得很低，但把「做得好玩」的门槛原样留下——模板能省体力，省不掉设计判断。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "os-mudcrab",
      "category": "opensource",
      "subcategory": "引擎移植",
      "title": "Mudcrab-Team/mudcrab：用 Bevy 在 Rust 里重写《上古卷轴 5》",
      "summary": "GitHub 12 月新项目 mudcrab 是《上古卷轴 5：天际》的开源重写实现，用 Rust 与 Bevy 构建，社区关注点集中在大型商业游戏的引擎级复刻能走多远。上线后短期涨星明显（榜单显示 485 星、单日 +20 左右）。",
      "image": "https://opengraph.githubassets.com/1/Mudcrab-Team/mudcrab",
      "source": "GitHub: Mudcrab-Team/mudcrab",
      "url": "https://github.com/Mudcrab-Team/mudcrab",
      "badge": "开源热榜",
      "content": [
        {
          "type": "text",
          "title": "技术路线",
          "text": "Rust + Bevy + Luau 脚本，目标是从零重写开放世界 RPG 的核心系统。"
        },
        {
          "type": "text",
          "title": "合规提示",
          "text": "这类项目通常使用原作资源需自备，学习其架构与渲染实现即可，不涉及分发原游戏内容。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "大型游戏的开源重写是很好的架构教材：它把「模块怎么切、状态怎么管」这些在小项目里被掩盖的问题，直接摊开给你看。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "os-raea",
      "category": "opensource",
      "subcategory": "AI 渲染",
      "title": "shinyobjectz/raea：用 React/TypeScript 描述视频、3D 与游戏",
      "summary": "GitHub 12 月热榜项目 raea（Render Anything Engine）走「AI 描述 → 代码化渲染」路线：把视频、动态图形、3D 与游戏写成 React/TypeScript 组件，在自己的 GPU 上渲染，后端为 Rust + Bevy，支持 macOS、Linux 与 Windows。",
      "image": "https://opengraph.githubassets.com/1/shinyobjectz/raea",
      "source": "GitHub: shinyobjectz/raea",
      "url": "https://github.com/shinyobjectz/raea",
      "badge": "开源热榜",
      "content": [
        {
          "type": "text",
          "title": "设计思路",
          "text": "把渲染产物表达为代码组件，便于版本控制、参数化与智能体生成；本地 GPU 渲染避免云端排队。"
        },
        {
          "type": "text",
          "title": "适用面",
          "text": "更适合动态图形与可复用的程序化内容，重度 3A 玩法仍需专门引擎配合。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把创作产物变成可 diff 的代码，是这波工具共同的底层思路——工程化习惯正在从后端蔓延到画面生产。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "os-pixelcore",
      "category": "opensource",
      "subcategory": "素材工具",
      "title": "xikhar/pixelcore：专门做像素画的智能体技能",
      "summary": "GitHub 12 月新项目 pixelcore 是一个用于生成像素画游戏与动画的 Agent Skill，短期涨到约 2300 星。它把像素美术的约束（有限色板、逐帧规律）固化进智能体工作流，回应了生成式工具在像素风上容易画糊的老问题。",
      "image": "https://opengraph.githubassets.com/1/xikhar/pixelcore",
      "source": "GitHub: xikhar/pixelcore",
      "url": "https://github.com/xikhar/pixelcore",
      "badge": "开源热榜",
      "content": [
        {
          "type": "text",
          "title": "问题定位",
          "text": "像素画对色板、锯齿与帧间一致性要求严格，通用图像模型常在这些细节上失手。"
        },
        {
          "type": "text",
          "title": "使用方式",
          "text": "作为智能体技能接入编码助手，生成可直接进入游戏管线的精灵图与动画帧。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "与其等通用模型更聪明，不如把领域约束写成工具——这类小而专的技能，往往比大模型升级更快解决具体问题。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "os-mote",
      "category": "opensource",
      "subcategory": "智能体框架",
      "title": "slavingia/mote：2300 行纯 Python 的零依赖迷你智能体",
      "summary": "Gumroad 创始人 Sahil Lavingia 12 月 11 日开源 slavingia/mote（MIT）：核心约 2304 行 Python、17 个文件、纯标准库零依赖，CI 硬性卡在 2700 行以内。只保留 bash/read/edit/mcp 四个工具，把人设、记忆、技能、定时任务都做成普通文本文件。",
      "image": "https://opengraph.githubassets.com/1/slavingia/mote",
      "source": "GitHub: slavingia/mote",
      "url": "https://github.com/slavingia/mote",
      "badge": "开源热榜",
      "content": [
        {
          "type": "text",
          "title": "设计取舍",
          "text": "新目录固定上下文约 950 token，直指重型框架开局塞满工具列表、每轮白烧 token 的痛点；自带 OpenAI 兼容服务与定时触发。"
        },
        {
          "type": "text",
          "title": "实测数据",
          "text": "作者在仓库内置 6 项真实工单基准中，把总 token 从 933 万压到 295 万、花费从 23.23 美元压到 2.81 美元。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "行数上限是一种很少见但有效的工程约束：它逼着实现者把复杂度放到配置文件，而不是塞进框架代码。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "os-sculta",
      "category": "opensource",
      "subcategory": "3D 工具",
      "title": "wrong-nebula/sculta：1.2 MB 纯 Rust 无头建模引擎",
      "summary": "GitHubPlay 12 月 11 日热榜显示 wrong-nebula/sculta 是一个约 1.2 MB 的纯 Rust 3D 建模引擎，定位为无头版 Blender 替代：提供 B-rep 建模、CLI 与 MCP 服务器，面向 AI 智能体的程序化建模场景。",
      "image": "https://opengraph.githubassets.com/1/wrong-nebula/sculta",
      "source": "GitHub: wrong-nebula/sculta",
      "url": "https://github.com/wrong-nebula/sculta",
      "badge": "开源热榜",
      "content": [
        {
          "type": "text",
          "title": "定位",
          "text": "无 GUI、可被命令行与智能体直接调用的建模内核，适合批量生成与参数化几何。"
        },
        {
          "type": "text",
          "title": "生态位",
          "text": "与同作者的 forma 一脉相承：都瞄准渲染与建模能力作为可调用服务这一层。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "建模工具从给人点鼠标转向给智能体发指令，会重塑资产管线：可复现、可参数化的几何会比手工文件更容易进版本管理。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ai-claude-duet",
      "category": "ai",
      "subcategory": "智能体",
      "title": "Claude Duet 结束预览，主动式工作智能体开放 150 多国",
      "summary": "Anthropic 12 月 10 日（北京时间 11 日）宣布 Claude Duet 结束研究预览、取消候补名单，面向 150 多个国家和地区的 Pro/Max/Ultra/Team 用户开放。它默认搭载 Opus 5.5，有独立云端电脑与浏览器，能主动检查邮箱、日历、Slack 并推进任务，审批请求比预览期少约三分之一。",
      "image": "https://claude.com/resources/articles/claude-duet-waitlist-lifted/opengraph-image/og",
      "source": "Claude 官方",
      "url": "https://claude.com/resources/articles/claude-duet-waitlist-lifted",
      "badge": "AI 智能体",
      "content": [
        {
          "type": "text",
          "title": "能力边界",
          "text": "可连接市场 15000+ 连接器与插件，无连接器时用远程浏览器；能启动 Claude Code 会话并交互；付款、删除等高风险动作仍需人工批准。"
        },
        {
          "type": "text",
          "title": "开放范围",
          "text": "iOS/Android/Mac 与网页端；欧洲经济区、英国、瑞士暂未开放，企业版走私测。与 Claude、Claude Code 共享用量额度。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "主动式智能体把要不要做也接了过去，这对开发流程意味着：把任务边界与授权规则写清楚，比逐个指令更重要。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ai-syte80m",
      "category": "ai",
      "subcategory": "游戏 AI",
      "title": "CS2 专用模型 Syte-80M 用强化学习打到 75.7% 回合胜率",
      "summary": "中关村在线 12 月 10 日报道，7930 万参数的 CS2 专用模型 Syte-80M 在以强化学习为主的路径上，经 143 轮迭代后，对 Valve 最高难度机器人在 288 回合中赢下 218 回合（75.7%）；引入约 141 毫秒反应延迟后仍保持竞争力，代码与权重已公开。",
      "image": "https://doc-fd.zol-img.com.cn/t_s120x75/g8/M00/09/0B/ChMkLWsadeGIZuTIAABuI3xwFwkAAKlzgKO4PcAAG47647.jpg",
      "source": "中关村在线",
      "url": "https://game.zol.com.cn/1282/12822259.html",
      "badge": "AI 研究",
      "content": [
        {
          "type": "text",
          "title": "训练对比",
          "text": "先用 2178 场高水平比赛录像做模仿学习，对内置机器人回合胜率仅 11%、39 场无胜；转强化学习后能力跃升。"
        },
        {
          "type": "text",
          "title": "有趣的副作用",
          "text": "射击精度提升后投掷物使用反而下降 92%，单回合平均击杀从 0.31 升到 1.19——奖励直接击杀的机制让 AI 自发达成枪法优先风格。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "看录像学不会、自己试错才行，对游戏 AI 和选手训练同样成立：可验证的即时反馈，比大量被动样本更能塑造策略。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ai-kimi-k31",
      "category": "ai",
      "subcategory": "AI 创作",
      "title": "Kimi K3.1 Pro 上线：文字到多人联机 3D 游戏与高精度模型",
      "summary": "联想应用商店 12 月 10 日的 Kimi 更新说明显示，K3.1 Pro 模型强化了 3D 创作、编程与金融分析：可用文字、草图或参考图生成高精度 3D 模型，也能用简单描述生成含角色、关卡与战斗系统的多人联机 3D 游戏，并支持最多 300 个 Agent 并行处理 4000 步任务。",
      "image": "",
      "source": "联想应用商店（Kimi 更新说明）",
      "url": "https://lestore.lenovo.com/detail/L118682",
      "badge": "AI 工具",
      "content": [
        {
          "type": "text",
          "title": "能力清单",
          "text": "3D 建模与在线预览编辑、多人联机游戏生成、视觉编程（上传设计稿或录屏生成代码）、Agent 集群调度。"
        },
        {
          "type": "text",
          "title": "口径提示",
          "text": "以上为应用商店的产品说明，生成结果的可用度需实际验证，不宜直接等同于生产级资产。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "当一句话生成可玩原型成为标配，策划与程序的分工会前移：谁更会把玩法意图写成清晰约束，谁就能更快拿到可用原型。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ai-inkling2mini",
      "category": "ai",
      "subcategory": "模型训练",
      "title": "小型开源模型专攻 GPU 内核生成，单次正确率从 27% 提到 60%",
      "summary": "12 月 11 日 AI 日报整理：研究者 suhaaspk 对 Inkling 2 Mini 做单项后训练，专攻写完全融合、优化的 GPU 内核，一次性正确且快于 PyTorch 的比例从 27% 升到 60%，对比 Claude Opus 5.5 的 69%；允许两次修订后达到 79%，模型已发布到 Hugging Face。",
      "image": "https://qipbwgikkpuvgkthrgjz.supabase.co/functions/v1/og-image?id=f0093dc9-c479-4bae-9ece-617218af6169",
      "source": "Clauday AI Daily",
      "url": "https://clauday.com/article/f0093dc9-c479-4bae-9ece-617218af6169",
      "badge": "AI 研究",
      "content": [
        {
          "type": "text",
          "title": "数据口径",
          "text": "27% 到 60% 是一次性正确率；79% 是给两次修订后的结果，原文未提供 Opus 的同口径两次修订分数，不能直接对比。"
        },
        {
          "type": "text",
          "title": "同批研究",
          "text": "8B 的 BrickDiff-8B 仅用合成 Blender 渲染训练，就能在杂乱实拍场景识别被换掉的乐高零件，精确匹配率 91.7%，而多个前沿视觉模型为 0 到 15%。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "窄任务、强训练、可机械验证，正在成为小模型超越大模型的通用配方——渲染、着色器、资源检查这类有标准答案的环节尤其适合。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ai-agentclaw-radar",
      "category": "ai",
      "subcategory": "工具实测",
      "title": "mote 开源实测：把 agent 固定上下文压到约 950 token",
      "summary": "AgentClaw 12 月 11 日实测榜核验了 slavingia/mote：2304 行 Python、17 个文件、纯标准库零依赖，CI 硬限 2700 行只保留 bash/read/edit/mcp 四个工具；人设 SOUL.md、长期记忆 BODY.md、技能库与定时任务均为普通文本文件，目录隔离的 .env 自动脱敏。",
      "image": "https://www.agentclaw.net/og-default.png",
      "source": "AgentClaw",
      "url": "https://www.agentclaw.net/radar",
      "badge": "AI 工具",
      "content": [
        {
          "type": "text",
          "title": "工程细节",
          "text": "新目录固定上下文约 950 token；自带 OpenAI 兼容接口 mote serve 与定时触发 mote calendar run；支持 Claude/OpenAI/DeepSeek 与本地 Ollama。"
        },
        {
          "type": "text",
          "title": "实测结果",
          "text": "6 项真实工单基准总 token 从 933 万降到 295 万，费用从 23.23 美元降到 2.81 美元。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "固定上下文预算是一种被低估的优化：跑长期任务的智能体，成本曲线往往由每轮重复塞多少决定，而不是模型单价。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ai-growthyfai",
      "category": "ai",
      "subcategory": "AI 工具",
      "title": "Roblox、Google、Amazon 同期放工具：建游戏门槛继续下探",
      "summary": "Growthyfai 12 月 10 日整理：Roblox Build 12 月 8 日在美国上线，一句话提示生成可改可分享的移动游戏；Google Labs 的 Pillowfort 提供画布式 2D/3D 游戏创作、预览期免费用到 12 月 14 日；Amazon 开源权重模型 Ergo（1.1T 总参/55B 激活、100 万上下文）发布一周即在 Bedrock 与 OpenRouter 铺开。",
      "image": "",
      "source": "Growthyfai AI Daily",
      "url": "https://growthyfai.com/roblox-google-and-amazon-are-all-handing-you-ai-tools-heres-what-landed-and-how-to-try-it-%f0%9f%9b%a0%ef%b8%8f",
      "badge": "AI 工具",
      "content": [
        {
          "type": "text",
          "title": "工具状态",
          "text": "Pillowfort 直接发布到 Playground 的功能仍在未来数月计划中，尚未上线；Roblox Build 目前仅美国账户。"
        },
        {
          "type": "text",
          "title": "模型口径",
          "text": "Ergo 由 Jeff Bezos 在 X 与 Amazon 在 re:Invent 宣布，Bedrock 上约 400 tokens/秒，输入约 1 美元/百万 token。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "三家同期动作说明提示到原型已是大厂共识入口；真正拉开差距的会是导出、发布与变现链路是否打通，而不是生成速度。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "tu-unity-learn",
      "category": "tutorials",
      "subcategory": "官方路径",
      "title": "Unity Essentials 学习路径：从编辑器到第一个可玩项目",
      "summary": "Unity Learn 的 Unity Essentials 是官方入门路径，覆盖编辑器界面、场景与 GameObject、脚本基础到第一个可玩项目，是常青补位库里最适合零基础读者按步骤走完的一条线。对想系统补 Unity 的新生，它比零散视频更不容易漏环节。",
      "image": "",
      "source": "Unity Learn",
      "url": "https://learn.unity.com/pathway/unity-essentials",
      "badge": "学习路径",
      "content": [
        {
          "type": "text",
          "title": "内容结构",
          "text": "按路径式组织，学完一个模块再进下一个，适合边看边做。"
        },
        {
          "type": "text",
          "title": "搭配建议",
          "text": "与 Project Auditor、CoreCLR 迁移检查等 6.7 LTS 新工具结合看，能同时建立怎么搭与怎么维护的意识。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "入门阶段最大的浪费是工具反复切换。选一条官方完整路径走到底，再去看专题教程，效率通常更高。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "tu-catlike",
      "category": "tutorials",
      "subcategory": "图形编程",
      "title": "Catlike Coding：把渲染管线拆成一步步可复现的练习",
      "summary": "Catlike Coding 长期维护 Unity 系列手写教程，从渲染、光照到 Shader 与 SRP 逐层推进，代码随章节演进。作为常青补位库的老牌站点，它的价值在于把为什么这么写和改了会怎样同时讲清。",
      "image": "https://catlikecoding.com/unity/tutorials/banner.png",
      "source": "Catlike Coding",
      "url": "https://catlikecoding.com/unity/tutorials/",
      "badge": "图形教程",
      "content": [
        {
          "type": "text",
          "title": "适合人群",
          "text": "已经有 C# 基础、想真正理解 SRP 与光照管线的开发者。"
        },
        {
          "type": "text",
          "title": "阅读方式",
          "text": "建议跟着每章改代码并观察画面差异，而不是只读不写。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "手写一遍渲染管线带来的理解，远超调参数看效果——这也是它多年不过时的原因。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "tu-learnopengl",
      "category": "tutorials",
      "subcategory": "图形基础",
      "title": "LearnOpenGL：从三角形到光照模型的图形学地基",
      "summary": "LearnOpenGL 是图形学入门的经典在线教程，从窗口与三角形起步，逐步讲着色器、纹理、变换、光照与高级光照。常青补位库中它最适合补引擎之下那一层的理解。",
      "image": "",
      "source": "LearnOpenGL",
      "url": "https://learnopengl.com/Introduction",
      "badge": "图形基础",
      "content": [
        {
          "type": "text",
          "title": "内容覆盖",
          "text": "现代 OpenGL 核心概念与可编译示例代码，章节顺序适合循序渐进。"
        },
        {
          "type": "text",
          "title": "为何常读",
          "text": "引擎封装越厚，越需要知道底层在做什么；遇到问题才不会只会猜参数。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "理解一次深度测试或一次光照计算的实际过程，会让此后所有引擎里的开关都变得可推理。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "tu-bookofshaders",
      "category": "tutorials",
      "subcategory": "Shader",
      "title": "The Book of Shaders：用可交互方式理解片元着色器",
      "summary": "The Book of Shaders 用浏览器里可直接改的 GLSL 示例，讲噪声、形状、分形与纹理等片元着色器基础，是常青补位库里最直观的 Shader 入门材料。",
      "image": "https://thebookofshaders.com/thumb.png",
      "source": "The Book of Shaders",
      "url": "https://thebookofshaders.com/",
      "badge": "Shader 入门",
      "content": [
        {
          "type": "text",
          "title": "特点",
          "text": "代码即改即看，把抽象的 UV、时间变量与噪声函数变成可见的图像变化。"
        },
        {
          "type": "text",
          "title": "适用面",
          "text": "偏创意编程与基础直觉，工程化落地仍需结合具体引擎的 Shader 体系。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "Shader 最难的不是语法而是直觉。在交互环境里把参数推到极端，往往比读十页公式更快建立理解。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "tu-redblob",
      "category": "tutorials",
      "subcategory": "算法",
      "title": "Red Blob Games：把寻路与网格算法做成可交互图解",
      "summary": "Red Blob Games 长期提供寻路、六边形网格、地形生成等主题的可交互长文，用动态图解释算法过程。它是常青补位库里最适合看懂再写的算法资源站。",
      "image": "https://www.redblobgames.com/img/red-blob-2d.png",
      "source": "Red Blob Games",
      "url": "https://www.redblobgames.com/",
      "badge": "算法图解",
      "content": [
        {
          "type": "text",
          "title": "内容特点",
          "text": "文章以可拖动、可调参数的可视化为主，读者能直接观察算法在不同条件下的行为。"
        },
        {
          "type": "text",
          "title": "搭配建议",
          "text": "与 Godot/Unity 的具体寻路实现配合看，先建立直觉再落代码。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把算法看动一次，比背公式更能记住边界条件——这对调试游戏里的卡死与绕路尤其有用。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "tu-gafferon",
      "category": "tutorials",
      "subcategory": "网络/物理",
      "title": "Gaffer On Games：网络同步与积分算法的必读系列",
      "summary": "Gaffer On Games 是 Glenn Fiedler 的技术博客，固定时间步、网络预测与状态同步等文章被大量项目引用，是常青补位库中网络与物理方向的经典入口。",
      "image": "",
      "source": "Gaffer On Games",
      "url": "https://gafferongames.com/",
      "badge": "工程实践",
      "content": [
        {
          "type": "text",
          "title": "核心文章",
          "text": "Fix Your Timestep 讲清固定步长更新与渲染插值；网络系列覆盖快照、插值与客户端预测。"
        },
        {
          "type": "text",
          "title": "适用面",
          "text": "偏底层原理，适合已经做过原型、开始处理联机手感问题的团队。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "联机手感的问题大多不是网速慢，而是预测与回滚的策略没想清楚——这个博客正是把这件事讲透的地方。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ga-kotor",
      "category": "games",
      "subcategory": "新游前瞻",
      "title": "《星球大战：旧共和国武士 重制版》预告从微软商店提前流出",
      "summary": "Eurogamer 12 月 10 日报道，《星球大战：旧共和国武士 重制版》的预告与截图被微软商店页面提前放出，展示了新设计的 Ebon Hawk 飞船与重做后的角色阵容。此次曝光发生在 TGA 前后，被视作官方重新公布的前奏。",
      "image": "https://assetsio.gnwcdn.com/kotor_kQM9BLI.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Eurogamer",
      "url": "https://www.eurogamer.net/star-wars-kotor-remake-leaked-microsoft-store-trailer-screenshots",
      "badge": "新游前瞻",
      "content": [
        {
          "type": "text",
          "title": "曝光内容",
          "text": "预告与截图来自商店后台，角色外观与飞船 redesign 是本轮讨论焦点。"
        },
        {
          "type": "text",
          "title": "口径提示",
          "text": "这是商店页面泄露，具体发售窗口以官方后续公告为准，不宜写成已定档。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "商店后台泄露几乎是大型重新公布的标准前戏；对做宣发节奏的团队，这类意外更该被纳入预案而不是当成事故。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ga-twin-peaks",
      "category": "games",
      "subcategory": "IP 改编",
      "title": "《双峰》终于要有官方游戏：大卫·林奇遗产方授权等距冒险",
      "summary": "Eurogamer 与 RPS 12 月 9 日报道，《双峰》在大卫·林奇遗产方授权下推出官方游戏，定位为设定在黑 lodge 的等距视角冒险，Eurogamer 称其灵感来自《恐龙危机》与《生化危机》。经典影视 IP 游戏化再添一例。",
      "image": "https://assetsio.gnwcdn.com/twin-peaks-header-2.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Eurogamer",
      "url": "https://www.eurogamer.net/twin-peaks-the-game-announced",
      "badge": "IP 改编",
      "content": [
        {
          "type": "text",
          "title": "项目要点",
          "text": "获遗产方正式授权，采用等距冒险形式，氛围取向借鉴生存恐怖经典。"
        },
        {
          "type": "text",
          "title": "观察角度",
          "text": "《双峰》的怪诞气质与等距视角的叙事密度天然契合，改编关键是克制而非堆砌原作梗。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "老 IP 游戏化最容易踩的坑是把名场面做成关卡清单；能找到与玩法同构的气质，比还原台词更重要。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ga-control-resonant",
      "category": "games",
      "subcategory": "版本更新",
      "title": "《控制：共振》上架 Steam 试玩并推大更新，加新难度与照片模式",
      "summary": "Eurogamer 12 月 10 日报道，《控制：共振》放出 Steam 试玩版并同步 1.5 大更新：新增难度选项、道具与照片模式。RPS 同日发文称试玩版可体验这款动作 RPG 最具超现实感的关卡之一。",
      "image": "https://assetsio.gnwcdn.com/control-resonant-action-combat-screen-1.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Eurogamer",
      "url": "https://www.eurogamer.net/control-resonant-update-1-5-steam-demo-ps5-qssr",
      "badge": "版本更新",
      "content": [
        {
          "type": "text",
          "title": "更新内容",
          "text": "新增难度设置、道具、照片模式，并伴随 PS5 PSSR 相关支持；试玩版开放最代表性的关卡。"
        },
        {
          "type": "text",
          "title": "宣发观察",
          "text": "用试玩版承接大更新，比单纯的补丁说明更能拉动回流。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "试玩段选「最能代表风格」而非「最简单」的关卡，是更聪明的转化策略——先让人记住气质，再谈难度。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ga-gta6-online",
      "category": "games",
      "subcategory": "行业观察",
      "title": "《GTA6》在线模式据称要到 2027 年夏季才来",
      "summary": "Eurogamer 与 RPS 12 月 9 日引述报道称，《GTA6》的在线模式可能最早 2027 年夏季才上线，晚于单机发售节奏；这被解读为 Rockstar 想给 PC 版留出先上线的窗口。相关说法属媒体引述，尚无官方定档。",
      "image": "https://assetsio.gnwcdn.com/GTA-6-Lucia_bnyTxLW.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Eurogamer",
      "url": "https://www.eurogamer.net/gta-6-online-summer-2027",
      "badge": "行业观察",
      "content": [
        {
          "type": "text",
          "title": "核心信息",
          "text": "在线模式或延后到 2027 年夏季，比单机明显更晚；PC 版可能先于在线模式铺开。"
        },
        {
          "type": "text",
          "title": "口径提示",
          "text": "这是报道引述与推测，非 Rockstar 官方时间表。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把在线模式与单机发售错开，本质是把两端的服务器与内容产能分开排期——超大项目的难点往往在工程排期，而非创意。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ga-dow4",
      "category": "games",
      "subcategory": "版本更新",
      "title": "《战锤 40K：黎明之战 4》首个大补丁缩短匹配、去掉输入延迟",
      "summary": "RPS 12 月 10 日报道，《战锤 40,000：黎明之战 4》首个重大补丁上线，让重新上手多人对战更快，并解决了此前被玩家诟病的输入延迟问题。RTS 新作的首个补丁重点放在手感与匹配体验而非内容扩充。",
      "image": "https://assetsio.gnwcdn.com/dawn-of-war-4-iv-_0006_DOW4_SkullsScreenshot_03-2.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Rock Paper Shotgun",
      "url": "https://www.rockpapershotgun.com/warhammer-40000-dawn-of-war-4s-first-major-patch-makes-getting-back-into-multiplayer-matches-a-lot-quicker-and-does-away-with-that-pesky-input-delay-problem",
      "badge": "版本更新",
      "content": [
        {
          "type": "text",
          "title": "修复重点",
          "text": "匹配流程加快、输入延迟去除，直指回归玩家最敏感的两处体验。"
        },
        {
          "type": "text",
          "title": "观察角度",
          "text": "RTS 的可玩性高度依赖指令反馈，输入延迟对它是硬伤级问题。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "首个大补丁先修手感再谈内容，是正确的优先级：内容能吸引人回来，手感才决定人留不留。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "ga-007-dlc",
      "category": "games",
      "subcategory": "内容更新",
      "title": "《007：初露锋芒》免费 DLC 加入永久死亡与 Roguelite 挑战",
      "summary": "RPS 12 月 10 日报道，《007：初露锋芒》推出免费 DLC，为战役加入永久死亡机制与 Roguelite 挑战模式，还配上弱点探测的技术护目镜。用肉鸽机制重玩线性叙事，是近期动作游戏延长寿命的一种新尝试。",
      "image": "https://assetsio.gnwcdn.com/007-first-light-you-only-live-once-free-dlc-01.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "source": "Rock Paper Shotgun",
      "url": "https://www.rockpapershotgun.com/you-only-live-once-in-007-first-lights-free-new-dlc-cos-it-adds-campaign-permadeath-alongside-a-roguelite-challenge-mode-and-weakness-detecting-techno-goggles",
      "badge": "内容更新",
      "content": [
        {
          "type": "text",
          "title": "新增内容",
          "text": "免费 DLC 带来永久死亡、roguelite 挑战模式与弱点探测护目镜。"
        },
        {
          "type": "text",
          "title": "设计观察",
          "text": "把 roguelite 套进叙事驱动的特工题材，重玩动机从看剧情变成刷构筑。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "给线性内容加一层随机与惩罚机制，是低成本延长生命周期的办法；关键是别让机制与题材气质打架。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "co-ggj2027",
      "category": "contest",
      "subcategory": "赛事·GameJam",
      "title": "GGJ 2027 开放报名，1 月 25 至 31 日举行并首设 Ignition Week",
      "summary": "Global Game Jam 官方渠道 12 月 9 日消息，2027 届（第 18 届）报名已开放，Jam 于 2027 年 1 月 25 至 31 日举行；12 月 7 至 11 日举行首届线上 Ignition Week 预热。2026 届有 39197 名参与者、824 个站点、94 个国家，产出 9874 款游戏。",
      "image": "https://www.eventsforgamers.com/wp-content/uploads/2026/12/Banner-Game-Industry-Event-Global-Game-Jam.jpg",
      "source": "Events for Gamers（Global Game Jam 公告转述）",
      "url": "https://www.eventsforgamers.com/global-game-jam-2027-opens-registration-and-launches-first-ever-ignition-week",
      "badge": "赛事预告",
      "content": [
        {
          "type": "text",
          "title": "关键日期",
          "text": "报名 12 月 1 日开放；Ignition Week 12 月 7 至 11 日；Prep Week 2027 年 1 月 18 至 22 日；正式 Jam 1 月 25 至 31 日。"
        },
        {
          "type": "text",
          "title": "参赛提示",
          "text": "接受任何经验水平，网址 globalgamejam.org 的 Participate In Jam 入口可查站点，站点持续增加。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "对在校生，GGJ 的价值不只是作品，而是四天里被迫做取舍的完整流程——这在学校课程里很难复刻。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "co-nis-jam",
      "category": "contest",
      "subcategory": "赛事·青少年",
      "title": "NIS GameJam 12 月 11 至 14 日线上开赛，中学生 72 小时做游戏",
      "summary": "Tokhum 12 月 7 日消息，面向 7 至 12 年级学生的 NIS GameJam 于 2026 年 12 月 11 日 16 时线上开赛，14 日结束，队伍最多 4 人、72 小时从零做游戏，主题在开幕时公布，允许任意引擎与 AI 工具，各主题冠军队获 10 万坚戈。",
      "image": "https://www.gdpudev.cn/gamedev/assets/news/2026-12-11-nis-jam.jpg",
      "source": "Tokhum（Astana Hub 活动通知转述）",
      "url": "https://tokhum.com/en/article/nis-gamejam-in-almaty-offers-100-000-top-prize-per-team",
      "badge": "赛事预告",
      "content": [
        {
          "type": "text",
          "title": "赛制要点",
          "text": "线上 72 小时、每队不超过 4 人、免费参加；12 月 14 日在阿拉木图线下向评审展示。"
        },
        {
          "type": "text",
          "title": "观察角度",
          "text": "明确允许任意引擎与 AI 工具，反映青少年赛事对工具使用的开放态度。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "这类短周期赛事最值得学的是范围控制：72 小时里能做完的一个完整循环，比做一半的宏大系统更有价值。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "co-duoyi-winter",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "多益网络 2027 届冬招补录开启，含游戏引擎与客户端岗",
      "summary": "黑龙江省大学生就业创业服务平台发布多益网络 2027 届校园招聘冬季补录批次：即日起至 2027 年 1 月 3 日，面向 2027 届应届毕业生，岗位含游戏客户端、服务端、游戏引擎开发、AI 应用开发与技术美术等，流程为网申、笔试、面试。",
      "image": "",
      "source": "黑龙江省大学生就业创业服务平台",
      "url": "https://www.hljbys.org.cn/campus/view/id/71750/mark/gsxy",
      "badge": "招聘·校招",
      "content": [
        {
          "type": "text",
          "title": "岗位方向",
          "text": "程序类含游戏客户端、服务端、引擎开发、Web 前端、大数据、算法等；艺术类含技术美术、特效、动作与声音设计。"
        },
        {
          "type": "text",
          "title": "时间节点",
          "text": "招聘即日起至 2027 年 1 月 3 日；毕业时间 2026 年 8 月至 2027 年 7 月。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "冬招补录是秋招后的第二次窗口，岗位更偏向补缺；把目标公司官网与就业平台同时盯住，信息差往往就在这里。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "co-sohu-cyou",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "搜狐畅游 2027 校招：引擎开发、C++ 与 AI 美术岗在列",
      "summary": "福州工商学院就业指导中心发布搜狐畅游 2027 校园招聘简章：面向 2027 届毕业生（部分岗可收 2026 届），7 大类岗位含 C++ 游戏程序、引擎开发、客户端、AI 美术工程师与技术美术等；每人最多投 2 个岗位，全年 14 至 16 薪。",
      "image": "",
      "source": "福州工商学院就业指导中心",
      "url": "https://jiuye.fzgsxy.edu.cn/index.php?a=show&catid=93&id=7155",
      "badge": "招聘·校招",
      "content": [
        {
          "type": "text",
          "title": "岗位与待遇",
          "text": "7 大类含游戏美术、程序开发、策划、运营、平台技术等；引擎开发、C++ 与 Java/Go 后端均有，全年 14 至 16 薪。"
        },
        {
          "type": "text",
          "title": "投递规则",
          "text": "每人最多投 2 个岗位，优先处理第一志愿；实习岗面向 2027 与 2028 届，表现优秀可转正。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "引擎与 AI 美术同时进入校招清单，说明岗位结构正在向工具链两端扩张；准备简历时把这类关键词放到显眼位置更实际。"
        }
      ],
      "date": "2026-12-10"
    },
    {
      "id": "co-netease-pi",
      "category": "contest",
      "subcategory": "招聘·培养计划",
      "title": "网易 π 计划数值策划训练营报名中，1 月 5 日截止",
      "summary": "中国矿业大学（北京）就业网转发网易互娱消息：网易 π 计划数值策划训练营面向 2028 届优先，免费线上 6 周体系课，全案可抵校招笔试，优秀者直通实习或校招 offer；报名截止 2027 年 1 月 5 日，2 月中至 3 月底开课。",
      "image": "https://lcpapp-static.nos-eastchina1.126.net/user/mis/1795773840647_5018faa054fe431189da4c2ed07f5ed2.png",
      "source": "中国矿业大学（北京）就业创业信息网",
      "url": "https://jy.cumtb.edu.cn/Zhaopin/xiaozhao.html?id=465b37b1-4830-0c1e-8c08-2323d41f5aff",
      "badge": "招聘·培养计划",
      "content": [
        {
          "type": "text",
          "title": "计划要点",
          "text": "免费 6 周线上体系课，数值全案可抵校招笔试，优秀者直通实习或校招 offer；报名截止 2027 年 1 月 5 日。"
        },
        {
          "type": "text",
          "title": "适用对象",
          "text": "以 2028 届为主，属于提前锁定低年级学生的培养通道。"
        },
        {
          "type": "text",
          "title": "学习观察",
          "text": "把训练营作业直接当笔试抵扣，降低了学生的尝试成本；对低年级同学，这类计划比盲目投简历更值得优先评估。"
        }
      ],
      "date": "2026-12-10"
    }
  ]
}