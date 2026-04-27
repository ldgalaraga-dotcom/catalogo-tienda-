<template>
  <v-container fluid class="catalogo-page pa-0">

    <!-- Hero -->
    <div class="hero-section">
      <img src="/img/banner.png" alt="Aurea Volt" class="hero-bg-img" />
      <div class="hero-overlay">
        <div class="hero-content">
          <p class="hero-eyebrow">Catálogo exclusivo 2026</p>
          <h1 class="hero-titulo">Vehículos <span class="hero-gold">de Élite</span></h1>
          <div class="hero-divider" />
          <p class="hero-desc">
            Descubre nuestra selección de autos eléctricos, híbridos y
            motocicletas de alta performance.
          </p>
        </div>
      </div>
      <div class="hero-gold-bar" />
    </div>

    <!-- Barra de filtros -->
    <div class="filtros-bar">
      <div class="filtros-inner">
        <span class="filtros-label">
          <v-icon icon="mdi-car-multiple" size="15" class="mr-1 gold-icon" />
          Mostrando
          <strong class="count-gold">{{ productosFiltrados.length }}</strong>
          vehículos
        </span>
        <div class="chips-row">
          <button
            class="filtro-chip"
            :class="{ active: !filtroActivo }"
            @click="filtroActivo = null"
          >Todos</button>
          <button
            v-for="cat in categorias"
            :key="cat"
            class="filtro-chip"
            :class="{ active: filtroActivo === cat }"
            @click="toggleFiltro(cat)"
          >{{ cat }}</button>
        </div>
      </div>
    </div>

    <!-- Grid de productos -->
    <div class="grid-wrapper">
      <v-row dense>
        <tarjeta
          v-for="data in productosFiltrados"
          :key="data.nombre"
          :producto="data"
        />
      </v-row>
    </div>

  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from '@/stores/productos'

const productosStore = useStore()
const listado = productosStore.productosall
const categorias = [...new Set(listado.map((p) => p.categoria))]
const filtroActivo = ref(null)

const productosFiltrados = computed(() => {
  if (!filtroActivo.value) return listado
  return listado.filter((p) => p.categoria === filtroActivo.value)
})

function toggleFiltro(cat) {
  filtroActivo.value = filtroActivo.value === cat ? null : cat
}
</script>

<style scoped>
.catalogo-page { background: #060F1D; min-height: 100vh; }

.hero-section { position: relative; width: 100%; height: clamp(260px, 35vw, 380px); overflow: hidden; }
.hero-bg-img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(105deg, rgba(6,15,29,0.92) 0%, rgba(11,31,58,0.72) 55%, rgba(11,31,58,0.15) 100%);
  display: flex; align-items: center; padding: 0 6%;
}
.hero-content { max-width: 560px; }
.hero-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.7); font-weight: 700; margin: 0 0 12px; }
.hero-titulo { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 900; color: #fff; letter-spacing: -1px; line-height: 1.05; margin: 0 0 16px; font-family: 'Georgia', serif; }
.hero-gold { color: #D4AF37; }
.hero-divider { width: 52px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); margin-bottom: 14px; }
.hero-desc { color: rgba(255,255,255,0.6); font-size: 0.9rem; line-height: 1.65; margin: 0; }
.hero-gold-bar { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, #D4AF37 30%, #D4AF37 70%, transparent); }

/* Filtros */
.filtros-bar { background: #0B1F3A; border-bottom: 1px solid rgba(212,175,55,0.2); padding: 12px 24px; }
.filtros-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; max-width: 1400px; margin: 0 auto; }
.filtros-label { font-size: 0.78rem; color: rgba(255,255,255,0.45); display: flex; align-items: center; }
.gold-icon { color: #D4AF37 !important; }
.count-gold { color: #D4AF37; font-weight: 800; margin: 0 4px; }
.chips-row { display: flex; gap: 6px; flex-wrap: wrap; }
.filtro-chip {
  background: transparent; border: 1px solid rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.55); font-size: 0.75rem; font-weight: 600;
  padding: 5px 14px; border-radius: 2px; cursor: pointer;
  letter-spacing: 0.05em; transition: all 0.2s;
}
.filtro-chip:hover { border-color: rgba(212,175,55,0.5); color: #D4AF37; }
.filtro-chip.active { border-color: #D4AF37; color: #D4AF37; background: rgba(212,175,55,0.1); }

/* Grid */
.grid-wrapper { padding: 24px 16px 56px; max-width: 1400px; margin: 0 auto; }
</style>