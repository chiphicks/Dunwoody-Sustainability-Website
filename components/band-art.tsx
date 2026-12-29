import type { ReactNode } from "react";
import { GUIDE_ART } from "@/components/guide-art";
import { ButterflyWeed, Coneflower, GeorgiaAster } from "@/components/meadow";
import { BumbleBee, Cardinal, Hummingbird, Pine, Swallowtail } from "@/components/wildlife";

/** Sets wildflowers, which are drawn with their roots at y = 360, onto the hill. */
function Flowers({ children }: { children: ReactNode }) {
  return <g transform="translate(0 -52) scale(0.72)">{children}</g>;
}

/** A wall calendar page with one day marked by a leaf. */
function Calendar() {
  return (
    <g transform="translate(92 36) rotate(-5 66 66) scale(1.58)">
      <rect className="cal-page" width="84" height="84" rx="8" />
      <path className="cal-top" d="M8 0 H76 A8 8 0 0 1 84 8 V24 H0 V8 A8 8 0 0 1 8 0 Z" />
      <path className="cal-ring" d="M24 -7 V9 M60 -7 V9" />
      <path className="cal-days" d="M15 38 H69 M15 54 H33 M15 70 H33" />
      <path className="canopy-light" d="M42 76 C38 56 50 47 72 46 C74 66 62 78 42 76 Z" />
      <path className="cal-vein" d="M39 80 C46 68 54 60 64 54" />
    </g>
  );
}

/** Someone in a sun hat, kneeling with both hands in the soil around a tree. */
function TreePlanter() {
  return (
    <g>
      <path className="planter-trunk" d="M270 190 V96" />
      <circle className="canopy" cx="270" cy="52" r="43" />
      <circle className="canopy" cx="239" cy="76" r="26" />
      <circle className="canopy" cx="301" cy="76" r="26" />
      <circle className="canopy-light" cx="259" cy="39" r="24" />
      <circle className="canopy-light" cx="295" cy="68" r="15" />
      <circle className="canopy-light" cx="235" cy="71" r="14" />
      <path className="planter-back-leg" d="M133 166 L163 192 L117 195" />
      <path className="planter-boot" d="M117 195 L103 193" />
      <path className="planter-back-sleeve" d="M183 134 L207 152" />
      <path className="planter-skin-line" d="M209 153 L249 190" />
      <path className="planter-leg" d="M131 168 L175 192 L125 195" />
      <path className="planter-shirt" d="M135 160 L171 128" />
      <path className="planter-skin-line" d="M177 122 L189 112" />
      <circle className="planter-skin" cx="197" cy="106" r="14" />
      <g transform="rotate(24 197 106)">
        <path className="sun-light" d="M181 99 C181 80 211 80 213 99 Z" />
        <path className="planter-brim" d="M171 99 L223 99" />
      </g>
      <path className="planter-sleeve" d="M173 134 L187 160 L195 166" />
      <path className="planter-skin-line" d="M195 166 L225 194" />
      {/* Drawn last, so the soil covers the hands */}
      <path className="trunk-shade" d="M200 206 C210 190 224 182 242 180 C260 172 284 173 300 184 C311 190 318 198 322 206 Z" />
    </g>
  );
}

/** An open book with a seedling growing from the middle. */
function OpenBook() {
  return (
    <g>
      <path className="cal-top" d="M160 206 C130 192 88 190 38 198 V108 C88 100 130 104 160 118 C190 104 232 100 282 108 V198 C232 190 190 192 160 206 Z" />
      <path className="cal-page" d="M160 197 C132 182 92 180 47 187 V98 C92 91 132 94 160 109 C188 94 228 91 273 98 V187 C228 180 188 182 160 197 Z" />
      <path className="page-shade" d="M160 197 C150 191 141 188 134 186 V100 C144 102 152 105 160 109 C168 105 176 102 186 100 V186 C179 188 170 191 160 197 Z" />
      <path className="page-lines" d="M64 118 C84 115 102 115 120 119 M64 136 C84 133 102 133 120 137 M64 154 C78 152 90 152 102 153 M200 119 C218 115 236 115 256 118 M200 137 C218 133 236 133 256 136 M200 155 C212 152 224 152 236 153" />
      <path className="trunk-shade" d="M136 104 C142 92 178 92 184 104 Q172 106 160 112 Q148 106 136 104 Z" />
      <path className="seedling-stem" d="M160 98 C158 84 161 74 160 58" />
      <path className="canopy" d="M160 62 C138 66 116 54 110 28 C138 24 158 38 160 62 Z" />
      <path className="canopy-light" d="M160 58 C160 28 182 10 212 12 C210 40 190 58 160 58 Z" />
      <path className="cal-vein" d="M160 62 C148 52 136 44 126 38 M160 58 C170 42 184 30 196 24" />
    </g>
  );
}

