<script setup>
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  watch,
} from 'vue'

import {
  ScanFace,
  MapPin,
  Music,
  X,
  CheckCircle,
  Trophy,
} from 'lucide-vue-next'

import MissionLayout from '../components/MissionLayout.vue'

import { usePassport } from '../composables/usePassport'
import { activities } from '../data/activities'
import { albums } from '../data/albums'

/* ========================================
   CONFIGURAÇÃO
======================================== */

const base = import.meta.env.BASE_URL

const missionId = 'patrono-ar'

const STORAGE_KEY = 'patrono-discografia-v2'

const activity = activities.find(
  item => item.id === missionId
)

const totalAlbums = albums.length

const {
  completeActivity,
  isCompleted,
} = usePassport()

/* ========================================
   LOCAL STORAGE
======================================== */

function loadProgress() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(saved)) {
      return []
    }

    return [
      ...new Set(
        saved.filter(index => {
          return (
            Number.isInteger(index) &&
            index >= 0 &&
            index < totalAlbums
          )
        })
      ),
    ]

  } catch (error) {
    console.error(
      'Erro ao carregar a discografia:',
      error
    )

    return []
  }
}

function saveProgress() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(found.value)
    )

  } catch (error) {
    console.error(
      'Erro ao guardar a discografia:',
      error
    )
  }
}

/* ========================================
   ESTADO
======================================== */

const found = ref(loadProgress())

const active = ref(false)
const detail = ref(null)
const current = ref(-1)
const frame = ref(null)

const error = ref('')
const sound = ref(false)
const audioError = ref('')

const scale = ref(1)
const spinning = ref(true)

let player = null
let oldOverflow

/* ========================================
   COMPUTED
======================================== */

const selected = computed(() => {
  return albums[current.value]
})

const discoveredCount = computed(() => {
  return found.value.length
})

const remainingAlbums = computed(() => {
  return Math.max(
    0,
    totalAlbums - discoveredCount.value
  )
})

const progress = computed(() => {
  if (totalAlbums === 0) {
    return 0
  }

  return Math.round(
    (discoveredCount.value / totalAlbums) * 100
  )
})

const completed = computed(() => {
  return isCompleted(missionId)
})

const allDiscovered = computed(() => {
  return (
    totalAlbums > 0 &&
    discoveredCount.value === totalAlbums
  )
})

/* ========================================
   CONCLUSÃO DA MISSÃO
======================================== */

function checkMissionCompletion() {
  if (!allDiscovered.value) {
    return false
  }

  if (completed.value) {
    return true
  }

  const registered = completeActivity(missionId)

  if (!registered) {
    console.error(
      'Não foi possível concluir a missão:',
      missionId
    )

    return false
  }

  console.log('Discografia concluída!')
  console.log('Missão registada:', missionId)
  console.log('XP atribuídos:', activity.points)

  return true
}

/* ========================================
   REGISTAR ÁLBUM DESCOBERTO
======================================== */

function discoverAlbum(index) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= totalAlbums
  ) {
    return
  }

  if (!found.value.includes(index)) {
    found.value = [
      ...found.value,
      index,
    ]

    console.log(
      'Álbum descoberto:',
      albums[index].title
    )

    console.log(
      'Progresso:',
      `${found.value.length}/${totalAlbums}`
    )
  }

  checkMissionCompletion()
}

/* ========================================
   WATCHERS
======================================== */

watch(
  found,
  () => {
    saveProgress()
    checkMissionCompletion()
  },
  {
    deep: true,
    flush: 'sync',
  }
)

/* ========================================
   ÁUDIO
======================================== */

function stopAudio() {
  if (!player) {
    return
  }

  player.pause()
  player.removeAttribute('src')
  player.load()

  player = null
}

