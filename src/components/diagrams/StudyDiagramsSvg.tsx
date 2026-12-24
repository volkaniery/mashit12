import React from 'react';
import { Slide } from '../../types';
import { OfficialImageSvg } from './OfficialImageSvg';
import { SailingWheelSvg } from './SailingWheelSvg';

interface StudyDiagramsSvgProps {
  type: NonNullable<Slide['diagramType']>;
}

export const StudyDiagramsSvg: React.FC<StudyDiagramsSvgProps> = ({ type }) => {
  switch (type) {
    case 'nav_sectors':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 320 260" className="w-full max-w-sm rounded-xl border border-[var(--border-subtle)] bg-[#090D16] p-2">
            {/* Masthead 225 deg sector */}
            <path d="M160,130 L60,171 A108,108 0 1,1 260,171 Z" fill="rgba(248,250,252,0.08)" stroke="#94A3B8" strokeDasharray="3 3" />
            {/* Port red 112.5 deg */}
            <path d="M160,130 L160,42 A88,88 0 0,0 79,164 Z" fill="rgba(239,68,68,0.28)" stroke="#EF4444" strokeWidth="1.5" />
            {/* Starboard green 112.5 deg */}
            <path d="M160,130 L160,42 A88,88 0 0,1 241,164 Z" fill="rgba(34,197,94,0.28)" stroke="#22C55E" strokeWidth="1.5" />
            {/* Stern white 135 deg */}
            <path d="M160,130 L85,161 A82,82 0 0,0 235,161 Z" fill="rgba(248,250,252,0.22)" stroke="#F8FAFC" strokeWidth="1.5" />
            {/* Boat hull */}
            <path d="M160,72 C176,92 178,136 174,174 L146,174 C142,136 144,92 160,72 Z" fill="#1E293B" stroke="#E2E8F0" strokeWidth="2" />
            {/* Labels */}
            <text x="160" y="24" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">אור ראש תורן לבן (225°)</text>
            <text x="58" y="96" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">שמאל אדום</text>
            <text x="58" y="110" textAnchor="middle" fill="#FCA5A5" fontSize="10">112.5°</text>
            <text x="262" y="96" textAnchor="middle" fill="#86EFAC" fontSize="11" fontWeight="700">ימין ירוק</text>
            <text x="262" y="110" textAnchor="middle" fill="#86EFAC" fontSize="10">112.5°</text>
            <text x="160" y="242" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">אור ירכתיים לבן (135° – גזרת עקיפה)</text>
          </svg>
          <figcaption className="text-xs text-[var(--text-muted)]">גזרות אורות הניווט (תקנה 21)</figcaption>
        </figure>
      );

    case 'hierarchy_pyramid':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 360 230" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            {[
              { y: 12, w: 152, label: '1. ממוכן (מפנה לכולם)', fill: '#1E293B', stroke: '#38BDF8' },
              { y: 54, w: 192, label: '2. מפרשית', fill: '#1E3A5F', stroke: '#38BDF8' },
              { y: 96, w: 232, label: '3. עוסק בדייג', fill: '#1D4ED8', stroke: '#60A5FA' },
              { y: 138, w: 274, label: '4. מוגבל בתמרון / שוקע', fill: '#0369A1', stroke: '#7DD3FC' },
              { y: 180, w: 320, label: '5. ללא שליטה (בעל הזכות העליונה)', fill: '#0F766E', stroke: '#5EEAD4' },
            ].map((row, idx) => (
              <g key={idx}>
                <rect
                  x={(360 - row.w) / 2}
                  y={row.y}
                  width={row.w}
                  height="34"
                  rx="6"
                  fill={row.fill}
                  stroke={row.stroke}
                  strokeWidth="1.2"
                />
                <text x="180" y={row.y + 21} textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">
                  {row.label}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="text-xs text-[var(--text-muted)]">היררכיית המשפחות (תקנה 18) – עליון מפנה לתחתון (למעט מצב עקיפה)</figcaption>
        </figure>
      );

    case 'sailing_wheel':
      return <SailingWheelSvg mode="exam" size="md" />;

    case 'day_shapes_overview':
      return (
        <div className="flex flex-wrap justify-center gap-3 avoid-break">
          {[77, 80, 81, 79, 75, 84, 82, 86, 83].map((n) => (
            <OfficialImageSvg key={n} imageNumber={n} size="sm" />
          ))}
        </div>
      );

    case 'night_lights_overview':
      return (
        <div className="flex flex-wrap justify-center gap-3 avoid-break">
          {[15, 1, 66, 35, 64, 8, 10, 27].map((n) => (
            <OfficialImageSvg key={n} imageNumber={n} size="sm" />
          ))}
        </div>
      );

    case 'flags_overview':
      return (
        <div className="flex flex-wrap justify-center gap-3 avoid-break">
          {[98, 95, 104, 100, 92, 93, 106].map((n) => (
            <OfficialImageSvg key={n} imageNumber={n} size="sm" />
          ))}
        </div>
      );

    case 'sound_signals_overview':
      return (
        <div className="flex flex-wrap justify-center gap-3 avoid-break">
          {[111, 114, 113, 115, 112, 118, 122, 119].map((n) => (
            <OfficialImageSvg key={n} imageNumber={n} size="sm" />
          ))}
        </div>
      );

    case 'fire_triangle':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 300 220" className="w-full max-w-xs rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            <polygon points="150,28 50,185 250,185" fill="rgba(239,68,68,0.12)" stroke="#EF4444" strokeWidth="2.5" />
            <circle cx="150" cy="28" r="18" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
            <text x="150" y="32" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="700">חום</text>
            <circle cx="50" cy="185" r="24" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <text x="50" y="189" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">חמצן</text>
            <circle cx="250" cy="185" r="24" fill="#1E293B" stroke="#EF4444" strokeWidth="2" />
            <text x="250" y="183" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">חומר</text>
            <text x="250" y="195" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">בעירה</text>
            <text x="150" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">משולש האש</text>
            <text x="150" y="150" textAnchor="middle" fill="#94A3B8" fontSize="10">מטף אבקה / קצף / CO2</text>
            <text x="150" y="164" textAnchor="middle" fill="#94A3B8" fontSize="10">מנטרלים את צלע החמצן</text>
          </svg>
        </figure>
      );

    case 'mob_maneuver':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 360 200" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            {/* Wind arrows */}
            <line x1="320" y1="26" x2="265" y2="26" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="265,26 273,21 273,31" fill="#38BDF8" />
            <text x="292" y="18" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">כיוון הרוח</text>
            {/* MOB circle */}
            <circle cx="95" cy="100" r="11" fill="#EF4444" stroke="#FEF08A" strokeWidth="2" />
            <text x="95" y="128" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">אדם בים (MOB)</text>
            {/* Williamson / approach path */}
            <path d="M 40,100 L 140,100 C 210,100 220,165 160,165 C 120,165 120,115 110,104" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="5 3" />
            <polygon points="108,102 117,104 112,112" fill="#22C55E" />
            {/* Steps labels */}
            <text x="180" y="54" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">1. צעקה + צופה קבוע + שבירת הגה לכיוון הנופל</text>
            <text x="180" y="72" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">2. השלכת גלגל הצלה + סיבוב וגישה מול הרוח</text>
            <text x="180" y="186" textAnchor="middle" fill="#86EFAC" fontSize="10.5">3. עצירה וכיבוי/ניוטרל מנוע לפני משייה מהמים</text>
          </svg>
        </figure>
      );

    case 'beach_distances':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 380 180" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            {/* Beach sand */}
            <rect x="315" y="10" width="55" height="160" rx="4" fill="#B45309" opacity="0.45" />
            <text x="342" y="95" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">חוף</text>
            {/* 300m zone */}
            <rect x="135" y="10" width="180" height="160" fill="rgba(239,68,68,0.12)" stroke="#EF4444" strokeDasharray="4 3" />
            <text x="225" y="34" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">אזור רחצה – 300 מטר מהחוף</text>
            <text x="225" y="50" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">אסור לשייט (ובמעבר הכרחי: עד 5 קשר)</text>
            {/* Corridor */}
            <rect x="135" y="110" width="180" height="36" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" />
            <text x="225" y="132" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontWeight="700">מסדרון שייט (אנכי לחוף, עד 5 קשר)</text>
            {/* Diver zone */}
            <circle cx="65" cy="90" r="46" fill="rgba(59,130,246,0.16)" stroke="#60A5FA" strokeDasharray="4 3" />
            <text x="65" y="86" textAnchor="middle" fill="#93C5FD" fontSize="10.5" fontWeight="700">דגל צוללים (A)</text>
            <text x="65" y="102" textAnchor="middle" fill="#E2E8F0" fontSize="10">מרחק 200 מ' לפחות</text>
          </svg>
        </figure>
      );

    case 'iala_buoys':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 380 210" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            {/* Lateral entry */}
            <text x="95" y="22" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">כניסה לנמל (IALA-A)</text>
            {/* Port Red Can */}
            <rect x="42" y="50" width="24" height="32" rx="2" fill="#DC2626" />
            <text x="54" y="98" textAnchor="middle" fill="#FCA5A5" fontSize="9.5">שמאל: אדום</text>
            {/* Starboard Green Cone */}
            <polygon points="136,48 122,82 150,82" fill="#22C55E" />
            <text x="136" y="98" textAnchor="middle" fill="#86EFAC" fontSize="9.5">ימין: ירוק</text>
            {/* Arrow into harbor */}
            <line x1="95" y1="90" x2="95" y2="44" stroke="#38BDF8" strokeWidth="2.2" />
            <polygon points="95,38 89,48 101,48" fill="#38BDF8" />
            <text x="95" y="122" textAnchor="middle" fill="#94A3B8" fontSize="9">ביציאה: ירוק שמאל, אדום ימין</text>

            {/* Cardinal compass */}
            <text x="280" y="22" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">מצופים קרדינליים</text>
            <circle cx="280" cy="112" r="22" fill="#1E293B" stroke="#EF4444" strokeWidth="1.5" />
            <text x="280" y="116" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">סכנה</text>
            {/* N */}
            <text x="280" y="48" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="700">צפון (N) · רצוף</text>
            <polygon points="280,54 274,64 286,64" fill="#FACC15" />
            <polygon points="280,66 274,76 286,76" fill="#FACC15" />
            {/* S */}
            <polygon points="274,148 286,148 280,158" fill="#FACC15" />
            <polygon points="274,160 286,160 280,170" fill="#FACC15" />
            <text x="280" y="188" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="700">דרום (S) · 6+ארוך</text>
            {/* E */}
            <text x="342" y="108" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="700">מזרח (E)</text>
            <text x="342" y="122" textAnchor="middle" fill="#CBD5E1" fontSize="9">3 נצנוצים</text>
            {/* W */}
            <text x="218" y="108" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="700">מערב (W)</text>
            <text x="218" y="122" textAnchor="middle" fill="#CBD5E1" fontSize="9">9 נצנוצים</text>
          </svg>
        </figure>
      );

    case 'israel_coast':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 360 280" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            {/* Sea left, Land right */}
            <path d="M 215,12 L 205,52 L 195,90 L 185,135 L 170,185 L 155,225 L 140,268 L 350,268 L 350,12 Z" fill="#1E293B" stroke="#475569" />
            <text x="45" y="34" fill="#38BDF8" fontSize="11" fontWeight="700">ים תיכון (270°)</text>
            <text x="300" y="34" fill="#94A3B8" fontSize="10">יבשה (090°)</text>
            {[
              { y: 24, x: 212, label: 'נהריה / עכו' },
              { y: 48, x: 205, label: 'מעגן הקישון / חיפה' },
              { y: 74, x: 198, label: 'עתלית – שטח אש 30 (3 מייל!)', warn: true },
              { y: 102, x: 192, label: 'דור-נחשולים / קיסריה' },
              { y: 126, x: 186, label: 'שדות ים / מזח הפחם חדרה' },
              { y: 150, x: 180, label: 'מכמורת / נתניה' },
              { y: 174, x: 173, label: 'מרינה הרצליה' },
              { y: 198, x: 165, label: 'רידינג / מרינה ת"א' },
              { y: 222, x: 156, label: 'נמל יפו' },
              { y: 246, x: 147, label: 'מרינה אשדוד ← אשקלון' },
            ].map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="3.5" fill={p.warn ? '#EF4444' : '#38BDF8'} />
                <text x={p.x + 8} y={p.y + 4} fill={p.warn ? '#FCA5A5' : '#E2E8F0'} fontSize="9.8" fontWeight={p.warn ? '700' : '500'}>
                  {p.label}
                </text>
              </g>
            ))}
            {/* Compass rose */}
            <text x="48" y="230" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700">צפון 000°</text>
            <line x1="48" y1="235" x2="48" y2="262" stroke="#38BDF8" strokeWidth="1.8" />
            <polygon points="48,233 44,241 52,241" fill="#38BDF8" />
          </svg>
          <figcaption className="text-xs text-[var(--text-muted)]">סדר המרינות והאתרים המרכזיים בחופי הים התיכון (מצפון לדרום)</figcaption>
        </figure>
      );

    case 'anchoring_scope':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 360 165" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            <line x1="15" y1="45" x2="345" y2="45" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="5 3" />
            <rect x="15" y="130" width="330" height="24" fill="#334155" opacity="0.6" />
            <text x="180" y="146" textAnchor="middle" fill="#CBD5E1" fontSize="10">קרקעית (חול / בוץ אוחזים היטב)</text>
            {/* Boat */}
            <path d="M 240,45 L 260,28 L 310,28 L 305,45 Z" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Anchor line */}
            <path d="M 244,36 Q 150,126 65,128" fill="none" stroke="#FACC15" strokeWidth="2.5" />
            <circle cx="62" cy="128" r="5" fill="#FACC15" />
            <text x="165" y="88" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="700">אורך חבל: פי 3 עד 5 מעומק המים</text>
            <text x="180" y="20" textAnchor="middle" fill="#94A3B8" fontSize="10">חרטום מול הרוח · ים תיכון 70 מ' (תקנות) · כנרת 30 מ' מינימום</text>
          </svg>
        </figure>
      );

    case 'knots_overview':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full max-w-lg avoid-break">
          {[
            { name: 'קשר הצלה (Bowline)', use: 'לולאה בטוחה, לא מתהדקת וקלה להתרה' },
            { name: 'אורגים כפול', use: 'חיבור שני חבלים בעוביים שונים' },
            { name: 'קשר זקף / שמינית', use: 'קשר עצירה בקצה חבל (סטופר)' },
            { name: 'קשירה על ברווז', use: 'רתיקת הסירה לרציף בשמיניות' },
            { name: 'טבעת כפול (מוט)', use: 'קשירה מהירה לעמוד או טבעת' },
            { name: 'קשר שטוח', use: 'חיבור שני חבלים בעובי זהה' },
          ].map((k) => (
            <div key={k.name} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-right">
              <div className="text-xs font-bold text-[var(--accent)]">{k.name}</div>
              <div className="text-[11px] text-[var(--text-secondary)] mt-1">{k.use}</div>
            </div>
          ))}
        </div>
      );

    case 'breeze_weather':
      return (
        <figure className="flex flex-col items-center gap-2 avoid-break">
          <svg viewBox="0 0 360 170" className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[#0B1120] p-2">
            <rect x="10" y="108" width="170" height="48" fill="rgba(56,189,248,0.18)" />
            <rect x="180" y="108" width="170" height="48" fill="rgba(180,83,9,0.28)" />
            <text x="95" y="136" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">ים תיכון (מערב)</text>
            <text x="265" y="136" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">יבשה (מזרח)</text>
            {/* Day breeze */}
            <line x1="70" y1="54" x2="290" y2="54" stroke="#22C55E" strokeWidth="2.5" />
            <polygon points="295,54 285,48 285,60" fill="#22C55E" />
            <text x="180" y="44" textAnchor="middle" fill="#86EFAC" fontSize="10.5" fontWeight="700">בריזת יום (קיץ 14:00): צפון-מערבית מהים ליבשה</text>
            {/* Sharkiya */}
            <line x1="290" y1="88" x2="70" y2="88" stroke="#EF4444" strokeWidth="2.5" />
            <polygon points="65,88 75,82 75,94" fill="#EF4444" />
            <text x="180" y="80" textAnchor="middle" fill="#FCA5A5" fontSize="10.5" fontWeight="700">רוח שרקיה (מזרחית): סוחפת מערבה ללב ים!</text>
          </svg>
        </figure>
      );

    case 'engine_checks':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-lg avoid-break">
          <div className="rounded-lg border border-sky-500/30 bg-[var(--bg-elevated)] p-3">
            <div className="text-xs font-bold text-sky-400">לפני התנעה</div>
            <ul className="mt-1.5 space-y-1 text-[11px] text-[var(--text-secondary)] list-disc list-inside">
              <li>מפלס דלק (כלל השלישים) ושמן</li>
              <li>ידית הילוכים בניוטרל (סרק)</li>
              <li>פקק ריקון סגור + מדומם חירום מחובר</li>
              <li>אוורור תא מנוע וציוד בטיחות</li>
            </ul>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-[var(--bg-elevated)] p-3">
            <div className="text-xs font-bold text-emerald-400">מיד לאחר התנעה</div>
            <ul className="mt-1.5 space-y-1 text-[11px] text-[var(--text-secondary)] list-disc list-inside">
              <li>זרם ביקורת מי קירור רציף</li>
              <li>לחץ שמן תקין</li>
              <li>טעינת מצבר תקינה</li>
              <li>בדיקת היגוי ושילוב הילוך</li>
            </ul>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-[var(--bg-elevated)] p-3">
            <div className="text-xs font-bold text-amber-400">בטיחות בתדלוק</div>
            <ul className="mt-1.5 space-y-1 text-[11px] text-[var(--text-secondary)] list-disc list-inside">
              <li>כיבוי מנוע + ניתוק חשמל</li>
              <li>ביטול משאבת שיפוליים אוטומטית</li>
              <li>הצמדת פייה למניעת ניצוץ סטטי</li>
              <li>אוורור יסודי לפני התנעה</li>
            </ul>
          </div>
        </div>
      );
  }
};