const STRIPES = [0, 1, 2, 3, 4, 5, 6];

/** A small shop with a striped awning, and a cloth bag full of produce. */
function Storefront() {
  return (
    <g>
      <rect className="shop-wall" x="42" y="52" width="162" height="154" rx="5" />
      <path className="fridge-light" d="M47 24 H199 A5 5 0 0 1 204 29 V60 H42 V29 A5 5 0 0 1 47 24 Z" />
      <path className="fridge-leaf" d="M110 52 C106 36 116 28 138 28 C139 44 129 54 110 52 Z" />
      <path className="fridge-vein" d="M106 56 C112 47 119 41 127 36" />
      <rect className="fridge-dark" x="54" y="102" width="42" height="104" rx="3" />
      <rect className="shop-glass" x="61" y="110" width="28" height="50" rx="2" />
      <circle className="sun-shade" cx="88" cy="172" r="3.4" />
      <rect className="fridge-dark" x="108" y="102" width="84" height="64" rx="3" />
      <rect className="shop-glass" x="114" y="108" width="72" height="52" />
      <path className="canopy" d="M126 146 C116 136 118 122 126 116 C134 122 136 136 126 146 Z M174 146 C164 136 166 122 174 116 C182 122 184 136 174 146 Z" />
      <path className="canopy-light" d="M150 146 C138 134 140 120 150 112 C160 120 162 134 150 146 Z" />
      <path className="cal-top" d="M118 144 H134 L131 160 H121 Z M142 144 H158 L155 160 H145 Z M166 144 H182 L179 160 H169 Z" />
      {STRIPES.map((i) => (
        <path
          key={i}
          className={i % 2 ? "cal-page" : "cal-top"}
          d={`M${46 + i * 22} 58 H${68 + i * 22} L${58 + i * 26} 90 A13 11 0 0 1 ${32 + i * 26} 90 Z`}
        />
      ))}
      <path className="canopy-light" d="M226 156 C214 140 216 124 226 114 C236 124 240 142 236 156 Z" />
      <path className="canopy" d="M240 156 C232 138 236 118 246 108 C256 120 258 140 252 156 Z" />
      <path className="carrot" d="M256 158 L262 128 C264 121 275 123 275 130 L272 158 Z" />
      <path className="seedling-stem is-thin" d="M268 125 L264 110 M269 125 L271 106 M271 125 L279 112" />
      <circle className="tomato" cx="230" cy="152" r="10" />
      <path className="bag" d="M214 150 H286 L281 201 A6 6 0 0 1 275 206 H225 A6 6 0 0 1 219 201 Z" />
      <path className="bag-shade" d="M268 150 H286 L281 201 A6 6 0 0 1 275 206 H263 Z" />
      <path className="bag-handle" d="M230 153 C230 178 262 178 262 153" />
      <path className="fridge-leaf" d="M238 200 C235 187 243 180 258 180 C259 193 251 201 238 200 Z" />
      <path className="cal-vein" d="M235 203 C240 196 246 191 252 186" />
    </g>
  );
}

