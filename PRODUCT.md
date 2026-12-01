# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Astro 7 + adapter de Vercel, Node 22. Marca, demos y eventos reales viven en este repo. Cada evento es un paquete en `src/events/<nombreedad-codigo>/`.

## Users

Quien organiza una celebración (cumple, bautismo, quince, casamiento, fiesta o juntada) y quiere una invitación web para ese evento. El trabajo es que vea la tarjeta, la recorra, y pida la suya.

La confirmación es una función de la tarjeta, no el producto. El lugar de la fiesta no filtra al cliente. WhatsApp es el canal de venta.

Audiencia secundaria: invitados que abren un link en el celular, recorren la invitación y confirman. No hay panel ni login para el anfitrión en este build.

## Product Purpose

HolaInvitado vende invitaciones web. El anfitrión habla por WhatsApp, recibe un link, los invitados recorren la tarjeta y pueden confirmar. Éxito: un mensaje de WhatsApp que pide presupuesto, y más adelante el primer evento pago en este mismo sitio.

## Positioning

No es un constructor self-service ni un marketplace de fiestas. Es un encargo a medida, para cualquier lugar, con un solo canal de venta (WhatsApp). La landing muestra la tarjeta (hero + cuatro muestras, Giuliano entre ellas) y lo que puede llevar: confirmación de base y extras.

## Operating Context

- Marca, demos y eventos viven en `holainvitados.com` (este repo). El añito de Giuliano está en `/giuliano1-k8n2`. El casamiento de Sofía y Mateo está en `/sofiamateo-m4q7`. Los 15 de Valentina están en `/valentina15-n4w8`. Los 18 de Federico (muestra Esencial neón) están en `/federico18-n3x8`. Los 50 de Eduardo (muestra Premium Boca) están en `/eduardo50-b0ca`. Los 60 de Nicolás (muestra Premium River) están en `/nicolas60-r1v3`. Los 30 de Candela (muestra Premium animal print) están en `/candela30-l4p9`. El bautismo de Pilar (muestra Premium floral/lacre) está en `/pilarbaut-h3k7`. El baby shower de Matilda (muestra Premium mariposas pastel) está en `/matildabb-m7w2`. El cumple de Luna 5 (muestra Premium Stitch tropical) está en `/luna5-s7t2`. `/giuliano`, `/casamiento` y `/quince` redirigen a esas rutas.
- Contacto de venta: WhatsApp `5493884849767`, con texto prearmado. No hay formulario web de leads.
- Instagram en el pie: [holainvitado](https://www.instagram.com/holainvitado/). Solo link, sin embed.
- Precio: en la landing, Esencial desde $40.000 y Premium desde $65.000. Es un piso y lo que el cliente suma se agrega. El cierre sigue por WhatsApp.
- Eventos reales: ruta `/nombreedad-codigo` (código de 4 letras o números). Giuliano, el casamiento de Sofía y Mateo y los 15 de Valentina son ejemplos públicos e indexables. Los clientes pagos siguientes van `noindex`, RSVP a Google Sheet.

## Capabilities and Constraints

Confirmado:

- Rutas públicas: `/`, `/uno`, `/giuliano1-k8n2`, `/sofiamateo-m4q7`, `/valentina15-n4w8`, `/federico18-n3x8`, `/eduardo50-b0ca`, `/nicolas60-r1v3`, `/candela30-l4p9`, `/pilarbaut-h3k7`, `/matildabb-m7w2`, `/luna5-s7t2`. `/giuliano`, `/casamiento` y `/quince` redirigen a los ejemplos.
- Slugs reservados: un cliente nunca se llama `uno`, `quince`, `casamiento` ni `giuliano`.
- Demo (`/uno`): sin Sheet, con aviso de que no se guarda ninguna confirmación.
- Landing celular primero, una sola página, sin CMS, sin blog, sin embed de Instagram (solo link).
- Sin recorte geográfico de venta: el cliente puede estar en cualquier lugar.

Abierto / no inventar:

- Fotos reales de las demos inventadas; mientras tanto, material ilustrativo etiquetado como muestra.

## Brand Commitments

- Nombre: **HolaInvitado** (el dominio es holainvitados.com).
- Voz: cercana, concreta, español argentino (vos); no jerga de SaaS ni de servicio local.
- La `/` no hereda la selva del añito de Giuliano. Cada invitación puede tener piel propia.
- No se fabrican testimonios, precios, ni clientes.

## Evidence on Hand

- Evento real de Giuliano Donaire Escudero (primer añito, 13 de septiembre 2026, Los Alisos, Jujuy), en `/giuliano1-k8n2`, con OK de Selena y Martín para usarlo como ejemplo.
- Una demo propia (`/uno`) y diez ejemplos públicos (`/giuliano1-k8n2`, `/sofiamateo-m4q7`, `/valentina15-n4w8`, `/federico18-n3x8`, `/eduardo50-b0ca`, `/nicolas60-r1v3`, `/candela30-l4p9`, `/pilarbaut-h3k7`, `/matildabb-m7w2`, `/luna5-s7t2`).
- Instagram: https://www.instagram.com/holainvitado/
- Ausencias: fotos libres de las demos inventadas.

## Product Principles

1. Se vende la invitación. La confirmación y los extras son de la tarjeta, no el titular.
2. Lo que no pasó el dueño queda como hueco, no como invento. Las fotos de Giuliano sí tienen OK familiar.
3. Las fiestas no se listan entre sí: el link de un quince no muestra otras fiestas.
4. Vender es hablar por WhatsApp; la web demuestra, no captura leads.
5. El primer pago entra en este mismo repo, no en otro Vercel.

## Accessibility & Inclusion

Sitio público en español rioplatense (`es-AR`), usable en celular. Contraste legible, foco de teclado, y contenido visible sin depender de motion.
