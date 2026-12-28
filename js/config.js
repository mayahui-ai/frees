/* ============================================================
 * 花火贺卡 · config.js
 * 配置的默认值、白名单校验、灵感模板、base64url 编解码。
 * 无后端：贺卡配置（只带与默认值不同的字段）被编码进 card.html 链接的 #hash，
 * 谁打开链接，谁的浏览器里就地解析播放。
 * 本文件同时被 index.html（编辑器）与 card.html（播放器）加载。
 * ============================================================ */
(function () {
  'use strict';
  window.Hanabi = window.Hanabi || {};

  /* ---------- 默认配置（也是无 hash 直接打开 card.html 时的演示内容） ---------- */
  var DEFAULTS = {
    to: '亲爱的朋友',                       // 收件人
    title: '生日快乐',                      // 卡面标题
    message: '又到了属于你的这一天。\n时间在你身上留下的，都是好看的样子。\n---\n新的一岁，愿你不慌不忙，\n有得偿所愿的运气，\n也有兜住一切的能力。\n生日快乐。', // 祝福语，支持换行；单独一行「---」表示分页
    from: '惦记你的人',                     // 署名
    occasion: 'birthday',                   // 场景
    layout: 'portrait',                     // 版式：portrait 手机竖屏 / scroll 横卷 / folding 屏风
    theme: 'aurora',                        // 主题（跟随默认场景·生日；各节日有专属配色，切换场景自动联动）
    effect: 'fireworks',                    // 粒子效果（跟随默认场景·生日）
    font: 'song',                           // 卡面字体 kai / song / hei
    music: 'off',                           // 背景音乐：'off' 或 data:audio 音频（用户上传）
    autoMusic: 'on',                        // 节日配乐：未上传音乐时按场景自动播放合成旋律
    voice: 'off',                           // 语音祝福：'off' 或 data:audio（编辑器现场录制）
    photo: '',                              // 照片：''=无，或压缩后的 data:image（旧链接兼容，新卡走 photos）
    photos: [],                             // 照片（最多 6 张）：data:image 数组
    sign: null,                             // 手写署名：null 或 { strokes:[{w,p:[...] }] }
    custom: 'off',                          // 自定义信笺：'off' 或用户上传的 HTML 原文
    density: 1,                             // 粒子密度 0.2 ~ 2
    accent: '',                             // 强调色：''=跟随主题，或 #rrggbb
    bg: '',                                 // 背景色：''=跟随主题，或 #rrggbb
    prank: 'off',                           // 彩蛋效果：off/shake/pop/run/danmaku/muyu/koi/gold/crack/emoji
    unlockAt: 0,                            // 定时开启：epoch 毫秒，0=不限制
    opening: 'auto',                        // 开场方式：auto 信封/礼盒 / scratch 刮刮卡 / fog 拂晓雾
    gate: 'off',                            // 开启门槛：off 无 / slider 滑动解锁
    oracle: 'cup',                          // 收尾互动：off 无 / cup 求签筒 / blindbox 拆盲盒
    motif: 'auto',                          // 节日装饰：auto 跟随场景 / off 关闭 / 具体装饰名（灯笼·爱心·月饼…）
    shake: 'off',                           // 摇一摇彩带（需要动作传感器授权，默认关）
    shine: 'off',                           // 标题流光烫金
    doodle: 'off',                          // 标题上方简笔涂鸦
    spectrum: 'on',                         // 随音乐律动（有音乐时频谱条）
    trail: 'on',                            // 触点粒子拖尾
    photoFx: '',                            // 照片滤镜：''=原色 / old 老照片 / mono 黑白
    photoScratch: 'off',                    // 照片刮刮乐：拍立得先盖涂层，刮开才见
    photoCompare: 'off',                    // 双图对比：前两张照片做成左右擦除对比
    trace: null,                            // 描红门槛笔迹：{ strokes:[...] }，制作者写下 TA 的名字
    replyTitle: '',                         // 回礼引用：原卡标题，编辑器据此生成引言（播放端不展示）
    notes: []                               // 心意清单：最多 6 条短句，卡面逐条浮现的小卡片；默认空，旧卡不受影响
  };

  /* ---------- 场景预设：切换场景时，未手动编辑过的文案会跟随预设 ---------- */
  var OCCASIONS = {
    birthday: {
      label: '生日',
      theme: "aurora", effect: "fireworks", motif: "star",
      preset: {
        title: '生日快乐',
        message: "又到了属于你的这一天。\n时间在你身上留下的，都是好看的样子。\n---\n新的一岁，愿你不慌不忙，\n有得偿所愿的运气，\n也有兜住一切的能力。\n生日快乐。",
        notes: ["愿你想要的都拥有", "愿你不慌也不忙", "愿这一岁被世界温柔相待", "愿你笑里全是坦荡"]
      }
    },
    newyear: {
      label: '春节',
      theme: "china", effect: "fireworks", motif: "lantern",
      preset: {
        title: '新春大吉',
        message: "爆竹声里辞旧岁，\n红灯笼照亮了回家的路。\n---\n愿你新的一年：\n日日是好日，事事顺心意，\n家人围坐，灯火可亲。\n新春快乐。",
        notes: ["愿你岁岁平安", "愿好事连连", "愿钱包鼓鼓", "愿家人常伴左右"]
      }
    },
    newyear_eve: {
      label: '除夕',
      theme: "china", effect: "fireworks", motif: "lantern",
      preset: {
        title: '除夕守岁',
        message: "这一夜灯火不灭，\n为的是把旧年的遗憾都守成圆满。\n---\n愿你守岁守来好运，\n跨年跨过所有不顺。\n新年，愿你我都好。",
        notes: ["愿旧岁千般皆如意", "愿新年万事定称心", "愿阖家守岁笑团圆", "愿钟声敲响好运来"]
      }
    },
    newyear_day: {
      label: '元旦',
      theme: "gold", effect: "fireworks", motif: "star",
      preset: {
        title: '元旦快乐',
        message: "新年的第一缕光，\n落在你扬起的脸上。\n---\n愿你这一年，\n所求皆如愿，所行化坦途。\n元旦快乐，新年新气象。",
        notes: ["愿新年新气象", "愿万事开头顺", "愿所求皆如愿", "愿全年好运"]
      }
    },
    yuanxiao: {
      label: '元宵',
      theme: "china", effect: "lantern", motif: "lantern",
      preset: {
        title: '元宵团圆',
        message: "灯火一亮，年就算过圆了。\n一碗汤圆，甜到心里。\n---\n愿你碗里汤圆甜，\n身边人常伴，好梦都圆。",
        notes: ["愿你团圆美满", "愿好事连连", "愿生活甜甜蜜蜜", "愿灯火可亲人长久"]
      }
    },
    valentine: {
      label: '情人节',
      theme: "rose", effect: "petals", motif: "heart",
      preset: {
        title: '我爱你',
        message: "这一天，所有的玫瑰都在替人说话。\n而我想说的，只有一句。\n---\n遇见你之后，\n普通的日子也开始发光。\n余生，想和你一起过。",
        notes: ["你是我最想留住的幸运", "想和你从今天走到白头", "你是我平淡生活里的光", "余生请多指教"]
      }
    },
    love520: {
      label: '520',
      theme: "rose", effect: "petals", motif: "heart",
      preset: {
        title: '我爱你',
        message: "520，是我藏在数字里的告白。\n说不出口的，就让它替我说。\n---\n世界很大，\n可我的目光所及，一直是你。\n爱你，不止今天。",
        notes: ["我爱你", "你是我的心头好", "往后余生都是你", "此生有你足矣"]
      }
    },
    womens: {
      label: '女神节',
      theme: "rose", effect: "petals", motif: "flower",
      preset: {
        title: '女神节快乐',
        message: "你不必是谁的谁，\n你只是闪闪发光的你自己。\n---\n愿你永远有热爱，\n也有被爱的底气。\n今天，做自己的女王。",
        notes: ["愿你光芒万丈", "愿你被温柔以待", "愿你活成喜欢的样子", "愿你永远自由"]
      }
    },
    qingming: {
      label: '清明',
      theme: "mist", effect: "dandelion", motif: "leaf",
      preset: {
        title: '清明安康',
        message: "春风拂过柳梢，\n想念的人，被风轻轻记起。\n---\n愿你带着思念，也带着力量，\n把日子过成他们希望的样子。\n春风正好，向前走。",
        notes: ["愿春风带去思念", "愿故人安息长眠", "愿你珍惜眼前人", "愿日子向阳而生"]
      }
    },
    labour: {
      label: '劳动节',
      theme: "gold", effect: "confetti", motif: "star",
      preset: {
        title: '劳动节快乐',
        message: "每一双认真的手，\n都值得被时光温柔相待。\n---\n愿你忙有所值，闲有所趣，\n付出的都有回响。\n劳动节快乐，辛苦了。",
        notes: ["愿你劳有所得", "愿你忙里偷闲", "愿付出皆有回响", "愿你被善待"]
      }
    },
    youth: {
      label: '青年节',
      theme: "aurora", effect: "fireflies", motif: "star",
      preset: {
        title: '五四青年节',
        message: "年轻的好处是，\n总还有无限可能在前面等你。\n---\n愿你永远有热血，\n也永远有从容。\n以青春之名，赴山河之约。",
        notes: ["愿你热血不减", "愿你勇敢追梦", "愿你眼里有光", "愿你未来可期"]
      }
    },
    children: {
      label: '儿童节',
      theme: "candy", effect: "confetti", motif: "balloon",
      preset: {
        title: '儿童节快乐',
        message: "愿你永远有孩子的眼睛，\n看什么都新鲜，摔倒了也能笑出声。\n---\n今天，就做个快乐的小孩。\n世界欠你的糖，都补给你。",
        notes: ["愿你童心未泯", "愿你快乐无忧", "愿世界待你温柔", "愿你笑口常开"]
      }
    },
    dragonboat: {
      label: '端午',
      theme: "mist", effect: "dandelion", motif: "zongzi",
      preset: {
        title: '端午安康',
        message: "粽叶包住好日子，\n艾草挂上门楣。\n---\n愿你安康顺遂，\n诸邪退散，百事亨通。",
        notes: ["端午安康", "愿你百病不侵", "愿你顺遂平安", "愿好运连连"]
      }
    },
    qixi: {
      label: '七夕',
      theme: "starry", effect: "starfield", motif: "heart",
      preset: {
        title: '七夕快乐',
        message: "银河再宽，\n也挡不住想见你的人。\n---\n今晚的星星，都在为有情人作证。\n愿相思都有回响，\n愿有情人终成眷属。",
        notes: ["愿鹊桥架起相思", "愿相思都有回响", "愿有情人终成眷属", "愿今夜星河作证"]
      }
    },
    mothers: {
      label: '母亲节',
      theme: "rose", effect: "petals", motif: "flower",
      preset: {
        title: '妈妈辛苦了',
        message: "你把最好的都给了我，\n却总说自己不缺什么。\n---\n这一次，换我来疼你。\n愿你少些操劳，多些欢喜。",
        notes: ["妈妈我爱你", "愿你永远年轻", "愿你少些辛劳", "愿你健康平安"]
      }
    },
    fathers: {
      label: '父亲节',
      theme: "gold", effect: "starfield", motif: "star",
      preset: {
        title: '爸爸辛苦了',
        message: "你的爱不太会说出口，\n都藏在默默做的事里。\n---\n我都懂，也都记得。\n爸爸，谢谢你撑起这个家。",
        notes: ["爸爸谢谢你", "愿您身体健康", "愿您少些操心", "您的爱我都懂"]
      }
    },
    teacher: {
      label: '教师节',
      theme: "gold", effect: "fireflies", motif: "star",
      preset: {
        title: '师恩难忘',
        message: "粉笔写下的不止黑板，\n还有我们的一生。\n---\n谢谢您，老师。\n愿您桃李满天下，\n岁月待您温柔。",
        notes: ["老师您辛苦了", "愿您健康常伴", "愿桃李芬芳满园", "师恩难忘铭记一生"]
      }
    },
    midautumn: {
      label: '中秋',
      theme: "moonface", effect: "lantern", motif: "moon",
      preset: {
        title: '中秋快乐',
        message: "月亮慢慢变圆，事情慢慢变好。\n今夜的月色，想分你一半。\n---\n愿月光所至，皆是团圆。\n记得抬头看看那轮月亮。",
        notes: ["愿人长久共婵娟", "愿你身边的人都在", "愿漂泊的人早团圆", "愿今夜好梦"]
      }
    },
    nationalday: {
      label: '国庆',
      theme: "china", effect: "fireworks", motif: "lantern",
      preset: {
        title: '国庆快乐',
        message: "山河锦绣，\n灯火里的中国，正闪闪发光。\n---\n愿你目光所至皆华夏，\n五星闪耀皆信仰。\n国庆快乐，愿你与有荣焉。",
        notes: ["愿祖国繁荣昌盛", "愿山河无恙人间皆安", "愿五星照耀前程", "愿你与有荣焉"]
      }
    },
    chongyang: {
      label: '重阳',
      theme: "harvest", effect: "dandelion", motif: "leaf",
      preset: {
        title: '重阳安康',
        message: "登高望远，\n把思念折进秋风里。\n---\n愿家中长辈安康，\n岁岁重阳，今又重阳。\n愿岁月善待每一位老人。",
        notes: ["愿长辈福寿安康", "愿登高步步高", "愿秋日胜春朝", "愿家家皆安康"]
      }
    },
    halloween: {
      label: '万圣节',
      theme: "pumpkin", effect: "fireflies", motif: "pumpkin",
      preset: {
        title: '万圣节快乐',
        message: "今晚南瓜灯亮起，\n世界偷偷变了一场魔术。\n---\n愿你扮得了鬼脸，\n也守得住童心。\n不给糖就捣蛋！",
        notes: ["愿你玩得开心", "愿童心永不散场", "愿好运不请自来", "愿今晚满是惊喜"]
      }
    },
    thanksgiving: {
      label: '感恩节',
      theme: "harvest", effect: "dandelion", motif: "leaf",
      preset: {
        title: '感恩有你',
        message: "这一年，\n谢谢一直陪在身边的你。\n---\n感恩相遇，感恩陪伴，\n感恩所有的不期而遇。\n有你，真好。",
        notes: ["感恩有你", "愿温暖常伴", "愿情谊长存", "愿好运相随"]
      }
    },
    christmas: {
      label: '圣诞',
      theme: "christmas", effect: "snow", motif: "tree",
      preset: {
        title: '平安喜乐',
        message: "铃儿响，雪落下来的声音很轻。\n这个冬天，有我就不会冷。\n---\n愿你平安喜乐，\n所念的人都在身边。\n圣诞快乐。",
        notes: ["愿你平安喜乐", "愿你被温暖包围", "愿雪花带来好运", "愿你所念皆如愿"]
      }
    },
    graduation: {
      label: '毕业',
      theme: "aurora", effect: "petals", motif: "star",
      preset: {
        title: '前程似锦',
        message: "夏天结束了，青春没有。\n那些一起笑过的日子，我都替你收好了。\n---\n愿你此去，前程被光照亮，\n回头时，我们都在。",
        notes: ["愿你前程似锦", "愿你归来仍少年", "愿友谊不散场", "愿下一站更精彩"]
      }
    },
    exam: {
      label: '考试加油',
      theme: "aurora", effect: "fireflies", motif: "star",
      preset: {
        title: '考试加油',
        message: "你熬过的夜、刷过的题，\n都会在考场上变成底气。\n---\n稳稳地写，我在外面等你。\n愿你金榜题名，旗开得胜。",
        notes: ["愿你金榜题名", "愿你考的全会", "愿你超常发挥", "放平心态你很棒"]
      }
    },
    move: {
      label: '乔迁',
      theme: "gold", effect: "confetti", motif: "lantern",
      preset: {
        title: '乔迁之喜',
        message: "新居落成，灯火可亲。\n从此有了自己的小天地。\n---\n愿新家盛满笑声，\n日子越过越亮堂。",
        notes: ["乔迁大吉", "愿新家温暖如春", "愿日子越过越红火", "愿笑语常闻满庭"]
      }
    },
    wedding: {
      label: '新婚',
      theme: "rose", effect: "petals", motif: "heart",
      preset: {
        title: '新婚快乐',
        message: "从今往后，\n一个人变成两个人，一件事变成一辈子。\n---\n愿你二人，琴瑟和鸣，岁月静好，\n白首不相离。\n新婚快乐。",
        notes: ["愿百年好合", "愿永结同心", "愿岁月静好", "愿白首不相离"]
      }
    },
    promotion: {
      label: '升职',
      theme: "gold", effect: "confetti", motif: "star",
      preset: {
        title: '升职加薪',
        message: "所有的努力，\n终于在这个时刻开花结果。\n---\n愿你此后步步高升，前程似锦，\n所有的付出都被看见。\n恭喜升职！",
        notes: ["愿步步高升", "愿前程似锦", "愿付出被看见", "愿薪水翻倍"]
      }
    },
    recovery: {
      label: '康复',
      theme: "mist", effect: "bubbles", motif: "flower",
      preset: {
        title: '早日康复',
        message: "慢一点没关系，\n身体会在你的耐心里慢慢好起来。\n---\n愿你日日好转，夜夜安睡，\n早日恢复往日的神采。\n我们都在等你。",
        notes: ["愿早日康复", "愿夜夜安睡", "愿日日好转", "愿你笑口常开"]
      }
    },
    thanks: {
      label: '感谢',
      theme: "aurora", effect: "fireflies", motif: "heart",
      preset: {
        title: '谢谢你',
        message: "有些谢意，一直没说出口。\n今天想认真告诉你。\n---\n谢谢你来过我的生活，\n像冬天里的一杯热茶。\n这份心意，记得收好。",
        notes: ["谢谢你的好意", "谢谢你一直都在", "有你真好", "愿好运常伴你左右"]
      }
    },
    sorry: {
      label: '道歉',
      theme: "mist", effect: "rainglass", motif: "heart",
      preset: {
        title: '对不起',
        message: "那句话说出口我就后悔了。\n翻来覆去想了很久。\n---\n对不起，是我的不对。\n愿意的话，我们重新开始。",
        notes: ["对不起请原谅我", "我真的很在乎你", "愿给你一个拥抱", "愿我们重归于好"]
      }
    },
    comfort: {
      label: '慰问',
      theme: "aurora", effect: "aurora", motif: "heart",
      preset: {
        title: '会好起来的',
        message: "难的日子不会一直难。\n你已经撑了很久，很了不起了。\n---\n我在，随时都在。\n慢慢来，一切都会好起来。",
        notes: ["你已经很棒了", "我一直在", "愿阴霾早日散去", "愿你重拾笑容"]
      }
    },
    universal: {
      label: '通用',
      theme: "night", effect: "starfield", motif: "star",
      preset: {
        title: '心想事成',
        message: "把这句祝福放进夜空，\n替我说给你听。\n---\n愿你眼里有星辰，\n心里有暖意，路上有清风。",
        notes: ["愿你心想事成", "愿你眼里有光", "愿你被温柔以待", "愿你前路坦荡"]
      }
    },
    spring: {
      label: '春日',
      theme: "sakura", effect: "petals", motif: "flower",
      preset: {
        title: '春日安好',
        message: "春风一吹，\n所有的美好都开始发芽。\n---\n愿你在这个春天，\n遇见花开，也遇见更好的自己。\n春日安好。",
        notes: ["愿你心若繁花", "愿春风得意", "愿你遇见花开", "愿美好发芽"]
      }
    },
    autumn: {
      label: '秋日',
      theme: "harvest", effect: "dandelion", motif: "leaf",
      preset: {
        title: '秋日安康',
        message: "秋天把世界染成金色，\n也把成熟送给了你。\n---\n愿你在这个秋天，\n收获满满，心安事顺。\n秋日安康。",
        notes: ["愿你秋收满满", "愿心安事顺", "愿岁月静好", "愿好运如叶落"]
      }
    },
    winter: {
      label: '冬日',
      theme: "mist", effect: "snow", motif: "snowflake",
      preset: {
        title: '冬日暖阳',
        message: "天冷了，\n记得给自己多一份温暖。\n---\n愿你冬日有暖阳，\n手边有热茶，心里有牵挂。\n愿你温暖过冬。",
        notes: ["愿你冬日暖阳", "愿手边有热茶", "愿你温暖如初", "愿好运不结冰"]
      }
    }
  };

  /* ---------- 卡面字体 ---------- */
  var FONTS = {
    kai:  { label: '手写楷' },
    song: { label: '典雅宋' },
    hei:  { label: '现代黑' }
  };

  /* ---------- 版式（屏幕方向大类） ----------
   * portrait 手机竖屏：经典单列，手机上打开最好看；
   * scroll 横卷 / folding 屏风：电脑横屏整屏排版，
   * 在手机或竖向窗口上打开会自动回退为竖屏排版。 */
  var LAYOUTS = {
    portrait: { label: '手机竖屏' },
    scroll:   { label: '横卷', pc: true },
    folding:  { label: '屏风', pc: true }
  };

  /* ---------- 彩蛋效果（网红向，全部有界可关，不做无限弹窗） ---------- */
  var PRANKS = {
    off:      { label: '无' },
    shake:    { label: '屏幕震动' },
    pop:      { label: '弹窗雨' },
    run:      { label: '跑路红包' },
    danmaku:  { label: '祝福弹幕' },
    muyu:     { label: '电子木鱼' },
    koi:      { label: '锦鲤游屏' },
    gold:     { label: '金粉喷雾' },
    crack:    { label: '屏幕碎裂' },
    emoji:    { label: '表情包雨' }
  };

  /* ---------- 开场方式：把"打开这张卡"变成一个动作 ---------- */
  var OPENINGS = {
    auto:    { label: '自动' },
    scratch: { label: '刮刮卡' },
    fog:     { label: '拂晓雾' },
    wish:    { label: '许愿天灯', tip: '收卡人写一句心愿放上天，灯升起来贺卡才开始' }
  };

  /* ---------- 收尾互动皮肤 ---------- */
  var ORACLES = {
    off:      { label: '不要（直接结束）' },
    cup:      { label: '求签筒' },
    blindbox: { label: '拆盲盒' }
  };

  /* ---------- 节日装饰元素（纯 CSS 绘制，跟随场景 auto 或手动指定） ---------- */
  var MOTIFS = {
    auto:      { label: '跟随节日' },
    off:       { label: '不要装饰' },
    lantern:   { label: '红灯笼' },
    heart:     { label: '爱心' },
    flower:    { label: '花朵' },
    moon:      { label: '圆月' },
    star:      { label: '星光' },
    balloon:   { label: '气球' },
    leaf:      { label: '秋叶' },
    pumpkin:   { label: '南瓜灯' },
    snowflake: { label: '雪花' },
    tree:      { label: '圣诞树' },
    zongzi:    { label: '粽子' }
  };

  /* ---------- 开启门槛：正式内容前加一道轻交互 ---------- */
  var GATES = {
    off:    { label: '无' },
    slider: { label: '滑动解锁' },
    trace:  { label: '描红解锁', tip: '到「内容」页写下 TA 的名字，收卡人照着笔迹描出来才开门' },
    jigsaw: { label: '照片拼图', tip: '把 TA 的照片打乱，轻触两块交换，拼回完整才开门' }
  };

  /* ---------- 藏头诗：四句藏头现成语，纯本地、可改 ---------- */
  var POEMS = [
    {
      label: '生日快乐',
      text: '生来便是追梦人，\n日常小事皆温柔，\n快意恩仇潇洒过，\n乐享清欢岁岁安。'
    },
    {
      label: '新春快乐',
      text: '新年钟声传万里，\n春风得意花千树，\n快意人生从今始，\n乐享团圆到白头。'
    },
    {
      label: '心想事成',
      text: '心有暖阳照前路，\n想做的都如愿偿，\n事随人愿花常开，\n成全所有小盼望。'
    },
    {
      label: '平安喜乐',
      text: '平淡日子有微光，\n安稳岁月不慌张，\n喜从天降笑开颜，\n乐在身边人相伴。'
    },
    {
      label: '前程似锦',
      text: '前路自有灯火照，\n程途步步皆坦荡，\n似水流年不负卿，\n锦绣未来正年少。'
    },
    {
      label: '万事胜意',
      text: '万里星辰皆可摘，\n事在人为路自宽，\n胜友如云常相伴，\n意气风发向明天。'
    }
  ];

  /* ---------- 灵感模板：一键套用成品组合（保留用户已填的收件人与署名） ---------- */
  var TEMPLATES = [
    {
      name: '生辰烟火',
      desc: '素笺 · 烟花',
      cfg: { occasion: 'birthday', theme: 'aurora', effect: 'fireworks', font: 'kai', title: '生日快乐', message: "又到属于你的一天。\n愿你被世界温柔相待。\n---\n新的一岁，不慌不忙，\n有得偿所愿的运气，\n也有兜住一切的能力。", notes: ["愿你想要的都拥有", "愿你不慌也不忙", "愿笑里全是坦荡"] }
    },
    {
      name: '月河星子',
      desc: '雾青 · 星空',
      cfg: { occasion: 'midautumn', theme: 'midnight', effect: 'starfield', font: 'song', title: '月圆人安', message: "月亮慢慢变圆，事情慢慢变好。\n---\n今晚的月色真美，\n记得抬头看看。\n愿月光所至皆是团圆。", notes: ["愿人长久共婵娟", "愿身边的人都在", "愿今夜好梦"] }
    },
    {
      name: '平安落雪',
      desc: '雾青 · 飘雪',
      cfg: { occasion: 'christmas', theme: 'christmas', effect: 'snow', font: 'song', title: '平安喜乐', message: "铃儿响，雪落得很轻。\n这个冬天有我，不会冷。\n---\n愿你平安喜乐，\n所念的人都在身边。", notes: ["愿你平安喜乐", "愿你被温暖包围", "愿你所念皆如愿"] }
    },
    {
      name: '星落是你',
      desc: '暮沙 · 流星雨',
      cfg: { occasion: 'love', theme: 'sunset', effect: 'meteor', font: 'kai', title: '心上是你', message: "想了很久，还是告诉你。\n---\n遇见你，\n是我所有好运的开始。\n往后想和你一起。", notes: ["遇见你是我的幸运", "想和你走很久很久", "余生请多指教"] }
    },
    {
      name: '新岁彩带',
      desc: '暮沙 · 彩带',
      cfg: { occasion: 'newyear', theme: 'sunset', effect: 'confetti', font: 'hei', title: '新春快乐', message: "爆竹声里辞旧岁。\n---\n愿你新的一年：\n日日是好日，事事顺心意。\n岁岁皆平安。", notes: ["愿你岁岁平安", "愿好事连连", "愿家人常伴"] }
    },
    {
      name: '樱雨前程',
      desc: '樱贝 · 樱花',
      cfg: { occasion: 'graduation', theme: 'sakura', effect: 'petals', font: 'song', title: '前程似锦', message: "夏天结束了，青春没有。\n---\n愿你此去前程似锦，\n回头时，我们都在。", notes: ["愿你前程似锦", "愿归来仍少年", "愿友谊不散场"] }
    },
    {
      name: '灯河祈愿',
      desc: '暮沙 · 天灯',
      cfg: { occasion: 'universal', theme: 'sunset', effect: 'lantern', font: 'kai', title: '所愿皆成', message: "放一盏天灯到河上去，\n替我说给夜空听。\n---\n你所盼望的，\n都在路上。", notes: ["愿你心想事成", "愿你眼里有光", "愿你前路坦荡"] }
    },
    {
      name: '横卷星河',
      desc: '夜空 · 星空 · 电脑横屏',
      cfg: { occasion: 'universal', layout: 'scroll', theme: 'night', effect: 'starfield', font: 'song', title: '今夜星河', message: "把这句祝福放进夜空。\n---\n愿你眼里有星辰，\n心里有暖意，路上有清风。", notes: ["愿你心想事成", "愿你眼里有光", "愿你前路坦荡"] }
    },
    {
      name: '屏风夜帖',
      desc: '墨夜 · 萤火 · 电脑横屏',
      cfg: { occasion: 'thanks', layout: 'folding', theme: 'ink', effect: 'fireflies', font: 'kai', title: '谢谢你', message: "谢谢你来过我的生活，\n像冬天里的一杯热茶。\n---\n这份心意，记得收好。", notes: ["谢谢你的好意", "有你真好", "愿好运常伴"] }
    },
    {
      name: '慈晖满纸',
      desc: '樱贝 · 樱花',
      cfg: { occasion: 'mothers', theme: 'sakura', effect: 'petals', font: 'kai', title: '妈妈辛苦了', message: "你把最好的都给了我。\n---\n这一次换我来疼你。\n愿你少些操劳，多些欢喜。", notes: ["妈妈我爱你", "愿你永远年轻", "愿你健康平安"] }
    },
    {
      name: '粽叶安康',
      desc: '雾青 · 蒲公英',
      cfg: { occasion: 'dragonboat', theme: 'midnight', effect: 'dandelion', font: 'song', title: '端午安康', message: "粽叶包住好日子，艾草挂门楣。\n---\n愿你安康顺遂，\n诸邪退散，百事亨通。", notes: ["端午安康", "愿你顺遂平安", "愿好运连连"] }
    },
    {
      name: '金榜题名',
      desc: '特刊 · 星空',
      cfg: { occasion: 'exam', theme: 'paper', effect: 'starfield', font: 'song', title: '考试加油', message: "你熬过的夜、刷过的题，\n都会变成底气。\n---\n稳稳地写，我在外面等你。\n愿你旗开得胜。", notes: ["愿你金榜题名", "愿你考的全会", "愿你超常发挥"] }
    }
  ];

  /* ---------- 字段长度限制 ---------- */
  var LIMITS = { to: 16, title: 24, from: 16, message: 500, replyTitle: 24, notesCount: 6, note: 40 };

  /* 音乐限制：
   * MUSIC_MAX_CHARS  —— 单条音乐 dataURI 的最大字符数（约 6MB 二进制）
   * LINK_MUSIC_CHARS —— 随链接分享时的上限（URL 过长会被浏览器/微信截断），
   *                     超过则链接不含音乐，改走"导出贺卡文件" */
  var MUSIC_MAX_CHARS = 8500000;
  var LINK_MUSIC_CHARS = 400000;

  /* 语音祝福限制（编辑器现场录制，通常远小于上传音乐） */
  var VOICE_MAX_CHARS = 3000000;
  var LINK_VOICE_CHARS = 300000;

  /* 照片限制：上传后本地压缩，仍超限则进不了链接 */
  var PHOTO_MAX_CHARS = 8500000;
  var LINK_PHOTO_CHARS = 300000;
  var PHOTO_MAX_COUNT = 6;

  /* 手写署名：笔画点数上限（坐标量化为 0~4000 整数） */
  var SIGN_MAX_STROKES = 64;
  var SIGN_MAX_POINTS = 4200;

  /* 自定义信笺（用户上传的 HTML）限制：
   * CUSTOM_MAX_CHARS —— 信笺原文上限（导出文件 / 邮件通道可用满额）
   * LINK_CUSTOM_CHARS—— 随链接分享的上限，超过则链接无法携带信笺 */
  var CUSTOM_MAX_CHARS = 4500000;
  var LINK_CUSTOM_CHARS = 260000;

  /* 兜底白名单；若 themes.js / effects.js 已加载，则优先用它们的注册表 */
  var FALLBACK_THEMES = ['aurora', 'midnight', 'sakura', 'sunset', 'night', 'ink', 'neon', 'ticket', 'paper', 'christmas',
    'china', 'gold', 'rose', 'starry', 'moonface', 'candy', 'harvest', 'pumpkin', 'mist'];
  var FALLBACK_EFFECTS = ['fireworks', 'confetti', 'starfield', 'snow', 'petals', 'meteor', 'lantern', 'fireflies', 'aurora', 'bubbles',
    'textfireworks', 'startrail', 'ocean', 'dandelion', 'rainglass', 'matrix', 'paperplane'];
  var FALLBACK_FONTS = ['kai', 'song', 'hei'];

  function validTheme(name) {
    if (window.Hanabi.Themes) return window.Hanabi.Themes.has(name);
    return FALLBACK_THEMES.indexOf(name) >= 0;
  }
  function validEffect(name) {
    if (window.Hanabi.Effects) return window.Hanabi.Effects.has(name);
    return FALLBACK_EFFECTS.indexOf(name) >= 0;
  }
  function validFont(name) {
    return FALLBACK_FONTS.indexOf(name) >= 0;
  }
  function validOccasion(name) {
    return Object.prototype.hasOwnProperty.call(OCCASIONS, name);
  }

  /* 字符串清洗：只留普通文本，超长截断（祝福语保留换行） */
  function cleanStr(v, max, keepNewline) {
    if (typeof v !== 'string') return '';
    v = keepNewline ? v.replace(/\r/g, '') : v.replace(/[\r\n\t]/g, ' ');
    v = v.trim();
    if (v.length > max) v = v.slice(0, max);
    return v;
  }

  /* 量化笔迹校验（手写署名与描红门槛共用）：逐条清洗，坏了整条丢 */
  function cleanStrokes(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.strokes)) return null;
    var strokes = [], totalPts = 0;
    for (var si = 0; si < raw.strokes.length && strokes.length < SIGN_MAX_STROKES; si++) {
      var st = raw.strokes[si];
      if (!st || !Array.isArray(st.p) || st.p.length < 4) continue;
      var pts = [], bad = false;
      for (var pj = 0; pj < st.p.length && pj < 2400; pj++) {
        var pv = Math.round(Number(st.p[pj]));
        if (isNaN(pv)) { bad = true; break; }
        pts.push(Math.max(0, Math.min(4000, pv)));
        totalPts++;
      }
      if (bad || pts.length < 4) continue;
      strokes.push({ w: Math.max(1, Math.min(8, Math.round(Number(st.w)) || 3)), p: pts });
      if (totalPts >= SIGN_MAX_POINTS) break;
    }
    return strokes.length ? { strokes: strokes } : null;
  }

  /* 任意输入 -> 一份完整、合法、可安全播放的配置（永不抛错） */
  function sanitize(input) {
    var raw = (input && typeof input === 'object') ? input : {};
    var cfg = {};
    for (var k in DEFAULTS) cfg[k] = DEFAULTS[k];
    cfg.photos = []; // 数组默认值不能共享引用，否则污染 DEFAULTS

    var to = cleanStr(raw.to, LIMITS.to);            if (to) cfg.to = to;
    var title = cleanStr(raw.title, LIMITS.title);   if (title) cfg.title = title;
    var from = cleanStr(raw.from, LIMITS.from);      if (from) cfg.from = from;
    var message = cleanStr(raw.message, LIMITS.message, true); if (message) cfg.message = message;
    /* 心意清单：最多 6 条短句，逐条清洗、去空；默认空数组，旧卡自然不显示 */
    if (Array.isArray(raw.notes)) {
      var notes = [], seen = {};
      for (var ni = 0; ni < raw.notes.length && notes.length < LIMITS.notesCount; ni++) {
        var nt = cleanStr(raw.notes[ni], LIMITS.note, false);
        if (nt && !seen[nt]) { seen[nt] = 1; notes.push(nt); }
      }
      cfg.notes = notes;
    }
    /* 回礼引用：只带原卡标题，编辑器用来生成引言，播放端不展示 */
    var replyTitle = cleanStr(raw.replyTitle, LIMITS.replyTitle); if (replyTitle) cfg.replyTitle = replyTitle;

    if (validOccasion(raw.occasion)) cfg.occasion = raw.occasion;
    if (validTheme(raw.theme)) cfg.theme = raw.theme;
    if (validEffect(raw.effect)) cfg.effect = raw.effect;
    if (validFont(raw.font)) cfg.font = raw.font;
    /* 音乐：'off' 或合法的 data:audio dataURI（旧链接里的 'on' 一律按无音乐处理） */
    if (raw.music === 'off' || raw.music === false || raw.music == null || raw.music === '') {
      cfg.music = 'off';
    } else if (typeof raw.music === 'string' &&
        raw.music.indexOf('data:audio/') === 0 &&
        raw.music.length <= MUSIC_MAX_CHARS) {
      cfg.music = raw.music;
    }
    /* 语音祝福：同音乐通道，体积上限更紧 */
    if (raw.voice === 'off' || raw.voice == null || raw.voice === '') {
      cfg.voice = 'off';
    } else if (typeof raw.voice === 'string' &&
        raw.voice.indexOf('data:audio/') === 0 &&
        raw.voice.length <= VOICE_MAX_CHARS) {
      cfg.voice = raw.voice;
    }
    /* 照片：合法 data:image 且未超限；超限解码必坏，整张丢弃 */
    if (typeof raw.photo === 'string' &&
        /^data:image\/(png|jpe?g|webp);base64,/.test(raw.photo) &&
        raw.photo.length <= PHOTO_MAX_CHARS) {
      cfg.photo = raw.photo;
    }
    /* 照片（多张）：逐张校验，总数封顶；单张超限丢那张，不影响其他 */
    if (Array.isArray(raw.photos)) {
      var phTotal = 0;
      for (var pi = 0; pi < raw.photos.length && cfg.photos.length < PHOTO_MAX_COUNT; pi++) {
        var ph = raw.photos[pi];
        if (typeof ph === 'string' &&
            /^data:image\/(png|jpe?g|webp);base64,/.test(ph) &&
            ph.length + phTotal <= PHOTO_MAX_CHARS) {
          cfg.photos.push(ph);
          phTotal += ph.length;
        }
      }
    }
    /* 手写署名与描红门槛：量化笔划数据，逐条校验（永不抛错，坏了就当没写） */
    var signStrokes = cleanStrokes(raw.sign);
    if (signStrokes) cfg.sign = signStrokes;
    var traceStrokes = cleanStrokes(raw.trace);
    if (traceStrokes) cfg.trace = traceStrokes;
    /* 自定义信笺：'off' 或用户上传的 HTML 原文（截断到上限） */
    if (raw.custom === 'off' || raw.custom == null || raw.custom === '') {
      cfg.custom = 'off';
    } else if (typeof raw.custom === 'string' && raw.custom.length <= CUSTOM_MAX_CHARS) {
      cfg.custom = raw.custom;
    } else if (typeof raw.custom === 'string') {
      cfg.custom = raw.custom.slice(0, CUSTOM_MAX_CHARS);
    }
    /* 粒子密度 / 自定义颜色 / 彩蛋 */
    var dn = parseFloat(raw.density);
    if (!isNaN(dn)) cfg.density = Math.min(2, Math.max(0.2, dn));
    if (typeof raw.accent === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.accent)) cfg.accent = raw.accent.toLowerCase();
    if (typeof raw.bg === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.bg)) cfg.bg = raw.bg.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(PRANKS, raw.prank)) cfg.prank = raw.prank;
    /* 版式：不在注册表里的一律回落手机竖屏（旧链接无此字段，行为不变） */
    if (Object.prototype.hasOwnProperty.call(LAYOUTS, raw.layout)) cfg.layout = raw.layout;
    /* 开场方式 / 收尾互动 / 开启门槛 */
    if (Object.prototype.hasOwnProperty.call(OPENINGS, raw.opening)) cfg.opening = raw.opening;
    if (Object.prototype.hasOwnProperty.call(ORACLES, raw.oracle)) cfg.oracle = raw.oracle;
    if (Object.prototype.hasOwnProperty.call(GATES, raw.gate)) cfg.gate = raw.gate;
    if (Object.prototype.hasOwnProperty.call(MOTIFS, raw.motif)) cfg.motif = raw.motif;
    /* 布尔型开关：只认 'on' / 'off' 两个值 */
    ['shake', 'shine', 'doodle', 'spectrum', 'trail', 'photoScratch', 'photoCompare', 'autoMusic'].forEach(function (k) {
      if (raw[k] === 'on' || raw[k] === 'off') cfg[k] = raw[k];
    });
    /* 照片滤镜：''=原色，其余只认注册过的两档 */
    if (raw.photoFx === 'old' || raw.photoFx === 'mono') cfg.photoFx = raw.photoFx;
    /* 定时开启：0=不限制；否则须为合法的时间戳（毫秒） */
    var ua = Number(raw.unlockAt);
    if (isFinite(ua) && ua > 0) cfg.unlockAt = Math.floor(ua);
    return cfg;
  }

  function defaults() { return sanitize({}); }

  /* ---------- 紧凑编码：链接里只带与默认值不同的字段 ----------
   * 28 个字段里大多只是默认值，全量编码白占链接长度（纯文本卡能长出几百字符）。
   * 播放端 sanitize 先填默认值再覆盖，所以只发差异即可完整还原；
   * 旧的全量 JSON 链接（无前缀）照旧解析，两种格式都能播。
   * c1. 的 '.' 不属于 base64url 字符集，与旧链接、k1. 加密链接天然可区分。 */
  var COMPACT_PREFIX = 'c1.';
  function compactOf(cfg) {
    var out = {};
    for (var k in DEFAULTS) {
      if (typeof cfg[k] === 'undefined') continue;
      if (JSON.stringify(cfg[k]) !== JSON.stringify(DEFAULTS[k])) out[k] = cfg[k];
    }
    return out;
  }

  /* ---------- base64url 编解码（UTF-8 安全，可直接放进 URL 的 #hash） ---------- */
  function encode(cfg) {
    var json = JSON.stringify(cfg);
    var bytes = new TextEncoder().encode(json);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decode(str) {
    str = String(str).replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  /* 从 location.hash 读取配置；坏链接、空链接一律回落到默认演示 */
  function fromHash(hash) {
    try {
      var code = (hash || '').replace(/^#/, '');
      if (!code) return defaults();
      if (code.indexOf(COMPACT_PREFIX) === 0) code = code.slice(COMPACT_PREFIX.length);
      return sanitize(decode(code));
    } catch (e) {
      return defaults();
    }
  }

  function toHash(cfg) { return COMPACT_PREFIX + encode(compactOf(sanitize(cfg))); }

  /* ---------- 密语解锁：配置整包 AES-GCM 加密进链接 ----------
   * hash 形如 k1.<salt>.<iv>.<密文>（各段均为 base64url）。
   * 密钥由密语经 PBKDF2 派生——链接泄露也打不开，不知道密语不行。 */
  var LOCK_PREFIX = 'k1.';
  var PBKDF2_ITERATIONS = 120000;

  function bytesToB64url(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlToBytes(str) {
    str = String(str).replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function subtle() {
    return (window.crypto && window.crypto.subtle) ? window.crypto.subtle : null;
  }
  function deriveLockKey(pass, salt, usages) {
    var subtleApi = subtle();
    var enc = new TextEncoder();
    return subtleApi.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey'])
      .then(function (material) {
        return subtleApi.deriveKey(
          { name: 'PBKDF2', salt: salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
          material, { name: 'AES-GCM', length: 256 }, false, usages);
      });
  }
  /* 加密一份配置 -> 'k1.salt.iv.ct'；不支持 WebCrypto 的环境 reject */
  function encryptWithPass(cfg, pass) {
    var api = subtle();
    if (!api) return Promise.reject(new Error('WebCrypto 不可用'));
    if (!pass) return Promise.reject(new Error('密语为空'));
    var salt = crypto.getRandomValues(new Uint8Array(16));
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var plain = new TextEncoder().encode(JSON.stringify(compactOf(sanitize(cfg))));
    return deriveLockKey(pass, salt, ['encrypt']).then(function (key) {
      return api.encrypt({ name: 'AES-GCM', iv: iv }, key, plain);
    }).then(function (ct) {
      return LOCK_PREFIX + bytesToB64url(salt) + '.' + bytesToB64url(iv) + '.' + bytesToB64url(new Uint8Array(ct));
    });
  }
  /* 用密语解开 'k1....' -> 配置；密语错误/数据损坏 reject */
  function decryptWithPass(code, pass) {
    var api = subtle();
    if (!api) return Promise.reject(new Error('WebCrypto 不可用'));
    var parts = String(code).split('.');
    if (parts.length !== 4 || parts[0] !== 'k1') return Promise.reject(new Error('不是加密链接'));
    var salt = b64urlToBytes(parts[1]);
    var iv = b64urlToBytes(parts[2]);
    var ct = b64urlToBytes(parts[3]);
    return deriveLockKey(pass, salt, ['decrypt']).then(function (key) {
      return api.decrypt({ name: 'AES-GCM', iv: iv }, key, ct);
    }).then(function (plain) {
      return sanitize(JSON.parse(new TextDecoder().decode(plain)));
    });
  }
  function isLockedCode(code) {
    return String(code || '').indexOf(LOCK_PREFIX) === 0;
  }

  /* 由一段现成的配置编码（含加密格式）拼出 card.html 完整链接 */
  function buildCardURLCode(code) {
    var base;
    try {
      base = new URL('card.html', location.href);
    } catch (e) {
      base = { href: location.href.replace(/[^\/]*$/, 'card.html') };
    }
    base.search = '';
    base.hash = code;
    return base.href;
  }

  /* 构造 card.html 完整链接；opts.preview=true 时附加 ?preview=1 供编辑器内嵌预览 */
  function buildCardURL(cfg, opts) {
    var base;
    try {
      base = new URL('card.html', location.href);
    } catch (e) {
      base = { href: location.href.replace(/[^\/]*$/, 'card.html') };
    }
    base.search = (opts && opts.preview) ? '?preview=1' : '';
    base.hash = toHash(cfg);
    return base.href;
  }

  /* 由链接本身推导一张卡的四位编号（同一链接永远同号，用作"帖号"装饰） */
  function editionOf(code) {
    var n = 0;
    var s = String(code || '');
    for (var i = 0; i < s.length; i++) {
      n = (n * 31 + s.charCodeAt(i)) % 9973;
    }
    return 'NO.' + String(1000 + (n % 9000));
  }

  /* ---------- 帖号签语：编号确定性映射一句签语，同一链接永远同签 ---------- */
  var FORTUNES = [
    '所念皆星河', '好事正发生', '温柔有回声', '万事都顺遂', '好运在路上',
    '月亮不加班', '烦恼都退散', '心宽路自宽', '日子泛甜光', '春风得意时',
    '所求皆如愿', '山河皆坦途', '笑口常开怀', '灯火可亲处', '平安喜乐安',
    '步步生莲花', '晴天在赶路', '喜事排着队', '星光不问路', '时光很温柔',
    '美好正靠岸', '心里有暖阳', '抬头见喜鹊', '生活有回甘', '念念有回响',
    '岁岁皆欢愉', '来日皆可期', '前程似锦绣', '好事近了', '万事胜意',
    '一切来得及', '慢慢变好', '值得被爱', '被世界温柔', '幸运正爆棚',
    '日日是好日', '所遇皆良善', '心想事就成', '温暖常相伴', '好运正当时'
  ];
  /* 场景专属签语：按场景抽对应的签；没配的场景回落到通用签语库 */
  var FORTUNES_BY_OCCASION = {
    birthday:  ['岁岁欢愉', '生辰吉乐', '所愿皆得', '长命百岁', '今天你最大', '年年有今日'],
    christmas: ['平安喜乐', '铃儿响叮当', '雪夜有暖灯', '所念皆平安', '圣诞快乐', '好运随雪来'],
    newyear:   ['新春大吉', '步步高升', '岁岁平安', '开门见喜', '万事胜意', '福气满满'],
    yuanxiao:  ['团圆美满', '灯火可亲', '好事连连', '月圆人圆', '甜甜蜜蜜', '阖家安康'],
    dragonboat:['端午安康', '诸事顺遂', '百毒不侵', '清风常在', '平安顺意', '好运连连'],
    children:  ['童心未泯', '快乐长大', '无忧无虑', '永远可爱', '梦想成真', '天天开心'],
    move:      ['乔迁大吉', '新居纳福', '门庭若市', '家宅兴旺', '紫气东来', '安居乐业'],
    graduation:['前程似锦', '鹏程万里', '未来可期', '顶峰相见', '一路繁花', '得偿所愿'],
    exam:      ['金榜题名', '旗开得胜', '超常发挥', '考神附体', '必得高分', '稳操胜券'],
    love:      ['心上是你', '满眼皆你', '所爱皆得', '长长久久', '双向奔赴', '余生是你'],
    qixi:      ['鹊桥相会', '星河为证', '情深意长', '朝夕相伴', '有情人成眷属', '爱有回响'],
    midautumn: ['月圆人安', '花好月圆', '千里共月', '思念有归处', '阖家团圆', '岁岁平安'],
    thanks:    ['感恩有你', '温暖常在', '情谊长存', '不负相遇', '铭记于心', '因你而暖'],
    teacher:   ['师恩难忘', '桃李满天下', '春风化雨', '感念师恩', '一生受益', '敬爱的老师'],
    mothers:   ['妈妈辛苦了', '健康长寿', '愿您安好', '爱您如初', '岁月慢些', '福暖四季'],
    fathers:   ['爸爸辛苦了', '如山安稳', '愿您安康', '爱在心间', '福寿绵长', '一切都好'],
    sorry:     ['冰释前嫌', '和好如初', '心有灵犀', '愿你释怀', '重新来过', '我在这里'],
    comfort:   ['会好起来的', '你很坚强', '风雨会停', '我在你身边', '慢慢来', '阳光总在风雨后'],
    newyear_eve:['辞旧迎新', '守岁纳福', '阖家团圆', '好运连年', '万事更新', '福气满门'],
    newyear_day:['元旦快乐', '新年新气象', '开门见喜', '岁岁欢愉', '步步高升', '所愿皆成'],
    valentine: ['我爱你', '心心相印', '满眼是你', '一生一世', '比翼双飞', '情有独钟'],
    love520:   ['我爱你', '此生有你', '满心满眼', '天长地久', '只钟情你', '余生是你'],
    womens:    ['女神快乐', '闪闪发光', '做你自己', '光芒万丈', '被爱包围', '自由绽放'],
    qingming:  ['清明安康', '春风送暖', '思念长存', '向阳而生', '岁岁安好', '万物生长'],
    labour:    ['劳动光荣', '劳有所得', '忙有所值', '致敬辛苦', '节日快乐', '充实快乐'],
    youth:     ['青春万岁', '热血不灭', '未来可期', '勇敢追梦', '眼里有光', '前程似锦'],
    nationalday:['国庆快乐', '山河锦绣', '国泰民安', '与有荣焉', '盛世华章', '繁荣昌盛'],
    chongyang:['重阳安康', '登高望远', '福寿绵长', '敬老尊贤', '岁岁平安', '菊香满园'],
    halloween: ['万圣快乐', '不给糖就捣蛋', '玩得开心', '惊喜连连', '胆量满分', '奇趣夜行'],
    thanksgiving:['感恩有你', '心存感激', '温暖常在', '情谊长存', '知足常乐', '因你而暖'],
    wedding:   ['新婚快乐', '百年好合', '永结同心', '白首不离', '琴瑟和鸣', '天作之合'],
    promotion: ['升职加薪', '步步高升', '前程似锦', '实至名归', '更上层楼', '大展宏图'],
    recovery:  ['早日康复', '平安喜乐', '慢慢变好', '喜迎安康', '笑口常开', '健健康康'],
    spring:    ['春日安好', '心若繁花', '春风得意', '美好发芽', '向阳生长', '万物可爱'],
    autumn:    ['秋日安康', '秋收满满', '心安事顺', '岁月静好', '金秋送爽', '硕果累累'],
    winter:    ['冬日暖阳', '温暖如初', '岁岁安暖', '好运不结冰', '心中有暖', '静待春来'],
    universal: ['心想事成', '万事胜意', '一切顺利', '美好发生', '如愿以偿', '好运常伴']
  };

  /* ---------- 签级：由签号确定性推出，同一链接永远同一级 ---------- */
  var FORTUNE_GRADES = [
    { min: 0,  name: '上上签', en: 'BEST',  stars: 3, desc: '所求皆遂，天时地利，放手去做吧' },
    { min: 1,  name: '上签',   en: 'GREAT', stars: 3, desc: '吉星高照，好事将至，稳步向前' },
    { min: 2,  name: '中签',   en: 'GOOD',  stars: 2, desc: '平顺安稳，小有所得，静待花开' },
    { min: 3,  name: '平签',   en: 'CALM',  stars: 1, desc: '云淡风轻，顺其自然，自有安排' }
  ];
  /* 签文解读：按签号落到一句的具体注脚，让"一句话"变成"一张签" */
  var FORTUNE_NOTES = [
    '此刻的这份心意，已被好好收好；往后的日子，会一点点兑现。',
    '别急着赶路，你想要的，正在朝你慢慢走来。',
    '愿你把今天的好心情，存进很长很长的以后。',
    '想着你的人，隔着山海，也把祝福送到了这里。',
    '所有的等待都有回响，这一步，刚好落在好事上。',
    '把烦恼交给风，把笑容留给自己，接下来都是好日子。',
    '心里有光的人，走到哪里，哪里就亮一点。',
    '这一签写的是：你值得被认真对待，也被温柔惦记。'
  ];

  /* 返回 { no: 'NO.xxxx', text: '签语', grade: {...}, note: '解读' }；同一链接永远同一句。
   * 传入 occasion 时优先抽该场景的专属签语。
   * grade/note 为新增字段，旧卡/旧调用只用 no/text，天然向后兼容。 */
  /* 解析节日装饰：auto 时取场景配置的 motif；off 或具体值原样返回。
   * 旧卡无 motif 字段 → 默认 auto → 跟随场景，天然向后兼容。 */
  function motifOf(occasion, motif) {
    var m = motif || 'auto';
    if (m !== 'auto') return (MOTIFS[m] && m !== 'off') ? m : (m === 'off' ? 'off' : 'none');
    var oc = OCCASIONS[occasion];
    return (oc && oc.motif) ? oc.motif : 'none';
  }

  function fortuneOf(code, occasion) {
    var n = 0;
    var s = String(code || '');
    for (var i = 0; i < s.length; i++) {
      n = (n * 31 + s.charCodeAt(i)) % 9973;
    }
    var pool = (occasion && FORTUNES_BY_OCCASION[occasion]) || FORTUNES;
    /* 签级/解读用不同的取样位，避免与签语索引强相关；依旧确定性 */
    var grade = FORTUNE_GRADES[(n >> 2) % FORTUNE_GRADES.length];
    var note = FORTUNE_NOTES[(n >> 4) % FORTUNE_NOTES.length];
    return {
      no: editionOf(code),
      text: pool[n % pool.length],
      grade: grade,
      note: note
    };
  }

  /* ---------- 分页：祝福语里单独一行「---」为分页符 ---------- */
  function splitMessage(message) {
    var parts = String(message || '').split(/^\s*-{3,}\s*$/m);
    var pages = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].replace(/^\n+|\n+$/g, '');
      if (p) pages.push(p);
    }
    return pages.length ? pages : [''];
  }

  /* ---------- 本地文案灵感库：短语组合生成，离线可用 ---------- */
  var BLESS_BANK = {
    openers: [
      '今晚的风很温柔，', '日子过得真快，', '最近还好吗，', '想到你就想写点什么，',
      '檐下的灯又亮了，', '窗外的天蓝得很干净，', '茶凉了又续上，', '又是一年好时节，'
    ],
    middles: [
      '想起我们一起走过的那段路，', '想起你笑起来的样子，', '有些话一直放着没说，',
      '你总说日子平常，', '世界偶尔薄凉，', '时间走得急，', ''
    ],
    wishes: [
      '愿你被温柔以待，所遇皆良善。', '愿你眼里有光，心里有海。',
      '愿你的努力都不被辜负。', '愿你三冬暖，愿你春不寒。',
      '愿你想要的都拿到，拿不到的都放下。', '愿明天比今天更甜一点。',
      '愿你遍历山河，觉得人间值得。', '愿你夜里好眠，醒来有盼头。',
      '愿所有的等待都值得，所有的坚持都有回答。', '愿你把日子过成自己喜欢的样子。'
    ]
  };
  /* 随机组合一句两行祝福（仅编辑器「帮你起两句」用） */
  function composeBlessing() {
    function pick(arr) {
      var i = (Math.random() * arr.length) | 0;
      var v = arr[i];
      arr.splice(i, 1);
      return v;
    }
    var openers = BLESS_BANK.openers.slice();
    var middles = BLESS_BANK.middles.slice();
    var wishes = BLESS_BANK.wishes.slice();
    var line1 = pick(openers) + pick(middles);
    return (line1 + '\n' + pick(wishes));
  }

  /* ---------- 信笺占位符与邮件 ---------- */

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* 把用户信笺里的 {{收件人}} {{标题}} {{祝福语}} {{署名}}（单双花括号均可）
   * 替换为配置内容；祝福语转义后按换行转 <br>，其余字段原样注入。 */
  function applyPlaceholders(html, cfg) {
    var msg = escapeHtml(cfg.message).replace(/\n/g, '<br>');
    return String(html)
      .replace(/\{\{\s*收件人\s*\}\}|\{\s*收件人\s*\}/g, escapeHtml(cfg.to))
      .replace(/\{\{\s*标题\s*\}\}|\{\s*标题\s*\}/g, escapeHtml(cfg.title))
      .replace(/\{\{\s*祝福语\s*\}\}|\{\s*祝福语\s*\}/g, msg)
      .replace(/\{\{\s*署名\s*\}\}|\{\s*署名\s*\}/g, escapeHtml(cfg.from));
  }

  /* 网页祝福邮件：表格布局 + 全内联样式，纸白极简，兼容 Gmail / QQ 邮箱 / Outlook。 */
  function buildEmailHtml(cfg, cardLink) {
    var pageBg = '#f4f2ec', panelBg = '#ffffff', accent = '#5f7d72';
    var ink = '#232520', body = '#3a3831', soft = '#8a8676', faint = '#a5a196';
    var hairline = '#e8e5da';
    var serif = "'Songti SC','Noto Serif SC','STSong',serif";
    var sans = "-apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
    var mono = "ui-monospace,'SF Mono',Consolas,Menlo,monospace";
    var msg = escapeHtml(cfg.message).replace(/\n/g, '<br>');
    var mailPhoto = (cfg.photos && cfg.photos.length) ? cfg.photos[0] : cfg.photo;
    /* 帖号与签语必须和收卡人点开的链接同源：从卡片链接的 hash 推导，
     * 而不是拿完整配置重新编码——超限媒体降级后两者会算出不同的签 */
    var linkHash = (/#([^#]+)$/).exec(String(cardLink || ''));
    var code = linkHash ? linkHash[1] : toHash(cfg);
    var edition = editionOf(code);
    var btn = cardLink
      ? '<table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr>' +
        '<td bgcolor="' + ink + '" style="background:' + ink + ';border-radius:10px;">' +
        '<a href="' + cardLink + '" target="_blank" style="display:inline-block;padding:14px 34px;' +
        'font-family:' + sans + ';font-size:14px;letter-spacing:3px;color:#fbfaf7;' +
        'text-decoration:none;font-weight:600;">打开会动的贺卡 ›</a>' +
        '</td></tr></table>'
      : '';
    return '' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="' + pageBg + '" style="background:' + pageBg + ';">' +
      '<tr><td align="center" style="padding:40px 12px;">' +
      '<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:' + panelBg + ';border:1px solid rgba(35,37,32,.1);border-radius:14px;">' +
      '<tr><td style="padding:40px 44px 8px;font-family:' + mono + ';font-size:10px;letter-spacing:5px;color:' + faint + ';">贺卡</td></tr>' +
      '<tr><td style="padding:10px 44px 0;font-family:' + serif + ';font-size:14px;letter-spacing:6px;color:' + soft + ';">致 ' + escapeHtml(cfg.to) + '</td></tr>' +
      '<tr><td style="padding:16px 44px 6px;font-family:' + serif + ';font-size:29px;font-weight:600;letter-spacing:5px;color:' + ink + ';">' + escapeHtml(cfg.title) + '</td></tr>' +
      '<tr><td style="padding:6px 44px 22px;"><table role="presentation" width="56" cellpadding="0" cellspacing="0"><tr>' +
      '<td height="2" bgcolor="' + accent + '" style="background:' + accent + ';font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>' +
      (mailPhoto
        ? '<tr><td style="padding:0 44px 22px;" align="center"><img src="' + mailPhoto + '" width="380" alt="照片" style="width:100%;max-width:380px;height:auto;border-radius:8px;border:1px solid ' + hairline + ';" /></td></tr>'
        : '') +
      '<tr><td style="padding:2px 44px 10px;font-family:' + sans + ';font-size:15px;line-height:2.15;letter-spacing:.5px;color:' + body + ';">' + msg + '</td></tr>' +
      '<tr><td style="padding:22px 44px 8px;" align="right">' +
      '<table role="presentation" cellpadding="0" cellspacing="0"><tr>' +
      '<td style="font-family:' + serif + ';font-size:14px;letter-spacing:2px;color:' + ink + ';">—— ' + escapeHtml(cfg.from) + '</td>' +
      '<td style="padding-left:12px;"><span style="display:inline-block;width:11px;height:11px;border:2px solid ' + accent + ';border-radius:50%;vertical-align:middle;">&nbsp;</span></td>' +
      '</tr></table></td></tr>' +
      (btn ? '<tr><td align="center" style="padding:30px 44px 8px;">' + btn + '</td></tr>' : '') +
      '<tr><td style="padding:24px 44px 36px;font-family:' + mono + ';font-size:9px;letter-spacing:3px;color:' + faint + ';">' +
      edition + ' · ' + fortuneOf(code, cfg.occasion).text + ' · 由 <a href="' + cardLink.replace(/#.*$/, '') + '" style="color:' + faint + ';text-decoration:underline;">贺卡</a> 制作</td></tr>' +
      '</table></td></tr></table>';
  }

  /* mailto 链接：纯文本祝福 + 互动贺卡链接，唤起系统邮件应用 */
  function buildMailto(addr, cfg, cardLink) {
    var subject = cfg.title + ' —— 来自' + cfg.from;
    var body = cfg.to + '：\n\n' + cfg.message + '\n\n—— ' + cfg.from +
      '\n\n（还有一张会动的贺卡：' + cardLink + '）';
    return 'mailto:' + encodeURIComponent(addr || '') +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }


  /* ---------- 共用小工具：toast 提示 与 复制到剪贴板（全站不用 alert/confirm） ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('hanabi-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'hanabi-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    /* 强制重排后再加类，保证连续调用时动画能重新触发 */
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function copyText(text, onOk, onFail) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.top = '-999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) { if (onOk) onOk(); } else { if (onFail) onFail(); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onOk, fallback);
    } else {
      fallback();
    }
  }

  window.Hanabi.Config = {
    DEFAULTS: DEFAULTS,
    OCCASIONS: OCCASIONS,
    FONTS: FONTS,
    LAYOUTS: LAYOUTS,
    OPENINGS: OPENINGS,
    ORACLES: ORACLES,
    MOTIFS: MOTIFS,
    GATES: GATES,
    POEMS: POEMS,
    PRANKS: PRANKS,
    TEMPLATES: TEMPLATES,
    LIMITS: LIMITS,
    MUSIC_MAX_CHARS: MUSIC_MAX_CHARS,
    LINK_MUSIC_CHARS: LINK_MUSIC_CHARS,
    VOICE_MAX_CHARS: VOICE_MAX_CHARS,
    LINK_VOICE_CHARS: LINK_VOICE_CHARS,
    PHOTO_MAX_CHARS: PHOTO_MAX_CHARS,
    LINK_PHOTO_CHARS: LINK_PHOTO_CHARS,
    SIGN_MAX_STROKES: SIGN_MAX_STROKES,
    SIGN_MAX_POINTS: SIGN_MAX_POINTS,
    PHOTO_MAX_COUNT: PHOTO_MAX_COUNT,
    CUSTOM_MAX_CHARS: CUSTOM_MAX_CHARS,
    LINK_CUSTOM_CHARS: LINK_CUSTOM_CHARS,
    defaults: defaults,
    sanitize: sanitize,
    encode: encode,
    decode: decode,
    fromHash: fromHash,
    toHash: toHash,
    buildCardURL: buildCardURL,
    buildCardURLCode: buildCardURLCode,
    encryptWithPass: encryptWithPass,
    decryptWithPass: decryptWithPass,
    isLockedCode: isLockedCode,
    editionOf: editionOf,
    fortuneOf: fortuneOf,
    motifOf: motifOf,
    splitMessage: splitMessage,
    composeBlessing: composeBlessing,
    escapeHtml: escapeHtml,
    applyPlaceholders: applyPlaceholders,
    buildEmailHtml: buildEmailHtml,
    buildMailto: buildMailto
  };
  window.Hanabi.toast = toast;
  window.Hanabi.copyText = copyText;
})();
