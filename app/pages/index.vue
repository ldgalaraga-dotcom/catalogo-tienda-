<template>
  <v-container fluid class="pa-0 home-page">

    <!-- ═══════════════════════════════════ HERO ═══════════════════════════════════ -->
    <div class="hero-section">
      <img src="/img/banner.png" alt="Aurea Volt" class="hero-bg-img" />
      <div class="hero-overlay">
        <div class="hero-content">
          <p class="hero-eyebrow">Bienvenido a Aurea Volt</p>
          <h1 class="hero-titulo">
            El poder<br /><span class="hero-gold">silencioso</span> del lujo
          </h1>
          <div class="hero-divider" />
          <p class="hero-desc">
            Tu concesionario de élite en Colombia. Explora nuestra colección de
            vehículos eléctricos, híbridos y motocicletas de alta performance.
          </p>
          <div class="hero-btns mt-8">
            <NuxtLink to="/catalogo" class="btn-primary-gold">
              <v-icon icon="mdi-car-multiple" size="18" class="mr-2" />
              Ver Catálogo
            </NuxtLink>
            <NuxtLink to="/contacto" class="btn-outline-gold">
              <v-icon icon="mdi-phone" size="18" class="mr-2" />
              Contáctanos
            </NuxtLink>
          </div>
        </div>
      </div>
      <!-- Línea dorada inferior -->
      <div class="hero-gold-bar" />
    </div>

    <!-- ═══════════════════════════════ STATS ══════════════════════════════════ -->
    <div class="stats-strip">
      <div class="stats-inner">
        <div class="stat-item" v-for="s in stats" :key="s.label">
          <v-icon :icon="s.icon" size="20" class="stat-icon" />
          <span class="stat-val">{{ s.valor }}</span>
          <span class="stat-lbl">{{ s.label }}</span>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════ CATEGORÍAS ══════════════════════════════ -->
    <div class="section-wrapper">
      <div class="section-header">
        <p class="section-eyebrow">Nuestro Portafolio</p>
        <h2 class="section-title">Categorías <span class="gold">Exclusivas</span></h2>
        <div class="title-divider" />
      </div>

      <v-row justify="center" class="px-4 px-md-8">
        <v-col cols="12" sm="4" v-for="cat in categorias" :key="cat.nombre">
          <NuxtLink :to="`/catalogo?cat=${cat.nombre}`" class="cat-link">
            <div class="cat-card">
              <div class="cat-icon-ring">
                <v-icon :icon="cat.icon" size="36" class="cat-icon" />
              </div>
              <div class="cat-nombre">{{ cat.nombre }}</div>
              <div class="cat-desc">{{ cat.desc }}</div>
              <div class="cat-arrow">
                <v-icon icon="mdi-arrow-right" size="16" />
                Explorar
              </div>
            </div>
          </NuxtLink>
        </v-col>
      </v-row>
    </div>

    <!-- ═══════════════════════════════ PROPUESTA DE VALOR ══════════════════════ -->
    <div class="valor-section">
      <div class="valor-bg-img">
        <img src="/img/banner blanco.png" alt="" class="valor-img" />
        <div class="valor-overlay" />
      </div>
      <div class="valor-content">
        <p class="section-eyebrow light">Por qué elegirnos</p>
        <h2 class="section-title light">La diferencia <span class="hero-gold">Aurea Volt</span></h2>
        <div class="title-divider gold" />
        <v-row class="mt-6" dense>
          <v-col cols="12" sm="6" v-for="prop in propuestas" :key="prop.titulo">
            <div class="prop-item">
              <div class="prop-icon-wrap">
                <v-icon :icon="prop.icon" size="22" color="#D4AF37" />
              </div>
              <div>
                <div class="prop-titulo">{{ prop.titulo }}</div>
                <div class="prop-desc">{{ prop.desc }}</div>
              </div>
            </div>
          </v-col>
        </v-row>
        <div class="mt-8">
          <NuxtLink to="/nosotros" class="btn-outline-gold-sm">
            Conocer más sobre nosotros
            <v-icon icon="mdi-arrow-right" size="16" class="ml-2" />
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════ CTA FINAL ══════════════════════════════ -->
    <div class="cta-section">
      <div class="cta-content">
        <p class="section-eyebrow">¿Listo para el siguiente nivel?</p>
        <h2 class="section-title">Agenda tu <span class="gold">visita</span> hoy</h2>
        <p class="cta-desc">Nuestros asesores especializados te guiarán en cada paso del proceso.</p>
        <NuxtLink to="/contacto" class="btn-primary-gold mt-6 inline-btn">
          <v-icon icon="mdi-calendar-check" size="18" class="mr-2" />
          Agendar Cita
        </NuxtLink>
      </div>
    </div>

  </v-container>
