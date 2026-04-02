export interface Nacional {
  poblacion_ocupada: number;
  tasa_informalidad: number;
  exposicion_media_formal: number;
  exposicion_media_informal: number;
  exposicion_media: number;
  exposicion_teorica_media: number;
  ratio_formal_informal: number;
  n_registros: number;
}

export interface TopOcupacion {
  sinco: string;
  nombre: string;
  aioe: number;
  empleo: number;
  informalidad?: number;
}

export interface Estado {
  ent_code: string;
  nombre: string;
  poblacion: number;
  informalidad: number;
  exposicion_efectiva: number;
  exposicion_teorica: number;
  acceso_digital: number;
  top_ocupaciones: TopOcupacion[];
  top_expuestas: TopOcupacion[];
}

export interface Quintil {
  quintil: string;
  poblacion: number;
  informalidad: number;
  exposicion_efectiva: number;
  exposicion_teorica: number;
}

export interface BrechaDigital {
  urbano: { acceso_digital: number; poblacion: number; informalidad: number };
  rural: { acceso_digital: number; poblacion: number; informalidad: number };
}

export interface ScatterEstado {
  nombre: string;
  ent_code: string;
  x: number; // informalidad
  y: number; // exposicion_efectiva
  size: number; // poblacion
  acceso_digital: number;
}

export interface OcupacionEmblematica {
  sinco: string;
  nombre: string;
  aioe: number;
  informalidad: number;
  exposicion_efectiva: number;
  poblacion: number;
}

export interface DashboardData {
  nacional: Nacional;
  estados: Estado[];
  quintiles: Quintil[];
  brecha_digital: BrechaDigital;
  scatter_estados: ScatterEstado[];
  ocupaciones_emblematicas: OcupacionEmblematica[];
}
