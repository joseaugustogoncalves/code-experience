<script setup>
import {
  ref,
  computed,
  onBeforeUnmount
} from 'vue'

import {
  Terminal,
  Timer,
  Lock,
  Unlock,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Volume2,
  VolumeX,
  Trophy,
  CheckCircle,
  AlertTriangle
} from 'lucide-vue-next'

import MissionLayout from '../components/MissionLayout.vue'
import { usePassport } from '../composables/usePassport'

const missionId = 'escape-room'

const { completeActivity } = usePassport()

const GAME_DURATION = 600

/* =========================
   DESAFIOS
========================= */

const challenges = [
  {
    title: 'ACCESS DENIED',
    category: 'LOGIC',
    description: 'Qual é o próximo número da sequência?',
    code: '2 → 4 → 8 → 16 → ?',
    options: ['18', '24', '32', '64'],
    answer: '32',
    hint: 'Cada número é o dobro do anterior.',
    digit: '3'
  },
  {
    title: 'DECODE THE MESSAGE',
    category: 'CRYPTOGRAPHY',
    description: 'Recua uma posição no alfabeto para cada letra.',
    code: 'D P E F',
    options: ['CODE', 'DATA', 'JAVA', 'BYTE'],
    answer: 'CODE',
    hint: 'A letra D transforma-se em C.',
    digit: '2'
  },
  {
    title: 'DEBUG THE SYSTEM',
    category: 'PROGRAMMING',
    description: 'Que operador permite obter o resultado 10?',
    code: `let x = 5;
let y = 5;

console.log(x ? y);`,
    options: ['-', '+', '*', '/'],
    answer: '+',
    hint: 'Precisamos de somar os dois valores.',
    digit: '1'
  },
  {
    title: 'FREEDOM PROTOCOL',
    category: 'HISTORY',
    description: 'Que canção de José Afonso foi uma das senhas do 25 de Abril?',
    code: 'TRANSMISSÃO INTERCETADA\nPORTUGAL // 1974',
    options: [
      'Os Vampiros',
      'Grândola, Vila Morena',
      'Utopia',
      'Galinhas do Mato'
    ],
    answer: 'Grândola, Vila Morena',
    hint: 'Uma vila morena, terra da fraternidade.',
    digit: '4'
  },
  {
    title: 'FINAL OVERRIDE',
    category: 'SYSTEM ACCESS',
    description: 'Introduz os quatro dígitos recolhidos pela ordem dos desafios.',
    code: 'ENTER ACCESS CODE: _ _ _ _',
    options: [],
    answer: '3214',
    hint: 'Consulta os quatro dígitos da tua ACCESS KEY.'
  }
]

/* =========================
   ESTADO DO JOGO
========================= */

const gameState = ref('intro')
const currentIndex = ref(0)
const timeLeft = ref(GAME_DURATION)

const collectedDigits = ref([])
const selectedAnswer = ref('')
const finalCode = ref('')

const feedback = ref('')
const feedbackType = ref('')

const showHint = ref(false)
const solved = ref(false)
const soundEnabled = ref(true)

const attempts = ref(0)
const hintsUsed = ref(0)

let timer = null
let deadline = 0
let audioContext = null

/* =========================
   COMPUTED
========================= */

const currentChallenge = computed(() => {
  return challenges[currentIndex.value]
})

const formattedTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60)
  const seconds = timeLeft.value % 60

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const progress = computed(() => {
  const completed = currentIndex.value + (solved.value ? 1 : 0)

  return Math.round(
    (completed / challenges.length) * 100
  )
})

const elapsedTime = computed(() => {
  const elapsed = GAME_DURATION - timeLeft.value
  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60

  return `${minutes}m ${seconds}s`
})

const isFinalChallenge = computed(() => {
  return currentIndex.value === challenges.length - 1
})

/* =========================
   EFEITOS SONOROS
========================= */

