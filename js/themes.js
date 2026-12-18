/* ============================================================
 * 花火贺卡 · themes.js
 * 主题注册表：一套主题 = 一组 CSS 变量 + 一份粒子配色。
 * 「纸白」色系：暖纸底、墨色文字、青瓷/樱贝/暮沙点缀——极简清新；
 * 「夜帖」色系：夜空/墨夜，深底月白字，粒子恢复辉光叠加。
 * light 标记告诉粒子引擎用深色调还是亮色调绘制。
 * 新增主题只需在 DEFS 里加一项，编辑器会自动出现对应选项。
 * ============================================================ */
(function () {
  'use strict';
  window.Hanabi = window.Hanabi || {};

  var DEFS = {
    /* 素笺（默认）：暖纸白 + 青瓷绿 */
    aurora: {
      label: '素笺',
      swatch: ['#5f7d72', '#f4f2ec'],
      light: true,
      vars: {
        '--bg-0': '#faf9f4',
        '--bg-1': '#f4f2ea',
        '--bg-2': '#e9e6d8',
        '--wash': 'rgba(122,150,140,.14)',
        '--accent': '#5f7d72',
        '--accent-2': '#b98f6e',
        '--grad-title': 'linear-gradient(180deg,#3a3d34 0%,#22241f 100%)'
      },
      palette: ['#6f8d80', '#9db5a8', '#c98d84', '#4a6b5d', '#c9b99a']
    },
    /* 雾青：淡青灰纸 + 深松绿 */
    midnight: {
      label: '雾青',
      swatch: ['#54756c', '#eef2ef'],
      light: true,
      vars: {
        '--bg-0': '#f0f4f2',
        '--bg-1': '#e6eeea',
        '--bg-2': '#d5e3dc',
        '--wash': 'rgba(84,117,108,.16)',
        '--accent': '#54756c',
        '--accent-2': '#8a9b8f',
        '--grad-title': 'linear-gradient(180deg,#3d5650 0%,#2c423c 100%)'
      },
      palette: ['#54756c', '#7fa39a', '#a9c4bb', '#41584f', '#8fae9f']
    },
    /* 樱贝：暖白纸 + 干玫瑰 */
    sakura: {
      label: '樱贝',
      swatch: ['#c08489', '#f8f1ee'],
      light: true,
      vars: {
        '--bg-0': '#fbf4f0',
        '--bg-1': '#f7ebe5',
        '--bg-2': '#f0dcd4',
        '--wash': 'rgba(201,138,146,.16)',
        '--accent': '#b9777c',
        '--accent-2': '#a58a6e',
        '--grad-title': 'linear-gradient(180deg,#8a545c 0%,#6e3f47 100%)'
      },
      palette: ['#c98a92', '#e0aab1', '#a96a72', '#8d5f66', '#d9b8a5']
    },
    /* 暮沙：米白纸 + 暖赭 */
    sunset: {
      label: '暮沙',
      swatch: ['#a58455', '#f7f2e7'],
      light: true,
      vars: {
        '--bg-0': '#faf5e7',
        '--bg-1': '#f4edd8',
        '--bg-2': '#eadfc4',
        '--wash': 'rgba(165,132,85,.16)',
        '--accent': '#8a6f45',
        '--accent-2': '#7f8b7a',
        '--grad-title': 'linear-gradient(180deg,#6e5936 0%,#544326 100%)'
      },
      palette: ['#a58455', '#c4a26c', '#8a6f45', '#6e5a3a', '#b5a288']
    },
    /* 夜空：蓝黑夜幕 + 星光金（深色主题：文字翻成月白，粒子恢复辉光叠加） */
    night: {
      label: '夜空',
      swatch: ['#d8b46a', '#0d1322'],
      light: false,
      vars: {
        '--bg-0': '#0d1322',
        '--bg-1': '#0a0f1c',
        '--bg-2': '#070b15',
        '--wash': 'rgba(216,180,106,.10)',
        '--accent': '#d8b46a',
        '--accent-2': '#7fa39a',
        '--grad-title': 'linear-gradient(180deg,#f4ecd8 0%,#d8c9a2 100%)',
        '--ink': '#e9e6da',
        '--ink-soft': 'rgba(233,230,218,.76)',
        '--ink-faint': 'rgba(233,230,218,.56)',
        '--hairline': 'rgba(233,230,218,.14)',
        '--hairline-strong': 'rgba(233,230,218,.3)',
        '--surface': '#161d2e'
      },
      palette: ['#d8b46a', '#f0e2bd', '#8fb0d8', '#e8e6dc', '#a9c4bb']
    },
    /* 墨夜：暖黑 + 烛火橙（深色主题） */
    ink: {
      label: '墨夜',
      swatch: ['#e0a458', '#131009'],
      light: false,
      vars: {
        '--bg-0': '#14110c',
        '--bg-1': '#100d09',
        '--bg-2': '#0a0806',
        '--wash': 'rgba(224,164,88,.10)',
        '--accent': '#e0a458',
        '--accent-2': '#a3766e',
        '--grad-title': 'linear-gradient(180deg,#f5e9d2 0%,#dcc39a 100%)',
        '--ink': '#ece4d4',
        '--ink-soft': 'rgba(236,228,212,.76)',
        '--ink-faint': 'rgba(236,228,212,.56)',
        '--hairline': 'rgba(236,228,212,.14)',
        '--hairline-strong': 'rgba(236,228,212,.3)',
        '--surface': '#1c1812'
      },
      palette: ['#e0a458', '#f2d9a0', '#c98d84', '#b58a4e', '#e8dcc2']
    },
    /* 霓虹：暗夜紫黑 + 荧光粉青（深色主题；专属样式见 style.css 的灯牌辉光） */
    neon: {
      label: '霓虹',
      swatch: ['#ff6ea9', '#14121f'],
      light: false,
      vars: {
        '--bg-0': '#14121f',
        '--bg-1': '#100e1a',
        '--bg-2': '#0b0913',
        '--wash': 'rgba(255,110,169,.10)',
        '--accent': '#ff6ea9',
        '--accent-2': '#46e3ff',
        '--grad-title': 'linear-gradient(180deg,#ffd9ec 0%,#ff9ccb 100%)',
        '--ink': '#f0eaf6',
        '--ink-soft': 'rgba(240,234,246,.76)',
        '--ink-faint': 'rgba(240,234,246,.55)',
        '--hairline': 'rgba(240,234,246,.14)',
        '--hairline-strong': 'rgba(240,234,246,.3)',
        '--surface': '#1c1930'
      },
      palette: ['#ff6ea9', '#46e3ff', '#ffd166', '#b388ff', '#f0eaf6']
    },
    /* 车票：牛皮纸暖黄 + 铁锈红（浅色主题；专属样式是票面打孔与虚线） */
    ticket: {
      label: '车票',
      swatch: ['#b4632f', '#f5efe2'],
      light: true,
      vars: {
        '--bg-0': '#f5efe2',
        '--bg-1': '#efe7d5',
        '--bg-2': '#e4d8bf',
        '--wash': 'rgba(180,99,47,.12)',
        '--accent': '#b4632f',
        '--accent-2': '#54756c',
        '--grad-title': 'linear-gradient(180deg,#4a3524 0%,#31220f 100%)',
        '--ink': '#31281c',
        '--ink-soft': 'rgba(49,40,28,.76)',
        '--ink-faint': 'rgba(49,40,28,.7)',
        '--hairline': 'rgba(49,40,28,.16)',
        '--hairline-strong': 'rgba(49,40,28,.34)',
        '--surface': '#fbf6ea'
      },
      palette: ['#b4632f', '#d29a6b', '#54756c', '#8a6f45', '#c9b99a']
    },
    /* 特刊：新闻纸白 + 印章红（浅色主题；专属样式是头版双线框与报头） */
    paper: {
      label: '特刊',
      swatch: ['#b03a2e', '#f7f5ef'],
      light: true,
      vars: {
        '--bg-0': '#f7f5ef',
        '--bg-1': '#f1eee5',
        '--bg-2': '#e6e2d4',
        '--wash': 'rgba(176,58,46,.08)',
        '--accent': '#b03a2e',
        '--accent-2': '#232520',
        '--grad-title': 'linear-gradient(180deg,#232520 0%,#111310 100%)',
        '--ink': '#1d1f1a',
        '--ink-soft': 'rgba(29,31,26,.78)',
        '--ink-faint': 'rgba(29,31,26,.68)',
        '--hairline': 'rgba(29,31,26,.18)',
        '--hairline-strong': 'rgba(29,31,26,.4)',
        '--surface': '#fffdf6'
      },
      palette: ['#b03a2e', '#232520', '#8a8676', '#c9a227', '#6a675c']
    },
    /* 圣诞：松绿夜幕 + 烛金与红（深色主题；配飘雪最应景） */
    christmas: {
      label: '圣诞',
      swatch: ['#d4b26a', '#10261f'],
      light: false,
      vars: {
        '--bg-0': '#12261f',
        '--bg-1': '#0e1f19',
        '--bg-2': '#091712',
        '--wash': 'rgba(212,178,106,.10)',
        '--accent': '#d4b26a',
        '--accent-2': '#c8503f',
        '--grad-title': 'linear-gradient(180deg,#f6e6b8 0%,#e8c271 100%)',
        '--ink': '#eee9da',
        '--ink-soft': 'rgba(238,233,218,.78)',
        '--ink-faint': 'rgba(238,233,218,.58)',
        '--hairline': 'rgba(238,233,218,.14)',
        '--hairline-strong': 'rgba(238,233,218,.3)',
        '--surface': '#1a3228'
      },
      palette: ['#d4b26a', '#c8503f', '#4f8a63', '#f0e2bd', '#8fb08a']
    },
    /* 中国红：正红 + 烫金（深色主题；春节/除夕/元宵/国庆，配灯笼最应景） */
    china: {
      label: '中国红',
      swatch: ['#f0c96b', '#8c1c17'],
      light: false,
      vars: {
        '--bg-0': '#8f1f19',
        '--bg-1': '#781712',
        '--bg-2': '#5e100c',
        '--wash': 'rgba(240,201,107,.14)',
        '--accent': '#f0c96b',
        '--accent-2': '#f4e3c0',
        '--grad-title': 'linear-gradient(180deg,#fff3d4 0%,#f0c96b 100%)',
        '--ink': '#fff5e2',
        '--ink-soft': 'rgba(255,245,226,.82)',
        '--ink-faint': 'rgba(255,245,226,.6)',
        '--hairline': 'rgba(255,245,226,.2)',
        '--hairline-strong': 'rgba(255,245,226,.38)',
        '--surface': '#a52a20'
      },
      palette: ['#f0c96b', '#ffe8b8', '#e8634a', '#fff5e2', '#d9a441']
    },
    /* 鎏金：墨黑 + 金（深色主题；元旦/劳动/教师/父亲/乔迁/升职，端庄大气） */
    gold: {
      label: '鎏金',
      swatch: ['#e0b558', '#171512'],
      light: false,
      vars: {
        '--bg-0': '#181612',
        '--bg-1': '#120f0c',
        '--bg-2': '#0c0a08',
        '--wash': 'rgba(224,181,88,.12)',
        '--accent': '#e0b558',
        '--accent-2': '#c9a86a',
        '--grad-title': 'linear-gradient(180deg,#fbf0cf 0%,#e0b558 100%)',
        '--ink': '#f2ead6',
        '--ink-soft': 'rgba(242,234,214,.8)',
        '--ink-faint': 'rgba(242,234,214,.58)',
        '--hairline': 'rgba(242,234,214,.16)',
        '--hairline-strong': 'rgba(242,234,214,.32)',
        '--surface': '#241f18'
      },
      palette: ['#e0b558', '#f5e3b0', '#c9a86a', '#f2ead6', '#a98a52']
    },
    /* 玫瑰：胭脂粉 + 深玫红（浅色主题；情人节/520/女神节/母亲节/新婚） */
    rose: {
      label: '玫瑰',
      swatch: ['#c2185b', '#fff2f5'],
      light: true,
      vars: {
        '--bg-0': '#fff5f7',
        '--bg-1': '#fde9ee',
        '--bg-2': '#f8d6e0',
        '--wash': 'rgba(194,24,91,.1)',
        '--accent': '#c2185b',
        '--accent-2': '#e091a8',
        '--grad-title': 'linear-gradient(180deg,#8e123f 0%,#c2185b 100%)',
        '--ink': '#5a162c',
        '--ink-soft': 'rgba(90,22,44,.78)',
        '--ink-faint': 'rgba(90,22,44,.62)',
        '--hairline': 'rgba(90,22,44,.14)',
        '--hairline-strong': 'rgba(90,22,44,.3)',
        '--surface': '#fffafc'
      },
      palette: ['#c2185b', '#e091a8', '#f4b8c9', '#8e123f', '#e8a0b5']
    },
    /* 星河：靛蓝 + 星紫（深色主题；七夕，配星空/流星） */
    starry: {
      label: '星河',
      swatch: ['#b9a7ff', '#141033'],
      light: false,
      vars: {
        '--bg-0': '#17123a',
        '--bg-1': '#110d2b',
        '--bg-2': '#0b081e',
        '--wash': 'rgba(185,167,255,.12)',
        '--accent': '#b9a7ff',
        '--accent-2': '#e0b7ff',
        '--grad-title': 'linear-gradient(180deg,#f2ecff 0%,#b9a7ff 100%)',
        '--ink': '#efe9ff',
        '--ink-soft': 'rgba(239,233,255,.8)',
        '--ink-faint': 'rgba(239,233,255,.58)',
        '--hairline': 'rgba(239,233,255,.16)',
        '--hairline-strong': 'rgba(239,233,255,.32)',
        '--surface': '#221a4a'
      },
      palette: ['#b9a7ff', '#e0b7ff', '#ffe6a7', '#efe9ff', '#8fb0ff']
    },
    /* 月白：靛青夜幕 + 月华（深色主题；中秋，配圆月/天灯） */
    moonface: {
      label: '月白',
      swatch: ['#f3e6b8', '#15233b'],
      light: false,
      vars: {
        '--bg-0': '#16243c',
        '--bg-1': '#101b2f',
        '--bg-2': '#0a1425',
        '--wash': 'rgba(243,230,184,.12)',
        '--accent': '#f3e6b8',
        '--accent-2': '#a9c8e8',
        '--grad-title': 'linear-gradient(180deg,#fffaea 0%,#f3e6b8 100%)',
        '--ink': '#eef3fb',
        '--ink-soft': 'rgba(238,243,251,.8)',
        '--ink-faint': 'rgba(238,243,251,.58)',
        '--hairline': 'rgba(238,243,251,.16)',
        '--hairline-strong': 'rgba(238,243,251,.32)',
        '--surface': '#1e3050'
      },
      palette: ['#f3e6b8', '#fff8dc', '#a9c8e8', '#eef3fb', '#c8b47a']
    },
    /* 糖果：蜜桃粉 + 奶油（浅色主题；儿童节） */
    candy: {
      label: '糖果',
      swatch: ['#ff6f91', '#fff6ec'],
      light: true,
      vars: {
        '--bg-0': '#fff8f0',
        '--bg-1': '#ffeede',
        '--bg-2': '#ffdfc9',
        '--wash': 'rgba(255,111,145,.12)',
        '--accent': '#ff6f91',
        '--accent-2': '#ffb26b',
        '--grad-title': 'linear-gradient(180deg,#c9335a 0%,#ff6f91 100%)',
        '--ink': '#6b2738',
        '--ink-soft': 'rgba(107,39,56,.78)',
        '--ink-faint': 'rgba(107,39,56,.62)',
        '--hairline': 'rgba(107,39,56,.14)',
        '--hairline-strong': 'rgba(107,39,56,.3)',
        '--surface': '#fffdf8'
      },
      palette: ['#ff6f91', '#ffb26b', '#7ed6c1', '#9b7fe0', '#ffd36b']
    },
    /* 秋收：赭橙 + 米金（浅色主题；感恩/重阳/秋日） */
    harvest: {
      label: '秋收',
      swatch: ['#c1691f', '#f7efe0'],
      light: true,
      vars: {
        '--bg-0': '#faf3e6',
        '--bg-1': '#f3e6d0',
        '--bg-2': '#e8d4b4',
        '--wash': 'rgba(193,105,31,.14)',
        '--accent': '#b5641f',
        '--accent-2': '#8a8a4a',
        '--grad-title': 'linear-gradient(180deg,#7a3d12 0%,#b5641f 100%)',
        '--ink': '#4a2c12',
        '--ink-soft': 'rgba(74,44,18,.78)',
        '--ink-faint': 'rgba(74,44,18,.62)',
        '--hairline': 'rgba(74,44,18,.16)',
        '--hairline-strong': 'rgba(74,44,18,.32)',
        '--surface': '#fffaf0'
      },
      palette: ['#c1691f', '#e09a3f', '#8a8a4a', '#a8451c', '#d9b06a']
    },
    /* 南瓜夜：暗紫橙（深色主题；万圣节） */
    pumpkin: {
      label: '南瓜夜',
      swatch: ['#ff8c3a', '#1c1230'],
      light: false,
      vars: {
        '--bg-0': '#1e1530',
        '--bg-1': '#170f26',
        '--bg-2': '#100a1c',
        '--wash': 'rgba(255,140,58,.14)',
        '--accent': '#ff8c3a',
        '--accent-2': '#b57cff',
        '--grad-title': 'linear-gradient(180deg,#ffe0b8 0%,#ff8c3a 100%)',
        '--ink': '#f3eaf6',
        '--ink-soft': 'rgba(243,234,246,.8)',
        '--ink-faint': 'rgba(243,234,246,.58)',
        '--hairline': 'rgba(243,234,246,.16)',
        '--hairline-strong': 'rgba(243,234,246,.32)',
        '--surface': '#2b1e40'
      },
      palette: ['#ff8c3a', '#ffd166', '#b57cff', '#7ed957', '#f3eaf6']
    },
    /* 烟雨：青灰雾 + 竹青（浅色主题；清明/端午/道歉/康复/冬日） */
    mist: {
      label: '烟雨',
      swatch: ['#5f8a80', '#eef2f0'],
      light: true,
      vars: {
        '--bg-0': '#eef3f1',
        '--bg-1': '#e2ebe7',
        '--bg-2': '#cfded8',
        '--wash': 'rgba(95,138,128,.14)',
        '--accent': '#4e7d72',
        '--accent-2': '#9aae9f',
        '--grad-title': 'linear-gradient(180deg,#335048 0%,#4e7d72 100%)',
        '--ink': '#263d36',
        '--ink-soft': 'rgba(38,61,54,.78)',
        '--ink-faint': 'rgba(38,61,54,.62)',
        '--hairline': 'rgba(38,61,54,.14)',
        '--hairline-strong': 'rgba(38,61,54,.3)',
        '--surface': '#f8fbfa'
      },
      palette: ['#5f8a80', '#9fc0b4', '#7a9c8f', '#4e7d72', '#c2d2c8']
    }
  };

  function get(name) {
    return DEFS[name] || DEFS.aurora;
  }
  function has(name) {
    return Object.prototype.hasOwnProperty.call(DEFS, name);
  }
  function list() {
    var arr = [];
    for (var k in DEFS) {
      arr.push({ name: k, label: DEFS[k].label, swatch: DEFS[k].swatch });
    }
    return arr;
  }

  /* 把主题变量写到指定根元素（默认 :root），并留下 data-theme 标记 */
  function apply(name, root) {
    var t = get(name);
    var el = root || document.documentElement;
    var realName = null;
    for (var k in DEFS) { if (DEFS[k] === t) realName = k; }
    if (realName) el.setAttribute('data-theme', realName);
    for (var v in t.vars) {
      el.style.setProperty(v, t.vars[v]);
    }
  }

  window.Hanabi.Themes = {
    get: get,
    has: has,
    list: list,
    apply: apply
  };
})();
