import type {
  SessionChurch,
  SessionChurchSummary,
  SessionMinistry,
} from "@ekklesiaio/ui/api/auth-api/types";
import type { ChurchContext } from "@ekklesiaio/ui/navigation";

export const ministryCentroCristiano: SessionMinistry = {
  id: "min-centro-cristiano",
  name: "Centro Cristiano",
  slug: "centro-cristiano",
  initial: "CC",
  logoUrl: null,
};

export const ministryGraciaViva: SessionMinistry = {
  id: "min-gracia-viva",
  name: "Gracia Viva",
  slug: "gracia-viva",
  initial: "GV",
  logoUrl: null,
};

export const churchNorte: SessionChurch = {
  id: "church-norte",
  name: "Campus Norte",
  slug: "campus-norte",
  ministry: ministryCentroCristiano,
  products: ["members"],
};

export const churchSur: SessionChurch = {
  id: "church-sur",
  name: "Campus Sur",
  slug: "campus-sur",
  ministry: ministryCentroCristiano,
  products: ["members", "guests"],
};

export const churchCentro: SessionChurch = {
  id: "church-centro",
  name: "Iglesia Centro",
  slug: "iglesia-centro",
  ministry: ministryGraciaViva,
  products: ["members"],
};

export const oneChurchList: SessionChurchSummary[] = [
  {
    id: churchNorte.id,
    name: churchNorte.name,
    slug: churchNorte.slug,
    ministry: churchNorte.ministry,
  },
];

export const twoChurchesList: SessionChurchSummary[] = [
  {
    id: churchNorte.id,
    name: churchNorte.name,
    slug: churchNorte.slug,
    ministry: churchNorte.ministry,
  },
  {
    id: churchSur.id,
    name: churchSur.name,
    slug: churchSur.slug,
    ministry: churchSur.ministry,
  },
];

export const oneChurchContext: ChurchContext = {
  ministry: churchNorte.ministry,
  church: oneChurchList[0],
  churches: oneChurchList,
};

export const twoChurchesContext: ChurchContext = {
  ministry: churchNorte.ministry,
  church: twoChurchesList[0],
  churches: twoChurchesList,
};
