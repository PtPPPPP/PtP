"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  BookOpen,
  CircleCheck,
  ClipboardList,
  Droplets,
  Leaf,
  Package,
  Plus,
  RotateCcw,
  ShoppingBasket,
  Sprout,
  X,
} from "lucide-react";
import { BackLink } from "@/components/back-link";
import styles from "./farm.module.css";

const kinds = ["采收", "施肥", "灌溉", "播种", "除草", "其他"] as const;
type Kind = (typeof kinds)[number];
const icons = {
  采收: ShoppingBasket,
  施肥: Package,
  灌溉: Droplets,
  播种: Sprout,
  除草: Leaf,
  其他: BookOpen,
};

type Task = { id: number; title: string; due: string; done: boolean };
type Entry = {
  id: number;
  kind: Kind;
  when: string;
  detail: string;
  income: number;
  cost: number | null;
  taskId?: number;
};

// 与云寻的访客演示一致，金额以分为单位。
const initialTasks: Task[] = [
  { id: 1, title: "复查墒情", due: "昨天", done: false },
  { id: 2, title: "整理采收账目", due: "今天", done: false },
];
const initialEntries: Entry[] = [
  {
    id: 3,
    kind: "采收",
    when: "昨天",
    detail: "300 kg × 2 元/kg",
    income: 60000,
    cost: 0,
  },
  {
    id: 2,
    kind: "施肥",
    when: "60 天前",
    detail: "肥料",
    income: 0,
    cost: 8000,
  },
  {
    id: 1,
    kind: "播种",
    when: "95 天前",
    detail: "苗款",
    income: 0,
    cost: 12000,
  },
];

const currency = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 });
function money(cents: number) {
  return "¥" + currency.format(cents / 100);
}

type Editor = { type: "task" } | { type: "record"; task?: Task };

