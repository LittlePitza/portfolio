import type { CSSProperties, ReactNode } from "react";

/*
 * The six projects as machines, drawn with the same shapes as Perilla (docs/06-marca.md): solid
 * ink bodies, paper windows, one accent, round ends, and one knob whose pointer is the quiff.
 * They sit on the project's colour, which `--mat` holds; `--pop` is the accent that reads on it.
 */
const K = "var(--color-ink)";
const W = "var(--color-paper)";
const P = "var(--pop)";
const word = { fontFamily: "var(--font-archivo), system-ui, sans-serif", fontWeight: 800 } as const;
/** What a part leaves behind in the body when it comes out. */
const H = "var(--socket)";
/** Where one solid passes in front of another, a line of the background keeps them apart. */
const gap = { stroke: "var(--mat)", strokeWidth: 14, paintOrder: "stroke" } as const;

interface PartProps {
  /** Its name in the legend of the machine taken apart. */
  name?: string;
  /** Its number in that legend, and where on the drawing the number goes. */
  mark?: readonly [number, number, number];
  /** Where it goes when the machine comes apart, in the drawing's units. */
  to?: readonly [number, number];
  /** How near it is: near parts move more with the pointer. */
  near?: number;
  children: ReactNode;
}

function Part({ name, mark, to = [0, 0], near = 0, children }: PartProps) {
  return (
    <g data-part={name ?? ""} style={{ "--dx": to[0], "--dy": to[1], "--near": near } as CSSProperties}>
      {children}
      {mark && (
        <g data-mark={mark[0]} transform={`translate(${mark[1]} ${mark[2]})`}>
          <g>
            <circle r={27} fill={K} stroke={W} strokeWidth={6} />
            <text y={11} textAnchor="middle" fontSize={32} fill={W} {...word}>
              {mark[0]}
            </text>
          </g>
        </g>
      )}
    </g>
  );
}

const Bar = ({ x, y, w, h = 14, fill = K }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
);

const Tick = ({ x, y, size = 1, stroke = W }: { x: number; y: number; size?: number; stroke?: string }) => (
  <path
    d={`M${x - 9 * size} ${y + 1 * size}l${6.5 * size} ${6.5 * size}L${x + 10 * size} ${y - 7 * size}`}
    fill="none"
    stroke={stroke}
    strokeWidth={6 * size}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/** The pointer of every knob: Perilla's quiff. */
const Quiff = ({
  x,
  y,
  size = 1,
  turn = 0,
  move,
  fill = K,
}: {
  x: number;
  y: number;
  size?: number;
  turn?: number;
  move?: string;
  fill?: string;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <g data-move={move}>
      <path
        data-needle="perilla"
        transform={`scale(${size})`}
        d="M-20 0C-20-13-11-19-6-29C-2-37-1-45-4-55C11-49 19-38 19.500-25C19.800-16 20-9 20 0A20 20 0 0 1-20 0Z"
        fill={fill}
      />
      <path data-needle="initials" transform={`scale(${size})`} d="M-18 15V-49H-3V0H18V15Z" fill={fill} />
    </g>
  </g>
);

const dots = (count: number, from: number, to: number, radius: number, x: number, y: number) =>
  Array.from({ length: count }, (_, index) => {
    const angle = ((from + ((to - from) * index) / (count - 1)) * Math.PI) / 180;
    return [
      Math.round((x + radius * Math.sin(angle)) * 10) / 10,
      Math.round((y - radius * Math.cos(angle)) * 10) / 10,
    ] as const;
  });

const ToWork = () => (
  <>
    <Part name="module" mark={[3, 706, 340]} to={[92, 70]} near={3}>
      <path d="M560 190H640Q706 190 706 256V350" fill="none" stroke={K} strokeWidth={18} strokeLinecap="round" />
      <rect x={636} y={340} width={140} height={176} rx={44} fill={K} />
      <circle cx={706} cy={410} r={42} fill={W} />
      <path
        d="M692 393L710 410L692 427"
        fill="none"
        stroke={K}
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g data-move="blink">
        <Bar x={678} y={470} w={56} fill={P} />
      </g>
    </Part>
    <Part near={1}>
      <rect x={54} y={84} width={540} height={432} rx={76} fill={K} />
      <rect x={98} y={128} width={274} height={344} rx={40} fill={H} />
      <circle cx={484} cy={232} r={72} fill={H} />
    </Part>
    <Part name="screen" mark={[1, 235, 128]} to={[-130, -110]} near={2}>
      <rect x={98} y={128} width={274} height={344} rx={40} fill={W} />
      {[
        [178, 128],
        [256, 96],
        [334, 136],
      ].map(([y, w]) => (
        <g key={y}>
          <circle cx={146} cy={y} r={21} fill={P} />
          <Tick x={146} y={y!} stroke={K} />
          <Bar x={186} y={y! - 8} w={w!} h={16} />
        </g>
      ))}
      <circle cx={146} cy={412} r={17} fill={W} stroke={K} strokeWidth={8} />
      <g data-move="pop">
        <circle cx={146} cy={412} r={21} fill={P} />
        <Tick x={146} y={412} stroke={K} />
      </g>
      <Bar x={186} y={404} w={84} h={16} />
    </Part>
    <Part near={1}>
      {dots(9, -126, 126, 94, 484, 232).map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index < 7 ? 7 : 5} fill={index < 7 ? P : W} />
      ))}
    </Part>
    <Part name="dial" mark={[2, 548, 180]} to={[96, -150]} near={4}>
      <circle cx={484} cy={232} r={72} fill={W} />
      <Quiff x={484} y={234} size={1} turn={62} move="swing" />
    </Part>
    <Part near={2}>
      <g data-move="press">
        <rect x={412} y={376} width={144} height={92} rx={46} fill={P} />
        <Tick x={484} y={422} size={2} stroke={K} />
      </g>
    </Part>
  </>
);

