// Decorative landscape for each country. The illustrations depict no particular school.
export default function DirectoryLandscape({ japan }) {
  return (
    <svg
      className="directory-landscape"
      aria-hidden="true"
      viewBox="0 0 590 178"
      fill="none"
      stroke="#315648"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle
        cx={japan ? 362 : 387}
        cy={japan ? 62 : 53}
        r="33"
        fill={japan ? '#e7724e' : '#eba449'}
        stroke="none"
      />
      <g stroke="#93a897" strokeWidth="1.5">
        <path d="M78 66h79m-63-6h29m294-27h77m-34-7h49M178 28h28m-15 6h48" />
      </g>
      <path d="m124 34q9-1 13 6q3-6 11-7m228 52q7-1 10 4q4-5 10-5" />
      {japan ? (
        <>
          <path
            fill="#c1d3c2"
            d="M116 134Q237 94 279 27l29 1q41 60 151 99l-119 18Z"
          />
          <path
            fill="#faf8f2"
            d="M239 73q27-27 40-46l29 1q13 19 42 45l-28-14 3 11-17-15-8 10-12-12-25 22 6-16Z"
          />
          <path
            d="m241 83-24 18m61-30-8 11m45-11 23 24m-6-17 25 19"
            stroke="#71907b"
          />
          <g stroke="#47695b" fill="#f8e8cf">
            <path d="M430 135V82h59v53zM439 76v-9h41v9z" />
            <path d="M459 44V29m-3 10h6m-6-6h6" />
            {[0, 1, 2].map((i) => (
              <g
                key={i}
                transform={
                  'translate(459 ' +
                  (45 + i * 24) +
                  ') scale(' +
                  (0.79 + i * 0.12) +
                  ')'
                }
              >
                <path d="M-21 13h42v15h-42zM-13 13v15m26-15v15M0 13v15" />
                <path
                  fill="#33584b"
                  d="M0-4q18 15 40 15q-7 6-39 6t-41-6Q-19 11 0-4Z"
                />
              </g>
            ))}
          </g>
        </>
      ) : (
        <>
          <path
            d="M135 126q67-26 113-23 36 3 97-18t146 14l63 45"
            fill="#ced9c8"
            stroke="#8aa18e"
          />
          <path
            fill="#f6d7b4"
            d="M212 141V90h15v51m4-5V77h14v59m4 4v-30h20v31m10-1V86h16v54m4 0V71h9V60h8v11h7v69"
          />
          <path d="M235 85v16m5-16v16m43-6v20m6-20v20m20-35v16m6-16v16m-3-36V48" />
          <g stroke="#bb502e">
            <path
              d="M115 129Q151 113 187 43Q275 201 363 33Q408 105 523 125"
              strokeWidth="2.8"
            />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={
                  'M' +
                  (200 + i * 13) +
                  ' ' +
                  Math.round(
                    43 +
                      316 * ((13 + i * 13) / 176) -
                      326 * ((13 + i * 13) / 176) ** 2,
                  ) +
                  'V132'
                }
                strokeWidth="1.3"
              />
            ))}
            <path d="M99 130q208-5 414 0v6q-219-4-414 0Z" fill="#f2af82" />
            {[187, 363].map((x, i) => (
              <g
                key={x}
                transform={'translate(' + x + ' ' + (i ? -10 : 0) + ')'}
              >
                <path
                  fill="#e7956f"
                  d="M-8 153V41h5v112m6 0V41h5v112M-3 53h6v5h-6zM-3 82h6v6h-6zM-3 114h6v5h-6z"
                />
              </g>
            ))}
          </g>
        </>
      )}
      <path
        fill="#dae2cd"
        d="M12 167q87-55 197-40t166 8q120-45 203 27Z"
        stroke="none"
      />
      <path d="M9 167q103-62 223-36m141 5q106-43 189 13" stroke="#829d7f" />
      <path fill="#faf8f2" stroke="none" d="M166 167q85-40 166-27t245 26Z" />
      <path d="M139 167q89-44 199-26t185 26m-479 0h533" />
      {[
        [86, 159, 0.83],
        [131, 160, 1.16],
        [160, 165, 0.66],
        [523, 162, 1.07],
        [553, 164, 0.61],
      ].map(([x, y, k], i) => (
        <g
          key={x}
          transform={'translate(' + x + ' ' + y + ') scale(' + k + ')'}
        >
          <path
            fill={i === 1 ? '#edb26c' : i % 2 ? '#719478' : '#a5bc94'}
            d="M-2-19c-15 4-23-10-17-22-4-12 7-30 18-29 13-2 21 14 19 27 10 14-2 30-20 24Z"
          />
          <path d="M0 0v-49m0 18-9-8m9 13 10-11" />
        </g>
      ))}
      <path d="M223 167q30-16 86-20m-34 20q13-12 36-15" stroke="#bf6b40" />
      <path d="M177 165l-4-6m7 6 5-8m211 3-4-7m7 7 6-8m-353 9-3-5m6 5 5-7" />
    </svg>
  )
}
