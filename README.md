
* text=auto eol=lf
*.png binary
*.jpg binary
*.ico binary

临时目录/
Thumbs.db
.DS_Store
desktop.ini
.vercel
.zcode/

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#faf9f4">
  <meta name="description" content="有一张会发光的贺卡，等你打开">
  <meta property="og:title" content="有一张贺卡，等你打开">
  <meta property="og:description" content="点按开启：信封缓缓打开，标题逐字亮起，祝福浮现，天灯升空。">
  <meta property="og:image" content="https://hanabi-sigma.vercel.app/assets/share.jpg">
  <meta property="og:url" content="https://hanabi-sigma.vercel.app/card.html">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="有一张贺卡，等你打开">
  <meta name="twitter:image" content="https://hanabi-sigma.vercel.app/assets/share.jpg">
  <title>有一张贺卡，等你打开</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='18' fill='%23d8b46a'/%3E%3Ctext x='50' y='70' font-size='58' text-anchor='middle' fill='%23191408' font-family='serif' font-weight='700'%3E%E8%8A%B1%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="card-page">
  <!-- 背景层：纸白底 + 极淡噪点 -->
  <div class="bg" aria-hidden="true"></div>

  <!-- 粒子层（Canvas） -->
  <canvas id="fx" aria-hidden="true"></canvas>

  <!-- 内容舞台
       stage-col 两列仅服务于电脑横屏版式（横卷/屏风）的左右分栏：
       竖屏下 display:contents，不产生任何盒子，排版与无包裹时完全一致 -->
  <main class="stage" id="stage">
    <div class="stage-inner">
      <div class="stage-col">
        <p class="to-line" id="toLine"></p>

        <div class="title-block">
          <!-- 简笔涂鸦：笔画逐段画出（doodle 开关打开时显示） -->
          <svg class="doodle" id="doodleSvg" viewBox="0 0 120 64" pathLength="100" hidden aria-hidden="true">
            <path class="doodle-star" pathLength="100" d="M60 12 L66.5 29 L84.5 30.5 L70.5 42 L75 59.5 L60 49.5 L45 59.5 L49.5 42 L35.5 30.5 L53.5 29 Z" fill="none"/>
            <path class="doodle-line doodle-line-l" pathLength="100" d="M12 40 C 22 32, 30 46, 40 38" fill="none"/>
            <path class="doodle-line doodle-line-r" pathLength="100" d="M80 22 C 90 14, 100 26, 110 18" fill="none"/>
          </svg>
          <h1 class="card-title" id="cardTitle"></h1>
          <svg class="title-stroke" id="titleStroke" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 9 C 60 3, 150 2, 296 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" pathLength="100"/>
          </svg>
        </div>

        <div class="orn" id="ornDiv" aria-hidden="true"><i></i><b></b><i></i></div>
      </div>

      <div class="stage-col">
        <div class="msg-wrap" id="msgWrap">
          <p class="card-msg" id="cardMsg"></p>
        </div>

        <!-- 照片：拍立得式一叠（可选，多张轻触翻看；可切换刮刮乐与双图对比） -->
        <div class="photo-wrap" id="photoWrap">
          <figure class="photo" id="photoFig">
            <img id="photoImg" alt="照片" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
            <canvas class="photo-scratch-cv" id="photoScratchCv" hidden aria-label="刮开照片涂层"></canvas>
            <figcaption class="photo-count" id="photoCount" hidden>1 / 2</figcaption>
          </figure>
          <!-- 双图对比：拖动中间的把手，左右擦开看前后两张 -->
          <div class="photo-cmp" id="photoCmp" hidden>
            <div class="cmp-box" id="cmpBox">
              <img class="cmp-img" id="cmpAfter" alt="对比照片">
              <div class="cmp-top" id="cmpTop"><img class="cmp-img" id="cmpBefore" alt="对比照片"></div>
              <span class="cmp-tag cmp-tag-l" aria-hidden="true">前</span>
              <span class="cmp-tag cmp-tag-r" aria-hidden="true">后</span>
              <div class="cmp-handle" id="cmpHandle" aria-hidden="true"><i></i></div>
            </div>
            <p class="cmp-tip">左右拖动 · 看这两张照片</p>
          </div>
        </div>

        <!-- 自定义信笺：用户上传的 HTML（占位符替换后沙盒展示） -->
        <div class="letter-wrap" id="letterWrap">
          <iframe id="letterFrame" title="自定义信笺" sandbox="allow-scripts allow-popups"></iframe>
        </div>

        <!-- 生日场景：蛋糕 + 蜡烛 -->
        <div class="cake-wrap" id="cakeWrap">
          <div class="cake" id="cake" role="button" aria-label="点一下吹灭蜡烛" title="点一下吹灭蜡烛">
            <span class="cake-plate"></span>
            <span class="cake-bottom"></span>
            <span class="cake-top"><i class="icing"></i></span>
            <i class="candle" style="left:58px"><i class="flame"></i><i class="smoke" style="--sd:0s"></i></i>
            <i class="candle" style="left:91px"><i class="flame"></i><i class="smoke" style="--sd:.12s"></i></i>
            <i class="candle" style="left:124px"><i class="flame"></i><i class="smoke" style="--sd:.24s"></i></i>
          </div>
          <button class="btn btn-primary btn-blow" id="blowBtn" type="button">吹蜡烛</button>
        </div>

        <!-- 署名：手写笔迹（可选）+ 文字署名 + 一点青瓷 -->
        <div class="sign-row" id="signRow">
          <span class="sign-dash" aria-hidden="true"></span>
          <canvas class="sign-canvas" id="signCanvas" hidden aria-label="手写署名"></canvas>
          <span class="signature" id="sigEl"></span>
          <span class="seal" id="sealEl" aria-hidden="true"></span>
        </div>

        <!-- 求签：轻触签筒摇两下，抽出这张卡的签语；
             拆盲盒皮肤时，签筒让位给盲盒（同一套摇两下/抽出的逻辑） -->
        <div class="oracle" id="oracle" role="button" tabindex="0" aria-label="摇一摇签筒，抽出签语">
          <div class="oracle-cup" id="oracleCup">
            <i class="o-stick s1"></i><i class="o-stick s2"></i><i class="o-stick s3"></i>
            <span class="o-stick o-main"></span>
          </div>
          <div class="blindbox" id="blindBox" aria-hidden="true">
            <i class="bb-lid"></i>
            <i class="bb-body"></i>
            <span class="bb-q">?</span>
          </div>
          <p class="oracle-hint" id="oracleHint">轻触签筒 · 摇两下抽一签</p>
        </div>

        <!-- 帖号签语：结尾浮现 -->
        <p class="fortune" id="fortuneEl"></p>

        <div class="end-actions" id="endActions">
          <button class="btn btn-ghost" id="replayBtn" type="button">再看一遍</button>
          <a class="btn btn-primary" href="index.html" id="makeBtn">回 TA 一张</a>
        </div>
      </div>
    </div>
  </main>

  <p class="hint" id="hintEl" aria-hidden="true">轻触屏幕 · 赠一颗心</p>
  <p class="edition" id="editionEl" aria-hidden="true"></p>

  <!-- 随音乐律动的频谱条（有音乐且开关打开时显示） -->
  <canvas class="spectrum" id="spectrumCv" hidden aria-hidden="true"></canvas>

  <!-- 彩蛋：电子木鱼（敲一下功德 +1） -->
  <div class="muyu" id="muyu" role="button" tabindex="0" aria-label="敲木鱼" hidden>
    <i class="muyu-fish" aria-hidden="true"></i>
    <span class="muyu-count" id="muyuCount">功德 0</span>
  </div>

  <!-- 彩蛋：锦鲤游屏（一次性游过，尾巴摆动 + 金光尾迹） -->
  <svg class="koi" id="koiSvg" viewBox="0 0 132 56" hidden aria-hidden="true">
    <path class="koi-body" fill="currentColor" d="M8 28 C 22 8, 58 4, 82 20 C 90 25, 96 27, 103 28 C 96 29, 90 31, 82 36 C 58 52, 22 48, 8 28 Z"/>
    <path class="koi-tail" fill="currentColor" opacity=".82" d="M102 28 L 126 12 C 118 23, 118 33, 126 44 Z"/>
    <circle cx="24" cy="23" r="2.6" fill="rgba(255,255,255,.85)"/>
  </svg>

  <!-- 彩蛋：屏幕碎裂恶搞（裂开一瞬 + 震动，随后"骗你的"） -->
  <svg class="crack" id="crackSvg" viewBox="0 0 100 100" preserveAspectRatio="none" hidden aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke">
      <path pathLength="100" vector-effect="non-scaling-stroke" d="M38 42 L52 30 L47 18 L60 8 M52 30 L70 26 L82 14 M38 42 L22 34 L10 40 M38 42 L30 58 L36 74 L28 92 M38 42 L56 50 L74 46 L92 56 M56 50 L52 68 L62 84"/>
      <path pathLength="100" vector-effect="non-scaling-stroke" opacity=".6" d="M38 42 L44 24 L40 10 M47 18 L36 12 M22 34 L14 22 M30 58 L16 62 M52 68 L40 78"/>
    </g>
  </svg>

  <!-- 顶部小件 -->
  <button class="chip chip-skip" id="skipBtn" type="button">跳过 ›</button>
  <button class="chip chip-mute" id="muteBtn" type="button"><span class="note" aria-hidden="true">♪</span>音乐</button>

  <!-- 开场：信封（通用）/ 礼盒（生日·圣诞）/ 刮刮卡 / 拂晓雾 -->
  <div class="open-overlay" id="openOverlay" role="button" tabindex="0" aria-label="点按开启贺卡">
    <div class="open-inner">
      <!-- 刮刮卡开场：涂层下的"致 XX"与标题，刮够面积自动开卡 -->
      <div class="scratch-card" id="scratchCard" hidden>
        <div class="scratch-under">
          <p class="scratch-to">致 <b id="scratchTo"></b></p>
          <p class="scratch-title" id="scratchTitle"></p>
          <span class="scratch-sub">HANABI</span>
        </div>
        <canvas class="scratch-cv" id="scratchCv" aria-label="刮开涂层"></canvas>
      </div>
      <div class="env" id="envObj" aria-hidden="true">
        <span class="env-back"></span>
        <div class="env-letter">
          <span class="env-letter-to" id="envLetterTo"></span>
          <span class="env-letter-sub">HANABI</span>
        </div>
        <span class="env-pocket"></span>
        <span class="env-flap"></span>
        <i class="env-seal"></i>
      </div>

      <div class="gift" id="giftObj" aria-hidden="true">
        <i class="gift-glow"></i>
        <div class="gift-box"><i class="gift-ribbon-v"></i></div>
        <div class="gift-lid"><i class="gift-ribbon-l"></i><i class="gift-bow"><i></i><i></i></i></div>
      </div>

      <!-- 浅影紧跟信封/礼盒，托住它；提示语与解锁框排在影子之下 -->
      <div class="open-ground" aria-hidden="true"></div>

      <p class="open-hint" aria-hidden="true">点 按 开 启</p>

      <!-- 许愿天灯开场：写一句心愿放上天，灯升起来贺卡才开始 -->
      <div class="wish-box" id="wishBox" hidden>
        <p class="wish-title">放一盏天灯给 TA</p>
        <input type="text" id="wishText" maxlength="18" placeholder="写一句心愿（可不写）" autocomplete="off">
        <button class="btn btn-primary" id="wishGo" type="button">放 灯</button>
        <button class="btn-text wish-skip" id="wishSkip" type="button">不放灯，直接开启 ›</button>
      </div>

      <!-- 密语解锁：上锁的卡要答对密语才能打开 -->
      <div class="lock-box" id="lockBox" hidden>
        <input type="text" id="lockPass" placeholder="输入制作者告诉你的密语" autocomplete="off" maxlength="32">
        <button class="btn btn-primary" id="lockGo" type="button">开启</button>
        <p class="lock-tip">这张卡上了锁 · 答对密语才能打开</p>
      </div>
    </div>

    <!-- 拂晓雾开场：整屏薄雾，指尖拂开看祝福 -->
    <canvas class="fog-cv" id="fogCv" hidden aria-label="拂开晨雾"></canvas>
  </div>
  <span class="open-edition" id="openEditionEl" aria-hidden="true"></span>

  <!-- 开启门槛：滑动解锁（盖在开场浮层上，到不了这一步信封不出现） -->
  <div class="gate-slider" id="gateSlider" hidden>
    <div class="gs-track" id="gsTrack" role="slider" aria-label="滑动开启贺卡" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
      <div class="gs-fill" id="gsFill"></div>
      <div class="gs-thumb" id="gsThumb" aria-hidden="true">❯</div>
    </div>
    <p class="gs-tip">按住圆钮，滑到最右开启</p>
  </div>

  <!-- 开启门槛：描红解锁（照着制作者留下的笔迹，描出 TA 的名字） -->
  <div class="gate-trace" id="gateTrace" hidden tabindex="0" role="button" aria-label="照着浅色笔迹描出这个名字，描好即开门">
    <div class="gt-pad" id="gtPad">
      <canvas class="gt-under" id="gtUnder" aria-hidden="true"></canvas>
      <canvas class="gt-cv" id="gtCv" aria-label="照着浅色笔迹描出这个名字"></canvas>
    </div>
    <p class="gt-tip">照着浅色笔迹 · 描出 TA 的名字</p>
  </div>

  <!-- 开启门槛：照片拼图（轻触两块交换，拼回完整的照片） -->
  <div class="gate-jigsaw" id="gateJigsaw" hidden tabindex="0" role="button" aria-label="轻触两块拼图交换位置，拼出完整照片开门">
    <div class="jz-grid" id="jzGrid" role="grid" aria-label="照片拼图"></div>
    <p class="jz-tip">轻触两块拼图交换位置 · 拼出完整照片</p>
  </div>

  <!-- 定时开启：到点前盖在最上面，到点自动揭开 -->
  <div class="time-gate" id="timeGate" aria-hidden="true">
    <div class="tg-inner">
      <p class="tg-mark">HANABI</p>
      <p class="tg-title">这张卡还没有到开启的时间</p>
      <p class="tg-when" id="tgWhen"></p>
      <div class="tg-count">
        <span class="tg-cell"><b id="tgD">0</b><i>天</i></span>
        <span class="tg-cell"><b id="tgH">0</b><i>时</i></span>
        <span class="tg-cell"><b id="tgM">0</b><i>分</i></span>
        <span class="tg-cell"><b id="tgS">0</b><i>秒</i></span>
      </div>
      <p class="tg-note">到点后再回到这张卡 · 点按开启</p>
    </div>
  </div>

  <!-- 噪点层置顶 -->
  <div class="noise" aria-hidden="true"></div>

  <script src="js/config.js"></script>
  <script src="js/effects.js"></script>
  <script src="js/themes.js"></script>
  <script src="js/player.js"></script>
