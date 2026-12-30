/* ============================================================
   DATOS DE LA PORTADA BIMTEKS
   Es el único archivo que hay que tocar para sumar o cambiar apps.

   PARA PUBLICAR UNA APP: pegá su dirección entre las comillas de "enlace".
   Con enlace, la tarjeta se abre y dice "Beta gratuita".
   Sin enlace (""), dice "Próximamente".

   PARA SUMAR UNA APP: copiá un renglón de "apps", cambiá los datos
   y elegí un ícono de los que están en iconos.js.
   ============================================================ */
const PORTADA = {
  mail: "rozadosmanuel@gmail.com",
  instagram: "estudiobimteks",
  condiciones: "",       // dirección de las condiciones de uso; vacío = no se muestra
  analytics: "G-YWM165W89T",   // ID de medición de Google Analytics; vacío = no se mide nada
  auspiciante: null,     // ejemplo: { nombre: "Marca", texto: "Qué ofrece", enlace: "https://..." }

  grupos: ["Diseñar", "Presupuestar y planificar", "Controlar y gestionar", "Documentar"],

  apps: [
    { grupo: "Diseñar", nombre: "Cocinas y placares", frase: "De las medidas al 3D y el despiece", icono: "cocinas", enlace: "https://disenador-cocinas.netlify.app" },
    { grupo: "Diseñar", nombre: "Baños", frase: "Distribución, 3D y revestimientos", icono: "banos", enlace: "https://disenador-banos.netlify.app" },
    { grupo: "Diseñar", nombre: "Escaleras", frase: "Forma, alzadas, planos y 3D", icono: "escaleras", enlace: "" },
    { grupo: "Diseñar", nombre: "Aberturas", frase: "Planilla, vidrios, herrajes y cortes", icono: "aberturas", enlace: "" },

    // Presupuesto: NO enlazar hasta subir la versión 1.3.0. Dirección: https://presupuesto-de-obra.netlify.app
    { grupo: "Presupuestar y planificar", nombre: "Presupuesto", frase: "De las cantidades al PDF para el cliente", icono: "presupuesto", enlace: "" },
    { grupo: "Presupuestar y planificar", nombre: "Planificador de obra", frase: "Cronograma completo de una obra", icono: "cronograma", enlace: "" },
    { grupo: "Presupuestar y planificar", nombre: "Planificador Lean de obra", frase: "Compromisos semanales de los gremios", icono: "tablero", enlace: "" },
    { grupo: "Presupuestar y planificar", nombre: "Planificador de proyectos", frase: "Alcance, costos y riesgos de un proyecto", icono: "proyectos", enlace: "" },

    { grupo: "Controlar y gestionar", nombre: "Seguimiento de obra", frase: "Partes, avance, materiales y certificados", icono: "seguimiento", enlace: "" },
    { grupo: "Controlar y gestionar", nombre: "Gestor de activos", frase: "Equipos, vencimientos y mantenimiento", icono: "activos", enlace: "" },

    { grupo: "Documentar", nombre: "PDF Studio", frase: "Revisar, medir y anotar planos PDF", icono: "pdf", enlace: "https://bimteks-pdf-studio.netlify.app" },
    { grupo: "Documentar", nombre: "Verificador de expedientes", frase: "Qué documentos pedir y cuándo, solo en Concepción del Uruguay", nota: "Herramienta independiente, no oficial", icono: "expedientes", enlace: "" }
  ]
};