</template>

<script setup>
const categorias = [
  { nombre: 'Eléctrico', icon: 'mdi-lightning-bolt',  desc: 'Tecnología 100% eléctrica de última generación' },
  { nombre: 'Híbrido',   icon: 'mdi-leaf',            desc: 'Eficiencia y potencia en perfecta armonía' },
  { nombre: 'Moto',      icon: 'mdi-motorbike',       desc: 'Performance y libertad en dos ruedas' },
]

const stats = [
  { icon: 'mdi-calendar-check', valor: '15+',    label: 'Años de experiencia' },
  { icon: 'mdi-account-group',  valor: '2.400+', label: 'Clientes satisfechos' },
  { icon: 'mdi-car-multiple',   valor: '12+',    label: 'Modelos disponibles' },
  { icon: 'mdi-star',           valor: '98%',    label: 'Tasa de satisfacción' },
]

const propuestas = [
  { icon: 'mdi-shield-check',    titulo: 'Garantía Total',    desc: 'Todos nuestros vehículos cuentan con garantía de fábrica y respaldo post-venta.' },
  { icon: 'mdi-currency-usd',    titulo: 'Mejores Precios',   desc: 'Financiación flexible y los precios más competitivos del mercado premium.' },
  { icon: 'mdi-leaf',            titulo: 'Movilidad Verde',   desc: 'Líderes en vehículos eléctricos e híbridos para un futuro sostenible.' },
  { icon: 'mdi-headset',         titulo: 'Asesoría 24/7',     desc: 'Equipo de asesores especializados disponibles para resolver tus dudas.' },
]
</script>