function playSound(type) {
  if (!soundEnabled.value) return

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext

    if (!AudioContextClass) return

    if (!audioContext) {
      audioContext = new AudioContextClass()
    }

    if (audioContext.state === 'suspended') {
      audioContext.resume().catch(() => {})
    }

    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()

    const now = audioContext.currentTime

    oscillator.connect(gain)
    gain.connect(audioContext.destination)

    oscillator.type = 'triangle'

    const frequencies = {
      success: 880,
      error: 160,
      click: 440,
      victory: 1200
    }

    oscillator.frequency.setValueAtTime(
      frequencies[type] || 440,
      now
    )

    gain.gain.setValueAtTime(0.08, now)

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      now + 0.3
    )

    oscillator.start(now)
    oscillator.stop(now + 0.3)

  } catch {
    // O jogo continua mesmo sem áudio.
  }
}

function toggleSound() {
  soundEnabled.value = !soundEnabled.value

  if (soundEnabled.value) {
    playSound('click')
  }
}

/* =========================
   TEMPORIZADOR
========================= */

function stopTimer() {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function updateTimer() {
  timeLeft.value = Math.max(
    0,
    Math.ceil((deadline - Date.now()) / 1000)
  )

  if (timeLeft.value === 0) {
    stopTimer()
    gameState.value = 'timeout'
    playSound('error')
  }
}

function startTimer() {
  stopTimer()

  deadline = Date.now() + GAME_DURATION * 1000

  updateTimer()

  timer = setInterval(updateTimer, 250)
}

/* =========================
   INICIAR JOGO
========================= */

function startGame() {
  stopTimer()

  currentIndex.value = 0
  timeLeft.value = GAME_DURATION

  collectedDigits.value = []
  selectedAnswer.value = ''
  finalCode.value = ''

  feedback.value = ''
  feedbackType.value = ''

  showHint.value = false
  solved.value = false

  attempts.value = 0
  hintsUsed.value = 0

  gameState.value = 'playing'

  playSound('click')
  startTimer()
}

/* =========================
   VALIDAR RESPOSTAS
========================= */

function checkAnswer(answer) {
  if (
    gameState.value !== 'playing' ||
    solved.value
  ) {
    return
  }

  updateTimer()

  if (gameState.value !== 'playing') return

  selectedAnswer.value = answer

  attempts.value++

  const correct =
    String(answer).trim().toUpperCase() ===
    currentChallenge.value.answer.toUpperCase()

  if (!correct) {
    feedbackType.value = 'error'

    const messages = [
      'ACCESS DENIED. Até os programadores falham.',
      'ERROR 404: resposta correta não encontrada.',
      'O sistema não ficou impressionado. Tenta novamente!',
      'Nem tudo se resolve desligando e voltando a ligar.'
    ]

    feedback.value =
      messages[Math.floor(Math.random() * messages.length)]

    playSound('error')

    return
  }

  solved.value = true
  feedbackType.value = 'success'

  if (isFinalChallenge.value) {
    finishGame()
    return
  }

  const digit = currentChallenge.value.digit

  collectedDigits.value.push(digit)

  feedback.value =
    `ACCESS GRANTED. Dígito ${digit} desbloqueado!`

  playSound('success')
}

/* =========================
   PRÓXIMO DESAFIO
========================= */

function nextChallenge() {
  if (
    !solved.value ||
    isFinalChallenge.value ||
    gameState.value !== 'playing'
  ) {
    return
  }

  currentIndex.value++

  selectedAnswer.value = ''
  feedback.value = ''
  feedbackType.value = ''
  showHint.value = false
  solved.value = false

  playSound('click')
}

/* =========================
   PISTAS
========================= */

function toggleHint() {
  if (!showHint.value) {
    hintsUsed.value++
  }

  showHint.value = !showHint.value

  playSound('click')
}

/* =========================
   CÓDIGO FINAL
========================= */

function sanitizeCode(event) {
  finalCode.value = event.target.value
    .replace(/\D/g, '')
    .slice(0, 4)

  event.target.value = finalCode.value
}

function validateFinalCode() {
  if (finalCode.value.length !== 4) {
    feedbackType.value = 'error'
    feedback.value = 'O código deve conter quatro dígitos.'
    return
  }

  checkAnswer(finalCode.value)
}

/* =========================
   TERMINAR JOGO
========================= */

function finishGame() {
  stopTimer()

  const registered = completeActivity(missionId)

  if (!registered) {
    console.error(
      'Não foi possível registar a missão:',
      missionId
    )

    feedbackType.value = 'error'
    feedback.value =
      'Não foi possível registar a missão no passaporte.'

    solved.value = false
    return
  }

  gameState.value = 'victory'

  playSound('victory')
}

/* =========================
   LIMPEZA
========================= */

onBeforeUnmount(() => {
  stopTimer()

  if (audioContext) {
    audioContext.close().catch(() => {})
  }
})
</script>

<template>
  <MissionLayout
    :mission-id="missionId"
    number="01"
    title="ESCAPE THE SYSTEM"
    subtitle="ESCAPE ROOM"
    color="#f4ed32"
    :icon="Terminal"
  >

    <div class="escape-room">

      <!-- TERMINAL HEADER -->

      <header class="terminal-header">

        <div class="terminal-status">
          <span class="online-dot"></span>
          SYSTEM_TERMINAL
        </div>

        <div class="terminal-controls">

          <div
            class="timer"
            :class="{ urgent: timeLeft <= 60 }"
          >
            <Timer :size="19" />
            {{ formattedTime }}
          </div>

          <button
            class="sound-button"
            type="button"
            :aria-label="soundEnabled
              ? 'Silenciar som'
              : 'Ativar som'"
            @click="toggleSound"
          >
            <Volume2
              v-if="soundEnabled"
              :size="21"
            />

            <VolumeX
              v-else
              :size="21"
            />
          </button>

        </div>

      </header>

      <!-- INTRODUÇÃO -->

      <section
        v-if="gameState === 'intro'"
        class="game-intro"
      >

        <div class="intro-icon">
          <Terminal :size="72" />
        </div>

        <span class="system-label danger">
          SYSTEM ALERT // ACCESS DENIED
        </span>

        <h2 class="game-title">
          O SISTEMA FOI
          <span>BLOQUEADO_</span>
        </h2>

        <p class="game-description">
          Quatro códigos secretos. Um último bloqueio.
          A liberdade do sistema está nas tuas mãos.
        </p>

        <p class="game-description">
          Tens dez minutos para resolver os desafios
          e recuperar o acesso.
          Não vale desligar e voltar a ligar.
        </p>

        <div class="intro-stats">

          <div class="intro-stat">
            <strong>05</strong>
            <span>DESAFIOS</span>
          </div>

          <div class="intro-stat">
            <strong>10:00</strong>
            <span>TEMPO</span>
          </div>

          <div class="intro-stat">
            <strong>200</strong>
            <span>XP</span>
          </div>

        </div>

        <button
          class="game-button primary-button"
          @click="startGame"
        >
          INICIAR MISSÃO
          <ArrowRight :size="22" />
        </button>

        <div class="intro-note">
          NÃO PRECISAS DE SABER PROGRAMAR.
          AINDA.
        </div>

      </section>

      <!-- JOGO -->

      <section
        v-else-if="gameState === 'playing'"
        class="game-content"
      >

        <div class="level-header">

          <span>
            LEVEL_{{ String(currentIndex + 1).padStart(2, '0') }}
            / 05
          </span>

          <span>{{ progress }}%</span>

        </div>

        <div class="game-progress">

          <div
            v-for="(_, index) in challenges"
            :key="index"
            class="progress-block"
            :class="{
              active: index === currentIndex,
              completed:
                index < currentIndex ||
                (index === currentIndex && solved)
            }"
          ></div>

        </div>

        <!-- INVENTÁRIO -->

        <div class="access-key">

          <div class="key-label">
            <Lock :size="16" />
            ACCESS KEY
          </div>

          <div class="key-digits">

            <div
              v-for="index in 4"
              :key="index"
              class="key-digit"
              :class="{
                unlocked: collectedDigits[index - 1]
              }"
            >
              {{ collectedDigits[index - 1] || '?' }}
            </div>

          </div>

        </div>

        <!-- DESAFIO -->

        <div class="challenge">

          <span class="system-label">
            {{ currentChallenge.category }}
          </span>

          <h2 class="challenge-title">
            {{ currentChallenge.title }}_
          </h2>

          <p class="game-description">
            {{ currentChallenge.description }}
          </p>

          <div class="code-panel">

            <div class="code-panel-header">
              <div class="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>terminal.exe</span>
            </div>

            <pre>{{ currentChallenge.code }}</pre>

          </div>

          <!-- OPÇÕES -->

          <div
            v-if="!isFinalChallenge"
            class="answer-grid"
          >

            <button
              v-for="option in currentChallenge.options"
              :key="option"
              type="button"
              class="answer-button"
              :disabled="solved"
              :class="{
                correct:
                  solved &&
                  selectedAnswer === option,

                incorrect:
                  !solved &&
                  selectedAnswer === option &&
                  feedbackType === 'error'
              }"
              @click="checkAnswer(option)"
            >
              {{ option }}

              <CheckCircle
                v-if="solved && selectedAnswer === option"
                :size="19"
              />
            </button>

          </div>

          <!-- CÓDIGO FINAL -->

          <form
            v-else
            class="final-form"
            @submit.prevent="validateFinalCode"
          >

            <label for="final-code">
              SECURITY CODE
            </label>

            <input
              id="final-code"
              :value="finalCode"
              class="final-input"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              maxlength="4"
              placeholder="0000"
              @input="sanitizeCode"
            />

            <button
              type="submit"
              class="game-button primary-button"
            >
              <Unlock :size="22" />
              DESBLOQUEAR SISTEMA
            </button>

          </form>

          <!-- FEEDBACK -->

          <div
            v-if="feedback"
            class="feedback"
            :class="feedbackType"
            role="status"
          >

            <CheckCircle
              v-if="feedbackType === 'success'"
              :size="22"
            />

            <AlertTriangle
              v-else
              :size="22"
            />

            <span>{{ feedback }}</span>

          </div>

          <!-- PISTAS -->

          <button
            v-if="!solved"
            class="hint-button"
            type="button"
            @click="toggleHint"
          >
            <Lightbulb :size="19" />

            {{
              showHint
                ? 'ESCONDER PISTA'
                : 'PRECISO DE UMA PISTA'
            }}
          </button>

          <div
            v-if="showHint && !solved"
            class="hint-panel"
          >
            {{ currentChallenge.hint }}
          </div>

          <!-- PRÓXIMO NÍVEL -->

          <button
            v-if="solved && !isFinalChallenge"
            class="game-button primary-button"
            @click="nextChallenge"
          >
            PRÓXIMO DESAFIO
            <ArrowRight :size="22" />
          </button>

        </div>

      </section>

      <!-- VITÓRIA -->

      <section
        v-else-if="gameState === 'victory'"
        class="result-screen victory-screen"
      >

        <div class="result-icon">
          <Trophy :size="78" />
        </div>

        <span class="system-label">
          ACCESS GRANTED // MISSION COMPLETED
        </span>

        <h2 class="game-title">
          FREEDOM
          <span>UNLOCKED_</span>
        </h2>

        <p class="game-description">
          Conseguiste recuperar a liberdade do sistema.
          Afinal, havia vida para além do botão reiniciar.
        </p>

        <div class="xp-reward">
          +200 XP
        </div>

        <div class="result-stats">

          <div>
            <span>TEMPO</span>
            <strong>{{ elapsedTime }}</strong>
          </div>

          <div>
            <span>TENTATIVAS</span>
            <strong>{{ attempts }}</strong>
          </div>

          <div>
            <span>PISTAS</span>
            <strong>{{ hintsUsed }}</strong>
          </div>

        </div>

        <div class="passport-message">
          <CheckCircle :size="22" />
          Missão registada no Digital Passport.
        </div>

        <RouterLink
          to="/"
          class="game-button primary-button"
        >
          VOLTAR AO PASSAPORTE
          <ArrowRight :size="22" />
        </RouterLink>

        <button
          class="game-button secondary-button"
          @click="startGame"
        >
          <RotateCcw :size="19" />
          JOGAR NOVAMENTE
        </button>

      </section>

      <!-- TEMPO ESGOTADO -->

      <section
        v-else-if="gameState === 'timeout'"
        class="result-screen timeout-screen"
      >

        <div class="result-icon">
          <Timer :size="78" />
        </div>

        <span class="system-label danger">
          SYSTEM FAILURE // TIME OUT
        </span>

        <h2 class="game-title">
          TIME
          <span>OUT_</span>
        </h2>

        <p class="game-description">
          O sistema venceu esta ronda.
          Até os melhores programadores precisam
          de uma segunda tentativa.
        </p>

        <button
          class="game-button primary-button"
          @click="startGame"
        >
          <RotateCcw :size="22" />
          TENTAR NOVAMENTE
        </button>

        <RouterLink
          to="/"
          class="game-button secondary-button"
        >
          VOLTAR À BASE
        </RouterLink>

      </section>

      <!-- FOOTER -->

      <footer class="terminal-footer">
        <span>CODE EXPERIENCE // 2026</span>
        <span>ESCAPE_PROTOCOL_V1.0</span>
      </footer>

    </div>

  </MissionLayout>
