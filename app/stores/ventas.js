import { defineStore } from 'pinia'

export const useVentas = defineStore('ventas', {
  state: () => ({
    ventas: [],
    drawerAbierto: false,
  }),

  getters: {
    ventasall: (state) => state.ventas,

    totalItems: (state) =>
      state.ventas.reduce((sum, item) => sum + item.cantidad, 0),

    totalPrecio: (state) =>
      state.ventas.reduce((sum, item) => sum + item.precio * item.cantidad, 0),
  },

  actions: {
    guardar(producto) {
      const existente = this.ventas.find((v) => v.nombre === producto.nombre)
      if (existente) {
        existente.cantidad++
      } else {
        this.ventas.push({ ...producto, cantidad: 1 })
      }
      this.drawerAbierto = true
    },

    aumentar(nombre) {
      const item = this.ventas.find((v) => v.nombre === nombre)
      if (item) item.cantidad++
    },

    disminuir(nombre) {
      const item = this.ventas.find((v) => v.nombre === nombre)
      if (item) {
        if (item.cantidad > 1) {
          item.cantidad--
        } else {
          this.eliminar(nombre)
        }
      }
    },

    eliminar(nombre) {
      this.ventas = this.ventas.filter((v) => v.nombre !== nombre)
    },

    limpiar() {
      this.ventas = []
    },

    toggleDrawer() {
      this.drawerAbierto = !this.drawerAbierto
    },
  },
})