<style scoped>
.home-page { background: #060F1D; min-height: 100vh; }

/* HERO */
.hero-section { position: relative; width: 100%; height: clamp(420px, 60vw, 680px); overflow: hidden; }
.hero-bg-img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(105deg, rgba(6,15,29,0.93) 0%, rgba(11,31,58,0.78) 50%, rgba(11,31,58,0.2) 100%);
  display: flex; align-items: center; padding: 0 6%;
}
.hero-content { max-width: 600px; }
.hero-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.7); font-weight: 700; margin: 0 0 14px; }
.hero-titulo { font-size: clamp(2.2rem, 5vw, 3.8rem); font-weight: 900; color: #fff; letter-spacing: -1px; line-height: 1.05; margin: 0 0 18px; font-family: 'Georgia', serif; }
.hero-gold { color: #D4AF37; }
.hero-divider { width: 60px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); margin-bottom: 18px; }
.hero-desc { color: rgba(255,255,255,0.62); font-size: 0.95rem; line-height: 1.7; margin: 0; }
.hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
.hero-gold-bar { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, #D4AF37 30%, #D4AF37 70%, transparent); }

/* Botones */
.btn-primary-gold {
  display: inline-flex; align-items: center; text-decoration: none;
  background: #D4AF37; color: #0B1F3A;
  padding: 12px 26px; font-size: 0.85rem; font-weight: 800;
  letter-spacing: 0.05em; border: none; cursor: pointer;
  transition: background 0.2s; border-radius: 2px;
}
.btn-primary-gold:hover { background: #E2C26C; }
.btn-outline-gold {
  display: inline-flex; align-items: center; text-decoration: none;
  background: transparent; color: #D4AF37;
  padding: 12px 26px; font-size: 0.85rem; font-weight: 700;
  letter-spacing: 0.05em; border: 1px solid rgba(212,175,55,0.5); cursor: pointer;
  transition: all 0.2s; border-radius: 2px;
}
.btn-outline-gold:hover { background: rgba(212,175,55,0.1); border-color: #D4AF37; }
.btn-outline-gold-sm {
  display: inline-flex; align-items: center; text-decoration: none;
  color: #D4AF37; font-size: 0.82rem; font-weight: 700;
  border-bottom: 1px solid rgba(212,175,55,0.5); padding-bottom: 2px;
  transition: border-color 0.2s;
}
.btn-outline-gold-sm:hover { border-color: #D4AF37; }
.inline-btn { display: inline-flex; }

/* STATS */
.stats-strip { background: #0D2444; border-top: 1px solid rgba(212,175,55,0.25); border-bottom: 1px solid rgba(212,175,55,0.25); padding: 18px 24px; }
.stats-inner { display: flex; justify-content: center; gap: 48px; flex-wrap: wrap; max-width: 900px; margin: 0 auto; }
.stat-item { display: flex; align-items: center; gap: 10px; }
.stat-icon { color: #D4AF37 !important; }
.stat-val { font-size: 1.1rem; font-weight: 900; color: #fff; }
.stat-lbl { font-size: 0.72rem; color: rgba(255,255,255,0.45); letter-spacing: 0.05em; }

/* SECCIONES */
.section-wrapper { background: #060F1D; padding: 64px 16px; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.6); font-weight: 700; margin: 0 0 10px; }
.section-eyebrow.light { color: rgba(212,175,55,0.7); }
.section-title { font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 900; color: #fff; letter-spacing: -0.5px; margin: 0 0 12px; font-family: 'Georgia', serif; }
.section-title.light { color: #fff; }
.gold { color: #D4AF37; }
.title-divider { width: 48px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); margin: 0 auto; }
.title-divider.gold { background: linear-gradient(90deg, #D4AF37, rgba(212,175,55,0.3)); }

/* CATEGORÍAS */
.cat-link { text-decoration: none; display: block; }
.cat-card {
  background: #0D2444; border: 1px solid rgba(212,175,55,0.15);
  border-radius: 4px; padding: 32px 24px; text-align: center;
  transition: all 0.3s; cursor: pointer;
}
.cat-card:hover { border-color: rgba(212,175,55,0.5); transform: translateY(-5px); box-shadow: 0 20px 50px rgba(0,0,0,0.4); }
.cat-icon-ring {
  width: 72px; height: 72px; border-radius: 50%;
  border: 1px solid rgba(212,175,55,0.3); background: rgba(212,175,55,0.07);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 16px;
  transition: all 0.3s;
}
.cat-card:hover .cat-icon-ring { background: rgba(212,175,55,0.15); border-color: #D4AF37; }
.cat-icon { color: #D4AF37 !important; }
.cat-nombre { font-size: 1.05rem; font-weight: 800; color: #fff; letter-spacing: 0.05em; font-family: 'Georgia', serif; }
.cat-desc { font-size: 0.8rem; color: rgba(255,255,255,0.45); line-height: 1.5; margin: 8px 0 14px; }
.cat-arrow { font-size: 0.72rem; color: #D4AF37; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 4px; opacity: 0; transition: opacity 0.2s; }
.cat-card:hover .cat-arrow { opacity: 1; }

/* PROPUESTA DE VALOR */
.valor-section {
  position: relative; overflow: hidden;
  padding: 72px 6%;
  background: #060F1D;
}
.valor-bg-img { position: absolute; inset: 0; z-index: 0; }
.valor-img { width: 100%; height: 100%; object-fit: cover; opacity: 0.08; }
.valor-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(6,15,29,0.97) 40%, rgba(11,31,58,0.85) 100%); }
.valor-content { position: relative; z-index: 1; max-width: 700px; }

.prop-item { display: flex; gap: 14px; align-items: flex-start; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
.prop-item:last-child { border-bottom: none; }
.prop-icon-wrap {
  width: 40px; height: 40px; border-radius: 3px; flex-shrink: 0;
  background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.25);
  display: flex; align-items: center; justify-content: center;
}
.prop-titulo { font-size: 0.9rem; font-weight: 700; color: #fff; margin-bottom: 2px; }
.prop-desc { font-size: 0.8rem; color: rgba(255,255,255,0.45); line-height: 1.5; }

/* CTA FINAL */
.cta-section {
  background: #0D2444;
  border-top: 1px solid rgba(212,175,55,0.2);
  border-bottom: 1px solid rgba(212,175,55,0.2);
  padding: 72px 6%;
  text-align: center;
}
.cta-content { max-width: 560px; margin: 0 auto; }
.cta-desc { color: rgba(255,255,255,0.5); font-size: 0.92rem; line-height: 1.6; margin: 0; }
</style>