async function play(album) {
  stopAudio()

  audioError.value = ''

  if (!sound.value || !album || !album.audio) {
    return
  }

  const audio = new Audio(
    `${base}ar/audio/${album.audio}`
  )

  player = audio

  audio.loop = true

  audio.addEventListener('timeupdate', () => {
    if (audio.currentTime >= 15) {
      audio.currentTime = 0
    }
  })

  try {
    await audio.play()

  } catch (exception) {
    if (player === audio) {
      audioError.value =
        'Excerto indisponível ou reprodução bloqueada. Verifica o MP3 e ativa novamente o som.'
    }
  }
}

function toggleSound() {
  sound.value = !sound.value

  if (sound.value) {
    play(
      active.value
        ? selected.value
        : detail.value
    )
  } else {
    stopAudio()
  }
}

/* ========================================
   DETALHES DO ÁLBUM
======================================== */

function show(album) {
  detail.value = album

  play(album)
}

function closeDetail() {
  detail.value = null

  stopAudio()
}

/* ========================================
   REALIDADE AUMENTADA
======================================== */

function start() {
  closeDetail()

  error.value = ''
  audioError.value = ''

  current.value = -1

  scale.value = 1
  spinning.value = true

  active.value = true
}

function stop() {
  active.value = false
  current.value = -1

  stopAudio()
}

/* ========================================
   CONTROLOS DO OBJETO 3D
======================================== */

function control() {
  frame.value?.contentWindow?.postMessage(
    {
      type: 'controls',
      scale: scale.value,
      spinning: spinning.value,
    },
    window.location.origin
  )
}

function toggleRotation() {
  spinning.value = !spinning.value

  control()
}

/* ========================================
   COMUNICAÇÃO COM O MINDAR
======================================== */

function receive(event) {
  // Apenas aceita mensagens da nossa aplicação.
  if (
    event.origin !== window.location.origin ||
    event.source !== frame.value?.contentWindow
  ) {
    return
  }

  if (!active.value) {
    return
  }

  const data = event.data

  if (!data) {
    return
  }

  /* ERRO */

  if (data.type === 'patrono-error') {
    error.value =
      data.message || 'Erro na realidade aumentada.'

    return
  }

  /* ÁLBUM PERDIDO */

  if (data.type === 'patrono-lost') {
    if (current.value === data.index) {
      current.value = -1

      stopAudio()
    }

    return
  }

  /* ÁLBUM RECONHECIDO */

  if (data.type === 'patrono-found') {
    const index = data.index

    if (
      !Number.isInteger(index) ||
      !albums[index]
    ) {
      return
    }

    const changed = current.value !== index

    current.value = index

    discoverAlbum(index)

    if (changed) {
      play(albums[index])
    }

    control()
  }
}

/* ========================================
   BLOQUEAR SCROLL NOS MODAIS
======================================== */

watch(
  [active, detail],
  ([arActive, albumDetail]) => {
    if (arActive || albumDetail) {
      if (oldOverflow === undefined) {
        oldOverflow = document.body.style.overflow

        document.body.style.overflow = 'hidden'
      }

    } else if (oldOverflow !== undefined) {
      document.body.style.overflow = oldOverflow

      oldOverflow = undefined
    }
  }
)

/* ========================================
   CICLO DE VIDA
======================================== */

onMounted(() => {
  window.addEventListener('message', receive)

  // Recupera missões anteriormente concluídas.
  checkMissionCompletion()
})

onBeforeUnmount(() => {
  window.removeEventListener('message', receive)

  stopAudio()

  if (oldOverflow !== undefined) {
    document.body.style.overflow = oldOverflow
  }
})
</script>