const ToPlanner = () => (
  <>
    <Part name="page" mark={[1, 60, 300]} to={[-70, -60]} near={1}>
      <path d="M104 44H330L430 144V446Q430 490 386 490H104Q60 490 60 446V88Q60 44 104 44Z" fill={W} />
      <path d="M330 44V108Q330 144 366 144H430Z" fill={K} />
      <Bar x={104} y={92} w={176} h={30} />
      <Bar x={104} y={146} w={120} />
      {[212, 284, 356].map((y, index) => (
        <g key={y}>
          <rect x={104} y={y} width={92} height={50} rx={25} fill={index === 1 ? P : K} />
          <circle
            cx={index === 2 ? 129 : 171}
            cy={y + 25}
            r={16}
            fill={W}
            data-move={index === 1 ? "slide" : undefined}
          />
          <Bar x={220} y={y + 17} w={[150, 118, 134][index]!} h={16} />
        </g>
      ))}
    </Part>
    <Part name="card" mark={[2, 746, 166]} to={[70, -90]} near={3}>
      <path d="M616 236V400" stroke={K} strokeWidth={18} />
      <rect x={486} y={64} width={260} height={204} rx={52} fill={K} />
      <circle cx={546} cy={126} r={26} fill={P} />
      <g data-move="pop">
        <Tick x={546} y={126} size={1.3} stroke={K} />
      </g>
      <Bar x={592} y={117} w={108} h={18} fill={W} />
      <Bar x={524} y={178} w={176} fill={W} />
      <Bar x={524} y={208} w={110} fill={W} />
    </Part>
    <Part name="display" mark={[3, 250, 464]} to={[40, 90]} near={4}>
      <rect x={250} y={386} width={496} height={156} rx={62} fill={K} {...gap} />
      <circle cx={316} cy={464} r={20} fill={P} data-move="blink" />
      <text x={360} y={493} fontSize={82} letterSpacing={-3} fill={W} {...word}>
        LUNA-21
      </text>
    </Part>
  </>
);

const Marketplace = () => (
  <>
    <Part to={[90, -10]} near={1}>
      <g data-move="feed">
        <path d="M612 300H752V528L729 510L705 528L682 510L659 528L635 510L612 528Z" fill={W} />
        <Bar x={688} y={352} w={42} />
        <Bar x={688} y={384} w={42} />
        <Bar x={688} y={432} w={42} h={22} fill={K} />
      </g>
    </Part>
    <Part name="hopper" mark={[1, 570, 70]} to={[0, -110]} near={2}>
      <path d="M206 50H562Q590 50 578 74L510 220H258L190 74Q178 50 206 50Z" fill={W} />
      <g>
        {[
          [262, 92, 22, P],
          [318, 100, 26, K],
          [378, 88, 20, K],
          [432, 104, 27, P],
          [494, 92, 22, K],
          [300, 154, 20, K],
          [352, 158, 25, P],
          [412, 164, 20, K],
          [464, 158, 23, K],
        ].map(([cx, cy, r, fill], index) => (
          <circle
            key={`${cx}`}
            cx={cx as number}
            cy={cy as number}
            r={r as number}
            fill={fill as string}
            data-move="drop"
            style={{ "--i": index } as CSSProperties}
          />
        ))}
      </g>
    </Part>
    <Part near={1}>
      <rect x={76} y={196} width={588} height={344} rx={84} fill={K} />
      <Bar x={122} y={440} w={250} h={26} fill={H} />
      <rect x={422} y={424} width={180} height={78} rx={39} fill={H} />
    </Part>
    <Part near={2}>
      <rect x={122} y={242} width={250} height={136} rx={40} fill={W} />
      <text x={150} y={344} fontSize={96} fill={K} {...word}>
        $
      </text>
      <Bar x={226} y={284} w={112} h={20} />
      <Bar x={226} y={320} w={72} h={20} />
    </Part>
    <Part name="fader" mark={[2, 122, 453]} to={[-40, 150]} near={4}>
      <Bar x={122} y={440} w={250} h={26} fill={W} />
      <circle cx={262} cy={453} r={36} fill={P} data-move="slide" />
      <circle cx={262} cy={453} r={11} fill={K} data-move="slide" />
    </Part>
    <Part near={3}>
      {dots(9, -112, 112, 92, 512, 326).map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index < 6 ? 7 : 5} fill={index < 6 ? P : W} />
      ))}
      <circle cx={512} cy={326} r={70} fill={W} />
      <Quiff x={512} y={328} turn={36} move="swing" />
    </Part>
    <Part name="pay" mark={[3, 602, 463]} to={[80, 140]} near={4}>
      <g data-move="press">
        <rect x={422} y={424} width={180} height={78} rx={39} fill={P} />
        <Tick x={512} y={463} size={1.8} stroke={K} />
      </g>
    </Part>
  </>
);

