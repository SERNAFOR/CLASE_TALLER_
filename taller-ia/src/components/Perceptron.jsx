import { useEffect, useRef, useState } from 'react'

// Perceptrón simplificado: 1 peso (w) + sesgo (b).
// w2 = 1 fijo internamente, el usuario solo mueve w (w1) y b.
// Frontera: w·x + y + b = 0  →  y = -w·x - b

const N = 14
const SIZE = 360

function generarPuntos() {
  let seed = 12345
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed / 0x7fffffff
  }
  const pts = []
  for (let i = 0; i < N; i++) {
    pts.push({ x: rnd() * 0.8 - 0.9, y: rnd() * 0.8 - 0.9, label: -1 })
    pts.push({ x: rnd() * 0.8 + 0.1, y: rnd() * 0.8 + 0.1, label: 1 })
  }
  return pts
}

const PUNTOS = generarPuntos()

function predecir(p, w, b) {
  return w * p.x + p.y + b >= 0 ? 1 : -1
}

export default function Perceptron() {
  const canvasRef = useRef(null)
  const [w, setW] = useState(0.6)
  const [b, setB] = useState(0.1)
  const [entrenando, setEntrenando] = useState(false)

  const aciertos = PUNTOS.filter((p) => predecir(p, w, b) === p.label).length
  const perfecto = aciertos === PUNTOS.length

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const S = SIZE
    // El lienzo se dibuja a la resolucion real del dispositivo: proyectado o con
    // zoom, un backing store de 360x360 se ve como una mancha.
    const dpr = Math.min(window.devicePixelRatio || 1, 3)
    canvas.width = S * dpr
    canvas.height = S * dpr
    const ctx = canvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const px = (x) => ((x + 1) / 2) * S
    const py = (y) => S - ((y + 1) / 2) * S
    const yAt = (x) => -w * x - b
    const esPos = (x, y) => w * x + y + b >= 0

    ctx.clearRect(0, 0, S, S)

    // Los dos semiplanos, como poligonos. Antes era un bucle por pixel con dos
    // tintes casi identicos (contraste 1,07:1): proyectados eran el mismo blanco.
    ctx.fillStyle = '#d6e4f5'
    ctx.fillRect(0, 0, S, S)
    const BIG = S * 3
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(px(-3), py(yAt(-3)))
    ctx.lineTo(px(3), py(yAt(3)))
    ctx.lineTo(px(3), py(yAt(3)) - BIG)
    ctx.lineTo(px(-3), py(yAt(-3)) - BIG)
    ctx.closePath()
    ctx.fill()

    // Etiqueta dentro de cada region: el color solo no basta en un proyector,
    // ni para quien no distingue rojo de azul.
    ctx.font = '600 15px Inter, system-ui, sans-serif'
    ctx.fillStyle = '#37474f'
    const esquinas = [
      [-0.88, 0.88, 'left', 'top'],
      [0.88, 0.88, 'right', 'top'],
      [-0.88, -0.88, 'left', 'bottom'],
      [0.88, -0.88, 'right', 'bottom'],
    ]
    for (const lado of [true, false]) {
      const e = esquinas.find(([x, y]) => esPos(x, y) === lado)
      if (!e) continue
      ctx.textAlign = e[2]
      ctx.textBaseline = e[3]
      ctx.fillText(lado ? 'lado rojo' : 'lado azul', px(e[0]), py(e[1]))
    }

    // La frontera, gruesa: un proyector se come los trazos finos.
    ctx.strokeStyle = '#1b5e20'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(px(-1), py(yAt(-1)))
    ctx.lineTo(px(1), py(yAt(1)))
    ctx.stroke()

    // Puntos: el anillo distingue acierto de fallo por FORMA (continuo vs
    // discontinuo), no solo por color.
    for (const p of PUNTOS) {
      const ok = predecir(p, w, b) === p.label
      ctx.beginPath()
      ctx.arc(px(p.x), py(p.y), 8, 0, Math.PI * 2)
      ctx.fillStyle = p.label === 1 ? '#e53935' : '#1e88e5'
      ctx.fill()
      ctx.lineWidth = 3
      ctx.setLineDash(ok ? [] : [4, 3])
      ctx.strokeStyle = ok ? '#1b5e20' : '#37474f'
      ctx.stroke()
      ctx.setLineDash([])
    }
  }, [w, b])

  // Aprendizaje automático
  useEffect(() => {
    if (!entrenando) return
    let cancelado = false
    // El peso de y queda fijo en 1, como en predecir() y en la recta dibujada: si
    // la regla lo cambiara, terminaria con puntos que en pantalla siguen mal.
    let cw = w, cb = b
    const tasa = 0.05

    let rafId
    function paso() {
      if (cancelado) return
      let corrigio = false
      for (const p of PUNTOS) {
        const pred = predecir(p, cw, cb)
        if (pred !== p.label) {
          cw  += tasa * p.label * p.x
          cb  += tasa * p.label
          corrigio = true
          break
        }
      }
      setW(cw)
      setB(cb)
      if (corrigio) rafId = requestAnimationFrame(paso)
      else setEntrenando(false)
    }
    rafId = requestAnimationFrame(paso)
    return () => { cancelado = true; cancelAnimationFrame(rafId) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entrenando])

  function reiniciar() {
    setEntrenando(false)
    setW(0.6)
    setB(0.1)
  }

  return (
    <div className="perceptron">
      <div className="perceptron__canvas-wrap">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="perceptron__canvas"
          aria-label="Plano con puntos azules y rojos y la recta que los separa"
        />
        <div className={'perceptron__marcador' + (perfecto ? ' perceptron__marcador--ok' : '')}>
          {perfecto ? '✅ ¡Separados!' : `Aciertos: ${aciertos} / ${PUNTOS.length}`}
        </div>
      </div>

      <div className="perceptron__controles">
        <Slider label="Peso w (inclina la frontera)" value={w} onChange={setW} />
        <Slider label="Sesgo b (desplaza la frontera)" value={b} onChange={setB} />

        <div className="perceptron__eq">
          <span className="perceptron__eq-nota">
            Por encima de la recta, <strong>clase roja</strong>. Por debajo,{' '}
            <strong>clase azul</strong>. La recta verde es la frontera: ahi la neurona duda.
          </span>
          {/* Plegada a proposito: la regla del proyecto es "cero formulas a la
              vista". Reutiliza las clases del bloque `formula`: sin CSS nuevo. */}
          <details className="bloque-formula bloque-formula--plegable">
            <summary className="bloque-formula__summary">
              🔬 La cuenta que hay detras · para los mas tecnicos
            </summary>
            <code className="bloque-formula__eq">
              z = ({w.toFixed(2)})·x + (1.00)·y + ({b.toFixed(2)})
            </code>
            <span className="perceptron__eq-nota">
              Si z ≥ 0 → clase roja. Si z &lt; 0 → clase azul. La recta es donde z = 0.
            </span>
          </details>
        </div>

        <div className="perceptron__botones">
          <button
            className="btn btn--primary"
            onClick={() => setEntrenando(true)}
            disabled={entrenando || perfecto}
            title={perfecto ? 'Ya están separados: la máquina no tiene nada que aprender' : undefined}
          >
            {entrenando ? 'Aprendiendo…' : '▶ Aplicar regla de aprendizaje'}
          </button>
          <button className="btn" onClick={reiniciar}>↺ Reiniciar sliders</button>
        </div>
        {perfecto && (
          <p className="perceptron__nota" style={{ color: '#2e7d32', fontWeight: 600 }}>
            ✅ Ya están separados — la máquina no tiene nada que corregir. Usa ↺ para volver a empezar.
          </p>
        )}

        <p className="perceptron__nota">
          Mueve <strong>w</strong> para inclinar la recta y <strong>b</strong> para desplazarla,
          o deja que el algoritmo aplique la regla de Rosenblatt:{' '}
          <code>w ← w + η·y·x</code> en cada punto mal clasificado, hasta converger.
        </p>
      </div>
    </div>
  )
}

function Slider({ label, value, onChange }) {
  return (
    <label className="slider">
      <span className="slider__label">
        {label} <span className="slider__val">{value.toFixed(2)}</span>
      </span>
      <input
        type="range"
        min="-1"
        max="1"
        step="0.01"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  )
}
