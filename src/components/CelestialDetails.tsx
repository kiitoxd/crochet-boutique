export function CelestialDetails() {
  return <div className="celestial-details" aria-hidden="true">
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" focusable="false">
    <g className="constellation" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M75 110 150 155 210 100 265 145M935 465l65-48 62 30 55-72" />
      <circle cx="75" cy="110" r="2" /><circle cx="150" cy="155" r="2" /><circle cx="210" cy="100" r="2" /><circle cx="265" cy="145" r="2" />
      <circle cx="935" cy="465" r="2" /><circle cx="1000" cy="417" r="2" /><circle cx="1062" cy="447" r="2" /><circle cx="1117" cy="375" r="2" />
    </g>
    <g className="celestial-stars" fill="currentColor">
      <path d="M350 55q2 15 13 17-11 2-13 17-2-15-13-17 11-2 13-17Z" />
      <path d="M1100 90q3 21 18 24-15 3-18 24-3-21-18-24 15-3 18-24Z" />
      <path d="M760 520q2 16 13 18-11 2-13 18-2-16-13-18 11-2 13-18Z" />
      <path d="M85 435q2 13 11 15-9 2-11 15-2-13-11-15 9-2 11-15Z" />
      <path d="M470 175q2 16 13 18-11 2-13 18-2-16-13-18 11-2 13-18ZM895 195q2 13 11 15-9 2-11 15-2-13-11-15 9-2 11-15Z" />
      <path d="M170 300q2 14 12 16-10 2-12 16-2-14-12-16 10-2 12-16ZM550 490q2 14 12 16-10 2-12 16-2-14-12-16 10-2 12-16Z" />
      <circle cx="310" cy="345" r="3" /><circle cx="530" cy="95" r="3" /><circle cx="680" cy="450" r="3" /><circle cx="1140" cy="240" r="3" /><circle cx="430" cy="535" r="3" />
      <circle cx="35" cy="250" r="2" /><circle cx="290" cy="245" r="2" /><circle cx="620" cy="55" r="2" /><circle cx="850" cy="360" r="2" /><circle cx="1040" cy="540" r="2" />
    </g>
    </svg>
    <span className="shooting-star shooting-star-one" />
    <span className="shooting-star shooting-star-two" />
    <span className="shooting-star shooting-star-three" />
  </div>
}
