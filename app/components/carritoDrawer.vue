<template>
  <v-navigation-drawer
    v-model="drawerAbierto"
    location="right"
    width="920"
    temporary
    class="samsung-drawer"
  >
    <!-- ══ HEADER ══ -->
    <div class="samsung-header px-8 py-5 d-flex align-center justify-space-between">
      <div class="d-flex align-center gap-3">
        <span class="header-logo">SHOP</span>
        <span class="header-title">Carrito</span>
        <v-chip size="small" class="header-chip">
          {{ ventasStore.totalItems }} {{ ventasStore.totalItems === 1 ? 'ítem' : 'ítems' }}
        </v-chip>
      </div>
      <v-btn icon="mdi-close" variant="text" color="#1a1a2e" size="small"
        @click="ventasStore.drawerAbierto = false" />
    </div>
    <v-divider />

    <!-- ══ CARRITO VACÍO ══ -->
    <div v-if="ventasStore.ventas.length === 0"
      class="empty-state d-flex flex-column align-center justify-center">
      <div class="empty-icon-wrap mb-6">
        <v-icon icon="mdi-cart-off" size="64" color="#ccc" />
      </div>
      <p class="empty-title">Tu carrito está vacío</p>
      <p class="empty-sub">Agrega productos para comenzar</p>
      <v-btn class="mt-6 btn-continuar" variant="outlined" rounded="0"
        @click="ventasStore.drawerAbierto = false">Continuar comprando</v-btn>
    </div>

    <!-- ══ LAYOUT PRINCIPAL ══ -->
    <div v-else class="samsung-body">

      <!-- ── COLUMNA IZQUIERDA ── -->
      <div class="col-productos">

        <!-- DIRECCIÓN -->
        <div class="direccion-section py-4">
          <div class="d-flex align-center gap-2 mb-3">
            <v-icon icon="mdi-map-marker-outline" size="18" color="#1428A0" />
            <span class="seccion-label">Dirección de entrega</span>
          </div>

          <!-- 1) Departamento -->
          <v-autocomplete
            v-model="departamentoSel"
            :items="departamentos"
            item-title="nombre"
            item-value="nombre"
            label="Departamento"
            placeholder="Selecciona tu departamento"
            variant="outlined"
            density="compact"
            hide-details
            class="campo-dir mb-3"
            prepend-inner-icon="mdi-map-outline"
            no-data-text="Departamento no encontrado"
            clearable
            @update:modelValue="ciudadSel = ''"
          />

          <!-- 2) Ciudad (solo aparece tras elegir depto) -->
          <v-autocomplete
            v-if="departamentoSel"
            v-model="ciudadSel"
            :items="ciudadesDelDepto"
            item-title="nombre"
            item-value="nombre"
            label="Ciudad / Municipio"
            placeholder="Selecciona tu ciudad"
            variant="outlined"
            density="compact"
            hide-details
            class="campo-dir mb-3"
            prepend-inner-icon="mdi-city-variant-outline"
            no-data-text="Ciudad no encontrada"
            clearable
          />

          <!-- 3) Dirección + barrio -->
          <v-text-field
            v-if="ciudadSel"
            v-model="direccion"
            label="Dirección completa"
            placeholder="Ej: Cra 7 # 32-15, Apto 401"
            variant="outlined"
            density="compact"
            hide-details
            class="campo-dir mb-3"
            prepend-inner-icon="mdi-home-outline"
          />
          <v-text-field
            v-if="ciudadSel"
            v-model="barrio"
            label="Barrio / Referencias (opcional)"
            placeholder="Ej: El Poblado, cerca al parque"
            variant="outlined"
            density="compact"
            hide-details
            class="campo-dir"
            prepend-inner-icon="mdi-sign-direction"
          />

          <!-- Chip envío -->
          <div v-if="ciudadSel" class="envio-resultado mt-3 d-flex align-center gap-2">
            <template v-if="envioGratis">
              <v-icon icon="mdi-check-circle" size="16" color="#2e7d32" />
              <span class="envio-ok">¡Envío gratis a {{ ciudadSel }}!</span>
            </template>
            <template v-else>
              <v-icon icon="mdi-truck-fast-outline" size="16" color="#1428A0" />
              <span class="envio-costo">Envío a {{ ciudadSel }}: {{ formatPrecio(COSTO_ENVIO) }}</span>
            </template>
          </div>
        </div>

        <v-divider />

        <!-- LISTA PRODUCTOS -->
        <transition-group name="slide-fade" tag="div">
          <div v-for="item in ventasStore.ventas" :key="item.nombre" class="producto-row py-5">
            <!-- Imagen clicable para ampliar -->
            <div class="prod-img-wrap" @click="abrirZoom(item)" title="Clic para ampliar">
              <v-img :src="item.imagen?.[0] || 'https://placehold.co/120x100/f5f5f5/999?text=Producto'"
                width="120" height="100" cover class="prod-img" />
              <div class="zoom-overlay">
                <v-icon icon="mdi-magnify-plus-outline" size="22" color="white" />
              </div>
            </div>
            <div class="prod-info flex-grow-1">
              <p class="prod-name">{{ item.nombre }}</p>
              <p class="prod-sku">{{ item.categoria }}</p>
              <p class="prod-price-unit mt-1">{{ formatPrecio(item.precio) }} c/u</p>
              <v-chip v-if="item.cantidad >= 6" size="x-small" class="discount-badge mt-1"
                prepend-icon="mdi-tag-outline">5% desc. por cantidad</v-chip>
              <div class="qty-controls mt-3">
                <v-btn icon="mdi-minus" variant="outlined" size="x-small" class="qty-btn"
                  :disabled="item.cantidad <= 1" @click="ventasStore.disminuir(item.nombre)" />
                <span class="qty-num">{{ item.cantidad }}</span>
                <v-btn icon="mdi-plus" variant="outlined" size="x-small" class="qty-btn"
                  @click="ventasStore.aumentar(item.nombre)" />
              </div>
              <div class="prod-actions mt-3 d-flex align-center gap-2">
                <v-icon icon="mdi-delete-outline" size="18" color="#c62828" style="cursor:pointer"
                  @click="ventasStore.eliminar(item.nombre)" />
                <span class="action-link-red" @click="ventasStore.eliminar(item.nombre)">Eliminar</span>
              </div>
              <div class="delivery-info mt-3 d-flex align-center gap-4">
                <div class="d-flex align-center gap-1">
                  <v-icon icon="mdi-truck-outline" size="16" color="#666" />
                  <span class="delivery-text">
                    <template v-if="ciudadSel && direccion">
                      Entrega en <span class="delivery-link">{{ ciudadSel }}</span><br>{{ direccion }}
                    </template>
                    <template v-else><span style="color:#bbb">Ingresa dirección de entrega</span></template>
                  </span>
                </div>
              </div>
            </div>
            <div class="prod-precio-col">
              <template v-if="item.cantidad >= 6">
                <p class="prod-price-actual">{{ formatPrecio(precioConDescuento(item)) }}</p>
                <p class="prod-price-tachado">{{ formatPrecio(item.precio * item.cantidad) }}</p>
              </template>
              <template v-else>
                <p class="prod-price-actual">{{ formatPrecio(item.precio * item.cantidad) }}</p>
              </template>
              <p class="prod-subtotal-label">Subtotal</p>
            </div>
          </div>
        </transition-group>

        <div class="pt-2 pb-4">
          <span class="action-link-red" @click="ventasStore.limpiar()">
            <v-icon icon="mdi-delete-sweep-outline" size="16" class="mr-1" />Vaciar carrito
          </span>
        </div>
      </div>

      <!-- ── COLUMNA DERECHA ── -->
      <div class="col-resumen">
        <div class="resumen-box">
          <p class="resumen-title">Resumen del pedido</p>

          <!-- Código referido -->
          <p class="resumen-label mt-4 mb-2">Código promo / Referido</p>
          <div class="promo-row">
            <v-text-field v-model="codigoPromoInput" placeholder="Ingresa código promo"
              variant="outlined" density="compact" hide-details class="promo-input" rounded="0"
              :disabled="promoAplicada" @keyup.enter="aplicarPromo" />
            <v-btn class="promo-btn" variant="text" rounded="0"
              :disabled="promoAplicada" @click="aplicarPromo">
              {{ promoAplicada ? '✓' : 'Aplicar' }}
            </v-btn>
          </div>
          <div v-if="promoMensaje" class="promo-feedback mt-2 d-flex align-center gap-1">
            <v-icon :icon="promoAplicada ? 'mdi-check-circle' : 'mdi-alert-circle'" size="14"
              :color="promoAplicada ? '#2e7d32' : '#c62828'" />
            <span :class="promoAplicada ? 'promo-ok' : 'promo-error'">{{ promoMensaje }}</span>
            <span v-if="promoAplicada" class="promo-quitar ml-2" @click="quitarPromo">Quitar</span>
          </div>

          <v-divider class="my-4" />

          <!-- Líneas -->
          <div class="resumen-linea">
            <span>Subtotal ({{ ventasStore.totalItems }} {{ ventasStore.totalItems === 1 ? 'ítem' : 'ítems' }})</span>
            <span>{{ formatPrecio(subtotalBruto) }}</span>
          </div>
          <div v-if="descuentoCantidad > 0" class="resumen-linea">
            <span style="color:#2e7d32"><v-icon icon="mdi-tag-outline" size="13" class="mr-1"/>Desc. cantidad (5%)</span>
            <span style="color:#2e7d32">-{{ formatPrecio(descuentoCantidad) }}</span>
          </div>
          <div v-if="promoAplicada" class="resumen-linea">
            <span style="color:#2e7d32"><v-icon icon="mdi-ticket-percent-outline" size="13" class="mr-1"/>Código "{{ codigoPromoInput }}" (20%)</span>
            <span style="color:#2e7d32">-{{ formatPrecio(descuentoPromo) }}</span>
          </div>
          <div class="resumen-linea">
            <span>Envío</span>
            <span v-if="!ciudadSel" class="envio-pendiente">— Selecciona ciudad</span>
            <span v-else-if="envioGratis" class="envio-gratis">GRATIS</span>
            <span v-else class="envio-valor">{{ formatPrecio(COSTO_ENVIO) }}</span>
          </div>
          <div class="resumen-linea">
            <div class="d-flex align-center gap-1">
              <span>IVA estimado (19%)</span>
              <v-icon icon="mdi-information-outline" size="14" color="#999" />
            </div>
            <span>{{ formatPrecio(ivaValor) }}</span>
          </div>

          <v-divider class="my-4" />

          <div class="total-row">
            <span class="total-label">Total estimado</span>
            <div class="text-right">
              <p class="total-price">{{ formatPrecio(totalFinal) }}</p>
              <p class="total-cuotas">o desde {{ formatPrecio(Math.round(totalFinal / 24)) }}/mes × 24</p>
            </div>
          </div>

          <!-- ── FORMULARIO COMPRADOR ── -->
          <div class="form-comprador mt-4">
            <div class="d-flex align-center gap-2 mb-3">
              <v-icon icon="mdi-account-outline" size="17" color="#1428A0" />
              <span class="seccion-label">Datos del comprador</span>
            </div>
            <v-text-field
              v-model="nombreComprador"
              label="Nombre completo"
              placeholder="Ej: Laura Martínez Ríos"
              variant="outlined"
              density="compact"
              hide-details="auto"
              class="campo-dir mb-3"
              prepend-inner-icon="mdi-account-outline"
              :rules="[v => !!v || 'Requerido']"
            />
            <v-text-field
              v-model="cedulaComprador"
              label="Número de cédula"
              placeholder="Ej: 1001234567"
              variant="outlined"
              density="compact"
              hide-details="auto"
              class="campo-dir mb-3"
              prepend-inner-icon="mdi-card-account-details-outline"
              type="number"
              :rules="[v => !!v || 'Requerido', v => v.toString().length >= 6 || 'Mínimo 6 dígitos']"
            />

            <!-- Forma de pago -->
            <p class="forma-pago-label mb-2">Forma de pago</p>
            <v-radio-group v-model="formaPago" inline class="forma-pago-radio">
              <v-radio
                label="Contado - Pago inmediato"
                value="contado"
                color="#1428A0"
              >
                <template v-slot:label>
                  <div class="radio-label">
                    <v-icon icon="mdi-cash" size="18" class="mr-2" />
                    <div>
                      <span class="radio-main">Contado</span>
                      <span class="radio-sub">Pago inmediato</span>
                    </div>
                  </div>
                </template>
              </v-radio>
              <v-radio
                label="Crédito - Hasta 36 cuotas"
                value="credito"
                color="#1428A0"
              >
                <template v-slot:label>
                  <div class="radio-label">
                    <v-icon icon="mdi-credit-card-outline" size="18" class="mr-2" />
                    <div>
                      <span class="radio-main">Crédito</span>
                      <span class="radio-sub">Desde 12 hasta 36 cuotas</span>
                    </div>
                  </div>
                </template>
              </v-radio>
            </v-radio-group>

            <!-- Info cuotas si eligió crédito -->
            <div v-if="formaPago === 'credito'" class="credito-info mt-3">
              <v-icon icon="mdi-information-outline" size="14" color="#1428A0" class="mr-1"/>
              <span>Desde <strong>{{ formatPrecio(Math.round(totalFinal / 12)) }}/mes</strong> a 12 cuotas sin interés, o hasta 36 cuotas.</span>
            </div>
          </div>

          <v-divider class="my-4" />

          <!-- Botón finalizar -->
          <v-btn block class="btn-checkout" size="large" rounded="lg"
            prepend-icon="mdi-lock-outline"
            :disabled="!formValido"
            @click="abrirRecibo">
            Finalizar compra
          </v-btn>
          <p v-if="!formValido" class="checkout-hint mt-1">
            Completa todos los campos para continuar
          </p>

          <!-- Logos de tarjetas -->
          <div class="tarjetas-section mt-4">
            <p class="tarjetas-label">Métodos de pago aceptados</p>
            <div class="tarjetas-grid">
              <!-- Visa -->
              <div class="tarjeta-logo" title="Visa">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#1A1F71"/>
                  <text x="30" y="15" text-anchor="middle" font-family="Arial" font-size="12"
                    font-weight="bold" font-style="italic" fill="white">VISA</text>
                </svg>
              </div>
              <!-- Mastercard -->
              <div class="tarjeta-logo" title="Mastercard">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#252525"/>
                  <circle cx="22" cy="10" r="7" fill="#EB001B"/>
                  <circle cx="38" cy="10" r="7" fill="#F79E1B"/>
                  <path d="M30 4.8a7 7 0 0 1 0 10.4A7 7 0 0 1 30 4.8z" fill="#FF5F00"/>
                </svg>
              </div>
              <!-- American Express -->
              <div class="tarjeta-logo" title="American Express">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#2E77BC"/>
                  <text x="30" y="14" text-anchor="middle" font-family="Arial" font-size="6.5"
                    font-weight="bold" fill="white">AMERICAN</text>
                  <text x="30" y="19" text-anchor="middle" font-family="Arial" font-size="5"
                    font-weight="bold" fill="white">EXPRESS</text>
                </svg>
              </div>
              <!-- Diners Club -->
              <div class="tarjeta-logo" title="Diners Club">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#F5F5F5" stroke="#ddd" stroke-width="0.5"/>
                  <circle cx="26" cy="10" r="7" fill="none" stroke="#004A97" stroke-width="1.2"/>
                  <circle cx="34" cy="10" r="7" fill="none" stroke="#004A97" stroke-width="1.2"/>
                  <text x="30" y="19.5" text-anchor="middle" font-family="Arial" font-size="4"
                    fill="#004A97" font-weight="bold">DINERS CLUB</text>
                </svg>
              </div>
              <!-- PSE -->
              <div class="tarjeta-logo" title="PSE - Pagos Seguros en Línea">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#009245"/>
                  <text x="30" y="14" text-anchor="middle" font-family="Arial" font-size="10"
                    font-weight="bold" fill="white">PSE</text>
                </svg>
              </div>
              <!-- Nequi -->
              <div class="tarjeta-logo" title="Nequi">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#7B2D8B"/>
                  <text x="30" y="14" text-anchor="middle" font-family="Arial" font-size="9"
                    font-weight="bold" fill="white">Nequi</text>
                </svg>
              </div>
              <!-- Daviplata -->
              <div class="tarjeta-logo" title="Daviplata">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#E30613"/>
                  <text x="30" y="14" text-anchor="middle" font-family="Arial" font-size="7"
                    font-weight="bold" fill="white">Daviplata</text>
                </svg>
              </div>
              <!-- Bancolombia -->
              <div class="tarjeta-logo" title="Bancolombia">
                <svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg">
                  <rect width="60" height="20" rx="3" fill="#FFCD00"/>
                  <text x="30" y="13" text-anchor="middle" font-family="Arial" font-size="5.5"
                    font-weight="bold" fill="#1a1a1a">BANCOLOMBIA</text>
                </svg>
              </div>
            </div>
          </div>

          <!-- Ahorros -->
          <div v-if="ahorroTotal > 0" class="savings-section mt-4">
            <div class="d-flex align-center justify-space-between">
              <span class="savings-title"><v-icon icon="mdi-piggy-bank-outline" size="15" class="mr-1"/>Ahorro total</span>
              <span class="savings-amount">{{ formatPrecio(ahorroTotal) }}</span>
            </div>
            <div v-if="descuentoCantidad > 0" class="savings-detail d-flex justify-space-between mt-2">
              <span>Descuento cantidad</span><span>-{{ formatPrecio(descuentoCantidad) }}</span>
            </div>
            <div v-if="promoAplicada" class="savings-detail d-flex justify-space-between mt-1">
              <span>Código referido</span><span>-{{ formatPrecio(descuentoPromo) }}</span>
            </div>
            <div v-if="envioGratis && ciudadSel" class="savings-detail d-flex justify-space-between mt-1">
              <span>Envío gratis</span><span>-{{ formatPrecio(COSTO_ENVIO) }}</span>
            </div>
          </div>

          <div class="seguridad-row mt-4 d-flex align-center justify-center gap-2">
            <v-icon icon="mdi-shield-check-outline" size="16" color="#999" />
            <span class="seguridad-text">Pago 100% seguro y protegido</span>
          </div>
        </div>
      </div>
    </div>
  </v-navigation-drawer>

  <!-- ══ MODAL ZOOM IMAGEN ══ -->
  <v-dialog v-model="zoomAbierto" max-width="800" scrollable>
    <v-card rounded="xl" class="zoom-card" v-if="itemZoom">
      <v-btn icon="mdi-close" variant="text" color="#333" size="small"
        style="position:absolute;top:8px;right:8px;z-index:1;background:white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.2)"
        @click="zoomAbierto = false" />

      <!-- Si tiene múltiples imágenes, mostrar carousel -->
      <div v-if="itemZoom.imagen && itemZoom.imagen.length > 1">
        <v-carousel
          v-model="imagenActual"
          height="500"
          hide-delimiters
          show-arrows="hover"
          class="zoom-carousel"
        >
          <v-carousel-item
            v-for="(img, index) in itemZoom.imagen"
            :key="index"
          >
            <v-img
              :src="img"
              height="500"
              cover
              class="zoom-imagen"
            />
          </v-carousel-item>
        </v-carousel>
      </div>

      <!-- Si tiene una sola imagen -->
      <div v-else>
        <v-img
          :src="itemZoom.imagen?.[0] || 'https://placehold.co/800x500/f5f5f5/999?text=Producto'"
          height="500"
          cover
          class="zoom-imagen"
        />
      </div>

      <v-card-text class="pt-3 pb-2 px-4">
        <p class="zoom-nombre">{{ itemZoom.nombre }}</p>
        <p class="zoom-cat">{{ itemZoom.categoria }}</p>
        <p class="zoom-precio mt-1">{{ formatPrecio(itemZoom.precio) }} c/u</p>

        <!-- Indicador de imágenes si hay múltiples -->
        <div v-if="itemZoom.imagen && itemZoom.imagen.length > 1" class="zoom-indicador mt-2">
          <span>{{ imagenActual + 1 }} de {{ itemZoom.imagen.length }} imágenes</span>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>

  <!-- ══ MODAL RECIBO ══ -->
  <v-dialog v-model="mostrarRecibo" max-width="520" persistent scrollable>
    <v-card class="recibo-card" rounded="lg">

      <!-- Encabezado con botón X -->
      <div class="recibo-header pa-6 text-center" style="position:relative">
        <!-- X para cerrar sin limpiar el carrito -->
        <v-btn
          icon="mdi-close"
          variant="text"
          color="white"
          size="small"
          style="position:absolute;top:10px;right:10px;opacity:0.8"
          @click="mostrarRecibo = false"
        />
        <div class="recibo-check mb-3">
          <v-icon icon="mdi-check-circle" size="52" color="white" />
        </div>
        <p class="recibo-titulo">¡Pedido confirmado!</p>
        <p class="recibo-subtitulo">Gracias por tu compra</p>
        <p class="recibo-numero">Orden #{{ numeroOrden }}</p>
      </div>

      <!-- Contenido con scroll -->
      <v-card-text class="px-6 py-4" style="max-height:60vh;overflow-y:auto" id="contenido-recibo">
        <!-- Fecha, comprador y dirección -->
        <div class="recibo-meta mb-4">
          <div class="recibo-meta-item">
            <v-icon icon="mdi-calendar-outline" size="15" color="#666" class="mr-1"/>
            <span>{{ fechaActual }}</span>
          </div>
          <div class="recibo-meta-item mt-1">
            <v-icon icon="mdi-account-outline" size="15" color="#666" class="mr-1"/>
            <span><strong>{{ nombreComprador }}</strong> · CC {{ cedulaComprador }}</span>
          </div>
          <div class="recibo-meta-item mt-1">
            <v-icon icon="mdi-map-marker-outline" size="15" color="#666" class="mr-1"/>
            <span>{{ ciudadSel }}, {{ departamentoSel }} — {{ direccion }}<span v-if="barrio">, {{ barrio }}</span></span>
          </div>
          <div class="recibo-meta-item mt-1">
            <v-icon :icon="formaPago === 'contado' ? 'mdi-cash' : 'mdi-credit-card-outline'" size="15" color="#666" class="mr-1"/>
            <span>Pago: <strong>{{ formaPago === 'contado' ? 'Contado' : 'Crédito' }}</strong>
              <span v-if="formaPago === 'credito'"> · desde {{ formatPrecio(Math.round(totalFinal / 12)) }}/mes</span>
            </span>
          </div>
        </div>

        <v-divider class="mb-4" />

        <!-- Productos -->
        <p class="recibo-seccion-label mb-3">Productos</p>
        <div v-for="item in ventasStore.ventas" :key="item.nombre" class="recibo-item mb-2">
          <div class="recibo-item-info">
            <span class="recibo-item-nombre">{{ item.nombre }}</span>
            <span class="recibo-item-cat">{{ item.categoria }}</span>
          </div>
          <div class="recibo-item-precio">
            <span class="recibo-item-qty">× {{ item.cantidad }}</span>
            <span class="recibo-item-total">
              {{ formatPrecio(item.cantidad >= 6 ? precioConDescuento(item) : item.precio * item.cantidad) }}
            </span>
          </div>
        </div>

        <v-divider class="my-4" />

        <!-- Desglose -->
        <div class="recibo-linea">
          <span>Subtotal</span><span>{{ formatPrecio(subtotalBruto) }}</span>
        </div>
        <div v-if="descuentoCantidad > 0" class="recibo-linea" style="color:#2e7d32">
          <span>Desc. cantidad (5%)</span><span>-{{ formatPrecio(descuentoCantidad) }}</span>
        </div>
        <div v-if="promoAplicada" class="recibo-linea" style="color:#2e7d32">
          <span>Código referido (20%)</span><span>-{{ formatPrecio(descuentoPromo) }}</span>
        </div>
        <div class="recibo-linea">
          <span>Envío</span>
          <span :style="envioGratis ? 'color:#2e7d32;font-weight:600' : ''">
            {{ envioGratis ? 'GRATIS' : formatPrecio(COSTO_ENVIO) }}
          </span>
        </div>
        <div class="recibo-linea">
          <span>IVA (19%)</span><span>{{ formatPrecio(ivaValor) }}</span>
        </div>

        <v-divider class="my-3" />

        <div class="recibo-total mb-1">
          <span>TOTAL PAGADO</span>
          <span>{{ formatPrecio(totalFinal) }}</span>
        </div>

        <!-- Nota envío -->
        <div class="recibo-nota mt-4">
          <v-icon icon="mdi-truck-delivery-outline" size="16" color="#1428A0" class="mr-1"/>
          <span>Tu pedido llegará en <strong>3-5 días hábiles</strong> a {{ ciudadSel }}.</span>
        </div>
      </v-card-text>

      <!-- Botones de acción fijos al fondo -->
      <v-divider />
      <v-card-actions class="px-5 py-4">
        <div style="width:100%;display:flex;flex-direction:column;gap:8px">

          <!-- Fila 1: Guardar PDF + Imprimir -->
          <div style="display:flex;gap:8px">
            <v-btn
              flex="1"
              style="flex:1"
              class="btn-guardar"
              variant="outlined"
              rounded="lg"
              prepend-icon="mdi-file-pdf-box"
              @click="guardarPDF"
            >
              Guardar PDF
            </v-btn>
            <v-btn
              flex="1"
              style="flex:1"
              class="btn-imprimir"
              variant="outlined"
              rounded="lg"
              prepend-icon="mdi-printer-outline"
              @click="imprimirRecibo"
            >
              Imprimir
            </v-btn>
          </div>

          <!-- Fila 2: Cerrar -->
          <v-btn
            block
            class="btn-cerrar-recibo"
            rounded="lg"
            prepend-icon="mdi-storefront-outline"
            @click="cerrarRecibo"
          >
            Cerrar y seguir comprando
          </v-btn>

        </div>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useVentas } from '@/stores/ventas'

