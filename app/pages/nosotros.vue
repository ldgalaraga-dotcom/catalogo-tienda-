<template>
  <v-container fluid class="pa-0 nosotros-page">

    <!-- Hero -->
    <div class="hero-section">
      <img src="/img/banner.png" alt="Aurea Volt" class="hero-bg-img" />
      <div class="hero-overlay">
        <div class="hero-content">
          <p class="hero-eyebrow">Quiénes somos</p>
          <h1 class="hero-titulo">Sobre <span class="hero-gold">Aurea Volt</span></h1>
          <div class="hero-divider" />
          <p class="hero-desc">Más de 15 años conectando personas con los vehículos de sus sueños en Colombia.</p>
        </div>
      </div>
      <div class="hero-gold-bar" />
    </div>

    <!-- Historia + Carrusel -->
    <div class="section-wrapper">
      <v-row align="center" justify="center" class="ga-8">
        <v-col cols="12" md="6">
          <p class="section-eyebrow">Nuestra Historia</p>
          <h2 class="section-title">15 años de <span class="gold">excelencia</span></h2>
          <div class="title-divider mb-6" />
          <p class="body-text">
            Aurea Volt nació en 2009 con una visión clara: democratizar el acceso a vehículos
            premium en Colombia. Desde nuestra sede en Bogotá, hemos crecido hasta convertirnos
            en uno de los concesionarios más reconocidos del país, con un equipo apasionado
            y comprometido con la excelencia.
          </p>
          <p class="body-text mt-4">
            Somos distribuidores autorizados de marcas líderes como
            <strong class="text-gold">BYD</strong>,
            <strong class="text-gold">NIO</strong> y
            <strong class="text-gold">Mercedes</strong>,
            especializándonos en movilidad sostenible: eléctricos, híbridos y
            motocicletas eléctricas de alto desempeño.
          </p>

          <!-- Stats -->
          <div class="stats-grid mt-8">
            <div class="stat-box" v-for="s in stats" :key="s.label">
              <v-icon :icon="s.icon" size="22" class="stat-icon mb-2" />
              <div class="stat-val">{{ s.valor }}</div>
              <div class="stat-lbl">{{ s.label }}</div>
            </div>
          </div>
        </v-col>

        <v-col cols="12" md="6">
          <div class="carousel-wrap">
            <div class="carousel-gold-border" />
            <v-carousel
              height="360"
              hide-delimiter-background
              show-arrows="hover"
              cycle
              interval="3500"
              class="vehiculo-carousel"
            >
              <v-carousel-item v-for="v in vehiculos" :key="v.nombre">
                <v-img
                  :src="Array.isArray(v.imagen) ? v.imagen[0] : v.imagen"
                  height="360"
                  cover
                >
                  <div class="carousel-overlay">
                    <span class="carousel-cat">{{ v.categoria }}</span>
                    <div class="carousel-nombre">{{ v.nombre }}</div>
                  </div>
                </v-img>
              </v-carousel-item>
            </v-carousel>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Valores -->
    <div class="valores-section">
      <div class="section-header">
        <p class="section-eyebrow">Lo que nos define</p>
        <h2 class="section-title">Nuestros <span class="gold">Valores</span></h2>
        <div class="title-divider" />
      </div>
      <v-row dense class="px-4 px-md-8">
        <v-col cols="12" sm="6" md="3" v-for="val in valores" :key="val.titulo">
          <div class="valor-card">
            <div class="valor-icon-ring">
              <v-icon :icon="val.icon" size="28" class="valor-icon" />
            </div>
            <div class="valor-titulo">{{ val.titulo }}</div>
            <div class="gold-line-short" />
            <div class="valor-desc">{{ val.desc }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Marcas -->
    <div class="marcas-section">
      <p class="section-eyebrow center">Marcas que representamos</p>
      <div class="marcas-row">
        <div class="marca-pill" v-for="m in marcas" :key="m">{{ m }}</div>
      </div>
    </div>

  </v-container>
</template>

<script setup>
import { useStore } from '@/stores/productos'

const productosStore = useStore()
const vehiculos = productosStore.productosall

const stats = [
  { icon: 'mdi-calendar-check', valor: '15+',    label: 'Años' },
  { icon: 'mdi-account-group',  valor: '2.400+', label: 'Clientes' },
  { icon: 'mdi-car-multiple',   valor: '8',      label: 'Marcas' },
  { icon: 'mdi-star',           valor: '98%',    label: 'Satisfacción' },
]

const valores = [
  { icon: 'mdi-shield-check', titulo: 'Confianza',      desc: 'Transparencia y honestidad en cada transacción y servicio que ofrecemos.' },
  { icon: 'mdi-star-circle',  titulo: 'Excelencia',     desc: 'Estándares premium en cada vehículo y en cada interacción con el cliente.' },
  { icon: 'mdi-leaf',         titulo: 'Sostenibilidad', desc: 'Comprometidos con la movilidad eléctrica y el futuro del planeta.' },
  { icon: 'mdi-handshake',    titulo: 'Servicio',       desc: 'Acompañamiento integral antes, durante y después de tu compra.' },
]

const marcas = ['BYD', 'NIO', 'Mercedes-AMG', 'Land Rover', 'Triumph', 'Ultraviolette', 'Zero Motorcycles', 'Xiaomi']
</script>

<style scoped>
.nosotros-page { background: #060F1D; min-height: 100vh; }

/* HERO */
.hero-section { position: relative; width: 100%; height: clamp(260px, 35vw, 380px); overflow: hidden; }
.hero-bg-img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(105deg, rgba(6,15,29,0.93) 0%, rgba(11,31,58,0.75) 55%, rgba(11,31,58,0.15) 100%);
  display: flex; align-items: center; padding: 0 6%;
}
.hero-content { max-width: 560px; }
.hero-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.7); font-weight: 700; margin: 0 0 12px; }
.hero-titulo { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 900; color: #fff; letter-spacing: -1px; line-height: 1.05; margin: 0 0 16px; font-family: 'Georgia', serif; }
.hero-gold { color: #D4AF37; }
.hero-divider { width: 52px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); margin-bottom: 14px; }
.hero-desc { color: rgba(255,255,255,0.6); font-size: 0.9rem; line-height: 1.65; margin: 0; }
.hero-gold-bar { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, #D4AF37 30%, #D4AF37 70%, transparent); }

/* SECCIÓN HISTORIA */
.section-wrapper { padding: 64px 6%; background: #060F1D; }
.section-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.65); font-weight: 700; margin: 0 0 10px; }
.section-eyebrow.center { text-align: center; }
.section-title { font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 900; color: #fff; letter-spacing: -0.5px; margin: 0 0 10px; font-family: 'Georgia', serif; }
.gold { color: #D4AF37; }
.text-gold { color: #D4AF37; }
.title-divider { width: 48px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); margin-bottom: 0; }

.body-text { font-size: 0.93rem; line-height: 1.75; color: rgba(255,255,255,0.55); }

/* Stats */
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.stat-box {
  background: #0D2444; border: 1px solid rgba(212,175,55,0.18);
  border-radius: 4px; padding: 16px 10px; text-align: center;
}
.stat-icon { color: #D4AF37 !important; }
.stat-val { font-size: 1.3rem; font-weight: 900; color: #D4AF37; line-height: 1.1; }
.stat-lbl { font-size: 0.65rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 3px; }

/* Carrusel */
.carousel-wrap { position: relative; }
.carousel-gold-border {
  position: absolute; inset: -1px; z-index: 1; pointer-events: none;
  border: 1px solid rgba(212,175,55,0.3); border-radius: 4px;
}
.vehiculo-carousel { border-radius: 4px; overflow: hidden; }
.carousel-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(6,15,29,0.85) 0%, transparent 55%);
  display: flex; flex-direction: column; justify-content: flex-end; padding: 18px;
}
.carousel-cat { font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: #D4AF37; font-weight: 700; background: rgba(212,175,55,0.12); padding: 2px 10px; border-radius: 2px; margin-bottom: 5px; width: fit-content; }
.carousel-nombre { font-size: 1rem; font-weight: 800; color: #fff; font-family: 'Georgia', serif; }

/* VALORES */
.valores-section { background: #0B1F3A; padding: 64px 16px; }
.section-header { text-align: center; margin-bottom: 40px; }

.valor-card {
  background: #0D2444; border: 1px solid rgba(212,175,55,0.12);
  border-radius: 4px; padding: 28px 20px;
  transition: all 0.3s;
}
.valor-card:hover { border-color: rgba(212,175,55,0.45); transform: translateY(-4px); }
.valor-icon-ring {
  width: 56px; height: 56px; border-radius: 3px;
  background: rgba(212,175,55,0.08); border: 1px solid rgba(212,175,55,0.25);
  display: flex; align-items: center; justify-content: center; margin-bottom: 14px;
}
.valor-icon { color: #D4AF37 !important; }
.valor-titulo { font-size: 0.95rem; font-weight: 800; color: #fff; margin-bottom: 8px; }
.gold-line-short { width: 28px; height: 1px; background: rgba(212,175,55,0.4); margin-bottom: 8px; }
.valor-desc { font-size: 0.8rem; color: rgba(255,255,255,0.45); line-height: 1.55; }

/* MARCAS */
.marcas-section { background: #060F1D; border-top: 1px solid rgba(212,175,55,0.15); padding: 40px 24px; text-align: center; }
.marcas-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 20px; }
.marca-pill {
  background: rgba(212,175,55,0.07); border: 1px solid rgba(212,175,55,0.25);
  color: rgba(212,175,55,0.8); font-size: 0.75rem; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase; padding: 6px 18px;
  border-radius: 2px;
}
</style>