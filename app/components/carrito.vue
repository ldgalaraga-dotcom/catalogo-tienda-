<template>
  <v-btn icon variant="text" @click="ventasStore.toggleDrawer()">
    <v-badge
      :content="ventasStore.totalItems"
      :model-value="ventasStore.totalItems > 0"
      color="#1428A0"
      floating
    >
      <v-icon icon="mdi-cart-outline" size="26" color="white" />
    </v-badge>
  </v-btn>
</template>

<script setup>
import { useVentas } from '@/stores/ventas'
const ventasStore = useVentas()
</script>
