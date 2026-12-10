<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { ScanFace } from 'lucide-vue-next'
import MissionLayout from '../components/MissionLayout.vue'
import { usePassport } from '../composables/usePassport'
const { completeActivity } = usePassport()
const base = import.meta.env.BASE_URL
const markers = [
 { title:'Com as Minhas Tamanquinhas', year:1976, image:'tamanquinhas.jpg', description:'Um álbum do período revolucionário português.' },
 { title:'Galinhas do Mato', year:1985, image:'galinhas-do-mato.jpg', description:'O último álbum de estúdio de José Afonso.' },
 { title:'Como se Fora Seu Filho', year:1983, image:'como-se-fora-seu-filho.jpg', description:'Um dos últimos trabalhos discográficos de José Afonso.' }
]
const active = ref(false), found = ref([]), current = ref(-1), error = ref('')
const selected = computed(() => markers[current.value])
let listener
function start(){ error.value=''; current.value=-1; active.value=true }
function stop(){ active.value=false; current.value=-1 }
listener = e => {
 const frame = document.getElementById('patrono-frame')
 if (!frame || e.source !== frame.contentWindow || e.origin !== location.origin) return
 if(e.data?.type==='patrono-error') error.value=e.data.message
 if(e.data?.type==='patrono-found'){
  const i=e.data.index
  if(!Number.isInteger(i)||!markers[i]) return
  current.value=i
  if(!found.value.includes(i)) found.value=[...found.value,i]
  if(found.value.length===markers.length) completeActivity('ar')
 }
}
window.addEventListener('message',listener)
onBeforeUnmount(()=>window.removeEventListener('message',listener))
</script>
<template>
 <MissionLayout mission-id="ar" number="02" title="REALITY UNLOCKED" subtitle="PATRONO AR" color="#43d46b" :icon="ScanFace">
  <section class="ar-panel">
   <h2>A DISCOGRAFIA GANHA VIDA_</h2><p>Aponta a câmara para as capas dos discos e descobre os conteúdos escondidos.</p>
   <strong>{{ found.length }}/3 DISCOS</strong>
   <div class="ar-grid"><article v-for="(m,i) in markers" :key="i"><img :src="base+'ar/images/'+m.image" :alt="m.title"><h3>{{m.title}}</h3><p>{{m.year}}</p><small>{{found.includes(i)?'DESCOBERTO':'POR DESCOBRIR'}}</small></article></div>
   <button class="ar-button" @click="start">INICIAR AR</button>
   <p v-if="found.length===3">MISSÃO CONCLUÍDA // +200 XP</p>
  </section>
  <Teleport to="body"><section v-if="active" class="ar-overlay">
   <iframe id="patrono-frame" :src="base+'ar/scene.html'" allow="camera; fullscreen" title="Câmara de realidade aumentada"></iframe>
   <div class="ar-top"><strong>AR // {{found.length}}/3</strong><button @click="stop">FECHAR ×</button></div>
   <div class="ar-info"><p v-if="error">{{error}}</p><template v-else-if="selected"><h2>{{selected.title}}</h2><p>{{selected.description}}</p><strong>José Afonso · {{selected.year}}</strong><p><a class="ar-button" :href="'https://www.youtube.com/results?search_query='+encodeURIComponent('José Afonso '+selected.title)" target="_blank" rel="noopener noreferrer">OUVIR / PROCURAR ÁLBUM</a></p></template><p v-else>Aponta a câmara para uma das capas.</p><p v-if="found.length===3">MISSÃO CONCLUÍDA // +200 XP</p></div>
  </section></Teleport>
 </MissionLayout>
</template>
<style scoped>
.ar-panel{background:#10233b;color:white;padding:clamp(16px,4vw,32px);border-left:6px solid #43d46b}.ar-panel h2{color:#43d46b}.ar-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:24px 0}.ar-grid article{background:#192f49;padding:12px;min-width:0}.ar-grid img{width:100%;aspect-ratio:1.2;object-fit:contain}.ar-grid small{color:#43d46b}.ar-button,.ar-top button{background:#43d46b;color:#10233b;border:0;padding:14px;font-weight:bold;cursor:pointer}.ar-overlay{position:fixed;inset:0;z-index:9999;background:#081426;color:white}.ar-overlay iframe{width:100%;height:100%;border:0}.ar-top{position:absolute;top:0;left:0;right:0;padding:16px;display:flex;justify-content:space-between;align-items:center;background:#10233be8}.ar-info{position:absolute;bottom:0;left:0;right:0;padding:20px 20px max(20px,env(safe-area-inset-bottom));background:#10233bee;border-top:3px solid #43d46b}.ar-info strong{color:#43d46b}@media(max-width:600px){.ar-grid{grid-template-columns:1fr}}
</style>
