export type RegisterPayload = {
  first_names: string;
  last_names: string;
  dni_type: 'CEDULA' | 'PASAPORTE';
  dni: string;
  phone: string;
  email: string;
  fingerprint_code: string;
  password: string;
};

type PendingRegistration = {
  personId: string;
  payload: RegisterPayload;
};

let pendingRegistration: PendingRegistration | null = null;

export function setPendingRegistration(registration: PendingRegistration) {
  pendingRegistration = registration;
}

export function getPendingRegistration() {
  return pendingRegistration;
}

export function clearPendingRegistration() {
  pendingRegistration = null;
}
