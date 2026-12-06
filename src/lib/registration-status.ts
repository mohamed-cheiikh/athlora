export type RegistrationStatus =
  | { kind: "none" }
  | { kind: "comingSoon"; opensAt: Date }
  | { kind: "open"; closesAt?: Date }
  | { kind: "closedByDate" }
  | { kind: "full" };

export function computeRegistrationStatus(input: {
  dateInscriptionDebut?: Date | string | null;
  dateInscriptionFin?: Date | string | null;
  placesMax?: number | null;
  placesRestantes?: number | null;
  dateDebut?: Date | string | null;
  now?: Date;
}): RegistrationStatus {
  const now = input.now ?? new Date();
  const opens = input.dateInscriptionDebut ? new Date(input.dateInscriptionDebut) : null;
  const closes = input.dateInscriptionFin ? new Date(input.dateInscriptionFin) : null;
  const eventStart = input.dateDebut ? new Date(input.dateDebut) : null;

  if (input.placesMax !== null && input.placesMax !== undefined && input.placesRestantes !== null && input.placesRestantes !== undefined && input.placesRestantes <= 0) {
    return { kind: "full" };
  }

  if (closes && now > closes) return { kind: "closedByDate" };
  if (!closes && eventStart && now > eventStart) return { kind: "closedByDate" };

  if (opens && now < opens) return { kind: "comingSoon", opensAt: opens };

  if (opens || closes) {
    return closes ? { kind: "open", closesAt: closes } : { kind: "open" };
  }

  if (input.placesMax !== null && input.placesMax !== undefined) {
    return { kind: "open" };
  }

  return { kind: "none" };
}