</template>
<style scoped>
/* =========================
   TERMINAL
========================= */

.escape-room {
  --terminal-bg: #10233b;
  --terminal-dark: #081727;
  --terminal-green: #43d46b;
  --terminal-yellow: #f4ed32;
  --terminal-blue: #498dc1;
  --terminal-red: #ff7777;
  --terminal-muted: #aab9ca;

  width: 100%;
  max-width: 900px;
  min-width: 0;

  margin: 0 auto;

  background: var(--terminal-bg);
  color: #ffffff;

  border: 2px solid #10233b;
  box-shadow: 6px 6px 0 var(--terminal-blue);

  font-family: var(--font-code, monospace);
}

.escape-room,
.escape-room * {
  box-sizing: border-box;
}

/* =========================
   HEADER
========================= */

.terminal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  padding: 18px 24px;

  background: var(--terminal-dark);
  border-bottom: 1px solid #34465c;
}

.terminal-status {
  display: flex;
  align-items: center;
  gap: 10px;

  color: var(--terminal-green);

  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.online-dot {
  width: 9px;
  height: 9px;

  background: var(--terminal-green);
  border-radius: 50%;

  box-shadow: 0 0 12px var(--terminal-green);

  animation: pulse 2s infinite;
}

.terminal-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.timer {
  display: flex;
  align-items: center;
  gap: 8px;

  color: var(--terminal-yellow);

  font-size: 20px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.timer.urgent {
  color: var(--terminal-red);
  animation: pulse 1s infinite;
}

.sound-button {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 40px;
  height: 40px;

  color: #ffffff;
  background: transparent;

  border: 1px solid #52647a;

  cursor: pointer;
}

.sound-button:hover {
  color: var(--terminal-yellow);
  border-color: var(--terminal-yellow);
}

/* =========================
   CONTEÚDO
========================= */

.game-intro,
.game-content,
.result-screen {
  padding: 40px;

  background-image:
    linear-gradient(
      rgba(255, 255, 255, .025) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(255, 255, 255, .025) 1px,
      transparent 1px
    );

  background-size: 24px 24px;
}

.intro-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 112px;
  height: 112px;

  margin-bottom: 30px;

  background: var(--terminal-yellow);
  color: var(--terminal-dark);

  box-shadow: 6px 6px 0 var(--terminal-blue);
}

.system-label {
  display: block;

  margin-bottom: 14px;

  color: var(--terminal-green);

  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.system-label.danger {
  color: var(--terminal-red);
}

.game-title {
  margin: 0 0 24px;

  font-family: var(--font-gaming, sans-serif);
  font-size: clamp(36px, 7vw, 72px);
  font-weight: 700;
  line-height: .95;
  letter-spacing: -2px;

  text-transform: uppercase;
  overflow-wrap: break-word;
}

.game-title span {
  display: block;
  color: var(--terminal-yellow);
}

.game-description {
  max-width: 650px;

  margin: 0 0 18px;

  color: #d3deeb;

  font-family: var(--font-body, sans-serif);
  font-size: 16px;
  line-height: 1.7;
}

/* =========================
   ESTATÍSTICAS
========================= */

.intro-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  margin: 32px 0;
}

.intro-stat {
  display: flex;
  flex-direction: column;
  gap: 8px;

  padding: 20px 14px;

  background: var(--terminal-dark);
  border: 1px solid #34465c;
}

.intro-stat strong {
  color: var(--terminal-yellow);

  font-family: var(--font-gaming, sans-serif);
  font-size: clamp(25px, 4vw, 42px);
  line-height: 1;
}

.intro-stat span {
  color: var(--terminal-muted);
  font-size: 10px;
  font-weight: 700;
}

.intro-note {
  margin-top: 24px;

  color: var(--terminal-muted);

  font-size: 10px;
  line-height: 1.6;
  letter-spacing: 1px;
}

/* =========================
   BOTÕES
========================= */

.game-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  width: 100%;
  min-height: 56px;

  margin-top: 20px;
  padding: 16px 20px;

  font-family: var(--font-code, monospace);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;

  text-align: center;
  text-decoration: none;

  cursor: pointer;

  transition:
    transform .2s ease,
    box-shadow .2s ease,
    background .2s ease;
}