const ventasStore = useVentas()

// ── Drawer ──────────────────────────────────────
const drawerAbierto = computed({
  get: () => ventasStore.drawerAbierto,
  set: (val) => { ventasStore.drawerAbierto = val },
})

// ── Dirección ────────────────────────────────────
const departamentoSel = ref('')
const ciudadSel       = ref('')
const direccion       = ref('')
const barrio          = ref('')

// ── Datos del comprador ───────────────────────────
const nombreComprador = ref('')
const cedulaComprador = ref('')
const formaPago       = ref('contado')

const CIUDADES_GRATIS = ['bogotá', 'medellín', 'montería', 'barranquilla']
const COSTO_ENVIO     = 1500000

const envioGratis = computed(() =>
  CIUDADES_GRATIS.includes(ciudadSel.value?.toLowerCase())
)
const costoEnvioFinal = computed(() =>
  ciudadSel.value ? (envioGratis.value ? 0 : COSTO_ENVIO) : 0
)

// Departamentos y ciudades de Colombia
const colombiaData = {
  'Amazonas':           ['Leticia', 'Puerto Nariño'],
  'Antioquia':          ['Medellín', 'Bello', 'Itagüí', 'Envigado', 'Apartadó', 'Turbo', 'Rionegro', 'Caucasia'],
  'Arauca':             ['Arauca', 'Saravena', 'Tame'],
  'Atlántico':          ['Barranquilla', 'Soledad', 'Malambo', 'Sabanalarga'],
  'Bolívar':            ['Cartagena', 'Magangué', 'Mompós', 'El Carmen de Bolívar'],
  'Boyacá':             ['Tunja', 'Duitama', 'Sogamoso', 'Chiquinquirá'],
  'Caldas':             ['Manizales', 'La Dorada', 'Chinchiná', 'Villamaría'],
  'Caquetá':            ['Florencia', 'San Vicente del Caguán'],
  'Casanare':           ['Yopal', 'Aguazul', 'Villanueva'],
  'Cauca':              ['Popayán', 'Santander de Quilichao', 'Puerto Tejada'],
  'Cesar':              ['Valledupar', 'Aguachica', 'Codazzi'],
  'Chocó':              ['Quibdó', 'Istmina', 'Tadó'],
  'Córdoba':            ['Montería', 'Lorica', 'Cereté', 'Sahagún', 'Montelíbano','pelayo'],
  'Cundinamarca':       ['Bogotá', 'Soacha', 'Fusagasugá', 'Facatativá', 'Zipaquirá', 'Chía'],
  'Guainía':            ['Inírida'],
  'Guaviare':           ['San José del Guaviare'],
  'Huila':              ['Neiva', 'Pitalito', 'Garzón'],
  'La Guajira':         ['Riohacha', 'Maicao', 'Uribia'],
  'Magdalena':          ['Santa Marta', 'Ciénaga', 'Fundación'],
  'Meta':               ['Villavicencio', 'Acacías', 'Granada'],
  'Nariño':             ['Pasto', 'Tumaco', 'Ipiales'],
  'Norte de Santander': ['Cúcuta', 'Ocaña', 'Pamplona'],
  'Putumayo':           ['Mocoa', 'Puerto Asís', 'Orito'],
  'Quindío':            ['Armenia', 'Calarcá', 'Montenegro'],
  'Risaralda':          ['Pereira', 'Dosquebradas', 'Santa Rosa de Cabal'],
  'San Andrés':         ['San Andrés', 'Providencia'],
  'Santander':          ['Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta', 'Barrancabermeja'],
  'Sucre':              ['Sincelejo', 'Corozal', 'San Marcos'],
  'Tolima':             ['Ibagué', 'El Espinal', 'Melgar', 'Honda'],
  'Valle del Cauca':    ['Cali', 'Buenaventura', 'Palmira', 'Tuluá', 'Buga', 'Cartago'],
  'Vaupés':             ['Mitú'],
  'Vichada':            ['Puerto Carreño'],
}

