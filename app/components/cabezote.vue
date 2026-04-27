<template>
  <v-app-bar
    class="cabezote-bar"
    elevation="0"
    height="70"
    :scroll-behavior="'elevate'"
  >
    <!-- Logo e ícono -->
    <template #prepend>
      <div class="d-flex align-center ml-2 gap-3">
        <NuxtLink to="/" class="logo-link">
          <div class="logo-icon">
            <v-icon icon="mdi-car-electric" size="28" color="white" />
          </div>
        </NuxtLink>
        <NuxtLink to="/" class="brand-link">
          <div class="brand-name">Aurea Volt</div>
          <div class="brand-sub">the silent power of luxury</div>
        </NuxtLink>
      </div>
    </template>

    <!-- Centro: botones de navegación (desktop) -->
    <template #default>
      <div class="d-none d-md-flex align-center gap-2 mx-auto">
        <NuxtLink to="/catalogo" custom v-slot="{ navigate, isActive }">
          <v-btn
            variant="text"
            :class="['nav-btn', { 'nav-btn--active': isActive }]"
            prepend-icon="mdi-car-multiple"
            @click="navigate"
          >
            Catálogo
          </v-btn>
        </NuxtLink>

        <NuxtLink to="/nosotros" custom v-slot="{ navigate, isActive }">
          <v-btn
            variant="text"
            :class="['nav-btn', { 'nav-btn--active': isActive }]"
            prepend-icon="mdi-office-building"
            @click="navigate"
          >
            Nosotros
          </v-btn>
        </NuxtLink>

        <NuxtLink to="/contacto" custom v-slot="{ navigate, isActive }">
          <v-btn
            variant="text"
            :class="['nav-btn', { 'nav-btn--active': isActive }]"
            prepend-icon="mdi-phone"
            @click="navigate"
          >
            Contacto
          </v-btn>
        </NuxtLink>
      </div>
    </template>

    <!-- Derecha: menú móvil + carrito -->
    <template #append>
      <v-app-bar-nav-icon
        class="d-md-none text-white"
        @click="menuMobile = !menuMobile"
      />
      <carrito />
    </template>
  </v-app-bar>

  <!-- Menú lateral móvil -->
  <v-navigation-drawer
    v-model="menuMobile"
    temporary
    location="right"
    width="240"
  >
    <v-list nav class="mt-4">
      <v-list-item
        prepend-icon="mdi-home"
        title="Inicio"
        to="/"
        active-color="primary"
        rounded="lg"
        @click="menuMobile = false"
      />
      <v-list-item
        prepend-icon="mdi-car-multiple"
        title="Catálogo"
        to="/catalogo"
        active-color="primary"
        rounded="lg"
        @click="menuMobile = false"
      />
      <v-list-item
        prepend-icon="mdi-office-building"
        title="Nosotros"
        to="/nosotros"
        active-color="primary"
        rounded="lg"
        @click="menuMobile = false"
      />
      <v-list-item
        prepend-icon="mdi-phone"
        title="Contacto"
        to="/contacto"
        active-color="primary"
        rounded="lg"
        @click="menuMobile = false"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
const menuMobile = ref(false)
</script>

<style scoped>
.cabezote-bar {
  background: linear-gradient(135deg, #0d1b2a 0%, #1565c0 100%) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
}
.logo-link, .brand-link { text-decoration: none; }
.logo-icon {
  width: 42px; height: 42px; border-radius: 12px;
  background: rgba(255,255,255,0.15);
  display: flex; align-items: center; justify-content: center;
  backdrop-filter: blur(8px); transition: background 0.2s;
}
.logo-icon:hover { background: rgba(255,255,255,0.25); }
.brand-name { font-size: 1.15rem; font-weight: 800; color: white; letter-spacing: -0.5px; line-height: 1.1; }
.brand-sub { font-size: 0.65rem; color: rgba(255,255,255,0.55); letter-spacing: 1.5px; text-transform: uppercase; font-weight: 500; }
.nav-btn {
  color: rgba(255,255,255,0.75) !important;
  font-size: 0.88rem !important; font-weight: 500 !important;
  letter-spacing: 0.3px !important; border-radius: 10px !important; transition: all 0.2s !important;
}
.nav-btn:hover { color: white !important; background: rgba(255,255,255,0.1) !important; }
.nav-btn--active { color: white !important; background: rgba(255,255,255,0.18) !important; font-weight: 700 !important; }
</style>
