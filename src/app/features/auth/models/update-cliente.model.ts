export class UpdateClienteModel {
  idCliente: number = 0;
  nombres: string = '';
  apellidos: string = '';
  tipoDoc: string = 'DNI';
  nroDoc?: string | null = null;
  telefono: string | null = '';
  email: string | null = '';
  imagen: string | null = '';
}