const departamentos = computed(() =>
  Object.keys(colombiaData).sort().map(d => ({ nombre: d }))
)

const ciudadesDelDepto = computed(() => {
  if (!departamentoSel.value) return []
  return (colombiaData[departamentoSel.value] || []).map(c => ({ nombre: c }))
})

// ── Código referido ──────────────────────────────
const CODIGOS_VALIDOS  = ['lu2911', 'lina0511', 'viejosy', 'aureashop', 'ferurr']
const PROMO_RATE       = 0.20

const codigoPromoInput = ref('')
const promoAplicada    = ref(false)
const promoMensaje     = ref('')

function aplicarPromo() {
  const codigo = codigoPromoInput.value.trim().toLowerCase()
  if (!codigo) return
  if (CODIGOS_VALIDOS.includes(codigo)) {
    promoAplicada.value = true
    promoMensaje.value  = '¡Código válido! 20% de descuento aplicado'
  } else {
    promoAplicada.value = false
    promoMensaje.value  = 'Código no válido. Verifica e intenta de nuevo'
  }
}
function quitarPromo() {
  promoAplicada.value    = false
  promoMensaje.value     = ''
  codigoPromoInput.value = ''
}

// ── Cálculos ─────────────────────────────────────
const IVA_RATE     = 0.19
const DESC_RATE    = 0.05
const DESC_MIN_QTY = 6