/** A camera in front of three framed pictures from nature. */
function CameraAndFrames() {
  return (
    <g>
      <g transform="rotate(-7 62 82)">
        <rect className="frame" x="14" y="38" width="96" height="88" rx="4" />
        <rect className="shop-glass" x="22" y="46" width="80" height="72" />
        <circle className="sun-light" cx="78" cy="68" r="12" />
        <path className="canopy-light" d="M22 96 C40 80 58 84 72 94 C84 88 94 88 102 92 V118 H22 Z" />
        <path className="canopy" d="M22 108 C44 98 76 112 102 102 V118 H22 Z" />
      </g>
      <g transform="rotate(7 258 82)">
        <rect className="frame" x="210" y="38" width="96" height="88" rx="4" />
        <rect className="shop-glass" x="218" y="46" width="80" height="72" />
        <Swallowtail x={258} y={80} scale={0.66} turn={10} />
      </g>
      <rect className="frame" x="112" y="8" width="96" height="98" rx="4" />
      <rect className="shop-glass" x="120" y="16" width="80" height="82" />
      <path className="branch is-thin" d="M120 81 C146 75 172 77 200 71" />
      <Cardinal x={156} y={72} scale={0.48} />
      <path className="fridge-dark" d="M136 126 L143 113 A5 5 0 0 1 148 110 H176 A5 5 0 0 1 181 113 L188 126 Z" />
      <rect className="cal-top" x="110" y="116" width="18" height="12" rx="3" />
      <rect className="fridge-light" x="96" y="122" width="130" height="84" rx="10" />
      <path className="fridge-dark" d="M96 142 H226 V184 H96 Z" />
      <circle className="cal-page" cx="162" cy="163" r="35" />
      <circle className="fridge-shade" cx="162" cy="163" r="28" />
      <circle className="fridge-dark" cx="162" cy="163" r="18" />
      <circle className="cal-page" cx="154" cy="155" r="5" />
      <circle className="sun-light" cx="211" cy="133" r="5" />
    </g>
  );
}

/** A trail signpost with boards pointing three ways. */
function Signpost() {
  return (
    <g>
      <path className="trunk" d="M150 26 A9 9 0 0 1 168 26 V206 H150 Z" />
      <path className="trunk-shade" d="M162 19 A9 9 0 0 1 168 26 V206 H162 Z" />
      <path className="fridge-light" d="M66 34 H184 A4 4 0 0 1 188 38 V66 A4 4 0 0 1 184 70 H66 L46 52 Z" />
      <path className="sun-shade" d="M130 80 H252 L272 98 L252 116 H130 A4 4 0 0 1 126 112 V84 A4 4 0 0 1 130 80 Z" />
      <path className="cal-top" d="M82 126 H184 A4 4 0 0 1 188 130 V158 A4 4 0 0 1 184 162 H82 L62 144 Z" />
      <path className="fridge-leaf" d="M76 62 C73 48 82 41 101 41 C102 55 93 64 76 62 Z" />
      <path className="sign-line" d="M114 52 H172 M144 98 H206 M124 144 H174" />
      <circle className="cal-page" cx="232" cy="98" r="8" />
      <path className="cal-page" d="M98 134 C105 143 106 154 98 154 C90 154 91 143 98 134 Z" />
    </g>
  );
}

/** An official page with a leaf seal. */
function SealedDocument() {
  return (
    <g transform="rotate(-4 100 116)">
      <path className="stone-dark" d="M40 26 H146 L170 50 V204 H40 A6 6 0 0 1 34 198 V32 A6 6 0 0 1 40 26 Z" />
      <path className="cal-page" d="M46 20 H142 L168 46 V192 A6 6 0 0 1 162 198 H46 A6 6 0 0 1 40 192 V26 A6 6 0 0 1 46 20 Z" />
      <path className="stone-dark" d="M142 20 L168 46 H148 A6 6 0 0 1 142 40 Z" />
      <path className="heading-line" d="M60 48 H118" />
      <path className="page-lines" d="M60 72 H148 M60 90 H148 M60 108 H138 M60 126 H148 M60 144 H92 M60 162 H86" />
      <path className="cal-top" d="M112 164 L104 200 L118 193 L126 203 L132 166 Z M140 164 L148 200 L136 193 L126 203 L122 166 Z" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} className="sun-shade" x="106" y="134" width="40" height="40" rx="5" transform={`rotate(${i * 15} 126 154)`} />
      ))}
      <circle className="sun-light" cx="126" cy="154" r="19" />
      <path className="canopy" d="M117 164 C112 148 121 141 138 141 C139 156 132 165 117 164 Z" />
      <path className="seal-vein" d="M114 168 C119 158 126 152 132 147" />
    </g>
  );
}

