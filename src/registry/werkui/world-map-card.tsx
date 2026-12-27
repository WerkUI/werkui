import * as React from "react";
import { cn } from "@/lib/utils";

const columns = 144;
// One line per row of dots, north to south. "US19" is 19 dots of the United States, ".23" is 23 dots of sea.
// Made from Natural Earth (public domain). Countries that are too small for a dot get the nearest one.
const rows = `
.23 CA1 .4 CA1 .2 CA2 .2 CA1 .8 GL21 .31 RU3 .11 RU1 .1 RU5
.22 CA4 .6 CA1 .1 CA2 .1 CA1 .12 GL14 .30 RU1 .11 RU9 .1 RU1 .11 RU1
RU1 .8 US1 .15 CA5 .3 CA2 .2 CA7 .6 GL13 .30 RU1 .5 RU3 .1 RU21 .1 RU8
.6 US10 CA10 .1 CA1 .1 CA1 .3 CA1 .1 CA2 .1 CA1 .2 CA4 .7 GL10 .16 NO2 SE1 NO1 FI1 RU4 .4 RU1 .1 RU1 .1 RU4 .1 RU1 .1 RU34 .1 RU7
RU4 .4 US8 CA22 .4 CA5 .4 GL7 .7 IS1 .12 SE3 FI3 RU2 .1 RU1 .2 RU54
.8 US8 CA20 .1 CA1 .1 CA1 .3 CA3 .5 GL5 .8 IS1 .10 NO2 SE3 .1 FI3 RU59
.6 US10 CA18 .7 CA2 .10 GL2 .14 FO1 .4 NO3 SE2 AX1 .1 FI3 RU51 .1 RU1 .1 RU3
.9 US2 .7 CA17 .6 CA6 .27 NO2 SE3 .2 EE2 RU46 .7 RU2
.8 US1 .10 US1 CA17 .3 CA7 .23 GB1 .4 DK1 .1 SE1 .2 LV1 LT1 LV1 RU44 .7 RU3
.20 CA19 .1 CA9 .19 IE2 IM1 GB1 .3 DE3 PL3 BY4 RU11 KZ5 RU1 KZ1 RU25 .6 RU2
.21 CA29 .21 GB2 BE1 NL1 DE3 PL3 UA5 RU6 KZ1 RU4 KZ7 RU7 MN2 RU7 CN3 RU5
.22 CA1 US11 CA10 .1 CA1 .3 CA1 .20 GG1 JE1 FR2 LU1 LI1 DE1 AT1 CZ1 SK2 UA7 RU3 KZ16 MN11 CN6 RU4
.23 US15 CA6 US1 CA1 .1 CA1 .1 PM1 .22 FR2 CH2 IT1 SI1 HR1 HU1 RO3 MD1 .1 UA1 .1 RU5 .1 KZ12 CN3 MN11 CN7 RU1
.22 US17 CA2 US3 .27 FR1 AD1 FR1 MC1 .1 SM1 .1 HR1 BA1 RS1 BG2 .5 RU3 .1 KZ2 UZ3 KZ7 CN6 MN7 CN7 RU2 .3 JP1
.22 US21 .26 ES4 .3 VA1 IT1 AL1 ME1 MK1 GR2 TR1 .1 TR2 .1 TR1 GE2 AZ1 .2 TM2 UZ3 KZ1 KG3 CN20 KP1 .4 JP1
.23 US18 .27 PT1 ES3 .6 IT1 XK1 GR1 .2 TR6 AM1 IR1 AZ1 .2 TM4 UZ1 TJ2 CN18 .3 KP1 .5 JP1
.23 US19 .30 DZ3 TN1 .1 MT1 .7 CY1 TR1 SY2 IQ1 IR6 TM2 AF3 PK1 CN18 .3 KR1 .2 JP2
.25 US15 .29 MA2 DZ4 TN1 .9 PS1 LB1 SY1 IQ2 IR6 AF4 PK2 IN2 CN16 .5 JP1
.25 MX1 .1 MX3 US9 .7 BM1 .21 MA2 DZ6 LY3 .1 LY2 EG1 .1 EG1 IL1 JO1 SA2 IQ2 IR6 AF2 PK3 IN2 CN17
.26 MX6 US2 .5 US1 .28 MA1 DZ7 LY6 EG4 SA5 KW1 IR5 PK4 IN3 NP2 CN4 IN1 CN10
.28 MX5 .6 US1 .26 MA1 EH2 DZ7 LY6 EG4 .1 SA4 BH1 QA1 .2 IR2 PK3 IN7 BD1 BT1 IN1 MM1 CN9
.29 MX4 .8 BS1 .24 EH1 MR2 ML2 DZ6 LY5 EG4 .1 SA6 AE1 OM1 .4 IN8 BD1 IN1 MM3 CN5 HK1 CN1 .1 TW1
.30 MX3 .3 MX1 .3 CU1 .2 TC1 .2 MF1 BL1 .17 MR5 ML2 DZ3 NE3 TD2 LY2 SD5 .1 SA6 OM2 .4 IN7 .2 MM3 CN1 VN2 .2 MO1
.30 MX4 .1 MX2 .2 KY1 .1 JM1 HT1 DO2 PR1 VI1 AI1 AG1 .17 MR4 ML4 NE4 TD4 SD5 .1 SA4 YE1 OM2 .6 IN5 .4 MM1 TH1 LA2 .1 CN1
.33 MX2 GT1 BZ1 HN1 .7 SX1 VG1 MS1 DM1 .13 CV1 .2 SN1 MR4 ML4 NE4 TD4 SD5 ER1 .1 YE4 .8 IN3 .7 MM1 TH2 LA1 .5 PH1 .9 MP1
.36 SV1 NI2 .5 AW1 .1 KN1 VC1 LC1 .16 SN2 ML4 BF1 NE5 TD4 SD6 ET1 ER1 YE2 .11 IN2 .7 MM1 TH1 KH2 VN1 .4 PH2 .7 GU1
.42 CO1 .1 CW1 .1 GD1 TT1 BB1 .16 GM1 GW1 GN2 ML1 BF2 BJ1 NG5 TD3 SD5 ET3 DJ1 .1 SO1 .10 IN2 .7 MM1 .1 KH1 VN2 .5 PH1
.38 CR1 PA1 .1 CO2 VE5 .19 SL1 GN1 CI2 GH1 TG1 NG4 CM1 TD2 CF1 SD1 SS4 ET4 SO2 .19 TH1 .10 PH1 .10 FM1
.41 CO3 VE4 GY1 .19 LR1 CI2 GH1 TG1 .1 NG2 CM2 CF5 SS3 ET4 SO2 .12 LK1 .7 TH1 .5 MY1 .6 PW1 .14 MH1
.41 CO4 VE1 BR2 GY1 SR1 FR1 BR1 .23 GQ1 CM2 CF1 CD5 UG2 KE1 ET1 KE1 SO2 .10 MV1 .9 ID1 MY1 .4 BN1 ID1
.4 KI1 .35 EC1 CO3 BR1 VE1 BR2 GY1 BR3 .22 ST1 .1 GQ1 GA1 CG1 CD5 UG2 KE2 SO2 .22 ID1 SG1 .2 MY1 ID2 .1 ID1
.40 EC2 PE1 CO1 BR8 .1 BR1 .22 GA2 CG1 CD4 RW1 TZ2 KE3 .22 ID3 .2 ID3 .1 ID1 .3 ID2 .12 NR1
.40 EC1 PE3 BR13 .19 CG2 CD5 BI1 TZ3 KE1 .6 SC1 .18 ID1 .4 ID1 .1 ID1 .5 ID2 PG2
.40 PE3 BR15 .19 AO2 CD5 TZ4 .12 IO1 .13 ID1 .12 ID1 PG3
.40 PE3 BR15 .19 AO4 CD3 ZM1 TZ3 .30 ID1 .1 ID1 .1 TL1 .5 PG1 .6 SB1
.41 PE3 BO2 BR11 .11 SH1 .9 AO4 CD1 ZM2 MW1 TZ2 .1 KM1 .34 AU1
.1 WF1 WS1 AS1 .10 PF1 .27 PE2 BO4 BR8 .21 AO4 ZM4 MW1 MZ2 .3 MG1 .32 AU3
.43 PE1 BO4 BR8 .21 AO4 ZM3 ZW1 MZ3 .2 MG2 .29 AU6 .2 AU1 .9 VU1 .3 FJ1
.4 NU1 .39 BO5 BR7 .21 NA3 BW2 ZW3 MZ2 .3 MG2 .29 AU10
.2 TO1 .5 CK1 .35 CL1 BO2 PY2 BR7 .21 NA3 BW3 ZW2 MZ1 .3 MG2 .4 MU1 .22 AU14 .6 NC1
.20 PN1 .23 CL1 AR3 PY2 BR4 .24 NA2 BW3 ZA2 MZ1 .3 MG2 .26 AU16
.44 CL1 AR4 PY1 AR1 BR2 .25 NA2 BW1 ZA3 SZ1 .33 AU15
.43 CL1 AR6 BR2 .27 NA1 ZA3 LS1 ZA1 .33 AU15 .6 NF1
.43 CL1 AR5 UY1 BR1 .28 ZA5 .34 AU15
.43 CL1 AR5 UY2 .28 ZA3 .36 AU3 .5 AU7
.43 CL1 AR5 .79 AU4
.43 CL1 AR4 .94 NZ1
.42 CL1 AR3 .84 AU1 .10 NZ1
.1 NZ1 .41 AR3 .94 NZ1
.43 AR2 .94 NZ1
.42 CL1 AR2 .54 TF1
.42 CL1 AR1 .4 FK1
.43 CL2 .12 GS1 .43 HM1`
  .trim()
  .split("\n");

