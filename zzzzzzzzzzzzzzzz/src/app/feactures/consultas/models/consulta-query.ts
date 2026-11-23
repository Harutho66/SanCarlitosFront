export interface ConsultaQuery {
  pageNumber: number;
  pageSize: number;
  mascotaNombre?: string;
  veterinarioNombre?: string;
  diagnostico?: string;
  ordenarPor?: string;
  descendente?: boolean;
}
