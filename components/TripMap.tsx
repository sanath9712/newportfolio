/* A drawn picture of what Plan My Trip does: a day of stops, planned around where you are. */
const stops = [
  { time: "9:00", name: "Coffee by the river" },
  { time: "10:30", name: "Old town walk" },
  { time: "13:00", name: "Museum", now: true },
  { time: "17:30", name: "Sunset viewpoint" },
];

function Pin({ x, y, n, now }: { x: number; y: number; n: number; now?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className={now ? "hot" : "main"} d="M0 0C-5-9-15-15-15-27a15 15 0 1 1 30 0C15-15 5-9 0 0Z" />
      <text className="num" y="-21.5" textAnchor="middle">{n}</text>
    </g>
  );
}

export default function TripMap() {
  return (
    <svg className="trip" viewBox="0 0 640 360" role="img" preserveAspectRatio="xMidYMid slice" aria-label="Drawing of a city map with a route between four stops, beside a phone showing the plan for the day">
      <rect className="land" width="640" height="360" />
      <path className="park" d="M-10 238c60-26 118-14 150 22s18 78-8 110H-10ZM232-10h128c10 40-8 74-52 82s-86-26-76-82Z" />
      <path className="river" d="M-20 118C70 70 128 138 206 150S330 118 392 176s70 118 180 124 90 20 120 10" />
      <g className="roads">
        <path d="M-10 44 420 372M84-10 252 370M-10 196 440-10M160 370 470 60M-10 316 460 236M330-10 420 370" />
      </g>
      <path className="route" d="M62 268C96 214 104 196 138 186S214 214 246 190 262 116 312 104" />
      <Pin x={62} y={268} n={1} />
      <Pin x={138} y={186} n={2} />
      <Pin x={246} y={190} n={3} now />
      <Pin x={312} y={104} n={4} />
      <circle className="halo" cx="192" cy="204" r="20" />
      <circle className="you" cx="192" cy="204" r="8" />
      <g transform="translate(404 34)">
        <rect className="shell" width="194" height="380" rx="30" />
        <rect className="screen" x="8" y="8" width="178" height="364" rx="23" />
        <rect className="shell" x="70" y="17" width="54" height="13" rx="6.5" />
        <text className="day" x="24" y="66">Saturday</text>
        {stops.map((s, i) => (
          <g key={s.name} transform={`translate(18 ${84 + i * 60})`}>
            {s.now && <rect className="next" width="158" height="50" rx="13" />}
            <circle className={s.now ? "hot" : "main"} cx="17" cy="25" r="5" />
            <text className="time" x="32" y="21">{s.now ? `${s.time}, up next` : s.time}</text>
            <text className="stop" x="32" y="37">{s.name}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