.primary-button {
  background: var(--terminal-yellow);
  color: var(--terminal-dark);

  border: 2px solid var(--terminal-dark);
  box-shadow: 4px 4px 0 var(--terminal-blue);
}

.primary-button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--terminal-blue);
}

.primary-button:active {
  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0 var(--terminal-blue);
}

.secondary-button {
  background: transparent;
  color: #ffffff;

  border: 1px solid #52647a;
}

.secondary-button:hover {
  color: var(--terminal-yellow);
  border-color: var(--terminal-yellow);
}

/* =========================
   PROGRESSO
========================= */

.level-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 12px;

  color: var(--terminal-muted);

  font-size: 12px;
  font-weight: 700;
}

.game-progress {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;

  margin-bottom: 30px;
}

.progress-block {
  height: 10px;
  background: #34465c;
}

.progress-block.active {
  background: var(--terminal-yellow);
}

.progress-block.completed {
  background: var(--terminal-green);
}

/* =========================
   INVENTÁRIO DE CÓDIGOS
========================= */

.access-key {
  padding: 20px;
  margin-bottom: 32px;

  background: var(--terminal-dark);
  border: 1px solid #34465c;
}

.key-label {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 16px;

  color: var(--terminal-muted);

  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.key-digits {
  display: flex;
  gap: 12px;
}

.key-digit {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 58px;
  height: 64px;

  background: var(--terminal-bg);
  color: var(--terminal-muted);

  border: 2px dashed #52647a;

  font-size: 30px;
  font-weight: 700;

  transition: background .3s ease;
}

.key-digit.unlocked {
  background: var(--terminal-green);
  color: var(--terminal-dark);

  border: 2px solid var(--terminal-green);
  box-shadow: 3px 3px 0 #ffffff40;

  animation: unlock .3s ease;
}

/* =========================
   DESAFIOS
========================= */

.challenge-title {
  margin: 0 0 20px;

  font-family: var(--font-gaming, sans-serif);
  font-size: clamp(28px, 5vw, 48px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -1px;

  color: var(--terminal-yellow);

  overflow-wrap: break-word;
}

/* =========================
   JANELA DE CÓDIGO
========================= */

.code-panel {
  margin: 24px 0;

  background: var(--terminal-dark);
  border: 1px solid #34465c;
}

.code-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 12px 16px;

  background: #20364e;

  color: var(--terminal-muted);

  font-size: 10px;
}

.window-dots {
  display: flex;
  gap: 6px;
}

.window-dots span {
  width: 10px;
  height: 10px;

  border-radius: 50%;
}

.window-dots span:nth-child(1) {
  background: var(--terminal-red);
}

.window-dots span:nth-child(2) {
  background: var(--terminal-yellow);
}

.window-dots span:nth-child(3) {
  background: var(--terminal-green);
}

.code-panel pre {
  margin: 0;
  padding: 28px 20px;

  color: var(--terminal-green);

  font-family: var(--font-code, monospace);
  font-size: clamp(16px, 3vw, 24px);
  font-weight: 700;
  line-height: 1.7;

  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

/* =========================
   RESPOSTAS
========================= */

.answer-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  margin-bottom: 20px;
}

.answer-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  min-width: 0;
  min-height: 65px;

  padding: 16px;

  background: #20364e;
  color: #ffffff;

  border: 2px solid #52647a;

  font-family: var(--font-code, monospace);
  font-size: 15px;
  font-weight: 700;

  overflow-wrap: anywhere;

  cursor: pointer;

  transition:
    background .2s ease,
    border-color .2s ease;
}

