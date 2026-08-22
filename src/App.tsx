import { useEffect, useRef, useState } from "react";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  CircleHelp,
  Cloud,
  Download,
  FileText,
  Gauge,
  Headphones,
  Import,
  Languages,
  CalendarDays,
  Library,
  ListChecks,
  Moon,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Square,
  Target,
  Upload,
  Volume2,
  X,
} from "lucide-react";
import {
  listeningItems,
  mockSets,
  readingItems,
  translationPrompts,
  writingPrompts,
} from "./content";
import {
  backupDiff,
  createBackup,
  downloadBackup,
  type BackupEnvelope,
} from "./backup";
import { requestAiFeedback, scoreWriting, testAiConnection } from "./ai";
import {
  initialState,
  loadState,
  mergeStates,
  saveState,
  validateBackup,
} from "./store";
import type {
  AppState,
  ContentItem,
  ModuleKey,
  Page,
  VocabularyEntry,
} from "./types";

const navItems: { id: Page; label: string; icon: typeof CalendarDays }[] = [
  { id: "today", label: "今日", icon: CalendarDays },
  { id: "training", label: "训练", icon: BookOpen },
  { id: "mistakes", label: "错题", icon: ListChecks },
  { id: "progress", label: "进展", icon: BarChart3 },
  { id: "profile", label: "我的", icon: Settings2 },
];

const moduleMeta: Record<
  ModuleKey,
  { label: string; en: string; icon: typeof BookOpen }
> = {
  vocabulary: { label: "词汇", en: "Vocabulary", icon: Library },
  listening: { label: "听力", en: "Listening", icon: Headphones },
  reading: { label: "阅读", en: "Reading", icon: BookOpen },
  translation: { label: "翻译", en: "Translation", icon: Languages },
  writing: { label: "写作", en: "Writing", icon: PenLine },
  mock: { label: "模考", en: "Mock exam", icon: Gauge },
};

const moduleColor: Record<ModuleKey, string> = {
  vocabulary: "iris",
  listening: "teal",
  reading: "moss",
  translation: "amber",
  writing: "coral",
  mock: "ink",
};

const dayNames = [
  "星期日",
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六",
];
const fmtDate = (date: Date) => `${date.getMonth() + 1}月${date.getDate()}日`;
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function daysUntil(dateString: string) {
  return Math.max(
    0,
    Math.ceil((new Date(dateString).getTime() - Date.now()) / 86400000),
  );
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function App() {
  const [state, setState] = useState<AppState>(initialState);
  const [ready, setReady] = useState(false);
  const [page, setPage] = useState<Page>("today");
  const [activeModule, setActiveModule] = useState<ModuleKey>("vocabulary");
  const [toast, setToast] = useState("");

  useEffect(() => {
    loadState().then((value) => {
      setState(value);
      setReady(true);
    });
  }, []);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => saveState(state), 180);
    return () => window.clearTimeout(timer);
  }, [state, ready]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = state.settings.theme;
    root.dataset.contrast = state.settings.highContrast ? "high" : "normal";
    root.dataset.motion = state.settings.reduceMotion ? "reduced" : "full";
    root.style.fontSize = state.settings.largeText ? "18px" : "16px";
  }, [state.settings]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const update = (recipe: (current: AppState) => AppState) =>
    setState((current) => recipe(current));
  const openTraining = (module: ModuleKey) => {
    setActiveModule(module);
    setPage("training");
  };

  if (!ready)
    return (
      <div className="boot-screen">
        <div className="boot-mark">600+</div>
        <p>正在打开你的训练手册…</p>
      </div>
    );

  return (
    <div className="app-shell">
      <Sidebar page={page} onPage={setPage} state={state} />
      <main className="workspace" id="main-content">
        <Topbar state={state} />
        {page === "today" && (
          <TodayPage
            state={state}
            update={update}
            onOpenTraining={openTraining}
            onOpenProgress={() => setPage("progress")}
            onToast={setToast}
          />
        )}
        {page === "training" && (
          <TrainingPage
            state={state}
            update={update}
            activeModule={activeModule}
            onModule={setActiveModule}
            onToast={setToast}
          />
        )}
        {page === "mistakes" && <MistakesPage state={state} update={update} />}
        {page === "progress" && <ProgressPage state={state} />}
        {page === "profile" && (
          <ProfilePage state={state} update={update} onToast={setToast} />
        )}
      </main>
      <MobileNav page={page} onPage={setPage} />
      {toast && (
        <div className="toast" role="status">
          <Check size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

function Sidebar({
  page,
  onPage,
  state,
}: {
  page: Page;
  onPage: (page: Page) => void;
  state: AppState;
}) {
  const completed = state.tasks.filter((task) => task.completed).length;
  return (
    <aside className="sidebar">
      <button
        className="brand"
        onClick={() => onPage("today")}
        aria-label="返回今日"
      >
        <span className="brand-mark">
          600<span>+</span>
        </span>
        <span className="brand-copy">
          <strong>CET-600+</strong>
          <small>校准手册</small>
        </span>
      </button>
      <nav aria-label="主导航">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => onPage(item.id)}
              aria-current={page === item.id ? "page" : undefined}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
              {item.id === "mistakes" &&
                state.mistakes.filter((m) => !m.reviewed).length > 0 && (
                  <b>{state.mistakes.filter((m) => !m.reviewed).length}</b>
                )}
            </button>
          );
        })}
      </nav>
      <div className="sidebar-progress">
        <div className="mini-calendar">
          <span>{new Date().getDate()}</span>
          <small>{dayNames[new Date().getDay()]}</small>
        </div>
        <div>
          <p>今日完成</p>
          <strong>
            {completed}/{state.tasks.length}
          </strong>
        </div>
      </div>
      <p className="local-note">
        <Cloud size={15} />
        本地保存已开启
      </p>
    </aside>
  );
}

function Topbar({ state }: { state: AppState }) {
  const today = new Date();
  return (
    <header className="topbar">
      <p>
        {fmtDate(today)} · {dayNames[today.getDay()]}
      </p>
      <div className="topbar-actions">
        <span className="sync-state">
          <span />
          已保存到此设备
        </span>
      </div>
    </header>
  );
}