<template>
  <MissionLayout
    :mission-id="missionId"
    :number="activity.number"
    title="Discografia José Afonso"
    subtitle="PATRONO AR"
    color="#43d46b"
    :icon="ScanFace"
  >

    <section class="disc">

      <!-- INTRODUÇÃO -->

      <div class="intro">

        <span class="tag">
          // EXPOSIÇÃO INTERATIVA
        </span>

        <h2>OUVE. DESCOBRE. EXPLORA_</h2>

        <p class="location">
          <MapPin :size="18" />

          {{ activity.location }}
        </p>

        <p>
          Explora as capas e aponta a câmara para
          os discos físicos. Descobre os
          {{ totalAlbums }} álbuns para conquistar
          {{ activity.points }} XP.
        </p>

        <button
          type="button"
          @click="start"
        >
          <ScanFace />

          INICIAR REALIDADE AUMENTADA
        </button>

        <!-- PROGRESSO -->

        <div class="discovery-progress">

          <div class="progress-header">

            <strong>
              {{ discoveredCount }} / {{ totalAlbums }}
              DISCOS DESCOBERTOS
            </strong>

            <strong>{{ progress }}%</strong>

          </div>

          <progress
            :value="discoveredCount"
            :max="totalAlbums"
          ></progress>

          <p v-if="!allDiscovered">
            Faltam descobrir {{ remainingAlbums }}
            {{ remainingAlbums === 1 ? 'álbum' : 'álbuns' }}.
          </p>

        </div>

        <!-- MISSÃO CONCLUÍDA -->

        <div
          v-if="completed"
          class="completion-panel"
          role="status"
        >

          <Trophy :size="42" />

          <div>
            <h3>MISSION COMPLETED_</h3>

            <p>
              Todos os álbuns descobertos.
              +{{ activity.points }} XP registados
              no teu Digital Passport.
            </p>
          </div>

        </div>

        <div
          v-else-if="allDiscovered"
          class="registration-error"
          role="alert"
        >
          Todos os álbuns foram descobertos,
          mas não foi possível registar a missão.

          <button
            type="button"
            @click="checkMissionCompletion"
          >
            TENTAR NOVAMENTE
          </button>
        </div>

      </div>

      <!-- GALERIA DE ÁLBUNS -->

      <div class="albums">

        <button
          v-for="(album, index) in albums"
          :key="album.id ?? index"
          type="button"
          class="album"
          :class="{
            discovered: found.includes(index)
          }"
          @click="show(album)"
        >

          <div class="cover">

            <span>
              {{ album.year }}
              <br />
              {{ album.title }}
            </span>

            <img
              :src="`${base}ar/images/${album.image}`"
              :alt="album.title"
              @error="$event.target.style.display = 'none'"
            />

            <div
              v-if="found.includes(index)"
              class="discovered-badge"
            >
              <CheckCircle :size="22" />
            </div>

          </div>

          <small>
            {{ album.year }} ·

            {{
              found.includes(index)
                ? 'DESCOBERTO'
                : 'POR DESCOBRIR'
            }}
          </small>

          <h3>{{ album.title }}</h3>

          <span>EXPLORAR ↗</span>

        </button>

      </div>

    </section>

    <!-- MODAIS -->

    <Teleport to="body">

      <!-- DETALHES DO ÁLBUM -->

      <section
        v-if="detail"
        class="overlay detail"
        role="dialog"
        aria-modal="true"
        aria-label="Informação do disco"
      >

        <article>

          <button
            type="button"
            class="close"
            @click="closeDetail"
          >
            <X />
            FECHAR
          </button>

          <img
            :src="`${base}ar/images/${detail.image}`"
            :alt="detail.title"
            @error="$event.target.style.display = 'none'"
          />

          <span class="tag">
            {{ detail.year }} // DISCOGRAFIA
          </span>

          <h2>{{ detail.title }}</h2>

          <p>{{ detail.description }}</p>

          <p class="song">
            <Music :size="18" />

            {{ detail.song }}
          </p>

          <button
            type="button"
            @click="toggleSound"
          >
            {{
              sound
                ? 'DESLIGAR SOM'
                : 'OUVIR EXCERTO'
            }}
          </button>

          <p
            v-if="audioError"
            class="audio-error"
            role="alert"
          >
            {{ audioError }}
          </p>

          <button
            type="button"
            @click="start"
          >
            <ScanFace :size="20" />

            ABRIR CÂMARA AR
          </button>

        </article>

      </section>

      <!-- CÂMARA AR -->

      <section
        v-if="active"
        class="overlay ar"
        role="dialog"
        aria-modal="true"
        aria-label="Realidade aumentada"
      >

        <iframe
          ref="frame"
          :src="`${base}ar/scene.html`"
          allow="camera; autoplay; fullscreen"
          title="Câmara AR"
        ></iframe>

        <!-- HEADER AR -->

        <header>

          <strong>
            AR // {{ discoveredCount }}/{{ totalAlbums }}
          </strong>

          <button
            type="button"
            @click="stop"
          >
            <X />
            FECHAR
          </button>

        </header>

        <!-- FOOTER AR -->

        <footer>

          <p
            v-if="error"
            class="audio-error"
            role="alert"
          >
            {{ error }}
          </p>

          <template v-else-if="selected">

            <h2>
              {{ selected.title }} · {{ selected.year }}
            </h2>

            <p>{{ selected.song }}</p>

            <div class="controls">

              <button
                type="button"
                @click="toggleSound"
              >
                {{ sound ? 'SOM ON' : 'SOM OFF' }}
              </button>

              <button
                type="button"
                @click="toggleRotation"
              >
                {{ spinning ? 'PAUSAR' : 'RODAR' }}
              </button>

              <label>
                Escala

                <input
                  v-model.number="scale"
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.1"
                  @input="control"
                />
              </label>

            </div>

            <p
              v-if="audioError"
              class="audio-error"
            >
              {{ audioError }}
            </p>

          </template>

          <p v-else>
            Aponta para uma capa da exposição.
          </p>

          <!-- PROGRESSO AR -->

          <progress
            :value="discoveredCount"
            :max="totalAlbums"
          ></progress>

          <!-- CONCLUSÃO AR -->

          <div
            v-if="completed"
            class="ar-completed"
            role="status"
          >

            <CheckCircle :size="24" />

            <strong>
              MISSÃO CONCLUÍDA //
              +{{ activity.points }} XP
            </strong>

          </div>

          <button
            v-if="completed"
            type="button"
            class="finish-button"
            @click="stop"
          >
            CONCLUIR EXPERIÊNCIA
          </button>

        </footer>

      </section>

    </Teleport>

  </MissionLayout>