function precioConDescuento(item) {
  const base = item.precio * item.cantidad
  return item.cantidad >= DESC_MIN_QTY ? base * (1 - DESC_RATE) : base
}

const subtotalBruto = computed(() =>
  ventasStore.ventas.reduce((acc, i) => acc + i.precio * i.cantidad, 0)
)
const descuentoCantidad = computed(() =>
  ventasStore.ventas.filter(i => i.cantidad >= DESC_MIN_QTY)
    .reduce((acc, i) => acc + i.precio * i.cantidad * DESC_RATE, 0)
)
const subtotalTrasCantidad = computed(() => subtotalBruto.value - descuentoCantidad.value)
const descuentoPromo = computed(() =>
  promoAplicada.value ? Math.round(subtotalTrasCantidad.value * PROMO_RATE) : 0
)
const subtotalNeto = computed(() => subtotalTrasCantidad.value - descuentoPromo.value)
const ivaValor     = computed(() => Math.round(subtotalNeto.value * IVA_RATE))
const totalFinal   = computed(() => subtotalNeto.value + ivaValor.value + costoEnvioFinal.value)
const ahorroTotal  = computed(() => {
  let a = descuentoCantidad.value + descuentoPromo.value
  if (envioGratis.value && ciudadSel.value) a += COSTO_ENVIO
  return a
})

