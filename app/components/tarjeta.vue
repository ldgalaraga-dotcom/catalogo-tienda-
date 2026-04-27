<template>
  <v-col cols="12" sm="6" md="4" lg="3">
    <v-card
      class="tarjeta-producto"
      :class="{ 'tarjeta-agregada': agregado }"
      elevation="0"
    >
      <!-- Imagen del producto -->
      <div class="imagen-wrapper">
        <v-carousel
          cycle
          height="220"
          hide-delimiters
          show-arrows="hover"
        >
          <v-carousel-item
            v-for="(img, i) in producto?.imagen"
            :key="i"
          >
            <v-img
              :src="producto?.imagen[i]"
              cover
              class="imagen-producto"
            >
              <!-- Chip de categoría -->
              <div class="chip-categoria">
                <v-chip
                  size="x-small"
                  color="white"
                  variant="elevated"
                  class="font-weight-bold text-uppercase chip-cat"
                >
                  {{ producto?.categoria }}
                </v-chip>
              </div>

              <!-- Overlay al hacer hover con especificaciones -->
              <div class="overlay-hover">
                <div class="specs-preview">
                  <p class="specs-titulo">Especificaciones</p>
                  <div class="specs-lista">
                    <div class="spec-item" v-for="spec in especificaciones" :key="spec.label">
                      <v-icon :icon="spec.icon" size="13" class="spec-icon" />
                      <span class="spec-label">{{ spec.label }}</span>
                      <span class="spec-valor">{{ spec.valor }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </v-img>
          </v-carousel-item>
        </v-carousel>
      </div>

      <v-card-item class="pa-4 pb-2">
        <v-card-title class="nombre-producto text-truncate pa-0">
          {{ producto?.nombre }}
        </v-card-title>

        <v-card-subtitle class="precio-producto pa-0 mt-1">
          {{ formatearPrecio(producto?.precio) }}
        </v-card-subtitle>
      </v-card-item>

      <v-card-actions class="px-4 pb-4 pt-2">
        <v-btn
          block
          rounded="lg"
          :color="agregado ? 'success' : 'primary'"
          variant="elevated"
          size="large"
          class="btn-comprar font-weight-bold"
          :loading="cargando"
          @click="agregarAlCarrito"
        >
          <v-icon
            :icon="agregado ? 'mdi-check-circle' : 'mdi-cart-plus'"
            start
            size="20"
          />
          {{ agregado ? '¡Agregado!' : 'Comprar' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-col>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useVentas } from '@/stores/ventas'

const props = defineProps(['producto'])

const ventasStore = useVentas()
const cargando = ref(false)
const agregado = ref(false)

// Especificaciones dinámicas según categoría
const especificaciones = computed(() => {
  const cat = props.producto?.categoria
  const precio = props.producto?.precio

  const base = [
    {
      icon: 'mdi-tag-outline',
      label: 'Precio',
      valor: formatearPrecio(precio),
    },
  ]

  if (cat === 'Eléctrico') {
    return [
      ...base,
      { icon: 'mdi-lightning-bolt', label: 'Tipo', valor: '100% Eléctrico' },
      { icon: 'mdi-battery-charging', label: 'Autonomía', valor: '~405 km' },
      { icon: 'mdi-speedometer', label: 'Aceleración', valor: '0-100 en 5s' },
      { icon: 'mdi-leaf', label: 'Emisiones', valor: '0 g CO₂/km' },
    ]
  } else if (cat === 'Híbrido') {
    return [
      ...base,
      { icon: 'mdi-car-cog', label: 'Tipo', valor: 'Híbrido Plug-in' },
      { icon: 'mdi-gas-station', label: 'Consumo', valor: '~4.5 L/100km' },
      { icon: 'mdi-speedometer', label: 'Potencia', valor: '~240 CV' },
      { icon: 'mdi-shield-check', label: 'Garantía', valor: '5 años' },
    ]
  } else if (cat === 'Moto') {
    return [
      ...base,
      { icon: 'mdi-engine', label: 'Motor', valor: '847 cc 3 cil.' },
      { icon: 'mdi-speedometer', label: 'Potencia', valor: '119 CV' },
      { icon: 'mdi-weight', label: 'Peso', valor: '193 kg' },
      { icon: 'mdi-road', label: 'Transmisión', valor: '6 marchas' },
    ]
  }

  return [
    ...base,
    { icon: 'mdi-car-info', label: 'Categoría', valor: cat },
  ]
})

function formatearPrecio(precio) {
  if (!precio) return ''
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(precio)
}

async function agregarAlCarrito() {
  cargando.value = true
  await new Promise((r) => setTimeout(r, 400))
  ventasStore.guardar(props.producto)
  cargando.value = false
  agregado.value = true
  setTimeout(() => {
    agregado.value = false
  }, 1800)
}
</script>

<style scoped>
.tarjeta-producto {
  border: 1px solid #f0f0f0;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.tarjeta-producto:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12) !important;
  border-color: transparent;
}

.tarjeta-agregada {
  border-color: #4caf50 !important;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.3) !important;
}

.imagen-wrapper {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.imagen-wrapper :deep(.v-carousel) {
  width: 100%;
  height: 100%;
}

.imagen-wrapper :deep(.v-carousel__content) {
  width: 100%;
  height: 100%;
}

.imagen-wrapper :deep(.v-carousel__item) {
  width: 100%;
  height: 100%;
}

.imagen-producto {
  transition: transform 0.5s ease;
  width: 100% !important;
  height: 100% !important;
}

.tarjeta-producto:hover .imagen-producto {
  transform: scale(1.06);
}

/* Overlay con specs */
.overlay-hover {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(5, 20, 60, 0.92) 0%, rgba(5, 20, 60, 0.55) 100%);
  opacity: 0;
  transition: opacity 0.32s ease;
  display: flex;
  align-items: flex-end;
  padding: 14px;
}

.tarjeta-producto:hover .overlay-hover {
  opacity: 1;
}

.specs-preview {
  width: 100%;
}

.specs-titulo {
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 6px;
  font-weight: 600;
}

.specs-lista {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.spec-icon {
  color: #64b5f6;
  flex-shrink: 0;
}

.spec-label {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.65);
  flex: 1;
}

.spec-valor {
  font-size: 0.72rem;
  color: rgb(214, 202, 91);
  font-weight: 600;
  text-align: right;
}

.chip-categoria {
  position: absolute;
  top: 10px;
  right: 10px;
}

.chip-cat {
  font-size: 9px;
  letter-spacing: 0.5px;
  backdrop-filter: blur(6px);
  background: rgba(255, 255, 255, 0.9) !important;
  color: #1a1a2e !important;
}

.nombre-producto {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.3px;
  white-space: normal;
  line-height: 1.3;
}

.v-card-item {
  flex-grow: 1;
}

.precio-producto {
  font-size: 1.1rem;
  font-weight: 800;
  color: #1565c0;
  opacity: 1 !important;
  letter-spacing: -0.5px;
}

.btn-comprar {
  letter-spacing: 0.5px;
  font-size: 0.85rem;
  text-transform: uppercase;
  height: 44px !important;
}
</style>
