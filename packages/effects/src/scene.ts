import {
  Color, Data3DTexture, LinearFilter, Mesh, OrthographicCamera, PlaneGeometry,
  RedFormat, RepeatWrapping, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three'
import { mistFragment } from './mist.js'
import { noiseVolume } from './fallback.js'
import type { AuroraOptions } from './index.js'

export function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, options: AuroraOptions) {
  const renderer = new WebGLRenderer({canvas, context, alpha:true, depth:false})
  renderer.debug.onShaderError = (gl, program, vert, frag) => {
    throw new Error([gl.getProgramInfoLog(program), gl.getShaderInfoLog(vert), gl.getShaderInfoLog(frag)].join('\n'))
  }
  // A small repeating 3D texture supplies coherent noise at every depth.
  const volume = new Data3DTexture(noiseVolume(), 32, 32, 32)
  volume.format = RedFormat
  volume.minFilter = volume.magFilter = LinearFilter
  volume.wrapS = volume.wrapT = volume.wrapR = RepeatWrapping
  volume.needsUpdate = true
  const [ice, blue, violet] = (options.colors ?? ['#44dcff', '#3269fc', '#9961ff'])
    .map(hex => new Color(hex).convertLinearToSRGB())
  const uniforms = {
    ice: {value: ice}, blue: {value: blue}, violet: {value: violet}, volume: {value: volume},
    intensity: {value: options.intensity ?? 1}, progress: {value: 0}, night: {value: 0},
    clockTime: {value: 0}, cursor: {value: new Vector3()},
    compact: {value: 0}, aspect: {value: 1},
  }
  const camera = new OrthographicCamera(-1,1,1,-1,0,1)
  const fog = new Mesh(new PlaneGeometry(2,2), new ShaderMaterial({
    uniforms,
    vertexShader: `varying vec2 coord;
      void main() { coord = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: mistFragment,
    transparent: true, depthTest: false, depthWrite: false,
  }))
  fog.frustumCulled = false
  return {
    canvas,
    resize(width: number, height: number, ratio: number) {
      uniforms.compact.value = Number(width <= 950)
      uniforms.aspect.value = width / height
      renderer.setSize(Math.round(width * ratio), Math.round(height * ratio), false)
    },
    draw(time: number, pointer: {x: number, y: number, strength: number}, scroll: number, dark: boolean) {
      uniforms.clockTime.value = time
      uniforms.progress.value = scroll
      uniforms.night.value = Number(dark)
      uniforms.cursor.value.set(pointer.x, pointer.y, pointer.strength)
      renderer.render(fog, camera)
    },
    dispose() {
      fog.geometry.dispose()
      fog.material.dispose()
      volume.dispose()
      renderer.dispose()
      if (!context.isContextLost()) renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
