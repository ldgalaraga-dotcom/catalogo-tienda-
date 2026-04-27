<template>
  <v-container fluid class="pa-0 contacto-page">

    <!-- Hero -->
    <div class="hero-section">
      <img src="/img/banner.png" alt="Aurea Volt" class="hero-bg-img" />
      <div class="hero-overlay">
        <div class="hero-content">
          <p class="hero-eyebrow">Estamos para ti</p>
          <h1 class="hero-titulo">Contáctanos</h1>
          <div class="hero-divider" />
          <p class="hero-desc">Nuestro equipo de asesores está disponible para ayudarte a encontrar el vehículo perfecto.</p>
        </div>
      </div>
      <div class="hero-gold-bar" />
    </div>

    <!-- Cuerpo -->
    <div class="body-section">
      <v-row justify="center" class="ga-6">

        <!-- Información de contacto -->
        <v-col cols="12" md="5">
          <p class="section-eyebrow">Canales de atención</p>
          <h2 class="section-title">Información de <span class="gold">Contacto</span></h2>
          <div class="title-divider mb-8" />

          <div class="contacto-card" v-for="info in contactos" :key="info.titulo">
            <div class="contacto-icon-ring">
              <v-icon :icon="info.icon" size="22" color="#D4AF37" />
            </div>
            <div>
              <div class="contacto-titulo">{{ info.titulo }}</div>
              <div class="contacto-valor">{{ info.valor }}</div>
              <div v-if="info.sub" class="contacto-sub">{{ info.sub }}</div>
            </div>
          </div>

          <!-- Horario -->
          <div class="horario-card mt-6">
            <div class="horario-header">
              <v-icon icon="mdi-clock-outline" size="18" color="#D4AF37" />
              <span class="contacto-titulo">Horario de Atención</span>
            </div>
            <div class="gold-line-thin mb-3" />
            <div v-for="h in horarios" :key="h.dia" class="horario-row">
              <span class="horario-dia">{{ h.dia }}</span>
              <span class="horario-hora">{{ h.hora }}</span>
            </div>
          </div>
        </v-col>


        <!-- Mapa + CTA -->
        <v-col cols="12" md="6">
          <p class="section-eyebrow">Encuéntranos</p>
          <h2 class="section-title">Nuestra <span class="gold">Ubicación</span></h2>
          <div class="title-divider mb-8" />

          <!-- Mapa visual simulado -->
          <div class="mapa-card">
            <div class="mapa-visual">
              <div class="mapa-grid">
                <div class="mapa-calle-h" style="top:35%" />
                <div class="mapa-calle-h" style="top:55%" />
                <div class="mapa-calle-h" style="top:72%" />
                <div class="mapa-calle-v" style="left:25%" />
                <div class="mapa-calle-v" style="left:50%" />
                <div class="mapa-calle-v" style="left:74%" />
                <div class="manzana" style="top:8%;left:8%;width:15%;height:24%" />
                <div class="manzana" style="top:8%;left:28%;width:20%;height:24%" />
                <div class="manzana" style="top:8%;left:53%;width:18%;height:24%" />
                <div class="manzana" style="top:8%;left:77%;width:15%;height:24%" />
                <div class="manzana" style="top:38%;left:8%;width:15%;height:14%" />
                <div class="manzana" style="top:38%;left:28%;width:20%;height:14%" />
                <div class="manzana" style="top:38%;left:53%;width:18%;height:14%" />
                <div class="manzana" style="top:38%;left:77%;width:15%;height:14%" />
                <div class="manzana" style="top:57%;left:28%;width:20%;height:12%" />
                <div class="manzana" style="top:57%;left:53%;width:18%;height:12%" />
                <div class="manzana" style="top:74%;left:8%;width:15%;height:20%" />
                <div class="manzana" style="top:74%;left:28%;width:20%;height:20%" />
                <div class="manzana" style="top:74%;left:53%;width:18%;height:20%" />
                <!-- Pin -->
                <div class="pin-wrapper" style="top:30%;left:45%">
                  <div class="pin-pulse" />
                  <div class="pin">
                    <v-icon icon="mdi-map-marker" size="22" color="#0B1F3A" />
                  </div>
                </div>
                <div class="mapa-label" style="top:15%;left:28%">Av. El Dorado</div>
                <div class="mapa-label" style="top:45%;left:53%">Cra. 50</div>
              </div>
            </div>
            <div class="mapa-footer">
              <v-icon icon="mdi-map-marker" size="16" color="#D4AF37" />
              <span>Av. El Dorado #50-25, Bogotá D.C.</span>
            </div>
          </div>

          <!-- CTA -->
          <div class="cta-card mt-5">
            <h3 class="cta-titulo">¿Listo para tu próximo vehículo?</h3>
            <p class="cta-sub">Agenda una cita y visítanos sin compromiso.</p>
            <a href="mailto:ventas@aureavolt.com.co" class="btn-checkout mt-5">
              <v-icon icon="mdi-calendar-check" size="17" class="mr-2" />
              Agendar Cita — ventas@aureavolt.com.co
            </a>
          </div>

          <div class="creditos-card mt-5">
            <h3 class="cta-titulo">Créditos del equipo</h3>
            <div class="creditos-list">
              <div v-for="item in creditos" :key="item.rol" class="credito-row">
                <span class="credito-rol">{{ item.rol }}</span>
                <span class="credito-nombre">{{ item.nombre }}</span>
              </div>
            </div>
          </div>
        </v-col>

      </v-row>
    </div>

  </v-container>