export function FarmDemo() {
  const [tasks, setTasks] = useState(initialTasks);
  const [entries, setEntries] = useState(initialEntries);
  const [editor, setEditor] = useState<Editor | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const income = entries.reduce((sum, item) => sum + item.income, 0);
  const cost = entries.reduce((sum, item) => sum + (item.cost ?? 0), 0);
  const missing = entries.filter((item) => item.cost === null).length;
  const completed = tasks.filter((task) => task.done).length;

  function open(form: Editor) {
    setEditor(form);
    if (!dialog.current?.open) {
      dialog.current?.showModal();
    }
  }

  function close() {
    dialog.current?.close();
    setEditor(null);
  }

  return (
    <div className={styles.farm}>
      <div className={styles.toolbar}>
        <BackLink href="/projects/yunxun" label="返回项目详情" />
        <button
          onClick={() => {
            setTasks(initialTasks);
            setEntries(initialEntries);
          }}
        >
          <RotateCcw size={15} />
          重置演示
        </button>
      </div>
      <section className={styles.overview} aria-label="本茬概况">
        <header className={styles.field}>
          <p>
            <Sprout size={19} />
            云寻智慧农业工作台
          </p>
          <h1>演示菜地 · 番茄</h1>
          <p>2 亩　/　壤土　/　滴灌</p>
        </header>
        <dl className={styles.metrics} aria-live="polite">
          <div>
            <dt>本茬收入</dt>
            <dd>{money(income)}</dd>
          </div>
          <div>
            <dt>本茬支出</dt>
            <dd>{money(cost)}</dd>
          </div>
          <div>
            <dt>收支差额</dt>
            <dd>{money(income - cost)}</dd>
          </div>
          <div>
            <dt>亩均差额</dt>
            <dd>{money((income - cost) / 2)}</dd>
          </div>
        </dl>
      </section>
      <p className={styles.note}>
        示例数据仅在当前页面生效，刷新后重置。
        {missing > 0 && (
          <strong>有 {missing} 笔费用未填，暂未计入支出。</strong>
        )}
      </p>

      <div className={styles.columns}>
        <section>
          <header className={styles.heading}>
            <h2>
              <ClipboardList size={20} />
              农事待办
            </h2>
            <button onClick={() => open({ type: "task" })}>
              <Plus size={16} />
              添加待办
            </button>
          </header>
          <p className={styles.progress} aria-live="polite">
            已完成 {completed} / {tasks.length}
          </p>
          <progress
            value={completed}
            max={tasks.length}
            aria-label="待办完成进度"
          />
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <label className={styles.task}>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() =>
                      setTasks(
                        tasks.map((item) =>
                          item.id === task.id
                            ? { ...item, done: !item.done }
                            : item,
                        ),
                      )
                    }
                  />
                  <span>{task.title}</span>
                </label>
                {entries.some((item) => item.taskId === task.id) ? (
                  <small>已入账</small>
                ) : task.done ? (
                  <button onClick={() => open({ type: "record", task })}>
                    记入台账
                  </button>
                ) : (
                  <small
                    className={
                      task.due === "昨天" ? styles.alertBadge : undefined
                    }
                  >
                    {task.due === "昨天" ? "逾期 1 天" : task.due}
                  </small>
                )}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <header className={styles.heading}>
            <h2>
              <BookOpen size={20} />
              农事台账
            </h2>
            <button
              className={styles.primary}
              onClick={() => open({ type: "record" })}
            >
              <Plus size={17} />
              记一笔
            </button>
          </header>
          <ul>
            {entries.map((entry) => {
              const Icon = icons[entry.kind];
              return (
                <li key={entry.id}>
                  <span className={styles.icon}>
                    <Icon size={19} />
                  </span>
                  <div className={styles.item}>
                    {entry.kind}
                    <small>
                      {[entry.when, entry.detail].filter(Boolean).join(" · ")}
                    </small>
                  </div>
                  <div className={styles.amount}>
                    {entry.kind === "采收" && (
                      <span>+{money(entry.income)}</span>
                    )}
                    {entry.cost === null ? (
                      <small className={styles.alertBadge}>费用未填</small>
                    ) : (
                      (entry.cost > 0 || entry.kind !== "采收") && (
                        <span className={styles.expense}>
                          {entry.cost > 0 && "−"}
                          {money(entry.cost)}
                        </span>
                      )
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="editor-title"
        onCancel={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {editor && (
          <FarmForm
            editor={editor}
            close={close}
            addTask={(title) =>
              setTasks([
                ...tasks,
                { id: tasks.length + 1, title, due: "今天", done: false },
              ])
            }
            addEntry={(entry) =>
              setEntries([
                { ...entry, id: entries.length + 1, when: "今天" },
                ...entries,
              ])
            }
          />
        )}
      </dialog>
    </div>
  );
}

function FarmForm({
  editor,
  close,
  addTask,
  addEntry,
}: {
  editor: Editor;
  close: () => void;
  addTask: (title: string) => void;
  addEntry: (entry: Omit<Entry, "id" | "when">) => void;
}) {
  const task = editor.type === "record" ? editor.task : undefined;
  const [kind, setKind] = useState<Kind>(task ? "其他" : "采收");

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const note = String(fields.get("note")).trim();
    if (editor.type === "task") {
      addTask(note);
    } else {
      const weight = Number(fields.get("weight"));
      const price = Number(fields.get("price"));
      const cost = fields.get("cost");
      const harvest =
        kind === "采收" ? weight + " kg × " + price + " 元/kg" : "";
      addEntry({
        kind,
        taskId: task?.id,
        detail: [harvest, note].filter(Boolean).join(" · "),
        income: Math.round(
          (Math.round(weight * 100) * Math.round(price * 100)) / 100,
        ),
        cost: cost === "" ? null : Math.round(Number(cost) * 100),
      });
    }
    close();
  }

  return (
    <form onSubmit={save}>
      <header className={styles.heading}>
        <h2 id="editor-title">
          {editor.type === "task" ? "添加待办" : "记一笔农活"}
        </h2>
        <button type="button" onClick={close} aria-label="关闭">
          <X size={20} />
        </button>
      </header>
      <p>演示菜地 · 番茄 · 今天</p>
      {editor.type === "record" && (
        <>
          <div className={styles.kinds} role="group" aria-label="农活类型">
            {kinds.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={kind === value}
                onClick={() => setKind(value)}
              >
                {value}
              </button>
            ))}
          </div>
          {kind === "采收" && (
            <div className={styles.pair}>
              <label>
                产量（kg）
                <input
                  type="number"
                  inputMode="decimal"
                  name="weight"
                  min="0.01"
                  max="99999"
                  step="0.01"
                  required
                  placeholder="如 100"
                />
              </label>
              <label>
                单价（元/kg）
                <input
                  type="number"
                  inputMode="decimal"
                  name="price"
                  min="0"
                  max="9999"
                  step="0.01"
                  required
                  placeholder="如 2.5"
                />
              </label>
            </div>
          )}
          <label>
            费用（元）
            <input
              type="number"
              inputMode="decimal"
              name="cost"
              min="0"
              max="999999"
              step="0.01"
              placeholder="可留空，无费用填 0"
            />
          </label>
        </>
      )}
      <label>
        {editor.type === "task" ? "待办内容" : "备注（选填）"}
        <input
          name="note"
          maxLength={40}
          defaultValue={task?.title}
          required={editor.type === "task"}
          pattern={editor.type === "task" ? ".*\\S.*" : undefined}
          title="请填写具体内容"
          placeholder={
            editor.type === "task" ? "如 检查滴灌管" : "补充农活细节"
          }
        />
      </label>
      <button className={styles.primary} type="submit">
        <CircleCheck size={17} />
        {editor.type === "task" ? "保存待办" : "保存记录"}
      </button>
    </form>
  );
}
