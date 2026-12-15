let volume: Uint8Array<ArrayBuffer> | undefined

// Use the same seed for thumbnails, static frames and the WebGL texture.
export function noiseVolume() {
  if (volume) return volume
  volume = new Uint8Array(32 ** 3)
  let seed = 7853
  for (let i = 0; i < volume.length; i++) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    volume[i] = seed >>> 24
  }
  return volume
}

function smooth(x: number) {
  const f = Math.min(1, Math.max(0, x))
  return f * f * (3 - 2 * f)
}

// Bilinear slices of the same volume keep the software path lightweight.
function sample(values: Uint8Array, x: number, y: number, slice: number) {
  const ix = Math.floor(x), iy = Math.floor(y)
  const u = smooth(x - ix), v = smooth(y - iy)
  const i = ix & 31, j = (ix + 1) & 31
  const a = slice + (iy & 31) * 32, b = slice + ((iy + 1) & 31) * 32
  return ((1-v)*(values[a+i]*(1-u) + values[a+j]*u) +
    v*(values[b+i]*(1-u) + values[b+j]*u)) / 255 - .5
}

const buffers = new WeakMap<HTMLCanvasElement, { ctx: CanvasRenderingContext2D, image: ImageData }>()

export function render(ctx: CanvasRenderingContext2D, width: number, height: number, time: number,
  pointer: {x: number, y: number}, dark: boolean, palette?: readonly string[], still = false) {
  const size = Math.min(1, Math.sqrt(32_000 / (width * height)))
  const w = Math.max(1, Math.round(width * size)), h = Math.max(1, Math.round(height * size))
  let buffer = buffers.get(ctx.canvas)
  if (!buffer || buffer.image.width !== w || buffer.image.height !== h) {
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const small = canvas.getContext('2d')
    if (!small) return
    buffer = {ctx:small, image:small.createImageData(w,h)}
    buffers.set(ctx.canvas,buffer)
  }
  const data = buffer.image.data
  const values = noiseVolume()
  const [ice, blue, violet] = (palette ?? ['#44dcff','#3269fc','#9961ff']).map(hex => {
    const rgb = parseInt(hex.slice(1),16)
    return [rgb >> 16, rgb >> 8 & 255, rgb & 255]
  })
  const scale = Math.min(1.65, Math.max(.72, width / height))
  const entrance = still ? 2.1 : Math.min(time*.57,2.1)
  let i = 0
  for (let y = 0; y < h; y++) {
    const ry = y/h + .034 + pointer.y*.022
    for (let x = 0; x < w; x++) {
      const rx = (x/w - 1.035 + pointer.x*.022)*scale
      const radius = Math.sqrt(rx*rx + ry*ry)
      const bearing = (rx + ry)/(radius+.16)
      const eddy = sample(values,rx*2.15 + time*.031,ry*2.15,7168)
      const drift = sample(values,bearing*2.05,3.3+time*.055,8192)
      const u = 6.3 + bearing*2.29 + eddy*.46 + ry*.83
      const v = 9.1 + radius*(2.85+.82*drift) - time*.205 + eddy*.48
      const dx = sample(values, u*.83, v*.85, 1024)
      const dy = sample(values, u + time*.022, v, 4096)
      const a = u + dx*.95, b = v + dy*.83
      const flow = sample(values, a*1.7,b*1.5,2048)
      const depth = smooth(.5 + dy - dx*.54)
      const density = sample(values, a*1.4 + flow*.68,b*1.2 + flow*.85,3072) +
        sample(values,a*3.9,b*4.2+flow*1.8,5120)*.42 + sample(values,a*8,b*8,6144)*.14
      const mist = smooth(.46 + density + flow*.31)
      const tint = smooth(.53 + dx + dy*.45)
      for (let c = 0; c < 3; c++) {
        const color = violet[c]*(1-tint) + ice[c]*tint
        const pigment = color + (blue[c]-color)*depth*.58
        const light = dark ? (ice[c]+255)/2 : 255
        data[i++] = (pigment + (light-pigment)*mist*.76) * (dark ? .64+.26*mist : 1)
      }
      const extent = radius + .29*dy + .17*flow
      data[i++] = (34 + depth*109 + mist*96) * (1-.86*smooth((extent-.22)/1.44)) *
        (1-smooth((extent-entrance-.05)/.89))
    }
  }
  buffer.ctx.putImageData(buffer.image, 0, 0)
  ctx.clearRect(0,0,width,height)
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(buffer.ctx.canvas, 0,0,width,height)
}