</template>

<script setup>
const contactos = [
  { icon: 'mdi-phone',      titulo: 'Teléfono',             valor: '+57 (1) 742-8800',          sub: 'Línea de atención al cliente' },
  { icon: 'mdi-email',      titulo: 'Correo Electrónico',   valor: 'ventas@aureavolt.com.co',   sub: 'soporte@aureavolt.com.co' },
  { icon: 'mdi-map-marker', titulo: 'Dirección',             valor: 'Av. El Dorado #50-25',      sub: 'Bogotá D.C., Colombia' },
]

const creditos = [
  { rol: 'CEO',       nombre: 'Luis Galaraga' },
  { rol: 'Gerente',   nombre: 'Lina Franco' },
  { rol: 'Ventas',    nombre: 'Fernando Urrutia' },
  { rol: 'Posventa',  nombre: 'Sayeth Pacheco' },
]

const horarios = [
  { dia: 'Lunes – Viernes', hora: '8:00 AM – 7:00 PM' },
  { dia: 'Sábado',          hora: '9:00 AM – 5:00 PM' },
  { dia: 'Domingo',         hora: '10:00 AM – 2:00 PM' },
]
</script>

<style scoped>
.contacto-page { background: #060F1D; min-height: 100vh; }

/* HERO */
.hero-section { position: relative; width: 100%; height: clamp(240px, 30vw, 340px); overflow: hidden; }
.hero-bg-img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; }
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(105deg, rgba(6,15,29,0.93) 0%, rgba(11,31,58,0.72) 55%, rgba(11,31,58,0.15) 100%);
  display: flex; align-items: center; padding: 0 6%;
}
.hero-content { max-width: 540px; }
.hero-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.7); font-weight: 700; margin: 0 0 12px; }
.hero-titulo { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 900; color: #fff; letter-spacing: -1px; line-height: 1.05; margin: 0 0 16px; font-family: 'Georgia', serif; }
.hero-divider { width: 52px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); margin-bottom: 14px; }
.hero-desc { color: rgba(255,255,255,0.6); font-size: 0.9rem; line-height: 1.65; margin: 0; }
.hero-gold-bar { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, #D4AF37 30%, #D4AF37 70%, transparent); }

/* BODY */
.body-section { padding: 60px 6%; background: #060F1D; }
.section-eyebrow { font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(212,175,55,0.65); font-weight: 700; margin: 0 0 8px; }
.section-title { font-size: clamp(1.4rem, 2.5vw, 1.9rem); font-weight: 900; color: #fff; letter-spacing: -0.5px; margin: 0 0 10px; font-family: 'Georgia', serif; }
.gold { color: #D4AF37; }
.title-divider { width: 44px; height: 2px; background: linear-gradient(90deg, #D4AF37, transparent); }
.gold-line-thin { height: 1px; background: rgba(212,175,55,0.2); }

/* Tarjetas contacto */
.contacto-card {
  display: flex; align-items: flex-start; gap: 14px;
  background: #0D2444; border: 1px solid rgba(212,175,55,0.15);
  border-radius: 4px; padding: 16px 18px; margin-bottom: 10px;
  transition: border-color 0.2s;
}
.contacto-card:hover { border-color: rgba(212,175,55,0.4); }
.contacto-icon-ring {
  width: 42px; height: 42px; border-radius: 3px; flex-shrink: 0;
  background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.25);
  display: flex; align-items: center; justify-content: center;
}
.contacto-titulo { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.15em; color: rgba(212,175,55,0.65); font-weight: 700; margin-bottom: 3px; }
.contacto-valor { font-size: 0.92rem; font-weight: 700; color: #fff; }
.contacto-sub { font-size: 0.76rem; color: rgba(255,255,255,0.35); margin-top: 1px; }

/* Horario */
.horario-card { background: #0D2444; border: 1px solid rgba(212,175,55,0.15); border-radius: 4px; padding: 18px; }
.horario-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.horario-row { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
.horario-row:last-child { border-bottom: none; }
.horario-dia { font-size: 0.82rem; color: rgba(255,255,255,0.45); }
.horario-hora { font-size: 0.82rem; font-weight: 700; color: #fff; }

/* Mapa */
.mapa-card { background: #0D2444; border: 1px solid rgba(212,175,55,0.2); border-radius: 4px; overflow: hidden; }
.mapa-visual { height: 260px; background: #132B52; position: relative; overflow: hidden; }
.mapa-grid { position: absolute; inset: 0; }
.mapa-calle-h { position: absolute; left: 0; right: 0; height: 14px; background: #0D2444; border-top: 1px solid rgba(212,175,55,0.1); border-bottom: 1px solid rgba(212,175,55,0.1); }
.mapa-calle-v { position: absolute; top: 0; bottom: 0; width: 14px; background: #0D2444; border-left: 1px solid rgba(212,175,55,0.1); border-right: 1px solid rgba(212,175,55,0.1); }
.manzana { position: absolute; background: #0F2548; border-radius: 2px; border: 1px solid rgba(212,175,55,0.08); }
.pin-wrapper { position: absolute; transform: translate(-50%,-100%); z-index: 10; }
.pin {
  width: 38px; height: 38px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg);
  background: #D4AF37; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 14px rgba(212,175,55,0.5);
}
.pin :deep(.v-icon) { transform: rotate(45deg); }
.pin-pulse { position: absolute; inset: -8px; border-radius: 50%; background: rgba(212,175,55,0.2); animation: pulse 1.8s ease-out infinite; }
@keyframes pulse { 0% { transform: scale(0.8); opacity: 0.8; } 100% { transform: scale(2.2); opacity: 0; } }
.mapa-label { position: absolute; font-size: 9px; font-weight: 600; color: rgba(212,175,55,0.7); background: rgba(13,36,68,0.9); padding: 2px 6px; border-radius: 2px; white-space: nowrap; }
.mapa-footer { display: flex; align-items: center; gap: 7px; padding: 12px 16px; border-top: 1px solid rgba(212,175,55,0.15); font-size: 0.82rem; color: rgba(255,255,255,0.55); }

/* CTA */
.cta-card { background: #0D2444; border: 1px solid rgba(212,175,55,0.2); border-radius: 4px; padding: 22px; }
.cta-titulo { font-size: 1rem; font-weight: 800; color: #fff; margin: 0; font-family: 'Georgia', serif; }
.cta-sub { font-size: 0.82rem; color: rgba(255,255,255,0.45); margin: 6px 0 0; }
.btn-checkout {
  display: flex; align-items: center; justify-content: center;
  width: 100%; background: #D4AF37; color: #0B1F3A;
  text-decoration: none; border: none;
  padding: 13px; font-size: 0.85rem; font-weight: 800;
  cursor: pointer; letter-spacing: 0.04em;
  transition: background 0.2s; border-radius: 2px;
}
.btn-checkout:hover { background: #E2C26C; }

.creditos-card {
  background: #0D2444;
  border: 1px solid rgba(212,175,55,0.15);
  border-radius: 4px;
  padding: 18px;
}
.creditos-list {
  display: grid;
  gap: 10px;
  margin-top: 14px;
}
.credito-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #0F2548;
  border: 1px solid rgba(212,175,55,0.08);
  border-radius: 4px;
}
.credito-rol {
  font-size: 0.78rem;
  font-weight: 700;
  color: rgba(212,175,55,0.85);
  text-transform: uppercase;
}
.credito-nombre {
  font-size: 0.95rem;
  color: #fff;
  font-weight: 600;
}
</style>