// ── Recibo ───────────────────────────────────────
const mostrarRecibo = ref(false)
const numeroOrden   = ref('')

const fechaActual = computed(() => {
  return new Date().toLocaleDateString('es-CO', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })
})

function generarNumeroOrden() {
  return 'ORD-' + Date.now().toString().slice(-8).toUpperCase()
}

function abrirRecibo() {
  numeroOrden.value = generarNumeroOrden()
  mostrarRecibo.value = true
}

function cerrarRecibo() {
  mostrarRecibo.value = false
  ventasStore.limpiar()
  ventasStore.drawerAbierto = false
  // Reset dirección
  departamentoSel.value = ''
  ciudadSel.value       = ''
  direccion.value       = ''
  barrio.value          = ''
  // Reset datos comprador
  nombreComprador.value = ''
  cedulaComprador.value = ''
  formaPago.value       = 'contado'
  quitarPromo()
}

function imprimirRecibo() {
  window.print()
}

function guardarPDF() {
  const style = document.createElement('style')
  style.id = 'print-recibo-style'
  style.innerHTML = `
    @media print {
      body > * { display: none !important; }
      #contenido-recibo, #contenido-recibo * { display: block !important; visibility: visible !important; }
      #contenido-recibo { position: fixed; top: 0; left: 0; width: 100%; }
    }
  `
  document.head.appendChild(style)
  window.print()
  setTimeout(() => { document.getElementById('print-recibo-style')?.remove() }, 1500)
}