</template>

<style scoped>
/* ========================================
   CONFIGURAÇÃO GERAL
======================================== */

.disc,
.overlay {
  color: #ffffff;
  font-family: var(--font-code, monospace);
}

/* ========================================
   INTRODUÇÃO
======================================== */

.intro {
  display: grid;
  gap: 16px;

  padding: clamp(18px, 4vw, 36px);

  background: #10233b;
  border-left: 6px solid #43d46b;
}

.tag,
.intro strong {
  color: #43d46b;
  font-size: 12px;
}

.intro h2 {
  font-size: clamp(24px, 5vw, 42px);
  line-height: 1;
}

.intro p {
  line-height: 1.6;
}

.location,
.song {
  display: flex;
  align-items: center;
  gap: 8px;
}

.location svg,
.song svg {
  flex-shrink: 0;
}

/* ========================================
   BOTÕES
======================================== */

.disc button,
.overlay button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 14px;

  background: #43d46b;
  color: #10233b;

  border: 2px solid #10233b;

  font: 700 13px var(--font-code, monospace);

  cursor: pointer;
}

.disc button:hover,
.overlay button:hover {
  filter: brightness(1.08);
}

/* ========================================
   PROGRESSO
======================================== */

.discovery-progress {
  display: grid;
  gap: 12px;

  margin-top: 12px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

progress {
  width: 100%;
  height: 14px;

  accent-color: #43d46b;
}

.discovery-progress p {
  color: #b6cbe2;
  font-size: 12px;
}

/* ========================================
   MISSÃO CONCLUÍDA
======================================== */

.completion-panel {
  display: flex;
  align-items: center;
  gap: 20px;

  padding: 20px;
  margin-top: 12px;

  background: #43d46b;
  color: #10233b;

  border: 2px solid #10233b;
  box-shadow: 4px 4px 0 #ffffff;
}

.completion-panel svg {
  flex-shrink: 0;
}

.completion-panel h3 {
  margin-bottom: 8px;
  font-size: 18px;
}

.completion-panel p {
  font-size: 13px;
}

.registration-error {
  display: grid;
  gap: 12px;

  padding: 16px;

  background: #542b37;
  color: #ffb1b1;
}

/* ========================================
   GALERIA
======================================== */

.albums {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;

  margin: 24px 0;
}

.disc .album {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;

  min-width: 0;

  background: #10233b;
  color: #ffffff;

  box-shadow: 4px 4px 0 #43d46b;

  text-align: left;
}

.disc .album.discovered {
  border-color: #43d46b;
}

/* ========================================
   CAPA DO ÁLBUM
======================================== */

.cover {
  position: relative;

  display: grid;
  place-items: center;

  aspect-ratio: 1;

  background: #253e56;

  text-align: center;
}

.cover img {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  object-fit: contain;

  background: #10233b;
}

.discovered-badge {
  position: absolute;
  top: 8px;
  right: 8px;

  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  background: #43d46b;
  color: #10233b;

  border: 2px solid #10233b;
}

.album small,
.album > span {
  color: #43d46b;
}

.album h3 {
  font-size: 17px;
  line-height: 1.3;
}

/* ========================================
   OVERLAY
======================================== */

.overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;

  background: #081426;

  box-sizing: border-box;
}