const MeetScribe = () => (
  <>
    <Part name="paper" mark={[3, 672, 74]} to={[50, -120]} near={1}>
      <g data-move="rise">
        <rect x={452} y={34} width={220} height={170} rx={30} fill={W} />
        <Bar x={486} y={68} w={150} h={16} />
        <Bar x={486} y={98} w={110} h={16} />
        <Bar x={486} y={128} w={132} h={16} fill={P} />
      </g>
    </Part>
    <Part to={[-30, -110]} near={2}>
      <path d="M168 220V120" stroke={K} strokeWidth={20} />
      <circle cx={168} cy={94} r={58} fill={K} />
      <Bar x={134} y={70} w={68} fill={W} />
      <Bar x={134} y={94} w={68} fill={W} />
    </Part>
    <Part near={1}>
      <rect x={56} y={164} width={688} height={384} rx={96} fill={K} />
      <circle cx={232} cy={306} r={106} fill={H} />
      <circle cx={568} cy={306} r={106} fill={H} />
      <rect x={126} y={434} width={548} height={78} rx={39} fill={H} />
    </Part>
    <Part name="reels" mark={[1, 232, 200]} to={[0, -86]} near={3}>
      {[232, 568].map((x) => (
        <g key={x} transform={`translate(${x} 306)`}>
          <circle r={106} fill={W} />
          <g data-move="spin">
            {[0, 120, 240].map((angle) => (
              <circle key={angle} cy={-62} r={24} fill={K} transform={`rotate(${angle})`} />
            ))}
          </g>
          <circle r={22} fill={P} />
        </g>
      ))}
      <Bar x={372} y={268} w={56} h={18} fill={W} />
      <Bar x={372} y={306} w={56} h={18} fill={P} />
      <Bar x={372} y={344} w={56} h={18} fill={W} />
    </Part>
    <Part name="screen" mark={[2, 400, 434]} to={[0, 136]} near={4}>
      <rect x={126} y={434} width={548} height={78} rx={39} fill={W} />
      <g>
        {[16, 30, 46, 26, 40, 20, 34, 50, 28, 18, 38, 24, 44, 30, 16, 34, 22].map((height, index) => (
          <rect
            key={index}
            x={168 + index * 28}
            y={473 - height / 2}
            width={14}
            height={height}
            rx={7}
            fill={index % 5 > 2 ? P : K}
            data-move="level"
            style={{ "--i": index } as CSSProperties}
          />
        ))}
      </g>
    </Part>
  </>
);

