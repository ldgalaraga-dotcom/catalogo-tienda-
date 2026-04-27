import { defineStore } from 'pinia'

export const useStore = defineStore('productos', {
  state: () => ({
    productos: [
      {
        nombre: 'BYD SEAGULL',
        precio: 74900000,
        imagen:[ 'https://bydauto.com.co/uploads/diapositiva-7-462fb122e7.webp',
          'https://bydauto.com.co/uploads/diapositiva-8-712c699c2b.webp',
          'https://bydauto.com.co/uploads/diapositiva-12-3174d97942.webp' 
        ],
        categoria: 'Eléctrico',
      },
      {
        nombre: 'BYD SHARK DM-O',
        precio: 269990000,
        imagen:[
          'https://bydauto.com.co/uploads/OCT-03-DESCRIPCION-3-1920-X1440-1-1-f045e2f96d.webp',
        'https://bydauto.com.co/uploads/OCT-03-DESCRIPCION-1-1920-X1440-1-1-409035390b.webp',
        'https://bydauto.com.co/uploads/OCT-03-FRANJA-DE-DISENO-3-1-a23e672717.webp',
        'https://bydauto.com.co/uploads/OCT-03-DESCRIPCION-4-1920-X1440-1-1-2096dfdb77.webp'
        ],
          categoria: 'Híbrido',
      },
      {
        nombre: 'BYD SONG PLUS DM-I 1.5T',
        precio: 179990000,
        imagen:[
          'https://bydauto.com.co/uploads/Potencia-desempeno-df6d45c3f9.webp',
        'https://bydauto.com.co/uploads/Recurso-20mobile-631483a7ae.webp',
        'https://bydauto.com.co/uploads/Recurso-25mobile-00a9d5d2f8.webp',
        ],
          categoria: 'Híbrido',
      },
      {
        nombre: 'XIOMI YU7',
        precio: 183000000,
        imagen: [
          'https://i02.appmifile.com/589_operatorx_operatorx_uploadTiptapImage/22/05/2025/38e654089bed5b28b47143a80bfe3b22.jpg',
          'https://i02.appmifile.com/666_operatorx_operatorx_uploadTiptapImage/22/05/2025/17bac5da68e0b6fb4d416fb6de0c0dea.png',
        ],
        categoria: 'Eléctrico',
      },
      {
        nombre: 'TRIUMPH TE-1',
        precio: 120000000,
        imagen: [
          'https://triumphcolombia.com/wp-content/uploads/2022/08/Triumph_TE1_GE.jpg',
        ],
          categoria: 'Moto',
      },
      {
        nombre: 'Z-FORCE 17.3SR/F',
        precio: 101000000,
        imagen: [
          'https://zeromotorcycles.com/_next/image?url=https%3A%2F%2Fimages.prismic.io%2Fzero-cms-disco%2FaQM32LpReVYa31B__SRF_MY26_no_shadow_dark.png%3Fauto%3Dformat%2Ccompress&w=640&q=75',
        ],
        categoria: 'Moto',
      },
       {
        nombre: 'F77 MACH2',
        precio: 75000000,
        imagen: [
          'https://www.ultraviolette.com/_next/image?url=https%3A%2F%2Fd2atk76x06g5eh.cloudfront.net%2Fwebsite%2Findia%2Fhome%2FF77%2Fdesktop%2FF77_mach2.png&w=3840&q=75&dpl=dpl_DVx9STtdwqM4sCufHiLRMBFEWfcZ',
        ],
        categoria: 'Moto',
      },
      {
        nombre: 'F77 SUPER STREET',
        precio: 92000000,
        imagen:[
          'https://www.ultraviolette.com/_next/image?url=https%3A%2F%2Fd2atk76x06g5eh.cloudfront.net%2Fwebsite%2Findia%2Fhome%2FF77%2Fdesktop%2FF77_superstreet.png&w=3840&q=75&dpl=dpl_DVx9STtdwqM4sCufHiLRMBFEWfcZ',
        ],
          categoria: 'Moto',
      },
      {
        nombre: 'NIO ES9',
        precio: 404673500,
        imagen: [
          'https://cdn-udp-public.eu.nio.com/www-nio/es9/exterior/exterior-carousel-P1-03-desktop.jpg'
        ],
        categoria: 'Eléctrico'
      },
       {
        nombre: 'NIO Et5',
        precio: 294308000,
        imagen: [
        'https://cdn-udp-public.eu.nio.com/www-nio/yi-chu-ji-fa-yi-wang-wu-qian/et5-2025/exterior/carousel-front-02-desktop.jpg',
        'https://cdn-udp-public.eu.nio.com/www-nio/yi-chu-ji-fa-yi-wang-wu-qian/et5-2025/exterior/carousel-front-03-desktop.jpg',
        ],
        categoria: 'Eléctrico'
      },
      {
        nombre: 'MERCEDES AMG CLASE S',
        precio: 536166110,
        imagen: [
          'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/ES/223025/807/iris.png?q=COSY-EU-100-1713d0VXq0SVng9jfZobxEnlqHI5QqqrQCPPnU2G2BTxm7skt0uBI5TB2rQm6ApnksS5uoSiaC3Mt3czNTcDn7j6XLeKVSJAmvqtOLzLRcbZ7axXI0yH1Jh0k8wO%25wXiZbyun4FIY70g9QrKMPDknJTeWmoOcsdhMUgUf%259RzGEyDxM0lYWFpB2rd96ApnfsO5uoEC4C3Ml8HzNT1NX7j6wE%25KVSZaRvqtFozLRc9aPaxXDHnH1JWBZ8wOapXiZb2uY4FIpLHg9QufnPDkxzteWm1OosdhwbXUf%25ZILGEyFg70lY9P0B2rDAvApnW5A5uodC4C3MfzOzNTER87j6lxqKVS2gTvqtTqxLRc687axXSAmH1J91H8wODCUiZbW5C4PiaroYZVzNT9fA7j6DE7KVSWlSvqtd0QLRcfBLaxXETKH1Jl6B8wOuCniZb1uy4FIwVog9QZsQPDkFJkeWm92TsdhcKCUf%25XlqGEylE60lY2lHB2rpwUApnuZ35uo3F4C3MNdIzNTjYO7jdk9oAaOcQKkqgQsz36PKSTnRn5b5EO3jfXlOD%25WtaB9Ng&BKGND=9&IMGT=P27&cp=U7lLKRUtPa6KAFr8s_ubHw&uni=m&POV=BE040,PZM'
        ],
        categoria: 'Híbrido',
      },
      {
        nombre: 'LAND ROVER RANGER ROVER',
        precio: 1800000000,
        imagen: [
          'https://media.cdn-jaguarlandrover.com/api/v2/images/119180/w/1600/h/900.jpg'
        ],
        categoria: 'Híbrido',
      },
    ],
  }),

  getters: {
    productosall: (state) => state.productos,
  },
})