</body>
</html>

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#f8f7f3">
  <meta name="description" content="花火贺卡 · 灵感集市：一张张精选的会动的贺卡，点开即播。">
  <meta property="og:title" content="花火贺卡 · 灵感集市">
  <meta property="og:description" content="一张张精选的会动的贺卡，点开即播；看中了哪张，回编辑器改成你的名字就能寄出。">
  <meta property="og:image" content="https://hanabi-sigma.vercel.app/assets/share.jpg">
  <meta property="og:url" content="https://hanabi-sigma.vercel.app/gallery.html">
  <meta property="og:type" content="website">
  <title>灵感集市 · 花火贺卡</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='18' fill='%23d8b46a'/%3E%3Ctext x='50' y='70' font-size='58' text-anchor='middle' fill='%23191408' font-family='serif' font-weight='700'%3E%E8%8A%B1%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="css/style.css">
  <style>
    /* 灵感集市页专属排面：复用全站纸白变量与按钮，仅补集市自身的栅格 */
    body { min-height: 100vh; }
    .gal-page {
      position: relative; /* 抬到固定背景层 .bg 之上（同 .page 的做法） */
      z-index: 1;
      max-width: 1060px;
      margin: 0 auto;
      padding: 0 20px 56px;
    }
    .gal-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 34px 0 6px;
    }
    .gal-head h1 {
      margin: 0;
      font-size: 21px;
      letter-spacing: .3em;
      text-indent: .3em;
      color: var(--ink);
      font-weight: 600;
    }
    .gal-head .gal-links { display: flex; gap: 6px; }
    .gal-sub {
      margin: 0 0 30px;
      font-size: 12.5px;
      letter-spacing: .1em;
      color: var(--ink-faint);
    }
    .gal-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 16px;
    }
    .g-card {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 12px 14px 14px;
      border: 1px solid var(--hairline);
      border-radius: 14px;
      background: var(--surface);
      box-shadow: var(--shadow-soft);
      cursor: pointer;
      font: inherit;
      text-align: left;
      text-decoration: none;
      color: inherit;
      transition: transform .3s var(--settle), box-shadow .3s ease, border-color .2s ease;
    }
    .g-card:hover {
      transform: translateY(-3px);
      border-color: var(--hairline-strong);
      box-shadow: 0 16px 34px rgba(30, 32, 26, .13);
    }
    .g-card:active { transform: translateY(-1px) scale(.99); }
    .g-sw {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      border-radius: 9px;
      overflow: hidden;
      margin-bottom: 8px;
      position: relative;
    }
    .g-sw canvas { display: block; width: 100%; height: 100%; }
    .g-oc {
      position: absolute;
      top: 8px; left: 8px;
      padding: 2px 9px;
      border-radius: 999px;
      background: rgba(35, 37, 32, .5);
      color: #fff;
      font-family: var(--font-mono);
      font-size: 9px;
      letter-spacing: .18em;
      text-indent: .18em;
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    }
    .g-name {
      font-family: var(--font-song);
      font-weight: 600;
      font-size: 15px;
      letter-spacing: .16em;
      color: var(--ink);
    }
    .g-desc {
      font-size: 11.5px;
      letter-spacing: .08em;
      color: var(--ink-soft);
    }
    .g-meta {
      margin-top: 3px;
      font-family: var(--font-mono);
      font-size: 9px;
      letter-spacing: .14em;
      color: var(--ink-faint);
    }
    .g-foot {
      margin-top: 34px;
      padding-top: 18px;
      border-top: 1px solid var(--hairline);
      font-size: 12px;
      line-height: 2;
      letter-spacing: .06em;
      color: var(--ink-faint);
    }
    .g-foot code {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--accent);
    }
    .g-foot a { color: var(--accent); }
  </style>