.answer-button:hover:not(:disabled) {
  background: #304b67;
  border-color: var(--terminal-yellow);
}

.answer-button.correct {
  background: var(--terminal-green);
  color: var(--terminal-dark);
  border-color: var(--terminal-green);
}

.answer-button.incorrect {
  background: #542b37;
  border-color: var(--terminal-red);
  color: #ffffff;

  animation: shake .3s ease;
}

.answer-button:disabled {
  cursor: default;
}

/* =========================
   FEEDBACK
========================= */

.feedback {
  display: flex;
  align-items: flex-start;
  gap: 12px;

  padding: 18px;
  margin: 20px 0;

  border-left: 4px solid currentColor;

  font-size: 13px;
  font-weight: 700;
  line-height: 1.6;
}

.feedback svg {
  flex-shrink: 0;
}

.feedback.success {
  background: #173c36;
  color: var(--terminal-green);
}

.feedback.error {
  background: #542b37;
  color: #ffb1b1;
}

/* =========================
   PISTAS
========================= */

.hint-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 16px;

  background: transparent;
  color: var(--terminal-yellow);

  border: 1px solid var(--terminal-yellow);

  font-family: var(--font-code, monospace);
  font-size: 11px;
  font-weight: 700;

  cursor: pointer;
}

.hint-button:hover {
  background: var(--terminal-yellow);
  color: var(--terminal-dark);
}

