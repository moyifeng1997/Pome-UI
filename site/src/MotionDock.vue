<template>
  <div class="dock" aria-hidden="true">
    <div class="tile sky">
      <svg viewBox="0 0 100 100">
        <circle cx="37" cy="39" r="21" fill="#ffcf31"/>
        <path fill="white" fill-opacity=".94" d="M28 78a15 15 0 1 1 2-30 22 22 0 0 1 43-1 16 16 0 1 1 1 31Z"/>
      </svg>
    </div>
    <div class="tile petals">
      <svg viewBox="0 0 100 100">
        <rect v-for="(color, i) in ['#ffae00','#f8d900','#96dd24','#29c39b','#1799ff','#745eea','#ed339b','#ff512e']"
          :key="color" x="37" y="6" width="26" height="42" rx="13" :fill="color" fill-opacity=".83" :transform="'rotate(' + i*45 + ' 50 50)'"/>
      </svg>
    </div>
    <img src="/pome.svg" class="tile logo" alt="">
    <div class="tile music">
      <svg viewBox="0 0 100 100">
        <path fill="white" d="M36 33q0-5 5-6l31-7q5-1 5 4v40c0 14-22 16-22 5q0-8 15-10V36L43 42v30c0 14-23 16-23 5q0-8 16-10Z"/>
      </svg>
    </div>
    <div class="tile clock">
      <svg viewBox="0 0 100 100" stroke="#18181c" stroke-linecap="round">
        <circle cx="50" cy="50" r="45" fill="#fff"/>
        <path v-for="n in 12" :key="n" d="M50 10v5" :transform="'rotate(' + n*30 + ' 50 50)'" stroke-width="2.4"/>
        <path d="M31 39 50 50 74 29" fill="none" stroke-width="5"/>
        <path d="M50 44v41" stroke="#ff7a06" stroke-width="2"/>
        <circle cx="50" cy="50" r="3" stroke="none" fill="#ff7a06"/>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.dock {
  width:min(85%,559px);display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;
  gap:3.5%;padding:3%;border-radius:7% / 30%;margin-bottom:36px;
  background:linear-gradient(125deg,#ffffff8f,#f3faff4f);border:1px solid #fffd;
  box-shadow:0 18px 38px #1f498b29,inset 0 1px 2px #fff9,inset 0 -1px 4px #fff6;
  backdrop-filter:blur(20px) saturate(1.25);
}
.tile {display:block;width:100%;aspect-ratio:1;border-radius:23%;box-shadow:inset 0 1px 1px #fff7,0 3px 7px #17378226,0 1px 2px #15306522}
svg {display:block;width:100%}
.logo {background:linear-gradient(145deg,#fff,#def0ff);padding:10%}
.sky {background:linear-gradient(#0876ed,#66d3ff)}
.petals {background:#fff}
.music {background:linear-gradient(#ff637a,#f20e43)}
.clock {background:linear-gradient(#35363d,#06060a)}
@media(max-width:540px) {
  .dock {width:92%;margin-bottom:26px}
}
</style>