</head>
<body>
  <div class="bg" aria-hidden="true"></div>
  <div class="noise" aria-hidden="true"></div>

  <div class="gal-page">
    <header class="gal-head">
      <h1>灵感集市</h1>
      <nav class="gal-links">
        <a class="btn btn-text" href="index.html">去做一张 ›</a>
        <a class="btn btn-text" href="https://github.com/FANG050829/Hanabi" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </header>
    <p class="gal-sub">精选的会动的贺卡，点开即播；看中了哪张，回编辑器改上你的名字就能寄出。</p>
    <main class="gal-grid" id="galGrid" aria-label="精选贺卡列表"></main>
    <footer class="g-foot">
      想被收录？在编辑器里做好你的卡、生成链接，把 <code>#</code> 后面那串代码（<code>c1.</code> 开头）
      加进 <code>js/gallery.js</code>，提个 PR 就行——本页零后端，这个文件就是全部数据。<br>
      请勿收录带音乐、照片、密语等私人内容的卡；官方会不定期挑选补充。
    </footer>
  </div>

  <script src="js/config.js"></script>
  <script src="js/effects.js"></script>
  <script src="js/themes.js"></script>
  <script src="js/gallery.js"></script>
  <script>
    (function () {
      'use strict';
      var C = window.Hanabi.Config;
      var TH = window.Hanabi.Themes;
      var grid = document.getElementById('galGrid');
      var engines = [];

      (window.HANABI_GALLERY || []).forEach(function (item) {
        var cfg = C.fromHash('#' + item.code);
        var theme = TH.get(cfg.theme);
        var fortune = C.fortuneOf(item.code);
        var oc = C.OCCASIONS[cfg.occasion];

        var card = document.createElement('a');
        card.className = 'g-card';
        card.href = C.buildCardURLCode(item.code);
        var sw = document.createElement('i');
        sw.className = 'g-sw';
        sw.style.background =
          'radial-gradient(120% 120% at 30% 20%,' + theme.swatch[0] + ' 0%,transparent 55%),' + theme.swatch[1];
        var ocChip = document.createElement('span');
        ocChip.className = 'g-oc';
        ocChip.textContent = oc ? oc.label : '贺卡';
        sw.appendChild(ocChip);
        var canvas = document.createElement('canvas');
        sw.appendChild(canvas);

        var name = document.createElement('span');
        name.className = 'g-name';
        name.textContent = item.name || cfg.title;
        var desc = document.createElement('span');
        desc.className = 'g-desc';
        desc.textContent = item.desc || cfg.title;
        var meta = document.createElement('span');
        meta.className = 'g-meta';
        meta.textContent = fortune.no + ' · ' + fortune.text;

        card.appendChild(sw);
        card.appendChild(name);
        card.appendChild(desc);
        card.appendChild(meta);
        grid.appendChild(card);

        engines.push({
          card: card,
          canvas: canvas,
          theme: cfg.theme,
          effect: cfg.effect,
          live: null
        });
      });

      /* 静态时是一帧预演，悬停原地变实况（与编辑器灵感条同一套做法） */
      function mount(e, live) {
        if (e.live) { e.live.stop(); e.live = null; }
        e.live = window.Hanabi.Effects.mount(e.canvas, e.effect, {
          palette: TH.get(e.theme).palette,
          light: TH.get(e.theme).light === true,
          density: 0.9,
          text: '',
          reduced: !live
        });
      }
      engines.forEach(function (e) {
        mount(e, false);
        e.card.addEventListener('pointerenter', function () { mount(e, true); });
        e.card.addEventListener('pointerleave', function () { mount(e, false); });
      });
    })();
  </script>