// ── Formato ──────────────────────────────────────
function formatPrecio(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0,
  }).format(valor)
}

// ── Zoom de imagen ────────────────────────────────
const zoomAbierto = ref(false)
const itemZoom = ref(null)
const imagenActual = ref(0)

function abrirZoom(item) {
  itemZoom.value = item
  imagenActual.value = 0 // Resetear a la primera imagen
  zoomAbierto.value = true
}

// ── Validación del formulario ─────────────────────
const formValido = computed(() => {
  return (
    departamentoSel.value &&
    ciudadSel.value &&
    direccion.value &&
    nombreComprador.value &&
    cedulaComprador.value &&
    cedulaComprador.value.toString().length >= 6 &&
    formaPago.value
  )
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');

/* ── BASE ── */
.samsung-drawer { font-family: 'DM Sans', sans-serif !important; background: #fff !important; }
.samsung-header { background: #fff; }
.header-logo { font-size: 1.1rem; font-weight: 800; letter-spacing: 3px; color: #1428A0; text-transform: uppercase; }
.header-title { font-size: 1.6rem; font-weight: 300; color: #1a1a1a; letter-spacing: -0.5px; }
.header-chip { background: #f0f0f0 !important; color: #666 !important; font-size: 0.75rem; }
.samsung-body { display: flex; height: calc(100vh - 72px); overflow: hidden; }
.col-productos { flex: 1; overflow-y: auto; padding: 0 32px; border-right: 1px solid #e0e0e0; }
.col-resumen { width: 330px; overflow-y: auto; padding: 20px 18px; background: #fafafa; flex-shrink: 0; }

/* ── DIRECCIÓN ── */
.seccion-label { font-size: 0.88rem; font-weight: 700; color: #1a1a1a; }
.campo-dir :deep(.v-field) { border-radius: 6px !important; font-size: 0.83rem; }
.envio-ok { font-size: 0.8rem; font-weight: 600; color: #2e7d32; }
.envio-costo { font-size: 0.8rem; font-weight: 600; color: #1428A0; }

/* ── PRODUCTOS ── */
.producto-row { display: flex; gap: 20px; align-items: flex-start; }
.prod-img-wrap { flex-shrink: 0; width: 120px; height: 100px; background: #f7f7f7; border-radius: 4px; overflow: hidden; }
.prod-name { font-size: 0.95rem; font-weight: 700; color: #1a1a1a; margin: 0; line-height: 1.3; }
.prod-sku { font-size: 0.78rem; color: #999; margin: 3px 0 0; }
.prod-price-unit { font-size: 0.8rem; color: #666; }
.qty-controls { display: flex; align-items: center; gap: 8px; border: 1px solid #e0e0e0; border-radius: 4px; width: fit-content; padding: 2px 8px; }
.qty-btn { border: none !important; min-width: unset !important; color: #1a1a1a !important; }
.qty-num { font-size: 0.9rem; font-weight: 600; min-width: 20px; text-align: center; }
.action-link-red { font-size: 0.78rem; color: #c62828; font-weight: 600; cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
.delivery-text { font-size: 0.75rem; color: #666; line-height: 1.5; }
.delivery-link { color: #1428A0; font-weight: 600; }
.prod-precio-col { flex-shrink: 0; text-align: right; min-width: 120px; }
.prod-price-actual { font-size: 1.05rem; font-weight: 700; color: #1a1a1a; margin: 0; }
.prod-price-tachado { font-size: 0.8rem; color: #999; text-decoration: line-through; margin: 2px 0 0; }
.prod-subtotal-label { font-size: 0.7rem; color: #999; text-transform: uppercase; letter-spacing: 0.5px; margin: 2px 0 0; }
.discount-badge { background: #e8f5e9 !important; color: #2e7d32 !important; font-size: 0.7rem !important; font-weight: 600 !important; }

/* ── RESUMEN ── */
.resumen-box { background: #fff; border: 1px solid #e0e0e0; border-radius: 6px; padding: 18px; }
.resumen-title { font-size: 1.05rem; font-weight: 700; color: #1a1a1a; margin: 0; }
.resumen-label { font-size: 0.78rem; font-weight: 600; color: #666; margin: 0; }
.promo-row { display: flex; border: 1px solid #e0e0e0; }
.promo-input :deep(.v-field) { border-radius: 0 !important; border: none !important; box-shadow: none !important; }
.promo-input :deep(.v-field__outline) { display: none; }
.promo-btn { color: #1428A0 !important; font-weight: 700 !important; font-size: 0.8rem !important; border-left: 1px solid #e0e0e0 !important; border-radius: 0 !important; min-width: 70px !important; }
.promo-ok { font-size: 0.75rem; color: #2e7d32; font-weight: 600; }
.promo-error { font-size: 0.75rem; color: #c62828; }
.promo-quitar { font-size: 0.72rem; color: #999; cursor: pointer; text-decoration: underline; }
.resumen-linea { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-size: 0.83rem; color: #1a1a1a; }
.envio-gratis { background: #2e7d32; color: white; font-size: 0.7rem; font-weight: 700; padding: 2px 8px; border-radius: 20px; }
.envio-valor { font-size: 0.85rem; color: #1a1a1a; font-weight: 600; }
.envio-pendiente { font-size: 0.78rem; color: #bbb; font-style: italic; }
.total-row { display: flex; justify-content: space-between; align-items: flex-start; }
.total-label { font-size: 0.93rem; font-weight: 700; color: #1a1a1a; }
.total-price { font-size: 1.25rem; font-weight: 800; color: #1a1a1a; margin: 0; letter-spacing: -0.5px; }
.total-cuotas { font-size: 0.68rem; color: #999; margin: 2px 0 0; text-align: right; }
.btn-checkout { background: #1428A0 !important; color: white !important; font-weight: 600 !important; font-size: 0.88rem !important; height: 46px !important; text-transform: none !important; }
.btn-checkout:disabled { background: #ccc !important; }
.checkout-hint { font-size: 0.68rem; color: #bbb; text-align: center; }

/* ── FORMA DE PAGO ── */
.forma-pago-label { font-size: 0.78rem; font-weight: 600; color: #666; margin: 0; }
.forma-pago-radio :deep(.v-radio-group) { margin-top: 0; }
.forma-pago-radio :deep(.v-radio) { margin-bottom: 8px; }
.radio-label { display: flex; align-items: center; cursor: pointer; }
.radio-main { font-size: 0.85rem; font-weight: 600; color: #1a1a1a; display: block; }
.radio-sub { font-size: 0.75rem; color: #999; display: block; }

/* ── TARJETAS ── */
.tarjetas-section { border-top: 1px solid #f0f0f0; padding-top: 14px; }
.tarjetas-label { font-size: 0.72rem; color: #999; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.5px; }
.tarjetas-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.tarjeta-logo { border: 1px solid #e8e8e8; border-radius: 4px; overflow: hidden; height: 24px; display: flex; align-items: center; justify-content: center; background: #fff; transition: box-shadow 0.15s; cursor: default; }
.tarjeta-logo:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.12); }
.tarjeta-logo svg { width: 100%; height: 100%; display: block; }

/* ── AHORROS ── */
.savings-section { background: #f0faf2; border: 1px solid #c8ecd1; border-radius: 6px; padding: 12px 14px; }
.savings-title { font-size: 0.82rem; font-weight: 700; color: #1a1a1a; }
.savings-amount { font-size: 0.88rem; font-weight: 700; color: #2e7d32; }
.savings-detail { font-size: 0.75rem; color: #555; }
.seguridad-text { font-size: 0.7rem; color: #bbb; }

/* ── VACÍO ── */
.empty-state { height: calc(100vh - 72px); padding: 2rem; text-align: center; }
.empty-icon-wrap { width: 100px; height: 100px; background: #f7f7f7; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.empty-title { font-size: 1.1rem; font-weight: 600; color: #1a1a1a; margin: 0; }
.empty-sub { font-size: 0.85rem; color: #999; margin: 6px 0 0; }
.btn-continuar { border-color: #1428A0 !important; color: #1428A0 !important; font-weight: 600 !important; text-transform: none !important; }

/* ── ANIMACIONES ── */
.slide-fade-enter-active, .slide-fade-leave-active { transition: all 0.25s ease; }
.slide-fade-enter-from { opacity: 0; transform: translateX(-12px); }
.slide-fade-leave-to { opacity: 0; transform: translateX(12px); }

/* ══ ZOOM ══ */
.zoom-card { overflow: hidden; position: relative; }
.zoom-carousel { border-radius: 12px 12px 0 0; }
.zoom-imagen { transition: transform 0.3s ease; cursor: default; }
.zoom-nombre { font-size: 1.4rem; font-weight: 700; color: #1a1a1a; margin: 0; text-align: center; }
.zoom-cat { font-size: 0.9rem; color: #666; margin: 4px 0 0; text-align: center; }
.zoom-precio { font-size: 1.1rem; font-weight: 600; color: #1428A0; margin: 0; text-align: center; }
.zoom-indicador { text-align: center; font-size: 0.85rem; color: #999; font-weight: 500; }

/* ══ RECIBO ══ */
.recibo-card { overflow: hidden; }
.recibo-header {
  background: linear-gradient(135deg, #1428A0 0%, #0d47a1 100%);
  color: white;
}
.recibo-check {
  width: 68px; height: 68px; border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto;
}
.recibo-titulo { font-size: 1.3rem; font-weight: 700; color: white; margin: 0; }
.recibo-subtitulo { font-size: 0.85rem; color: rgba(255,255,255,0.75); margin: 4px 0 0; }
.recibo-numero {
  display: inline-block; margin-top: 10px;
  background: rgba(255,255,255,0.15); border-radius: 20px;
  padding: 3px 14px; font-size: 0.8rem; color: white;
  letter-spacing: 1px; font-weight: 600;
}
.recibo-meta-item { font-size: 0.82rem; color: #555; display: flex; align-items: flex-start; line-height: 1.5; }
.recibo-seccion-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #999; margin: 0; }
.recibo-item { display: flex; justify-content: space-between; align-items: flex-start; padding: 6px 0; border-bottom: 1px dashed #f0f0f0; }
.recibo-item-info { display: flex; flex-direction: column; }
.recibo-item-nombre { font-size: 0.85rem; font-weight: 600; color: #1a1a1a; }
.recibo-item-cat { font-size: 0.72rem; color: #999; margin-top: 1px; }
.recibo-item-precio { display: flex; flex-direction: column; align-items: flex-end; }
.recibo-item-qty { font-size: 0.72rem; color: #999; }
.recibo-item-total { font-size: 0.88rem; font-weight: 700; color: #1a1a1a; }
.recibo-linea { display: flex; justify-content: space-between; font-size: 0.83rem; color: #555; margin-bottom: 8px; }
.recibo-total { display: flex; justify-content: space-between; font-size: 1.05rem; font-weight: 800; color: #1a1a1a; }
.recibo-nota { font-size: 0.8rem; color: #555; background: #f0f4ff; border-radius: 6px; padding: 10px 12px; }
.btn-guardar { border-color: #c62828 !important; color: #c62828 !important; font-weight: 600 !important; text-transform: none !important; }
.btn-imprimir { border-color: #1428A0 !important; color: #1428A0 !important; font-weight: 600 !important; text-transform: none !important; }
.btn-cerrar-recibo { background: #1428A0 !important; color: white !important; font-weight: 600 !important; text-transform: none !important; }
</style>