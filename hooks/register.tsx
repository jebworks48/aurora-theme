import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Aurora: a polar night sky with teal, green and violet light. Dark only.
const { theme, problems } = makeColors({
  label: 'Aurora',
  only: 'dark',
  roles: { accent: '#3ee0c8', danger: '#ff6b8a', success: '#5ef08a', warning: '#f2c86b', pro: '#a98bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a1020',
        'surface-1': '#101a2c',
        'surface-2': '#152236',
        'surface-3': '#1a2a40',
        'text-primary': '#e8f4f6',
        'text-secondary': '#b9cfd8',
        'text-muted': '#8fa8b6',
      },
    },
  },
})

// Three soft curtains of light that sway slowly over a starry sky.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a18"/><stop offset="0.6" stop-color="#0a1426"/><stop offset="1" stop-color="#0d1a2a"/></linearGradient>
<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ef08a" stop-opacity="0"/><stop offset="0.45" stop-color="#5ef08a" stop-opacity="0.55"/><stop offset="1" stop-color="#3ee0c8" stop-opacity="0"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a98bff" stop-opacity="0"/><stop offset="0.4" stop-color="#a98bff" stop-opacity="0.45"/><stop offset="1" stop-color="#3ee0c8" stop-opacity="0"/></linearGradient>
<linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ee0c8" stop-opacity="0"/><stop offset="0.5" stop-color="#3ee0c8" stop-opacity="0.5"/><stop offset="1" stop-color="#5ef08a" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="28"/></filter>
</defs>
<style>
.c1 { animation: sway1 38s ease-in-out infinite alternate; transform-origin: 800px 300px; }
.c2 { animation: sway2 52s ease-in-out infinite alternate; transform-origin: 800px 260px; }
.c3 { animation: sway3 44s ease-in-out infinite alternate; transform-origin: 800px 340px; }
.stars { animation: twinkle 9s ease-in-out infinite alternate; }
@keyframes sway1 { from { transform: translateX(-60px) skewX(-6deg); opacity: 0.75; } to { transform: translateX(70px) skewX(5deg); opacity: 1; } }
@keyframes sway2 { from { transform: translateX(80px) skewX(5deg); opacity: 0.6; } to { transform: translateX(-70px) skewX(-6deg); opacity: 0.9; } }
@keyframes sway3 { from { transform: translateX(-40px) skewX(4deg); opacity: 0.7; } to { transform: translateX(50px) skewX(-4deg); opacity: 0.95; } }
@keyframes twinkle { from { opacity: 0.55; } to { opacity: 0.85; } }
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<g class="stars" fill="#dfefff" opacity="0.7">
<circle cx="90" cy="70" r="1.4"/><circle cx="240" cy="150" r="1"/><circle cx="410" cy="60" r="1.2"/><circle cx="560" cy="190" r="0.9"/><circle cx="700" cy="40" r="1.3"/><circle cx="880" cy="120" r="1"/><circle cx="1020" cy="70" r="1.5"/><circle cx="1180" cy="170" r="1"/><circle cx="1330" cy="50" r="1.2"/><circle cx="1490" cy="130" r="1"/><circle cx="150" cy="330" r="0.9"/><circle cx="1450" cy="360" r="1.1"/><circle cx="60" cy="520" r="1"/><circle cx="1550" cy="560" r="0.9"/><circle cx="320" cy="90" r="0.8"/><circle cx="1260" cy="95" r="0.8"/>
</g>
<g filter="url(#soft)">
<path class="c1" d="M-100 420 C 200 180, 420 330, 700 220 S 1200 120, 1700 300 L 1700 620 C 1300 480, 1000 560, 700 520 S 200 640, -100 700 Z" fill="url(#g1)"/>
<path class="c2" d="M-100 260 C 260 120, 520 260, 820 160 S 1300 60, 1700 200 L 1700 460 C 1320 360, 1040 440, 780 400 S 260 480, -100 520 Z" fill="url(#g2)"/>
<path class="c3" d="M-100 520 C 300 360, 600 470, 900 380 S 1400 300, 1700 420 L 1700 700 C 1350 600, 1050 660, 800 640 S 250 720, -100 760 Z" fill="url(#g3)"/>
</g>
<rect y="780" width="1600" height="220" fill="#060b16" opacity="0.6"/>
<path d="M0 1000 L0 900 L120 860 L230 905 L360 840 L470 890 L600 850 L760 910 L900 860 L1040 900 L1180 845 L1320 895 L1460 860 L1600 890 L1600 1000 Z" fill="#04070f"/>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'aurora', glass: { blur: 20, tint: '#0a1020', opacity: 0.72 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Slow curtains of green, teal and violet northern lights over a starry night sky" />
  })
}