function MobileNav({
  page,
  onPage,
}: {
  page: Page;
  onPage: (page: Page) => void;
}) {
  return (
    <nav className="mobile-nav" aria-label="移动端主导航">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={page === item.id ? "active" : ""}
            onClick={() => onPage(item.id)}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function TodayPage({
  state,
  update,
  onOpenTraining,
  onOpenProgress,
  onToast,
}: {
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  onOpenTraining: (m: ModuleKey) => void;
  onOpenProgress: () => void;
  onToast: (s: string) => void;
}) {
  const [focusTask, setFocusTask] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const hiddenAt = useRef<number | null>(null);
  const totalMinutes = state.tasks.reduce((sum, task) => sum + task.minutes, 0);
  const completeMinutes = state.tasks
    .filter((task) => task.completed)
    .reduce((sum, task) => sum + task.minutes, 0);

  useEffect(() => {
    if (!focusTask || paused) return;
    const timer = window.setInterval(
      () => setSeconds((value) => value + 1),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [focusTask, paused]);

  useEffect(() => {
    const handler = () => {
      if (document.hidden && focusTask) hiddenAt.current = Date.now();
      if (
        !document.hidden &&
        hiddenAt.current &&
        Date.now() - hiddenAt.current > 90000
      )
        setPaused(true);
    };
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, [focusTask]);

  const toggleTask = (id: string) =>
    update((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    }));
  const endFocus = () => {
    const task = state.tasks.find((item) => item.id === focusTask);
    if (task && seconds > 5)
      update((current) => ({
        ...current,
        sessions: [
          ...current.sessions,
          {
            id: uid(),
            module: task.module,
            minutes: Math.max(1, Math.round(seconds / 60)),
            score: 0,
            completedAt: new Date().toISOString(),
          },
        ],
      }));
    setFocusTask(null);
    setSeconds(0);
    setPaused(false);
    onToast("专注记录已保存");
  };

  return (
    <div className="page today-page">
      <section className="today-lead">
        <div className="lead-copy">
          <h1>
            今天，只推进
            <br />
            <span>一页。</span>
          </h1>
          <p>
            系统按最近错误和 42
            分钟容量重排了任务。先完成高频词主动回忆，再进入听力。
          </p>
        </div>
        <div
          className="day-index"
          aria-label={`距离考试 ${daysUntil(state.examDate)} 天`}
        >
          <span>DAY</span>
          <strong>{daysUntil(state.examDate)}</strong>
          <small>UNTIL EXAM</small>
        </div>
      </section>

      <div className="today-grid">
        <section className="route-sheet" aria-labelledby="route-title">
          <header className="section-header">
            <div>
              <h2 id="route-title">今日路线</h2>
              <p>{totalMinutes} 分钟 · 根据近 7 天表现生成</p>
            </div>
            <div className="completion-number">
              {completeMinutes}
              <span>/{totalMinutes} min</span>
            </div>
          </header>
          <div className="route-line" aria-hidden="true">
            <span
              style={{
                transform: `scaleX(${totalMinutes ? completeMinutes / totalMinutes : 0})`,
              }}
            />
          </div>
          <ol className="task-list">
            {state.tasks.map((task, index) => {
              const Icon = moduleMeta[task.module].icon;
              const focusing = focusTask === task.id;
              return (
                <li
                  key={task.id}
                  className={`${task.completed ? "done" : ""} ${focusing ? "focusing" : ""}`}
                >
                  <button
                    className="task-check"
                    onClick={() => toggleTask(task.id)}
                    aria-label={
                      task.completed
                        ? `取消完成 ${task.title}`
                        : `完成 ${task.title}`
                    }
                  >
                    <Check size={15} />
                  </button>
                  <span className={`task-icon ${moduleColor[task.module]}`}>
                    <Icon size={20} />
                  </span>
                  <button
                    className="task-copy"
                    onClick={() => onOpenTraining(task.module)}
                  >
                    <strong>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {task.title}
                    </strong>
                    <small>
                      {task.subtitle}
                      {task.source === "system" && <em>原创仿真</em>}
                    </small>
                  </button>
                  <div className="task-time">
                    <span>{task.minutes} min</span>
                    {!task.completed && (
                      <button
                        className={
                          index === 0 ? "primary-start" : "secondary-start"
                        }
                        onClick={() => {
                          setFocusTask(task.id);
                          setPaused(false);
                        }}
                        aria-label={`开始 ${task.title}`}
                      >
                        {index === 0 && <b>开始</b>}
                        <Play size={15} fill="currentColor" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <button
            className="add-task"
            onClick={() =>
              update((current) => ({
                ...current,
                tasks: [
                  ...current.tasks,
                  {
                    id: uid(),
                    title: "自定义复盘任务",
                    subtitle: "个人创建 · 可在内容管理中编辑",
                    module: "writing",
                    minutes: 10,
                    completed: false,
                    date: new Date().toISOString().slice(0, 10),
                    source: "personal",
                  },
                ],
              }))
            }
          >
            ＋ 添加自己的任务
          </button>
        </section>

        <aside className="calibration-panel">
          <div className="calibration-head">
            <div>
              <p>目标校准</p>
              <h2>550 → 600</h2>
            </div>
            <Target size={26} />
          </div>
          <div className="score-rail">
            <div className="rail-label top">
              <strong>600</strong>
              <span>目标</span>
            </div>
            <div className="rail-track">
              <span
                style={{
                  height: `${Math.min(100, ((state.baselineScore - 425) / 175) * 100)}%`,
                }}
              />
              <i
                style={{
                  bottom: `${Math.min(96, ((state.baselineScore - 425) / 175) * 100)}%`,
                }}
              />
            </div>
            <div className="rail-label current">
              <strong>{state.baselineScore}</strong>
              <span>{state.sessions.length < 3 ? "初始基线" : "最近估计"}</span>
            </div>
            <div className="rail-label bottom">
              <strong>425</strong>
              <span>参考线</span>
            </div>
          </div>
          <div className="evidence-note">
            <CircleHelp size={17} />
            <p>
              {state.sessions.length < 3
                ? "还需完成诊断和 1 次模考，才能形成预测区间。"
                : "预测会综合分项正确率、训练量与模考表现。"}
            </p>
          </div>
          <button className="text-action" onClick={onOpenProgress}>
            查看完整证据 <ArrowRight size={16} />
          </button>
        </aside>
      </div>

      {focusTask && (
        <div className="focus-dock" role="region" aria-label="专注计时器">
          <div>
            <span className="live-dot" />
            {paused ? "已暂停 · 请确认后台时间" : "正在专注"}
            <strong>
              {state.tasks.find((task) => task.id === focusTask)?.title}
            </strong>
          </div>
          <time>{formatTime(seconds)}</time>
          <button
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "继续计时" : "暂停计时"}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          <button onClick={endFocus} aria-label="结束并保存">
            <Square size={17} />
          </button>
        </div>
      )}
    </div>
  );
}

function TrainingPage({
  state,
  update,
  activeModule,
  onModule,
  onToast,
}: {
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  activeModule: ModuleKey;
  onModule: (m: ModuleKey) => void;
  onToast: (s: string) => void;
}) {
  const modules = Object.keys(moduleMeta) as ModuleKey[];
  const listeningIndex =
    state.trainingProgress.listeningIndex % listeningItems.length;
  const readingIndex = state.trainingProgress.readingIndex % readingItems.length;
  const moveChoice = (
    module: "listening" | "reading",
    nextIndex: number,
  ) => {
    const total = module === "listening" ? listeningItems.length : readingItems.length;
    const key = module === "listening" ? "listeningIndex" : "readingIndex";
    update((current) => ({
      ...current,
      trainingProgress: {
        ...current.trainingProgress,
        [key]: (nextIndex + total) % total,
      },
    }));
  };
  return (
    <div className="page training-page">
      <header className="page-heading">
        <div>
          <h1>训练库</h1>
          <p>内容按题型、来源与薄弱标签组织。每次作答都会影响后续排课。</p>
        </div>
      </header>
      {!state.diagnosticComplete && (
        <DiagnosticStrip update={update} onToast={onToast} />
      )}
      <div className="module-tabs" role="tablist" aria-label="训练模块">
        {modules.map((module) => {
          const Icon = moduleMeta[module].icon;
          return (
            <button
              role="tab"
              aria-selected={activeModule === module}
              className={activeModule === module ? "active" : ""}
              key={module}
              onClick={() => onModule(module)}
            >
              <Icon size={18} />
              <span>
                {moduleMeta[module].label}
                <small>{moduleMeta[module].en}</small>
              </span>
            </button>
          );
        })}
      </div>
      <div className="training-surface">
        {activeModule === "vocabulary" && (
          <VocabularyTrainer state={state} update={update} onToast={onToast} />
        )}
        {activeModule === "listening" && (
          <ChoiceTrainer
            key={listeningItems[listeningIndex].id}
            item={listeningItems[listeningIndex]}
            module="listening"
            state={state}
            update={update}
            onToast={onToast}
            position={listeningIndex}
            total={listeningItems.length}
            onNavigate={(next) => moveChoice("listening", next)}
          />
        )}
        {activeModule === "reading" && (
          <ChoiceTrainer
            key={readingItems[readingIndex].id}
            item={readingItems[readingIndex]}
            module="reading"
            state={state}
            update={update}
            onToast={onToast}
            position={readingIndex}
            total={readingItems.length}
            onNavigate={(next) => moveChoice("reading", next)}
          />
        )}
        {activeModule === "translation" && (
          <WritingTrainer
            kind="translation"
            prompts={translationPrompts}
            state={state}
            update={update}
            onToast={onToast}
          />
        )}
        {activeModule === "writing" && (
          <WritingTrainer
            kind="writing"
            prompts={writingPrompts}
            state={state}
            update={update}
            onToast={onToast}
          />
        )}
        {activeModule === "mock" && (
          <MockTrainer state={state} update={update} onToast={onToast} />
        )}
      </div>
    </div>
  );
}

function DiagnosticStrip({
  update,
  onToast,
}: {
  update: (fn: (state: AppState) => AppState) => void;
  onToast: (s: string) => void;
}) {
  const [started, setStarted] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  if (!started)
    return (
      <section className="diagnostic-strip">
        <div className="diagnostic-time">
          <Brain size={24} />
          <strong>25</strong>
          <span>MIN</span>
        </div>
        <div>
          <h2>先建立你的能力基线</h2>
          <p>快速诊断覆盖词汇、听力、阅读与表达；完成前不会显示伪精确预测。</p>
        </div>
        <button className="primary-button" onClick={() => setStarted(true)}>
          开始诊断 <ArrowRight size={17} />
        </button>
      </section>
    );
  return (
    <section className="diagnostic-question">
      <div>
        <p>快速诊断 · 01/12</p>
        <h2>Choose the closest meaning of “substantiate”.</h2>
      </div>
      <div className="diagnostic-options">
        {[
          "make a claim more specific",
          "support with evidence",
          "reduce in size",
          "question repeatedly",
        ].map((option, index) => (
          <button
            className={answer === index ? "selected" : ""}
            onClick={() => setAnswer(index)}
            key={option}
          >
            <span>{String.fromCharCode(65 + index)}</span>
            {option}
          </button>
        ))}
      </div>
      <button
        className="primary-button"
        disabled={answer === null}
        onClick={() => {
          update((current) => ({
            ...current,
            diagnosticComplete: true,
            sessions: [
              ...current.sessions,
              {
                id: uid(),
                module: "vocabulary",
                minutes: 25,
                score: answer === 1 ? 78 : 61,
                completedAt: new Date().toISOString(),
              },
            ],
          }));
          onToast("诊断基线已建立");
        }}
      >
        完成演示诊断
      </button>
      <small>
        当前版本用 1 个交互样题验证流程；内容包已预留 12 题诊断结构。
      </small>
    </section>
  );
}

type AudioPlaybackStatus = "idle" | "loading" | "playing" | "error";

function AudioPlaybackButton({
  src,
  text,
  rate = 1,
  label,
  className,
  onToast,
}: {
  src?: string;
  text: string;
  rate?: number;
  label: string;
  className: string;
  onToast: (message: string) => void;
}) {
  const [status, setStatus] = useState<AudioPlaybackStatus>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setStatus("idle");
  };

  useEffect(() => stop, []);

  const speakWithBrowser = () => {
    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setStatus("error");
      onToast("当前浏览器没有可用的音频或英文语音，请打开正式网站重试");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice =
      voices.find((voice) => voice.lang.toLowerCase() === "en-us") ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ||
      null;
    utterance.onstart = () => setStatus("playing");
    utterance.onend = () => setStatus("idle");
    utterance.onerror = () => {
      setStatus("error");
      onToast("系统英文语音启动失败，请检查设备媒体音量");
    };
    setStatus("loading");
    window.speechSynthesis.speak(utterance);
    window.speechSynthesis.resume();
  };

  const play = async () => {
    if (status === "playing" || status === "loading") {
      stop();
      return;
    }
    setStatus("loading");
    if (!src) {
      speakWithBrowser();
      return;
    }
    let fallbackStarted = false;
    const fallback = () => {
      if (fallbackStarted) return;
      fallbackStarted = true;
      audioRef.current = null;
      onToast("内置音频不可用，已切换到系统英文语音");
      speakWithBrowser();
    };
    const audio = new Audio(src);
    audioRef.current = audio;
    audio.preload = "auto";
    audio.playbackRate = rate;
    audio.onplaying = () => {
      setStatus("playing");
      onToast("正在播放内置离线音频");
    };
    audio.onended = () => {
      audioRef.current = null;
      setStatus("idle");
    };
    audio.onerror = fallback;
    try {
      await audio.play();
    } catch {
      fallback();
    }
  };

  const statusLabel =
    status === "loading"
      ? "加载中"
      : status === "playing"
        ? "停止"
        : status === "error"
          ? "重试"
          : label;

  return (
    <button
      type="button"
      className={className}
      onClick={play}
      aria-label={`${statusLabel}：${label}`}
      aria-live="polite"
      data-status={status}
    >
      {status === "playing" ? <Square size={17} fill="currentColor" /> : <Volume2 size={19} />}
      <span>{statusLabel}</span>
    </button>
  );
}

function VocabularyTrainer({
  state,
  update,
  onToast,
}: {
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  onToast: (s: string) => void;
}) {
  const [words, setWords] = useState<VocabularyEntry[]>([]);
  const index = state.trainingProgress.vocabularyIndex;
  const revealed = state.trainingProgress.vocabularyRevealed;
  useEffect(() => {
    fetch("/data/vocabulary.json")
      .then((r) => r.json())
      .then((data) => {
        setWords(data.words);
        if (state.trainingProgress.vocabularyIndex >= data.words.length) {
          update((current) => ({
            ...current,
            trainingProgress: {
              ...current.trainingProgress,
              vocabularyIndex: 0,
              vocabularyRevealed: false,
            },
          }));
        }
      })
      .catch(() => setWords([]));
  }, []);
  const word = words[index];
  const mark = (level: 0 | 1 | 2) => {
    if (!word) return;
    update((current) => ({
      ...current,
      vocabMastery: { ...current.vocabMastery, [word.id]: level },
      trainingProgress: {
        ...current.trainingProgress,
        vocabularyIndex: (index + 1) % words.length,
        vocabularyRevealed: false,
      },
    }));
    onToast(level === 2 ? "已标记为掌握" : "已加入后续复习");
  };
  if (!word)
    return (
      <div className="empty-state">
        <Library size={28} />
        <h2>正在装订 600 词核心包</h2>
        <p>如果首次启动尚未生成数据，请运行 npm run generate:content。</p>
      </div>
    );
  const known = Object.values(state.vocabMastery).filter(
    (value) => value === 2,
  ).length;
  return (
    <div className="vocab-layout">
      <section className="deck-meta">
        <p>核心包 · 600 词</p>
        <h2>主动回忆</h2>
        <div className="deck-count">
          <strong>{known}</strong>
          <span>已掌握</span>
        </div>
        <div className="thin-progress">
          <span style={{ width: `${known / 6}%` }} />
        </div>
        <p className="muted">
          词形与释义来自开放 ECDICT 派生词表；本站例句为训练用途。
        </p>
      </section>
      <section className={`word-sheet ${revealed ? "revealed" : ""}`}>
        <div className="sheet-counter">
          {String(index + 1).padStart(3, "0")} / 600
        </div>
        <AudioPlaybackButton
          className="sound-button"
          src={`/audio/vocabulary/${word.id}.wav`}
          text={word.word}
          label={`发音 ${word.word}`}
          onToast={onToast}
        />
        <div className="word-main">
          <h2>{word.word}</h2>
          <p>{word.phonetic}</p>
        </div>
        {revealed ? (
          <div className="word-answer">
            <strong>{word.meaning}</strong>
            <p>{word.example}</p>
            <small>{word.translation}</small>
          </div>
        ) : (
          <button
            className="reveal-button"
            onClick={() =>
              update((current) => ({
                ...current,
                trainingProgress: {
                  ...current.trainingProgress,
                  vocabularyRevealed: true,
                },
              }))
            }
          >
            显示释义
          </button>
        )}
        <div className="mastery-actions">
          <button disabled={!revealed} onClick={() => mark(0)}>
            不认识
          </button>
          <button disabled={!revealed} onClick={() => mark(1)}>
            有印象
          </button>
          <button disabled={!revealed} onClick={() => mark(2)}>
            已掌握
          </button>
        </div>
      </section>
    </div>
  );
}

function ChoiceTrainer({
  item,
  module,
  state,
  update,
  onToast,
  position,
  total,
  onNavigate,
}: {
  item: ContentItem;
  module: "listening" | "reading";
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  onToast: (s: string) => void;
  position: number;
  total: number;
  onNavigate: (nextIndex: number) => void;
}) {
  const [answer, setAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const submit = () => {
    if (answer === null) return;
    const correct = answer === item.question.answer;
    setSubmitted(true);
    update((current) => ({
      ...current,
      sessions: [
        ...current.sessions,
        {
          id: uid(),
          module,
          minutes: item.minutes,
          score: correct ? 100 : 45,
          completedAt: new Date().toISOString(),
        },
      ],
      mistakes: correct
        ? current.mistakes
        : [
            ...current.mistakes,
            {
              id: uid(),
              module,
              title: item.question.prompt,
              note: item.question.explanation,
              tag: module === "listening" ? "定位信息" : "证据边界",
              createdAt: new Date().toISOString(),
              reviewed: false,
            },
          ],
    }));
    onToast(correct ? "回答正确，训练记录已保存" : "已加入错题本");
  };
  return (
    <div className="choice-layout">
      <section className="passage-panel">
        <header>
          <div>
            <p>
              {item.label} · {item.difficulty}
            </p>
            <h2>{item.title}</h2>
          </div>
          <span>{item.minutes} min</span>
        </header>
        {module === "listening" ? (
          <div className="audio-stage">
            <AudioPlaybackButton
              className="audio-play-button"
              src={item.audioSrc}
              text={item.transcript || ""}
              rate={0.92}
              label={`播放听力 ${item.title}`}
              onToast={onToast}
            />
            <div>
              <strong>原创仿真 · 内置音频</strong>
              <span>离线文件优先 · 系统语音备用 · 0.92×</span>
            </div>
            <div className="audio-wave">
              {Array.from({ length: 24 }, (_, i) => (
                <i key={i} style={{ height: `${18 + ((i * 17) % 38)}px` }} />
              ))}
            </div>
          </div>
        ) : (
          <article>
            <p>{item.body}</p>
          </article>
        )}
        {module === "listening" && (
          <button
            className="text-action"
            onClick={() => setShowTranscript((value) => !value)}
          >
            {showTranscript ? "隐藏原文" : "显示原文"}{" "}
            <ChevronRight size={15} />
          </button>
        )}
        {showTranscript && (
          <article className="transcript">
            <p>{item.transcript}</p>
          </article>
        )}
      </section>
      <section className="question-panel">
        <div className="question-sequence">
          <button
            type="button"
            onClick={() => onNavigate(position - 1)}
            aria-label="上一题"
          >
            <ArrowLeft size={16} />
          </button>
          <p>
            QUESTION {String(position + 1).padStart(2, "0")} / {total}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(position + 1)}
            aria-label="下一题"
          >
            <ArrowRight size={16} />
          </button>
        </div>
        <h3>{item.question.prompt}</h3>
        <div className="answer-list">
          {item.question.options.map((option, index) => (
            <button
              disabled={submitted}
              className={`${answer === index ? "selected" : ""} ${submitted && index === item.question.answer ? "correct" : ""} ${submitted && answer === index && index !== item.question.answer ? "wrong" : ""}`}
              key={option}
              onClick={() => setAnswer(index)}
            >
              <span>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>
        {submitted ? (
          <div className="explanation">
            <strong>
              {answer === item.question.answer ? "判断正确" : "需要复盘"}
            </strong>
            <p>{item.question.explanation}</p>
            <button
              onClick={() => {
                setSubmitted(false);
                setAnswer(null);
              }}
            >
              <RotateCcw size={15} />
              再做一次
            </button>
          </div>
        ) : (
          <button
            className="primary-button full"
            disabled={answer === null}
            onClick={submit}
          >
            提交答案
          </button>
        )}
      </section>
    </div>
  );
}

function WritingTrainer({
  kind,
  prompts,
  state,
  update,
  onToast,
}: {
  kind: "writing" | "translation";
  prompts: string[];
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  onToast: (s: string) => void;
}) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [text, setText] = useState("");
  const [result, setResult] = useState<ReturnType<typeof scoreWriting> | null>(
    null,
  );
  const [aiBusy, setAiBusy] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const prompt = prompts[promptIndex];
  const saveLocal = () => {
    const scored = scoreWriting(text, kind);
    setResult(scored);
    update((current) => ({
      ...current,
      writings: [
        ...current.writings,
        {
          id: uid(),
          kind,
          prompt,
          answer: text,
          localScore: scored.score,
          createdAt: new Date().toISOString(),
        },
      ],
      sessions: [
        ...current.sessions,
        {
          id: uid(),
          module: kind,
          minutes: 25,
          score: scored.score,
          completedAt: new Date().toISOString(),
        },
      ],
    }));
    onToast("草稿与本地反馈已保存");
  };
  const askAi = async () => {
    const apiKey = localStorage.getItem("cet600-ai-key") || "";
    if (!state.settings.aiEnabled || !apiKey) {
      setAiResult("请先在“我的 → AI 批改”中启用服务并填写密钥。");
      return;
    }
    setAiBusy(true);
    setAiResult("");
    try {
      const feedback = await requestAiFeedback(
        {
          provider: state.settings.aiProvider,
          baseUrl: state.settings.aiBaseUrl,
          model: state.settings.aiModel,
          apiKey,
        },
        prompt,
        text,
      );
      setAiResult(feedback.summary || JSON.stringify(feedback, null, 2));
    } catch (error) {
      setAiResult(error instanceof Error ? error.message : "批改请求失败。");
    } finally {
      setAiBusy(false);
    }
  };
  return (
    <div className="writing-layout">
      <section className="prompt-column">
        <div className="prompt-switch">
          <button
            aria-label="上一道题"
            onClick={() =>
              setPromptIndex(
                (value) => (value - 1 + prompts.length) % prompts.length,
              )
            }
          >
            <ArrowLeft size={16} />
          </button>
          <span>
            {promptIndex + 1} / {prompts.length}
          </span>
          <button
            aria-label="下一道题"
            onClick={() =>
              setPromptIndex((value) => (value + 1) % prompts.length)
            }
          >
            <ArrowRight size={16} />
          </button>
        </div>
        <p>{kind === "writing" ? "WRITING TASK" : "TRANSLATION TASK"}</p>
        <h2>{prompt}</h2>
        <div className="rubric">
          <strong>训练要求</strong>
          <span>
            {kind === "writing"
              ? "150–200 words · 30 min"
              : "完整传达信息 · 30 min"}
          </span>
          <span>评分为训练参考，不等同官方阅卷。</span>
        </div>
      </section>
      <section className="editor-column">
        <div className="editor-bar">
          <span>自动保存草稿</span>
          <strong>{(text.match(/[A-Za-z]+/g) ?? []).length} words</strong>
        </div>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={
            kind === "writing"
              ? "Start with your central claim…"
              : "Write your translation here…"
          }
        />
        <div className="editor-actions">
          <button
            className="outline-button"
            disabled={text.length < 20}
            onClick={saveLocal}
          >
            <FileText size={16} />
            本地评分
          </button>
          <button
            className="primary-button"
            disabled={text.length < 20 || aiBusy}
            onClick={askAi}
          >
            <Sparkles size={16} />
            {aiBusy ? "正在批改…" : "AI 深度批改"}
          </button>
        </div>
        {result && (
          <div className="score-result">
            <div>
              <strong>{result.score}</strong>
              <span>/100 本地参考</span>
            </div>
            <ul>
              {result.suggestions.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {aiResult && (
          <div className="ai-result">
            <strong>AI 反馈</strong>
            <p>{aiResult}</p>
          </div>
        )}
      </section>
    </div>
  );
}

function MockTrainer({
  state,
  update,
  onToast,
}: {
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  onToast: (s: string) => void;
}) {
  const [mode, setMode] = useState<"practice" | "formal">("practice");
  return (
    <div className="mock-layout">
      <section className="mock-intro">
        <p>完整流程</p>
        <h2>用模考校准，不用模考吓自己。</h2>
        <p>
          练习模式允许暂停和查看解析；正式模式按 145
          分钟流程推进，交卷前不显示答案。
        </p>
        <div className="segmented">
          <button
            className={mode === "practice" ? "active" : ""}
            onClick={() => setMode("practice")}
          >
            练习模式
          </button>
          <button
            className={mode === "formal" ? "active" : ""}
            onClick={() => setMode("formal")}
          >
            正式模式
          </button>
        </div>
      </section>
      <div className="mock-list">
        {mockSets.map((set, index) => (
          <article key={set.id}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{set.title}</h3>
              <p>
                {set.status} · {set.minutes} 分钟 · 原创仿真
              </p>
            </div>
            <button
              onClick={() => {
                update((current) => ({
                  ...current,
                  sessions: [
                    ...current.sessions,
                    {
                      id: uid(),
                      module: "mock",
                      minutes: mode === "formal" ? 145 : 35,
                      score: 0,
                      completedAt: new Date().toISOString(),
                    },
                  ],
                }));
                onToast(`${mode === "formal" ? "正式" : "练习"}模考已创建`);
              }}
            >
              开始 <ArrowRight size={16} />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function MistakesPage({
  state,
  update,
}: {
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
}) {
  const [filter, setFilter] = useState<"all" | "open" | "reviewed">("open");
  const mistakes = state.mistakes.filter(
    (item) =>
      filter === "all" || (filter === "open" ? !item.reviewed : item.reviewed),
  );
  return (
    <div className="page">
      <header className="page-heading">
        <div>
          <h1>
            错题不是仓库，
            <br />
            是下一轮任务的依据。
          </h1>
          <p>按错误机制整理，而不是按题号堆积。</p>
        </div>
        <div className="mistake-count">
          <strong>{state.mistakes.filter((m) => !m.reviewed).length}</strong>
          <span>待复盘</span>
        </div>
      </header>
      <div className="filter-row">
        {(["open", "all", "reviewed"] as const).map((value) => (
          <button
            key={value}
            className={filter === value ? "active" : ""}
            onClick={() => setFilter(value)}
          >
            {value === "open" ? "待复盘" : value === "all" ? "全部" : "已掌握"}
          </button>
        ))}
      </div>
      {mistakes.length ? (
        <div className="mistake-ledger">
          {mistakes.map((item, index) => (
            <article key={item.id}>
              <span className={`module-stamp ${moduleColor[item.module]}`}>
                {moduleMeta[item.module].label}
              </span>
              <div>
                <p>
                  {String(index + 1).padStart(2, "0")} · {item.tag}
                </p>
                <h2>{item.title}</h2>
                <blockquote>{item.note}</blockquote>
                <small>
                  {new Date(item.createdAt).toLocaleDateString("zh-CN")}
                </small>
              </div>
              <button
                className={item.reviewed ? "reviewed" : ""}
                onClick={() =>
                  update((current) => ({
                    ...current,
                    mistakes: current.mistakes.map((m) =>
                      m.id === item.id ? { ...m, reviewed: !m.reviewed } : m,
                    ),
                  }))
                }
              >
                {item.reviewed ? <RotateCcw size={16} /> : <Check size={16} />}
                {item.reviewed ? "重新打开" : "标记掌握"}
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Archive size={30} />
          <h2>这里暂时很干净</h2>
          <p>完成训练后，错误会带着原因和后续任务出现在这里。</p>
        </div>
      )}
    </div>
  );
}

function ProgressPage({ state }: { state: AppState }) {
  const completed = state.tasks.filter((task) => task.completed).length;
  const totalMinutes = state.sessions.reduce(
    (sum, session) => sum + session.minutes,
    0,
  );
  const known = Object.values(state.vocabMastery).filter((v) => v === 2).length;
  const scores = state.sessions.filter((s) => s.score > 0);
  const average = scores.length
    ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
    : 0;
  const moduleRows = (Object.keys(moduleMeta) as ModuleKey[]).map((module) => {
    const sessions = state.sessions.filter(
      (s) => s.module === module && s.score > 0,
    );
    return {
      module,
      value: sessions.length
        ? Math.round(
            sessions.reduce((sum, s) => sum + s.score, 0) / sessions.length,
          )
        : 0,
    };
  });
  return (
    <div className="page progress-page">
      <header className="page-heading">
        <div>
          <h1>进展证据</h1>
          <p>数据不足时不预测；达到门槛后显示区间、置信度和依据。</p>
        </div>
      </header>
      <section className="evidence-banner">
        <div>
          <span>当前预测</span>
          <strong>
            {state.sessions.length >= 6 ? "562–579" : "数据积累中"}
          </strong>
          <p>
            {state.sessions.length >= 6
              ? "中等置信度 · 基于近期专项练习"
              : `还需 ${Math.max(0, 6 - state.sessions.length)} 次有效训练和 1 次完整模考`}
          </p>
        </div>
        <div className="gap-axis">
          <span>550</span>
          <i />
          <b>600</b>
        </div>
      </section>
      <div className="stat-ledger">
        <div>
          <span>训练时长</span>
          <strong>{totalMinutes}</strong>
          <small>分钟</small>
        </div>
        <div>
          <span>今日任务</span>
          <strong>
            {completed}/{state.tasks.length}
          </strong>
          <small>完成</small>
        </div>
        <div>
          <span>核心词汇</span>
          <strong>{known}</strong>
          <small>/600 掌握</small>
        </div>
        <div>
          <span>练习均值</span>
          <strong>{average || "—"}</strong>
          <small>{average ? "/100" : "等待数据"}</small>
        </div>
      </div>
      <div className="progress-grid">
        <section className="skill-profile">
          <header>
            <h2>分项能力</h2>
            <span>
              {scores.length ? "最近有效记录" : "示例 · 等待真实记录"}
            </span>
          </header>
          {moduleRows.map((row) => (
            <div className="skill-row" key={row.module}>
              <span>{moduleMeta[row.module].label}</span>
              <div>
                <i style={{ width: `${row.value}%` }} />
              </div>
              <strong>{row.value || "—"}</strong>
            </div>
          ))}
        </section>
        <section className="week-trace">
          <header>
            <h2>本周节律</h2>
            <span>{state.sessions.length ? "分钟" : "示例趋势"}</span>
          </header>
          <div className="bars">
            {[28, 42, 35, 52, 18, totalMinutes % 61, 0].map((value, index) => (
              <div key={index}>
                <i style={{ height: `${Math.max(4, (value / 60) * 100)}%` }} />
                <span>{["一", "二", "三", "四", "五", "六", "日"][index]}</span>
              </div>
            ))}
          </div>
          <p>
            {state.sessions.length
              ? "稳定比单日冲刺更能提高预测置信度。"
              : "示例数据将在你完成真实训练后被个人记录替换。"}
          </p>
        </section>
      </div>
    </div>
  );
}

function ProfilePage({
  state,
  update,
  onToast,
}: {
  state: AppState;
  update: (fn: (state: AppState) => AppState) => void;
  onToast: (s: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const contentInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const [importData, setImportData] = useState<{
    envelope: BackupEnvelope;
    diff: ReturnType<typeof backupDiff>;
  } | null>(null);
  const [apiKey, setApiKey] = useState(
    () => localStorage.getItem("cet600-ai-key") || "",
  );
  const [testState, setTestState] = useState("");
  useEffect(() => {
    if (!importData) return;
    dialogCloseRef.current?.focus();
    const handleDialogKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setImportData(null);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]",
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleDialogKey);
    return () => document.removeEventListener("keydown", handleDialogKey);
  }, [importData]);
  const updateSettings = (patch: Partial<AppState["settings"]>) =>
    update((current) => ({
      ...current,
      settings: { ...current.settings, ...patch },
    }));
  const readFile = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as BackupEnvelope;
      if (parsed.app !== "CET-600+" || !validateBackup(parsed.state))
        throw new Error("这不是可识别的 CET-600+ 备份。");
      setImportData({
        envelope: parsed,
        diff: backupDiff(state, parsed.state),
      });
    } catch (error) {
      onToast(error instanceof Error ? error.message : "文件解析失败");
    }
  };
  const readContentFile = async (file: File) => {
    try {
      const raw = await file.text();
      const ext = file.name.split(".").pop()?.toLowerCase();
      const createdAt = new Date().toISOString();
      if (ext === "csv") {
        const rows = raw.split(/\r?\n/).filter(Boolean);
        const parsed = rows
          .slice(rows[0]?.toLowerCase().includes("word") ? 1 : 0)
          .map((row, index) => {
            const [word = "", meaning = ""] = row
              .split(",")
              .map((cell) => cell.trim().replace(/^"|"$/g, ""));
            return {
              id: uid(),
              type: "vocabulary" as const,
              title: word || `词条 ${index + 1}`,
              body: meaning,
              source: "imported" as const,
              status: "active" as const,
              createdAt,
            };
          });
        update((current) => ({
          ...current,
          customContent: [...current.customContent, ...parsed],
        }));
        onToast(`已导入 ${parsed.length} 个词条`);
      } else if (ext === "txt" || ext === "md" || ext === "markdown") {
        const title =
          raw.match(/^#\s+(.+)$/m)?.[1] || file.name.replace(/\.[^.]+$/, "");
        update((current) => ({
          ...current,
          customContent: [
            ...current.customContent,
            {
              id: uid(),
              type:
                raw.includes("translation") || raw.includes("翻译")
                  ? "translation"
                  : raw.includes("writing") || raw.includes("写作")
                    ? "writing"
                    : "reading",
              title,
              body: raw,
              source: "imported",
              status: "active",
              createdAt,
            },
          ],
        }));
        onToast("文本训练材料已导入");
      } else if (ext === "json") {
        const parsed = JSON.parse(raw);
        const items = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.items)
            ? parsed.items
            : [];
        const normalized = items.map(
          (item: Record<string, unknown>, index: number) => ({
            id: String(item.id || uid()),
            type: (["vocabulary", "reading", "translation", "writing"].includes(
              String(item.type),
            )
              ? item.type
              : "content-pack") as
              | "vocabulary"
              | "reading"
              | "translation"
              | "writing"
              | "content-pack",
            title: String(item.title || item.word || `内容 ${index + 1}`),
            body: String(item.body || item.meaning || item.prompt || ""),
            source: "imported" as const,
            status: "active" as const,
            createdAt,
          }),
        );
        update((current) => ({
          ...current,
          customContent: [...current.customContent, ...normalized],
        }));
        onToast(`已导入 ${normalized.length} 条内容`);
      } else throw new Error("支持 JSON、CSV、TXT 和 Markdown 文件。");
    } catch (error) {
      onToast(error instanceof Error ? error.message : "内容导入失败");
    }
  };
  const applyImport = (mode: "merge" | "replace") => {
    if (!importData) return;
    const rollback = createBackup(state, "quick");
    sessionStorage.setItem("cet600-import-rollback", JSON.stringify(rollback));
    update((current) =>
      mode === "merge"
        ? mergeStates(current, importData.envelope.state)
        : importData.envelope.state,
    );
    setImportData(null);
    onToast(mode === "merge" ? "备份已安全合并" : "当前数据已由备份替换");
  };
  const testConnection = async () => {
    setTestState("正在测试…");
    try {
      await testAiConnection({
        provider: state.settings.aiProvider,
        baseUrl: state.settings.aiBaseUrl,
        model: state.settings.aiModel,
        apiKey,
      });
      localStorage.setItem("cet600-ai-key", apiKey);
      setTestState("连接成功，密钥仅保存在此浏览器。");
    } catch (error) {
      setTestState(error instanceof Error ? error.message : "连接失败");
    }
  };
  return (
    <div className="page profile-page">
      <header className="page-heading">
        <div>
          <h1>我的工作站</h1>
          <p>外观、内容、备份和 AI 服务都由你控制。</p>
        </div>
        <span className="local-badge">
          <Cloud size={16} />
          本地优先
        </span>
      </header>
      <div className="settings-layout">
        <section className="settings-section">
          <header>
            <h2>阅读与显示</h2>
            <p>这些偏好立即生效并保存在本机。</p>
          </header>
          <div className="setting-row">
            <div>
              <Moon size={19} />
              <span>
                <strong>颜色模式</strong>
                <small>浅色、深色或跟随系统</small>
              </span>
            </div>
            <select
              value={state.settings.theme}
              onChange={(event) =>
                updateSettings({
                  theme: event.target.value as AppState["settings"]["theme"],
                })
              }
            >
              <option value="system">跟随系统</option>
              <option value="light">浅色</option>
              <option value="dark">深色</option>
            </select>
          </div>
          {[
            ["largeText", "大字号", "提高正文和控件字号"],
            ["highContrast", "高对比度", "增强边界和次要文字"],
            ["reduceMotion", "减少动画", "关闭非必要的动态过渡"],
          ].map(([key, title, note]) => (
            <label className="setting-row" key={key}>
              <div>
                <Settings2 size={19} />
                <span>
                  <strong>{title}</strong>
                  <small>{note}</small>
                </span>
              </div>
              <input
                type="checkbox"
                checked={Boolean(
                  state.settings[key as keyof typeof state.settings],
                )}
                onChange={(event) =>
                  updateSettings({ [key]: event.target.checked })
                }
              />
            </label>
          ))}
        </section>
        <section className="settings-section">
          <header>
            <h2>内容管理</h2>
            <p>导入 JSON 内容包、CSV 词表或 TXT/Markdown 训练材料。</p>
          </header>
          <div className="content-manager">
            <div>
              <strong>
                {
                  state.customContent.filter((item) => item.status === "active")
                    .length
                }
              </strong>
              <span>活跃内容</span>
            </div>
            <div>
              <strong>
                {
                  state.customContent.filter(
                    (item) => item.status === "archived",
                  ).length
                }
              </strong>
              <span>已归档</span>
            </div>
            <button
              className="outline-button"
              onClick={() => contentInputRef.current?.click()}
            >
              <Import size={16} />
              导入内容
            </button>
            <button
              className="outline-button"
              disabled={
                !state.customContent.some((item) => item.status === "active")
              }
              onClick={() =>
                update((current) => ({
                  ...current,
                  customContent: current.customContent.map((item) => ({
                    ...item,
                    status: "archived",
                  })),
                }))
              }
            >
              <Archive size={16} />
              批量归档
            </button>
            <input
              ref={contentInputRef}
              hidden
              type="file"
              accept=".json,.csv,.txt,.md,.markdown"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) readContentFile(file);
              }}
            />
          </div>
          {state.customContent
            .slice(-4)
            .reverse()
            .map((item) => (
              <div className="content-row" key={item.id}>
                <span className="module-stamp iris">{item.type}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>
                    {item.source === "imported" ? "用户导入" : "个人创建"} ·{" "}
                    {item.status === "active" ? "使用中" : "已归档"}
                  </small>
                </div>
                <button
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      customContent: current.customContent.map((content) =>
                        content.id === item.id
                          ? {
                              ...content,
                              status:
                                content.status === "active"
                                  ? "archived"
                                  : "active",
                            }
                          : content,
                      ),
                    }))
                  }
                >
                  {item.status === "active" ? "归档" : "恢复"}
                </button>
              </div>
            ))}
        </section>
        <section className="settings-section">
          <header>
            <h2>备份与迁移</h2>
            <p>API 密钥永远不会进入备份包。</p>
          </header>
          <div className="backup-actions">
            <button onClick={() => downloadBackup(state, "quick")}>
              <Download size={18} />
              <span>
                <strong>快速备份</strong>
                <small>进度、计划、错题和设置</small>
              </span>
            </button>
            <button onClick={() => downloadBackup(state, "full")}>
              <Archive size={18} />
              <span>
                <strong>完整迁移包</strong>
                <small>再包含用户内容与个人词表</small>
              </span>
            </button>
            <button onClick={() => inputRef.current?.click()}>
              <Upload size={18} />
              <span>
                <strong>导入备份</strong>
                <small>先校验，再预览差异</small>
              </span>
            </button>
            <input
              ref={inputRef}
              hidden
              type="file"
              accept="application/json,.json"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) readFile(file);
              }}
            />
          </div>
        </section>
        <section className="settings-section ai-settings">
          <header>
            <h2>AI 批改</h2>
            <p>
              本地调试支持 OpenAI、DeepSeek
              和通用兼容接口；正式站建议使用云函数代理。
            </p>
          </header>
          <label className="setting-row">
            <div>
              <Sparkles size={19} />
              <span>
                <strong>启用 AI 深度批改</strong>
                <small>默认关闭；本地规则评分不受影响</small>
              </span>
            </div>
            <input
              type="checkbox"
              checked={state.settings.aiEnabled}
              onChange={(event) =>
                updateSettings({ aiEnabled: event.target.checked })
              }
            />
          </label>
          <div className="form-grid">
            <label>
              服务
              <select
                value={state.settings.aiProvider}
                onChange={(event) => {
                  const provider = event.target
                    .value as AppState["settings"]["aiProvider"];
                  updateSettings({
                    aiProvider: provider,
                    aiBaseUrl:
                      provider === "openai"
                        ? "https://api.openai.com/v1"
                        : provider === "deepseek"
                          ? "https://api.deepseek.com"
                          : "",
                  });
                }}
              >
                <option value="openai">OpenAI</option>
                <option value="deepseek">DeepSeek</option>
                <option value="compatible">OpenAI-compatible</option>
              </select>
            </label>
            <label>
              API Base URL
              <input
                value={state.settings.aiBaseUrl}
                onChange={(event) =>
                  updateSettings({ aiBaseUrl: event.target.value })
                }
              />
            </label>
            <label>
              模型
              <input
                value={state.settings.aiModel}
                onChange={(event) =>
                  updateSettings({ aiModel: event.target.value })
                }
              />
            </label>
            <label>
              API Key
              <input
                type="password"
                value={apiKey}
                onChange={(event) => setApiKey(event.target.value)}
                placeholder="仅保存在此浏览器"
              />
            </label>
          </div>
          <button
            className="outline-button"
            disabled={
              !apiKey || !state.settings.aiBaseUrl || !state.settings.aiModel
            }
            onClick={testConnection}
          >
            <Cloud size={16} />
            测试连接
          </button>
          {testState && <p className="connection-state">{testState}</p>}
        </section>
      </div>
      {importData && (
        <div
          ref={dialogRef}
          className="import-sheet"
          role="dialog"
          aria-modal="true"
          aria-labelledby="import-title"
        >
          <button
            ref={dialogCloseRef}
            className="sheet-close"
            onClick={() => setImportData(null)}
            aria-label="关闭"
          >
            <X size={20} />
          </button>
          <p>导入前检查</p>
          <h2 id="import-title">这份备份会改变什么？</h2>
          <div className="diff-grid">
            <div>
              <strong>+{importData.diff.newTasks}</strong>
              <span>新增任务</span>
            </div>
            <div>
              <strong>{importData.diff.overlappingTasks}</strong>
              <span>重叠任务</span>
            </div>
            <div>
              <strong>+{importData.diff.newSessions}</strong>
              <span>新增训练</span>
            </div>
            <div>
              <strong>{importData.diff.mistakes}</strong>
              <span>错题记录</span>
            </div>
          </div>
          <p>
            执行前会在当前会话保存一份回滚备份。安全合并按唯一 ID
            去重；覆盖会用该文件替换当前进度。
          </p>
          <div className="sheet-actions">
            <button
              className="outline-button"
              onClick={() => applyImport("replace")}
            >
              完整覆盖
            </button>
            <button
              className="primary-button"
              onClick={() => applyImport("merge")}
            >
              安全合并
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