</body>
</html>

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#f8f7f3">
  <meta name="description" content="花火贺卡：为想念的人，做一张清爽的小贺卡。纯前端、无后端，链接即贺卡。">
  <meta property="og:title" content="花火贺卡 · 为想念的人做一张清爽的小贺卡">
  <meta property="og:description" content="信封开启、标题逐字亮起、祝福缓缓浮现——照片、语音、手写签名都能放进卡里。纯前端 · 无后端 · 零依赖，链接即贺卡。">
  <meta property="og:image" content="https://hanabi-sigma.vercel.app/assets/share.jpg">
  <meta property="og:url" content="https://hanabi-sigma.vercel.app/">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="花火贺卡 · 为想念的人做一张清爽的小贺卡">
  <meta name="twitter:image" content="https://hanabi-sigma.vercel.app/assets/share.jpg">
  <title>花火贺卡 · 制作你的祝福</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='18' fill='%23d8b46a'/%3E%3Ctext x='50' y='70' font-size='58' text-anchor='middle' fill='%23191408' font-family='serif' font-weight='700'%3E%E8%8A%B1%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="editor-page">
  <!-- 背景层：纸白底 + 极淡噪点 -->
  <div class="bg" aria-hidden="true"></div>
  <div class="noise" aria-hidden="true"></div>

  <!-- 左侧竖排字标（宽屏显示） -->
  <aside class="rail" aria-hidden="true">
    <span class="rail-brand">花火贺卡</span>
    <span class="rail-meta">HANABI — EST. 2026</span>
  </aside>

  <div class="page">
    <header class="site-head">
      <div class="brand">
        <div class="brand-row">
          <span class="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 12 L12 3.5 M12 12 L18.2 6.8 M12 12 L20.5 12 M12 12 L18.2 17.2 M12 12 L12 20.5 M12 12 L5.8 17.2 M12 12 L3.5 12 M12 12 L5.8 6.8"
                stroke="currentColor" stroke-width="1.7" stroke-linecap="round" pathLength="100"/>
              <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
            </svg>
          </span>
          <h1>花火贺卡</h1>
        </div>
        <p>为想念的人，做一张清爽的小贺卡</p>
      </div>
      <nav class="head-actions">
        <button class="btn btn-text" id="clearBtn" type="button" title="清空所有内容，从头开始">清空重填</button>
        <button class="btn btn-text" id="luckyBtn" type="button" title="随机换一套场景与样式">来点手气</button>
        <a class="btn btn-text" href="gallery.html" title="看看别人做的卡">灵感集市</a>
        <a class="btn btn-text" href="https://github.com/FANG050829/Hanabi" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </header>

    <main class="editor-main">
      <!-- 导航栏：每个页签一个功能 -->
      <nav class="tabs" id="tabs" role="tablist" aria-label="制作步骤">
        <button class="tab p-active" data-tab="tpl" role="tab" aria-selected="true"><i class="tab-no">01</i>灵感</button>
        <button class="tab" data-tab="write" role="tab" aria-selected="false"><i class="tab-no">02</i>内容</button>
        <button class="tab" data-tab="style" role="tab" aria-selected="false"><i class="tab-no">03</i>样式</button>
        <button class="tab" data-tab="letter" role="tab" aria-selected="false"><i class="tab-no">04</i>信笺</button>
        <button class="tab" data-tab="send" role="tab" aria-selected="false"><i class="tab-no">05</i>寄出</button>
      </nav>

      <div class="editor-cols">
        <div class="tab-panes">
          <!-- 01 灵感：一键套用成品 -->
          <section class="pane p-active" data-pane="tpl" aria-label="灵感模板">
            <div class="pane-head">
              <h3>灵感样式</h3>
              <p>十二套成品一键套用，套用后到「内容」「样式」页微调</p>
            </div>
            <div class="tpl-grid" id="templateStrip"></div>
          </section>

          <!-- 02 内容：写给谁、写什么 -->
          <section class="pane" data-pane="write" aria-label="内容编辑">
            <div class="pane-head">
              <h3>内容</h3>
              <p>祝福语的每一个字，都替你送达到位</p>
            </div>
            <div class="field">
              <label for="fTo">送谁</label>
              <input type="text" id="fTo" maxlength="16" placeholder="亲爱的朋友" autocomplete="off">
            </div>
            <div class="field">
              <label for="fTitle">卡面标题</label>
              <input type="text" id="fTitle" maxlength="24" placeholder="生日快乐" autocomplete="off">
            </div>
            <div class="field">
              <label for="fMessage">想说的话 <span class="count" id="msgCount">0/500</span></label>
              <textarea id="fMessage" maxlength="500" rows="4" placeholder="写下你的祝福，支持换行"></textarea>
            </div>
            <div class="msg-tools">
              <button class="btn btn-text btn-sm" id="blessBtn" type="button" title="从本地灵感库组合一句祝福">帮你起两句</button>
              <button class="btn btn-text btn-sm" id="poemBtn" type="button" title="藏头诗：四句藏一个现成的吉祥话">藏头诗</button>
              <button class="btn btn-text btn-sm" id="pageBreakBtn" type="button" title="在光标处插入分页符，收卡人轻触翻页">插入分页</button>
              <span class="tip-inline">单独一行「---」= 翻页</span>
            </div>
            <div class="chip-group" id="poemRow" role="group" aria-label="选一句藏头诗" hidden></div>
            <!-- 引用式回礼：从「回 TA 一张」进来时，把原卡标题带回来当引言 -->
            <div class="quote-bar" id="quoteBar" hidden>
              <span class="quote-text" id="quoteText"></span>
              <span class="quote-actions">
                <button class="btn btn-text btn-sm" id="quoteApply" type="button" title="把原卡标题写进祝福开头，作为回礼的引言">引用进正文</button>
                <button class="btn btn-text btn-sm" id="quoteDrop" type="button" title="不再显示这条引用">不用了</button>
              </span>
            </div>
            <div class="field">
              <label for="fFrom">署名</label>
              <input type="text" id="fFrom" maxlength="16" placeholder="惦记你的人" autocomplete="off">
            </div>

            <div class="sub-label">照片 <span class="sub-tip">可选，最多 6 张，轻触缩略图移除</span></div>
            <div class="music-block">
              <input type="file" id="photoFile" accept="image/*" multiple hidden>
              <button class="btn btn-ghost btn-sm" id="photoUp" type="button">添加照片</button>
              <button class="btn btn-ghost btn-sm" id="photoTint" type="button" hidden title="从第一张照片提取颜色，套给强调色与背景色">照片取色</button>
              <button class="btn btn-ghost btn-sm" id="photoDel" type="button" hidden>清空</button>
              <span class="music-meta" id="photoMeta">不放照片，纯净文字</span>
            </div>
            <div class="photo-strip" id="photoStrip" hidden></div>
            <div class="switch-list photo-opts" id="photoOpts" hidden>
              <label class="sw-row"><span class="sw-text">照片刮刮乐 <span class="sw-tip">拍立得先盖银膜，刮开才见照片</span></span><input type="checkbox" id="swPhotoScratch"><span class="slider"></span></label>
              <label class="sw-row"><span class="sw-text">双图对比 <span class="sw-tip">前两张照片做成左右擦开的前后对比</span></span><input type="checkbox" id="swPhotoCompare"><span class="slider"></span></label>
            </div>
            <div class="photo-fx-row" id="photoFxRow" hidden>
              <span class="photo-fx-label">照片滤镜</span>
              <div class="chip-group" id="photoFxGroup" role="radiogroup" aria-label="照片滤镜"></div>
            </div>

            <div class="sub-label">语音祝福 <span class="sub-tip">可选，录一段想说的话，点开贺卡即播</span></div>
            <div class="music-block">
              <button class="btn btn-ghost btn-sm btn-rec" id="recBtn" type="button">按下录音</button>
              <button class="btn btn-ghost btn-sm" id="voicePrev" type="button" hidden>试听</button>
              <button class="btn btn-ghost btn-sm" id="voiceDel" type="button" hidden>移除</button>
              <span class="rec-time" id="recTime"></span>
              <span class="music-meta" id="voiceMeta">不录则无声；最长 60 秒</span>
            </div>

            <div class="sub-label">手写署名 <span class="sub-tip">可选，收卡人会看到笔迹一笔一划写出来</span></div>
            <div class="signpad" id="signpad">
              <canvas id="signPadCanvas" aria-label="手写署名手写板"></canvas>
              <span class="signpad-hint">在这里写下你的名字</span>
            </div>
            <div class="signpad-tools">
              <button class="btn btn-ghost btn-sm" id="signClear" type="button">重写</button>
              <span class="music-meta" id="signMeta">不写则用文字署名</span>
            </div>

            <div class="sub-label">时节 <span class="sub-tip">自动带入应景文案，改过的不会被动</span></div>
            <div class="chip-group" id="occasionGroup" role="radiogroup" aria-label="场景"></div>
          </section>

          <!-- 03 样式：主题、粒子、字体、颜色、彩蛋 -->
          <section class="pane" data-pane="style" aria-label="样式设置">
            <div class="pane-head">
              <h3>样式</h3>
              <p>主题一眼可辨，细节全部可调</p>
            </div>
            <div class="sub-label">版式 <span class="sub-tip">电脑横屏版式在手机上打开会自动变回竖屏</span></div>
            <div class="chip-group" id="layoutGroup" role="radiogroup" aria-label="版式"></div>
            <div class="sub-label">主题</div>
            <div class="theme-group" id="themeGroup" role="radiogroup" aria-label="主题"></div>
            <div class="sub-label">粒子效果</div>
            <div class="chip-group" id="effectGroup" role="radiogroup" aria-label="粒子效果"></div>
            <div class="sub-label">粒子密度</div>
            <div class="slider-row">
              <input type="range" id="fDensity" min="20" max="200" step="10" value="100" aria-label="粒子密度">
              <span class="slider-val" id="densityVal">1.0×</span>
            </div>
            <div class="sub-label">卡面字体</div>
            <div class="chip-group" id="fontGroup" role="radiogroup" aria-label="字体"></div>
            <div class="sub-label">强调色 <span class="sub-tip">点睛装饰的颜色，选"自动"跟随主题</span></div>
            <div class="swatch-row" id="accentRow">
              <input type="color" id="accentCustom" class="sw-custom" value="#5f7d72" title="自定义颜色">
            </div>
            <div class="sub-label">背景色 <span class="sub-tip">贺卡底色，自动生成深浅层次</span></div>
            <div class="swatch-row" id="bgRow">
              <input type="color" id="bgCustom" class="sw-custom" value="#f8f7f3" title="自定义颜色">
            </div>
            <div class="sub-label rule">彩蛋效果 <span class="sub-tip">收卡人打开时触发，全部可关闭</span></div>
            <div class="chip-group" id="prankGroup" role="radiogroup" aria-label="彩蛋效果"></div>
            <div class="sub-label rule">开场方式 <span class="sub-tip">把"打开这张卡"变成一个动作</span></div>
            <div class="chip-group" id="openingGroup" role="radiogroup" aria-label="开场方式"></div>
            <div class="sub-label">收尾互动 <span class="sub-tip">结尾让 TA 摇一下的那件小物</span></div>
            <div class="chip-group" id="oracleGroup" role="radiogroup" aria-label="收尾互动"></div>
            <div class="sub-label rule">细节开关</div>
            <div class="switch-list" id="fxSwitchList">
              <label class="sw-row"><span class="sw-text">触点粒子拖尾</span><input type="checkbox" id="swTrail"><span class="slider"></span></label>
              <label class="sw-row"><span class="sw-text">标题流光烫金</span><input type="checkbox" id="swShine"><span class="slider"></span></label>
              <label class="sw-row"><span class="sw-text">简笔涂鸦 <span class="sw-tip">标题上方一笔笔画出来</span></span><input type="checkbox" id="swDoodle"><span class="slider"></span></label>
              <label class="sw-row"><span class="sw-text">随音乐律动 <span class="sw-tip">有音乐时底部频谱条</span></span><input type="checkbox" id="swSpectrum"><span class="slider"></span></label>
              <label class="sw-row"><span class="sw-text">摇一摇彩带 <span class="sw-tip">收卡人摇手机触发，会请求传感器权限</span></span><input type="checkbox" id="swShake"><span class="slider"></span></label>
            </div>
            <div class="sub-label rule">背景音乐 <span class="sub-tip">可选，用你自己的歌；页面本身无声</span></div>
            <div class="music-block">
              <input type="file" id="musicFile" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac" hidden>
              <button class="btn btn-ghost btn-sm" id="musicUp" type="button">上传音乐</button>
              <button class="btn btn-ghost btn-sm" id="musicPrev" type="button" hidden>试听</button>
              <button class="btn btn-ghost btn-sm" id="musicDel" type="button" hidden>移除</button>
              <span class="music-meta" id="musicMeta">不选则无声开场</span>
            </div>
            <p class="tip" id="musicTip" hidden></p>
          </section>

          <!-- 04 信笺：上传自己的 HTML -->
          <section class="pane" data-pane="letter" aria-label="自定义信笺">
            <div class="pane-head">
              <h3>信笺</h3>
              <p>用你自己的网页当贺卡，占位符自动替换</p>
            </div>
            <div class="music-block">
              <input type="file" id="customFile" accept=".html,.htm,text/html" hidden>
              <button class="btn btn-ghost btn-sm" id="customUp" type="button">上传 HTML 信笺</button>
              <button class="btn btn-ghost btn-sm" id="customPrev" type="button" hidden>开新窗预览</button>
              <button class="btn btn-ghost btn-sm" id="customDel" type="button" hidden>移除</button>
              <span class="music-meta" id="customMeta">未上传 · 使用内置贺卡版式</span>
            </div>
            <p class="tip" id="customTipText">
              信笺里写 <b>{{收件人}}</b> <b>{{标题}}</b> <b>{{祝福语}}</b> <b>{{署名}}</b>，寄出时自动替换成「内容」页填写的文字；不写占位符则原样寄出。预览窗即时呈现你的信笺。
            </p>
            <p class="tip" id="customLinkTip" hidden>
              这份信笺超过了链接的承载上限（260KB），「贺卡链接」暂不可用；请到「寄出」页用「贺卡文件」或「祝福邮件」，内容一分不少。
            </p>

            <!-- 占位符示意：没上传信笺时，这页也有东西可看、可对照 -->
            <div class="letter-demo" aria-hidden="true">
              <span class="ld-tag">占位符 · 寄出时自动替换</span>
              <div class="ld-paper">
                <span class="ld-token">{{收件人}}</span>
                <span class="ld-title">{{标题}}</span>
                <span class="ld-token">{{祝福语}}</span>
                <span class="ld-lines"><i></i><i></i><i></i></span>
                <span class="ld-token">{{署名}}</span>
              </div>
              <span class="ld-note">在你自己的网页里写这几个标记，其余样式原样保留</span>
            </div>
          </section>

          <!-- 05 寄出：七种方式 -->
          <section class="pane" data-pane="send" aria-label="寄出">
            <div class="pane-head">
              <h3>寄出</h3>
              <p>挑一种方式送给 TA</p>
            </div>

            <div class="sub-label">寄出保护 <span class="sub-tip">可选：给这张卡加一道锁或一个开启时间</span></div>
            <div class="field">
              <label for="fPass">密语解锁 <span class="count" id="passState">未设置</span></label>
              <input type="text" id="fPass" maxlength="32" placeholder="留空不加密；设了密语，对方要答对才能打开" autocomplete="new-password">
            </div>
            <div class="field">
              <label for="fUnlock">定时开启 <span class="count" id="unlockState">不限时</span></label>
              <input type="datetime-local" id="fUnlock">
            </div>
            <div class="sub-label">开启门槛 <span class="sub-tip">正式内容前加一道轻交互，跟密语、定时可叠加</span></div>
            <div class="chip-group" id="gateGroup" role="radiogroup" aria-label="开启门槛"></div>
            <!-- 描红解锁的录制板：写下 TA 的名字，收卡人照着描 -->
            <div class="trace-rec" id="traceRec" hidden>
              <div class="signpad" id="tracepad">
                <canvas id="tracePadCanvas" aria-label="写下 TA 的名字，收卡人将照着描红"></canvas>
                <span class="signpad-hint" id="traceHint">在这里写下 TA 的名字</span>
              </div>
              <div class="signpad-tools">
                <button class="btn btn-ghost btn-sm" id="traceClear" type="button">重写</button>
                <span class="music-meta" id="traceMeta">收卡人要照着这笔迹描出来才能开门</span>
              </div>
            </div>
            <p class="tip" id="guardTip">密语只在双方浏览器里加解密，不上传服务器；设了定时，到点前对方只看到倒计时。</p>
            <div class="send-grid">
              <div class="send-item">
                <div class="send-name">贺卡链接</div>
                <div class="send-desc">生成一条网址，微信/QQ 点开即播</div>
                <button class="btn btn-primary btn-sm" id="genBtn" type="button">生成链接</button>
              </div>
              <div class="send-item">
                <div class="send-name">贺卡文件</div>
                <div class="send-desc">独立 .html，自带音乐与信笺，离线可播</div>
                <button class="btn btn-ghost btn-sm" id="exportBtn" type="button">导出文件</button>
              </div>
              <div class="send-item">
                <div class="send-name">祝福邮件</div>
                <div class="send-desc">排好版的网页邮件，复制后粘贴进邮箱正文</div>
                <button class="btn btn-ghost btn-sm" id="mailCopyBtn" type="button">复制邮件</button>
              </div>
              <div class="send-item">
                <div class="send-name">邮件应用</div>
                <div class="send-desc">填 TA 的邮箱，唤起你自己的邮件应用</div>
                <input type="text" id="mailTo" placeholder="TA 的邮箱（可留空）" autocomplete="off">
                <button class="btn btn-ghost btn-sm" id="mailBtn" type="button">写邮件</button>
              </div>
              <div class="send-item">
                <div class="send-name">短信</div>
                <div class="send-desc">填 TA 的手机号，唤起短信应用（链接较长时慎用）</div>
                <input type="text" id="smsTo" placeholder="TA 的手机号（可留空）" autocomplete="off" inputmode="tel">
                <button class="btn btn-ghost btn-sm" id="smsBtn" type="button">写短信</button>
              </div>
              <div class="send-item">
                <div class="send-name">实体贺卡</div>
                <div class="send-desc">排好版的对折卡面，打印机打出来寄给 TA</div>
                <button class="btn btn-ghost btn-sm" id="printBtn" type="button">打印卡面</button>
              </div>
              <div class="send-item">
                <div class="send-name">分享长图</div>
                <div class="send-desc">卡面、祝福与二维码合成一张图，发朋友圈/群聊</div>
                <button class="btn btn-ghost btn-sm" id="shareBtn" type="button">生成长图</button>
              </div>
            </div>

            <div class="link-box" id="linkBox" hidden>
              <input type="text" id="linkInput" readonly aria-label="贺卡链接">
              <button class="btn btn-ghost" id="copyBtn" type="button">复制</button>
            </div>
            <p class="fortune-link" id="fortunePrev" hidden></p>
            <p class="tip" id="stripTip" hidden></p>
            <p class="tip" id="fileTip" hidden>
              当前是本地文件预览：file:// 链接无法分享给别人，先按 README 部署到 Vercel，再复制链接发给 TA。
            </p>
            <p class="tip">
              <button class="btn btn-text btn-sm" id="icsBtn" type="button">下载发送提醒 (.ics)</button>
              明天这个时间，提醒你把链接寄出去。
            </p>

            <div class="sub-label mail-preview-label">网页祝福邮件 · 预览</div>
            <iframe id="mailPreview" title="祝福邮件预览" src="about:blank"></iframe>
          </section>
        </div>

        <!-- 右：手机壳实时预览（常驻） -->
        <aside class="preview-col" id="previewCol" aria-label="实时预览">
          <div class="preview-bar">
            <button class="btn btn-ghost btn-sm" id="replayPrevBtn" type="button">↻ 重播</button>
            <button class="btn btn-ghost btn-sm" id="popOutBtn" type="button">新窗打开</button>
            <span class="preview-cap-inline" id="previewCap">375 × 740 · 即时同步</span>
          </div>
          <div class="phone" id="phone">
            <div class="phone-notch" aria-hidden="true"></div>
            <iframe id="preview" title="贺卡实时预览" src="about:blank"></iframe>
          </div>
          <p class="preview-cap">预览与实际效果一致 · 彩蛋会在预览里同步触发</p>
        </aside>
      </div>
    </main>

    <footer class="site-foot">
      <span>纯前端 · 无后端 · 配置保存在链接本身</span>
      <span class="foot-dot">·</span>
      <span>MIT License</span>
    </footer>
  </div>

  <script src="js/config.js"></script>
  <script src="js/effects.js"></script>
  <script src="js/themes.js"></script>
  <script src="js/qr.js"></script>
  <script src="js/editor.js"></script>

  <!-- 实体贺卡打印排面：只在打印时显示 -->
  <div class="print-sheet" id="printSheet" aria-hidden="true"></div>
