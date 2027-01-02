// Adapted from the Wang Lu standalone player. Each practice session owns its playback.
export function createPlayer(showAudioStatus) {
  const AURL_KEY = "wl3_audio_urls";
  let audioUrls = {};
  try {
    audioUrls = JSON.parse(localStorage.getItem(AURL_KEY) || "{}");
  } catch {}
  function setLS(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  let voices = [],
    voicesLoaded = false,
    badVoices = new Set();
  let audioEl = null,
    speakSeq = 0,
    audioSettings = {};
  let activeAudioCancel = null,
    activeSpeechCancel = null;
  function playbackIsCurrent(playId) {
    return playId === undefined || playId === null || playId === speakSeq;
  }

  function initVoices() {
    if (!("speechSynthesis" in window)) return;
    const v = speechSynthesis.getVoices();
    if (v.length) {
      voices = v;
      voicesLoaded = true;
    }
  }
  initVoices();
  if (
    "speechSynthesis" in window &&
    speechSynthesis.onvoiceschanged !== undefined
  ) {
    speechSynthesis.addEventListener("voiceschanged", initVoices);
  }

  // 语音评分：优先离线英音（Online/Natural/Neural 多为联网语音，本地/离线时可能静默失败）
  function voiceScore(v) {
    const name = v.name || "";
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    const online = /online|natural|neural|enhanced/i.test(name);
    const remote = v.localService === false;
    let s = 0;
    if (lang.indexOf("en-gb") === 0) s += 100;
    else if (lang.indexOf("en-au") === 0) s += 80;
    else if (lang.indexOf("en-us") === 0) s += 60;
    else if (lang.indexOf("en") === 0) s += 40;
    if (!online && !remote) s += 60;
    if (remote) s -= 30;
    if (badVoices.has(name)) s -= 200;
    return s;
  }

  function waitVoices(ms) {
    return new Promise((r) => {
      if (voicesLoaded || !("speechSynthesis" in window)) {
        r();
        return;
      }
      const t0 = Date.now();
      const iv = setInterval(() => {
        if (voicesLoaded || Date.now() - t0 > ms) {
          clearInterval(iv);
          r();
        }
      }, 80);
    });
  }

  // 针对 TTS 常见误读的修正：把独立单词 "a" 读成字母音 "A"(/eɪ/) 的问题，改为读弱读 "uh"(/ə/)
  const TTS_FIXES = {
    OHPEN: "open", // 原数据疑似笔误
    "give sb. A sack": "give sb. a sack",
    综合测试: "test", // 数据残留的测试词条，避免误读
  };
  function ttsText(w) {
    let t = TTS_FIXES[w] || w;
    t = t
      .replace(/\(.*?\)/g, "") // 去掉括号内容：RA(research assistant) -> RA
      .replace(/=.*$/, "") // 保留等号前拼写：archaeologist=archeologist -> archaeologist
      .replace(/\bsth\./gi, "something") // sth. -> something
      .replace(/\bsb\./gi, "somebody") // sb. -> somebody
      .replace(/,(\S)/g, ", $1") // 逗号后补空格：type,shape -> type, shape
      .replace(/\./g, ""); // 清理剩余句点
    return t.replace(/\ba\b/gi, (m) => (m === "A" ? "A" : "uh"));
  }

  function ttsPlay(text, rate, playId) {
    return new Promise((res) => {
      if (!("speechSynthesis" in window)) {
        res(false);
        return;
      }
      waitVoices(1200).then(() => {
        if (!playbackIsCurrent(playId)) {
          res(null);
          return;
        }
        const t = ttsText(text);
        const sp = rate || audioSettings.rate;
        const candidates = [...voices]
          .filter((v) => /^en/i.test(v.lang || ""))
          .sort((a, b) => voiceScore(b) - voiceScore(a))
          .slice(0, 4);
        if (!candidates.length) {
          res(false);
          return;
        }
        // 没有本地英文语音（如 Chrome 只有 Google 联网语音）时，跳过耗时的逐语音尝试，直接交给在线音频
        if (!candidates.some((v) => v.localService !== false)) {
          showAudioStatus("浏览器无可用本地英语语音，直接使用在线发音", {
            duration: 2000,
          });
          res(false);
          return;
        }
        let resolved = false,
          attemptCleanup = () => {};
        const done = (value) => {
          if (resolved) return;
          resolved = true;
          attemptCleanup();
          if (activeSpeechCancel === cancel) activeSpeechCancel = null;
          res(value);
        };
        const cancel = () => done(null);
        activeSpeechCancel = cancel;
        const speakAt = (idx) => {
          if (resolved) return;
          if (!playbackIsCurrent(playId)) {
            done(null);
            return;
          }
          while (idx < candidates.length && badVoices.has(candidates[idx].name))
            idx++;
          if (idx >= candidates.length) {
            done(false);
            return;
          }
          const v = candidates[idx];
          let attemptDone = false,
            startTimer = null,
            endTimer = null;
          const u = new SpeechSynthesisUtterance(t);
          u.voice = v;
          u.lang = v.lang;
          u.rate = sp;
          const clearAttempt = () => {
            if (startTimer) clearTimeout(startTimer);
            if (endTimer) clearTimeout(endTimer);
            u.onstart = u.onend = u.onerror = null;
          };
          attemptCleanup = clearAttempt;
          const fail = () => {
            if (attemptDone || resolved) return;
            attemptDone = true;
            clearAttempt();
            badVoices.add(v.name);
            speechSynthesis.cancel();
            setTimeout(() => speakAt(idx + 1), 60);
          };
          u.onstart = () => {
            if (attemptDone || resolved) return;
            if (startTimer) {
              clearTimeout(startTimer);
              startTimer = null;
            }
            showAudioStatus(
              v.localService === false ? "浏览器联网合成语音" : "本地合成语音",
              { duration: 1800 },
            );
            const estimated = Math.max(
              12000,
              Math.min(60000, (t.length * 420) / Math.max(0.5, sp) + 8000),
            );
            endTimer = setTimeout(fail, estimated);
          };
          u.onend = () => {
            if (attemptDone || resolved) return;
            attemptDone = true;
            clearAttempt();
            done(true);
          };
          u.onerror = fail;
          speechSynthesis.cancel();
          setTimeout(() => {
            if (attemptDone || resolved) return;
            try {
              speechSynthesis.speak(u);
            } catch (e) {
              fail();
            }
          }, 60);
          startTimer = setTimeout(fail, 3000);
        };
        speakAt(0);
      });
    });
  }

  function playRemoteAudio(url, label, rate, playId) {
    return new Promise((res) => {
      if (!playbackIsCurrent(playId)) {
        res("cancelled");
        return;
      }
      let settled = false,
        started = false,
        loadTimer = null,
        playTimer = null;
      const a = new Audio();
      const finish = (reason) => {
        if (settled) return;
        settled = true;
        if (loadTimer) clearTimeout(loadTimer);
        if (playTimer) clearTimeout(playTimer);
        a.onplaying = a.onloadedmetadata = a.onended = a.onerror = null;
        if (reason !== "ended") {
          try {
            a.pause();
          } catch (e) {}
        }
        if (audioEl === a) audioEl = null;
        if (activeAudioCancel === cancel) activeAudioCancel = null;
        res(reason);
      };
      const cancel = () => finish("cancelled");
      const resetPlayTimer = () => {
        if (playTimer) clearTimeout(playTimer);
        const duration =
          Number.isFinite(a.duration) && a.duration > 0
            ? (a.duration / Math.max(0.5, a.playbackRate || 1)) * 1000 + 5000
            : 30000;
        playTimer = setTimeout(
          () => finish("timeout"),
          Math.max(12000, Math.min(60000, duration)),
        );
      };
      activeAudioCancel = cancel;
      audioEl = a;
      a.preload = "auto";
      a.playbackRate = Math.max(
        0.5,
        Math.min(2, rate || audioSettings.rate || 1),
      );
      a.onplaying = () => {
        if (!playbackIsCurrent(playId)) {
          finish("cancelled");
          return;
        }
        started = true;
        if (loadTimer) {
          clearTimeout(loadTimer);
          loadTimer = null;
        }
        showAudioStatus(label, { duration: 1800 });
        resetPlayTimer();
      };
      a.onloadedmetadata = () => {
        if (started) resetPlayTimer();
      };
      a.onended = () => finish("ended");
      a.onerror = () => finish("error");
      showAudioStatus("正在连接" + label + "…", { duration: 1800 });
      loadTimer = setTimeout(() => finish("timeout"), 8000);
      try {
        a.src = url;
        const pending = a.play();
        if (pending && pending.catch) {
          pending.catch((err) =>
            finish(err && err.name === "NotAllowedError" ? "blocked" : "error"),
          );
        }
      } catch (e) {
        finish("error");
      }
    });
  }

  function youdaoUrl(text, type) {
    return (
      "https://dict.youdao.com/dictvoice?audio=" +
      encodeURIComponent(text) +
      "&type=" +
      type
    );
  }

  function googleTtsUrl(text) {
    return (
      "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en-gb&q=" +
      encodeURIComponent(text)
    );
  }

  function youdaoLabel(type, byToken) {
    return (
      "有道" + (type === 2 ? "英音" : "美音") + (byToken ? "（逐词）" : "")
    );
  }

  function ttsTokens(text) {
    return ttsText(text).match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
  }

  function showSourceFallback(label, result, nextLabel) {
    const reason = result === "timeout" ? "连接超时" : "不可用";
    showAudioStatus(label + reason + "，正在尝试" + nextLabel, {
      duration: 2400,
    });
  }

  function waitPlaybackNotice(ms, playId) {
    return new Promise((resolve) =>
      setTimeout(() => resolve(playbackIsCurrent(playId)), ms),
    );
  }

  async function ttsAudio(text, rate, playId) {
    const cleaned = ttsText(text).trim();
    const types = [2, 1];
    for (let i = 0; i < types.length; i++) {
      const label = youdaoLabel(types[i], false);
      const result = await playRemoteAudio(
        youdaoUrl(cleaned, types[i]),
        label,
        rate,
        playId,
      );
      if (result === "ended") return true;
      if (result === "cancelled") return false;
      showSourceFallback(
        label,
        result,
        i === 0 ? youdaoLabel(types[1], false) : "逐词播放",
      );
      if (!(await waitPlaybackNotice(700, playId))) return false;
    }

    const tokens = ttsTokens(cleaned);
    if (tokens.length > 1) {
      showAudioStatus("整句音频不可用，正在尝试逐词播放", { duration: 2400 });
      if (!(await waitPlaybackNotice(700, playId))) return false;
      let allPlayed = true;
      for (const token of tokens) {
        let tokenPlayed = false;
        for (const type of types) {
          const result = await playRemoteAudio(
            youdaoUrl(token, type),
            youdaoLabel(type, true),
            rate,
            playId,
          );
          if (result === "ended") {
            tokenPlayed = true;
            break;
          }
          if (result === "cancelled") return false;
        }
        if (!tokenPlayed) {
          allPlayed = false;
          break;
        }
      }
      if (allPlayed) return true;
    }

    const googleResult = await playRemoteAudio(
      googleTtsUrl(cleaned),
      "Google 合成语音",
      rate,
      playId,
    );
    if (googleResult === "ended") return true;
    if (googleResult === "cancelled") return false;

    if (googleResult === "timeout") {
      showAudioStatus("Google 发音连接超时，请检查网络或 VPN", { retry: true });
    } else if (googleResult === "blocked") {
      showAudioStatus("浏览器阻止了音频播放，请点击重新播放", { retry: true });
    } else {
      showAudioStatus("Google 发音连接失败，请检查网络或 VPN", { retry: true });
    }
    return false;
  }

  async function ttsChain(text, rate, playId) {
    const localResult = await ttsPlay(text, rate, playId);
    if (localResult === true) return true;
    if (localResult === null || !playbackIsCurrent(playId)) return false;
    showAudioStatus("浏览器合成语音不可用，正在尝试在线语音", {
      duration: 2400,
    });
    if (!(await waitPlaybackNotice(700, playId))) return false;
    return ttsAudio(text, rate, playId);
  }

  const realFailures = new Map();
  function fetchRealUrl(w) {
    const ctrl = "AbortController" in window ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
    return fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w)}`,
      ctrl ? { signal: ctrl.signal } : {},
    )
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const ph = (data && data[0] && data[0].phonetics) || [];
        const uk = ph.find((x) => x.audio && /uk|_gb/i.test(x.audio));
        const any = ph.find((x) => x.audio);
        const url = uk ? uk.audio : any ? any.audio : null;
        if (!url) realFailures.set(w, Date.now());
        return url;
      })
      .catch(() => {
        realFailures.set(w, Date.now());
        return null;
      })
      .finally(() => {
        if (timer) clearTimeout(timer);
      });
  }

  async function playWordAudio(text, rate, playId) {
    const single = !/[\s]/.test(text) && /^[A-Za-z'’-]+$/.test(text);
    const useDictionary = audioSettings.voice === "real" && single;
    const fallback = () => ttsChain(text, rate, playId);
    if (!useDictionary) {
      if (audioSettings.voice === "real" && !single) {
        showAudioStatus("短语使用合成语音", { duration: 1600 });
      }
      return fallback();
    }

    let url = audioUrls[text] || null;
    if (url) {
      const result = await playRemoteAudio(url, "词典发音", rate, playId);
      if (result === "ended") return true;
      if (result === "cancelled") return false;
      delete audioUrls[text];
      try {
        setLS(AURL_KEY, audioUrls);
      } catch (e) {}
    }

    const failedAt = realFailures.get(text) || 0;
    if (!failedAt || Date.now() - failedAt > 60000) {
      showAudioStatus("正在获取词典发音…", { duration: 1800 });
      url = await fetchRealUrl(text);
      if (!playbackIsCurrent(playId)) return false;
      if (url) {
        try {
          audioUrls[text] = url;
          setLS(AURL_KEY, audioUrls);
        } catch (e) {}
        const result = await playRemoteAudio(url, "词典发音", rate, playId);
        if (result === "ended") return true;
        if (result === "cancelled") return false;
      }
    }
    showAudioStatus("词典发音不可用，正在尝试合成语音", { duration: 2400 });
    if (!(await waitPlaybackNotice(700, playId))) return false;
    return fallback();
  }

  function stopSpeech() {
    speakSeq++;
    if (activeSpeechCancel) {
      const cancel = activeSpeechCancel;
      activeSpeechCancel = null;
      cancel();
    }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (activeAudioCancel) {
      const cancel = activeAudioCancel;
      activeAudioCancel = null;
      cancel();
    } else if (audioEl) {
      try {
        audioEl.pause();
      } catch (e) {}
      audioEl = null;
    }
  }
  return {
    stop: stopSpeech,
    play(text, settings) {
      stopSpeech();
      audioSettings = settings;
      return playWordAudio(text, settings.rate, speakSeq);
    },
    dispose() {
      stopSpeech();
      window.speechSynthesis?.removeEventListener("voiceschanged", initVoices);
    },
  };
}