.hint-panel {
  margin-top: 12px;
  padding: 18px;

  background: #393b28;
  color: var(--terminal-yellow);

  border-left: 4px solid var(--terminal-yellow);

  font-size: 13px;
  line-height: 1.6;
}

/* =========================
   CÓDIGO FINAL
========================= */

.final-form {
  margin: 24px 0;
}

.final-form label {
  display: block;

  margin-bottom: 12px;

  color: var(--terminal-muted);

  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
}

.final-input {
  width: 100%;
  min-width: 0;

  padding: 22px 10px;

  background: var(--terminal-dark);
  color: var(--terminal-yellow);

  border: 2px solid var(--terminal-blue);

  font-family: var(--font-code, monospace);
  font-size: clamp(32px, 7vw, 48px);
  font-weight: 700;

  text-align: center;
  letter-spacing: 14px;

  outline: none;
}

.final-input:focus {
  border-color: var(--terminal-yellow);
  box-shadow: 0 0 12px #f4ed3233;
}

.final-input::placeholder {
  color: #52647a;
}

/* =========================
   RESULTADOS
========================= */

.result-screen {
  text-align: center;
}

.result-screen .game-description {
  margin-inline: auto;
}

.result-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 120px;
  height: 120px;

  margin: 0 auto 30px;

  background: var(--terminal-yellow);
  color: var(--terminal-dark);

  box-shadow: 6px 6px 0 var(--terminal-blue);
}

