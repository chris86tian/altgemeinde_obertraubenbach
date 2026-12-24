const Haus = ({ x, y, b = 70, h = 34, d = 34, tuer }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={b} height={h} className="wand" y={-h} />
    <path d={`M-6 ${-h} L${b * 0.16} ${-h - d} H${b * 0.84} L${b + 6} ${-h} Z`} className="dach" />
    {[0.2, 0.45, 0.7].map(f => <rect key={f} x={b * f} y={-h + 9} width="8" height="10" className="fenster" />)}
    {tuer && <rect x={b * 0.44} y={-15} width="10" height="15" className="fenster" />}
  </g>
)
const Erle = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-2.5" y="-24" width="5" height="24" className="stamm" />
    <path d="M0-78C20-72 25-46 17-28 11-17-11-17-17-28-25-46-20-72 0-78Z" className="baum" />
  </g>
)
export default function Landschaft() {
  return (
    <svg className="landschaft" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" role="img"
      aria-label="Gezeichnete Landschaft mit Dorf, Kapelle, Gutsschloss und Bach">
      <path className="berg1" d="M0 190C130 120 240 150 350 125 470 95 560 60 690 96 820 130 930 70 1050 92 1120 105 1170 130 1200 125V420H0Z" />
      <path className="berg2" d="M0 250C160 195 300 215 450 190 610 165 730 215 880 180 1010 150 1110 185 1200 172V420H0Z" />
      <path className="feld" d="M0 300C200 250 380 262 560 252 760 240 960 232 1200 262V420H0Z" />
      <path className="furche" d="M60 420C160 350 250 310 380 282M170 420C250 356 330 316 440 284M1160 420C1090 350 1010 306 900 274M1060 420C1010 356 950 312 850 276" />
      <path className="bach" d="M700 244C640 262 668 280 720 290 800 306 772 326 690 336 560 352 500 368 470 420H820C790 384 812 362 860 342 930 314 860 292 780 280 728 272 716 258 722 243Z" />
      <Haus x={420} y={284} b={62} h={28} d={28} />
      <Haus x={505} y={274} b={54} h={26} d={26} />
      <Haus x={340} y={314} b={92} h={36} d={40} tuer />
      <g transform="translate(590 272)">
        <rect x="0" y="-32" width="46" height="32" className="wand" />
        <path d="M-4-32 23-56 50-32Z" className="dach" />
        <rect x="-22" y="-62" width="22" height="62" className="wand" />
        <path d="M-25-62C-30-76-17-80-14-88-13-92-12-98-11-104-10-98-9-92-8-88-5-80 8-76 3-62Z" className="dach" />
        <rect x="-15" y="-50" width="8" height="12" className="fenster" />
        <rect x="14" y="-22" width="7" height="12" className="fenster" /><rect x="29" y="-22" width="7" height="12" className="fenster" />
      </g>
      <g transform="translate(920 292)">
        <rect y="-58" width="128" height="58" className="wand" />
        <path d="M-7-58 26-100H102L135-58Z" className="dach" />
        {[14, 38, 82, 106].map(x => <g key={x}><rect x={x} y="-49" width="9" height="13" className="fenster" /><rect x={x} y="-24" width="9" height="13" className="fenster" /></g>)}
        <rect x="60" y="-49" width="9" height="13" className="fenster" />
        <path d="M57 0V-17a8 8 0 0 1 16 0V0Z" className="fenster" />
      </g>
      <Erle x={662} y={288} s={0.8} /><Erle x={812} y={300} s={0.95} /><Erle x={575} y={372} s={1.3} /><Erle x={892} y={352} s={1.2} />
      <Erle x={262} y={304} s={0.9} /><Erle x={1100} y={290} s={0.9} /><Erle x={1128} y={296} s={1.1} />
    </svg>
  )
}
