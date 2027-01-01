window.DAILY_NEWS_DATA = {
  "meta": {
    "date": "2027-01-02",
    "weekday": "星期六",
    "title": "GDPU Dev・每日技术情报",
    "subtitle": "个人学习观察与评述・附参考来源外部链接",
    "updateTime": "2027-01-02 07:00",
    "editor": "GDPUDev 技术中枢 & CodeBuddy",
    "highlights": [
      "《Thick as Thieves》停止开发后源码 MIT、美术 CC BY 4.0 公开，Steam 版照常运行（头条）",
      "Alinea 估算《GTA 6》累计 6540 万份、57 亿美元；TGA 帖子称 2026 年 Steam 上线 3.5 万款",
      "《Skyblivion》定档 2027 年 3 月 20 日；网易《无限大》预约破 3440 万、1 月 15 日上线",
      "Godot 4.9 dev 1 默认开独立渲染线程；Unity 7 官方页确认 2027 年初上市",
      "Kandinsky 3D 开源单图生成 PBR 网格；NVIDIA SceneAnything 从视频重建可编辑 Blender 场景",
      "机核拆开《怪物猎人：崛起》雌火龙 9 层 AI 调用栈；腾讯引擎岗与 VibeGame AI Jam 开放"
    ],
    "engineStatus": "Unity 6.7 LTS · 团结引擎 1.11.4 · Unreal 5.8/5.9 · Godot 4.8 / 4.9-dev1 · Unity 7 预计 2027 年初"
  },
  "hero": {
    "id": "hero-thick-as-thieves-oss",
    "category": "industry",
    "categoryName": "行业热点",
    "tag": "行业热点",
    "title": "《Thick as Thieves》终止开发后源码以 MIT 开源，美术资源按 CC BY 4.0 放出",
    "summary": "OtherSide Entertainment 于 2026 年 12 月 31 日宣布停止《Thick as Thieves》的持续开发，同时把游戏源码以 MIT 许可、美术资源以 CC BY 4.0 许可公开到 GitHub；Steam 版本不删除、联机与单机功能照常可用，但不再提供官方支持。把停更项目的代码和资产一并交出去，比让商店页静默下架更利于技术留存。",
    "image": "https://assetsio.gnwcdn.com/thick-as-thieves-header.jpg?width=1200&height=630&fit=crop&enable=upscale",
    "source": "Eurogamer（援引 OtherSide Entertainment Steam 公告与 GitHub 仓库）",
    "date": "2026-12-31",
    "url": "https://www.eurogamer.net/thick-as-thieves-open-source-warren-spector-otherside",
    "readTime": 7,
    "hotScore": 99,
    "tags": [
      "开源",
      "MIT",
      "CC BY 4.0",
      "OtherSide Entertainment"
    ],
    "content": [
      {
        "title": "事实要点",
        "type": "list",
        "items": [
          "OtherSide Entertainment 在 Steam 公告中称已不再开发《Thick as Thieves》，但不想让体验与可能性随项目结束，遂公开源码",
          "代码发布于 GitHub 的 othersideentertainment/thick-as-thieves 仓库，采用 MIT 许可；美术资源采用 Creative Commons Attribution 4.0，虚幻引擎 5 本体与第三方组件不包含在内、仍各自遵循原许可",
          "已购买 Steam 版的玩家不受影响，单机与点对点联机合作继续可用，官方不再发布内容更新与直接技术支持，FAQ 会继续维护",
          "该项目由 Warren Spector（Deus Ex）与 Paul Neurath（Thief）等人参与，2024 年 TGA 首次公开时定位四人 PvPvE 潜行，后改为单人与合作玩法，2026 年 5 月 20 日登陆 Steam"
        ]
      },
      {
        "title": "学习观察",
        "type": "text",
        "text": "把一份停止维护的商业项目拆成「代码 MIT + 资产 CC BY 4.0 + 引擎本体除外」三层许可公开，给中小团队提供了一份可参照的收尾模板：既保留引擎与第三方依赖的授权边界，也让后来者能合法拆解玩法系统与关卡实现。对学习 UE5 潜行机制的人来说，这类完整项目的源码价值往往高于零散教程；但也要留意停止维护意味着没有安全补丁与兼容性保证，二次开发需要自己接手依赖升级。"
      }
    ]
  },
  "items": [
    {
      "id": "in-gta65-estimate",
      "category": "industry",
      "subcategory": "数据估算",
      "title": "Alinea 估算《GTA 6》累计销量 6540 万份、收入 57 亿美元，口径为第三方推算",
      "summary": "分析机构 Alinea Analytics 于 12 月 31 日给出估算：《GTA 6》自 11 月 19 日发售以来在 PlayStation 与 Xbox 合计售出约 6540 万份、收入 57 亿美元，其中 12 月 22—28 日约 250 万份、2.039 亿美元。数字属第三方模型推算而非官方财报，看趋势可以、当定论不行。",
      "source": "Eurogamer（援引 Alinea Analytics）",
      "date": "2026-12-31",
      "url": "https://www.eurogamer.net/gta-6-sales-estimate-65-million-alinea",
      "image": "https://assetsio.gnwcdn.com/gta-6-jason-and-lucia-clubbing.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "行业数据",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 94,
      "tags": [
        "GTA 6",
        "销量估算",
        "Alinea"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Alinea Analytics 估算《GTA 6》发售后在 PS 与 Xbox 平台累计售出 6540 万份、总收入 57 亿美元",
            "12 月 22 日至 28 日单周估算约 250 万份、2.039 亿美元，包含两主机平台",
            "该数据出自分析机构模型，Rockstar 与 Take-Two 未公布对应官方销量口径"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把估算值写进复盘时必须标注机构与统计范围，尤其平台只含 PS/Xbox、不含 PC 与其他渠道。对做产品规划的人，更值得看的是发售六周后仍能维持单周数百万份的长尾，而不是把 6540 万当成精确账单。"
        }
      ]
    },
    {
      "id": "in-steam-35k",
      "category": "industry",
      "subcategory": "平台生态",
      "title": "The Game Awards 帖子称 2026 年 Steam 上线 3.5 万款游戏，较上年多 1.4 万款",
      "summary": "The Game Awards 于 12 月 30 日在社交平台贴出数字：Steam 2025 年上线 2.1 万款游戏，2026 年约 3.5 万款，日均新作由约 58 款升至约 96 款。帖子未公开统计方法与口径，宜作为取整估算理解，但它直观说明新作曝光竞争又在加码。",
      "source": "RenderU（援引 The Game Awards 社交平台帖子）",
      "date": "2026-12-30",
      "url": "https://renderu.com/zh/news/post/29182",
      "image": "https://st.renderu.com/og/907037",
      "badge": "平台供给",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 92,
      "tags": [
        "Steam",
        "新作数量",
        "发行"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "2.1 万款到 3.5 万款，一年增量约 1.4 万款、约 1.7 倍，折算日均从 58 款增至 96 款",
            "帖子仅两行，未说明是否将试玩版、DLC、原声与工具计入「游戏」",
            "发帖时间为 12 月 30 日，尚未覆盖全年最后一天，因此 3.5 万应视作取整估算"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "对小团队而言，发售当天身边多了近 40 款竞品，意味着「上架即被看见」更不可能。把愿望单积累、试玩版转化与社区运营提前到开发期，比在发售日临时买量更符合当前供给密度。"
        }
      ]
    },
    {
      "id": "in-polycount",
      "category": "industry",
      "subcategory": "社区与资产",
      "title": "Dardo Studios 收购美术社区 Polycount 的消息由联合创始人领英披露，交易尚无官方确认",
      "summary": "据 pocketgamer.biz 12 月 23 日报道，美术工作室 Dardo Studios 联合创始人 Kenny Carvalho 在领英宣布收购老牌游戏美术社区 Polycount，财务条款未披露，论坛已在 Discourse 新平台上重新上线。截至相关报道发布，法院与公司官方渠道均未见确认，社区归属变化仍需继续观察。",
      "source": "RenderU（援引 pocketgamer.biz）",
      "date": "2027-01-01",
      "url": "https://renderu.com/zh/news/post/29201",
      "image": "https://st.renderu.com/og/907205",
      "badge": "美术社区",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Polycount",
        "Dardo Studios",
        "社区"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "消息源为 Dardo Studios 联合创始人 Kenny Carvalho 的领英帖，由 pocketgamer.biz 于 12 月 23 日报道",
            "Polycount 已迁至基于 Discourse 的新论坛平台重新上线，交易金额与条款未公开",
            "Dardo Studios 自称由 30 余名美术师与资深开发者组成，承接全美术方向外包项目",
            "截至发稿尚无公司声明、监管或法院文件可作一手确认"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "老牌资产与教程社区被外包工作室收编，最需要盯的是内容中立性与历史资源可访问性。对个人学习者，重要参考链接最好本地归档，避免平台迁移或运营方变动造成断层。"
        }
      ]
    },
    {
      "id": "in-ui-db",
      "category": "industry",
      "subcategory": "版权与工具生态",
      "title": "Game UI Database 作者指称被抓取数千张截图并生成同名 AI 站点，对方承认约 24% 图片已移除",
      "summary": "Game UI Database 2.0 创建者 Edd Coates 于 12 月 31 日称，有人长期抓取其游戏 UI 截图库并用 AI 改图做出同名竞品站；新站作者 Rishi Prasad 回应称约 24% 在线图片来自该站且已删除，其余来自 Steam、YouTube 与粉丝维基，并表示不改名。围绕「公开资源能否被批量重混成同名产品」的边界，双方说法仍不一致。",
      "source": "PC Gamer",
      "date": "2026-12-31",
      "url": "https://www.pcgamer.com/software/ai/this-is-a-call-to-arms-says-game-ui-database-creator-after-ai-generated-copycat-website-crops-up/",
      "image": "",
      "badge": "版权争议",
      "badgeType": "business",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "Game UI Database",
        "素材抓取",
        "AI 资源"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Edd Coates 称对方持续数月抓取其站点，复制并轻微改写了数千张游戏界面截图，还沿用了同名",
            "Rishi Prasad 承认约 24% 的在线图片来自 Game UI Database 2.0，已下架；其余约 75% 称来自 Steam、YouTube、粉丝维基等公开来源",
            "新站名为 OpenGame Game UI Database，面向使用生成式 AI 的开发者，Prasad 表示不会更名",
            "Game UI Database 2.0 明确不收录 AI 生成资源，Coates 认为同名会造成点击误导"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这场争论的核心不是「能不能用公开截图做研究」，而是署名、抓取规模与名称混淆的底线。自建参考库时把来源与许可写进数据表、给爬虫设明确边界，比事后争议更能保护长期积累。"
        }
      ]
    },
    {
      "id": "in-cybercab-mark",
      "category": "industry",
      "subcategory": "商标与 IP",
      "title": "特斯拉 Cybercab 车门字样被指酷似《赛博朋克 2077》标志，版权局曾拒登该标志",
      "summary": "3DM 1 月 2 日编译讨论：特斯拉 Cybercab 车门棱角字体被不少网友认作《赛博朋克 2077》标志，但美国版权局早在 2020 年就以创意程度不足拒绝该标志的版权登记，字体本身亦不受版权保护；商标保护只覆盖特定名称，且双方业务不存在消费者混淆。视觉相似不等于可诉侵权。",
      "source": "3DM",
      "date": "2027-01-02",
      "url": "https://www.3dmgame.com/news/202701/3964795.html",
      "image": "",
      "badge": "IP 观察",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "商标",
        "字体版权",
        "赛博朋克 2077"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "美国版权局 2020 年拒绝《赛博朋克 2077》标志的版权登记，认定其创意程度不足；美国字体本身不受版权保护",
            "「赛博朋克 2077」商标保护特定名称，不涵盖 cyber 一词；游戏也不提供付费乘车或卖车服务，难以构成混淆",
            "特斯拉 2019 年 Cybertruck 发布会已展示过类似棱角字体，早于游戏 2020 年发售"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "做游戏视觉资产时，把「标志可用性」与「名称商标范围」分开核查很重要。字标设计若想获得更强保护，需要在独创性上做足，而不是只靠风格化斜切。"
        }
      ]
    },
    {
      "id": "in-fromsoftware-2027",
      "category": "industry",
      "subcategory": "产品排期",
      "title": "FromSoftware 新年贺词确认《黄昏血族》与《装甲核心：囚徒守夜》2027 年发售",
      "summary": "FromSoftware 1 月 1 日新年贺词确认两款新作将于 2027 年发售：《黄昏血族》定档 3 月 18 日、Switch 2 独占，主打最多 8 人 PvPvE；《装甲核心：囚徒守夜》与《装甲核心 6》共享世界观、加入跨平台多人合作，登陆 PS5、Xbox Series X|S 与 Steam，具体日期未公布。",
      "source": "游民星空",
      "date": "2027-01-01",
      "url": "https://www.gamersky.com/news/202701/2284117.shtml",
      "image": "",
      "badge": "产品排期",
      "badgeType": "business",
      "readTime": 4,
      "hotScore": 87,
      "tags": [
        "FromSoftware",
        "2027",
        "发售排期"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《黄昏血族》2027 年 3 月 18 日发售，Switch 2 独占，最多 8 人同场 PvPvE",
            "《装甲核心：囚徒守夜》在 TGA 首次公开，与《装甲核心 6：境界天火》共享世界观，新增多人合作与跨平台联机",
            "后者登陆 PS5、Xbox Series X|S 与 PC（Steam），具体发售日尚未公布"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同一家工作室在同一年并行推进两款不同平台的联机作品，对测试与服务器运维是实打实的压力。把已定档与「年内发售但无具体日期」分开追踪，才能准确评估排期风险。"
        }
      ]
    },
    {
      "id": "in-model-archive",
      "category": "industry",
      "subcategory": "社区与安全",
      "title": "巴西独立开发者因收到死亡威胁关闭老游戏 3D 模型存档站，项目未满半年",
      "summary": "RenderU 12 月 23 日报道，巴西独立开发者 Alfred Reinold Baudisch 关闭了自己收录老游戏 3D 模型与关卡的网站公开访问，原因是访问量激增后收到恐吓邮件与私信，甚至包括死亡威胁；项目上线不足半年，此后资料库仅留个人使用。社区资料归档的开放性与创作者安全之间的张力值得正视。",
      "source": "RenderU",
      "date": "2026-12-23",
      "url": "https://renderu.com/zh/news/post/29143",
      "image": "https://st.renderu.com/og/906083",
      "badge": "社区生态",
      "badgeType": "business",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "游戏存档",
        "社区安全",
        "独立开发者"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "巴西单人工作室 Pardall Games 开发者 Alfred Reinold Baudisch 关闭老游戏 3D 模型与关卡资料库的公开访问",
            "网站关注度上涨后收到恐吓邮件与 X 私信，其中包含死亡威胁，项目上线不到半年",
            "作者表示资料库将只保留给自己，不再对外开放"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "玩家对「旧作数据被拆包公开」的情绪不应演变为对个人的威胁。做技术资料整理时，把来源标注、下架通道与匿名联系方式提前备好，是保护自己的基本措施。"
        }
      ]
    },
    {
      "id": "os-kandinsky3d",
      "category": "opensource",
      "subcategory": "AI 3D 生成",
      "title": "Kandinsky Lab 开源 Kandinsky 3D：单图生成三角网格与 PBR 贴图并导出 GLB",
      "summary": "Kandinsky Lab 于 12 月 30 日公开 Kandinsky 3D 的代码与权重，输入一张图片即可生成三角网格、albedo 与打包金属度/粗糙度贴图，输出 GLB；仓库自测在 H100 上单物体中位耗时 105.6 秒、显存峰值 37.4 GB。网格精细但缺乏四边面拓扑与 LOD，进引擎前仍需重拓扑。",
      "source": "RenderU",
      "date": "2026-12-31",
      "url": "https://renderu.com/zh/news/post/29193",
      "image": "https://st.renderu.com/og/907108",
      "badge": "开源模型",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 93,
      "tags": [
        "Kandinsky 3D",
        "PBR",
        "GLB"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "模型先在 512³ 网格上生成粗形，再以 32,768 个点细化到 2048³ 分辨率并自动补洞、修正面朝向",
            "贴图输出 albedo 与打包 metallic-roughness，导出为 GLB，不改变网格拓扑",
            "仓库自测约 900 个内部物体，H100 上单物体中位 105.6 秒、峰值显存 37.4 GB；16 GB 显卡并非对所有输入都够用",
            "龙形样例含 599,998 个三角形，Bambu Studio 未检出非流形边；开源版仅支持图片输入，未含文本模式说明"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这套模型更适合阻挡（blocking）、打印与概念参考，而不是直接进游戏场景。把「生成粗模 → 人工重拓扑 → 引擎实测」当成固定管线，才能在享受开源红利的同时避开面数与绑定坑。"
        }
      ]
    },
    {
      "id": "os-physika",
      "category": "opensource",
      "subcategory": "物理引擎",
      "title": "Physika 开源物理引擎：面向 AI 智能体，从 Blender 场景直接烘焙布料与破坏",
      "summary": "voyager-so/physika 是面向 AI 智能体的开源物理引擎，支持布料、软体、刚体、破裂与破坏、烟雾火焰、液体、粒子和预览版毛发；可保留 Blender 场景按 Bake 烘焙，也可用 Python 编写模拟。把物理参数化与脚本化，有助于让生成式工作流得到可复现的动力学结果。",
      "source": "GitHub: voyager-so/physika",
      "date": "2027-01-01",
      "url": "https://github.com/voyager-so/physika",
      "image": "https://opengraph.githubassets.com/1/voyager-so/physika",
      "badge": "开源项目",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 91,
      "tags": [
        "物理仿真",
        "Blender",
        "Python"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "项目覆盖布料、软体、刚体、断裂破坏、烟火、液体、粒子与预览阶段毛发",
            "支持在 Blender 中保留场景直接 Bake，也提供 Python 脚本化接口",
            "定位为「for AI agents」的物理底座，便于自动化流水线调用"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "传统物理引擎多面向人工调参，Physika 把 Blender 与 Python 放在同一入口，降低了批量试错的成本。想验证它在项目里是否可用，建议先用小规模刚体+破碎场景测稳定性与烘焙耗时。"
        }
      ]
    },
    {
      "id": "os-tsubunova",
      "category": "opensource",
      "subcategory": "VFX 工具",
      "title": "TsubuNova 开源浏览器端 3D 特效编辑器，可导出到 Unreal、Unity 与 Godot",
      "summary": "HarukiExplorer/TsubuNova 是离线运行在浏览器里的开源 3D VFX 编辑器，可组合粒子与着色器，导出至 Unreal Engine、Unity、Godot 或 PNG 序列帧，并可选通过 MCP 接入 AI。它把「跨引擎特效交换」做成导出目标，对需要同时维护多引擎项目的团队尤其省事。",
      "source": "GitHub: HarukiExplorer/TsubuNova",
      "date": "2027-01-01",
      "url": "https://github.com/HarukiExplorer/TsubuNova",
      "image": "https://opengraph.githubassets.com/1/HarukiExplorer/TsubuNova",
      "badge": "开源工具",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "VFX",
        "粒子",
        "跨引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "纯浏览器离线运行，组合粒子与 shader 完成 3D 特效编辑",
            "支持导出到 Unreal Engine、Unity、Godot 以及 PNG flipbooks",
            "可选通过 MCP 接入 AI 辅助，项目本周新增 172 星、累计 540 星"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "特效资产的最大隐性成本是引擎间重做。先把导出格式与目标引擎粒子参数对齐，再决定是否引入自动化辅助，比一上来接 MCP 更稳妥。"
        }
      ]
    },
    {
      "id": "os-rera",
      "category": "opensource",
      "subcategory": "引擎复刻",
      "title": "RERA21 用 Rust 重写《红色警戒2》开源即时战略引擎，MIT 许可下可 macOS 运行",
      "summary": "ra2web/RERA21 是以 Rust 编写的《红色警戒2》与《尤里的复仇》开源即时战略引擎，MIT 许可，可在 macOS 上用玩家自有游戏文件进行遭遇战。它延续了 OpenRA 一类「社区重写经典玩法」的路线，同时提供了 Rust 在实时策略逻辑上的工程样本。",
      "source": "GitHub: ra2web/RERA21",
      "date": "2027-01-01",
      "url": "https://github.com/ra2web/RERA21",
      "image": "https://opengraph.githubassets.com/1/ra2web/RERA21",
      "badge": "开源引擎",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Rust",
        "RTS",
        "RA2"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "使用 Rust 实现，面向《红色警戒2》与《尤里的复仇》的开源 RTS 引擎",
            "可在 macOS 运行遭遇战，需要玩家自备原版游戏文件，采用 MIT 许可",
            "本周新增 130 星、累计 152 星，属近期上升中的复刻项目"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "复刻引擎的价值不只在于怀旧，更在于把寻路、单位调度与网络同步这些老问题用现代语言重写一遍。读源码时重点看它如何处理确定性模拟，比看渲染层更有启发。"
        }
      ]
    },
    {
      "id": "os-d4r",
      "category": "opensource",
      "subcategory": "图形兼容层",
      "title": "d4r 让 NVIDIA 官方 DLSS SR/MFG/RR 在 AMD RDNA2/3/4 显卡上通过 HIP 运行",
      "summary": "countervolts/d4r 将 NVIDIA 官方 DLSS 超分辨率、多帧生成与光线重建通过 HIP 移植到 AMD RDNA2/3/4 显卡，覆盖 Windows 与 Linux。项目规模尚小（约 397 星），但把超分生态的硬件边界往前推了一步，兼容性与性能仍需注意实测条件。",
      "source": "GitHub: countervolts/d4r",
      "date": "2027-01-01",
      "url": "https://github.com/countervolts/d4r",
      "image": "https://opengraph.githubassets.com/1/countervolts/d4r",
      "badge": "图形开源",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 89,
      "tags": [
        "DLSS",
        "HIP",
        "AMD"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "调用 NVIDIA 官方 DLSS SR、MFG 与 RR，借 HIP 在 AMD RDNA2/3/4 上运行",
            "同时支持 Windows 与 Linux，项目创建于 2026 年、累计约 397 星",
            "依赖特定驱动与运行库配置，效果与稳定性需按机型实测"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "跨平台图形兼容层最容易踩的坑是「能跑」不等于「画质与延迟都达标」。做技术选型时，建议固定一组场景与驱动版本做帧时间与伪影对照，再决定是否纳入管线。"
        }
      ]
    },
    {
      "id": "os-op-nova",
      "category": "opensource",
      "subcategory": "AI 原生引擎",
      "title": "OP Nova 星启以 Rust 构建 AI 原生游戏引擎，支持编辑器、CLI 与 MCP 导出",
      "summary": "ZSeven-W/op-nova 是面向 macOS、Windows、Linux 的 Rust AI 原生游戏引擎，附带实时生存游戏样例、2D/3D 战斗构建能力，可通过编辑器、CLI 或 MCP 导出。它把 agent 接口放在引擎设计的一层，反映「为编码智能体设计工具链」这一新方向。",
      "source": "GitHub: ZSeven-W/op-nova",
      "date": "2027-01-01",
      "url": "https://github.com/ZSeven-W/op-nova",
      "image": "https://opengraph.githubassets.com/1/ZSeven-W/op-nova",
      "badge": "AI 引擎",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "Rust",
        "MCP",
        "AI 引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Rust 实现，覆盖 macOS、Windows 与 Linux，强调执行速度与内存安全",
            "内置可玩的实时生存样例，支持 2D/3D 战斗并通过编辑器、CLI 或 MCP 导出",
            "本周新增 114 星，仍处早期版本"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 MCP 与 CLI 做成一等公民，意味着引擎工具不再只服务鼠标操作者。早期项目接口变动快，适合做原型与学习架构，正式项目仍要评估长期维护能力。"
        }
      ]
    },
    {
      "id": "os-irori",
      "category": "opensource",
      "subcategory": "游戏启动器",
      "title": "irori 用 Rust 做原生跨平台游戏库管理，聚合 Steam、Epic、GOG 与模拟器",
      "summary": "irori-app/irori 是 Rust 编写的原生游戏启动器，覆盖 Windows、macOS 与 Linux，把 Epic Games、GOG、Amazon、itch.io、Steam、模拟器与本地自有游戏汇入同一资料库；项目创建于 2026 年、累计约 490 星。它把「多平台库统一」这一老需求重新用单二进制方案实现。",
      "source": "GitHub: irori-app/irori",
      "date": "2027-01-01",
      "url": "https://github.com/irori-app/irori",
      "image": "https://opengraph.githubassets.com/1/irori-app/irori",
      "badge": "开源工具",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 86,
      "tags": [
        "Rust",
        "启动器",
        "跨平台"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "原生桌面启动器，支持 Windows、macOS 与 Linux，不依赖浏览器外壳",
            "聚合 Epic Games、GOG、Amazon、itch.io、Steam、模拟器与用户自有游戏",
            "项目创建于 2026 年，当前约 490 星、近期日增 30 星"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "多平台库同步最怕元数据结构不统一，Rust 单二进制在启动速度与内存占用上有天然优势。看这类工具时，重点查各平台授权与离线库存同步是否稳定，而不只是界面好看。"
        }
      ]
    },
    {
      "id": "tu-gcores-mh",
      "category": "tutorials",
      "subcategory": "AI 行为拆解",
      "title": "机核用 AI-Explorer 拆开《怪物猎人：崛起》雌火龙状态表，还原 9 层调用栈",
      "summary": "机核作者借助 AI-Explorer 将《怪物猎人：崛起》大型怪物 AI 导出为直观连线图，以雌火龙为例拆解 345 张外层总管表与 866 张公共行为库，其中选招权重表 592 张、单招细节表 138 张。九层调用栈从地形判断走到具体咬击，展示了表格驱动怪物 AI 的工程形态。",
      "source": "机核 GCORES",
      "date": "2027-01-01",
      "url": "https://www.gcores.com/articles/224301",
      "image": "",
      "badge": "深度技术文章",
      "badgeType": "ai",
      "readTime": 7,
      "hotScore": 94,
      "tags": [
        "怪物 AI",
        "状态机",
        "AI-Explorer"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "外层总管 345 张负责顶层调度、受击分类与地形判断，公共行为库 866 张为三只怪物共用",
            "公共库包含 592 张选招权重表、138 张单招细节表、42 张受击表、42 张御龙表、39 张连段表和 13 张换区表",
            "单次出招经过前 4 层大检查、中间 2 层版本选择、最后 3 层距离与抽签判定，共九层调用栈",
            "状态表先判断猎人相对角度，偏离正前方超过 90° 时先调用可复用的转身小表"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "这套设计把「随机性」收进权重表、把「条件判断」分层前置，既便于策划调参，也便于复用。做自己的怪物 AI 时，先分清哪些状态是全局共享、哪些是角色专属，比堆行为树节点更能控制复杂度。"
        }
      ]
    },
    {
      "id": "tu-houdini-forest",
      "category": "tutorials",
      "subcategory": "程序化建模",
      "title": "80.lv 教程：在 Houdini 与 Blender 中制作程序化森林生物",
      "summary": "80.lv 于 2027 年 1 月 1 日发布 Houdini 与 Blender 联合工作流教程，演示如何程序化生成森林生物，覆盖形态控制与资产输出。相比逐个手工雕刻，程序化方法更适合需要多物种变体与快速迭代的环境内容。",
      "source": "80.lv",
      "date": "2027-01-01",
      "url": "https://80.lv/articles/creating-a-procedural-forest-creature-in-houdini-blender/",
      "image": "https://cdn.80.lv/api/upload/meta/51654/images/6b2e4c9b7b2a3/contain_1200x630.jpg",
      "badge": "实战教程",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Houdini",
        "Blender",
        "程序化"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "教程以 Houdini 做程序化结构、Blender 参与细化与整理的分工方式展开",
            "目标是生成可复用的森林生物变体，而非单个固定模型",
            "发布日为 2027 年 1 月 1 日，属 80.lv 最新一批美术技术教程"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "程序化资产的价值在于「参数改动能批量生效」。学习时建议先复现一个最小变体控制器，再扩展枝叶与材质，避免一上来就把全部细节写进节点网。"
        }
      ]
    },
    {
      "id": "tu-blender-hair",
      "category": "tutorials",
      "subcategory": "美术工具",
      "title": "Blender 分缝工具教程：几秒内自定义角色发型分缝",
      "summary": "80.lv 12 月 31 日介绍一款 Blender 分缝工具与用法，允许美术快速指定并调整角色头发分缝位置，省去反复手工摆发丝的时间。对需要批量产出角色变体的团队，这类小工具往往比大型插件更常被调用。",
      "source": "80.lv",
      "date": "2026-12-31",
      "url": "https://80.lv/articles/create-custom-hair-partings-with-ease-in-blender/",
      "image": "https://cdn.80.lv/api/upload/meta/51575/images/6b291a419bf2f/contain_1200x630.jpg",
      "badge": "实战教程",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "Blender",
        "角色美术",
        "工具"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "工具用于在 Blender 中快速创建与调整自定义头发分缝",
            "重点减少重复手动调整发丝与重算发型的时间",
            "与角色建模、变体制作流程直接衔接"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "角色美术里最耗时的常常不是「做一版」，而是「每一版都要重来」。把高频重复操作固化成参数化工具，积累下来比追新模型更实在。"
        }
      ]
    },
    {
      "id": "tu-unity50",
      "category": "tutorials",
      "subcategory": "玩法策划",
      "title": "Unity 官方博客按类型整理 50 个可直接起步的小游戏点子",
      "summary": "Unity 官方博客 12 月 30 日发布《50 video game ideas》按类型清单，为想动手做原型的开发者提供从解谜、平台跳跃到模拟经营的构思起点，并建议从一个可玩核心循环切入。它不提供代码，但能解决「知道工具却不知道做什么」的第一道门槛。",
      "source": "Unity 官方博客",
      "date": "2026-12-30",
      "url": "https://unity.com/blog/50-video-game-ideas",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/fd7576ff77ddff0edc1d76c317f6521f8d09fbaf-1024x576.png",
      "badge": "官方教程",
      "badgeType": "engine",
      "readTime": 4,
      "hotScore": 86,
      "tags": [
        "Unity",
        "原型",
        "玩法设计"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "文章按游戏类型列出 50 个起步创意，面向准备做第一个可玩版本的开发者",
            "强调围绕单一核心循环先做可玩原型，再逐步扩展内容",
            "由 Unity 官方博客发布，属于入门策划与上手引导资源"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "新手卡住往往不是引擎操作，而是目标过大。从清单里挑一个能在周末跑通「输入—反馈—胜负」的玩法，比先搭框架更有价值。"
        }
      ]
    },
    {
      "id": "tu-car-factory",
      "category": "tutorials",
      "subcategory": "经营数值",
      "title": "机核《Car Factory Tycoon》开发手记：标价从 10500 降到 8350 美元后生产链反被卡住",
      "summary": "机核刊载《Car Factory Tycoon》开发手记：作者把游戏内整车售价从 10,500 美元调到 8,350 美元，销售界面的红色亏损警告消失，车间却暴露出新的产能瓶颈。这个调整把「定价—成本—产线节拍」的耦合关系直接摆到台面上，是经营类数值设计的一手复盘。",
      "source": "机核 GCORES",
      "date": "2027-01-01",
      "url": "https://www.gcores.com/articles/224285",
      "image": "",
      "badge": "开发手记",
      "badgeType": "game",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "经营模拟",
        "数值设计",
        "产能"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "开发手记记录了将标价由 10,500 美元下调至 8,350 美元的具体改动",
            "销售界面的红色警告随之消失，但车间生产环节暴露出新的难题",
            "内容来自开发者视角，围绕定价、成本与生产链的相互牵制展开"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "经营游戏的数值不是一张静态表：改一个售价会顺着需求、库存与产线一路传导。先做一条最小闭环的敏感性测试，再扩内容，能少掉很多「后期全盘重算」的返工。"
        }
      ]
    },
    {
      "id": "tu-shader-opt",
      "category": "tutorials",
      "subcategory": "着色器性能",
      "title": "Unity 6000.4 手册「Optimize shaders」：从精度、预计算到 Early-Z 的完整清单",
      "summary": "Unity 6000.4 官方手册更新了着色器优化条目，逐条列出用查找纹理替代 pow/log/sin、把计算从片元移到顶点、用 half 替代 float、避免 discard/clip 与深度写入以保住 Early-Z，以及用 Shader LOD 为低端硬件降级。属于可直接对照代码自查的常青资料。",
      "source": "Unity 官方手册",
      "date": "2026-06-17",
      "url": "https://docs.unity3d.com/6000.4/Documentation//Manual/SL-ShaderPerformance.html",
      "image": "",
      "badge": "官方教程",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 90,
      "tags": [
        "着色器",
        "移动端优化",
        "Early-Z"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "建议以查找纹理替代高开销函数，用内置 normalize/dot 保证驱动生成更优代码",
            "把逐片元可插值的计算移到顶点阶段，或在 C# 每帧算好再传入 shader",
            "除世界坐标与纹理坐标外优先 half；避免片元 discard/clip 与写深度，以保留 Early depth testing",
            "用 ShaderLab 的 LOD 指令为低端设备准备低开销 SubShader，并手动设置最大 LOD"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "移动端掉帧常常不是模型面数，而是片元着色器把带宽与 Early-Z 一起吃垮。把这份清单当成提交前的 review 项，比等真机发烫后再回头重构省时得多。"
        }
      ]
    },
    {
      "id": "tu-godot-cpu",
      "category": "tutorials",
      "subcategory": "渲染优化",
      "title": "Godot 官方文档：CPU 侧渲染代码的优化思路与实测路径",
      "summary": "Godot 官方文章《Optimizing CPU-side Rendering Code》从引擎开发者视角讲解 CPU 侧渲染瓶颈的定位与优化，适合想理解渲染线程、对象遍历与提交开销的进阶读者。它与 4.9 默认开启独立渲染线程的变化互为参照，能帮助判断哪些瓶颈会随线程拆分缓解。",
      "source": "Godot 官方博客",
      "date": "2026-09-15",
      "url": "https://godotengine.org/article/rendering-cpu-optimizations/",
      "image": "https://godotengine.org/storage/blog/rendering-optimizations-cpu-2026/progress-report-cpu-rendering-optimizations.jpg",
      "badge": "官方文档",
      "badgeType": "engine",
      "readTime": 6,
      "hotScore": 87,
      "tags": [
        "Godot",
        "渲染线程",
        "性能优化"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "文章聚焦 Godot 渲染管线中由 CPU 承担的工作，而非单纯 GPU shader 调优",
            "给出定位瓶颈与改进渲染侧代码的思路，属于引擎 development 类文档",
            "与 Godot 4.9 dev 1 默认启用单独渲染线程的变化形成互补阅读"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "性能优化先看瓶颈属于 CPU 还是 GPU，再选手段。独立渲染线程能缓解逻辑与绘制互相等待，但不会自动减少单帧需要提交的可见对象数量。"
        }
      ]
    },
    {
      "id": "ai-vibeasset",
      "category": "ai",
      "subcategory": "AI 资产管线",
      "title": "VibeAsset 开放公测：通过 MCP 给编码智能体 25 个游戏资产工具与六项质检",
      "summary": "VibeAsset 于 2027 年 1 月 1 日宣布公测，以本地 MCP 服务器加 Rust CLI 向 Claude Code、Cursor、Codex 等提供 25 个游戏资产工具，覆盖绑定、可破坏物拆分与六项质量检查；未通过检查自动退还额度。该说法来自开发者公告，尚无第三方对比数据，六项规则由服务方自己定义。",
      "source": "remio.ai / AI Matter",
      "date": "2027-01-01",
      "url": "https://www.remio.ai/articles/vibeasset-mcp-launch-targets-game-asset-cleanup",
      "image": "https://static.wixstatic.com/media/8fc0e9_3076e52b927b4144bfb687932052de6b~mv2.png/v1/fit/w_2500,h_1330,al_c/8fc0e9_3076e52b927b4144bfb687932052de6b~mv2.png",
      "badge": "AI 工具",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 92,
      "tags": [
        "MCP",
        "游戏资产",
        "质检"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "公测于 2027 年 1 月 1 日宣布，提供 25 个工具，经本地 MCP 服务器接入编码智能体",
            "功能包括角色绑定、可破坏物碎块生成，以及针对文件体积、轴心、几何 detached、缺贴图等六项检查",
            "开发者称未通过质检自动退回额度；官方 MCP Registry 收录标识符 dev.vibeasset/vibeasset，仅证明可发现性",
            "公告未给出与其他服务的量化对比，质检规则由服务方自行定义"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「生成后能不能进引擎」做成自动化验收，比单纯拼生成速度更贴近真实生产。评估这类服务时，重点应拿自己的美术规范去测它的六项规则，而不是只看退款承诺。"
        }
      ]
    },
    {
      "id": "ai-inkling-shader",
      "category": "ai",
      "subcategory": "强化学习",
      "title": "Hugging Face 社区文章：用强化学习训练 Inkling-2-Mini 写动画着色器",
      "summary": "Hugging Face 于 2027 年 1 月 1 日发布社区文章，介绍如何以强化学习微调 Inkling-2-Mini，让模型根据场景描述生成四秒动画着色器代码；文中详述数据混合、检查表与两两对比结合的评判方式。把「能编译运行」升级为「按视觉目标可验证」，是代码生成走向可用的关键一步。",
      "source": "Hugging Face Blog",
      "date": "2027-01-01",
      "url": "https://huggingface.co/blog/harness-hub/inkling-2-mini-shaders",
      "image": "https://cdn-uploads.huggingface.co/production/uploads/62441d1d9fdefb55a0b7d12c/wE8x-gDooYyVbegbt4eFC.png",
      "badge": "AI 研究",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 91,
      "tags": [
        "强化学习",
        "着色器",
        "奖励模型"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "目标是训练 shader adapter，将场景描述转成四秒动画的着色器代码",
            "文章记录数据混合、adapter 训练过程，以及「检查表 + 并排对比」两种评审组合的取舍",
            "用 RL 提升生成可靠着色器的尝试比例，而非仅靠监督微调"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "着色器天然适合做可验证反馈：编译得过、跑得动、帧预算内才可能被采纳。把这类自动评判思路迁移到自家工具链，比盲目扩模型参数更能提高产出稳定性。"
        }
      ]
    },
    {
      "id": "ai-sweeney",
      "category": "ai",
      "subcategory": "行业观点",
      "title": "Tim Sweeney 称开发者适应 AI 的时间窗口是「几个月而非几年」，Epic 正把 AI 编入 UE6",
      "summary": "Epic Games CEO Tim Sweeney 在社交平台发文称 AI 约三个月前才成为传统游戏开发的可行替代，开发者现在只有「几个月」而非数年去适应；80.lv 同步报道 Epic 正把 AI 编入 Unreal Engine 6，并借此帮助工作室跨过蓝图限制。这是厂商负责人的判断，落地效果仍要看工具实机表现。",
      "source": "80.lv",
      "date": "2026-12-30",
      "url": "https://80.lv/articles/tim-sweeney-says-game-developers-have-a-few-months-to-adapt-to-ai-not-years/",
      "image": "https://cdn.80.lv/api/upload/meta/51670/images/6b35808b65af9/contain_1200x630.jpg",
      "badge": "AI 观点",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 93,
      "tags": [
        "Tim Sweeney",
        "UE6",
        "AI 工作流"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Sweeney 在 X 上表示「3 个月前 AI 成为传统游戏开发的可行替代，现在开发者有几个月而非几年去适应」",
            "80.lv 报道称 Epic 正将 AI 能力编入 Unreal Engine 6，并期待借此推动团队从 Blueprints 迁移",
            "文章同时提醒：更快的原型不等于更快的量产或更好的成品"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "对时间窗口的判断可以当作紧迫感来源，不宜当技术路线图。更务实的做法是在现有项目里挑一两个高重复、易验收的环节先接入，用实测提效数据决定投入。"
        }
      ]
    },
    {
      "id": "ai-vavra",
      "category": "ai",
      "subcategory": "AI 与创作",
      "title": "《天国：拯救 2》总监 Daniel Vávra 独立筹备 AI 辅助开放世界 RPG",
      "summary": "Eurogamer 12 月 31 日报道，《天国：拯救 2》总监 Daniel Vávra 正以个人身份构建一款开放世界 RPG，并探讨把 AI 用于内容生产。项目仍处早期，篇幅与工具细节尚未完整公开；与同期大厂强调「全链路 AI」的表态并看，创作侧的取舍差异更值得留意。",
      "source": "Eurogamer",
      "date": "2026-12-31",
      "url": "https://www.eurogamer.net/kingdom-come-deliverance-2-daniel-vavra-ai-open-world-rpg",
      "image": "https://assetsio.gnwcdn.com/Screenshot-2026-12-31-at-14.07.44.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "AI 创作",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 89,
      "tags": [
        "Daniel Vávra",
        "开放世界",
        "AI 叙事"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Daniel Vávra 离开原有大团队后以独立方式推进新开放世界 RPG",
            "报道提到其计划借助 AI 辅助内容制作，具体管线与范围尚未正式公布",
            "与 Epic、Paradox 等公司近期的 AI 表态形成不同视角的对照"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "同一项技术在「大厂管线提效」与「小团队一人扩内容」里扮演的角色并不相同。等项目放出可验证 demo 再评估，比依据表态提前下结论更可靠。"
        }
      ]
    },
    {
      "id": "ai-sceneanything",
      "category": "ai",
      "subcategory": "视频转 3D",
      "title": "NVIDIA SceneAnything：一段视频重建带语义标注的可编辑 Blender 场景",
      "summary": "NVIDIA Real-Time Graphics Research 于 12 月 30 日公布 SceneAnything，仅凭一段实拍或生成视频就在 Blender 中搭出由独立网格组成的场景，物体带「房子、树、船、椅子」等语义标注，可重新布光、移动物体与换机位渲染；演示覆盖整条街道与室内空间，预印本已发 arXiv。",
      "source": "RenderU（援引 NVIDIA 项目页与 arXiv 预印本）",
      "date": "2026-12-31",
      "url": "https://renderu.com/zh/news/post/29190",
      "image": "https://st.renderu.com/og/907102",
      "badge": "AI 3D",
      "badgeType": "ai",
      "readTime": 6,
      "hotScore": 95,
      "tags": [
        "SceneAnything",
        "Blender",
        "智能体重建"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "输出为 Blender 场景，包含独立网格、材质、照明及支持的运动，每个物体带语义标签",
            "由智能体在 Blender 中逐步搭建；主要配置采用 Claude Opus 5.5，亦可换用 NVIDIA Nemotron 3.5 Super VL（质量略低）",
            "与直接让 GPT-6 Astra、Claude Opus 5.5 在 Blender 还原视频相比，几何、布局与材质准确度更高",
            "论文《Agentic Reconstruction of Large-Scale Mesh Scenes from a Single Video》以预印本形式发布"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "从「生成一张图」到「生成可再编辑的分层场景」，关键差别在于语义标注与独立物体。对场景美术，这意味着自动化结果第一次有机会接入既有灯光与镜头流程，而不是只能当背景板。"
        }
      ]
    },
    {
      "id": "ai-3dproto",
      "category": "ai",
      "subcategory": "原型方法",
      "title": "3DM 编译：文字生成临时 3D 模型或可降低独立游戏原型试错成本",
      "summary": "3DM 12 月 31 日编译 tech4gamers 讨论，指出小团队可用文字或草图生成粗略 3D 模型替代纯灰盒，更快比较地标辨识度、掩体轮廓与角色比例；但自动绑定易在肩腿动作上出问题，高面数与材质仍需减面和引擎实测。适合把生成物限定在「可丢弃的临时资产」。",
      "source": "3DM（编译 tech4gamers）",
      "date": "2027-01-01",
      "url": "https://www.3dmgame.com/news/202701/3964786.html",
      "image": "",
      "badge": "AI 工作流",
      "badgeType": "ai",
      "readTime": 5,
      "hotScore": 87,
      "tags": [
        "灰盒",
        "3D 生成",
        "原型"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "观点认为在原型阶段用生成的粗模替代方块灰盒，更易判断地标、掩体形状与镜头中的角色比例",
            "自动绑定可提供初始骨架，但肩部、腿部与服饰配件容易出现变形",
            "生成模型可能面数过高，仍需检查多边形、纹理、材质与骨架并在目标平台实测"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 AI 生成物严格限定为「用完即弃的原型件」，能吃到对比设计的好处，又避开资产质量与许可风险。真正要进正式包体的模型，仍应走人工重拓扑与统一美术规范。"
        }
      ]
    },
    {
      "id": "ai-dial",
      "category": "ai",
      "subcategory": "Agent 格式",
      "title": "Hugging Face 发布 DIAL：用一个小文件定义一个新智能体技能",
      "summary": "Abacus AI 于 2027 年 1 月 1 日在 Hugging Face 发布 DIAL（One Small File, One New Skill），把智能体技能收敛为单一小文件格式，便于复用与分发。与动辄整仓的提示词集合相比，这种轻量封装更适合在团队内沉淀可审查、可版本化的能力单元。",
      "source": "Hugging Face Blog",
      "date": "2027-01-01",
      "url": "https://huggingface.co/blog/abacusai/introducing-dial",
      "image": "https://cdn-uploads.huggingface.co/production/uploads/6a9851f25fb7580424dc70a8/HyUHhx1QduTcZ0w1K7Eqx.png",
      "badge": "AI 智能体",
      "badgeType": "ai",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "DIAL",
        "Agent Skills",
        "格式"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "DIAL 由 Abacus AI 发布，主张「一个小文件对应一个新技能」",
            "强调技能定义的可分发性与复用，文章发布于 2027 年 1 月 1 日",
            "与近期游戏开发领域兴起的 Agent Skills 集合思路形成互补"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "技能文件的粒度越接近单个可验收任务，越容易做版本管理与回归测试。团队如果已经开始沉淀 AI 工作流，先统一格式再谈规模扩张会更省事。"
        }
      ]
    },
    {
      "id": "en-godot49-thread",
      "category": "engine",
      "subcategory": "引擎版本",
      "title": "Godot 4.9 dev 1 默认启用独立渲染线程，面向 CPU 受限场景",
      "summary": "Godot 4.9 dev 1 于 12 月 23 日发布，距 4.8 正式版仅一周多。最主要变化是新项目中默认启用单独渲染线程：引擎绘制当前帧时，物理、脚本与逻辑已开始计算下一帧；官方预计对象多、物理重、逻辑复杂的 CPU 受限游戏收益明显，但未给出具体帧率数字。",
      "source": "RenderU（援引 Godot 官方公告）",
      "date": "2026-12-24",
      "url": "https://renderu.com/zh/news/post/29144",
      "image": "https://st.renderu.com/og/906276",
      "badge": "引擎更新",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 93,
      "tags": [
        "Godot 4.9",
        "渲染线程",
        "性能"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Godot 4.9 dev 1 在新建项目中默认打开单独渲染线程，属预览版本，官方建议备份或用 Git 管理工程",
            "独立线程模式自 Godot 3.1 已存在，此前稳定性不足，如今被认为可大规模检验",
            "预期收益集中在 CPU 成为瓶颈的场景；公告未给出量化帧率提升"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "线程拆分能把逻辑与绘制错开，但它不是万能加速：如果瓶颈在 GPU 或单帧提交量过大，收益会很有限。升级前用同一份真实场景记录帧时间分布，才能判断是否值得切到 dev 分支。"
        }
      ]
    },
    {
      "id": "en-terragen49",
      "category": "engine",
      "subcategory": "地形渲染",
      "title": "Terragen 4.9 引入物体空间着色，Fractal Warp Shader 计算速度近乎翻倍",
      "summary": "Planetside Software 发布 Terragen 4.9，新增物体空间（Object Space）着色与贴图，配合 Transform Input、Transform Merge 节点让同一群落中每个实例拥有独立颜色与透明度；同时 Fractal Warp Shader 优化后计算速度提升近一倍。纹理不再受物体位置、缩放与旋转牵连，适合大规模自然场景。",
      "source": "RenderU",
      "date": "2026-12-30",
      "url": "https://renderu.com/zh/news/post/29181",
      "image": "https://st.renderu.com/og/907028",
      "badge": "引擎工具",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 90,
      "tags": [
        "Terragen 4.9",
        "物体空间",
        "着色器"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "除世界坐标与 UV 外新增物体空间着色，同时适用于群落实例与整颗行星",
            "Transform Input 作用于整条着色器链，Transform Merge 只变换旁支并与主输入混合",
            "Fractal Warp Shader 计算速度提升近一倍，可缩短使用该着色器的场景渲染时间"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "给每个实例独立变色这件事，过去常靠多套材质或顶点色绕路。把空间变换做进着色器节点，既减少了材质数量，也让程序化分布更可控，值得环境美术关注。"
        }
      ]
    },
    {
      "id": "en-flax-facts40",
      "category": "engine",
      "subcategory": "引擎月报",
      "title": "Flax Facts #40 披露 1.14 新编辑器界面：深色主题更紧凑、图标重做",
      "summary": "Flax Engine 12 月 21 日发布 Flax Facts #40，介绍 1.14 将带来的新编辑器 UI：深色主题更密集可读，数值字段支持整块区域拖动滑块，小型枚举改用单选按钮代替下拉；结合 Sprite Atlas 工具改进，编辑器图标也一并重制。属于以交互效率为核心的小步迭代。",
      "source": "Flax Engine 官方博客",
      "date": "2026-12-21",
      "url": "https://flaxengine.com/blog/flax-facts-40/",
      "image": "https://flaxengine.com/wp-content/uploads/2026/12/Post_FlaxFacts040.jpg",
      "badge": "引擎动态",
      "badgeType": "engine",
      "readTime": 4,
      "hotScore": 86,
      "tags": [
        "Flax 1.14",
        "编辑器",
        "UI"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Flax 1.14 主打新编辑器 UI，深色主题提高信息密度与可读性",
            "数值字段改为整块区域可拖动的滑块，小型枚举用单选按钮替代下拉菜单",
            "Sprite Atlas 工具改进后重制了编辑器图标"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "编辑器细节往往决定一天下来省下多少点击。把高频参数从「点开下拉再选」变成「一次点击」，这类改动看着小，实际对长期项目更友好。"
        }
      ]
    },
    {
      "id": "en-flax1132",
      "category": "engine",
      "subcategory": "版本维护",
      "title": "Flax 1.13.2 发布：1.13 分支的后续维护版本",
      "summary": "Flax Engine 发布 1.13.2 维护版本，延续 1.13 系列在 C# 工作流与跨平台导出上的稳定性更新。与侧重界面改版的 1.14 预览信息相比，1.13.2 更适合当前追求稳定生产环境的团队作为升级目标。",
      "source": "Flax Engine 官方博客",
      "date": "2026-11-28",
      "url": "https://flaxengine.com/blog/flax-1-13-2-released/",
      "image": "https://flaxengine.com/wp-content/uploads/2026/11/Post_Flax1132.jpg",
      "badge": "引擎更新",
      "badgeType": "engine",
      "readTime": 4,
      "hotScore": 84,
      "tags": [
        "Flax 1.13.2",
        "维护版"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "1.13.2 为 Flax 1.13 分支的维护更新，发布于 2026 年 11 月 28 日",
            "与 1.14 的新编辑器 UI 计划并行，面向需要稳定版本的项目",
            "官方博客提供该版本发布说明"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "生产项目选版本时，「维护分支」常常比「新特性分支」更值钱。把 1.13.2 与 1.14 的发布时间线对齐规划，能避免在项目冲刺期被迫适配新界面。"
        }
      ]
    },
    {
      "id": "en-unity7-page",
      "category": "engine",
      "subcategory": "版本路线",
      "title": "Unity 7 官方页面明确 2027 年初上市、CoreCLR 与神经放大为关键方向",
      "summary": "Unity 官方 Unity 7 页面写明下一代引擎预计 2027 年初上市，并强调「无重大变更」——Unity 6 构建的内容可迁移；主要方向包括 CoreCLR 加速开发周期、面向编码智能体的协作能力，以及通过单个渲染器与神经放大实现跨设备高端视觉。",
      "source": "Unity 官方发布页",
      "date": "2027-01-01",
      "url": "https://unity.com/releases/unity-7",
      "image": "https://cdn.sanity.io/images/fuvbjjlp/production/f4277b96800be1707ef6ec3805cb5380a97a6655-1192x403.png",
      "badge": "引擎路线",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 92,
      "tags": [
        "Unity 7",
        "CoreCLR",
        "神经渲染"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "官方页面标注「Coming soon」，Unity 7 预计 2027 年初发布，定位 Unity 6 架构的直接延续",
            "CoreCLR 用于加速 Play Mode 与开发周期，并强调让更多人和编码代理参与项目",
            "图形方向包括神经放大，通过单个渲染器在所有支持设备上呈现高端视觉效果",
            "官方同时提醒升级仍有过时 API 转错误、包迁移与最低配置提高等常规破坏性变化"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "「无重大变更」指的是无需重建项目，不等于零适配成本。现在把工程升到最新 Unity 6 版本、清理废弃 API，是迎接 2027 年初 Unity 7 最稳妥的准备。"
        }
      ]
    },
    {
      "id": "en-mitsuba310",
      "category": "engine",
      "subcategory": "离线渲染",
      "title": "Mitsuba 3.10 支持 Python 自定义形状与运动模糊，附 20 个 CC BY 室内场景",
      "summary": "EPFL 开发的 Mitsuba 3.10 于 12 月 23 日发布，新增 Python 编写的自定义形状、运动模糊与面向大量灯具场景的光源层级结构；同时公开 20 个转换为 Mitsuba 格式的 Evermotion Archinteriors 室内场景，按 CC BY 4.0 授权使用。科研级渲染器与开放场景结合，适合做光照对照实验。",
      "source": "RenderU",
      "date": "2026-12-24",
      "url": "https://renderu.com/zh/news/post/29147",
      "image": "https://st.renderu.com/og/906322",
      "badge": "渲染引擎",
      "badgeType": "engine",
      "readTime": 5,
      "hotScore": 88,
      "tags": [
        "Mitsuba 3.10",
        "CC BY",
        "光线传输"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "新增 Python 自定义形状，补齐此前材质、纹理可写而几何体必须底层实现的缺口",
            "加入运动模糊与光源层级结构，针对灯具数量庞大的场景优化",
            "随版本放出 20 个 Evermotion Archinteriors 室内场景，CC BY 4.0 许可，需署名",
            "Mitsuba 3 支持正向渲染与反向场景参数推断，可运行于 CPU 或带硬件光追的 NVIDIA 显卡"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "有了现成的 CC BY 室内场景，做全局光照或反演实验不必再从零搭测试间。用作参考或对照基准时记得保留署名与许可记录，尤其商业项目更要把来源表补齐。"
        }
      ]
    },
    {
      "id": "ga-skyblivion",
      "category": "games",
      "subcategory": "模组与重制",
      "title": "《Skyblivion》定档 2027 年 3 月 20 日：用《天际》引擎重做《湮灭》，全部物件手工摆放",
      "summary": "始于 2012 年的玩家模组《Skyblivion》终于公布发售日：2027 年 3 月 20 日，恰逢《上古卷轴 4：湮灭》2006 年首发 20 周年；PC Gamer 报道称项目放出超过 30 分钟最终开发日志，团队强调没有任何程序化生成，花草、石头、泥蟹与强盗均由布景部门手工放置，并计划后续重做全部 9 部 DLC。",
      "source": "PC Gamer",
      "date": "2027-01-01",
      "url": "https://www.pcgamer.com/games/the-elder-scrolls/its-happening-skyblivion-finally-has-a-release-date/",
      "image": "https://cdn.mos.cms.futurecdn.net/faqUvjRi9B8N4ZNshXGQ7o-2560-80.jpg",
      "badge": "游戏动态",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 94,
      "tags": [
        "Skyblivion",
        "Oblivion",
        "模组"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "发售日定为 2027 年 3 月 20 日，对应《湮灭》2006 年 3 月 20 日发售 20 周年",
            "项目自 2012 年启动，用《天际》引擎重做《湮灭》，同步发布超过 30 分钟最终开发者日志",
            "项目负责人称设施内没有任何程序化生成，所有物件由布景部门手工摆放，城市、堡垒与地牢均已扩建",
            "原任务全部保留并加入扩展，团队计划后续重制全部 9 部 DLC（含 Shivering Isles）"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "十余年长跑靠的不是一键迁移工具，而是持续的手工重建与版本维护。对做开放世界复刻或大地图内容的人，这份「拒绝程序化填图」的取舍，反而解释了成品为何有辨识度。"
        }
      ]
    },
    {
      "id": "ga-infinity",
      "category": "games",
      "subcategory": "开放世界",
      "title": "网易《无限大》全球预约破 3440 万，1 月 15 日上线且角色不设卡池",
      "summary": "网易与 Naked Rain 工作室开发的免费开放世界 RPG《无限大》全球预约突破 3440 万，定档 1 月 15 日上线；距最后一档预约目标不到 51.5 万。两座都市支持载具驾驶与钩索摆荡，可玩角色随剧情推进解锁，商店以外观为主、不设角色卡池。",
      "source": "3DM（编译 Notebookcheck）",
      "date": "2027-01-01",
      "url": "https://www.3dmgame.com/news/202701/3964787.html",
      "image": "",
      "badge": "新游上线",
      "badgeType": "game",
      "readTime": 5,
      "hotScore": 93,
      "tags": [
        "无限大",
        "开放世界",
        "商业化"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "全球预约突破 3440 万，1 月 15 日上线；前四档目标已达成，最后一档尚差不到 51.5 万预约",
            "两座现代都市提供载具驾驶、钩索高楼摆荡与战斗角色切换",
            "与常见抽卡动漫 RPG 不同，可玩角色随剧情解锁，商店主要出售外观类商品"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把角色获取从卡池挪到主线，等于把商业化压力更多压在外观与留存上。都市开放世界的消费曲线能否跑通，1 月上线后的长线数据比预约数更能说明问题。"
        }
      ]
    },
    {
      "id": "ga-nishui-re",
      "category": "games",
      "subcategory": "引擎迁移",
      "title": "网易《逆水寒》端游官宣用虚幻 5 重制，预计 2027 年内上线",
      "summary": "网易《逆水寒》官方发布视频，宣布端游正式成为网易首个虚幻引擎 5 重制项目，预计 2027 年内上线。老 MMORPG 跨引擎重制涉及资产管线、光照与网络同步的整体重建，既是技术升级，也是一份长期维护成本账单。",
      "source": "游民星空",
      "date": "2027-01-01",
      "url": "https://www.gamersky.com/news/202701/2284197.shtml",
      "image": "",
      "badge": "引擎迁移",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 90,
      "tags": [
        "逆水寒",
        "UE5",
        "重制"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "《逆水寒》官方视频宣布端游将通过虚幻引擎 5 重制，预计 2027 年内上线",
            "官方称这是网易首个虚幻 5 引擎重制项目",
            "视频展示重制画面，具体技术细节与测试排期尚未完整披露"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "运营多年的端游做整引擎迁移，难点从来不只是画面：历史资产、特效脚本与服务端协议都要重新对齐。先看首轮测试的帧率与老账号数据迁移方案，再谈画质收益更稳妥。"
        }
      ]
    },
    {
      "id": "ga-yuanchu",
      "category": "games",
      "subcategory": "UE5 实机",
      "title": "米哈游写实奇幻《源初之结》放出 UE5 实机片段，官方称不代表最终形态",
      "summary": "米哈游多人合作动作游戏《源初之结》发布「幽梦河域」一隅实机彩蛋，官方注明由实机录制、内容不代表最终形态。作品采用虚幻引擎 5 与写实画风，融合《山海经》凶兽、九尾狐与西方神话巨龙元素，玩家扮演「织者」组队讨伐。",
      "source": "游民星空",
      "date": "2027-01-01",
      "url": "https://www.gamersky.com/news/202701/2284276.shtml",
      "image": "",
      "badge": "实机披露",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 88,
      "tags": [
        "源初之结",
        "UE5",
        "米哈游"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "新片段名为「幽梦河域」一隅，官方说明为实机录制、仍在积极开发、不代表最终形态",
            "游戏采用虚幻引擎 5，是米哈游少见的写实画风多人合作动作游戏",
            "题材融合《山海经》凶兽、九尾狐与西方神话巨龙，玩家扮演「织者」组队讨伐"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "短实机彩蛋最适合观察光照、材质和镜头调度，但不宜据此推断完成度或上线时间。把官方「不代表最终形态」这句话保留在判断里，是读预告的基本功。"
        }
      ]
    },
    {
      "id": "ga-chengqing",
      "category": "games",
      "subcategory": "国产单机",
      "title": "国产虚幻 5 单机《下一站青城》定档 1 月 21 日 EA，完整版计划 4 月下旬",
      "summary": "国产买断制国风神话开放世界单机《下一站青城》宣布 2027 年 1 月 21 日开启抢先体验，问道封测已在 WeGame 与 Steam 开启，完整版计划 4 月下旬发售。EA 版开放南方大陆、青城派主线与沙盒百工，官方称提供 50 小时以上内容，优先保证深度而非铺开宽度。",
      "source": "3DM",
      "date": "2026-12-31",
      "url": "https://www.3dmgame.com/news/202612/3964671.html",
      "image": "",
      "badge": "发售排期",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 87,
      "tags": [
        "下一站青城",
        "UE5",
        "EA"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "2027 年 1 月 21 日开启抢先体验，完整版计划 4 月下旬发售，封测已在 WeGame 与 Steam 开放",
            "EA 版开放南方大陆、青城派部分主线、开放世界探索与沙盒百工，官方称 50 小时以上内容",
            "开发组明确表示缩小内容宽度、优先打磨深度，PV 画面为实机录制"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "先收窄地图与宗门数量再进 EA，比一次铺满却半成品更负责任。对单机团队，EA 阶段能把性能与战斗手感反馈提前收回来，但也要守住「承诺范围」不随口碑临时膨胀。"
        }
      ]
    },
    {
      "id": "ga-stalker2",
      "category": "games",
      "subcategory": "后续内容",
      "title": "《潜行者 2》发布神秘新年视频预告 2027 年下一章",
      "summary": "GSC 于跨年节点放出一段含蓄的新年视频，暗示《潜行者 2》下一章节将在 2027 年推出，Eurogamer 12 月 31 日对此作了报道。视频未给出具体名称、日期或玩法细节，现阶段只能确认「有新内容在推进」，不宜扩展解读。",
      "source": "Eurogamer",
      "date": "2026-12-31",
      "url": "https://www.eurogamer.net/stalker-2-next-chapter-teaser-2027-monolith",
      "image": "https://assetsio.gnwcdn.com/Screenshot-2026-12-31-at-15.01.50.png?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "内容预告",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "Stalker 2",
        "2027",
        "DLC"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "新年视频以隐晦方式指向 2027 年的下一章节，未公布具体标题与发售窗口",
            "报道将视频解读为针对 Monolith 相关内容的预告，官方尚未给出详细说明",
            "现阶段可确认的信息仅限「后续章节在开发中」"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "短预告的价值在于维持社区预期，而不是交付信息。做内容排期时把「已官宣日期」与「暗示方向」分开记录，能避免把模糊信号写进项目计划。"
        }
      ]
    },
    {
      "id": "ga-dark-heresy",
      "category": "games",
      "subcategory": "发售调整",
      "title": "Owlcat《战锤 40,000：暗黑异端》延期四周至 2027 年 2 月，用于打磨",
      "summary": "Eurogamer 12 月 30 日报道，Owlcat 将《战锤 40,000：暗黑异端》发售推迟四周到 2027 年 2 月，理由是还需要更多打磨时间。四周属于短延期，通常对应修复与性能优化窗口，比大范围跳票对玩家预期冲击小。",
      "source": "Eurogamer",
      "date": "2026-12-30",
      "url": "https://www.eurogamer.net/warhammer-40000-dark-heresy-delayed-february-2027",
      "image": "https://assetsio.gnwcdn.com/warhammer-40k-dark-heresy_rowA3Iz.jpg?width=1200&height=630&fit=crop&enable=upscale",
      "badge": "发售调整",
      "badgeType": "game",
      "readTime": 4,
      "hotScore": 84,
      "tags": [
        "Owlcat",
        "Dark Heresy",
        "延期"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "发售时间顺延四周至 2027 年 2 月，官方理由为继续打磨",
            "Owlcat 此前以大型 CRPG 开发见长，本次调整幅度相对有限",
            "延期公告未涉及内容删减或平台变化"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "临近发售的短延期，往往比硬着头皮上线更省口碑。把最后几周留给兼容性、存档与平衡性回归，是 CRPG 这类长流程作品尤其不能省的步骤。"
        }
      ]
    },
    {
      "id": "co-vibegame",
      "category": "contest",
      "subcategory": "Game Jam",
      "title": "VibeGame — AI Game Jam #1 开放报名：1 月 14—17 日 72 小时，主题 Best AI Game",
      "summary": "VibeGame 在 itch.io 开放首届 AI Game Jam，比赛于 2027 年 1 月 14 日 17:00 UTC 开始、1 月 17 日 17:00 UTC 截止提交，主题为「Best AI Game」；允许个人或最多 3 人组队，AI 辅助与纯手工制作均可，免费参加且作品须在投票结束前保持免费。",
      "source": "itch.io: VibeGame",
      "date": "2027-01-01",
      "url": "https://itch.io/jam/vibegame-ai-game-jam-1",
      "image": "",
      "badge": "赛事 Jam",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 87,
      "tags": [
        "Game Jam",
        "AI 游戏",
        "itch.io"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "赛程：2027 年 1 月 14 日 17:00 UTC 开始，1 月 17 日 17:00 UTC 提交截止，1 月 20 日公布结果",
            "主题 Best AI Game，不限制类型、引擎或 AI 使用比例，纯手工作品同样欢迎",
            "个人或最多 3 人组队，须为 Jam 期间新建项目，提交作品在投票结束前免费游玩",
            "按创意、玩家体验、视觉、音乐音效四项评分，页面注明赞助奖品尚未最终确认"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "主题鼓励 AI 但不限定 AI，对想比较「手工与辅助两条路线」的学生团队很友好。三天时长适合把范围压到一个有明确胜负反馈的小循环，别把题材野心铺得太大。"
        }
      ]
    },
    {
      "id": "co-g4c",
      "category": "contest",
      "subcategory": "学生赛事",
      "title": "Games for Change 学生挑战赛 1 月 Jam：1 月 8—18 日，总奖 1 万美元",
      "summary": "Games for Change 于 1 月 8 日 12:00 至 1 月 18 日 14:59（官方页面时区）举办学生挑战赛一月版 Game Jam，面向 13—25 岁、可单人或多至 6 人组队，作品须浏览器可玩；总冠军奖 1 万美元，参赛作品可继续完善并于 2027 年 3 月 29 日前提交正式竞赛。",
      "source": "itch.io: Games for Change",
      "date": "2027-01-01",
      "url": "https://itch.io/jam/games-for-change-student-challenge-game-jam-2026-27",
      "image": "",
      "badge": "学生赛事",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 88,
      "tags": [
        "学生竞赛",
        "社会议题",
        "$10000"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "Jam 投稿窗口为 2027 年 1 月 8 日至 1 月 18 日，主题在开赛时公布，官方要求包含 AI 使用披露",
            "面向 13—25 岁青少年，单人或多至 6 人团队；作品须通过 itch.io 链接在浏览器运行",
            "可继续打磨并在 2027 年 3 月 29 日 23:59 PT 前提交 2026–2027 学生挑战赛，顶端奖 1 万美元",
            "支持 Twine、Bitsy、Scratch、Construct、Godot、Unity WebGL、GameMaker 等低门槛工具"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把「Jam 作品」设计成可继续迭代的竞赛入口，比一次性活动更有价值。对零基础学生，先用 Twine 或 Bitsy 完成一个能跑通的社会议题小故事，再考虑升级引擎。"
        }
      ]
    },
    {
      "id": "co-ggj-madrid",
      "category": "contest",
      "subcategory": "Game Jam",
      "title": "GGJ 2027 马德里 UCM-Voxel 站：1 月 29—31 日，连续 18 届参与的线下站点",
      "summary": "Global Game Jam 2027 马德里站点由马德里康普顿斯大学（UCM）联合 Voxel School 与 Madrid in Game 举办，地点设在 UCM María Zambrano 图书馆，时间为 2027 年 1 月 29 日 15:00 至 1 月 31 日 20:00，免费、48 小时开放、限 18 岁以上。该站自 2009 年以来每届 GGJ 均参与。",
      "source": "Global Game Jam 官方站点页",
      "date": "2027-01-01",
      "url": "https://globalgamejam.org/jam-sites/2027/ggj27-ucm-voxel-madrid-game",
      "image": "",
      "badge": "赛事 Jam",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 85,
      "tags": [
        "GGJ 2027",
        "线下站点",
        "UCM"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "赛程为 2027 年 1 月 29 日 15:00 至 1 月 31 日 20:00，场地为 UCM María Zambrano 图书馆",
            "由马德里康普顿斯大学、Voxel School、Madrid in Game 联合组织，是西班牙自 2009 年起从未缺席的 GGJ 站点",
            "免费参加，48 小时开放，提供导师、餐饮与无障碍设施，限 18 岁以上，报名表见 gamejam.es"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "高校图书馆 + 游戏学院联办的模式，让零基础学生也能在导师帮助下完成首个 48 小时作品。看到海外站点的设施清单，也能反推国内校园 Jam 还最容易补哪几块。"
        }
      ]
    },
    {
      "id": "co-tencent-engine",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "腾讯校招游戏引擎开发岗开放：覆盖神经渲染、物理动画与 AI 工具链",
      "summary": "腾讯校招官网「游戏引擎开发」岗位面向应届毕业生开放，工作地为 IEG 互动娱乐事业群（深圳、北京、上海、成都、杭州可选），职责覆盖下一代图形渲染、物理与动画底座、AIGC 工具链以及跨平台极限性能优化，要求熟悉 C++/C# 与 Unreal、Unity 架构。",
      "source": "腾讯校园招聘官网",
      "date": "2027-01-01",
      "url": "https://join.qq.com/post_detail.html?pid=1&id=221&tid=2",
      "image": "",
      "badge": "招聘·校招",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 90,
      "tags": [
        "腾讯校招",
        "引擎开发",
        "图形渲染"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "岗位归属 IEG，面向应届毕业生，工作地点含深圳总部、北京、上海、成都、杭州",
            "职责包括核心渲染管线、神经渲染与 AI 超分落地、碰撞与物理仿真、资源管线与 PCG 工具流",
            "要求数据结构、操作系统与计算机体系结构基础，熟练 C++/C# 并了解 Unreal 或 Unity 架构"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "岗位描述把「引擎」拆成渲染、物理、工具链、性能四条线，正好可作为在校生自查知识结构的清单。想投引擎岗，拿一个可演示的渲染或工具小项目出来，比只列课程名更有说服力。"
        }
      ]
    },
    {
      "id": "co-lilith-intern",
      "category": "contest",
      "subcategory": "招聘·校招",
      "title": "莉莉丝 27/28 届技术类校招储备实习：客户端、引擎、服务器与算法四方向",
      "summary": "莉莉丝游戏开放 27 届与 28 届技术类校招储备实习，覆盖客户端、引擎、服务器与算法四个方向，技术栈包括 UE4/UE5、Unity、C++、C#、Go、Lua、Python 与 AI；岗位配 1V1 导师并有转正名额，每次最多同时投递两个岗位。岗位信息以招聘官网实时刷新为准。",
      "source": "超级简历 WonderCV（汇总莉莉丝招聘公告）",
      "date": "2026-12-15",
      "url": "https://www.wondercv.com/xiaozhao/lilith-games-tech-intern-2027-2028-23249-08bb27",
      "image": "",
      "badge": "招聘·校招",
      "badgeType": "event",
      "readTime": 4,
      "hotScore": 88,
      "tags": [
        "莉莉丝",
        "校招实习",
        "引擎"
      ],
      "content": [
        {
          "title": "事实要点",
          "type": "list",
          "items": [
            "面向毕业时间在 2027 年 1—12 月的 27 届与 2028 年 1—12 月的 28 届学生",
            "四个方向：客户端开发、引擎开发（图形渲染/资源管理/基础工具）、服务器开发、算法（游戏 AI 与智能体）",
            "涉及 UE4/UE5、Unity、C++、C#、Go、Lua、Python 与 AI，配 1V1 导师与转正名额",
            "每次最多同时投递 2 个岗位，具体岗位名称与届次以莉莉丝招聘官网为准"
          ]
        },
        {
          "title": "学习观察",
          "type": "text",
          "text": "把 27 届与 28 届一起纳入储备实习，意味着低年级也能提前进入真实项目。引擎方向写明了「图形渲染 + 平台适配 + 性能」，准备作品集时围绕这三项给出可量化结果最有效。"
        }
      ]
    }
  ]
};
