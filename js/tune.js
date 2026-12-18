/* ============================================================
 * 贺卡 · tune.js —— 按场景自动配乐（程序合成，零文件零版权）
 * 用 Web Audio 合成八音盒音色：生日/圣诞为公有领域旋律，
 * 其余场景为原创五声音阶短句。无任何外部音频、可离线播放。
 * 暴露 window.Hanabi.Tune = { start, stop, toggle, isPlaying, titleOf }。
 * ============================================================ */
(function () {
  'use strict';
  window.Hanabi = window.Hanabi || {};

  var ctx = null, master = null, timer = null;
  var playing = false, scene = 'universal';
  var BEAT = 0.4; // 每拍秒数

  /* 旋律：[midi 音高, 拍数]；音高 0 表示休止。
   * 生日快乐 / 铃儿响叮当属公有领域，其余为原创五声音阶。 */
  var SONGS = {
    birthday: {
      title: '生日快乐',
      notes: [[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],
              [67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
              [67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],
              [77,.75],[77,.25],[76,1],[72,1],[74,1],[72,2]]
    },
    christmas: {
      title: '铃儿响叮当',
      notes: [[76,.5],[76,.5],[76,1],[76,.5],[76,.5],[76,1],
              [76,.5],[79,.5],[72,.75],[74,.25],[76,2],
              [77,.5],[77,.5],[77,.5],[77,.5],[77,.5],[76,.5],[76,.5],[76,.25],[76,.25],
              [76,.5],[74,.5],[74,.5],[76,.5],[74,1],[79,1]]
    },
    joy: {
      title: '喜庆',
      notes: [[72,.5],[74,.5],[76,1],[79,.5],[76,.5],[74,1],
              [72,.5],[74,.5],[76,.5],[79,.5],[81,1],[79,1],
              [76,.5],[79,.5],[81,1],[79,.5],[76,.5],[74,1],
              [72,1],[74,.5],[76,.5],[72,2]]
    },
    bright: {
      title: '昂扬',
      notes: [[72,.5],[76,.5],[79,1],[84,1],[79,1],[76,1],
              [77,.5],[76,.5],[74,1],[79,2],
              [81,1],[79,1],[76,1],[74,2],
              [72,1],[76,1],[79,1],[84,2]]
    },
    warm: {
      title: '温暖',
      notes: [[67,1],[72,1],[76,1],[74,2],
              [72,1],[74,1],[76,1],[72,2],
              [69,1],[72,1],[74,.5],[72,.5],[69,1],[67,2]]
    },
    tender: {
      title: '温柔',
      notes: [[72,1],[76,1],[79,1.5],[76,.5],[74,1],
              [72,1],[74,1],[76,1],[69,2],
              [67,1],[72,1],[76,1],[74,2]]
    },
    calm: {
      title: '静好',
      notes: [[64,1],[67,1],[69,1],[67,2],
              [64,1],[62,1],[64,1],[67,2],
              [69,1],[67,1],[64,1],[62,2]]
    }
  };

  /* 场景 → 曲目 */
  var SCENE_SONG = {
    birthday: 'birthday', christmas: 'christmas',
    newyear: 'joy', newyear_eve: 'joy', newyear_day: 'joy', yuanxiao: 'joy',
    dragonboat: 'joy', children: 'joy', move: 'joy', nationalday: 'joy',
    labour: 'bright', youth: 'bright', graduation: 'bright', exam: 'bright', promotion: 'bright',
    love: 'tender', qixi: 'tender', midautumn: 'tender', valentine: 'tender',
    love520: 'tender', wedding: 'tender',
    thanks: 'warm', teacher: 'warm', mothers: 'warm', fathers: 'warm', universal: 'warm',
    womens: 'warm', thanksgiving: 'warm', chongyang: 'warm', spring: 'warm', autumn: 'warm',
    halloween: 'joy', recovery: 'calm', sorry: 'calm', comfort: 'calm',
    qingming: 'calm', winter: 'calm'
  };

  function freqOf(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function ensureCtx() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return true;
  }

  function freshMaster() {
    if (master) { try { master.disconnect(); } catch (e) {} }
    master = ctx.createGain();
    master.gain.value = 0.15;
    master.connect(ctx.destination);
  }

  /* 单音：triangle 主音 + 高八度 sine 泛音，短促衰减，近似八音盒 */
  function note(m, at, beats) {
    if (!m) return;
    var dur = beats * BEAT;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = freqOf(m);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.85, at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(0.09, dur * 0.92));
    o.connect(g); g.connect(master);
    o.start(at); o.stop(at + dur + 0.05);

    var h = ctx.createOscillator(), hg = ctx.createGain();
    h.type = 'sine';
    h.frequency.value = freqOf(m + 12);
    hg.gain.setValueAtTime(0.0001, at);
    hg.gain.exponentialRampToValueAtTime(0.16, at + 0.006);
    hg.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(0.09, dur * 0.7));
    h.connect(hg); hg.connect(master);
    h.start(at); h.stop(at + dur + 0.05);
  }

  function schedule() {
    if (!playing || !ctx || !master) return;
    var song = SONGS[SCENE_SONG[scene] || 'warm'];
    var at = ctx.currentTime + 0.08, beats = 0;
    for (var i = 0; i < song.notes.length; i++) {
      note(song.notes[i][0], at, song.notes[i][1]);
      beats += song.notes[i][1];
      at += song.notes[i][1] * BEAT;
    }
    timer = setTimeout(schedule, beats * BEAT * 1000 + 160);
  }

  function start(occasion) {
    if (playing) return;
    scene = occasion || 'universal';
    if (!ensureCtx()) return;
    freshMaster();
    playing = true;
    schedule();
  }

  function stop() {
    playing = false;
    if (timer) { clearTimeout(timer); timer = null; }
    if (ctx && master) {
      var old = master;
      try {
        old.gain.cancelScheduledValues(ctx.currentTime);
        old.gain.setValueAtTime(old.gain.value, ctx.currentTime);
        old.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.12);
      } catch (e) {}
      setTimeout(function () { try { old.disconnect(); } catch (e) {} }, 220);
      master = null;
    }
  }

  function toggle(occasion) {
    if (playing) { stop(); return false; }
    start(occasion || scene);
    return playing;
  }

  function titleOf(occasion) {
    var song = SONGS[SCENE_SONG[occasion || scene] || 'warm'];
    return song ? song.title : '';
  }

  /* 移动端/微信：首次用户手势里唤醒被挂起的 AudioContext */
  function unlock() {
    if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
  }
  document.addEventListener('pointerdown', unlock, true);
  document.addEventListener('touchstart', unlock, true);

  window.Hanabi.Tune = {
    start: start, stop: stop, toggle: toggle,
    isPlaying: function () { return playing; },
    titleOf: titleOf
  };
})();