</body>
</html>

MIT License

Copyright (c) 2026 FANG050829

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

<div align="center">

# ✦ 花火贺卡 Hanabi

**为想念的人，做一张清爽的小贺卡。**

[在线体验](https://hanabi-sigma.vercel.app/) · [灵感集市](https://hanabi-sigma.vercel.app/gallery.html) · [问题反馈](https://github.com/FANG050829/Hanabi_card/issues)

| 制作 | 播放 |
| --- | --- |
| <img src="assets/preview-editor.jpg" alt="编辑器：版式、主题与电脑横屏预览" width="480" /> | <img src="assets/preview-card.jpg" alt="贺卡播放：夜空屏风版式，萤火虫与签语" width="480" /> |

纯前端 · 无后端 · 零依赖 —— 整张贺卡的配置被编码进链接本身，
**链接即贺卡**：不存储任何数据，谁打开链接，谁的浏览器里就地播放。

</div>

---

选一个灵感样式，写上名字与祝福，寄出一条链接——对方点开，就是一场小演出：
信封开启，标题逐字亮起，祝福缓缓浮现，然后是 TA 的一张照片、一段声音、
一笔一划写出来的签名，和一句只属于这张卡的签语。
手机上是竖屏小演出，电脑上是铺满整屏的横屏版式——同一张卡，两个舞台。

## 收卡人看到什么

- **开场**：信封（通用场景）或礼盒（生日·圣诞）浮在纸上，也可换成
  刮刮卡（亲手刮开祝福）、拂晓雾（指尖拂开晨雾）或许愿天灯（写一句心愿放上
  天，灯升起来贺卡才开始，心愿只留在收卡人浏览器里）；
  设了门槛的卡——滑到最右、照着笔迹描出 TA 的名字、把照片拼回完整——
  先过门才见信封——
  开启的那一次点按同时解锁声音，**有语音先闻其声，结束后音乐才起**
- **内容**：标题逐字弹出（可选简笔涂鸦先一笔一画画出）、题下细线描画、
  祝福语打字机浮现；祝福里单独一行 `---` 即分页，读完轻触翻页
- **心意**：拍立得照片（最多 6 张，轻触换下一张、长按放大；可切换老照片 /
  黑白滤镜、给照片盖上刮刮乐涂层，或把前两张做成左右擦开的前后对比）、
  手写签名（笔迹一笔一划重现后盖青瓷印）、蛋糕蜡烛（生日专属：
  **对着麦克风吹一口气**就能吹灭，点按照样管用，吹灭冒烟、画面变亮）
- **互动**：签筒求签或拆盲盒——轻摇两下，签滑出 / 盒盖弹开，
  落定即揭晓这张卡的签语；任意时刻轻触夜空，赠出一颗心
- **点缀**：十七种粒子效果铺满全程——烟花（纸白底上是水彩晕染质感）、彩带、
  星空、飘雪、樱花、流星雨、天灯、萤火虫、极光、泡泡，以及为宽屏而生的
  文字烟花（把标题炸成星火再聚成字）、星轨、深海、蒲公英、雨窗、数字雨，
  还有一架载着祝福的纸飞机拖着虚线航迹缓缓掠过；
  手指划过卡面，拖出一串主题色微光
- **大屏**：电脑横屏版式「横卷」「屏风」把左右两栏铺满整屏——
  竖排的题字与印落在左，正文与互动在右；手机上打开自动回退竖屏，无需两份链接
- **收尾**：帖号签语浮现（每条链接确定性对应一句签语，同链接永远同签）、
  「回 TA 一张」把样式镜像带去编辑器，原卡标题化作引言跟着回去，来往就成了一条线
- **保密与准时**：设了密语的卡先出解锁框，答对才播；定了时间的卡到点前
  只见倒计时门，到点自动揭开并放一朵烟花

## 你能定制什么

- **内容**：收件人、标题、祝福语（500 字，可分页）、署名、
  **最多 6 张照片**（超链接限额自动逐档压缩，「照片取色」一键把首图的主色
  套给强调色与背景色；还能加老照片 / 黑白滤镜、刮刮乐涂层、双图对比）、
  **现场录制的语音**（≤60 秒）、手写板签名；
  文案没灵感？「帮你起两句」离线组合，或六首「藏头诗」一键填入
- **版式**：手机竖屏（经典单列）/ 横卷（左封面右正文）/ 屏风（竖排题字），
  主题、粒子、字体全部照常搭配
- **样式**：九套主题（纸白四套：素笺 / 雾青 / 樱贝 / 暮沙；
  夜帖两套：夜空 / 墨夜；再加霓虹灯牌、车票、报纸特刊三套带专属排面的主题）
  × 十七种粒子 × 三种卡面字体 × 粒子密度，强调色与背景色可自定；
  「标题流光」让一道金光周期性扫过标题
- **仪式**：开场方式（信封 / 刮刮卡 / 拂晓雾 / 许愿天灯）× 收尾互动（求签筒 / 拆盲盒）
  × 开启门槛（滑动解锁 / 描红解锁 / 照片拼图），可两两叠加（先定时、再过门、后密语）；
  描红门槛在「寄出」页写下 TA 的名字，收卡人照着笔迹描出来才开门；
  照片拼图把 TA 的照片打乱，拼回完整才放行
- **寄出保护**：填了密语，链接里的配置整体 AES-GCM 加密（密语只留在
  编辑器内存，绝不写进草稿与链接明文），收卡人答对才播；
  选了开启时间，到点前对方只看得到倒计时门
- **彩蛋**：屏幕震动 / 弹窗雨 / 跑路红包 / 祝福弹幕 / 电子木鱼（功德 +1）/
  锦鲤游屏 / 金粉喷雾 / 屏幕碎裂 / 表情包雨，全部有界可关
- **细节开关**：触点粒子拖尾、标题流光、简笔涂鸦、随音乐律动（频谱条）、
  摇一摇彩带（会请求传感器权限，默认关）——逐项可开可关
- **信笺**：上传你自己的 HTML 当贺卡，`{{收件人}}` `{{标题}}` `{{祝福语}}`
  `{{署名}}` 占位符寄出时自动替换，收卡人在沙盒 iframe 里看到的就是你写的页面

## 七种寄出方式

| 通道 | 适合 | 备注 |
| --- | --- | --- |
| 贺卡链接 | 微信 / QQ 点开即播 | 配置编码进链接，超过承载上限的部分自动降级并提示 |
| 贺卡文件 | 独立 .html，离线双击即播 | 完整携带大音乐 / 大信笺，不依赖网络 |
| 祝福邮件 | 排好版的网页邮件 | 复制后粘贴进 Gmail / QQ 邮箱正文即成 |
| 邮件应用 | 填邮箱唤起 mailto | 纯文本祝福 + 贺卡链接 |
| 短信 | 唤起系统短信 | 链接较长时慎用 |
| 实体贺卡 | 打印对折卡面 | 封面 + 内页两张排面；链接够短时封面自带二维码，扫了直达贺卡 |
| 分享长图 | 朋友圈 / 聊天图片 | 卡面祝福 + 首张照片 + 二维码合成一张竖图下载 |

另有「下载发送提醒 (.ics)」：明天这个时间，提醒你把链接寄出去。

## 快速开始

**在线使用（推荐）**：打开 [hanabi-sigma.vercel.app](https://hanabi-sigma.vercel.app/) 即可制作。

**本地运行**：克隆仓库后双击 `index.html`。
注意 `file://` 下生成的链接只有你自己能打开，分享请先部署。

**部署到 Vercel（零配置）**：仓库推到 GitHub 后，在
[vercel.com/new](https://vercel.com/new) 导入——框架选 Other，
构建指令 / 输出目录 / 安装命令全部留空，环境变量不加，Deploy 即可。
也可以 CLI：`npm i -g vercel && vercel --prod`。

## 核心机制

配置共 33 个字段：
`{ to, title, message, from, occasion, layout, theme, effect, font, opening, gate, oracle, density, accent, bg, shine, doodle, spectrum, trail, photoFx, photoScratch, photoCompare, shake, prank, music, voice, photo, photos, sign, trace, custom, unlockAt, replyTitle }`。
其中 `layout` 是版式（portrait / scroll / folding），`opening` / `gate` / `oracle`
是开场、门槛与收尾互动，`photoFx` / `photoScratch` / `photoCompare` 是照片玩法，
`shake` 到 `trail` 是细节开关，布尔值只有 `'on' / 'off'`；
音乐 / 语音为 `data:audio`，照片为压缩后的 `data:image`（`photos` 是最多
6 张的数组，`photo` 保留为首张以兼容旧链接），签名与描红笔迹为量化的手写坐标，
`unlockAt` 是开启时刻（epoch 毫秒），`replyTitle` 供「回 TA 一张」生成引言
——全部由编辑器在本地生成。编辑器只把
**与默认值不同的字段** `JSON → UTF-8 → base64url` 后拼到 `card.html#<code>`
（`c1.` 前缀，约省一半长度），播放端 `sanitize` 先补默认值再覆盖，
解析 `location.hash` 还原配置，坏链接一律回落到默认演示。设了密语时这一段换成
`k1.<salt>.<iv>.<密文>`（AES-GCM-256，密钥由密语经 PBKDF2 派生），
没有密语谁都打不开。

任何一项媒体超过链接承载上限时，生成链接会自动去掉该项并提示改走「贺卡文件」；
导出的贺卡文件内嵌全部样式与媒体，离线完整可播。
旧链接（全量 JSON 无前缀、或没有新字段）照样可播：前者按原格式解析，
后者由白名单校验自动回落默认值。

全程无网络请求、无 Cookie、无后端——**隐私天然安全**。
帖号（NO.xxxx）与签语由链接字符串确定性推导，同一链接永远同号同签。

## 项目结构

```
Hanabi/
├── index.html      # 编辑器：灵感样式、内容、样式、信笺、寄出
├── card.html       # 播放器：从 URL 的 #hash 解析配置并播放
├── gallery.html    # 灵感集市：精选贺卡墙，点开即播（数据在 js/gallery.js）
├── assets/         # README 配图
├── css/style.css   # 主题变量 +「纸白」视觉（留白 / 细线 / 纸纹）+ 电脑横屏版式
└── js/
    ├── config.js   # 默认值 / 版式·开场·门槛·收尾互动注册表 / 场景预设 / 藏头诗 / 签语库 / 校验 / base64url / 密语加解密
    ├── effects.js  # Canvas 粒子引擎（精灵辉光 + 触点拖尾）+ 十七种效果注册表
    ├── themes.js   # 主题注册表（主题 = 一组 CSS 变量 + 粒子配色，共九套）
    ├── qr.js       # 二维码库（qrcode-generator，MIT）——打印封面与分享长图用
    ├── editor.js   # 编辑器逻辑（多照片压缩取色 / 录音 / 手写板 / 描红录制 / 版式预览壳切换 / 导出）
    ├── gallery.js  # 灵感集市数据：收录新作品 = 提 PR 往列表里加一条
    └── player.js   # 播放编排（门槛三式/密语/倒计时 → 开场四式 → 内容分页 → 照片玩法 → 吹蜡烛 → 求签/盲盒 → 签名 → 签语 → 彩蛋）
```

## 参与贡献

**新增一种粒子效果**——在 `js/effects.js` 末尾注册即可，编辑器自动出现选项：

```js
/* 示例——萤火虫 */
registerEffect('fireflies', {
  label: '萤火虫',          // 编辑器里显示的中文名
  desc: '仲夏夜之光',        // 一句话描述（悬停提示）
  init: function (ctx, w, h, opts) {
    var colors = opts.palette;              // 当前主题的粒子配色
    var bugs = [];
    for (var i = 0; i < 40; i++) {
      bugs.push({ x: Math.random() * w, y: Math.random() * h, ph: Math.random() * 6.28 });
    }
    return {
      tick: function (c, dt, time) {        // dt：秒；time：自启动起的秒数
        c.globalCompositeOperation = 'lighter';
        for (var i = 0; i < bugs.length; i++) {
          var b = bugs[i];
          b.x += Math.sin(time * 0.7 + b.ph) * 22 * dt;
          b.y += Math.cos(time * 0.5 + b.ph) * 16 * dt;
          var glow = 0.5 + 0.5 * Math.sin(time * 2 + b.ph * 3);
          c.globalAlpha = glow;
          c.fillStyle = colors[i % colors.length];
          c.shadowColor = c.fillStyle; c.shadowBlur = 12;
          c.beginPath(); c.arc(b.x, b.y, 2, 0, 6.283); c.fill();
        }
        c.globalAlpha = 1; c.shadowBlur = 0;
        c.globalCompositeOperation = 'source-over';
      }
    };
  }
});
```

再把效果名加进 `js/config.js` 的兜底白名单：

```js
var FALLBACK_EFFECTS = ['fireworks', 'confetti', 'starfield', 'snow', 'petals', 'meteor', 'lantern', 'fireflies', 'aurora', 'bubbles', 'textfireworks', 'startrail', 'ocean', 'dandelion', 'rainglass', 'matrix', 'paperplane'];
```

完成。约定与建议：

- 画布已按 devicePixelRatio 缩放，坐标一律按 CSS 像素写；
- 动画只用 Canvas / `transform` / `opacity`，不触发布局属性；
- 粒子数量按屏幕面积伸缩（参考现有效果的 `w * h / N` 写法），手机端上限约 200；
- 辉光优先用预渲染精灵（见 `glowSprite`），比逐帧 `shadowBlur` 便宜一个量级；
- `opts.reduced === true` 时引擎只渲染一帧静态画面（尊重系统动效偏好）；
- 想用卡面标题？`opts.text` 里拿着它（参考「文字烟花」的写法）；
- 提 PR 前请用手机宽度（≤ 430px）和电脑宽屏各自测一遍流畅度。

**新增主题**：在 `js/themes.js` 的 `DEFS` 里加一组 CSS 变量与 `palette`
（浅色主题标 `light: true`，深色标 `false`，粒子引擎自动切换绘制方式；
需要专属排面就在 `css/style.css` 里按 `[data-theme="名字"]` 追加）。
**新增版式**：`js/config.js` 的 `LAYOUTS` 注册一项，`card.html` 的
`stage-col` 结构照着「横卷 / 屏风」在宽屏媒体查询里重排。
**新增灵感样式 / 场景 / 藏头诗 / 签语 / 灵感文案**：分别在
`TEMPLATES` / `OCCASIONS` / `POEMS` / `FORTUNES` / `BLESS_BANK` 里加条目。

**收录到灵感集市**：在编辑器里做好一张卡、生成链接，把链接 `#` 后面那串
代码（`c1.` 开头）按现有格式加进 `js/gallery.js`，提个 PR 即可——
灵感集市是零后端的静态页，那个文件就是全部数据；
请勿收录带音乐、照片、密语等私人内容的卡。

## License

[MIT](./LICENSE) © 2026 FANG050829
