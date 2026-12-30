import frame from "./plate.module.css";
import s from "./toplanner.module.css";

/**
 * to-planner's one idea, on an invented page: the task written inside a document, the same
 * task as a card in to-work, and the single row both of them read. Awake, checking it on
 * the page finishes it on the card and in the row at the same moment.
 */
export function ToPlanner() {
  return (
    <div className={s.root}>
      <div className={`${frame.frag} ${s.page}`}>
        <span className={s.crumbs}>Equipo / Luna / Plan de lanzamiento</span>
        <span className={s.title}>Plan de lanzamiento</span>
        <span className={s.text}>Lo que falta para que Luna salga. Cada pendiente de esta página es una tarea de verdad.</span>
        <span className={s.heading}>Pendientes</span>
        <span className={`${s.item} ${s.checked}`}>
          <span className={s.box} />
          <span className={s.name}>Escribir la guía de inicio</span>
          <span className={s.chip}>LUNA-20</span>
        </span>
        <span className={`${s.item} ${s.live}`}>
          <span className={s.box} />
          <span className={s.name}>Probar la instalación</span>
          <span className={s.chip}>LUNA-21</span>
        </span>
        <span className={s.item}>
          <span className={s.box} />
          <span className={s.name}>Avisar al equipo</span>
          <span className={s.chip}>LUNA-22</span>
        </span>
        <span className={s.slash}>Escribe / para ver los bloques</span>
      </div>

      <div className={`${frame.frag} ${s.card}`}>
        <span className={s.app}>
          <i />
          to-work
        </span>
        <span className={s.cardTitle}>Probar la instalación</span>
        <span className={s.cardFoot}>
          <span>LUNA-21</span>
          <span className={s.status}>
            <span>En curso</span>
            <span>Hecha</span>
          </span>
        </span>
      </div>

      <div className={`${frame.frag} ${s.row}`}>
        <span className={s.rowHead}>
          <span>una fila</span>
          <span>dos apps</span>
        </span>
        <span className={s.cells}>
          <span>LUNA-21</span>
          <span className={s.status}>
            <span>en_curso</span>
            <span>hecha</span>
          </span>
        </span>
      </div>
    </div>
  );
}