/* ========================================
   DETALHES
======================================== */

.detail {
  display: grid;
  place-items: center;

  padding: 20px;

  overflow: auto;
  overscroll-behavior: contain;
}

.detail article {
  display: grid;
  gap: 16px;

  width: min(100%, 560px);
  padding: 24px;

  background: #10233b;

  box-sizing: border-box;
}

.detail img {
  width: 100%;
  max-height: 300px;

  object-fit: contain;
}

.detail p {
  line-height: 1.7;
}

.close {
  justify-self: end;
}

/* ========================================
   REALIDADE AUMENTADA
======================================== */

.ar iframe {
  width: 100%;
  height: 100%;

  border: 0;
}

.ar header,
.ar footer {
  position: absolute;
  left: 0;
  right: 0;

  padding: 16px;

  background: #10233bee;

  box-sizing: border-box;
}

.ar header {
  top: 0;

  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  padding-top: max(
    16px,
    env(safe-area-inset-top)
  );
}

.ar footer {
  bottom: 0;

  display: grid;
  gap: 12px;

  max-height: 45%;

  padding-bottom: max(
    16px,
    env(safe-area-inset-bottom)
  );

  border-top: 3px solid #43d46b;

  overflow: auto;
}

.ar footer h2 {
  font-size: 20px;
}

/* ========================================
   CONTROLOS 3D
======================================== */

.controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.controls input {
  max-width: 100px;

  accent-color: #43d46b;
}

/* ========================================
   CONCLUSÃO AR
======================================== */

.ar-completed {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px;

  background: #43d46b;
  color: #10233b;

  font-size: 12px;
}

.ar-completed svg {
  flex-shrink: 0;
}

.overlay .finish-button {
  background: #f4ed32;
  color: #10233b;
}

/* ========================================
   ERROS
======================================== */

.audio-error {
  color: #ffb1b1;
  font-size: 12px;
  line-height: 1.5;
}

/* ========================================
   RESPONSIVE
======================================== */

@media (max-width: 700px) {
  .albums {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .album h3 {
    font-size: 14px;
  }

  .disc .album {
    padding: 10px;
  }

  .completion-panel {
    align-items: flex-start;
    gap: 12px;

    padding: 16px;
  }

  .completion-panel svg {
    width: 30px;
    height: 30px;
  }

  .detail article {
    padding: 18px;
  }
}
</style>