/** A folded newspaper with a leaf in its picture, and a coffee mug. */
function Newspaper() {
  return (
    <g>
      <g transform="rotate(-5 140 116)">
        <path className="stone-dark" d="M62 40 H238 V196 A12 12 0 0 1 226 208 H62 Z" />
        <path className="cal-page" d="M46 28 H218 V190 A12 12 0 0 0 230 202 H58 A12 12 0 0 1 46 190 Z" />
        <rect className="canopy" x="60" y="42" width="144" height="20" rx="3" />
        <rect className="shop-glass" x="60" y="74" width="70" height="60" rx="3" />
        <path className="canopy" d="M78 126 C70 100 88 82 118 82 C120 110 104 130 78 126 Z" />
        <path className="cal-vein" d="M72 131 C82 116 94 104 106 94" />
        <path className="heading-line" d="M144 80 H200" />
        <path className="page-lines" d="M144 98 H202 M144 114 H202 M144 130 H190 M62 152 H124 M62 168 H124 M62 184 H112 M144 152 H202 M144 168 H202 M144 184 H182" />
      </g>
      <path className="mug-handle" d="M290 160 C312 158 312 188 288 188" />
      <path className="cal-top" d="M244 148 H292 V192 A12 12 0 0 1 280 204 H256 A12 12 0 0 1 244 192 Z" />
    </g>
  );
}

const COINS = [0, 1, 2, 3, 4];

/** A stack of coins with a seedling growing from the top. */
function CoinStack() {
  return (
    <g>
      {COINS.map((i) => (
        <g key={i} transform={`translate(${[0, 3, -2, 2, 0][i]} ${-i * 14})`}>
          <path className="sun-shade" d="M206 184 V196 A36 10 0 0 0 278 196 V184 Z" />
          <path className="coin-edge" d="M218 194 v7 M230 197 v7 M242 198 v7 M254 197 v7 M266 194 v7" />
          <ellipse className="sun-light" cx="242" cy="184" rx="36" ry="10" />
        </g>
      ))}
      <ellipse className="trunk-shade" cx="242" cy="127" rx="19" ry="6" />
      <path className="seedling-stem" d="M242 126 C240 112 243 100 242 86" />
      <path className="canopy" d="M242 92 C222 95 204 84 200 62 C224 60 241 72 242 92 Z" />
      <path className="canopy-light" d="M242 86 C242 60 260 46 286 46 C286 70 268 86 242 86 Z" />
      <path className="cal-vein" d="M242 92 C232 82 222 76 213 71 M242 86 C251 73 262 64 273 58" />
    </g>
  );
}

// One scene for each page, showing what the page is about.
const SCENES = {
  events: (
    <>
      <Flowers>
        <ButterflyWeed x={64} y={236} />
        <ButterflyWeed x={386} y={214} />
      </Flowers>
      <Calendar />
    </>
  ),
  learn: (
    <>
      <OpenBook />
      <BumbleBee x={248} y={52} scale={0.8} turn={-10} />
    </>
  ),
  policy: (
    <>
      <SealedDocument />
      <CoinStack />
    </>
  ),
  news: <Newspaper />,
  businesses: (
    <>
      <Storefront />
    </>
  ),
  involved: (
    <>
      <Flowers>
        <GeorgiaAster x={34} y={196} />
        <GeorgiaAster x={104} y={156} />
      </Flowers>
      <BumbleBee x={116} y={44} scale={0.8} turn={10} />
      <TreePlanter />
    </>
  ),
  links: (
    <>
      <Flowers>
        <ButterflyWeed x={48} y={290} />
        <Coneflower x={396} y={264} />
      </Flowers>
      <Signpost />
      <Hummingbird x={242} y={50} scale={0.8} />
    </>
  ),
  gallery: (
    <>
      <CameraAndFrames />
    </>
  ),
  search: (
    <>
      <Pine x={196} y={206} scale={0.9} />
      <Pine x={250} y={206} scale={1.1} />
      <path className="trunk" d="M82 146 H132 L140 212 H74 Z" />
      <Cardinal x={106} y={139} scale={0.9} />
    </>
  ),
};

/**
 * The drawing at the right of a page's green band. It is decoration, so screen readers skip it.
 * A Learn article uses the drawing for its own topic, if there is one.
 */
export function BandArt({ scene, guide = "" }: { scene: keyof typeof SCENES; guide?: string }) {
  return (
    <svg className="meadow band-art" viewBox="0 0 320 220" aria-hidden="true">
      <path className="band-hill" d="M-6000 200 H-1600 C-1000 178 -500 206 0 194 C120 190 220 200 320 192 C900 178 1500 204 2200 190 H6000 V240 H-6000 Z" />
      {GUIDE_ART[guide] ?? SCENES[scene]}
      <path className="band-hill-near" d="M-6000 210 H-1600 C-900 198 -400 214 0 205 C100 202 220 210 320 204 C900 194 1500 212 2200 202 H6000 V240 H-6000 Z" />
    </svg>
  );
}