const TiHub = () => (
  <>
    <Part near={1}>
      <path d="M232 250H568L668 498H132Z" fill={K} stroke={K} strokeWidth={96} strokeLinejoin="round" />
      <rect x={220} y={150} width={70} height={80} rx={20} fill={K} />
      <rect x={510} y={150} width={70} height={80} rx={20} fill={K} />
      <circle cx={384} cy={358} r={122} fill={H} />
    </Part>
    <Part name="handset" mark={[1, 400, 46]} to={[0, -130]} near={3}>
      <g data-move="ring">
        <path
          d="M150 46H650Q726 46 726 118V140Q726 182 684 182H594Q552 182 552 140V134H248V140Q248 182 206 182H116Q74 182 74 140V118Q74 46 150 46Z"
          fill={K}
          {...gap}
        />
        <Bar x={124} y={92} w={72} fill={W} />
        <Bar x={604} y={92} w={72} fill={W} />
      </g>
    </Part>
    <Part name="gauge" mark={[2, 384, 236]} to={[0, -86]} near={4}>
      <circle cx={384} cy={358} r={122} fill={W} />
      {dots(11, -130, 130, 98, 384, 358).map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index < 9 ? 8 : 11} fill={index < 9 ? K : P} />
      ))}
      <Quiff x={384} y={360} size={1.4} turn={48} move="swing" />
    </Part>
    <Part near={3}>
      {[
        [172, 330],
        [148, 424],
      ].map(([x, y]) => (
        <rect key={y} x={x} y={y} width={76} height={68} rx={24} fill={W} />
      ))}
      <rect x={188} y={346} width={44} height={26} rx={7} fill={K} />
      <Bar x={198} y={378} w={24} h={8} />
      <path
        d="M168 446L182 458L168 470"
        fill="none"
        stroke={K}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Bar x={188} y={466} w={20} h={8} />
    </Part>
    <Part name="ticket" mark={[3, 766, 384]} to={[90, 40]} near={5}>
      <g transform="translate(24 28)">
        <path
          d="M536 356H716Q742 356 742 382V424A24 24 0 0 0 742 472V514Q742 540 716 540H536Q510 540 510 514V472A24 24 0 0 0 510 424V382Q510 356 536 356Z"
          fill={W}
          {...gap}
        />
        <text x={552} y={436} fontSize={62} letterSpacing={-2} fill={K} {...word}>
          SLA
        </text>
        <Bar x={556} y={466} w={140} h={18} fill="rgb(20 20 20 / 0.16)" />
        <g data-move="fill">
          <Bar x={556} y={466} w={112} h={18} fill={P} />
        </g>
        <Bar x={556} y={498} w={84} h={12} />
      </g>
    </Part>
  </>
);

const Attendance = () => (
  <>
    <Part to={[-80, 0]} near={2}>
      <g data-move="out">
        <rect x={52} y={256} width={190} height={272} rx={34} fill={W} />
        {[300, 340, 380, 420, 460].map((y, index) => (
          <Bar key={y} x={82} y={y} w={index === 2 ? 40 : 62} h={16} fill={index === 2 ? P : K} />
        ))}
      </g>
    </Part>
    <Part near={1}>
      <path d="M170 266A230 230 0 0 1 630 266V486Q630 550 566 550H234Q170 550 170 486Z" fill={K} {...gap} />
      <circle cx={400} cy={254} r={172} fill={H} />
      <rect x={228} y={444} width={344} height={86} rx={43} fill={H} />
    </Part>
    <Part name="clock" mark={[1, 540, 154]} to={[0, -120]} near={3}>
      <circle cx={400} cy={254} r={172} fill={W} />
      {Array.from({ length: 12 }, (_, hour) => (
        <rect
          key={hour}
          x={394}
          y={hour % 3 ? 102 : 98}
          width={12}
          height={hour % 3 ? 16 : 34}
          rx={6}
          fill={K}
          transform={`rotate(${hour * 30} 400 254)`}
        />
      ))}
      <g transform="translate(400 254) rotate(180)">
        <g data-move="hand">
          <rect x={-8} y={-112} width={16} height={128} rx={8} fill={K} />
        </g>
      </g>
      <Quiff x={400} y={254} size={1.7} turn={-104} />
      <circle cx={400} cy={254} r={13} fill={P} />
    </Part>
    <Part name="days" mark={[2, 196, 487]} to={[0, 150]} near={4}>
      <rect x={228} y={444} width={344} height={86} rx={43} fill={K} />
      {Array.from({ length: 14 }, (_, day) => (
        <circle
          key={day}
          cx={250 + (day % 7) * 50}
          cy={466 + Math.floor(day / 7) * 42}
          r={14}
          fill={day === 5 ? P : day > 11 ? K : W}
          stroke={day === 5 ? P : W}
          strokeWidth={5}
        />
      ))}
    </Part>
    <Part name="lock" mark={[3, 766, 416]} to={[100, 20]} near={5}>
      <path
        d="M632 402V362A48 48 0 0 1 728 362V402"
        fill="none"
        stroke="var(--mat)"
        strokeWidth={48}
        data-move="shut"
      />
      <path d="M632 402V362A48 48 0 0 1 728 362V402" fill="none" stroke={K} strokeWidth={24} data-move="shut" />
      <rect x={594} y={394} width={172} height={146} rx={44} fill={K} {...gap} />
      <circle cx={680} cy={456} r={20} fill={P} />
      <Bar x={673} y={460} w={14} h={44} fill={P} />
    </Part>
  </>
);

export const drawings: Readonly<Record<string, () => ReactNode>> = {
  "to-work": ToWork,
  "to-planner": ToPlanner,
  marketplace: Marketplace,
  meetscribe: MeetScribe,
  "ti-hub": TiHub,
  attendance: Attendance,
};
