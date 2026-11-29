import type { RoleFlowConfig } from "@/types/landing";

export const ROLE_FLOWS: RoleFlowConfig[] = [
  {
    id: "provider",
    label: "Soy Proveedor",
    headline:
      "Publica ofertas, respalda tu entrega con bono y cobra al cumplir.",
    phases: [
      {
        step: "01",
        title: "Crear una oferta",
        actionSummary:
          "Defines el alcance del servicio, el precio base en USDC, el bono de garantía y la ventana de aprobación.",
        onchainEffect:
          "La oferta queda publicada en el catálogo del mercado y asociada a tu perfil portable de Proveedor.",
        vaultState: "Sin fondos bloqueados aún",
        actorAction: "Firma create_offer",
      },
      {
        step: "02",
        title: "Aceptar un agreement",
        actionSummary:
          "Cuando un cliente solicita y financia tu oferta, aceptas el trato depositando tu bono de garantía.",
        onchainEffect:
          "El acuerdo pasa a estado Funded: la bóveda PDA resguarda tanto el pago del cliente como tu bono.",
        vaultState: "Pago del cliente + bono del proveedor en bóveda",
        actorAction: "Firma provider_accept_agreement",
      },
      {
        step: "03",
        title: "Enviar el milestone",
        actionSummary:
          "Entregas el trabajo acordado y registras la evidencia o hash del entregable para revisión del cliente.",
        onchainEffect:
          "El acuerdo pasa a Submitted y comienza la ventana de aprobación para que el cliente revise.",
        vaultState: "Fondos protegidos durante la revisión",
        actorAction: "Firma submit_milestone",
      },
      {
        step: "04",
        title: "Disputar o recibir los fondos",
        actionSummary:
          "Si el cliente aprueba, recibes el pago más tu bono devuelto; si hay desacuerdo, puedes abrir o responder una disputa.",
        onchainEffect:
          "En aprobación se libera el escrow y sumas reputación; en disputa los fondos esperan acuerdo P2P o fallo.",
        vaultState: "Liquidado al proveedor · o congelado en disputa",
        actorAction: "Recibe USDC o abre disputa",
      },
    ],
  },
  {
    id: "client",
    label: "Soy Cliente",
    headline:
      "Contrata con fondos protegidos y libera el pago solo al aprobar.",
    phases: [
      {
        step: "01",
        title: "Seleccionar una oferta",
        actionSummary:
          "Exploras el mercado comparando precio en USDC, bono de respaldo del proveedor y reputación verificada.",
        onchainEffect:
          "Verificas el historial portable del proveedor antes de comprometer capital.",
        vaultState: "Lectura del catálogo del mercado",
        actorAction: "Explora ofertas en /marketplaces",
      },
      {
        step: "02",
        title: "Solicitar el acuerdo",
        actionSummary:
          "Envías la solicitud de trato y depositas el pago en escrow USDC dentro de la bóveda del acuerdo.",
        onchainEffect:
          "El contrato crea el agreement en estado Pending con tu pago bloqueado; nadie puede retirarlo unilateralmente.",
        vaultState: "Pago del cliente bloqueado en bóveda PDA",
        actorAction: "Firma create_fixed_agreement",
      },
      {
        step: "03",
        title: "Aceptar un milestone o disputar",
        actionSummary:
          "Revisas el entregable enviado por el proveedor dentro de la ventana de aprobación establecida.",
        onchainEffect:
          "Evalúas la evidencia registrada on-chain; si no cumple lo pactado, puedes congelar el escrow abriendo disputa.",
        vaultState: "Pago + bono del proveedor retenidos",
        actorAction: "Revisa entregable enviado",
      },
      {
        step: "04",
        title: "Liberar el dinero o disputar",
        actionSummary:
          "Apruebas la entrega para liberar el pago al proveedor y dejar reseña, o escalas la disputa.",
        onchainEffect:
          "approve_milestone transfiere los fondos y actualiza reputación; en disputa pasa a negociación P2P y jurado o integrador.",
        vaultState: "Escrow liberado · o retenido en disputa",
        actorAction: "Firma approve_milestone o disputa",
      },
    ],
  },
  {
    id: "jury",
    label: "Soy Jurado",
    headline:
      "Resuelve disputas escaladas con imparcialidad y cobra incentivos.",
    phases: [
      {
        step: "01",
        title: "Registrarse y aportar stake",
        actionSummary:
          "Te inscribes en el pool de jurados del mercado bloqueando colateral para respaldar tu honestidad.",
        onchainEffect:
          "Tu perfil queda elegible para sorteos de disputas en mercados con modo Jurado o Híbrido.",
        vaultState: "Colateral del jurado en stake",
        actorAction: "Registro en pool de jurados",
      },
      {
        step: "02",
        title: "Sorteo cuando escala la disputa",
        actionSummary:
          "Si Cliente y Proveedor no cierran un acuerdo P2P en la ventana directa, el protocolo sortea jurados.",
        onchainEffect:
          "La selección verificable asigna el caso sin que las partes puedan elegir o sobornar al jurado.",
        vaultState: "Escrow congelado + jury fee asignado",
        actorAction: "Asignación verificable del caso",
      },
      {
        step: "03",
        title: "Revisar evidencia y votar",
        actionSummary:
          "Analizas el alcance original de la oferta, el milestone entregado y las pruebas de ambas partes.",
        onchainEffect:
          "Emites tu voto on-chain de forma independiente dentro del plazo de deliberación.",
        vaultState: "Votación abierta en pactum-disputes",
        actorAction: "Envía voto de resolución",
      },
      {
        step: "04",
        title: "Ejecutar fallo y cobrar fee",
        actionSummary:
          "La mayoría define cómo se reparte el escrow y los bonos; los jurados alineados reciben el jury fee.",
        onchainEffect:
          "El veredicto liquida el acuerdo en bóveda y penaliza el stake de votos maliciosos o ausentes.",
        vaultState: "Fallo ejecutado + recompensa al jurado",
        actorAction: "Liquida y cobra jury fee",
      },
    ],
  },
];
