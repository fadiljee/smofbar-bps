import React, { useId } from 'react';
import { cn } from '../../lib/utils';

interface ErrorMonsterMascotProps {
  className?: string;
}

/**
 * Original 3D-shaded plush sky-blue furry monster mascot for 404/500 states.
 * Kept isolated here so it can be swapped for a raster 3D render later if desired.
 */
export function ErrorMonsterMascot({ className }: ErrorMonsterMascotProps) {
  const uid = useId().replace(/:/g, '');
  const bodyGradId = `${uid}-body`;
  const rimGradId = `${uid}-rim`;
  const bellyGradId = `${uid}-belly`;
  const tailGradId = `${uid}-tail`;
  const armLeftGradId = `${uid}-arm-l`;
  const armRightGradId = `${uid}-arm-r`;
  const legLeftGradId = `${uid}-leg-l`;
  const legRightGradId = `${uid}-leg-r`;
  const eyeGradId = `${uid}-eye`;
  const pupilGradId = `${uid}-pupil`;
  const tongueGradId = `${uid}-tongue`;
  const softBlurId = `${uid}-soft-blur`;
  const shadowBlurId = `${uid}-shadow-blur`;
  const innerShadeId = `${uid}-inner-shade`;

  return (
    <svg
      viewBox="0 0 360 400"
      fill="none"
      role="img"
      aria-label="Ilustrasi maskot monster biru berbulu yang kebingungan"
      className={cn('w-full h-auto select-none', className)}
    >
      <defs>
        <radialGradient id={bodyGradId} cx="38%" cy="26%" r="72%" fx="34%" fy="20%">
          <stop offset="0%" stopColor="#9CE2FF" />
          <stop offset="32%" stopColor="#5BB4EE" />
          <stop offset="72%" stopColor="#2F84C9" />
          <stop offset="100%" stopColor="#1D5B9B" />
        </radialGradient>

        <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6F7FF" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#9CE2FF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#164A82" stopOpacity="0.35" />
        </linearGradient>

        <radialGradient id={bellyGradId} cx="46%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#DDF4FF" stopOpacity="0.96" />
          <stop offset="58%" stopColor="#9AD9FA" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#4CA6E3" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={tailGradId} cx="32%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#8EDBFF" />
          <stop offset="55%" stopColor="#3B93D6" />
          <stop offset="100%" stopColor="#1C5898" />
        </radialGradient>

        <radialGradient id={armLeftGradId} cx="34%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#8CD9FF" />
          <stop offset="52%" stopColor="#469FE0" />
          <stop offset="100%" stopColor="#1B5694" />
        </radialGradient>

        <radialGradient id={armRightGradId} cx="40%" cy="22%" r="76%">
          <stop offset="0%" stopColor="#97E0FF" />
          <stop offset="50%" stopColor="#4AA4E6" />
          <stop offset="100%" stopColor="#1E5EA0" />
        </radialGradient>

        <radialGradient id={legLeftGradId} cx="38%" cy="24%" r="76%">
          <stop offset="0%" stopColor="#72C6F5" />
          <stop offset="55%" stopColor="#358CCF" />
          <stop offset="100%" stopColor="#194F8B" />
        </radialGradient>

        <radialGradient id={legRightGradId} cx="40%" cy="24%" r="76%">
          <stop offset="0%" stopColor="#7ACEFA" />
          <stop offset="55%" stopColor="#378FD3" />
          <stop offset="100%" stopColor="#1A518E" />
        </radialGradient>

        <radialGradient id={eyeGradId} cx="42%" cy="30%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F1F7FD" />
          <stop offset="100%" stopColor="#CBDCEF" />
        </radialGradient>

        <radialGradient id={pupilGradId} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#263B63" />
          <stop offset="62%" stopColor="#13203B" />
          <stop offset="100%" stopColor="#091020" />
        </radialGradient>

        <linearGradient id={tongueGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFA8BA" />
          <stop offset="100%" stopColor="#DF6481" />
        </linearGradient>

        <radialGradient id={innerShadeId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#144478" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#144478" stopOpacity="0" />
        </radialGradient>

        <filter id={softBlurId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="6" />
        </filter>

        <filter id={shadowBlurId} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Ground contact shadow */}
      <ellipse
        cx="188"
        cy="374"
        rx="88"
        ry="13"
        fill="#1E3A5F"
        opacity="0.22"
        filter={`url(#${shadowBlurId})`}
      />

      {/* Fluffy curving tail (lower-left, clear separation from left arm) */}
      <g>
        <path
          d="M126 302 C104 318, 78 328, 48 320 C29 315, 19 300, 26 286 C31 275, 44 273, 53 281 C60 287, 58 298, 70 302 C85 308, 108 298, 126 282 Z"
          fill={`url(#${tailGradId})`}
        />
        <circle cx="34" cy="292" r="14" fill="#63BBF2" opacity="0.52" />
        <circle cx="44" cy="285" r="10.5" fill="#A6E6FF" opacity="0.48" />
        <path
          d="M31 302 C26 292, 34 281, 45 280 C52 280, 56 285, 58 290"
          stroke="#C9F0FF"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.68"
        />
        <path
          d="M46 318 C69 325, 95 318, 118 302"
          stroke="#164A82"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.24"
        />
        <ellipse
          cx="120"
          cy="296"
          rx="14"
          ry="17"
          fill={`url(#${innerShadeId})`}
          filter={`url(#${softBlurId})`}
        />
      </g>

      {/* Left plush leg & foot */}
      <g>
        <path
          d="M138 308 C134 328, 132 346, 127 354 C121 363, 125 373, 140 374 L168 374 C178 374, 181 364, 179 351 C177 338, 178 322, 179 308 Z"
          fill={`url(#${legLeftGradId})`}
        />
        <path
          d="M133 356 C131 363, 135 369, 144 370"
          stroke="#B5E9FF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.42"
        />
        <path
          d="M139 365 C139 369, 139 372, 139 373.5 M151 364 C151 369, 151 372, 151 373.5 M163 365 C163 369, 163 372, 163 373.5"
          stroke="#15477C"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>

      {/* Right plush leg & foot */}
      <g>
        <path
          d="M196 308 C197 324, 198 338, 196 351 C194 364, 198 374, 208 374 L236 374 C251 374, 255 364, 249 354 C244 346, 242 328, 238 308 Z"
          fill={`url(#${legRightGradId})`}
        />
        <path
          d="M242 356 C244 363, 240 369, 231 370"
          stroke="#164A82"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M213 365 C213 369, 213 372, 213 373.5 M225 364 C225 369, 225 372, 225 373.5 M237 365 C237 369, 237 372, 237 373.5"
          stroke="#15477C"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>

      {/* Small fluffy ears */}
      <g>
        <path
          d="M132 108 C117 95, 114 75, 126 70 C138 66, 149 80, 152 94 Z"
          fill={`url(#${armLeftGradId})`}
        />
        <path
          d="M128 96 C122 87, 122 77, 128 75 C134 73, 140 80, 143 88"
          fill="#256EB5"
          opacity="0.45"
        />
        <path
          d="M242 108 C257 95, 260 75, 248 70 C236 66, 225 80, 222 94 Z"
          fill={`url(#${armRightGradId})`}
        />
        <path
          d="M246 96 C252 87, 252 77, 246 75 C240 73, 234 80, 231 88"
          fill="#1D5A99"
          opacity="0.4"
        />
      </g>

      {/* Relaxed left arm (visible silhouette curving out from shoulder) */}
      <g>
        <path
          d="M118 176 C94 188, 72 216, 66 249 C63 267, 70 282, 85 283 C98 284, 108 273, 110 259 C112 243, 117 224, 126 208 Z"
          fill={`url(#${armLeftGradId})`}
        />
        <circle cx="75" cy="276" r="8" fill="#4BA2E3" />
        <circle cx="87" cy="280" r="8.5" fill="#5CB2EE" />
        <circle cx="99" cy="275" r="7.5" fill="#3B93D6" />
        <path
          d="M71 245 C75 220, 89 196, 109 183"
          stroke="#CCF1FF"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.62"
        />
      </g>

      {/* Main fluffy pear-shaped plush body & head */}
      <g>
        <path
          d="M188 64
             C196 52, 208 56, 211 66
             C224 62, 238 72, 238 86
             C252 88, 260 104, 256 119
             C267 128, 268 148, 260 162
             C269 175, 272 198, 267 216
             C275 232, 275 258, 266 278
             C269 294, 259 312, 242 320
             C228 330, 208 334, 188 333
             C168 334, 148 330, 134 320
             C117 312, 107 294, 110 278
             C101 258, 101 232, 109 216
             C104 198, 107 175, 116 162
             C108 148, 109 128, 120 119
             C116 104, 124 88, 138 86
             C138 72, 152 62, 165 66
             C168 54, 181 51, 188 64 Z"
          fill={`url(#${bodyGradId})`}
        />

        {/* Soft volumetric rim highlight */}
        <path
          d="M188 66
             C195 55, 207 58, 210 68
             C222 65, 236 74, 236 88
             C249 90, 258 105, 254 120
             C265 129, 265 147, 258 161
             C267 175, 269 197, 265 215
             C272 231, 272 256, 264 276
             C266 292, 257 309, 241 318
             C227 327, 207 331, 188 330
             C169 331, 149 327, 135 318
             C119 309, 110 292, 112 276
             C104 256, 104 231, 111 215
             C107 197, 109 175, 118 161
             C111 147, 111 129, 122 120
             C118 105, 127 90, 140 88
             C140 74, 154 65, 166 68
             C169 57, 181 54, 188 66 Z"
          stroke={`url(#${rimGradId})`}
          strokeWidth="3"
          opacity="0.7"
        />

        {/* Soft lighter sky-blue belly patch */}
        <ellipse
          cx="188"
          cy="264"
          rx="54"
          ry="52"
          fill={`url(#${bellyGradId})`}
          filter={`url(#${softBlurId})`}
        />

        {/* Soft ambient shadow under chin */}
        <ellipse
          cx="188"
          cy="206"
          rx="42"
          ry="10"
          fill="#1D5A99"
          opacity="0.14"
          filter={`url(#${softBlurId})`}
        />

        {/* Tactile fur tuft highlights */}
        <g stroke="#CCF1FF" strokeWidth="2.4" strokeLinecap="round" opacity="0.48">
          <path d="M150 76 C158 70, 168 69, 176 73" />
          <path d="M180 68 C186 64, 194 64, 200 69" />
          <path d="M126 112 C130 102, 136 96, 144 94" />
          <path d="M116 184 C118 176, 122 169, 127 165" />
          <path d="M112 246 C113 238, 115 231, 119 225" />
          <path d="M162 246 C171 239, 182 238, 192 241" opacity="0.55" />
          <path d="M196 254 C205 251, 214 254, 220 261" opacity="0.45" />
          <path d="M152 276 C160 272, 170 273, 177 279" opacity="0.42" />
          <path d="M184 294 C194 290, 204 292, 212 298" opacity="0.38" />
        </g>

        {/* Subtle fur contour shadow strokes */}
        <g stroke="#1B5694" strokeWidth="2.2" strokeLinecap="round" opacity="0.22">
          <path d="M254 196 C256 205, 255 214, 252 222" />
          <path d="M259 252 C258 263, 254 274, 248 282" />
          <path d="M124 282 C130 294, 140 304, 152 310" />
          <path d="M236 306 C224 316, 209 321, 192 322" />
        </g>
      </g>

      {/* Recessed eye socket halos */}
      <ellipse cx="166" cy="144" rx="28" ry="30" fill="#1F63A8" opacity="0.22" filter={`url(#${softBlurId})`} />
      <ellipse cx="212" cy="142" rx="26" ry="28" fill="#1F63A8" opacity="0.22" filter={`url(#${softBlurId})`} />

      {/* Expressive puzzled face */}
      <g>
        {/* Warm soft cheek blush */}
        <ellipse cx="139" cy="172" rx="14" ry="8" fill="#F7A8B8" opacity="0.34" filter={`url(#${softBlurId})`} />
        <ellipse cx="235" cy="170" rx="14" ry="8" fill="#F7A8B8" opacity="0.34" filter={`url(#${softBlurId})`} />

        {/* Left eye */}
        <ellipse cx="166" cy="143" rx="21.5" ry="24.5" fill={`url(#${eyeGradId})`} />
        <ellipse cx="166" cy="143" rx="21.5" ry="24.5" stroke="#1E5F9E" strokeWidth="1.2" opacity="0.28" />
        {/* Left pupil glancing slightly up-left */}
        <circle cx="162" cy="138" r="10.5" fill={`url(#${pupilGradId})`} />
        <circle cx="158" cy="133" r="4" fill="#FFFFFF" />
        <circle cx="166.5" cy="142" r="1.8" fill="#FFFFFF" opacity="0.85" />
        {/* Soft upper eyelid droop for puzzled look */}
        <path
          d="M146 132 C152 119, 173 116, 185 128 C175 123, 157 125, 146 132 Z"
          fill="#4A9FE0"
          opacity="0.72"
        />

        {/* Right eye (slightly smaller/higher for charm) */}
        <ellipse cx="212" cy="141" rx="20" ry="23" fill={`url(#${eyeGradId})`} />
        <ellipse cx="212" cy="141" rx="20" ry="23" stroke="#1E5F9E" strokeWidth="1.2" opacity="0.28" />
        {/* Right pupil glancing up-left */}
        <circle cx="208" cy="136" r="10" fill={`url(#${pupilGradId})`} />
        <circle cx="204" cy="131" r="3.8" fill="#FFFFFF" />
        <circle cx="212" cy="140" r="1.6" fill="#FFFFFF" opacity="0.85" />
        <path
          d="M194 126 C205 116, 224 119, 231 131 C220 124, 203 122, 194 126 Z"
          fill="#3E94D6"
          opacity="0.72"
        />

        {/* Worried tilted eyebrows */}
        <path
          d="M144 118 C154 116, 165 111, 176 105"
          stroke="#184C84"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M146 116.5 C155 114.5, 165 109.5, 174 104.5"
          stroke="#3E96D8"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M201 106 C212 110, 222 115, 232 119"
          stroke="#184C84"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M203 105 C213 108.5, 222 113.5, 230 117.5"
          stroke="#3E96D8"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Tiny bewildered mouth with pink tongue */}
        <g>
          <path
            d="M174 186 C177 177, 198 175, 204 184 C206 189, 201 196, 189 196 C178 196, 172 191, 174 186 Z"
            fill="#162238"
          />
          <path
            d="M179 191 C183 185, 195 185, 199 191 C196 195, 192 196, 189 196 C185 196, 181 194, 179 191 Z"
            fill={`url(#${tongueGradId})`}
          />
          <path
            d="M179 182 C185 179, 194 179, 199 182"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      </g>

      {/* Raised right arm scratching top-right crown of head */}
      <g>
        {/* Subtle cast shadow on side of head */}
        <path
          d="M235 90 C252 104, 263 130, 260 158 C258 174, 250 184, 244 190"
          stroke="#144478"
          strokeWidth="14"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${softBlurId})`}
        />
        <path
          d="M242 184 C264 178, 286 156, 289 130 C292 108, 278 86, 252 76 C242 72, 230 70, 222 76 C214 82, 217 94, 228 96 C238 98, 246 99, 252 106 C262 117, 262 134, 254 146 C248 156, 242 162, 236 168 Z"
          fill={`url(#${armRightGradId})`}
        />
        {/* Fluffy paw resting on head */}
        <circle cx="219" cy="84" r="9.5" fill="#70C6F7" />
        <circle cx="230" cy="75" r="10" fill="#8EDBFF" />
        <circle cx="242" cy="78" r="9" fill="#63BBF2" />
        <path
          d="M222 86 C220 82, 222 77, 226 76 M233 78 C235 73, 240 72, 244 75"
          stroke="#1B5694"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.32"
        />
        <path
          d="M225 79 C232 74, 243 74, 252 79 C272 88, 284 106, 285 126"
          stroke="#D4F3FF"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M244 178 C264 170, 280 152, 283 130"
          stroke="#164A82"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.25"
        />
      </g>
    </svg>
  );
}
