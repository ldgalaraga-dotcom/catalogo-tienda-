<template>
  <v-container fluid class="catalogo-container pa-0">

    <!-- Hero section -->
    <div class="hero-section">
      <div class="hero-content">
        <p class="hero-sub">Catálogo exclusivo 2025</p>
        <h1 class="hero-titulo">Vehículos <span class="hero-accent">Premium</span></h1>
        <p class="hero-desc">
          Descubre nuestra selección de autos eléctricos, híbridos y motocicletas de alta
          performance.
        </p>
      </div>
    </div>

    <!-- Filtro / contador -->
    <div class="px-6 pt-6 pb-2 d-flex align-center justify-space-between">
      <div>
        <span class="text-body-2 text-grey">
          Mostrando
          <strong class="text-primary">{{ listado.length }}</strong>
          productos
        </span>
      </div>
      <v-chip-group>
        <v-chip
          v-for="cat in categorias"
          :key="cat"
          :color="filtroActivo === cat ? 'primary' : ''"
          :variant="filtroActivo === cat ? 'elevated' : 'tonal'"
          size="small"
          class="font-weight-medium"
          @click="toggleFiltro(cat)"
        >
          {{ cat }}
        </v-chip>
      </v-chip-group>
    </div>

    <!-- Grid de productos -->
    <v-row class="px-4 pb-8 pt-3" dense>
      <tarjeta
        v-for="data in productosFiltrados"
        :key="data.nombre"
        :producto="data"
      />
    </v-row>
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
.catalogo-container {
  background: #f5f6fa;
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #0d1b2a 0%, #1565c0 60%, #1e88e5 100%);
  padding: 60px 40px 50px;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1' fill='rgba(255,255,255,0.05)'/%3E%3C/svg%3E")
    repeat;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 600px;
}

.hero-sub {
  font-size: 0.75rem;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  margin-bottom: 10px;
}

.hero-titulo {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 900;
  color: white;
  letter-spacing: -1.5px;
  line-height: 1.05;
  margin-bottom: 14px;
}

.hero-accent {
  color: #64b5f6;
}

.hero-desc {
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.95rem;
  line-height: 1.6;
  max-width: 480px;
}
</style>