/** The dots of each country as path data. A dot is a line without length that gets its shape from a round cap. */
const dots = new Map<string, string>();
rows.forEach((row, y) => {
  let x = 0;
  for (const [, code, length] of row.matchAll(/([A-Z-]{2}|\.)(\d+)/g)) {
    const end = x + Number(length);
    if (code !== ".") {
      let path = dots.get(code) ?? "";
      for (let i = x; i < end; i++) path += `M${i + 0.5} ${y + 0.5}h0`;
      dots.set(code, path);
    }
    x = end;
  }
});

export type WorldMapCountry = {
  /** ISO 3166 code with two letters, e.g. "US". */
  code: string;
  /** Name of the country. Read by screen readers and shown when you point at it. */
  label: string;
  /** Value next to the name, e.g. "12,430 sessions". */
  value?: string;
};

export type WorldMapProps = Omit<React.ComponentProps<"svg">, "children"> & {
  /** Countries to highlight. */
  countries: WorldMapCountry[];
};

/** A dotted world map with highlighted countries. Plain SVG, no map library. */
export function WorldMap({ countries, className, ...props }: WorldMapProps) {
  const active = new Map(countries.map((c) => [c.code.toUpperCase(), c]));
  const text = (c: WorldMapCountry) => (c.value ? `${c.label}: ${c.value}` : c.label);
  const rest = [...dots].filter(([code]) => !active.has(code)).map(([, path]) => path);

  return (
    <svg
      viewBox={`0 0 ${columns} ${rows.length}`}
      role="img"
      aria-label={`World map. Highlighted: ${countries.map(text).join(", ")}`}
      fill="none"
      strokeWidth={0.72}
      strokeLinecap="round"
      className={cn("h-auto w-full", className)}
      {...props}
    >
      <path d={rest.join("")} className="stroke-muted-foreground/30" />
      {[...active].map(([code, country], i) => (
        <path
          key={code}
          d={dots.get(code)}
          style={{ transitionDelay: `${i * 120}ms` }}
          className="stroke-chart-1 transition-opacity duration-700 motion-reduce:transition-none starting:opacity-0"
        >
          <title>{text(country)}</title>
        </path>
      ))}
    </svg>
  );
}

export type WorldMapCardProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  title: React.ReactNode;
  /** Countries to highlight. */
  countries: WorldMapCountry[];
  /** Small line under the map. */
  caption?: React.ReactNode;
  /** Slot at the top right, e.g. a filter. */
  action?: React.ReactNode;
};

/** A dotted world map in a card, for sessions, users or sales by country. */
export function WorldMapCard({ title, countries, caption, action, className, ...props }: WorldMapCardProps) {
  return (
    <div
      className={cn("flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-sm sm:p-5", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-medium">{title}</h3>
        {action}
      </div>
      <WorldMap countries={countries} />
      {caption ? <p className="text-center text-xs text-muted-foreground">{caption}</p> : null}
    </div>
  );
}
