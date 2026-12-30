import frame from "./plate.module.css";
import s from "./towork.module.css";

const TASKS = [
  { key: "LUNA-11", title: "Definir el flujo de acceso", priority: "p1", who: "A", state: "Hecha", done: true },
  { key: "LUNA-12", title: "Tablero en el celular", priority: "p2", who: "M", state: "En curso", live: true },
  { key: "LUNA-13", title: "Atajos de teclado", priority: "p3", who: "A", state: "Por hacer" },
  { key: "LUNA-14", title: "Trabajar sin conexión", priority: "p1", who: "R", state: "Por hacer" },
  { key: "LUNA-15", title: "Revisar los permisos", priority: "p2", who: "M", state: "Por hacer", fresh: true },
] as const;

/**
 * to-work on an invented project, Luna: the team's task list with one task being finished,
 * Claude adding the last one from a terminal through the app's MCP server, and the
 * project's progress. Awake, the terminal writes, the task arrives and the bar moves.
 */
export function ToWork() {
  return (
    <div className={s.root}>
      <div className={`${frame.frag} ${s.board}`}>
        <span className={s.head}>
          <span className={s.dot} />
          <span className={s.project}>Luna</span>
          <span className={s.tabs}>
            <span className={s.on}>Lista</span>
            <span>Tablero</span>
            <span>Diagramas</span>
          </span>
          <span className={s.search}>Ctrl K</span>
        </span>
        {TASKS.map((task) => (
          <span
            key={task.key}
            className={`${s.task} ${"done" in task ? s.done : ""} ${"live" in task ? s.live : ""} ${"fresh" in task ? s.fresh : ""}`}
          >
            <span className={`${s.check} ${s[task.priority]}`} />
            <span className={s.title}>{task.title}</span>
            <span className={s.key}>{task.key}</span>
            <span className={s.state}>
              <span>{task.state}</span>
              {"live" in task && <span>Hecha</span>}
            </span>
            <span className={s.who}>{task.who}</span>
          </span>
        ))}
        <span className={s.add}>
          <b>+</b> Agregar tarea
        </span>
      </div>

      <div className={`${frame.frag} ${s.terminal}`}>
        <span className={s.lights}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.prompt}>
          <span className={s.typed}>&gt; agrega «Revisar los permisos» a Luna</span>
        </span>
        <span className={s.call}>● to-work · create_ticket</span>
        <span className={s.ok}>✓ LUNA-15 creada, P2, para M</span>
      </div>

      <div className={`${frame.frag} ${s.progress}`}>
        <span className={s.label}>Avance de Luna</span>
        <span className={s.figure}>
          8<small>/12</small>
        </span>
        <span className={s.track}>
          <i />
        </span>
      </div>
    </div>
  );
}
