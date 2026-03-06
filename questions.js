// 职业卡点诊断 - 题目数据
// 每道题4个选项，每个选项对应一组类型加分
// scores格式: { 类型ID: 分数 }

const QUESTIONS = [
  // ===== 基础版 12 题 =====
  {
    id: 1,
    text: "周五晚上，你收到一家心仪公司的offer，要求下周一答复。你的第一反应是？",
    options: [
      { text: "先算现在银行卡里有多少钱，够不够撑过试用期", scores: { safety: 3, anchor: 1 } },
      { text: "先打电话问爸妈/朋友觉得这公司怎么样", scores: { mirror: 3, anchor: 1 } },
      { text: "翻出另外三个还没回复的offer，对比一下哪个更好", scores: { collector: 3, chaser: 1 } },
      { text: "想了一晚上这份工作到底有没有意义", scores: { meaning: 3, doubt: 1 } }
    ]
  },
  {
    id: 2,
    text: "你在当前的工作中已经做了3年，最近总觉得哪里不对。下面哪个最像你的感受？",
    options: [
      { text: "不讨厌，但也不期待明天上班", scores: { drifter: 3, sunk: 1 } },
      { text: "这份工作很稳定，但不是我真正想做的", scores: { rebel: 3, safety: 1 } },
      { text: "已经投入这么多年了，现在换总觉得可惜", scores: { sunk: 3, drifter: 1 } },
      { text: "我一直在想有没有更适合我的，但说不清到底是什么", scores: { doubt: 3, meaning: 1 } }
    ]
  },
  {
    id: 3,
    text: "有人问你'你以后想干嘛'，你内心的真实反应是？",
    options: [
      { text: "我其实知道，但说出来怕别人觉得不靠谱", scores: { rebel: 3, mirror: 1 } },
      { text: "我有好几个想法，但不知道该选哪个", scores: { collector: 3, chaser: 1 } },
      { text: "我也想知道……", scores: { doubt: 2, meaning: 2 } },
      { text: "我想过，但一想到要放弃现在的就算了", scores: { safety: 2, sunk: 2 } }
    ]
  },
  {
    id: 4,
    text: "你刷到一个同龄人转型成功的故事，第一反应是？",
    options: [
      { text: "羡慕，但她的情况跟我不一样，我有家庭要顾", scores: { anchor: 3, safety: 1 } },
      { text: "她是不是运气好？我没有这种命", scores: { doubt: 3, drifter: 1 } },
      { text: "我也行，但我得先准备准备", scores: { preparer: 3, safety: 1 } },
      { text: "这个赛道好像不错，我要不要也试试", scores: { chaser: 3, collector: 1 } }
    ]
  },
  {
    id: 5,
    text: "下面哪种说法最让你扎心？",
    options: [
      { text: "你不是不够好，你是不敢开始", scores: { preparer: 3, doubt: 1 } },
      { text: "你不是在选择，你是在逃避选择", scores: { collector: 2, drifter: 2 } },
      { text: "你活在别人的期待里，但你自己想要什么？", scores: { mirror: 3, anchor: 1 } },
      { text: "你一直在追风口，但从来没停下来问过自己要什么", scores: { chaser: 3, meaning: 1 } }
    ]
  },
  {
    id: 6,
    text: "周末你终于有一天完全自由，没有任何安排。你会？",
    options: [
      { text: "研究一下最近什么行业/副业比较火", scores: { chaser: 3, collector: 1 } },
      { text: "做那件一直想做但没时间做的事（画画/写东西/做手工）", scores: { rebel: 3, meaning: 1 } },
      { text: "瘫着，什么也不想做——终于不用应付任何人了", scores: { drifter: 2, anchor: 2 } },
      { text: "列个清单，把想学的东西排一下优先级", scores: { preparer: 3, collector: 1 } }
    ]
  },
  {
    id: 7,
    text: "你想过辞职，但最后没辞。真正阻止你的是什么？",
    options: [
      { text: "下一份工作还没找到，万一……", scores: { safety: 3, preparer: 1 } },
      { text: "家人/伴侣不会同意的", scores: { anchor: 3, mirror: 1 } },
      { text: "在这个公司已经这么久了，走了不甘心", scores: { sunk: 3, drifter: 1 } },
      { text: "说实话，没想好辞了去做什么", scores: { meaning: 2, doubt: 2 } }
    ]
  },
  {
    id: 8,
    text: "你最怕听到别人说你什么？",
    options: [
      { text: "你怎么还在做这个？", scores: { sunk: 2, drifter: 2 } },
      { text: "你想法太多了，定不下来", scores: { collector: 3, chaser: 1 } },
      { text: "你也太保守了吧", scores: { safety: 3, preparer: 1 } },
      { text: "你就是胡闹/不正经", scores: { rebel: 3, mirror: 1 } }
    ]
  },
  {
    id: 9,
    text: "如果有人给你一笔钱，够你不工作活两年。你会？",
    options: [
      { text: "先存着，继续上班，万一两年后钱花完了呢", scores: { safety: 3, drifter: 1 } },
      { text: "立刻去做那个一直想做但不敢做的事", scores: { rebel: 3, preparer: 1 } },
      { text: "花半年想清楚到底做什么，再动手", scores: { preparer: 2, meaning: 2 } },
      { text: "试三到四个不同方向，看哪个有感觉", scores: { collector: 2, chaser: 2 } }
    ]
  },
  {
    id: 10,
    text: "你在职业上最大的遗憾是什么？",
    options: [
      { text: "没有早点开始做真正想做的事", scores: { rebel: 2, preparer: 2 } },
      { text: "太在意别人的看法，错过了一些机会", scores: { mirror: 3, anchor: 1 } },
      { text: "换了太多方向，没有一个深入下去的", scores: { chaser: 3, collector: 1 } },
      { text: "一直在一条路上走，但不确定对不对", scores: { sunk: 2, doubt: 2 } }
    ]
  },
  {
    id: 11,
    text: "深夜，你一个人的时候，最常想的是？",
    options: [
      { text: "我到底行不行？", scores: { doubt: 3, preparer: 1 } },
      { text: "如果当初选了另一条路会怎样？", scores: { sunk: 2, collector: 2 } },
      { text: "我要是没有这些顾虑就好了", scores: { anchor: 2, safety: 2 } },
      { text: "这样的日子还要过多久？", scores: { drifter: 3, meaning: 1 } }
    ]
  },
  {
    id: 12,
    text: "你觉得自己最需要的是什么？",
    options: [
      { text: "一个安全感——知道即使失败也能兜底", scores: { safety: 3, anchor: 1 } },
      { text: "一个许可——有人告诉我'你可以去做'", scores: { mirror: 2, rebel: 2 } },
      { text: "一个方向——知道到底该往哪走", scores: { meaning: 2, doubt: 2 } },
      { text: "一个推力——有什么东西逼我一把", scores: { drifter: 2, preparer: 2 } }
    ]
  },

  // ===== 完整版额外 24 题 =====
  {
    id: 13,
    text: "你报了一个线上课程，学了三天就不想学了。真实原因是？",
    options: [
      { text: "发现这个领域没有想象中那么火了", scores: { chaser: 3, collector: 1 } },
      { text: "觉得自己学得太慢，别人都比我厉害", scores: { doubt: 3, preparer: 1 } },
      { text: "突然觉得就算学完了也不会辞职去做", scores: { safety: 2, drifter: 2 } },
      { text: "家里人问我学这个干嘛，我答不上来", scores: { mirror: 3, rebel: 1 } }
    ]
  },
  {
    id: 14,
    text: "你的好朋友刚辞职去创业了，你最想问她的是？",
    options: [
      { text: "你老公/家人怎么说？", scores: { anchor: 3, mirror: 1 } },
      { text: "你不怕失败吗？存了多少钱？", scores: { safety: 3, sunk: 1 } },
      { text: "你怎么确定这个方向是对的？", scores: { meaning: 2, doubt: 2 } },
      { text: "你做的这个领域还有机会吗？", scores: { chaser: 3, collector: 1 } }
    ]
  },
  {
    id: 15,
    text: "你工作中最不能忍受的是什么？",
    options: [
      { text: "做着自己不感兴趣的事但又不得不做", scores: { rebel: 3, meaning: 1 } },
      { text: "付出很多但得不到认可", scores: { mirror: 2, doubt: 2 } },
      { text: "感觉自己在原地踏步没有成长", scores: { drifter: 2, preparer: 2 } },
      { text: "太忙了，完全没时间想自己到底要什么", scores: { collector: 2, meaning: 2 } }
    ]
  },
  {
    id: 16,
    text: "你的职业焦虑最容易在什么时候爆发？",
    options: [
      { text: "同学聚会，发现别人都比我混得好", scores: { mirror: 3, doubt: 1 } },
      { text: "年底写总结，发现这一年又白过了", scores: { drifter: 3, sunk: 1 } },
      { text: "看到一个新行业火了，但自己什么都不会", scores: { chaser: 2, doubt: 2 } },
      { text: "孩子的费用又涨了，我的工资还是老样子", scores: { anchor: 3, safety: 1 } }
    ]
  },
  {
    id: 17,
    text: "如果让你用一个词形容自己在职业上的状态，你选？",
    options: [
      { text: "犹豫", scores: { safety: 2, preparer: 2 } },
      { text: "迷茫", scores: { meaning: 2, doubt: 2 } },
      { text: "拧巴", scores: { rebel: 2, mirror: 2 } },
      { text: "焦躁", scores: { chaser: 2, collector: 2 } }
    ]
  },
  {
    id: 18,
    text: "你做过最接近'改变'的一次行动是？",
    options: [
      { text: "投了简历但面试前退缩了", scores: { safety: 2, preparer: 2 } },
      { text: "开了一个副业的账号但一直没更新", scores: { rebel: 2, drifter: 2 } },
      { text: "跟伴侣提过想换工作但被劝住了", scores: { anchor: 3, mirror: 1 } },
      { text: "研究了好几个方向但一个都没开始", scores: { collector: 2, chaser: 2 } }
    ]
  },
  {
    id: 19,
    text: "你理想中的工作状态是什么样的？",
    options: [
      { text: "稳定的收入 + 做自己喜欢的事", scores: { safety: 2, rebel: 2 } },
      { text: "被认可、有影响力", scores: { mirror: 2, meaning: 2 } },
      { text: "自由、不被管、时间自己安排", scores: { rebel: 3, anchor: 1 } },
      { text: "一直在学习和成长的感觉", scores: { preparer: 2, collector: 2 } }
    ]
  },
  {
    id: 20,
    text: "别人眼中的你 vs 你自己知道的你，最大的反差是？",
    options: [
      { text: "别人觉得我很稳，但我内心一直在纠结", scores: { safety: 2, drifter: 2 } },
      { text: "别人觉得我挺成功的，但我总觉得自己不够好", scores: { doubt: 3, mirror: 1 } },
      { text: "别人觉得我很听话/乖，但我心里有很多叛逆的想法", scores: { rebel: 3, mirror: 1 } },
      { text: "别人觉得我什么都行，但我其实不知道哪个是最适合的", scores: { collector: 3, doubt: 1 } }
    ]
  },
  {
    id: 21,
    text: "你在做重大决定前，最常用的方法是？",
    options: [
      { text: "到处问人——朋友、家人、网上的测评", scores: { mirror: 3, doubt: 1 } },
      { text: "列pros和cons清单，反复权衡", scores: { preparer: 2, safety: 2 } },
      { text: "拖着不决定，等到deadline再说", scores: { drifter: 2, sunk: 2 } },
      { text: "冲动地想好了，然后冷静下来又不敢了", scores: { rebel: 2, safety: 2 } }
    ]
  },
  {
    id: 22,
    text: "你对'成功'的定义，哪个最接近你内心的真实想法？",
    options: [
      { text: "财务自由，想做什么做什么", scores: { safety: 2, chaser: 2 } },
      { text: "做的事有意义，被需要", scores: { meaning: 3, mirror: 1 } },
      { text: "被认可——别人觉得你厉害", scores: { mirror: 3, doubt: 1 } },
      { text: "做自己喜欢的事，养得活自己就行", scores: { rebel: 3, meaning: 1 } }
    ]
  },
  {
    id: 23,
    text: "你有没有一个'秘密的梦想'？如果有，你不说出来的原因是？",
    options: [
      { text: "怕别人笑话", scores: { mirror: 3, rebel: 1 } },
      { text: "觉得自己可能做不到", scores: { doubt: 3, preparer: 1 } },
      { text: "有，但已经过了那个年纪了", scores: { sunk: 3, drifter: 1 } },
      { text: "我没有一个固定的梦想，兴趣一直在变", scores: { chaser: 2, collector: 2 } }
    ]
  },
  {
    id: 24,
    text: "你最容易在什么情况下放弃一个新的尝试？",
    options: [
      { text: "别人说'这个不行/太难了'", scores: { mirror: 3, doubt: 1 } },
      { text: "做了一段时间没看到结果", scores: { preparer: 2, chaser: 2 } },
      { text: "家里出了点事，精力顾不过来了", scores: { anchor: 3, drifter: 1 } },
      { text: "发现了另一个更有意思的方向", scores: { chaser: 3, collector: 1 } }
    ]
  },
  {
    id: 25,
    text: "回顾你的职业经历，你觉得自己的选择模式更像？",
    options: [
      { text: "每次都选最安全的选项", scores: { safety: 3, preparer: 1 } },
      { text: "每次都问了一圈人才决定", scores: { mirror: 3, anchor: 1 } },
      { text: "很少主动选择，都是被推着走的", scores: { drifter: 3, sunk: 1 } },
      { text: "选了又后悔，后悔又不改", scores: { sunk: 2, doubt: 2 } }
    ]
  },
  {
    id: 26,
    text: "你看职场/创业类内容时，最容易被什么标题吸引？",
    options: [
      { text: "'0基础入行XX，月入X万'", scores: { chaser: 3, safety: 1 } },
      { text: "'30岁转型来得及吗？'", scores: { sunk: 3, doubt: 1 } },
      { text: "'如何找到真正热爱的事'", scores: { meaning: 3, rebel: 1 } },
      { text: "'有家庭有房贷，怎么转行'", scores: { anchor: 3, safety: 1 } }
    ]
  },
  {
    id: 27,
    text: "你的拖延症最常在什么事情上发作？",
    options: [
      { text: "更新简历/作品集", scores: { preparer: 3, doubt: 1 } },
      { text: "跟家人谈自己的职业想法", scores: { anchor: 2, mirror: 2 } },
      { text: "做那个'想了很久但一直没开始'的副业", scores: { rebel: 2, drifter: 2 } },
      { text: "做最终决定——选A还是选B", scores: { collector: 2, safety: 2 } }
    ]
  },
  {
    id: 28,
    text: "如果你今天可以跟10年前的自己说一句话，你最想说？",
    options: [
      { text: "别害怕，早点开始", scores: { preparer: 2, safety: 2 } },
      { text: "别管别人怎么说，听自己的", scores: { mirror: 2, rebel: 2 } },
      { text: "别在一条路上死磕，早点换", scores: { sunk: 3, drifter: 1 } },
      { text: "别什么都想要，选一个扎下去", scores: { collector: 2, chaser: 2 } }
    ]
  },
  {
    id: 29,
    text: "你的伴侣/家人了解你真实的职业想法吗？",
    options: [
      { text: "了解，但他们不支持", scores: { anchor: 3, rebel: 1 } },
      { text: "不了解，我没说过", scores: { rebel: 2, mirror: 2 } },
      { text: "了解，他们让我自己决定，但我还是不敢", scores: { safety: 2, doubt: 2 } },
      { text: "我自己都不了解，说不清楚", scores: { meaning: 2, drifter: 2 } }
    ]
  },
  {
    id: 30,
    text: "在所有阻止你改变的因素里，你觉得最难克服的是？",
    options: [
      { text: "经济压力——钱不够", scores: { safety: 3, anchor: 1 } },
      { text: "心理压力——怕丢脸/怕失败", scores: { mirror: 2, doubt: 2 } },
      { text: "时间压力——没时间折腾", scores: { anchor: 2, drifter: 2 } },
      { text: "方向不明——不知道该往哪走", scores: { meaning: 2, collector: 2 } }
    ]
  },
  {
    id: 31,
    text: "你有没有这样的体验：某件事做着做着时间过得特别快，抬头一看已经好几个小时了？那件事是？",
    options: [
      { text: "有，但那件事赚不了钱", scores: { rebel: 3, meaning: 1 } },
      { text: "有，但我觉得自己做得不够好", scores: { doubt: 3, preparer: 1 } },
      { text: "好像很久没有过这种感觉了", scores: { drifter: 3, meaning: 1 } },
      { text: "有好几件事都这样，所以我不知道选哪个", scores: { collector: 3, chaser: 1 } }
    ]
  },
  {
    id: 32,
    text: "你被领导批评时的第一反应是？",
    options: [
      { text: "他说得对，我确实不够好", scores: { doubt: 3, mirror: 1 } },
      { text: "我这么努力你看不到？这份工作不值得", scores: { meaning: 2, rebel: 2 } },
      { text: "算了，忍忍吧，至少这份工作稳定", scores: { safety: 2, drifter: 2 } },
      { text: "完了，他是不是要开除我？我得赶紧找后路", scores: { safety: 2, chaser: 2 } }
    ]
  },
  {
    id: 33,
    text: "你的朋友圈/社交媒体会展示真实的职业状态吗？",
    options: [
      { text: "不会，我不想让别人知道我在纠结", scores: { mirror: 3, rebel: 1 } },
      { text: "我很少发朋友圈，没什么值得分享的", scores: { drifter: 2, doubt: 2 } },
      { text: "我会展示学习/上进的一面，但不说迷茫的部分", scores: { preparer: 2, mirror: 2 } },
      { text: "偶尔发一些行业动态/商业分析，但那不是真正的我", scores: { chaser: 2, rebel: 2 } }
    ]
  },
  {
    id: 34,
    text: "如果明天你的公司倒闭了，你被迫要重新开始。你的第一反应是？",
    options: [
      { text: "慌——先找一份跟现在差不多的工作稳住", scores: { safety: 3, sunk: 1 } },
      { text: "终于有借口换方向了", scores: { rebel: 2, drifter: 2 } },
      { text: "先看看现在什么行业最好找工作", scores: { chaser: 3, safety: 1 } },
      { text: "纠结——既想换方向又不敢", scores: { collector: 1, preparer: 1, doubt: 1, anchor: 1 } }
    ]
  },
  {
    id: 35,
    text: "你最羡慕什么样的人？",
    options: [
      { text: "知道自己要什么，然后就去做了的人", scores: { preparer: 2, rebel: 2 } },
      { text: "不在乎别人眼光的人", scores: { mirror: 3, anchor: 1 } },
      { text: "在一个领域深耕十年的人", scores: { chaser: 2, sunk: 2 } },
      { text: "把爱好变成事业还赚到钱的人", scores: { rebel: 2, meaning: 2 } }
    ]
  },
  {
    id: 36,
    text: "做完这套题，你现在最强烈的感受是？",
    options: [
      { text: "有些问题戳到我了，但我可能还是不会动", scores: { drifter: 2, safety: 2 } },
      { text: "我大概知道自己的问题了，但解决起来好难", scores: { doubt: 2, preparer: 2 } },
      { text: "我想把结果发给某个人看看", scores: { mirror: 2, anchor: 2 } },
      { text: "我想赶紧知道结果——然后可能去搜下一个测评", scores: { chaser: 2, collector: 2 } }
    ]
  }
];