.victory-screen .result-icon {
  background: var(--terminal-green);
}

.timeout-screen .result-icon {
  background: var(--terminal-red);
}

.xp-reward {
  margin: 32px 0;

  color: var(--terminal-yellow);

  font-family: var(--font-gaming, sans-serif);
  font-size: clamp(52px, 10vw, 90px);
  font-weight: 700;
  line-height: 1;

  text-shadow: 4px 4px 0 var(--terminal-blue);
}

.result-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  margin-bottom: 24px;
}

.result-stats > div {
  display: flex;
  flex-direction: column;
  gap: 10px;

  padding: 20px 10px;

  background: var(--terminal-dark);
  border: 1px solid #34465c;
}

.result-stats span {
  color: var(--terminal-muted);
  font-size: 10px;
}

.result-stats strong {
  color: var(--terminal-green);
  font-size: 22px;
}

.passport-message {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  margin-bottom: 30px;
  padding: 18px;

  background: #173c36;
  color: var(--terminal-green);

  font-size: 13px;
  line-height: 1.5;
}

/* =========================
   FOOTER
========================= */

.terminal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;

  padding: 16px 24px;

  background: var(--terminal-dark);
  color: var(--terminal-muted);

  border-top: 1px solid #34465c;

  font-size: 9px;
  letter-spacing: 1px;
}

