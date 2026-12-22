export const site = {
  name: "Camila Castelo",
  profession: "Nutricionista",
  title: "Camila Castelo | Nutricionista em Belém e online",
  // TODO: confirmar o número de WhatsApp com a profissional. O link da bio
  // do Instagram (@cmilacastelonutri) é um link curto wa.me/message, que
  // não expõe o número; por isso todos os CTAs apontam para esse link.
  phone: "",
  displayPhone: "",
  contactUrl: "https://wa.me/message/U35344UNFBX7J1",
  instagram: "https://www.instagram.com/cmilacastelonutri/",
  instagramHandle: "@cmilacastelonutri",
  description:
    "Camila Castelo, nutricionista em Belém (PA) e online. Acompanhamento nutricional para emagrecer de forma leve e saudável, sem abrir mão do que você gosta, com estratégias pensadas para a sua rotina.",
};

export function bookingLink(kind: "presencial" | "online" | "geral" = "geral") {
  void kind;
  // TODO: com o número confirmado, trocar por api.whatsapp.com/send?phone=...
  // e mensagens pré-preenchidas por modalidade.
  return site.contactUrl;
}