/* =========================
   ANIMAÇÕES
========================= */

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: .45;
  }
}

@keyframes unlock {
  0% {
    transform: scale(.8);
  }

  60% {
    transform: scale(1.15);
  }

  100% {
    transform: scale(1);
  }
}

@keyframes shake {
  0%, 100% {
    transform: translateX(0);
  }

  25% {
    transform: translateX(-4px);
  }

  75% {
    transform: translateX(4px);
  }
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 768px) {
  .game-intro,
  .game-content,
  .result-screen {
    padding: 28px;
  }

  .terminal-header {
    padding: 16px;
  }
}

@media (max-width: 600px) {
  .escape-room {
    box-shadow: 4px 4px 0 var(--terminal-blue);
  }

  .game-intro,
  .game-content,
  .result-screen {
    padding: 20px;
  }

  .terminal-header {
    gap: 8px;
    padding: 12px;
  }

  .terminal-status {
    font-size: 9px;
    letter-spacing: 0;
  }

  .terminal-controls {
    gap: 8px;
  }

  .timer {
    font-size: 16px;
    gap: 5px;
  }

  .sound-button {
    width: 32px;
    height: 32px;
  }

  .intro-icon {
    width: 85px;
    height: 85px;
  }

  .intro-icon svg {
    width: 54px;
    height: 54px;
  }

  .game-title {
    font-size: 38px;
    letter-spacing: -1px;
  }

  .game-description {
    font-size: 15px;
  }

  .system-label {
    font-size: 10px;
    letter-spacing: 1px;
  }

  .intro-stats {
    gap: 8px;
  }

  .intro-stat {
    padding: 16px 8px;
  }

  .intro-stat strong {
    font-size: 26px;
  }

  .intro-stat span {
    font-size: 9px;
  }

  .access-key {
    padding: 16px;
  }

  .key-digits {
    gap: 8px;
  }

  .key-digit {
    width: 46px;
    height: 54px;
    font-size: 25px;
  }

  .answer-grid {
    gap: 8px;
  }

  .answer-button {
    min-height: 64px;
    padding: 12px 8px;
    font-size: 13px;
  }

  .code-panel pre {
    padding: 20px 14px;
    font-size: 16px;
  }

  .hint-button {
    width: 100%;
  }

  .game-button {
    font-size: 12px;
    padding: 16px 12px;
  }

  .result-stats {
    gap: 8px;
  }

  .result-stats > div {
    padding: 16px 6px;
  }

  .result-stats span {
    font-size: 9px;
  }

  .result-stats strong {
    font-size: 18px;
  }

  .terminal-footer {
    padding: 12px;
    font-size: 8px;
  }
}

@media (max-width: 360px) {
  .answer-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .game-title {
    font-size: 32px;
  }

  .terminal-status {
    font-size: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .escape-room *,
  .escape-room *::before,
  .escape-room *::after {
    animation: none !important;
    transition: none !important;
  }
}
</style>